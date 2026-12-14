
document.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.className='copy';b.type='button';b.textContent='복사';
b.onclick=async()=>{try{await navigator.clipboard.writeText(p.querySelector('code').textContent);b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1500)}catch(e){b.textContent='직접 선택해 복사하세요'}};p.append(b)});
const m=document.querySelector('.top button'),s=document.querySelector('.side');if(m)m.onclick=()=>s.classList.toggle('open');
