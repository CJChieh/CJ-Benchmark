/* CJ Benchmark: read-only GitHub Actions status. No credentials. */
(function () {
  'use strict';
  const API = 'https://api.github.com/repos/CJChieh/CJ-Benchmark/actions/workflows/cj-grow.yml/runs?branch=main&per_page=20&status=in_progress';
  const ACTIVE = 'in_progress';
  const POLL_MS = 180000;
  const ERROR_MS = 600000;
  const PUBLISH_RUN = 'CJ Database Publish';
  const DEMO = new URLSearchParams(location.search).get('update-preview') === '1';
  const id = 'cj-update-status';
  function isPublishing(run) {
    return run && run.status === ACTIVE && run.head_branch === 'main' &&
      (run.event === 'schedule' ||
       (run.event === 'workflow_dispatch' && run.display_title === PUBLISH_RUN));
  }
  if (document.getElementById(id)) return;
  const style = document.createElement('style');
  style.textContent = `
    #cj-update-status{position:fixed;right:22px;bottom:24px;z-index:1010;
      isolation:isolate;width:min(280px,calc(100vw - 32px));padding:14px;
      border:1px solid rgba(255,255,255,.15);border-radius:18px;
      background:#202723;color:#fff;box-shadow:0 14px 38px rgba(0,0,0,.25);
      text-align:center;pointer-events:none;font-family:Inter,Arial,sans-serif}
    #cj-update-status[hidden]{display:none!important}
    #cj-update-status img{width:148px;max-width:100%;height:auto;display:block;margin:0 auto 7px;border-radius:8px}
    #cj-update-status .cj-update-line{display:flex;align-items:center;justify-content:center;gap:8px;
      font-size:14px;line-height:1.4;font-weight:650;letter-spacing:.015em}
    #cj-update-status .cj-update-dot{display:inline-block;width:8px;height:8px;border-radius:50%;
      background:#c6ed54;box-shadow:0 0 12px rgba(198,237,84,.45);flex:none}
    #cj-update-status .cj-update-sub{margin-top:4px;font-size:11px;color:#b4c0b5;line-height:1.4}
    @media(max-width:600px){#cj-update-status{right:12px;bottom:max(12px,env(safe-area-inset-bottom));width:205px;padding:10px}
      #cj-update-status img{width:104px}#cj-update-status .cj-update-line{font-size:12px}}
    @media(prefers-reduced-motion:reduce){#cj-update-status img{display:none}}
  `;
  document.head.appendChild(style);
  const panel = document.createElement('aside');
  panel.id = id;
  panel.hidden = true;
  panel.setAttribute('role','status');
  panel.setAttribute('aria-live','polite');
  panel.innerHTML = '<img alt="" width="357" height="266"><div class="cj-update-line"><span class="cj-update-dot" aria-hidden="true"></span><span>Updating database…</span></div><div class="cj-update-sub">New vehicle references are being collected.</div>';
  const image = panel.querySelector('img');
  document.body.appendChild(panel);
  function show(active) {
    if (active && !image.getAttribute('src') && !matchMedia('(prefers-reduced-motion: reduce)').matches) image.src='assets/cj-updating.gif';
    panel.hidden = !active;
  }
  if (DEMO) {
    panel.querySelector('.cj-update-sub').textContent='Preview mode — no database update.';
    show(true);
    return;
  }
  let timer, checking=false, lastCheck=0;
  const CACHE_KEY='cj-update-status-v1';
  const CACHE_MS=170000;
  function readCache(){
    try{
      const v=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');
      if(v && typeof v.active==='boolean' && Date.now()-v.time<CACHE_MS && Date.now()>=v.time)return v;
    }catch{}
    return null;
  }
  function schedule(ms) {
    clearTimeout(timer);
    if (!document.hidden) timer=setTimeout(check,ms);
  }
  async function check() {
    if (document.hidden || checking) return;
    const cached=readCache();
    if(cached){show(cached.active);schedule(Math.max(1000,CACHE_MS-(Date.now()-cached.time)));return;}
    checking=true;lastCheck=Date.now();
    const controller=new AbortController();
    const abort=setTimeout(()=>controller.abort(),12000);
    let next=POLL_MS;
    try {
      const response=await fetch(API,{signal:controller.signal,credentials:'omit',headers:{Accept:'application/vnd.github+json'},cache:'no-store'});
      if (!response.ok) {
        if(response.status===403||response.status===429) {
          const reset=Number(response.headers.get('x-ratelimit-reset'))*1000;
          const wait=Number(response.headers.get('retry-after'))*1000;
          next=Math.max(ERROR_MS,Number.isFinite(reset)?reset-Date.now()+1000:0,Number.isFinite(wait)?wait:0);
        }
        throw new Error('Status unavailable');
      }
      const data=await response.json();
      if(!Array.isArray(data.workflow_runs))throw new Error('Unexpected status data');
      const active=data.workflow_runs.some(isPublishing);
      try{localStorage.setItem(CACHE_KEY,JSON.stringify({active,time:Date.now()}));}catch{}
      show(active);
    }catch{
      // Never claim the database is updating if live status is unavailable.
      show(false);next=Math.max(next,ERROR_MS);
    }finally{
      clearTimeout(abort);checking=false;schedule(next);
    }
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)clearTimeout(timer);
    else if(Date.now()-lastCheck>POLL_MS)check();
    else schedule(Math.max(1000,POLL_MS-(Date.now()-lastCheck)));
  });
  check();
})();
