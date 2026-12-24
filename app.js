'use strict';
const menu=document.getElementById('menu'),nav=document.getElementById('navigation');
let language='de';
function setMenu(open){nav.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',language==='de'?(open?'Menü schließen':'Menü öffnen'):(open?'Close menu':'Open menu'))}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>{
 language=btn.dataset.lang; document.documentElement.lang=language;
 document.querySelectorAll('[data-de][data-en]').forEach(el=>{el.textContent=el.dataset[language]});
 document.querySelectorAll('[data-alt-de][data-alt-en]').forEach(el=>el.alt=el.dataset[language==='de'?'altDe':'altEn']);
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===language)));
 document.querySelectorAll('button.close').forEach(el=>el.setAttribute('aria-label',language==='de'?'Schließen':'Close'));
 nav.setAttribute('aria-label',language==='de'?'Hauptnavigation':'Main navigation');
 document.title=language==='de'?'Birkenbuch Verlag | Bücher, die neugierig machen':'Birkenbuch Verlag | Books for curious minds';
 setMenu(menu.getAttribute('aria-expanded')==='true');
}));
let trigger=null;
document.querySelectorAll('[data-dialog]').forEach(btn=>btn.addEventListener('click',()=>{const dialog=document.getElementById(btn.dataset.dialog);if(dialog instanceof HTMLDialogElement){trigger=btn;dialog.showModal()}}));
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>dialog.close()));
 dialog.addEventListener('close',()=>{if(trigger)trigger.focus();trigger=null});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true')setMenu(false)});
