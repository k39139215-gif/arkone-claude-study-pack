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

 function setupDiagramViewer(){
  var viewer=document.createElement('dialog');viewer.className='diagram-lightbox';viewer.id='diagram-lightbox';viewer.setAttribute('aria-labelledby','diagram-lightbox-title');viewer.setAttribute('aria-describedby','diagram-lightbox-help');
  viewer.innerHTML='<div class="diagram-lightbox-toolbar"><h2 id="diagram-lightbox-title">Diagram</h2><div class="diagram-lightbox-controls" role="group" aria-label="Diagram zoom"><button type="button" data-zoom="out" aria-label="Zoom out">−</button><button type="button" data-zoom="fit" aria-label="Fit diagram to view">Fit</button><button type="button" data-zoom="in" aria-label="Zoom in">+</button></div><button type="button" class="diagram-close" aria-label="Close diagram">×</button></div><div class="diagram-lightbox-stage"><div class="diagram-lightbox-canvas"><img alt="" draggable="false"></div></div><p class="diagram-lightbox-help" id="diagram-lightbox-help">Use + or − to zoom. Scroll to explore. Press Escape or click outside to close.</p>';
  document.body.appendChild(viewer);
  var image=viewer.querySelector('img'),stage=viewer.querySelector('.diagram-lightbox-stage'),canvas=viewer.querySelector('.diagram-lightbox-canvas'),title=viewer.querySelector('h2'),closeButton=viewer.querySelector('.diagram-close'),zoom=1,opener=null;
  var zoomIn=viewer.querySelector('[data-zoom="in"]'),zoomOut=viewer.querySelector('[data-zoom="out"]');
  function layout(){
   if(!viewer.open||!image.naturalWidth)return;
   var availableW=Math.max(1,stage.clientWidth-28),availableH=Math.max(1,stage.clientHeight-28);
   var fit=Math.min(availableW/image.naturalWidth,availableH/image.naturalHeight),width=Math.round(image.naturalWidth*fit*zoom),height=Math.round(image.naturalHeight*fit*zoom);
   image.style.width=width+'px';image.style.height=height+'px';canvas.style.width=Math.max(stage.clientWidth,width+24)+'px';canvas.style.height=Math.max(stage.clientHeight,height+24)+'px';
   zoomIn.disabled=zoom>=3;zoomOut.disabled=zoom<=1;
  }
  function close(){if(viewer.open)viewer.close();}
  function open(link){
   opener=link;zoom=1;var figure=link.closest('figure'),thumb=figure&&figure.querySelector('img'),heading=figure&&figure.querySelector('h3,h4');
   title.textContent=heading?heading.textContent:'Diagram';image.alt=thumb?thumb.alt:title.textContent;
   delete image.dataset.lightSrc;image.src=link.href;
   if(!viewer.open)viewer.showModal();document.documentElement.classList.add('diagram-viewer-open');layout();stage.scrollTo(0,0);closeButton.focus({preventScroll:true});
  }
  image.addEventListener('load',layout);
  closeButton.addEventListener('click',close);
  viewer.addEventListener('close',function(){document.documentElement.classList.remove('diagram-viewer-open');if(opener&&opener.isConnected)opener.focus({preventScroll:true});});
  viewer.addEventListener('click',function(event){if(event.target!==viewer)return;var r=viewer.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();});
  viewer.querySelectorAll('[data-zoom]').forEach(function(button){button.addEventListener('click',function(){var action=button.dataset.zoom;zoom=action==='fit'?1:Math.max(1,Math.min(3,zoom+(action==='in'?.5:-.5)));layout();if(zoom===1)stage.scrollTo(0,0);});});
  window.addEventListener('resize',layout);
  document.addEventListener('click',function(event){var target=event.target&&event.target.closest?event.target:null;var link=target&&target.closest('a[href*="assets/illustrations/"]');if(!link||link.hasAttribute('download'))return;event.preventDefault();open(link);});
  document.querySelectorAll('a[href*="assets/illustrations/"]').forEach(function(link){if(link.hasAttribute('download'))return;link.removeAttribute('target');link.setAttribute('aria-haspopup','dialog');link.setAttribute('aria-controls','diagram-lightbox');});
 }

 function ready(){
  var button=document.createElement('button');button.id='study-theme-toggle';button.type='button';button.className='study-theme-control';button.addEventListener('click',function(){apply(theme==='dark'?'light':'dark',true);});document.body.appendChild(button);apply(theme,false);setupDiagramViewer();
 }
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',ready,{once:true});}else{ready();}
 window.addEventListener('storage',function(e){if(e.key===key&&(e.newValue==='dark'||e.newValue==='light'))apply(e.newValue,false);});
 window.addEventListener('beforeprint',function(){document.querySelectorAll('img[data-light-src]').forEach(function(i){i.src=i.dataset.lightSrc;});});
 window.addEventListener('afterprint',function(){apply(theme,false);});
})();