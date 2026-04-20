// script.js - handles login validation and confetti on wishes page
(function(){
  // --- Login handling ---
  const loginBtn = document.getElementById('loginBtn');
  if(loginBtn){
    const user = document.getElementById('username');
    const pass = document.getElementById('password');
    const error = document.getElementById('error');
    const correctUser = 'Rishi';
    const correctPass = '2105';

    function showError(msg){
      if(!error) return;
      error.textContent = msg;
      const card = document.querySelector('.login-card');
      if(card){
        card.classList.remove('shake');
        // trigger reflow
        void card.offsetWidth;
        card.classList.add('shake');
      }
    }

    loginBtn.addEventListener('click', ()=>{
      const u = (user && user.value || '').trim();
      const p = (pass && pass.value || '').trim();
      if(u === correctUser && p === correctPass){
        // success - open slides sequence before wishes
        window.location.href = 'slides.html';
      } else {
        showError('Incorrect username or password');
      }
    });
  }

  // --- Confetti (simple canvas particles) ---
  function startConfetti(){
    const canvas = document.getElementById('confetti');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const particles = [];
    const colors = ['#7dd3fc','#60a5fa','#0284c7','#bae6fd','#0369a1'];

    function rand(min,max){return Math.random()*(max-min)+min}

    function make(){
      particles.push({
        x: rand(0,W),
        y: rand(-H,0),
        vx: rand(-1.5,1.5),
        vy: rand(2,6),
        size: Math.round(rand(6,14)),
        color: colors[Math.floor(rand(0,colors.length))],
        rot: rand(0,Math.PI*2),
        rotSpeed: rand(-0.1,0.1)
      });
    }

    for(let i=0;i<140;i++) make();

    function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('resize', resize);

    let raf;
    function draw(){
      ctx.clearRect(0,0,W,H);
      for(let i=0;i<particles.length;i++){
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
        ctx.restore();

        if(p.y > H + 20){
          // reset
          particles[i] = {x: rand(0,W), y: rand(-200,-50), vx: rand(-1.5,1.5), vy: rand(2,6), size: Math.round(rand(6,14)), color: colors[Math.floor(rand(0,colors.length))], rot: rand(0,Math.PI*2), rotSpeed: rand(-0.1,0.1)};
        }
      }
      raf = requestAnimationFrame(draw);
    }
    draw();

    // expose stop and replay
    return {
      stop(){ cancelAnimationFrame(raf); window.removeEventListener('resize', resize); ctx.clearRect(0,0,W,H) },
      replay(){ if(raf) cancelAnimationFrame(raf); for(let i=0;i<particles.length;i++){ particles[i].y = rand(-H,0); } draw(); }
    };
  }

  // If we're on wishes page, start confetti and wire buttons
  if(document.body.classList.contains('wishes-root') || document.getElementById('confetti')){
    const conf = startConfetti();
    const replay = document.getElementById('replay');
    const back = document.getElementById('back');
    if(replay) replay.addEventListener('click', ()=>{ conf && conf.replay(); });
    if(back) back.addEventListener('click', ()=>{ window.location.href = 'R.html'; });
  }

  // --- Slides handling ---
  if(document.body.classList.contains('slides-root') || document.querySelector('.slides-wrap')){
    const slides = Array.from(document.querySelectorAll('.slide'));
    let idx = 0;
    function show(i){
      slides.forEach(s=>{
        if(Number(s.getAttribute('data-index'))===i){
          s.removeAttribute('aria-hidden');
          // add entrance class for slide 6 (index 5)
          if(s.getAttribute('data-index')==='5') s.classList.add('active-entrance');
        } else {
          s.setAttribute('aria-hidden','true');
          s.classList.remove('active-entrance');
        }
      });
    }

    // Prefer images from the project's assets/ folder so they load under http
    // swap image1 and image2 so image2 shows on slide 1 and image1 shows on slide 2
    const imgPaths = [
      'assets/image2.jpg',
      'assets/image1.jpg',
      'assets/image3.jpg',
      'assets/image4.jpg'
    ];
    for(let i=0;i<imgPaths.length;i++){
      const el = document.getElementById('img'+i);
      if(el){ el.src = imgPaths[i]; }
    }

    // Wire Open in YouTube button
    const poster = document.getElementById('videoPoster');
    const openLink = document.getElementById('openYouTube');
    if(openLink && poster){
      const vid = poster.dataset.videoId || 'w_XSgUCn_v0';
      openLink.href = `https://youtu.be/${encodeURIComponent(vid)}`;
    }

    show(idx);
    const next = document.getElementById('nextSlide');
    if(next){
      next.addEventListener('click', ()=>{
        idx++;
        if(idx < slides.length) {
          show(idx);
          // if we moved to the verse slide, trigger entrance animation
        } else {
          // finished slides -> go to wishes
          window.location.href = 'wishes.html';
        }
      });
    }
  }

  // small shake animation for wrong login
  const style = document.createElement('style');
  style.textContent = `
  .shake{animation:shake .55s}
  @keyframes shake{0%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}100%{transform:translateX(0)}}
  `;
  document.head.appendChild(style);

})();
