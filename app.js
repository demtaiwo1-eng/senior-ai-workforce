const STORAGE_KEY = 'saw_command_centre_v2';
const seedRepos = [
  ['Winning-game-','Booking / marketplace'],['massescoalitionfornigeria.github.io','Public website'],['masses-coalition-of-nigeria-news','News platform'],['massescoalitionfornigeria','Community platform'],['Stem','Audio production'],['amalaandpalmwinefestival.github.io','Festival website'],['stem.github.io','Audio web client'],['sharafadeenalli','Analytics platform'],['sharafadeenalli.github.io','Analytics website'],['bimboadekanmbi','Business platform'],['bimboadekanmbi.github.io','Business website'],['donfedrep','Constituency platform'],['donfedrep.github.io','Constituency website'],['macjohnzonholidaytravels','Travel platform'],['electiononline','Election support'],['electiononline.github.io','Election website'],['igbajopolytechnicsannex','Education platform'],['igbajopolytechnicsannex.github.io','Education website'],['senior-ai-workforce','Command centre'],['amalaandpalmwinefestival','Festival platform'],['predictivewinning','Sports research'],['boatswaingroup.github.io','Property website']
];
const profileGates = {
  'Stem':['Upload and MIME validation','Six-stem separation','Aligned vocal layers','Timeline editing','Specific WAV downloads','Complete stem ZIP','Supabase persistence','Chromium end-to-end'],
  'stem.github.io':['Fresh landing session','Upload flow','Separation queue','Timeline and playback','Download validation','Mobile Chromium'],
  'amalaandpalmwinefestival':['Guest registration','Vendor onboarding','Organizer approvals','Marketplace','Ticketing and QR','Wallet and receipts','Settlements','Notifications','Role security'],
  'predictivewinning':['Labelled odds archive','Chronological holdouts','Calibration coverage','Competition-specific validation','Fresh price reconciliation','Selection-level evidence','No relaxed gates'],
  'electiononline':['Role-based portals','Offline queue integrity','Audit provenance','Security controls','Observer and legal workflows','Recovery and reconciliation'],
  'sharafadeenalli':['Source-backed metrics','Social provider permissions','Relevance matching','Analytics validation','Chromium tests'],
  'Winning-game-':['Customer and vendor portals','Payment verification','Booking state machine','Notifications','Android compatibility'],
  'boatswaingroup.github.io':['Responsive property pages','Secure API integration','Mobile browser tests']
};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeExternalUrl(value){try{const url=new URL(String(value||''));return url.protocol==='https:'?url.href:'#';}catch{return '#';}}
function safeRepoUrl(value){const raw=String(value||'').trim();if(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(raw))return 'https://github.com/'+raw;return safeExternalUrl(raw);}
function loadState(){
  try{
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if(current && Array.isArray(current.projects) && Array.isArray(current.evidence)) return current;
    const old = JSON.parse(localStorage.getItem('saw_projects') || '[]');
    return {version:2,projects:Array.isArray(old)?old:[],evidence:[],activity:[],githubRepos:[],githubSyncedAt:null};
  }catch{return {version:2,projects:[],evidence:[],activity:[],githubRepos:[],githubSyncedAt:null};}
}
let state = loadState();
let step = 0;
function save(message){
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render();
  if(message) $('#backupStatus').textContent = message;
}
function gatesFor(repo){return profileGates[repo] || ['Repository scope and ownership confirmed','Core workflow validated','Automated tests passed','Security and release checks passed'];}
function projectKey(repo){return 'repo:'+repo;}
function allItems(){
  const repos = seedRepos.map(([name,domain])=>({id:projectKey(name),name,domain,repository:'https://github.com/demtaiwo1-eng/'+encodeURIComponent(name),gates:gatesFor(name),kind:'GitHub repository'}));
  const live = state.githubRepos.map(r=>({id:projectKey(r.name),name:r.name,domain:r.description||'GitHub repository',repository:r.html_url,gates:gatesFor(r.name),kind:'GitHub repository',updated_at:r.updated_at,private:r.private}));
  const map = new Map(repos.map(x=>[x.name,x]));
  live.forEach(x=>map.set(x.name,{...map.get(x.name),...x}));
  return [...map.values(),...state.projects.map(p=>({...p,repository:safeRepoUrl(p.repository),kind:'Application workspace'}))];
}
function verifiedGates(id){return new Set(state.evidence.filter(e=>e.projectId===id && e.status==='provider-verified').map(e=>e.gate));}
function score(p){const gates=p.gates||[];if(!gates.length)return 0;const done=verifiedGates(p.id);return Math.round(gates.filter(g=>done.has(g)).length/gates.length*100);}
function status(p){const n=score(p);return n===100?'All gates independently verified':n>0?'Evidence verified / in progress':'Unassessed';}
function addActivity(message){state.activity.unshift({message,at:new Date().toISOString()});state.activity=state.activity.slice(0,30);}
function render(){
  const items=allItems(), apps=state.projects;
  $('#repoCount').textContent=String(items.filter(x=>x.kind==='GitHub repository').length);
  $('#appCount').textContent=String(apps.length);
  const scored=items.filter(x=>(x.gates||[]).length);
  $('#overall').textContent=(scored.length?Math.round(scored.reduce((a,p)=>a+score(p),0)/scored.length):0)+'%';
  $('#attention').textContent=String(state.evidence.filter(e=>e.status!=='provider-verified').length);
  $('#repoList').innerHTML=items.slice(0,9).map(p=>'<article class="repo-card"><b>'+esc(p.name)+'</b><p>'+esc(p.domain)+'</p><span class="status">● '+esc(status(p).toUpperCase())+'</span><div class="repo-actions"><a href="'+esc(safeRepoUrl(p.repository))+'" target="_blank" rel="noreferrer">Open repository</a><button class="outline small" data-evidence="'+esc(p.id)+'">Add evidence</button></div></article>').join('');
  const query=($('#filter')?.value||'').toLowerCase();
  $('#allProjects').innerHTML='<table class="project-table"><thead><tr><th>Project / repository</th><th>Type</th><th>Status</th><th>Verified progress</th><th>Actions</th></tr></thead><tbody>'+items.filter(p=>(p.name+' '+p.domain).toLowerCase().includes(query)).map(p=>'<tr><td><b>'+esc(p.name)+'</b><br><a href="'+esc(p.repository)+'" target="_blank" rel="noreferrer">Open source ↗</a></td><td>'+esc(p.kind)+'</td><td><span class="status">'+esc(status(p))+'</span></td><td>'+score(p)+'%</td><td><button class="outline small" data-evidence="'+esc(p.id)+'">Submit evidence</button></td></tr>').join('')+'</tbody></table>';
  $('#evidenceList').innerHTML=state.evidence.length?'<table class="project-table"><thead><tr><th>Project</th><th>Gate</th><th>Evidence</th><th>Status</th><th>Submitted</th><th>Action</th></tr></thead><tbody>'+state.evidence.map(e=>'<tr><td>'+esc(e.projectName)+'</td><td>'+esc(e.gate)+'</td><td><a href="'+esc(safeExternalUrl(e.reference))+'" target="_blank" rel="noreferrer">'+esc(e.kind)+' · '+esc(e.source)+'</a></td><td><span class="status">'+esc(e.status.toUpperCase())+'</span></td><td>'+new Date(e.submittedAt).toLocaleString()+'</td><td><button class="outline small" data-review="'+esc(e.id)+'">'+(e.reviewedAt?'Reviewed':'Mark reviewed')+'</button></td></tr>').join('')+'</tbody></table>':'<div class="empty">No evidence submitted. Add links to test runs, pull requests, audits or deployments.</div>';
  $('#evidenceSummary').textContent=state.evidence.filter(e=>e.reviewedAt).length+' locally reviewed · '+state.evidence.filter(e=>!e.reviewedAt).length+' awaiting review · 0 provider-verified';
  $('#reportsList').innerHTML=apps.length?apps.map(p=>'<article class="report"><b>'+esc(p.name)+'</b><p class="muted">'+esc(status(p))+' · Priority: '+esc(p.priority||'Normal')+'</p><strong>'+score(p)+'% independently verified</strong><div class="bar"><i style="width:'+score(p)+'%"></i></div><p class="muted">Acceptance gates: '+esc((p.gates||[]).join(' · '))+'</p><p class="muted">Submitted evidence: '+state.evidence.filter(e=>e.projectId===p.id).length+' · Local review never counts as independent verification.</p></article>').join(''):'<div class="empty">No application reports yet. Create a project to begin tracking progress.</div>';
  $('#activity').innerHTML=state.activity.length?state.activity.slice(0,8).map(a=>'<div class="activity-row"><span>'+esc(a.message)+'</span><small>'+new Date(a.at).toLocaleString()+'</small></div>').join(''):'<div class="empty">No activity recorded yet.</div>';
  $('#githubStatus').textContent=state.githubSyncedAt?'Last public GitHub sync: '+new Date(state.githubSyncedAt).toLocaleString()+' · '+state.githubRepos.length+' repositories returned.':'No live GitHub sync has run in this browser yet.';
  $('#storageMode').textContent='LOCAL DEVICE STORAGE';
  bindDynamic();
}
function goto(v){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id===v));document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.view===v));if(v==='workflow')setStep(0);}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.view)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
$('#newProjectTop').onclick=()=>goto('workflow');
function setStep(n){step=n;document.querySelectorAll('.formstep').forEach(x=>x.classList.toggle('active',Number(x.dataset.step)===step));document.querySelectorAll('#steps span').forEach((x,i)=>x.classList.toggle('current',i===step));$('#back').disabled=step===0;$('#next').classList.toggle('hidden',step===3);$('#create').classList.toggle('hidden',step!==3);$('#stepLabel').textContent='Step '+(step+1)+' of 4';}
$('#back').onclick=()=>setStep(Math.max(0,step-1));
$('#next').onclick=()=>{const current=document.querySelector('.formstep[data-step="'+step+'"]');const bad=[...current.querySelectorAll('[required]')].find(x=>!x.value.trim());if(bad){bad.reportValidity();return;}setStep(Math.min(3,step+1));};
$('#intake').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);const p=Object.fromEntries(fd.entries());p.platforms=fd.getAll('platforms');p.createdAt=new Date().toISOString();p.status='Planning / Unassessed';p.gates=String(p.acceptance||p.features||'').split(/[\n;]+/).map(x=>x.trim()).filter(Boolean).slice(0,40);if(!p.gates.length)p.gates=['Core workflow validated','Automated tests passed','Security and release checks passed'];p.id='app:'+((crypto.randomUUID&&crypto.randomUUID())||Date.now());state.projects.push(p);addActivity('Created application workspace: '+p.name);save();e.target.reset();goto('reports');};
function openEvidence(id){const p=allItems().find(x=>x.id===id);if(!p)return;const select=$('#evidenceProject');select.innerHTML=allItems().map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');select.value=id;fillGates();$('#evidenceModal').classList.remove('hidden');}
function fillGates(){const id=$('#evidenceProject').value;const p=allItems().find(x=>x.id===id);$('#evidenceGate').innerHTML=(p?.gates||['Repository assessment']).map(g=>'<option>'+esc(g)+'</option>').join('');}
$('#evidenceProject').onchange=fillGates;
$('#newEvidence').onclick=()=>openEvidence(allItems()[0]?.id);
$('#closeEvidence').onclick=$('#cancelEvidence').onclick=()=>$('#evidenceModal').classList.add('hidden');
$('#evidenceForm').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);const id=fd.get('projectId');const p=allItems().find(x=>x.id===id);const record={id:(crypto.randomUUID&&crypto.randomUUID())||String(Date.now()),projectId:id,projectName:p?.name||'Unknown project',gate:fd.get('gate'),kind:fd.get('kind'),source:fd.get('source'),reference:fd.get('reference'),status:'submitted',submittedAt:new Date().toISOString()};state.evidence.unshift(record);addActivity('Evidence submitted for '+record.projectName+' · '+record.gate);save();$('#evidenceModal').classList.add('hidden');e.target.reset();goto('evidence');};
function bindDynamic(){document.querySelectorAll('[data-evidence]').forEach(b=>b.onclick=()=>openEvidence(b.dataset.evidence));document.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{const e=state.evidence.find(x=>x.id===b.dataset.review);if(e&&!e.reviewedAt){e.reviewedAt=new Date().toISOString();addActivity('Evidence locally reviewed: '+e.projectName+' · '+e.gate);save();}});}
$('#filter').oninput=render;
async function syncGithub(){const buttons=[$('#githubSync'),$('#githubSyncSettings')].filter(Boolean);buttons.forEach(b=>{b.disabled=true;b.textContent='Syncing…';});try{const r=await fetch('https://api.github.com/users/demtaiwo1-eng/repos?per_page=100&sort=updated',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error('GitHub returned HTTP '+r.status);const data=await r.json();state.githubRepos=data.map(x=>({name:x.name,html_url:x.html_url,description:x.description,updated_at:x.updated_at,private:x.private,default_branch:x.default_branch}));state.githubSyncedAt=new Date().toISOString();addActivity('Refreshed public GitHub repository inventory ('+data.length+' repositories).');save();}catch(err){alert('GitHub sync could not complete: '+err.message);}finally{buttons.forEach(b=>{b.disabled=false;b.textContent=b.id==='githubSync'?'↻ Sync public GitHub':'Refresh public GitHub repositories';});}}
$('#githubSync').onclick=syncGithub;$('#githubSyncSettings').onclick=syncGithub;
function exportWorkspace(){const payload={product:'Senior AI Workforce Command Centre',version:2,exportedAt:new Date().toISOString(),projects:state.projects,evidence:state.evidence,activity:state.activity,githubRepos:state.githubRepos,githubSyncedAt:state.githubSyncedAt};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='senior-ai-workforce-backup.json';a.click();URL.revokeObjectURL(url);$('#backupStatus').textContent='Workspace backup exported.';}
$('#exportData').onclick=exportWorkspace;$('#exportSettings').onclick=exportWorkspace;
$('#importData').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const parsed=JSON.parse(await file.text());if(!Array.isArray(parsed.projects)||!Array.isArray(parsed.evidence))throw new Error('Backup file is missing required project/evidence arrays.');if(!confirm('Import and replace the current local workspace data? Export a backup first if needed.'))return;state={version:2,projects:parsed.projects,evidence:parsed.evidence,activity:Array.isArray(parsed.activity)?parsed.activity:[],githubRepos:Array.isArray(parsed.githubRepos)?parsed.githubRepos:[],githubSyncedAt:parsed.githubSyncedAt||null};save('Workspace backup imported.');}catch(err){alert('Import failed: '+err.message);}finally{e.target.value='';}};
render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));