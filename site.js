document.documentElement.classList.add('js');
const menu=document.querySelector('#menu');
const toggle=document.querySelector('.toggle');
function wireDialog(dialog,close) {
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    const r=dialog.getBoundingClientRect();
    if(event.target===dialog && (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)) dialog.close();
  });
  dialog.addEventListener('keydown',event=>{
    if(event.key!=='Tab') return;
    const focusables=[...dialog.querySelectorAll('a,button')];
    const last=focusables.at(-1), first=focusables[0];
    if(document.activeElement===(event.shiftKey?first:last)){
      event.preventDefault();(event.shiftKey?last:first).focus();
    }
  });
}
wireDialog(menu,menu.querySelector('.dismiss'));
toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true')});
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus()});
const hero=document.querySelector('.hero'),float=document.querySelector('.float'),primary=document.querySelector('.closing .primary');
const updateFloat=()=>{
  const r=primary.getBoundingClientRect();
  const show=hero.getBoundingClientRect().bottom<=0 && (r.top>=innerHeight || r.bottom<=0);
  float.inert=!show;float.tabIndex=show?0:-1;
};
const observer=new IntersectionObserver(updateFloat);
observer.observe(hero);observer.observe(primary);
const wide=matchMedia('(min-width:850px)');
const cover=document.querySelector('[data-wide-alt]');
if(cover){const sync=()=>cover.alt=wide.matches?cover.dataset.wideAlt:cover.dataset.mobileAlt;sync();wide.addEventListener('change',sync)}
const tabs=[...document.querySelectorAll('.tab-row button')];
if(tabs.length){
  tabs[0].parentNode.setAttribute('role','tablist');
  tabs[0].parentNode.setAttribute('aria-label','Treatment areas');
  function selectTab(selected){
    tabs.forEach(tab=>{
      const active=tab===selected,panel=document.getElementById(tab.getAttribute('aria-controls'));
      tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);panel.hidden=!active;
    });
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>selectTab(tab));
    tab.addEventListener('keydown',event=>{
      const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
      if(next!==undefined){event.preventDefault();selectTab(tabs[next]);tabs[next].focus()}
    });
  });
  selectTab(tabs[0]);
}
const lightbox=document.querySelector('#lightbox');
if(lightbox){
  wireDialog(lightbox,lightbox.querySelector('button'));
  document.querySelectorAll('.enlarge').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();
    const image=new Image();image.src=link.href;image.alt=link.querySelector('img').alt;
    lightbox.querySelector('div').replaceChildren(image);lightbox.showModal();
  }));
}
