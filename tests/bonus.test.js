import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bonusPuzzles,nextBonusIndex} from '../src/bonus.js';
import {puzzles,validatePuzzle} from '../src/puzzles.js';
test('bonus stories are distinct and structurally playable',()=>{assert.equal(bonusPuzzles.length,12);assert.ok(bonusPuzzles.every(validatePuzzle));assert.equal(new Set([...puzzles,...bonusPuzzles].map(p=>p.title)).size,puzzles.length+bonusPuzzles.length)});
test('bonus progression resumes unfinished stories and never silently repeats',()=>{assert.equal(nextBonusIndex({}),0);assert.equal(nextBonusIndex({0:{complete:true},1:{complete:false}}),1);assert.equal(nextBonusIndex(Object.fromEntries(bonusPuzzles.map((_,i)=>[i,{complete:true}]))),-1)});
