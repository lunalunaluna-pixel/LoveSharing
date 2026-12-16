const W=19,H=11,N=W*H, names={F:'兌換',K:'店員卡',S:'送電',H:'躲藏',M:'微波爐',T:'移架',V:'監視器',L:'電梯',X:'出口',D:'鐵門',G:'貨架'}
let camera=-1,hideReady=0
function closeCamera(){camera=-1;viewUntil=0}
function leaveLocker(){hidden=false;hideReady=clock+3}
let coins=0,boost=0,served=false
let mode='title',level=0,grid,p,e,bag,card,power,hidden,clock,energy,deadline,delay,notice,until,oven,cool,nextCut,foot,beat,view,viewUntil
const center=k=>({x:k%W+.5,y:Math.floor(k%N/W)+.5,z:Math.floor(k/N)})
const cell=a=>a.z*N+Math.floor(a.y)*W+Math.floor(a.x)
const distance=(a,b)=>a.z===b.z?Math.hypot(a.x-b.x,a.y-b.y):Infinity
const pass=k=>Boolean(grid[k])&&grid[k]!='#'&&grid[k]!='G'&&(grid[k]!='D'||power)
const walk=(x,y,z)=>x>=0&&y>=0&&x<W&&y<H&&pass(cell({x,y,z}))
function say(t,d=2){notice=t;until=clock+d}
const goodsNames=['杜◯斯','七◯香菸','◯灣啤酒']
const saveKey='LoveSharing.cleared.v1'
let savedOK=true
function readCleared(){
 try{
 const n=Number(localStorage.getItem(saveKey))
 return Number.isInteger(n)&&n>=0&&n<=5?n:0
 }catch{savedOK=false;return 0}
}
let cleared=readCleared()
function recordWin(){
 cleared=Math.max(cleared,readCleared(),level+1)
 try{localStorage.setItem(saveKey,String(cleared));savedOK=true}catch{savedOK=false}
}
function reset(n){
 if(!Number.isInteger(n)||n<0||n>=levels.length||n>cleared){tone(140,.15);return}

 closeCamera();hideReady=0;coins=boost=0;served=false;level=n;grid=levels[n].rows.join('').split('')
 p=center(grid.indexOf('P'));e={...center(grid.indexOf('R')),angle:Math.PI/2,state:'巡邏',dest:null,leg:null,focus:0,search:0,rest:1}
 bag=[];card=power=n===0;hidden=false;clock=foot=beat=cool=viewUntil=until=0;energy=1;deadline=Infinity;delay=oven=0;nextCut=Infinity;mode='play';release();ring();if(n===4)say('廣播「歡迎蒞臨雪玲祭。」',3)
}
function clearLine(a,b){
 if(a.z!==b.z)return false
 let n=Math.ceil(distance(a,b)*12)
 for(let i=1;i<n;i++)if(!walk(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,a.z))return false
 return true
}
function near(types,r=1.15){
 let best=-1
 grid.forEach((v,k)=>{if(types.includes(v)){let b=center(k),d=distance(p,b);if(d<r&&clearLine(p,b)){best=k;r=d}}})
 return best
}
function action(){
 if(mode!='play')return
 if(camera>=0){closeCamera();return}
 if(hidden){leaveLocker();say('離開藏身處');return}
 const k=near('SHMTVLF'),v=grid[k]
 if(v==='H'){
 if(clock<hideReady)return say('先喘口氣，稍後才能再躲',.8)
 if(sees()){say('波波正看著妳，先繞到貨架後面');return}
 hidden=true;e.hideEnd=clock+(level>=3?2:3);until=0
 }else if(v==='S'){
 power=true;nextCut=level===2?clock+22:Infinity;hear(k,6);say('已送電 · 冷藏櫃解鎖');ring()
 }else if(v==='F'){
 if(served)return say('雪淋霜 · 本日售罄')
 if(!coins)return say('雪淋霜 · 請投入一枚雪鈴幣')
 coins--;served=true;energy=1;boost=clock+5;ring();hear(k,24)
 say('小桃「……連霜淇淋也是妳？」',3)
 }else if(v==='M'){
 if(clock<cool){say('微波爐冷卻中');return}
 if(level===1){
 if(!coins)return say('微波爐 · 請投入一枚雪鈴幣')
 coins--
 }
 oven=clock+3;cool=clock+11;view=k;say('微波爐將在 3 秒後響起')
 }else if(v==='T'){
 let a=grid.indexOf('G'),b=a===3*W+9?a-1:a+1
 if([cell(e),cell(p),e.leg].includes(b)){say('移動位置被佔用');return}
 grid[a]='.';grid[b]='G';hear(k,10);say('貨架已移動')
 }else if(v==='L'){
 hear(k,8);Object.assign(p,center((k+N)%(2*N)));ring();say('抵達 '+(p.z+1)+'F')
 }else if(v==='V'){camera=k;viewUntil=clock+3;until=0}
 else say('靠近設施再互動')
}
function take(){
 let k=near('KABCO',.76),v=grid[k]
 if(!v)return
 if(v==='O'){
 grid[k]='.';coins++;tone(1260,.43);tone(1680,.29)
 return say(level===1?'雪鈴幣 +1「微波也要投幣？」':'雪鈴幣 +1 · 二樓可換雪淋霜')
 }
 if(v==='B'&&!card)return say('菸櫃上鎖 · 先找店員卡',.6)
 if(v==='C'&&!power)return say('冷藏櫃上鎖 · 先送電',.6)
 grid[k]='.';hear(k,7+level);tone(740,.42)
 if(v==='K'){card=true;say('取得店員卡');return}
 bag.push('ABC'.indexOf(v));say('取得 '+goodsNames[bag.at(-1)])
 if(bag.length===3){delay=clock+[0,3,5,6,8][level];ring();if(level>=1&&e.z===0)hear(grid.indexOf("X"),40);if(level===4){deadline=clock+32;hear(grid.indexOf('X'),40)}say(level===4?'廣播「小桃，妳為什麼不願意分享呢？」':'三件已齊 · 回到一樓出口',3)}
}
function update(d){
 clock+=d
 if(hidden&&clock>=e.hideEnd){leaveLocker();hear(cell(p),5);say('小桃忍不住喘了口氣！')}
 
 if(oven&&clock>=oven){oven=0;ring();hear(view,23)}
 if(clock>=nextCut&&![cell(p),cell(e),e.leg].some(k=>grid[k]==='D')){
 power=false;nextCut=Infinity;say('停電 · 鐵門關閉');tone(164,.6,.05,38)
 }
 let x=ux+Number(!!(keys.d||keys.ArrowRight))-Number(!!(keys.a||keys.ArrowLeft)),y=uy+Number(!!(keys.s||keys.ArrowDown))-Number(!!(keys.w||keys.ArrowUp)),l=Math.hypot(x,y)
 if(camera>=0&&(l>0||clock>=viewUntil||near('V')!==camera))closeCamera()
 let fast=l&&!hidden&&(keys.Shift||sprint)&&energy>0
 energy=Math.max(0,Math.min(1,energy+d*(fast?-(.30+.035*level):keys.Shift||sprint?0:.115)))
 if(l&&!hidden){
 let speed=d*(fast?5.1:3)*(clock<boost?1.3:1)/l
 for(let [key,m] of [['x',x],['y',y]]){
 let a={...p};a[key]+=m*speed
 if([-.22,.22].every(i=>[-.22,.22].every(j=>walk(a.x+i,a.y+j,a.z))))Object.assign(p,a)
 }
 if(clock>=foot){foot=clock+(fast?.2:.41);tone(104,.1,.022,42);if(level||fast)hear(cell(p),fast?9+level:1.85)}
 }
 if(!hidden)take()
 if(clock>=deadline){mode='timeout';release();return}
 if(bag.length===3&&clock>=delay&&near('X',.8)>=0){recordWin();mode='win';release();ring();return}
 think(d)
 if(clock>=beat){beat=clock+Math.min(2,.29+distance(e,p)*.16);tone(64,.42,.06,32)}
 if(!hidden&&distance(p,e)<.58&&clearLine(e,p)){
 mode='shock';caught=performance.now();release();tone(175,.49,.092,32);tone(922,.37,.034,142);tone(1174,.32,.02,203)
 }
}