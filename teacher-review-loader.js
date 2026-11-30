// Only approved submissions are merged into the existing static catalog.
(async()=>{
 const link=document.querySelector('#teacher-review-link'),status=document.querySelector('#teacher-feed-status');
 try{const res=await fetch('teacher-review-config.json',{cache:'no-store'});if(!res.ok)throw Error('config');const config=await res.json();if(!config.portalUrl){link.textContent='教師投稿（建置中）';link.removeAttribute('href');link.setAttribute('aria-disabled','true');return;}
  const portal=new URL(config.portalUrl);if(portal.protocol!=='https:')throw Error('portal');portal.pathname='/';portal.search='';portal.hash='';link.href=portal.href;link.textContent='教師登入與投稿';
  const response=await fetch(new URL('/api/public/catalog',portal),{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('feed');const incoming=await response.json();if(!Array.isArray(incoming))throw Error('feed');
  const safe=incoming.filter(x=>{try{return x&&typeof x.title==='string'&&typeof x.url==='string'&&new URL(x.url).protocol==='https:';}catch{return false;}});
  window.dispatchEvent(new CustomEvent('teacher-catalog',{detail:safe}));status.textContent=`教師分享 ${safe.length} 件已通過審核的作品。`;
 }catch{status.textContent='教師分享作品暫時無法載入，既有動畫仍可使用。';}
})();
