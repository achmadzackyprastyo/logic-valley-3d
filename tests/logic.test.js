import test from 'node:test';import assert from 'node:assert/strict';import {routeFor,rotateTrack,nearestTarget,ROWS,COLS} from '../public/logic.js';import {questions} from '../public/questions.js';
const straight=()=>Array.from({length:ROWS},()=>Array(COLS).fill(0));
test('jalur lurus menuju B',()=>assert.equal(routeFor(straight()).station,1));
test('semua empat stasiun dapat dicapai',()=>{for(const goal of [0,1,2,3]){let g=straight(); if(goal<1){g[2][1]=4;g[2][0]=2;}else if(goal>1){g[2][1]=3;for(let c=2;c<goal;c++)g[2][c]=1;g[2][goal]=5;}let r=routeFor(g);assert.equal(r.ok,true);assert.equal(r.station,goal);}});
test('jalur putus tidak memberi jawaban',()=>{const g=straight();g[4][1]=1;assert.equal(routeFor(g).ok,false);});
test('perputaran melalui enam bentuk',()=>{let x=0;for(let i=0;i<6;i++)x=rotateTrack(x);assert.equal(x,0);});
test('deteksi sasaran dan meleset',()=>{assert.equal(nearestTarget(-3,[-9,-3,3,9],2),1);assert.equal(nearestTarget(0,[-9,-3,3,9],2),-1);});
test('bank soal valid',()=>{for(const set of Object.values(questions))for(const q of set){assert.equal(q.a.length,4);assert.ok(q.correct>=0&&q.correct<4);}});
