import {lerp,qBezier} from './engine.js';
import {TRACKS} from './logic.js';
export const COLORS=['#ed7951','#3698d7','#8a64d3','#2eaa78'];
const PALE=['#ffb396','#8ed7ff','#c7afff','#9fe4b4'];
export const CENTERS=[-9,-3,3,9],TARGET_Z=-10;
export const PIKO=[0,3.15,8.1],TILE=3.25,START_COL=1;
export const railX=c=>(c-1.5)*TILE,railZ=r=>(r-2)*TILE;
export const railCenter=(r,c)=>[railX(c),.56,railZ(r)];
const EDGE=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];
const add=(a,b,s=1)=>a.map((v,i)=>v+b[i]*s);
const seed=(n)=>{let s=Math.sin(n*72.387+24.82)*43758.5453;return s-Math.floor(s)};
function tree(e,x,z,size=1,kind=0){let y=.1;e.cyl([x,y+1.05*size,z],[.19*size,2.1*size,.19*size],'#966444');if(kind===1){for(let k=0;k<3;k++)e.cone([x,1.4*size+k*.7*size,z],[(1.25-k*.22)*size,2.04*size,(1.25-k*.22)*size],['#307e64','#3b9872','#67bb81'][k]);}else{e.ball([x,2.65*size,z],[1.15*size,1.2*size,1.05*size],'#4cb47a');e.ball([x-.7*size,2.18*size,z],[.85*size,.8*size,.9*size],'#73cc76');e.ball([x+.68*size,2.2*size,z],[.8*size,.78*size,.88*size],'#3b9965');for(let i=0;i<3;i++)e.ball([x+(seed(i+z)-.5)*1.7*size,2.6*size,z+.87*size],[.16*size,.16*size,.16*size],'#f6bd4e');}}
function rock(e,x,z,s){e.ball([x,.32*s,z],[s,.51*s,s*.82],'#a1b2a9',.9,.08);e.ball([x+.42*s,.16*s,z+.4*s],[.55*s,.3*s,.43*s],'#c3cbb7')}
function flower(e,x,z,s=1,col='#ffe68a'){e.cyl([x,.25*s,z],[.035*s,.5*s,.035*s],'#3d8959');for(let j=0;j<5;j++){let a=j*Math.PI*2/5;e.ball([x+Math.cos(a)*.15*s,.55*s,z+Math.sin(a)*.15*s],.115*s,col)}e.ball([x,.58*s,z],.09*s,'#fa9a43')}
function fence(e,x,z,n=4,rot=0){const dir=[Math.cos(rot),0,Math.sin(rot)];for(let i=0;i<n;i++){let p=add([x,.48,z],dir,i*1.25);e.box(p,[.16,.96,.16],'#fff0bc');e.ball([p[0],.96,p[2]],[.14,.1,.14],'#d19d61');if(i<n-1)for(let y of [.35,.73])e.rod([p[0],y,p[2]],add([p[0],y,p[2]],dir,1.25),.07,'#dfbd81')}}
function cloud(e,x,y,z,s){for(let i=0;i<4;i++)e.ball([x+i*.65*s,y+Math.sin(i)*.25*s,z],[.85*s,.51*s,.65*s],'#f7fff8')}
function terrain(e,rail=false,time=0){
 e.box([0,-2.5,0],[140,.2,140],'#72c9dc');
 for(let i=0;i<30;i++){let x=(seed(i+20)-.5)*57,z=(seed(i+60)-.5)*64;if(Math.abs(x)<16&&Math.abs(z)<18)continue;e.box([x,-2.36,z],[1+seed(i+89)*2,.025,.09],'#b3ebeb',seed(i)*1.2);}
 const sx=rail?11.8:17.2,sz=rail?13.5:16.8;
 e.cyl([0,-1.42,0],[sx,2,sz],'#af9569');e.cyl([0,-.40,0],[sx+.12,.35,sz+.12],'#d2bb84');e.cyl([0,-.15,0],[sx+.22,.36,sz+.22],rail?'#92c782':'#91cb73');
 for(let i=0;i<17;i++){let a=i*Math.PI*2/17;let x=Math.cos(a)*(sx-1.25),z=Math.sin(a)*(sz-1.2);if(z>10&&Math.abs(x)<6)continue;if(i%3===0)rock(e,x,z,.7+seed(i)*.6);else tree(e,x,z,.75+seed(i+9)*.48,rail?1:i%2)}
 const edges=rail?9.3:14;for(let i=0;i<12;i++){let x=(i%2?-1:1)*(edges-1.4+seed(i+8)*.7),z=-9+Math.floor(i/2)*3.2;flower(e,x,z,.8+seed(i)*.6,i%2?'#ffb0cd':'#fff0a1')}
 for(let i=0;i<5;i++){let x=(i-2)*19+7;let z=-38-seed(i+66)*13;e.cone([x,-.2,z],[10+seed(i+14)*7,13+seed(i+3)*8,11],'#67abb0');e.cone([x,5,z],[5,6,6],'#bfe2d7')}
 cloud(e,-23+.35*Math.sin(time*.2),11,-27,2.5);cloud(e,14,13,-34,3.1);cloud(e,29,8,-14,1.6);
}
function mushroom(e,x,z,s=1,col='#ef7e77'){e.cyl([x,.29*s,z],[.15*s,.56*s,.15*s],'#fff1bc');e.ball([x,.60*s,z],[.48*s,.27*s,.48*s],col);for(let j=0;j<3;j++)e.ball([x+Math.cos(j*2.1)*.24*s,.81*s,z+Math.sin(j*2.1)*.24*s],[.095*s,.04*s,.095*s],'#fff4bf')}
function gem(e,x,z,s,col){e.cyl([x,.12,z],[.62*s,.24,.62*s],'#c8b785');e.draw('cone',[x,.8*s,z],[.5*s,.9*s,.5*s],col);e.draw('cone',[x,.42*s,z],[.5*s,.62*s,.5*s],col,0,Math.PI);}
function flag(e,x,z,col){e.cyl([x,1.6,z],[.06,3.2,.06],'#f6e0a3');e.ball([x,3.25,z],.13,'#eeecc1');e.box([x+.48,2.81,z],[.92,.59,.12],col);e.box([x+.73,2.81,z+.075],[.13,.36,.035],'#fff1b8')}
function platform(e,x,z,i,rail=false){
 const c=COLORS[i],p=PALE[i];
 e.ball([x,.035,z],[rail?1.65:2.38,.025,rail?1.58:2.2],'#75a96d');
 if(rail){
  e.box([x,.32,z],[2.9,.65,3.1],'#c4ac7a');e.box([x,.68,z],[3.0,.14,3.1],p);
  e.box([x,1.25,z-.75],[2.7,1.1,1.39],c);e.box([x,2.02,z-.75],[2.98,.24,1.68],p);
  e.box([x,1.25,z+.05],[1.15,1.05,.15],'#263f4a');
  for(let dx of [-1.05,1.05]){e.box([x+dx,1.35,z+.04],[.4,.55,.12],'#d6f6ed');e.box([x+dx,.95,z+.6],[.17,.6,.17],c);}
  e.rod([x-1.4,.70,z+1.56],[x-1.4,.7,z-.2],.06,'#f6e4bd');e.rod([x+1.4,.7,z+1.56],[x+1.4,.7,z-.2],.06,'#f6e4bd');
 }else{
  e.cyl([x,.21,z],[2.18,.42,1.75],'#b79b6f');e.cyl([x,.51,z],[2.10,.24,1.67],p);e.cyl([x,.69,z],[1.83,.15,1.44],c);
  for(let dx of [-1.65,1.65]){e.box([x+dx,1.38,z],[.28,1.5,.35],c);e.ball([x+dx,2.22,z],.24,p)}
  e.box([x,2.13,z],[3.08,.3,.42],p);
  e.cyl([x,1.25,z+.15],[.75,.65,.75],c);e.cyl([x,1.67,z+.15],[.7,.15,.7],p);e.ball([x,1.85,z+.15],[.35,.25,.35],'#fff3b8');
  e.rod([x-1.5,.9,z+1.25],[x+1.5,.9,z+1.25],.08,p);
 }
}
export function mascot(e,p,ang=0,scale=1,faceBack=false){
 let ox=p[0],oy=p[1],oz=p[2],c=Math.cos(ang),s=Math.sin(ang);
 const pos=(x,y,z)=>[ox+scale*(x*c+z*s),oy+scale*y,oz+scale*(-x*s+z*c)];
 const ball=(x,y,z,sizes,col,rz=0)=>e.ball(pos(x,y,z),sizes.map(n=>n*scale),col,ang,rz);
 ball(0,0,0,[.9,.8,.9],'#4acb9d');ball(0,-.17,.36,[.66,.60,.61],'#c4f3c9'); // face points to -Z
 ball(-.72,-.1,.03,[.36,.37,.61],'#289d88',.18);ball(.72,-.1,.03,[.36,.37,.61],'#289d88',-.18);
 ball(0,.66,-.02,[.54,.39,.52],'#51d8a4');
 for(let side of [-1,1]){
  ball(side*.46,.27,-.61,[.36,.40,.21],'#fffdf1');ball(side*.46,.25,-.779,[.17,.22,.085],'#183b42');ball(side*.42,.33,-.835,[.055,.075,.035],'#fff');
  ball(side*.62,-.08,-.6,[.20,.12,.11],'#f4a6ac');ball(side*.83,-.08,.12,[.115,.15,.19],'#f4a6ac');
  ball(side*.42,-.67,-.12,[.27,.17,.37],'#ffb757');
 }
 ball(0,-.16,-.82,[.22,.12,.19],'#f5af55');ball(0,-.24,-.79,[.14,.06,.15],'#763f36');
 // oversized side/back flight goggles, tiny antenna and cape
 for(let side of [-1,1]){ball(side*.86,.17,.02,[.15,.25,.27],'#ffda73');ball(side*.94,.17,.02,[.09,.16,.17],'#3b777e')}
 e.rod(pos(0,.77,.06),pos(-.14,1.15,.04),.07*scale,'#317b64');ball(-.14,1.17,.04,[.17,.17,.17],'#ffd267');
 ball(0,-.15,.81,[.34,.38,.19],'#ffb64e');ball(0,.12,.89,[.2,.09,.11],'#fff0b1');ball(0,-.12,1.0,[.16,.14,.05],'#fff5b6');
 if(faceBack){ball(-.24,.21,.79,[.16,.19,.09],'#fff9f0');ball(.24,.21,.79,[.16,.19,.09],'#fff9f0');ball(-.24,.21,.86,[.075,.095,.045],'#204646');ball(.24,.21,.86,[.075,.095,.045],'#204646');}
}
export function slingWorld(e,{time,piko,drag,aim,flight,hit}){
 terrain(e,false,time);
 // central sand path and decorative game elements
 e.box([0,.07,-.5],[23,.1,20.0],'#bcdf8b');e.box([0,.14,2],[5,.08,15],'#e5ca93');
 for(let i=0;i<12;i++){let z=7-i*1.45;e.box([0,.19,z],[.13,.025,.68],'#f6ecd0');}
 for(let i=0;i<4;i++){platform(e,CENTERS[i],TARGET_Z,i);flag(e,CENTERS[i]-1.9,TARGET_Z-1.8,COLORS[i]);e.box([CENTERS[i],.22,-6.9],[1.2,.08,1.2],PALE[i],Math.PI/4);}
 fence(e,-13,5,4,Math.PI/2);fence(e,13,5,4,Math.PI/2);fence(e,-11,-12.9,5);fence(e,5,-12.9,5);
 for(let x of [-6,6]){e.box([x,.27,5.5],[1.3,.55,1.3],'#c79250',.25);e.box([x,.6,5.5],[1.4,.14,1.4],'#eaca80',.25);e.box([x,.69,5.5],[1.2,.08,.18],'#8b6546',.25);e.ball([x,1.1,5.5],.34,'#ffd451')}
 // Colorful ornaments frame the play space without obstructing trajectories.
 for(let side of [-1,1]){for(let j=0;j<3;j++){let x=side*(10.8+j*.72),z=2.8-j*3.4;gem(e,x,z,.8+j*.16,['#6adfe2','#f5b65c','#c4a4f0'][j]);mushroom(e,x+side*.8,z+.75,.9,j%2?'#f5bd56':'#ef817c')}
 for(let j=0;j<3;j++){let x=side*(4.5+j*1.8),z=-2.0+Math.sin(j)*1.1;e.cyl([x,.19,z],[.47,.15,.45],['#f5e5a1','#a6e4d3','#ffcab1'][j]);e.box([x,.28,z],[.39,.08,.39],['#ffbe75','#6ccfb0','#ea90af'][j],Math.PI/4);}
 }
 // slingshot anchored into wooden stump
 e.cyl([0,.35,8.7],[1.65,.7,1.55],'#c69c60');e.cyl([0,.75,8.7],[1.62,.2,1.51],'#f3d8a2');e.cyl([0,1.18,8.9],[.29,.85,.29],'#9c653a');
 for(let s of [-1,1]){e.rod([0,1.35,8.9],[s*.82,2.63,8.65],.21,'#a96839');e.rod([s*.82,2.63,8.65],[s*1.04,3.12,8.55],.21,'#c28a4e');e.ball([s*1.04,3.12,8.55],.25,'#f7c777');e.cyl([s*.86,2.83,8.6],[.245,.25,.245],'#6c4933',0,-s*.22)}
 let pouch=flight?[0,2.82,8.5]:piko;
 for(let s of [-1,1])e.rod([s*1.03,2.96,8.55],[pouch[0]+s*.22,pouch[1]+.03,pouch[2]],.105,'#5c4540');
 if(!flight&&drag&&aim){for(let i=1;i<17;i++){let t=i/17,b=trajectory(piko,aim.point,t);e.ball(b,i%3===0?.105:.065,aim.idx>=0?'#fff8c9':'#fdfef3')}e.ball([aim.point[0],.31,aim.point[2]],[.6,.08,.6],aim.idx>=0?'#ffec9d':'#f4a88f')}
 if(hit!==null){e.cyl([CENTERS[hit],.84,TARGET_Z],[2.28,.13,1.9],'#fff8af');}
 e.ball([piko[0],.1,piko[2]],[.84,.045,.76],'#77a96b');
 mascot(e,piko,flight?Math.atan2(-flight.end[0],Math.max(1,PIKO[2]-flight.end[2])):0,1.35);
 // foreground floral accents
 for(let i=0;i<8;i++){let x=-11+i*3;flower(e,x,11.7,.8,i%2?'#fff3b0':'#f6a8b5')}
}
export function trajectory(start,end,t){let p=lerp(start,end,t);p[1]+=Math.sin(Math.PI*t)*4.8;return p}
export function trackPoint(r,c,entry,exit,t){
 const center=railCenter(r,c),a=add(center,EDGE[entry],TILE/2),b=add(center,EDGE[exit],TILE/2);
 return (entry+2)%4===exit?lerp(a,b,t):qBezier(a,center,b,t);
}
function track(e,r,c,value,active){
 const center=railCenter(r,c),[entry,exit]=TRACKS[value],col=active?'#fff3a2':'#bfd7b8';
 e.box([center[0],.23,center[2]],[TILE-.13,.43,TILE-.13],active?'#71b988':'#d7e2bb');
 e.box([center[0],.47,center[2]],[TILE-.26,.11,TILE-.26],active?'#a2e4a1':'#b7d2a9');
 let prev=null,prev2=null;const n=(entry+2)%4===exit?3:7;
 for(let i=0;i<=n;i++){let t=i/n,p=trackPoint(r,c,entry,exit,t),a=trackPoint(r,c,entry,exit,Math.max(0,t-.01)),b=trackPoint(r,c,entry,exit,Math.min(1,t+.01)),dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz)||1,perp=[-dz/d,0,dx/d],left=add(p,perp,.39),right=add(p,perp,-.39);let y=.58;left[1]=right[1]=y;
  if(i%2===0||n===3)e.rod(add(p,perp,.64),add(p,perp,-.64),.095,'#9d744f');
  if(prev){e.rod(prev,left,.088,active?'#ffe56b':'#788a87');e.rod(prev2,right,.088,active?'#ffe56b':'#788a87')}
  prev=left;prev2=right;
 }
}
function straightTrack(e,x,z0,z1){for(let dx of [-.39,.39])e.rod([x+dx,.56,z0],[x+dx,.56,z1],.09,'#778984');for(let z=z0;z<z1;z+=.46)e.rod([x-.65,.48,z],[x+.65,.48,z],.08,'#997454')}
export function train(e,p,angle=0,time=0){
 const c=Math.cos(angle),s=Math.sin(angle),pt=(x,y,z)=>[p[0]+x*c+z*s,p[1]+y,p[2]-x*s+z*c],box=(x,y,z,sz,col)=>e.box(pt(x,y,z),sz,col,angle),ball=(x,y,z,sz,col)=>e.ball(pt(x,y,z),sz,col,angle);
 box(0,.28,0,[1.23,.27,2.05],'#315d60');e.cyl(pt(0,.82,-.28),[.57,1.1,.57],'#e8994f',angle,Math.PI/2); // boiler along z via rod
 e.rod(pt(0,.82,-.91),pt(0,.82,.16),.57,'#e99d4b');ball(0,.82,-.98,[.56,.56,.22],'#ffc779');ball(0,.82,-1.18,[.20,.20,.09],'#fff4ae');
 box(0,1.02,.57,[1.15,1.14,.89],'#4aae8c');box(0,1.68,.57,[1.38,.19,1.06],'#236d67');box(0,1.17,.09,[.78,.54,.07],'#c5f5e6');box(0,1.18,1.035,[.78,.50,.09],'#c5f5e6');box(0,1.18,1.09,[.07,.50,.06],'#216d67');ball(-.42,.42,1.07,[.15,.15,.09],'#ffd471');ball(.42,.42,1.07,[.15,.15,.09],'#ffd471');
 for(let dx of [-.59,.59]){box(dx,1.18,.57,[.07,.49,.58],'#acdfe1');for(let z of [-.69,.05,.75]){e.rod(pt(dx-.08,.17,z),pt(dx+.08,.17,z),.27,'#30434b');e.rod(pt(dx-.105,.17,z),pt(dx+.105,.17,z),.13,'#ffd16c')}}
 e.cyl(pt(0,1.51,-.61),[.17,.51,.17],'#385b60');e.cyl(pt(0,1.78,-.61),[.26,.12,.26],'#315a60');
 for(let i=0;i<3;i++)ball(.12*Math.sin(time*2+i),2.05+i*.24,-.6+i*.15,[.14+i*.07,.12+i*.05,.15+i*.06],'#eaf4e5');
 box(0,.23,-1.12,[1.28,.18,.38],'#df764f');
}
export function railWorld(e,{grid,activePath,trainPos,trainAngle,time,hit}){
 terrain(e,true,time);e.box([0,.05,0],[14.5,.17,17.05],'#c7d6a1');
 for(let r=0;r<5;r++)for(let c=0;c<4;c++){track(e,r,c,grid[r][c],activePath.some(p=>p.row===r&&p.col===c));}
 for(let c=0;c<4;c++){let x=railX(c);platform(e,x,-10.2,c,true);flag(e,x-1.22,-11.5,COLORS[c]);straightTrack(e,x,-9.15,-8.12);}
 straightTrack(e,railX(START_COL),8.12,11.1);
 fence(e,-7.6,-6,6,Math.PI/2);fence(e,7.6,-6,6,Math.PI/2);
 // Signals, crates, flowers and glowing crystals.
 for(let side of [-1,1]){for(let j=0;j<3;j++){gem(e,side*9.2,-3+j*4,.85,['#7bd9e1','#ffcc65','#bb9be4'][j]);mushroom(e,side*9.9,-2.3+j*4,.66,j%2?'#f2bd68':'#e79eac')}}
 // signals, cargo crates and trackside decorative lights
 for(let x of [-8.1,8.1]){for(let z of [-6,2,7]){e.cyl([x,.8,z],[.1,1.6,.1],'#526e65');e.box([x,1.78,z],[.46,.68,.42],'#264c48');e.ball([x,1.88,z+.24],.15,'#94eb9e');e.ball([x,1.61,z+.24],.12,'#ffbd70')}}
 for(let x of [-5,5]){e.box([x,.56,10.1],[1.45,1.1,1.1],'#c69565',.13);e.box([x,1.17,10.1],[1.55,.15,1.2],'#e6c88e',.13);e.box([x,.62,10.69],[.22,1.12,.08],'#f7d99a',.13)}
 if(hit!==null)e.box([railX(hit),.72,-10.0],[2.9,.13,2.8],'#fff4a1');
 train(e,trainPos,trainAngle,time);
}
