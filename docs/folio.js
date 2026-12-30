(()=>{
const deck=document.querySelector('.deck'),cards=[...deck.children],buttons=document.querySelectorAll('.rock button'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let turns=0,index=0,down=null,suppress=0,timer,played=false;
function layout(){
 const w=deck.offsetWidth,mobile=w<600,R=Math.min(w*.46,455);
 cards.forEach((c,i)=>{let k=(i-index+13)%9-4,a=(i-turns)*40,r=Math.min(460,w*(mobile?.52:.44)),off=Math.abs(k);
 c.style.transform='translate(-50%,-50%) translateZ('+(-r)+'px) rotateY('+a+'deg) translateZ('+r+'px) rotateY('+(-a)+'deg) translateY('+(-off*7)+'px) rotateY('+(-Math.sin(a*Math.PI/180)*39)+'deg) rotateZ('+(Math.sin(a*Math.PI/180)*8)+'deg) scale('+(off?mobile?.82:.94:1)+')';
 c.style.zIndex=8-Math.abs(k);c.style.opacity=Math.abs(k)>2?0:Math.abs(k)===2?.66:1;c.style.pointerEvents=Math.abs(k)>2?'none':'auto';c.tabIndex=k?-1:0;
 });
 document.querySelector('.rock output').value='0'+(index+1)+' / 09';
}
function move(by,manual=true){if(manual)clearTimeout(timer);turns+=by>4?by-9:by< -4?by+9:by;index=(turns%9+9)%9;layout()}
buttons.forEach((b,i)=>b.onclick=()=>move(i?1:-1));
deck.addEventListener('pointerdown',e=>{clearTimeout(timer);down=[e.clientX,e.clientY]});
deck.addEventListener('pointercancel',()=>down=null);
deck.addEventListener('pointerup',e=>{if(!down)return;let x=e.clientX-down[0],y=e.clientY-down[1];down=null;if(Math.abs(x)>30&&Math.abs(x)>Math.abs(y)){suppress=Date.now()+400;move(x<0?1:-1)}});
cards.forEach((c,i)=>{c.ondragstart=()=>false;c.onclick=e=>{clearTimeout(timer);if(Date.now()<suppress){e.preventDefault();return}if(i!==index && !matchMedia("(hover:hover) and (pointer:fine)").matches){e.preventDefault();move(i-index)}}});
deck.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);cards[index].focus({preventScroll:true})}};
deck.onfocusin=()=>clearTimeout(timer);
layout();window.addEventListener('resize',layout);
if(!reduce){
 const observer=new IntersectionObserver(list=>list.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;target.classList.add('arrive');observer.unobserve(target);if(target===deck&&!played){played=true;timer=setTimeout(()=>{if(!deck.matches(':hover,:focus-within') && index===0)move(1,false)},950)}}),{threshold:.18});
 [deck,...document.querySelectorAll('main section h2,main article')].forEach(t=>observer.observe(t))
}
})()
;(()=>{
 const fine=matchMedia('(hover:hover) and (pointer:fine)'),pop=document.createElement('div');
 pop.className='peek16';pop.setAttribute('aria-hidden','true');pop.innerHTML='<img alt=""><strong></strong>';document.body.append(pop);
 function hide(){pop.classList.remove('on')}
 function show(c){
  if(!fine.matches)return;
  const r=c.getBoundingClientRect(),above=r.top>innerHeight-r.bottom,space=Math.max(r.top,innerHeight-r.bottom);
  const width=Math.min(430,innerWidth-32),high=Math.min(285,Math.max(110,space-78));
  pop.firstChild.src=c.querySelector('img').getAttribute('src');pop.lastChild.textContent=c.querySelector('strong').textContent;
  Object.assign(pop.style,{width:width+'px',maxHeight:'none',left:Math.max(12,Math.min(innerWidth-width-12,r.left+r.width/2-width/2))+'px',top:above?'auto':Math.min(r.bottom+9,innerHeight-high-65)+'px',bottom:above?Math.min(innerHeight-r.top+9,innerHeight-high-65)+'px':'auto'});
  pop.firstChild.style.maxHeight=high+'px';pop.classList.add('on')
 }
 document.querySelectorAll('.ticket').forEach(c=>{c.onmouseenter=()=>show(c);c.onmouseleave=hide;c.onfocus=()=>{if(c.matches(':focus-visible'))show(c)};c.onblur=hide});
 for(const e of ['scroll','resize','pointerdown','keydown','blur'])window.addEventListener(e,hide,{passive:true})
})()
document.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=async()=>{
 let ok=false;
 try{await navigator.clipboard.writeText(btn.dataset.copy);ok=true}catch{
 const t=document.createElement('textarea');t.value=btn.dataset.copy;t.style='position:fixed;opacity:0;top:0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove();btn.focus({preventScroll:true})}
 btn.textContent=ok?'已复制':'请长按';clearTimeout(btn.reset17);btn.reset17=setTimeout(()=>btn.textContent='复制',1800)
});
