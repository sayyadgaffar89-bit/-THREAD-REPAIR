import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {puzzles,puzzleForDay,validatePuzzle} from '../src/puzzles.js';
import {bonusPuzzles,nextBonusIndex} from '../src/bonus.js';
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8').replace(/^import .*;\n/gm,'');
function open(saved){
 const dom=new JSDOM('<div id="app"></div>',{url:'https://game.example/',runScripts:'outside-only'});
 const w=dom.window;Object.assign(w,{puzzles,puzzleForDay,validatePuzzle,bonusPuzzles,nextBonusIndex,dayNumber:()=>7});
 w.scrollTo=()=>{};w.setInterval=()=>0;if(saved)w.localStorage.setItem('thread-repair-v1',saved);
 w.eval(source);return w;
}
function click(w,selector){const el=w.document.querySelector(selector);assert.ok(el,`Missing ${selector}`);el.click();}
function connect(w,id){click(w,`[data-reply="${id}"]`);click(w,`[data-parent="${id}"]`);}
test('tutorial teaches the same interaction, daily progress resumes, and bonus rounds do not alter it',()=>{
 let w=open();assert.match(w.document.body.textContent,/PLAY TODAY’S THREAD/);click(w,'[data-action="play"]');
 for(let i=0;i<3;i++)click(w,'[data-action="tutorial-next"]');
 connect(w,0);connect(w,1);assert.match(w.document.body.textContent,/You’ve got it/);click(w,'[data-action="tutorial-finish"]');
 connect(w,0);let saved=w.localStorage.getItem('thread-repair-v1');w.close();w=open(saved);
 assert.match(w.document.body.textContent,/CONTINUE THREAD/);click(w,'[data-action="play"]');assert.match(w.document.body.textContent,/1\s*\/ 4/);
 for(let i=1;i<4;i++)connect(w,i);assert.match(w.document.body.textContent,/Beautifully/);saved=w.localStorage.getItem('thread-repair-v1');let before=JSON.parse(saved).games['7'];assert.equal(before.complete,true);
 click(w,'[data-action="bonus"]');assert.match(w.document.body.textContent,/BONUS ROUND 01/);connect(w,0);connect(w,1);connect(w,2);assert.match(w.document.body.textContent,/BONUS ROUND COMPLETE/);
 let after=JSON.parse(w.localStorage.getItem('thread-repair-v1'));assert.deepEqual(after.games['7'],before);assert.equal(after.bonusGames['0'].complete,true);
 click(w,'[data-action="bonus"]');assert.match(w.document.body.textContent,/BONUS ROUND 02/);w.close();
});
test('wrong connections and hints provide feedback and do not lock a card',()=>{
 const w=open(JSON.stringify({tutorial:true,games:{},achievements:[]}));click(w,'[data-action="play"]');click(w,'[data-action="hint"]');assert.match(w.document.body.textContent,/Choose a reply first/);click(w,'[data-reply="0"]');click(w,'[data-action="hint"]');assert.match(w.document.body.textContent,/Try comment/);click(w,'[data-parent="1"]');assert.match(w.document.body.textContent,/Not quite a match/);assert.ok(w.document.querySelector('[data-reply="0"]'));w.close();
});
