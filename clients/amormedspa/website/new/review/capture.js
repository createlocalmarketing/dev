/* Optional local microphone recording, started only on request. */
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

  win.ReviewCapture = Object.freeze({getMic});
})(window);
