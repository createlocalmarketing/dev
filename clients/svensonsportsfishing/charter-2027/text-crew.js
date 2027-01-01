(() => {
  const panel=document.getElementById('crew-text');
  if(!panel)return;
  panel.innerHTML=`
    <h2>Text the crew about a trip</h2>
    <p>Build a message for (907) 617-7465. You can review it in your messaging app before sending it.</p>
    <form>
      <label>Preferred date<input type="date" name="day"></label>
      <label>Anglers<input type="number" min="1" max="999" name="anglers" inputmode="numeric" placeholder="Group size"></label>
      <label>Fishing preference<select name="catch"><option value="">Help me choose</option><option>Salmon</option><option>Halibut</option><option>Salmon and halibut</option></select></label>
      <label>Ship, if cruising<input name="ship" maxlength="80" placeholder="Cruise ship name"></label>
      <label class="message-body">Your message<textarea readonly rows="3" name="draft"></textarea></label>
      <div class="actions">
        <a class="btn orange" href="sms:+19076177465"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h7"/></svg>Open text message</a>
        <button class="btn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>Copy message</button>
        <span role="status"></span>
      </div>
    </form>`;
  const form=panel.querySelector('form'), fields=form.elements;
  const status=panel.querySelector('[role="status"]');
  function update(){
    const count=fields.anglers.value, day=fields.day.value, fish=fields.catch.value, ship=fields.ship.value.trim();
    const msg='Hi Svenson, which Ketchikan charters are available'+(day?' on '+day:'')+
      (count&&fields.anglers.validity.valid?' for '+count+(count==='1'?' angler':' anglers'):'')+'? '+
      (fish?'We’re interested in '+fish.toLowerCase()+'.':'Could you help us choose a trip?')+
      (ship?' Our ship is '+ship+'.':'');
    fields.draft.value=msg;
    panel.querySelector('a').href='sms:+19076177465?body='+encodeURIComponent(msg);
    status.textContent='';
  }
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('input',update);
  panel.querySelector('a').addEventListener('click',event=>{if(!form.reportValidity())event.preventDefault()});
  panel.querySelector('button').addEventListener('click',async()=>{
    if(!form.reportValidity())return;
    try {await navigator.clipboard.writeText(fields.draft.value);status.textContent='Message copied.'}
    catch {fields.draft.select();status.textContent='Copy the selected message.'}
  });
  update();
})();
