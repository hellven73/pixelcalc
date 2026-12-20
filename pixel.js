
(() => {
const navItems=[...document.querySelectorAll('.nav-item')];
const selector=document.getElementById('mobile-tools'), search=document.getElementById('tool-search');
navItems.forEach(item=>{
 const match=item.getAttribute('onclick')?.match(/nav\('([^']+)'/);
 if(!match)return;
 item.tabIndex=0;item.setAttribute('role','button');
 item.setAttribute('aria-label',item.textContent.trim());
 item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();item.click();}});
 const option=document.createElement('option');option.value=match[1];option.textContent=item.textContent.trim();selector.append(option);
 item.addEventListener('click',()=>{selector.value=match[1];navItems.forEach(n=>n.setAttribute('aria-current',String(n===item)));});
});
selector.addEventListener('change',()=>{const item=navItems.find(n=>n.getAttribute('onclick')?.includes("'"+selector.value+"'"));item?.click();});
search.addEventListener('input',()=>{
 const q=search.value.trim().toLowerCase();let count=0;
 navItems.forEach(n=>{n.hidden=!n.textContent.toLowerCase().includes(q);if(!n.hidden)count++;});
 document.querySelectorAll('.nav-section').forEach(section=>{section.hidden=![...section.querySelectorAll('.nav-item')].some(n=>!n.hidden);});
 document.getElementById('no-tools').hidden=count>0;
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();if(getComputedStyle(search).display!=='none'){search.focus();search.select();}else selector.focus();}});
document.getElementById('disp-main')?.setAttribute('aria-live','polite');
document.querySelectorAll('input,textarea,select').forEach(el=>{
 if(el.id&&document.querySelector('label[for="'+el.id+'"]'))return;
 if(!el.getAttribute('aria-label'))el.setAttribute('aria-label',el.placeholder||el.closest('.field')?.querySelector('label')?.textContent||el.id||'Value');
});
})();

