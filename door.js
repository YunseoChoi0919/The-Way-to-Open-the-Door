/* =====================================================================
   Intro: hourglass drains → fades → content revealed.
   (Door / pull-in sequence removed per request.)
   Click anywhere or the skip button jumps straight in.
   ===================================================================== */
(function(){
  const intro    = document.getElementById('intro');
  const stage    = document.getElementById('hourStage');
  const main     = document.getElementById('main');
  const sandTop  = document.getElementById('sandTop');
  const sandBot  = document.getElementById('sandBottom');
  const stream   = document.getElementById('sandStream');
  const skipBtn  = document.getElementById('skipIntro');
  const replay   = document.getElementById('replay');

  const TOP_Y0=30, TOP_Y1=176, BOT_Y0=330, BOT_Y1=184;

  let raf=null, startT=null, hourDone=false, handedOff=false, timers=[];

  const dur = ()=> (window.__introDur || 3500);
  const after = (ms, fn)=>{ const id=setTimeout(fn, ms); timers.push(id); return id; };
  const clearTimers = ()=>{ timers.forEach(clearTimeout); timers=[]; };

  function draw(t){
    const e = t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
    const topSurf = TOP_Y0 + (TOP_Y1-TOP_Y0)*e;
    sandTop.setAttribute('y', topSurf);
    sandTop.setAttribute('height', Math.max(0,(TOP_Y1-topSurf)+2));
    const botSurf = BOT_Y0 + (BOT_Y1-BOT_Y0)*e;
    sandBot.setAttribute('y', botSurf);
    sandBot.setAttribute('height', Math.max(0,(BOT_Y0-botSurf)+2));
    if(t>0.01 && t<0.99){
      stream.setAttribute('opacity', 1);
      stream.setAttribute('y', TOP_Y1);
      stream.setAttribute('height', Math.max(0, botSurf-TOP_Y1));
    } else { stream.setAttribute('opacity', 0); }
  }

  function tick(ts){
    if(startT==null) startT=ts;
    const t = Math.min(1,(ts-startT)/dur());
    draw(t);
    if(t<1){ raf=requestAnimationFrame(tick); }
    else { finishHour(); }
  }

  // sand finished → fade the hourglass, then reveal the page
  function finishHour(){
    if(hourDone) return; hourDone=true;
    cancelAnimationFrame(raf);
    draw(1);
    stage.classList.add('fade');
    after(700, handoff);
  }

  function handoff(){
    if(handedOff) return; handedOff=true;
    clearTimers();
    intro.classList.add('gone');
    document.body.classList.remove('intro-active');
    main.classList.add('revealed');
    window.__onEnter && window.__onEnter();
    setTimeout(()=>{ intro.style.display='none'; }, 950);
  }

  // click skips straight to the content
  function skip(){
    if(handedOff) return;
    if(!hourDone){ finishHour(); return; }
    handoff();
  }

  function startHour(){
    hourDone=false; handedOff=false; startT=null;
    clearTimers();
    stage.classList.remove('fade');
    draw(0);
    raf=requestAnimationFrame(tick);
  }

  intro.addEventListener('click', skip);
  skipBtn.addEventListener('click', (e)=>{ e.stopPropagation(); skip(); });

  replay.addEventListener('click', ()=>{
    intro.style.display='flex';
    intro.classList.remove('gone');
    document.body.classList.add('intro-active');
    main.classList.remove('revealed');
    window.scrollTo(0,0);
    startHour();
  });

  window.__replayIntro = ()=>replay.click();

  document.body.classList.add('intro-active');
  startHour();
})();
