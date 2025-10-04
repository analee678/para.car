const screens=[...document.querySelectorAll('.screen')];
function go(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.getElementById('btn-yes').addEventListener('click',()=>{confetti(140);go('screen-menu');});
const noBtn=document.getElementById('btn-no');let noCount=0;
noBtn.addEventListener('mouseenter',()=>{if(noCount<4){const x=(Math.random()*60-30);const y=(Math.random()*40-20);noBtn.style.transform=`translate(${x}px, ${y}px)`;noCount++;}});
noBtn.addEventListener('click',()=>{alert('Jeje… creo que quisiste decir SÍ 😘');});
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
const heartChars=['❤','💗','💖','💘','💕','💝'];
setInterval(()=>{const h=document.createElement('div');h.className='heart';h.textContent=heartChars[Math.floor(Math.random()*heartChars.length)];h.style.left=Math.random()*100+'vw';h.style.animationDuration=(4+Math.random()*4)+'s';document.getElementById('hearts').appendChild(h);setTimeout(()=>h.remove(),9000);},800);
// Fancy bloom with re-trigger so it always animates
const bloomBtn=document.getElementById('btn-bloom'); const flowers=document.querySelector('.flowers');
bloomBtn.addEventListener('click',()=>{flowers.classList.remove('bloom'); void flowers.offsetWidth; flowers.classList.add('bloom'); confetti(140);});
// Letter typing
const letter=document.getElementById('letter');const originalText=letter.textContent;let typing=false;
document.getElementById('btn-typer').addEventListener('click',async()=>{if(typing)return;typing=true;const text=originalText;letter.textContent='';for(const ch of text){letter.textContent+=ch;await new Promise(r=>setTimeout(r,14));}typing=false;});
// Download
document.getElementById('btn-download').addEventListener('click',()=>{const blob=new Blob([letter.innerText],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='carta.txt';a.click();URL.revokeObjectURL(url);});
// Secret
document.getElementById('secret-form').addEventListener('submit',e=>{e.preventDefault();const val=document.getElementById('secret-input').value.trim().toLowerCase();if(val==='panda'){document.getElementById('secret-result').classList.remove('hidden');confetti(120);}else{alert('Mmm… intenta de nuevo (pista: panda)');}});
// Gallery
const gallery=document.getElementById('gallery');const samplePhotos=['assets/photos/01.jpg','assets/photos/02.jpg','assets/photos/03.jpg','assets/photos/04.jpg','assets/photos/05.jpg','assets/photos/06.jpg','assets/photos/07.jpg','assets/photos/08.jpg','assets/photos/09.jpg'];
samplePhotos.forEach(path=>{const btn=document.createElement('button');const img=document.createElement('img');img.src=path;img.alt='Recuerdo';btn.appendChild(img);btn.addEventListener('click',()=>openLightbox(path));gallery.appendChild(btn);});
const dlg=document.getElementById('lightbox');const dlgImg=document.getElementById('lightbox-img');
document.getElementById('lightbox-close').addEventListener('click',()=>dlg.close());
function openLightbox(src){dlgImg.src=src;dlg.showModal();}
function confetti(n=80){const colors=['#ff6b6b','#ffd166','#95e1d3','#c8b6ff','#ffc6ff'];for(let i=0;i<n;i++){const p=document.createElement('div');const size=6+Math.random()*6;p.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-10px;width:${size}px;height:${size}px;background:${colors[i%colors.length]};transform:rotate(${Math.random()*360}deg);opacity:.9;border-radius:${Math.random()>.6?'50%':'2px'};`;p.animate([{transform:`translateY(0) rotate(0deg)`},{transform:`translateY(110vh) rotate(${360*(Math.random()+1)}deg)`}],{duration:1500+Math.random()*900,easing:'ease-out'});document.body.appendChild(p);setTimeout(()=>p.remove(),2500);}}
