const fs=require('fs'),assert=require('assert'),html=fs.readFileSync('index.html','utf8')
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}})})
const window={},document={body:{},querySelector:()=>({getContext:()=>ctx}),getElementById:()=>({firstElementChild:{style:{}}})}
class Image{decode(){assert(fs.existsSync(this.src));return Promise.resolve()}}
class Audio{play(){return Promise.resolve()}}
class Path2D{}
function requestAnimationFrame(){}
let source=[...html.matchAll(/<script(?: src="([^"]+)")?>(.*?)<\/script>/g)].map(([,f,t])=>f?fs.readFileSync(f,'utf8'):t).join('\n')
eval(source+`
ready=true;draw();proceed();draw()
for(let n=0;n<5;n++){
 reset(n);draw()
 assert(levels[n].rows.every(row=>row.length===W))
 const go=v=>{let k=grid.findIndex((a,i)=>a===v&&route(cell(p),i).length);assert(k>=0&&route(cell(p),k).length,v+' unreachable');p=center(k);take();if('SL'.includes(v))action();draw()}
 if(n){go('K');assert(card);go('S');assert(power)}
 go('A')
 if(n===3){go('L');assert.equal(p.z,1)}
 go('B');go('C');assert.equal(bag.length,3)
 if(n===3){p=center(grid.lastIndexOf('L'));action();assert.equal(p.z,0)}
 go('X');clock=delay;update(.01);assert.equal(mode,'win');draw()
 reset(n);e={...e,...p};update(.02);assert.equal(mode,'shock');draw();caught-=1000;draw();assert.equal(mode,'lost');draw()
 proceed();assert.equal(mode,'play')
 for(let i=0;i<1200&&mode==='play';i++){update(.04);assert(pass(cell(e)));if(i%100===0)draw()}
 console.log('Night',n+1,'paths, items, exit, capture, retry, patrol OK')
}
reset(0);Object.assign(e,{x:7.5,y:.5,angle:Math.PI/2});p={x:7.5,y:2.5,z:0};assert(!sees());p.x=5.5;e.x=5.5;assert(sees())
for(let i=0;i<14;i++)think(.04)
assert.equal(e.state,'追逐');p.x=18.5;think(.04);assert.equal(e.state,'追蹤');assert.equal(e.dest,43)
hidden=true;for(let i=0;i<200;i++)think(.04);assert.equal(e.state,'巡邏')
reset(1);p=center(grid.indexOf('M'));action();assert(!oven)
p=center(grid.indexOf('O'));take();assert.equal(coins,1)
p=center(grid.indexOf('H'));action();assert(hidden);action();assert(!hidden)
p=center(grid.indexOf('M'));action();p=center(grid.indexOf('X'));clock=3.1;update(.01);assert.equal(e.dest,grid.indexOf('M'));assert.equal(coins,0)
reset(3);assert.equal(coins,0);p=center(grid.indexOf('F'));action();assert(!served)
p=center(grid.indexOf('O'));take();p=center(grid.lastIndexOf('O'));take()
e.z=1;p=center(grid.indexOf('F'));energy=.2;action();assert.equal(energy,1);assert.equal(boost,5);assert.equal(e.dest,cell(p));draw();action();assert.equal(coins,1)
reset(4);assert(!served&&!coins&&!boost);assert.equal(levels[4].name,'雪玲祭');console.log('Coin, vending, broadcast, reset OK')
reset(2);p=center(grid.indexOf('S'));action();clock=23;update(.01);assert(!power)
p=center(grid.indexOf('T'));action();assert.equal(grid.indexOf('G'),65)
reset(4);deadline=.01;update(.02);assert.equal(mode,'timeout')
console.log('LOS, search, hiding, microwave, outage, shelves, timer OK')
`)
