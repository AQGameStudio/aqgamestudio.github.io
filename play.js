const games=[[[11,13],[12],[10,14]],[[6,8,17],[7,12],[5,9,22]],[[8,11,17],[4,18,10],[2,12,22]]];
const el=id=>document.getElementById(id), board=el('board');
let n=0,a,h,goals,route,won;
function reset(){
 [a,route,goals]=games[n];h=[];draw('Tap water next to a pearl to push it away.');
}
function draw(message){
 won=a.every((x,i)=>x===goals[i]);
 el('count').textContent='Puzzle '+(n+1)+' / 3';
 el('msg').textContent=won?'Solved in '+h.length+(h.length===1?' tap!':' taps!'):message;
 el('undo').disabled=!h.length;
 el('tip').textContent=won?(n===2?'Play again':'Next'):'Hint';
 [...board.children].forEach((b,p)=>{
 b.className='';b.replaceChildren();let desc=[];
 for(const [items,type] of [[goals,'ring'],[a,'pearl']]){
 const i=items.indexOf(p);if(i<0)continue;
 const mark=document.createElement('i');mark.className=type;mark.style.setProperty('--c',['#4ad7e9','#ff5075','#ffcd33'][i]);mark.textContent=['●','◆','▲'][i];b.append(mark);desc.push(['circle','diamond','triangle'][i]+' '+type)
 }
 b.setAttribute('aria-label','Row '+(1+Math.floor(p/5))+', column '+(1+p%5)+', '+(desc.join(', ')||'water'));
 });
}
function tap(p){
 if(won)return;
 if(a.includes(p)){draw('Tap the water beside the pearl.');return}
 const next=a.map(q=>{
 const dx=q%5-p%5,dy=Math.floor(q/5)-Math.floor(p/5),x=q%5+dx,y=Math.floor(q/5)+dy,r=y*5+x;
 return Math.max(Math.abs(dx),Math.abs(dy))===1&&x>=0&&x<5&&y>=0&&y<5&&!a.includes(r)?r:q;
 });
 if(a.every((x,i)=>x===next[i])){draw('Try a square closer to a pearl.');return}
 h.push({a,p});a=next;draw('Match each symbol to its ring.');
}
for(let p=0;p<25;p++){const b=document.createElement('button');b.onclick=()=>tap(p);board.append(b)}
el('undo').onclick=()=>{if(h.length){a=h.pop().a;draw('Move undone.')}};
el('reset').onclick=reset;
el('tip').onclick=()=>{
 if(won){n=(n+1)%games.length;reset();return}
 if(!h.every((m,i)=>m.p===route[i])){draw('Use Undo or Restart to follow the hint.');return}
 draw('Tap the square outlined in gold.');board.children[route[h.length]].className='hint';
};
reset();
