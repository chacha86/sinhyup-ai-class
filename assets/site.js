
document.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.className='copy';b.type='button';b.textContent='복사';
b.onclick=async()=>{try{await navigator.clipboard.writeText(p.querySelector('code').textContent);b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1500)}catch(e){b.textContent='직접 선택해 복사하세요'}};p.append(b)});
const m=document.querySelector('.top button'),s=document.querySelector('.side');if(m)m.onclick=()=>s.classList.toggle('open');

(()=>{const L=[...document.querySelectorAll('.toc a')];if(!L.length)return;const H=L.map(a=>document.getElementById(a.getAttribute('href').slice(1)));let cur=-1;
const f=()=>{let k=0;H.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<140)k=i});if(k===cur)return;cur=k;L.forEach((a,i)=>a.classList.toggle('now',i===k));const s=document.querySelector('.side'),r=L[k].getBoundingClientRect();if(s&&(r.top<60||r.bottom>innerHeight-90))s.scrollTop+=r.top-innerHeight*.4};
addEventListener('scroll',f,{passive:true});f()})();
(()=>{const store={get:k=>{try{return localStorage.getItem('lock-'+k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem('lock-'+k,v)}catch(e){}}};
const open=(el,code)=>{let h=2166136261;for(const b of new TextEncoder().encode(code+'|'+el.dataset.k))h=Math.imul(h^b,16777619)>>>0;
const src=atob(el.dataset.c),out=new Uint8Array(src.length);for(let i=0;i<src.length;i++){h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;out[i]=src.charCodeAt(i)^((h>>>8)&255)}
const t=new TextDecoder().decode(out);if(!t.startsWith('OK|'))return false;const d=document.createElement('div');d.className='unlocked';d.innerHTML='<b>'+el.querySelector('b').textContent+'</b>'+t.slice(3);
d.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.className='copy';b.type='button';b.textContent='복사';b.onclick=async()=>{try{await navigator.clipboard.writeText(p.querySelector('code').textContent);b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1500)}catch(e){b.textContent='직접 선택해 복사하세요'}};p.append(b)});
el.replaceWith(d);return true};
document.querySelectorAll('.lock').forEach(el=>{const s=store.get(el.dataset.k);if(s&&open(el,s))return;
el.querySelector('form').onsubmit=e=>{e.preventDefault();const v=el.querySelector('input').value.trim();if(open(el,v))store.set(el.dataset.k,v);else{el.querySelector('.lockmsg').textContent='번호가 다릅니다. 화면의 번호를 다시 봐 주세요';el.querySelector('input').select()}}})})();
