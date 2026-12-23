/* Optional local microphone or narrated review-tab recording. No network I/O. */
(function (win) {
  'use strict';

  const MAX_RECORDING_MS = 180000;


  function release(stream) {
    if (!stream) return;
    for (const track of stream.getTracks()) {
      try { track.stop(); } catch (_) { /* Device already disconnected. */ }
    }
  }

  function captureError(error) {
    const noun = 'Microphone access';
    const fallback = 'You can still type a note.';
    const blocked = win.self !== win.top
      ? 'Open this review in a separate browser tab and try again.'
      : 'Check the browser and system permissions, then try again.';
    const code = error && error.name;
    let message;
    if (win.isSecureContext === false) {
      message = noun + ' needs a secure connection. Open the HTTPS review link in its own tab.';
    } else if (code === 'NotAllowedError' || code === 'SecurityError') {
      message = noun + ' was canceled or blocked. ' + blocked;
    } else if (code === 'NotFoundError') {
      message = 'No microphone was found. Connect one and try again.';
    } else if (code === 'NotReadableError' || code === 'AbortError') {
      message = 'The microphone is busy or unavailable. Close other recording apps and try again.';
    } else if (code === 'InvalidStateError') {
      message = 'Open this review in its own tab, bring it to the front and start again.';
    } else {
      message = ('Voice recording') + ' is unavailable here. Open this review in its own Chrome tab.';
    }
    return new Error(message + ' ' + fallback);
  }

  function meter(stream, onLevel) {
    const Context = win.AudioContext || win.webkitAudioContext;
    let context, interval;
    const close = function () {
      win.clearInterval(interval);
      if (context && context.state !== 'closed') {
        try { Promise.resolve(context.close()).catch(function () {}); } catch (_) {}
      }
    };
    if (!Context || typeof onLevel !== 'function') return close;
    try {
      context = new Context();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      context.createMediaStreamSource(stream).connect(analyser);
      if (context.state === 'suspended') context.resume().catch(function () {});
      const bytes = new Uint8Array(analyser.fftSize);
      interval = win.setInterval(function () {
        try {
          analyser.getByteTimeDomainData(bytes);
          let power = 0;
          for (const b of bytes) power += (b - 128) * (b - 128);
          onLevel(Math.min(1, Math.sqrt(power / bytes.length) / 22));
        } catch (_) { close(); }
      }, 90);
    } catch (_) { close(); } // An unavailable level meter must never prevent audio capture.
    return close;
  }

  function recorderFor(stream) {
    const Recorder = win.MediaRecorder;
    for (const mimeType of ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']) {
      try {
        if (Recorder.isTypeSupported && Recorder.isTypeSupported(mimeType)) {
          return new Recorder(stream, {mimeType, audioBitsPerSecond: 64000});
        }
      } catch (_) { /* Some browser versions advertise codecs they cannot construct. */ }
    }
    return new Recorder(stream);
  }

  async function getMic(onEnd, onLevel) {
    const media = win.navigator.mediaDevices;
    if (!media || !media.getUserMedia || !win.MediaRecorder) throw captureError();
    let stream, recorder;
    try {
      stream = await media.getUserMedia({audio: true, video: false});
      recorder = recorderFor(stream);
    } catch (error) {
      release(stream);
      throw captureError(error);
    }
    const tracks = stream.getAudioTracks();
    if (!tracks.length || tracks.every(t => t.readyState === 'ended')) {
      release(stream);
      throw new Error('The microphone disconnected. Reconnect it or type a note.');
    }
    let closed = false, stopping = false, canceled = false, failMessage = '';
    let limit, watchdog, resolveDone, stopMeter = function () {};
    const chunks = [];
    const done = new Promise(function (resolve) { resolveDone = resolve; });
    const began = Date.now();
    const interrupted = 'The recording was interrupted. Try recording your note again.';
    function disconnect() {
      win.clearTimeout(limit);
      win.removeEventListener('pagehide', cancel);
      for (const t of tracks) t.removeEventListener('ended', stop);
      stopMeter();
      release(stream);
    }
    function finish() {
      if (closed) return;
      closed = true;
      win.clearTimeout(watchdog);
      recorder.onstop = recorder.ondataavailable = recorder.onerror = null;
      if (!stopping) disconnect();
      const type = recorder.mimeType || (chunks[0] && chunks[0].type) || 'audio/webm';
      const audio = new Blob(canceled || failMessage ? [] : chunks, {type});
      chunks.length = 0;
      resolveDone(audio);
      if (!canceled && typeof onEnd === 'function') {
        onEnd(audio, failMessage || (audio.size ? '' : 'No sound was recorded. Check your microphone and try again.'));
      }
    }
    function stop() {
      if (closed || stopping) return done;
      stopping = true;
      // ondataavailable can arrive after stop(), so finish on the recorder's stop event.
      watchdog = win.setTimeout(function () {
        failMessage = interrupted;
        finish();
      }, 5000);
      try {
        if (recorder.state !== 'inactive') recorder.stop();
      } catch (_) {
        failMessage = interrupted;
      }
      disconnect();
      if (failMessage) finish();
      return done;
    }
    function cancel() {
      if (closed) return;
      canceled = true;
      stop();
      finish();
    }
    recorder.onstop = finish;
    recorder.ondataavailable = function (event) {
      if (closed || canceled) return;
      if (event.data && event.data.size) chunks.push(event.data);
      if (Date.now() - began >= MAX_RECORDING_MS) stop();
    };
    recorder.onerror = function () {
      failMessage = interrupted;
      stop();
      finish();
    };
    win.addEventListener('pagehide', cancel);
    for (const t of tracks) t.addEventListener('ended', stop);
    try {
      recorder.start(1000);
    } catch (error) {
      cancel();
      throw captureError(error);
    }
    stopMeter = meter(stream, onLevel);
    limit = win.setTimeout(stop, MAX_RECORDING_MS);
    return {stop, cancel};
  }

  const MAX_VIDEO_BYTES = 36000000;
  let walking = false;

  function videoRecorder(stream) {
    const Recorder = win.MediaRecorder;
    // Leave headroom for audio, container overhead and a final delayed chunk.
    for (const mimeType of ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']) {
      try {
        if (Recorder.isTypeSupported && !Recorder.isTypeSupported(mimeType)) continue;
        return new Recorder(stream, {mimeType, videoBitsPerSecond:1200000, audioBitsPerSecond:64000});
      } catch (_) { /* Try the next format. */ }
    }
    throw new Error('This browser cannot record a walkthrough. Use a voice note instead.');
  }

  // Call directly from a user gesture. The optional signal lets Cancel release
  // the tab even if the browser is still waiting for a microphone decision.
  async function getWalk(onEnd, onLevel, signal) {
    const media = win.navigator.mediaDevices;
    if (walking) throw new Error('Finish the current walkthrough first.');
    if (signal?.aborted) throw new Error('Walkthrough canceled.');
    if (!win.isSecureContext || win.self !== win.top || !media?.getDisplayMedia ||
        !media.getUserMedia || !media.setCaptureHandleConfig || !win.MediaRecorder ||
        !win.MediaStream || !win.crypto?.randomUUID) {
      throw new Error('Open this review in its own Chrome tab to record a walkthrough, or use a voice note.');
    }
    const id = win.crypto.randomUUID();
    const wrongTab = 'For privacy, choose the current Create Local Marketing review tab. You can also use a voice note.';
    const interrupted = 'Video recording was interrupted. Please try a shorter walkthrough.';
    let display, mic, video, audio, recorder, limit, watchdog, resolveDone;
    let stopMeter = function () {};
    let canceled = false, stopping = false, closed = false, failed = '', bytes = 0;
    const chunks = [];
    const done = new Promise(resolve => { resolveDone = resolve; });
    function sameTab() {
      try {
        const surface = video.getSettings().displaySurface;
        return (!surface || surface === 'browser') && video.getCaptureHandle()?.handle === id;
      } catch (_) { return false; }
    }
    function identityChanged() {
      // Discard the entire clip on a surface switch, including any in-flight frames.
      if (stopping || closed || video.readyState === 'ended' || sameTab()) return;
      failed = wrongTab;
      stop();
    }
    function disconnect() {
      win.clearTimeout(limit);
      win.removeEventListener('pagehide', cancel);
      signal?.removeEventListener('abort', cancel);
      video?.removeEventListener('capturehandlechange', identityChanged);
      video?.removeEventListener('ended', stop);
      audio?.removeEventListener('ended', stop);
      stopMeter();
      release(display);
      release(mic);
      try { media.setCaptureHandleConfig({handle:'', permittedOrigins:[]}); } catch (_) {}
      walking = false;
    }
    function finish() {
      if (closed) return;
      closed = true;
      win.clearTimeout(watchdog);
      recorder.onstop = recorder.onerror = recorder.ondataavailable = null;
      if (!stopping) disconnect();
      const type = (recorder.mimeType || chunks[0]?.type || '').split(';')[0].toLowerCase();
      if (!['video/webm','video/mp4'].includes(type) || !bytes) failed ||= interrupted;
      const blob = new Blob(canceled || failed ? [] : chunks, {type});
      chunks.length = 0;
      resolveDone(blob);
      if (!canceled && typeof onEnd === 'function') onEnd(blob, failed);
    }
    function stop() {
      if (stopping || closed) return done;
      stopping = true;
      if (!recorder) {
        disconnect();
        resolveDone(new Blob());
        return done;
      }
      // MediaRecorder delivers its final data asynchronously before 'stop'.
      watchdog = win.setTimeout(() => { failed ||= interrupted; finish(); }, 5000);
      try { if (recorder.state !== 'inactive') recorder.stop(); }
      catch (_) { failed ||= interrupted; }
      disconnect();
      if (failed || canceled) finish();
      return done;
    }
    function cancel() {
      canceled = true;
      stop();
      if (recorder) finish();
    }
    walking = true;
    signal?.addEventListener('abort', cancel, {once:true});
    win.addEventListener('pagehide', cancel);
    try {
      try {
        media.setCaptureHandleConfig({handle:id, exposeOrigin:false, permittedOrigins:[win.location.origin]});
        display = await media.getDisplayMedia({
          video:{displaySurface:'browser', cursor:'always', frameRate:{ideal:15,max:20},
            width:{ideal:1600,max:1920}, height:{ideal:1000,max:1200}},
          audio:false, preferCurrentTab:true, selfBrowserSurface:'include',
          surfaceSwitching:'exclude', monitorTypeSurfaces:'exclude', systemAudio:'exclude'
        });
      } catch (_) {
        throw new Error('Tab sharing was canceled or unavailable. Choose this review tab or use a voice note.');
      }
      if (stopping) { release(display); throw new Error('Walkthrough canceled.'); }
      video = display.getVideoTracks()[0];
      if (!video || video.readyState === 'ended' || !sameTab()) throw new Error(wrongTab);
      video.addEventListener('capturehandlechange', identityChanged);
      video.addEventListener('ended', stop);
      try { mic = await media.getUserMedia({audio:true, video:false}); }
      catch (error) { throw captureError(error); }
      if (stopping) { release(mic); throw new Error(failed || 'Tab sharing stopped.'); }
      if (video.readyState === 'ended' || !sameTab()) throw new Error(wrongTab);
      audio = mic.getAudioTracks()[0];
      if (!audio || audio.readyState === 'ended') throw new Error('The microphone disconnected. Please reconnect it.');
      audio.addEventListener('ended', stop);
      // Explicitly take only the tab's video and the microphone's audio.
      recorder = videoRecorder(new win.MediaStream([video, audio]));
      recorder.onstop = finish;
      recorder.onerror = () => { failed = interrupted; stop(); finish(); };
      const began = Date.now();
      recorder.ondataavailable = event => {
        if (closed || canceled || !event.data?.size) return;
        if (bytes + event.data.size > MAX_VIDEO_BYTES) {
          failed = 'This clip exceeded 36 MB. Record a shorter walkthrough.';
          stop();
          return;
        }
        bytes += event.data.size;
        chunks.push(event.data);
        if (bytes >= MAX_VIDEO_BYTES - 2000000 || Date.now() - began >= MAX_RECORDING_MS) stop();
      };
      recorder.start(1000);
      stopMeter = meter(mic, onLevel);
      limit = win.setTimeout(stop, MAX_RECORDING_MS);
      return {stop, cancel};
    } catch (error) {
      cancel();
      throw error;
    }
  }

  win.ReviewCapture = Object.freeze({getMic, getWalk});
})(window);
