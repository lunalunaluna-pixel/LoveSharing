// Only sight and discrete noise events provide information to the pursuer.
function range(){return [5,6,7,8,10][level]*(level===2&&!power?.62:1)}
function halfAngle(){return [90,110,120,140,160][level]*Math.PI/360}
function sees(){
 if(hidden||distance(e,p)>range())return false
 let delta=Math.atan2(p.y-e.y,p.x-e.x)-e.angle
 return Math.cos(delta)>=Math.cos(halfAngle())&&clearLine(e,p)
}
function hear(k,r){
 if(e.state==='追逐'||distance(e,center(k))>r)return
 e.dest=k;e.state='調查';e.rest=e.search=0;e.focus=0
}
function neighbors(k){
 let a=[k-W,k+W]
 if(k%W)a.push(k-1)
 if(k%W<W-1)a.push(k+1)
 a=a.filter(i=>Math.floor(i/N)===Math.floor(k/N)&&pass(i))
 if(grid[k]==='L')a.push((k+N)%(N*2))
 return a
}
function route(start,end){
 let q=[start],prev=new Map([[start,null]])
 for(let i of q){
 if(i===end){let out=[];while(i!==start){out.push(i);i=prev.get(i)}return out.reverse()}
 for(let j of neighbors(i))if(!prev.has(j)){prev.set(j,i);q.push(j)}
 }
 return []
}
function roam(radius){
 let a=grid.map((_,k)=>k).filter(k=>pass(k)&&distance(e,center(k))<=radius&&distance(e,center(k))>1&&center(k).z===e.z)
 return a[Math.floor(Math.random()*a.length)]??cell(e)
}
function think(d){
 if(sees()){
 e.focus+=d
 if(e.focus>=.48||e.state==='追逐'){
 e.state='追逐';e.dest=cell(p);e.rest=e.search=0
 }else return
 }else{
 e.focus=0
 if(e.state==='追逐')e.state='追蹤'
 }
 if(e.state==='搜索'){
 e.search-=d
 if(e.search<=0){e.state='巡邏';e.dest=null;e.rest=0}
 }
 if(e.rest>0){e.rest-=d;e.angle+=d*2.8;return}
 if(e.dest===null){
 e.dest=roam(e.state==='搜索'?3:24)
 if(level===3&&e.state==='巡邏'&&Math.random()<.36)e.dest=(grid.indexOf('L')+(1-e.z)*N)
 }
 if(e.leg!==null&&!pass(e.leg))e.leg=cell(e)
 if(e.leg===null){
 if(cell(e)===e.dest){
 if(e.state==='追逐'){let r=distance(e,p);if(r>.01){e.x+=(p.x-e.x)*d/r;e.y+=(p.y-e.y)*d/r;e.leg=cell(e)}return}
 if(e.state==='追蹤'||e.state==='調查'){e.state='搜索';e.search=[3,5,8,10,15][level]}
 e.rest=.65;e.dest=null;return
 }
 e.leg=route(cell(e),e.dest)[0]??null
 if(e.leg===null){e.dest=null;e.state='巡邏';return}
 }
 let a=center(e.leg)
 if(a.z!==e.z){Object.assign(e,a);e.leg=null;e.rest=.75;return}
 let x=a.x-e.x,y=a.y-e.y,dist=Math.hypot(x,y)
 let speed=(['追逐','追蹤'].includes(e.state)?[2.1,2.45,2.65,2.85,3.15][level]+bag.length*.19:e.state==='巡邏'?1.16+level*.12:2.05)
 if(dist>.001)e.angle=Math.atan2(y,x)
 if(dist<=speed*d){Object.assign(e,a);e.leg=null}
 else{e.x+=x*speed*d/dist;e.y+=y*speed*d/dist}
}
