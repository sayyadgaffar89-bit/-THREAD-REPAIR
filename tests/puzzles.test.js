import {test} from 'node:test';
import assert from 'node:assert/strict';
import {puzzles,validatePuzzle,puzzleForDay,dayNumber} from '../src/puzzles.js';
test('all curated puzzles have valid unique mappings',()=>{assert.equal(puzzles.length,45); for(const p of puzzles) assert.ok(validatePuzzle(p),p.title); assert.equal(new Set(puzzles.map(p=>p.title)).size,puzzles.length)});
test('daily selection is deterministic and does not cycle',()=>{assert.equal(dayNumber(new Date('2026-12-08T12:00:00Z')),7);assert.equal(puzzleForDay(7).id,8);assert.equal(puzzleForDay(45),null)});
test('rejects duplicate replies',()=>{const p=structuredClone(puzzles[0]);p.pairs[1].reply=p.pairs[0].reply;assert.equal(validatePuzzle(p),false)});
