const art=["cover", "peach", "rabbit", "close", "orange", "seven", "beer", "aisle"].map(n=>{const i=new Image();i.src='./assets/images/'+n+'.webp';return i})
let ready=false,caught=0
Promise.all(art.map(i=>i.decode())).then(()=>ready=true).catch(()=>document.querySelector('#error').hidden=false)
const dog=new Path2D('M262 493 Q425 411 560 488 Q620 445 635 502 C694 529 653 556 699 565 Q740 603 710 634 C778 667 722 690 749 730 Q777 779 732 804 Q707 884 665 810 L637 786 Q590 840 521 850 Q580 928 528 931 L527 982 594 1001 615 1071 550 1049 515 1003 Q479 1049 497 1086 Q478 1117 443 1099 L443 1030 411 1030 398 1070 Q430 1118 349 1098 L350 1045 Q285 966 327 845 L262 813 Q240 839 224 836 Q179 882 150 810 C91 793 147 749 121 719 Q105 683 140 648 Q118 599 172 571 Q166 529 211 511 Q216 460 262 493Z')
const bunny=new Path2D('M288 532 C148 178 632 130 491 419 L526 397 545 453 C788 391 880 849 649 847 Q566 839 578 734 L498 798 Q567 868 612 900 Q668 876 681 912 L737 945 787 1025 680 1100 627 1044 Q596 1086 552 1063 L469 1066 472 1103 529 1137 524 1159 493 1148 503 1207 476 1315 456 1314 456 1276 Q412 1332 362 1310 L401 1250 404 1168 306 1132 313 1115 Q219 1083 264 1041 L169 1016 Q165 952 337 926 L323 836 Q207 803 167 649 L132 494 76 476 88 438 63 412 104 401 116 366 145 389 181 383 179 431 201 457 151 491 196 637 Q256 727 293 749 Q245 693 288 532Z')
function box(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
function label(s,x,y,n,f='#def6ed'){g.fillStyle=f;g.font='bold '+n+'px serif';g.textAlign='center';g.fillText(s,x,y)}
function glow(x,y,r,f){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,f);a.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,a)}
function actor(r,x,y,h){
g.save();g.translate(x,y);let scale=h/(r?1080:650);g.scale(scale,scale);g.translate(r?-423:-435,r?-1316:-1103);g.clip(r?bunny:dog);g.drawImage(art[r?2:1],0,0);g.restore()}
function item(i,x,y,h){
let [a,b,w,k]=[[466,205,612,1112],[397,179,742,1209],[411,127,712,1290]][i]
g.save();g.translate(x,y);g.scale(h/k,h/k);g.translate(-w/2,-k/2);g.clip(new Path2D(['M0 51L110 0 612 17 612 1010 515 1112 0 1084Z','M0 0H742V1209H0Z','M30 19 Q350 -20 682 19L673 92 712 180 712 1210 628 1290 82 1290 0 1210 0 180 40 85Z'][i]));g.drawImage(art[4+i],a,b,w,k,0,0,w,k);g.restore()}
