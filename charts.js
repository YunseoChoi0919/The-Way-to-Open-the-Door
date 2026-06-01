/* =====================================================================
   Charts (horizontal bars + donut + binary split) and scroll reveals
   ===================================================================== */
(function(){
  // ---------- horizontal bars ----------
  function buildBars(el){
    const data = JSON.parse(el.dataset.bars);
    const max = Math.max(...data.map(d=>d.v));
    const wrap = document.createElement('div'); wrap.className='bars';
    data.forEach((d)=>{
      const row=document.createElement('div'); row.className='bar-row'+(d.alt?' alt':'');
      row.innerHTML=`<div class="bar-label"><span>${d.k}</span><span class="pct">${d.v}%</span></div>
        <div class="bar-track"><div class="bar-fill" data-w="${(d.v/max*100).toFixed(1)}"></div></div>`;
      wrap.appendChild(row);
    });
    el.appendChild(wrap);
  }
  function drawBars(el){
    el.querySelectorAll('.bar-fill').forEach((f,i)=>{
      setTimeout(()=>{ f.style.width=f.dataset.w+'%'; }, 80*i);
    });
  }

  // ---------- donut ----------
  const PALETTE=['var(--point-deep)','var(--point)','var(--wood)','var(--wood-lt)','var(--sand-dk)','var(--ink-faint)','var(--line-2)'];
  function buildDonut(el){
    const data = JSON.parse(el.dataset.donut);
    const R=72, C=2*Math.PI*R, cx=90, cy=90;
    const ns='http://www.w3.org/2000/svg';
    const wrap=document.createElement('div'); wrap.className='donut-wrap';
    const dwrap=document.createElement('div'); dwrap.className='donut';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('width',180); svg.setAttribute('height',180); svg.setAttribute('viewBox','0 0 180 180');
    let acc=0;
    data.forEach((d,i)=>{
      const frac=d.v/100, len=C*frac;
      const c=document.createElementNS(ns,'circle');
      c.setAttribute('class','seg'); c.setAttribute('cx',cx); c.setAttribute('cy',cy); c.setAttribute('r',R);
      c.setAttribute('stroke', PALETTE[i%PALETTE.length]);
      c.setAttribute('stroke-dashoffset', `${-C*acc}`);
      c.dataset.len=len; c.dataset.pos=-C*acc; c.dataset.C=C;
      acc+=frac;
      svg.appendChild(c);
    });
    dwrap.appendChild(svg);
    // center label — format "라벨|값"
    if(el.dataset.donutCenter){
      const [lbl,big]=el.dataset.donutCenter.split('|');
      const ctr=document.createElement('div'); ctr.className='center';
      ctr.innerHTML=`<span class="big">${big||''}</span><span class="lbl">${lbl||''}</span>`;
      dwrap.appendChild(ctr);
    }
    const legend=document.createElement('div'); legend.className='legend';
    data.forEach((d,i)=>{
      const li=document.createElement('div'); li.className='li';
      li.innerHTML=`<span class="sw" style="background:${PALETTE[i%PALETTE.length]}"></span><span>${d.k}</span><span class="lpct">${d.v}%</span>`;
      legend.appendChild(li);
    });
    wrap.appendChild(dwrap); wrap.appendChild(legend); el.appendChild(wrap);
    svg.querySelectorAll('.seg').forEach(c=>{
      c.style.strokeDasharray=`0 ${c.dataset.C}`;
      c.style.strokeDashoffset=`${c.dataset.pos}`;
      c.dataset.target=`${c.dataset.len} ${c.dataset.C}`;
    });
  }
  function drawDonut(el){
    el.querySelectorAll('.seg').forEach((c,i)=>{
      setTimeout(()=>{
        c.style.transition='stroke-dasharray 1s cubic-bezier(.2,.7,.2,1)';
        c.style.strokeDasharray=c.dataset.target;
      }, 130*i);
    });
  }

  // ---------- binary split ----------
  function drawSplit(el){ el.querySelector('.a').style.width=el.dataset.pct+'%'; }

  document.querySelectorAll('[data-bars]').forEach(buildBars);
  document.querySelectorAll('[data-donut]').forEach(buildDonut);

  // ---------- count-up ----------
  function countUp(el){
    const target=parseFloat(el.dataset.count), dec=(el.dataset.dec|0);
    const suffix=el.dataset.suffix||'';
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      el.textContent=target.toFixed(dec)+suffix; el.classList.add('counting'); return;
    }
    el.classList.add('counting');
    const t0=performance.now(), D=1800;
    function step(t){
      const p=Math.min(1,(t-t0)/D), e=1-Math.pow(1-p,4);
      el.textContent=(target*e).toFixed(dec)+suffix;
      if(p<1) requestAnimationFrame(step);
      else el.textContent=target.toFixed(dec)+suffix;
    }
    requestAnimationFrame(step);
  }

  // ---------- reveal observer ----------
  const seen=new WeakSet();
  const io=new IntersectionObserver((ents)=>{
    ents.forEach(en=>{
      if(!en.isIntersecting||seen.has(en.target)) return;
      seen.add(en.target);
      en.target.classList.add('show');
      if(en.target.matches('[data-bars]')) drawBars(en.target);
      if(en.target.matches('[data-donut]')) drawDonut(en.target);
      if(en.target.matches('.split')) drawSplit(en.target);
      if(en.target.matches('[data-count]')) countUp(en.target);
      en.target.querySelectorAll && en.target.querySelectorAll('[data-count]').forEach(countUp);
    });
  }, {threshold:.26});
  document.querySelectorAll('.reveal,[data-bars],[data-donut],.split,[data-count]').forEach(el=>io.observe(el));

  // ---------- progress bar ----------
  const prog=document.getElementById('progress');
  window.addEventListener('scroll',()=>{
    const h=document.documentElement.scrollHeight-window.innerHeight;
    prog.style.width=(h>0? (scrollY/h*100):0)+'%';
  },{passive:true});

  window.__redrawCharts=()=>{
    document.querySelectorAll('[data-bars]').forEach(el=>{ if(seen.has(el)) drawBars(el); });
    document.querySelectorAll('[data-donut]').forEach(el=>{ if(seen.has(el)) drawDonut(el); });
  };
})();
