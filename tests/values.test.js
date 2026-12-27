import test from 'node:test';
import assert from 'node:assert/strict';
import {compile,execute,createState} from '../src/logo.js';
function run(source) { const state=createState(),events=[]; for(const _ of execute(compile(source),state,e=>events.push(e))) {} return {state,events,text:events.filter(e=>e.type==='text').map(e=>e.text).join('')}; }
test('manual word/list examples preserve nested structure and outer brackets',()=>{
 assert.equal(run('PRINT [[THIS IS] A [LIST STRUCTURE]]\nFPRINT [MUMBLE]\nPRINT WORD "NOW "HERE\nPRINT SENTENCE "MANGO "CHUTNEY').text,'[THIS IS] A [LIST STRUCTURE]\n[MUMBLE]\nNOWHERE\nMANGO CHUTNEY\n');
 assert.equal(run('PRINT COUNT [[A B] C]\nPRINT FIRST 45678\nPRINT BF 45678\nPRINT LAST [A [B C]]\nFPRINT BUTLAST [A B C]').text,'2\n4\n5678\nB C\n[A B]\n');
});
test('empty word/list, value equality and predicates remain distinct',()=>{
 assert.equal(run('PRINT WORDP "\nPRINT LISTP []\nPRINT EMPTYP "\nPRINT EMPTYP []\nPRINT EQUAL " []\nPRINT EQUAL [A [B]] [A [B]]\nPRINT EQUAL [A B] [B A]').text,'TRUE\nTRUE\nTRUE\nTRUE\nFALSE\nTRUE\nFALSE\n');
 for(const op of ['FIRST','F','LAST','L','BF','BL']) for(const v of ['[]','"']) assert.throws(()=>run(`PRINT ${op} ${v}`),/nonempty/);
});
test('constructors preserve inputs and flatten only the outer level',()=>{
 assert.equal(run('FPRINT LIST [THIS IS] [A LIST]\nFPRINT FPUT [THIS IS] [HOW FPUT WORKS]\nFPRINT LPUT [THIS IS] [HOW LPUT WORKS]\nFPRINT (SENTENCE [A [B]] "C [D])\nPRINT (WORD "A "B "C )\nFPRINT (LIST "A [B] "C )\nFPRINT (FPUT "A [B] [C])\nFPRINT (LPUT "A [B] [C])').text,'[[THIS IS] [A LIST]]\n[[THIS IS] HOW FPUT WORKS]\n[HOW LPUT WORKS [THIS IS]]\n[A [B] C D]\nABC\n[A [B] C]\n[A [B] C]\n[C A [B]]\n');
 assert.throws(()=>run('PRINT WORD [A] "B'),/words/);
 assert.throws(()=>run('PRINT FPUT "A "B'),/list/);
});
test('literal data never executes and word punctuation is retained',()=>{
 assert.equal(run('FPRINT [FD 20 (A) :X "HELLO]\nFPRINT [\nTO\nEND\n]').text,'[FD 20 (A) :X "HELLO]\n[TO END]\n');
 assert.equal(run('PRINT "A"\nPRINT "\nPRINT "X%Y').text,'A"\n\nX Y\n');
 assert.equal(run('FPRINT [FD 20]').state.y,0);
});
test('reporters compose with dynamic input, movement and repeat',()=>{
 const result=run('TO WALK :DATA\nFD COUNT :DATA\nPRINT FIRST :DATA\nEND\nWALK [A B C]\nREPEAT COUNT [X Y] [RT 90]');
 assert.equal(result.state.y,3);assert.equal(result.state.heading,180);assert.equal(result.text,'A\n');
 assert.equal(run('FD FIRST [25 30]').state.y,25);
 assert.throws(()=>run('TO WALK :N\nFD :N\nEND\nWALK "APPLE'),/numeric input/);
});
test('printing adds only specified separators and never changes drawing state',()=>{
 const r=run('(TYPE "A "B ) TYPE "C (PRINT [D E] "F ) FPRINT []');
 assert.equal(r.text,'A BCD E F\n[]\n');assert.deepEqual(r.state,createState());
 const iterator=execute(compile('REPEAT 9007199254740991 [PRINT "X]'));for(let i=0;i<10;i++)assert.equal(iterator.next().done,false);iterator.return();assert.equal(iterator.next().done,true);
});
test('expression syntax, nesting and reserved names fail before drawing',()=>{
 for(const source of ['FD 10 PRINT FIRST','FD 10 PRINT (WORD "A "B','FD 10 COUNT [A]','PRINT FD 10','PRINT [A','PRINT (LIST "A)']) assert.throws(()=>compile(source),/Line/);
 assert.throws(()=>compile('PRINT '+'FIRST '.repeat(130)+'[A]'),/nesting limit/);
 assert.throws(()=>compile('PRINT '+'['.repeat(129)+'A'+']'.repeat(129)),/nesting limit/);
 for(const name of ['PRINT','WORD','COUNT','F','L','SE'])assert.throws(()=>compile(`TO ${name}\nEND`),/Invalid procedure/);
});
