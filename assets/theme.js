(function(){
 'use strict';
 var root=document.documentElement,key='claude-study-theme',theme;
 try{var q=new URLSearchParams(location.search).get('theme');theme=(q==='dark'||q==='light')?q:localStorage.getItem(key);}catch(e){}
 if(theme!=='dark'&&theme!=='light'){theme=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
 root.dataset.theme=theme;
 function apply(next,save){
  theme=next;root.dataset.theme=next;
  if(save){try{localStorage.setItem(key,next);}catch(e){}}
  var btn=document.getElementById('study-theme-toggle');
  if(btn){btn.setAttribute('aria-pressed',String(next==='dark'));btn.setAttribute('aria-label',next==='dark'?'Switch to light theme':'Switch to dark theme');btn.innerHTML=(next==='dark'?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg><span>Light mode</span>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/></svg><span>Dark mode</span>');}
  document.querySelectorAll('img[src*="assets/illustrations/"]').forEach(function(img){
   var light=img.dataset.lightSrc||img.getAttribute('src').replace('/illustrations/dark/','/illustrations/');img.dataset.lightSrc=light;
   var target=next==='dark'?light.replace('/illustrations/','/illustrations/dark/'):light;
   if(img.getAttribute('src')!==target){img.setAttribute('src',target);}
  });
  document.querySelectorAll('a[href*="assets/illustrations/"]').forEach(function(a){
   var light=a.dataset.lightHref||a.getAttribute('href').replace('/illustrations/dark/','/illustrations/');a.dataset.lightHref=light;
   a.setAttribute('href',next==='dark'?light.replace('/illustrations/','/illustrations/dark/'):light);
  });
  document.querySelectorAll('a[href]').forEach(function(a){
   var raw=a.getAttribute('href');if(!raw||raw.charAt(0)==='#'||a.hasAttribute('download'))return;
   try{var u=new URL(raw,location.href);if(u.origin===location.origin&&/\.html$/.test(u.pathname)){u.searchParams.set('theme',next);a.href=u.href;}}catch(e){}
  });
  var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=next==='dark'?'#101714':'#f8f7f3';
 }
 function ready(){
  var button=document.createElement('button');button.id='study-theme-toggle';button.type='button';button.className='study-theme-control';button.addEventListener('click',function(){apply(theme==='dark'?'light':'dark',true);});document.body.appendChild(button);apply(theme,false);
 }
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',ready,{once:true});}else{ready();}
 window.addEventListener('storage',function(e){if(e.key===key&&(e.newValue==='dark'||e.newValue==='light'))apply(e.newValue,false);});
 window.addEventListener('beforeprint',function(){document.querySelectorAll('img[data-light-src]').forEach(function(i){i.src=i.dataset.lightSrc;});});
 window.addEventListener('afterprint',function(){apply(theme,false);});
})();