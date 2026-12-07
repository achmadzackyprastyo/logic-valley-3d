// Koordinat rel: baris 0 = dekat stasiun, baris 4 = dekat kereta.
export const DIRS=[[-1,0],[0,1],[1,0],[0,-1]]; // N E S W
export const TRACKS=[[0,2],[1,3],[0,1],[1,2],[2,3],[0,3]];
export const ROWS=5,COLS=4,START_COL=1;
export function routeFor(grid){
 let row=ROWS-1,col=START_COL,entry=2;const visited=new Set(),path=[];
 while(row>=0&&row<ROWS&&col>=0&&col<COLS){
   const key=`${row},${col},${entry}`;if(visited.has(key))return {ok:false,path,reason:'Jalur membentuk putaran.'};visited.add(key);
   const pair=TRACKS[grid[row][col]];if(!pair?.includes(entry))return {ok:false,path,reason:'Rel tidak tersambung. Putar kepingan yang terputus.'};
   const exit=pair.find(d=>d!==entry);path.push({row,col,entry,exit});
   const [dr,dc]=DIRS[exit];row+=dr;col+=dc;entry=(exit+2)%4;
   if(row===-1&&exit===0)return {ok:true,path,station:col};
 }
 return {ok:false,path,reason:'Rel keluar dari papan. Arahkan ke salah satu stasiun.'};
}
export function scrambledGrid(random=Math.random){return Array.from({length:ROWS},()=>Array.from({length:COLS},()=>Math.floor(random()*TRACKS.length)));}
export function rotateTrack(value){return (value+1)%TRACKS.length;}
export function nearestTarget(x,centers,halfWidth){let idx=centers.findIndex(c=>Math.abs(x-c)<=halfWidth);return idx;}
