// Only sight and discrete noise events provide information to the pursuer.
function range(){return [6,7,8,9,10][level]*(level===2&&!power?.62:1)}
function halfAngle(){return [106,120,134,148,160][level]*Math.PI/360}
function sees(){
 if(hidden||distance(e,p)>range())return false
 let delta=Math.atan2(p.y-e.y,p.x-e.x)-e.angle
 return Math.cos(delta)>=Math.cos(halfAngle())&&clearLine(e,p)
}
function hear(k,r){
 if(e.state==='追逐'||distance(e,center(k))>r)return
 if(e.state==="調查"&&e.dest===k)return
 e.dest=k;e.state='調查';e.rest=e.search=0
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
 if(e.focus>=[.36,.31,.26,.22,.18][level]||e.state==='追逐'){
 if(e.last!==cell(p)){e.prev=e.last;e.last=cell(p)}
 e.state='追逐';e.dest=e.last;e.rest=e.search=0
 // Lead only along an observed straight run, never through a shelf.
 let dir=e.last-e.prev
 if(level>=2&&[1,W].includes(Math.abs(dir))&&distance(e,p)>2.5){
 let cut=e.last+dir
 if(neighbors(e.last).includes(cut)&&clearLine(e,center(cut))&&distance(e,center(cut))<distance(e,center(e.last)))e.dest=cut
 }
 }else return
 }else{
 e.focus=0
 if(e.state==='追逐'){e.state='追蹤';e.dest=e.last;e.prev=undefined}
 }
 if(e.state==='搜索'){
 e.search-=d
 if(e.search<=0){e.state='巡邏';e.dest=null;e.rest=0}
 }
 if(e.rest>0){e.rest-=d;e.angle+=d*2.8;return}
 if(e.dest===null){
 e.dest=roam(e.state==='搜索'?4:24)
 if(e.state==='巡邏'&&Math.random()<.66){
 const stops=grid.map((v,k)=>'ABCXSKL'.includes(v)&&center(k).z===e.z&&distance(e,center(k))>3?k:-1).filter(k=>k>=0)
 if(stops.length)e.dest=stops[Math.floor(Math.random()*stops.length)]
 }
 if(level===3&&e.state==='巡邏'&&Math.random()<.36)e.dest=(grid.indexOf('L')+(1-e.z)*N)
 }
 if(e.leg!==null&&!pass(e.leg))e.leg=cell(e)
 if(e.leg===null){
 if(cell(e)===e.dest){
 if(e.state==='追逐'){let r=distance(e,p);if(r>.01){e.x+=(p.x-e.x)*d/r;e.y+=(p.y-e.y)*d/r;e.leg=cell(e)}return}
 if(e.state==='追蹤'||e.state==='調查'){e.state='搜索';e.search=[4,6,8,10,13][level]}
 e.rest=.34;e.dest=null;return
 }
 e.leg=route(cell(e),e.dest)[0]??null
 if(e.leg===null){e.dest=null;e.state='巡邏';return}
 }
 let a=center(e.leg)
 if(a.z!==e.z){Object.assign(e,a);e.leg=null;e.rest=.75;return}
 let x=a.x-e.x,y=a.y-e.y,dist=Math.hypot(x,y)
 let speed=(['追逐','追蹤'].includes(e.state)?[3.04,3.27,3.5,3.72,3.95][level]+bag.length*.22:e.state==='巡邏'?1.72+level*.16:2.94+level*.19)
 if(dist>.001)e.angle=Math.atan2(y,x)
 if(dist<=speed*d){Object.assign(e,a);e.leg=null}
 else{e.x+=x*speed*d/dist;e.y+=y*speed*d/dist}
}