import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Engine} from '../public/engine.js';
import {CENTERS,TARGET_Z,PIKO,railX,slingWorld,railWorld} from '../public/world.js';
import {scrambledGrid} from '../public/logic.js';
function fakeGL(){
 let drawCount=0;return new Proxy({get drawCount(){return drawCount},createShader:()=>({}),createProgram:()=>({}),createBuffer:()=>({}),getShaderParameter:()=>true,getProgramParameter:()=>true,getAttribLocation:()=>0,getUniformLocation:()=>({}),drawArrays:()=>{drawCount++}}, {get:(obj,key)=>key in obj?obj[key]:typeof key==='string'&&/^[A-Z_]+$/.test(key)?1:()=>{}});
}
class MockElement{
 constructor(tag='div',id=''){this.tagName=tag;this.id=id;this.children=[];this.style={setProperty(k,v){this[k]=v}};this.dataset={};this.events={};this.attrs={};this.className='';this.textContent='';this.disabled=false;this.clientWidth=850;this.clientHeight=510;this.width=0;this.height=0;this.classList={add:(...n)=>this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...n])].join(' '),remove:(...n)=>this.className=this.className.split(/\s+/).filter(x=>!n.includes(x)).join(' '),toggle:(n,force)=>{let set=new Set(this.className.split(/\s+/).filter(Boolean));let on=force??!set.has(n);on?set.add(n):set.delete(n);this.className=[...set].join(' ');return on;}}}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els;this.html=''}
 set innerHTML(v){this.html=v;this.children=[...v.matchAll(/class="answer"/g)].map(()=>{let el=new MockElement();el.className='answer';return el})}
 get innerHTML(){return this.html||''}
 querySelectorAll(s){return this.children.filter(el=>el.className.split(/\s+/).includes(s.slice(1)))}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,fn){this.events[k]=fn}
 getContext(){return this.gl??=fakeGL()}
 getBoundingClientRect(){return {left:0,top:0,width:this.clientWidth,height:this.clientHeight}}
 setPointerCapture(){} scrollIntoView(){} showModal(){} close(){}
 trigger(k,extra){this.events[k]?.({preventDefault(){},...extra})}
}
function setup(){let map=new Map(),html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');for(const [,id] of html.matchAll(/id="([^"]+)"/g))map.set(id,new MockElement('div',id));globalThis.document={getElementById:id=>map.get(id),createElement:tag=>new MockElement(tag),querySelectorAll:()=>[]};globalThis.window={innerWidth:1400,scrollTo(){}};globalThis.devicePixelRatio=1;globalThis.IntersectionObserver=class{observe(){}};globalThis.ResizeObserver=class{observe(){}};let cache={};globalThis.localStorage={getItem:k=>cache[k]||null,setItem:(k,v)=>cache[k]=v};let queued,clock=performance.now();globalThis.requestAnimationFrame=fn=>queued=fn;return {get:id=>map.get(id),frame:()=>queued(clock+=20000),cache}}
test('mesin 3D membentuk geometri dan menempatkan sasaran di layar desktop/mobile',()=>{globalThis.devicePixelRatio=1;for(const [w,h] of [[850,510],[350,400]]){const canvas=new MockElement('canvas');canvas.clientWidth=w;canvas.clientHeight=h;const engine=new Engine(canvas);let mobile=w<h;engine.begin(mobile?[0,19.8,35.2]:[0,18,32],[0,0,-1],mobile?61:43);slingWorld(engine,{time:0,piko:PIKO,drag:false,aim:null,flight:null,hit:null});assert.ok(canvas.gl.drawCount>100);for(const p of [...CENTERS.map(x=>[x,2.92,TARGET_Z]),PIKO]){const {x,y}=engine.project(p);assert.ok(x>0&&x<w&&y>0&&y<h,JSON.stringify({w,h,x,y}))}engine.begin(mobile?[0,28.6,24.2]:[0,26,22],[0,0,0],mobile?57:42);railWorld(engine,{grid:scrambledGrid(()=>.3),activePath:[],trainPos:[railX(1),.59,10.1],trainAngle:0,time:0,hit:null});for(let i=0;i<4;i++){const {x,y}=engine.project([railX(i),2.63,-10.2]);assert.ok(x>0&&x<w&&y>0&&y<h)} }});
test('integrasi: tarik ketapel, jawaban salah, keyboard, skor, validasi rel dan progres tersimpan',async()=>{const {get,frame,cache}=setup();await import('../public/game.js');const can=get('sl-canvas'),key=k=>can.trigger('keydown',{key:k});assert.ok(get('sl-question').textContent.includes('jadwal piket'));let cursor=get('sl-cursor'),x=parseFloat(cursor.style.left),y=parseFloat(cursor.style.top);
 can.trigger('pointerdown',{pointerId:1,clientX:x,clientY:y});can.trigger('pointermove',{pointerId:1,clientX:x+3/10.5*can.clientWidth*.18,clientY:y+can.clientHeight*.165});can.trigger('pointerup',{pointerId:1});frame();assert.ok(get('sl-feedback').children[0].textContent.includes('Belum tepat'));assert.equal(get('totalScore').textContent,0);get('sl-feedback').children[2].onclick();frame();
 for(let i=0;i<2;i++)key('ArrowUp');for(let i=0;i<6;i++)key('ArrowLeft');key('Enter');frame();assert.equal(get('totalScore').textContent,85);assert.equal(get('totalDone').textContent,1);assert.ok(get('sl-feedback').children[0].textContent.includes('Benar'));get('sl-feedback').children[2].onclick();assert.ok(get('sl-question').textContent.includes('Deret'));
 const tiles=get('rail-tiles').children;function setTrack(r,c,shape){let tile=tiles[r*4+c];for(let i=0;i<6&&!tile.attrs['aria-label'].endsWith(shape);i++)tile.onclick();assert.ok(tile.attrs['aria-label'].endsWith(shape));}
 setTrack(4,1,'lurus kiri-kanan');get('rail-run').onclick();assert.ok(get('rail-status').textContent.includes('Rel tidak tersambung'));
 setTrack(4,1,'lurus utara-selatan');setTrack(3,1,'lurus utara-selatan');setTrack(2,1,'belok timur-selatan');setTrack(2,2,'belok utara-barat');setTrack(1,2,'lurus utara-selatan');setTrack(0,2,'lurus utara-selatan');get('rail-run').onclick();frame();assert.equal(get('totalScore').textContent,185);assert.equal(get('totalDone').textContent,2);assert.ok(get('rail-feedback').children[0].textContent.includes('Benar'));const saved=JSON.parse(cache['logic-valley-progress-v1']);assert.equal(saved.slingshot.index,1);assert.equal(saved.rail.index,1);});
