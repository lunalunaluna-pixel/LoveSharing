const c=document.querySelector('canvas');let g=c.getContext('2d'),tile=44
function panel(x,y,w,h,color,r=9){
 g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function button(x,y,w,text,active=true){
 panel(x,y,w,54,active?'#abe4d3':'#263744')
 label(text,x+w/2,y+36,23,active?'#10202a':'#def2f2')
}
const caughtLines=[
 '「小桃，妳還在等他來接妳呀？」',
 '「他說喜歡粉紅色。我就挑了這條裙子。」',
 '「妳跟他的合照，我留了一半。猜猜是哪一半？」',
 '「他身邊的位置剛好只夠站一個人呢。」',
 '「小桃，謝謝妳把他讓給我。……妳說妳沒答應？」'
]
// Small unbranded package icons, with the masked names in the title and pickup text.
function packageIcon(i,x,y,h){
 g.save();g.translate(x,y);g.scale(h/40,h/40)
 if(i===0){
 panel(-12,-19,24,38,ramp(-12,0,12,0,'#cd5210','#ffa925','#f57c18','#a63b19'),2)
 box(-11,-18,21,2,'#ffe06f');panel(-10,-10,18,8,'#134290',4)
 label('◯',-1,-3,7);box(-9,6,12,1,'#ffecac');box(-9,9,8,1,'#ffe697')
 }else if(i===1){
 panel(-12,-19,24,38,'#e8e7e2',2)
 box(-5,-19,10,7,'#151a24');box(-12,-15,24,1,'#9b9897')
 for(let n=0;n<5;n++)box(-4+n*2,-17,1,1,'#fff')
 label('7',0,9,20,'#bca061');box(-9,14,18,1,'#635f59')
 }else{
 panel(-11,-17,22,35,ramp(-11,0,11,0,'#929dae','#faffff','#bbc2c9','#7b8792'),4)
 box(-9,-19,18,3,'#d1dee4');box(-9,17,18,2,'#c5d5df')
 for(let n=-9;n<10;n+=3)box(n,6-Math.cos(n/5)*3,2,9+Math.cos(n/5)*3,'#255795')
 label('◯',0,-4,10,'#13644b')
 }
 g.restore()
}
function menu(){
 if(mode==='title'){
 g.drawImage(art[0],0,0,1100,620)
 let a=g.createLinearGradient(0,320,0,620)
 a.addColorStop(0,'#060c1500');a.addColorStop(.08,'#080e18');a.addColorStop(1,'#080e18')
 box(349,320,402,300,a)
 for(let i=0;i<3;i++){
 let x=436+i*114;packageIcon(i,x,363,37);label(goodsNames[i],x,402,17,'#fff0cf')
 }
 label('五夜逃生    /    V0.5.5',550,432,19)
 button(410,448,280,'選擇夜班')
 label('被捕會突然出現貼臉特寫與音效',550,544,21,'#ffb5b7')
 label('固定開啟  ·  無連續閃光',550,577,17,'#c5b8bd')
 return
 }
 g.drawImage(art[7],0,500,1536,866,0,0,1100,620);box(0,0,1100,620,'#020712df')
 if(mode==='select'){
 button(26,27,190,'返回標題',false);label('選擇夜班',550,78,36)
 levels.forEach((l,i)=>{
 let y=105+i*83
 if(i>cleared){
 panel(96,y,908,73,'#131c28ed');label('0'+(i+1),143,y+46,24,'#788697')
 g.beginPath();g.arc(207,y+33,9,Math.PI,Math.PI*2);g.strokeStyle='#d7b67a';g.lineWidth=3;g.stroke()
 panel(194,y+32,26,19,'#d7b67a',4);oval(207,y+41,2,4,'#332717')
 label('尚未解鎖',300,y+45,20,'#a8b1ba')
 return
 }
 panel(96,y,908,73,'#172836ed');box(96,y+6,4,61,l.color)
 label('0'+(i+1),143,y+46,24,l.color)
 g.save();g.textAlign='left';g.font='bold 23px sans-serif';g.fillStyle='#fff';g.fillText(l.name,195,y+30)
 g.font='18px sans-serif';g.fillStyle='#b4cbd7';g.fillText(['便利商店','大型門市','地下倉庫','百貨公司  ·  1F / 2F','聖誕廣場'][i],195,y+58,695);g.restore()
 label(i<cleared?'已通關':'挑戰',946,y+44,19,l.color)
 })
 if(!savedOK||cleared===0)label(savedOK?'拖曳移動  ·  按住奔跑  ·  靠近設施按互動':'無法儲存進度，離開本頁後會重置',550,552,21)
 if(!cleared)label('方向鍵 / WASD     Shift 奔跑     E 互動     Esc 暫停',550,588,18,'#abc6c7');else label('已通關   '+cleared+' / 5',550,583,21,'#abc6c7');return
 }
 let win=mode==='win',paused=mode==='pause'
 label('NIGHT   0'+(level+1)+'    /    '+levels[level].name,550,125,23,levels[level].color)
  const nightResult = [
  ['平安下班','「奇怪……他怎麼還沒來接我？」'],
  ['虛驚一場','「他傳來的照片裡，為什麼會有那隻兔子？」'],
  ['逃出生天','「我們的合照……怎麼變成她跟他了？」'],
  ['逐漸消失','「他接了電話，卻問我是哪一位。」'],
  ['回到原點','恭喜妳，回到沒有雪玲兔的時間線']
 ][level]
 label(paused?'暫停':win?nightResult[0]:mode==='timeout'?'大門已上鎖':'她找到妳了',550,238,62)
 label(paused?'返回標題會結束本局，已通關的進度會保留。':win?nightResult[1]:mode==='timeout'?'最後一件商品拿到後，妳有 32 秒。':caughtLines[level],550,307,22,'#ffc7c6')
 if(win)label(!savedOK?'進度只保留至關閉本頁':cleared===5?'五夜全數通關':'已解鎖至第 '+(cleared+1)+' 夜',550,349,18,'#abe4d3')
 button(407,374,286,paused?'繼續':win?(level===4?'回到首頁':'下一夜'):'重新挑戰')
 button(407,450,286,'選擇夜班',false);button(407,526,286,'返回標題',false)
}
function ramp(x,y,u,v,...colors){
 let a=g.createLinearGradient(x,y,u,v)
 colors.forEach((f,i)=>a.addColorStop(i/(colors.length-1),f));return a
}
function line(x,y,u,v,f,w=1){
 g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function oval(x,y,w,h,f){g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
function wall(i,j){
 let m=i*17+j*41
 box(0,-2,44,46,'#0a0e19')
 if(level===2){
 box(1,-4,42,45,ramp(0,0,42,5,'#604437','#aa7951','#563d36'))
 for(let y=1;y<40;y+=8)box(1,y,42,1,'#392520aa')
 for(let x of [4,38])box(x,-4,3,45,'#d3a069')
 line(6,38,39,-2,'#674531',6);line(5,36,38,-3,'#c58c55',4);box(10,5,13,8,'#ead6ac')
 for(let x of [11,13,14,16,19,21])box(x,6,1,5,'#40352d')
 return
 }
 let cold=level===3||level===1&&j<4
 let rim=cold?'#eac7ff':level?'#ecb578':'#80e1d7'
 box(1,-6,42,45,ramp(0,0,0,40,'#40516b','#12182a'))
 let palette=['#ba5659','#e8ae59','#639094','#65a490','#92679f','#c48161','#9ea9bf']
 for(let y of [13,33]){
 for(let k=0;k<6;k++){
 let x=3+k*6.5,t=(m+k*13+y)%7,h=9+(m*k+y)%5
 let color=palette[(m+y+Math.floor(k/3))%7]
 if(cold||t<4){box(x+1,y-h-2,3,4,'#cadae5');panel(x,y-h,5.4,h,color,1.6)}
 else box(x,y-h,5.4,h,color)
 box(x,y-7,5,3,'#fff1ccad');box(x+.6,y-h,1,h,'#ffffff44')
 }
 box(0,y,44,5,'#111723');box(0,y,44,2,'#829199')
 for(let x of [5,25])box(x,y+1,8,2,'#fbe7b1')
 }
 box(0,-7,44,6,ramp(0,-7,0,0,'#94a5b0','#4a5367','#252e3c'));box(1,-2,42,1.5,rim)
 if(cold){box(1,-2,42,40,'#99d5ff33');line(23,0,5,32,'#fff3',4);line(31,0,13,32,'#fff2',2);box(40,7,2,21,'#f3ede7')}
 box(0,38,44,3,'#101220')
}
function tree(i,j){
 oval(22,34,21,10,'#020b18aa')
 for(let r=22;r>=8;r-=4){
 let y=r*1.45-5
 for(let a=0;a<7;a++){
 let x=22+Math.cos(a*.96+r)*r*.68,b=y+Math.sin(a*.96+r)*5
 oval(x,b,r*.46,7,'#0b2429');oval(x,b-3,r*.45,6,'#246057');oval(x,b-6,r*.38,3,'#b7d0d1')
 if(a%2){let f=['#ff7593','#ffe3a0','#8deeef'][(a+i+j+r)%3];glow(x,b,8,f);oval(x,b,1.7,1.7,'#fff7c9')}
 }
 }
 glow(22,-3,17,'#ffc662');label('★',22,2,14,'#ffe9ae')
}
function device(v,z){
 if(v==='L'){
 panel(0,-3,44,47,'#19122d',4)
 panel(2,-2,40,44,ramp(2,0,42,0,'#896037','#ffe3a1','#b28752'),3)
 panel(5,-1,34,14,'#201827',2)
 label(z?'▼ 1F':'▲ 2F',22,11,12,'#ffde86')
 box(5,14,32,26,'#171227')
 for(let x of [6,23])box(x,15,15,24,ramp(x,0,x+15,0,'#786790','#ded2ef','#766d89'))
 box(38,21,3,10,'#392738');oval(39.5,24,1.4,1.4,'#fff4a8')
 box(3,40,38,2,'#ffe9ac');return
 }
 if(v==='H'){
 panel(5,0,34,43,'#071a29',3);panel(7,2,30,38,ramp(7,0,37,0,'#397784','#295467','#1c4457'),2)
 box(8,2,28,2,'#97dae2')
 for(let y of [7,10,13])box(13,y,18,1.6,'#071b2c')
 box(30,17,3,8,'#bfebf2');panel(3,26,38,17,'#071c2b',3);label('躲藏',22,40,15,'#a2eaff');return
 }

 let tint=v==='H'?'#8ee8fa':v==='K'?'#ffdb79':'#c7bdf7'
 if(v==='X'){
 let f=bag.length===3&&clock>=delay?'#7effba':'#ff7d78'
 glow(22,19,48,f+'66');panel(-9,4,62,34,'#09161d',3)
 box(-8,5,60,2,f);label('EXIT',22,26,17,f);box(-8,34,60,2,f);return
 }
 if(v==='D'&&power)return
 if(v==='K'){
 glow(22,20,34,'#f7c76b88');g.rotate(-.16);panel(2,13,34,23,'#ffde94',3);box(2,16,34,4,'#402c3b');box(6,24,7,7,'#a77943');label('ID',25,31,10,'#402c3b');return
 }
 panel(2,0,40,41,'#080d16',4);panel(4,1,36,36,ramp(0,1,0,38,'#7c8e9d','#384857','#172435'),3)
 box(6,2,32,2,tint);box(7,6,30,20,'#0c1927')
 if(v==='M'||v==='V'){
 box(9,9,21,13,v==='M'?'#673932':'#225858');box(32,9,3,3,'#ff8972');line(11,20,19,10,'#fffcdf55',3);box(13,19,13,1,tint)
 }else if(v==='S'){g.fillStyle=power?'#82ffab':'#ffbc53';g.fill(new Path2D('M22 7 L29 7 23 14 29 14 17 25 20 17 15 17Z'))}
 else for(let y=8;y<26;y+=4)box(8,y,28,2,'#798792')
 panel(0,26,44,18,'#09111cee',3);label(({M:'微波',V:'監控',S:'電源',D:'鐵門',G:'貨架'})[v]||names[v],22,41,15,tint)
}
function floorScene(z){
 let edge=levels[level].color
 box(0,0,836,484,'#121b29')
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=i*44,y=j*44
 box(x,y,43.5,43.5,['#324558','#493e40','#413a3b','#393854','#28415b'][level])
 box(x,y,43,1,'#d6e6ef16')
 if((i+j)%2)box(x,y,43,43,'#00051716')
 if(level===3){line(x,y,x+44,y+44,'#cdeaff10');line(x+44,y,x,y+44,'#cdeaff10')}
 if(level===4)for(let t=0;t<7;t++)oval(x+(i*23+j*17+t*19)%44,y+(j*7+i*31+t*t*17)%44,1,1,'#e8f4ff55')
 }
 for(let x of [94,416,742]){
 glow(x,169,322,edge+'42');glow(x,405,201,edge+'26')
 box(x-49,0,98,3,edge);box(x-38,4,76,87,ramp(0,3,0,91,edge+'33',edge+'00'))
 }
 for(let k=z*N;k<(z+1)*N;k++)if(grid[k]==='#'){
 let x=k%W*44,y=Math.floor(k%N/W)*44
 box(x+2,y+18,45,37,'#04091366');box(x,y+30,44,18,'#04081088')
 }
 for(let k=z*N;k<(z+1)*N;k++)if(grid[k]==='#'){
 let i=k%W,j=Math.floor(k%N/W);g.save();g.translate(i*44,j*44)
 if(level===4)tree(i,j);else wall(i,j)
 g.restore()
 }
 box(0,0,836,484,ramp(0,0,836,0,'#02061655','#00000000','#0103170d','#00000000','#02061655'))
}

let backdrop=[]
function background(z){
 let tag=level+'-'+z
 if(typeof document.createElement!=='function')return floorScene(z)
 if(!backdrop[tag]){
 let layer=document.createElement('canvas');layer.width=836;layer.height=484
 let prev=g;try{g=layer.getContext('2d');floorScene(z)}finally{g=prev}
 backdrop[tag]=layer
 }
 g.drawImage(backdrop[tag],0,0)
}
function board(z){
 background(z)
 const tint=levels[level].color
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let k=i+j*W+z*N,v=grid[k];g.save();g.translate(i*44,j*44)
 if(v==='O'){
 glow(22,22,32,'#ffbd47a0')
 for(let [r,f] of [[16,'#8d511c'],[14,'#ffdf77'],[11,'#d48228']]){
 g.fillStyle=f;g.beginPath();g.arc(22,22,r,0,Math.PI*2);g.fill()
 }
 label('雪',22,28,16,'#fff9ce')
 }else if(v==='F'){
 panel(0,0,44,44,served?'#494653':'#f5ccd9')
 label(served?'售罄':'雪淋霜',22,35,14,'#4c2339')
 if(!served){label('▼',22,23,15,'#b26a32');label('☁',22,13,18,'#fff')}
 }else if('ABC'.includes(v)){
 glow(22,21,38,'#b3ecff95');packageIcon('ABC'.indexOf(v),22,21+Math.sin(clock*3)*2,35)
 if(v==='B'&&!card||v==='C'&&!power){box(27,24,17,19,'#642834');label('鎖',35,39,14)}
 }else if(names[v])device(v,z)
 g.restore()
 }
 if(e.z===z){
 let a=e.x*44,b=e.y*44
 g.beginPath();g.moveTo(a,b)
 for(let i=-36;i<=36;i++){
 let angle=e.angle+halfAngle()*i/36,x=Math.cos(angle),y=Math.sin(angle),r=0
 while(r<range()&&walk(e.x+x*r,e.y+y*r,z))r+=.06
 g.lineTo(a+44*x*r,b+44*y*r)
 }
 g.closePath();let cone=g.createRadialGradient(a,b,1,a,b,range()*44)
 cone.addColorStop(0,e.state==='追逐'?'#ff204698':'#ff645575');cone.addColorStop(1,'#f3214924');g.fillStyle=cone;g.fill();g.strokeStyle='#ff746557';g.lineWidth=1;g.stroke()
 }
 let shadow=g.createRadialGradient(418,242,112,418,242,484);shadow.addColorStop(0,'#03071700');shadow.addColorStop(1,'#02051973');box(0,0,836,484,shadow)
 if(level===2&&!power)box(0,0,836,484,'#02051356')
 if(z===p.z){
 oval(p.x*44,p.y*44+15,19,6,'#020811aa')
 glow(p.x*44,p.y*44,104,'#8affee4a')
 if(!hidden)actor(false,p.x*44,Math.max(49,p.y*44+19+Math.sin(clock*10)*1.6),50)
 else label('藏',p.x*44,p.y*44-10,20)
 }
 if(e.z===z){
 let x=e.x*44,y=Math.max(64,e.y*44+20)
 oval(x,y-5,19,6,'#020811bb')
 glow(x,y-23,63,'#ea164369');actor(true,x,y,67)
 panel(x-31,y-79,62,19,'#130d1b');label(e.focus>0&&e.focus<.48?'注意':e.state,x,y-64,15,'#ffbec1')
 }
}
function draw(){
 document.body.className=mode
 box(0,0,1100,620,'#060c14')
 if(!ready){label('正在開店…',550,310,26);return}
 if(mode==='shock'){
 let t=(performance.now()-caught)/840
 if(t>=1){mode='lost';return}
 let w=1100+415*(1-(1-Math.min(1,t*4))**3)
 g.drawImage(art[3],550-w*.48,310-w*.57,w,w);box(0,0,1100,620,'rgba(5,0,8,'+(.18+.82*t**5)+')');return
 }
 if(mode!=='play')return menu()
 let l=levels[level]
 box(0,0,1100,620,ramp(0,0,0,620,'#101d29','#080f1b','#090e19'))
 for(let i of [0,1]){
 g.save();if(i){g.translate(1100,0);g.scale(-1,1)}
 g.drawImage(art[7],0,600,290,660,0,64,130,484);box(0,64,130,484,'#050c19bc');box(126,64,3,484,l.color+'66');g.restore()
 }
 box(132,58,836,2,l.color+'66');box(132,551,836,2,l.color+'66')
 panel(261,4,157,50,'#040c15',10)
 label('STA',133,585,13,l.color)
 label('0'+(level+1)+'  '+l.name,139,37,21,l.color)
 for(let i=0;i<3;i++){g.globalAlpha=bag.includes(i)?1:.28;packageIcon(i,300+43*i,29,38);g.globalAlpha=1}
 label((p.z+1)+'F  ·  '+bag.length+' / 3',471,37,20)
 label(card?'卡 ✓':'無卡',568,37,18)
 label(power?'供電'+(isFinite(nextCut)?' '+Math.max(0,Math.ceil(nextCut-clock))+'s':''):'斷電',659,37,18,power?'#aeebd3':'#f99')
 g.save();g.translate(132,64);board(p.z);g.restore()
 if(camera>=0&&viewUntil>clock){panel(333,76,434,288,'#060916');label('監視器  ·  '+(2-p.z)+'F     '+Math.ceil(viewUntil-clock)+' 秒',550,101,18,'#9bf4dd');g.save();g.translate(341,113);g.scale(.5,.5);board(1-p.z);g.restore()}
 box(160,574,147,9,'#263b4c');box(160,574,147*energy,9,'#a9e6cf')
 if(level===1||level===3){
 panel(8,110,116,123,'#182332')
 label('雪鈴幣',66,139,21,'#ffdf77');label('× '+coins,66,174,29,'#ffdf77')
 label(level===1?'微波 1 枚':served?'已兌換':'雪淋霜 1 枚',66,211,16)
 }
 if(clock<boost){
 label('加速 '+Math.ceil(boost-clock)+' 秒',66,264,19,'#ffbed2')
 panel(327,70,446,36,'#2a1325ed')
 label('廣播「二樓的小桃，您的雪淋霜好了！」',550,95,20,'#ffd9ec')
 }
 if(level===4){label('雪玲祭',66,147,24,'#ffb3ce');label('愛・Sharing',66,179,16)}
 let hint=clock<until?notice:bag.length===3?(clock<delay?'開門中 '+Math.ceil(delay-clock)+' 秒':'往 1F 出口'):hidden?'躲藏剩 '+Math.ceil(e.hideEnd-clock)+' 秒 · 互動離開':level?'躲藏限 3 秒 · 奔跑會引來波波':'避開紅色視野 · 奔跑會發出聲音'
 if(camera>=0)hint='移動或再按互動即可退出監視器'
 else if(hidden)hint='躲藏剩 '+Math.max(0,e.hideEnd-clock).toFixed(1)+' 秒 · 互動離開'
 else if(clock>=until&&bag.length<3&&level>=3)hint=level===3?(p.z?'百貨公司 · 二樓':'百貨公司 · 一樓'):'聖誕廣場'
 label(hint,570,587,21,'#f1e4d7')
 if(isFinite(deadline))label(Math.ceil(deadline-clock)+' s',864,589,27,'#ff8799')
 const deviceHere=grid[near('SHMTVLF')]
 const kind=camera>=0||hidden?'leave':deviceHere||'idle'
 const title=camera>=0?'退出':hidden?'離開':({L:p.z?'下樓':'上樓',H:'躲藏',M:'加熱',T:'移架',V:'監看',S:'送電',F:'兌換'})[kind]||'互動'
 touchControl(useBtn,kind,title,kind!=='idle')
 touchControl(by('run'),'run','奔跑',runningNow,energy)
}

// Draw both touch controls in the same coordinate system.
function paintControl(ctx,kind,title,active,fraction=1){
 const c=ctx,run=kind==='run',ink=run?'#98f6dc':'#ffdda6'
 c.save();c.clearRect(0,0,120,120)
 function arc(r,start,end,color,w){
  c.beginPath();c.arc(60,60,r,start,end);c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 function path(d,color,w=3.6){
  c.lineWidth=w;c.strokeStyle=color;c.stroke(new Path2D(d))
 }
 c.lineCap='round';c.lineJoin='round'
 const bg=c.createLinearGradient(0,5,0,115)
 bg.addColorStop(0,active?(run?'#22665f':'#725238'):'#203340')
 bg.addColorStop(1,'#080e1bee')
 c.beginPath();c.arc(60,60,53,0,Math.PI*2);c.fillStyle=bg;c.fill()
 arc(52,0,Math.PI*2,ink+'50',1.4)
 arc(46,0,Math.PI*2,ink+'18',1)
 if(run)arc(52,-Math.PI/2,-Math.PI/2+Math.PI*2*fraction,ink,3.5)
 else for(let a of [0,Math.PI])arc(52,a-.78,a+.78,ink,3)
 const shapes={
  run:'M66 37a5 5 0 1 1 0-10a5 5 0 1 1 0 10 M42 49L51 40L63 43L57 55L69 61L73 71 M57 55L47 66L35 66 M63 43L70 51L81 47 M30 54H43 M32 42H38',
  M:'M37 33H83V65H37Z M44 40H65V57H44Z M73 41H76 M73 47H76 M74 54V57 M42 69H46 M74 69H78',
  V:'M37 34H83V60H37Z M60 61V68 M48 69H72 M43 40H49 M43 40V46 M77 54H71 M77 54V48',
  L:'M40 69V30H80V69Z M60 41V69 M46 53L51 47L56 53 M51 47V60 M65 55L70 61L75 55 M70 47V61',
  H:'M45 70V29H75V70Z M53 36H67 M53 43H67 M68 53V60',
  S:'M64 26L43 52H58L54 72L78 43H62Z',
  T:'M38 49H82 M48 39L38 49L48 59 M72 39L82 49L72 59',
  F:'M49 54L60 72L71 54Z M44 48Q39 42 49 39Q45 34 56 33L62 26Q72 29 70 37Q81 40 76 48Z',
  leave:'M59 30H42V68H59 M55 49H82 M72 39L82 49L72 59',
  idle:'M51 53V32Q55 25 59 32V47V41Q63 36 67 41V48V44Q71 39 75 45V50Q79 44 82 51V60L74 72H53L38 54Q38 47 45 51L51 57 M43 33L39 30 M52 22V18 M65 28L69 24'
 }
 path(shapes[kind]||shapes.idle,ink)
 c.fillStyle=ink;c.textAlign='center';c.font='bold 19px sans-serif';c.fillText(title,60,94,74)
 c.restore()
}
function touchControl(btn,kind,text,lit,amount=1){
 if(!btn.setAttribute)return
 const v=Math.round(amount*60),sig=[kind,text,lit,v].join('/')
 if(btn._sig===sig)return
 if(!btn._pad){
  btn._pad=document.createElement('canvas')
  btn._pad.width=btn._pad.height=240
  btn._pad.style.cssText='width:100%;height:100%;display:block;pointer-events:none;margin:0'
  btn.replaceChildren(btn._pad)
  btn.style.cssText='padding:0;background:transparent;border:0;aspect-ratio:1;line-height:0;filter:drop-shadow(0 2px 4px #0008);-webkit-tap-highlight-color:transparent'
  btn._pad.getContext('2d').scale(2,2)
 }
 btn._sig=sig;btn.setAttribute('aria-label',text)
 paintControl(btn._pad.getContext('2d'),kind,text,lit,v/60)
}