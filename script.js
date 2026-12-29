
const $=i=>document.getElementById(i);

// الختم
let p='';for(let i=0;i<=40;i++){const a=i/40*6.283,r=44+Math.sin(i*2.3)*2.5+Math.sin(i*.9)*2;p+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}
let fl='';for(let i=0;i<7;i++)fl+=`<path transform="rotate(${i*51.4} 50 50)" d="M50 50C36 40 36 20 50 23C64 20 64 40 50 50Z" fill="#7c1626" stroke="#b04050" stroke-width="1"/><path transform="rotate(${i*51.4} 50 50)" d="M50 45V28" stroke="#4a0812"/>`;
document.querySelectorAll('.seal').forEach(e=>e.innerHTML=`<svg viewBox="0 0 100 100"><path d="${p}Z" fill="#6c0f1d"/><circle cx="50" cy="50" r="34" fill="#5a0b17" stroke="#9b2c3b" stroke-width="3"/>${fl}<circle cx="50" cy="50" r="6" fill="#4a0812" stroke="#b04050" stroke-dasharray="2 2"/></svg>`);
// الدانتيل
function lace(el){const W=el.offsetWidth,H=el.offsetHeight;if(!W)return;let e='',s='',m=12;
const edge=(x1,y1,x2,y2)=>{const n=Math.round(Math.hypot(x2-x1,y2-y1)/34);for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;e+=`<circle cx="${x}" cy="${y}" r="20" fill="#eee0bd"/><circle cx="${x}" cy="${y}" r="17" fill="none" stroke="#fffaf0" stroke-width="2.5" stroke-dasharray="0 6" stroke-linecap="round"/>`;s+=`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#fff8e6" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="#b79c6c"/><circle cx="${x}" cy="${y}" r="2" fill="#fff8e6"/>`}};
edge(m,m,W-m,m);edge(W-m,m,W-m,H-m);edge(W-m,H-m,m,H-m);edge(m,H-m,m,m);
const swirl=y=>`<g transform="translate(${W/2} ${y})" fill="none" stroke="#fffaf0" stroke-width="2.5">${[1,-1].map(d=>`<path transform="scale(${d} 1)" d="M0 0C20-22 45-14 38 2S18 8 26-2M36 4C60 22 90 8 82-6S62-6 70 2M80 6q22 8 34-6"/>`).join('')}<circle r="9"/><circle r="4"/></g>`;
const rose=(x,y,k)=>{let o=`<g transform="translate(${x} ${y}) scale(${k})" fill="#f4e9cc" stroke="#c9b07e" stroke-width="1">`;for(let i=0;i<6;i++)o+=`<ellipse transform="rotate(${i*60})" cy="-9" rx="6" ry="8"/>`;return o+'<circle r="6"/><circle r="2.5"/></g>'};const roses=y=>rose(W/2-62,y,1)+rose(W/2+62,y,1)+rose(W*.16,y,.7)+rose(W*.84,y,.7);
el.querySelector('.lace')?.remove();
el.insertAdjacentHTML('afterbegin',`<svg class="lace" viewBox="0 0 ${W} ${H}"><defs><pattern id="net${W}" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#eee0bd"/><circle cx="3.5" cy="3.5" r="1.7" fill="#c2a97a"/></pattern></defs>${e}<rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}" fill="url(#net${W})"/>${s}<rect x="20" y="20" width="${W-40}" height="${H-40}" rx="8" fill="none" stroke="#fff8e6" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>${swirl(36)}${swirl(H-36)}${roses(36)}${roses(H-36)}<rect x="30" y="66" width="${W-60}" height="${H-132}" fill="#eee0bb"/></svg>`)}
new ResizeObserver(()=>lace($('letter'))).observe($('letter'));new ResizeObserver(()=>lace($('slip'))).observe($('slip'));
let done=false;
$('seal').onclick=()=>{if(done)return;done=true;$('env').classList.add('open');$('hint').textContent='';$('a').play().catch(()=>{});$('mus').style.display='flex';
setTimeout(()=>$('start').style.opacity=0,3600);setTimeout(()=>{$('start').style.display='none';$('main').style.display='block';scrollTo(0,0);setTimeout(()=>$('letter').classList.add('show'),900)},4400)};
$('mem').onclick=()=>$('s').scrollIntoView({behavior:'smooth'});
$('mus').onclick=()=>{const a=$('a');a.paused?a.play():a.pause()};
$('a').onplay=()=>{$('pp').textContent='❚❚';$('mus').classList.remove('paused')};$('a').onpause=()=>{$('pp').textContent='▶';$('mus').classList.add('paused')};
const start=new Date(2026,9,20);
function tick(){const s=Math.max(0,(Date.now()-start)/1000|0);$('count').innerHTML=[[s/86400|0,'DAYS'],[s/3600%24|0,'HOURS'],[s/60%60|0,'MINS'],[s%60,'SECS']].map(([n,l])=>`<div>${n}<small>${l}</small></div>`).join('')}tick();setInterval(tick,1000);
const c=$('c'),x=c.getContext('2d'),F=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.5+.7,v:Math.random()*.0012+.0005}));
(function snow(){c.width=innerWidth;c.height=innerHeight;x.fillStyle='#fffc';x.textAlign='center';F.forEach(f=>{f.y=(f.y+f.v)%1;const X=f.x*c.width+Math.sin(f.y*20)*8,Y=f.y*c.height;if(f.r>2.6){x.font=f.r*4+'px serif';x.fillText('❄',X,Y)}else{x.beginPath();x.arc(X,Y,f.r,0,7);x.fill()}});requestAnimationFrame(snow)})();
