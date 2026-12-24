// Browser-only example. Use a fictional page, no storage, no recording and no network calls.
function showReviewDemo(root) {
  const github='https://github.com/createlocalmarketing/dev/blob/main/0-websites/';
  root.innerHTML=`<div class="doc demo">
    <div class="over">Website review · Interactive example</div>
    <h1>From a pinned note to a verified change</h1>
    <p>Choose a section of the sample page. Add a note and see how the team would respond. Nothing leaves this tab. Use fictional comments only.</p>
    <div class="demoGrid">
    <section class="card">
      <div class="row"><h2>Sample preview</h2><span id="sampleVersion" class="badge">Version 1</span></div>
      <div class="samplePage" id="sample">
        <button data-part="nav"><b>Cedar Walks</b><span id="sampleNav">Trails &nbsp; About &nbsp; More</span></button>
        <button data-part="heading"><span class="demoTitle" id="sampleTitle">See what's out there</span><span>Join a guided walk under the trees.</span></button>
        <button data-part="action"><span id="sampleAction">Learn more</span></button>
        <span class="demoMarker" hidden id="pin">1</span>
      </div>
      <p class="mini" id="sampleHint">Choose the navigation, heading or button to mark it.</p>
    </section>
    <section class="card" id="actionsPanel" aria-live="polite"></section>
    </div>
    <section class="card"><h2>How this works on a real project</h2>
      <p>Keep the original page, revision, screen size and note together. A reviewer checks related pages and proposes a correction. The owner decides what may change. After implementation, test the reported interaction on the deployed version and send the same preview link back.</p>
      <div class="flex" style="margin-top:14px"><a class="btn primary" target="_blank" rel="noopener noreferrer" href="${github}review-demo.js">View example code</a><button class="btn" data-to="capture/1">Follow the process</button><button class="btn" data-to="handoff">Share with a chat</button></div>
    </section></div>`;
  const select = id => root.querySelector('#'+id);
  const sample = select('sample'), panel = select('actionsPanel'), marker = select('pin');
  const examples = {
    nav: {label:'Navigation', note:'I can’t tell where to find the walk schedule. Can we make More bolder?', issue:'The word “More” hides the destination. Bold text would leave the same ambiguity.', scope:'Rename More to Schedule in the navigation.', target:'sampleNav', text:'Trails   About   Schedule', check:'The schedule is named in the navigation and all three items still fit.'},
    heading: {label:'Heading', note:'Can we make the title bigger? It’s hard to tell what this site offers.', issue:'The headline does not identify the activity. Size alone would not explain the offer.', scope:'Change only the headline to “Guided woodland walks”.', target:'sampleTitle',text:'Guided woodland walks', check:'The headline describes the activity and the whole phrase is visible.'},
    action: {label:'Button', note:'Make this button brighter. I don’t know where to find dates.',issue:'A brighter button would still leave the destination unclear.',scope:'Rename Learn more to View walk dates. Keep the color and layout.',target:'sampleAction',text:'View walk dates',check:'The label names the next action and fits inside the button.'}
  };
  let chosen, mark, draft='', locked=false;
  function title(content) {
    panel.replaceChildren();
    const h=document.createElement('h2');h.textContent=content;panel.append(h);
  }
  function text(content){
    const p=document.createElement('p');p.textContent=content;panel.append(p);
  }
  function action(name,fn,primary=true){
    const b=document.createElement('button');b.className=primary?'btn primary':'btn';b.textContent=name;b.onclick=fn;panel.append(b);
  }
  function reset(){showReviewDemo(root)}
  function paintPin(){
    if(!mark)return;
    const box=mark.el.getBoundingClientRect(),bounds=sample.getBoundingClientRect();
    marker.hidden=false;
    marker.style.left=(box.left-bounds.left+mark.x*box.width)+'px';
    marker.style.top=(box.top-bounds.top+mark.y*box.height)+'px';
  }
  function choose(el,x,y){
    if(locked)return;
    for(const part of sample.querySelectorAll('button'))part.setAttribute('aria-pressed',String(part===el));
    mark={el,x,y,width:window.innerWidth};chosen=examples[el.dataset.part];draft=chosen.note;
    paintPin();edit();
  }
  function edit(){
    locked=false;
    title('1. Describe the problem');
    text(chosen.label+' · '+mark.width+' px wide · version 1');
    const note=document.createElement('textarea');
    note.setAttribute('aria-label','Review note');note.rows=4;note.maxLength=500;note.value=draft;
    panel.append(note);
    action('Review note',()=>{if(!note.value.trim()){note.focus();return}draft=note.value.trim();confirmNote()});
    action('Clear',reset,false);
  }
  function confirmNote(){
    locked=true;
    title('2. Confirm the note');
    text('1 · '+chosen.label+' at '+mark.width+' px');
    text(draft);text('This example stays in the browser. It creates no live request.');
    action('Continue example',proposal);action('Edit',edit,false);action('Discard',reset,false);
  }
  function proposal(){
    title('3. Review the proposed fix');
    if(draft!==chosen.note)text('Your note stays in this tab. This walkthrough uses the prepared example for the selected section.');
    text('Example note — '+chosen.note);text(chosen.issue);text('Proposed scope — '+chosen.scope);
    action('See the owner decision',decision);action('Hold example',hold,false);
  }
  function hold(){
    title('On hold');text('The sample stays unchanged until the owner clarifies the request.');
    action('Return to proposal',proposal);action('Start over',reset,false);
  }
  function decision(){
    title('4. Read the sample decision');
    text('In this fictional project the owner approved one change. '+chosen.scope);
    text('Only the sample page will change. This example cannot approve or edit a real website.');
    action('Show updated example',verify);action('Start over',reset,false);
  }
  function verify(){
    select(chosen.target).textContent=chosen.text;
    select('sampleVersion').textContent='Version 2';select('sampleHint').textContent='Compare the marked section with the original.';
    paintPin();title('5. Check the result');text(chosen.check);
    text('On a live review, reopen the same link at the reported width and a phone width. Confirm the result before marking it ready.');
    action('See verification steps',()=>verifyLink.click());
    action('Try another note',reset,false);
  }
  sample.querySelectorAll('button').forEach(el=>el.onclick=e=>{
    const rect=el.getBoundingClientRect();
    const scale=v=>Math.max(.06,Math.min(.94,v));
    choose(el,e.detail?scale((e.clientX-rect.left)/rect.width):.5,e.detail?scale((e.clientY-rect.top)/rect.height):.5);
  });
  const verifyLink=document.createElement('button');verifyLink.dataset.to='verify/1';verifyLink.textContent='Verification checklist';verifyLink.className='btn';root.querySelector('.demo .flex').append(verifyLink);
  title('1. Mark the issue');
  text('Try the “Learn more” button. The example separates a suggested color change from the question the visitor needs answered.');
  action('Use the button example',()=>choose(sample.querySelector('[data-part="action"]'),.55,.28));
}
