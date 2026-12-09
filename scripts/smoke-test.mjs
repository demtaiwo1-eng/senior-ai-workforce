import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync('index.html','utf8');
const js=readFileSync('app.js','utf8');
const css=readFileSync('styles.css','utf8');
for(const id of ['overview','projects','workflow','evidence','reports','settings','evidenceForm','evidenceProject','evidenceGate','importData','githubSync']) assert.ok(html.includes('id="'+id+'"'),'missing UI element: '+id);
for(const feature of ['localStorage','function exportWorkspace','function syncGithub','provider-verified','reviewedAt','function openEvidence','function safeExternalUrl','function safeRepoUrl']) assert.ok(js.includes(feature),'missing workflow: '+feature);
assert.ok(css.includes('.modal-backdrop'),'missing evidence modal styling');
console.log('Command Centre smoke checks passed.');
