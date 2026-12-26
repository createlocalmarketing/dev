'use strict';
const el=id=>document.getElementById(id), projects=window.CLMProjects;
el('utah').innerHTML=window.utahGuide;
el('setup').innerHTML=window.installGuide;
const steps=[
['Chat','A buyer asks a question','“Can we tour two neighborhoods in Park City on Saturday?”','The visitor chooses an agent and agrees to share the request.','Create follow-up'],
['Task','Arrange a Park City tour','Assigned to the selected agent • Due today','The card keeps the question, the guide that prompted it and the next action together.','Draft a reply'],
['Draft','A reply for the agent to check','“Which two neighborhoods interest you? I’ll check Saturday availability and send options.”','The assistant drafts a reply. The agent checks it before anything goes out.','Review draft'],
['Review','Approve or pin a change','The first draft needs the buyer’s preferred time.','Pin a correction to this sentence or approve it as written.','Approve draft'],
['Result','One card, one history','Reply approved • Waiting for a confirmed tour','The agent follows up. Only a confirmed appointment counts toward the booking total.','Run again']
];
let revised=false;
function demo(i){
 if(!i)revised=false;
 const [name,title,body,copy,next]=steps[i];
 el('flow').innerHTML=steps.map(([n],j)=>'<button data-step="'+j+'" aria-current="'+(i===j?'step':'false')+'">'+n+'</button>').join('');
 el('scene').innerHTML='<p class="eyebrow">Step '+(i+1)+' of 5 &nbsp; / &nbsp; '+name+'</p><h3>'+title+'</h3><blockquote>'+(revised&&i===3?'“Which neighborhoods and what time on Saturday work for you? I’ll confirm availability.”':body)+'</blockquote><p>'+(revised&&i===3?'Your note and the revised draft stay on this request.':copy)+'</p><div class="actions"><button class="btn" data-step="'+((i+1)%5)+'">'+next+' →</button>'+(i===3&&!revised?'<button class="btn light" id="revise">＋ Pin a change</button>':'')+'</div>';
}
el('demo').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='revise'){revised=true;demo(3)}else demo(+b.dataset.step)};
demo(0);
const market=el('market'),project=el('project');
for(const group of ['All projects',...new Set(projects.map(p=>p.group))])market.add(new Option(group,group));
function pick(){
 const p=projects[+project.value];
 el('example').innerHTML='<article class="brief"><div><p class="eyebrow">'+p.group+'</p><h3>'+p.name+'</h3><p>'+p.buyer+'</p></div><blockquote>“'+p.chat+'”</blockquote></article><div class="trio">'+[['Source',p.source],['What the team does',p.workflow],['Approval',p.approval]].map(([a,b])=>'<article><h3>'+a+'</h3><p>'+b+'</p></article>').join('')+'</div><div class="metric"><b>Measure</b> '+p.metric+'</div>';
}
function populate(){project.replaceChildren();projects.forEach((p,i)=>{if(!market.selectedIndex||market.value===p.group)project.add(new Option(p.name,i))});pick()}
market.onchange=populate; project.onchange=pick;populate();
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
