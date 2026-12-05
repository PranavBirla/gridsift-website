(function(){
 const c=window.SITE_CONFIG||{};
 const email=c.supportEmail||'REPLACE_WITH_YOUR_SUPPORT_EMAIL';
 document.querySelectorAll('[data-support-address]').forEach(el=>{el.textContent=email.includes('REPLACE_')?'Add your support email':email});
 document.querySelectorAll('[data-support-link]').forEach(el=>{if(!email.includes('REPLACE_'))el.href='mailto:'+email;else {el.href='#email-not-configured';el.addEventListener('click',e=>{e.preventDefault();alert('Add your support email in site-config.js before publishing.')})}});
 document.querySelectorAll('[data-main-site]').forEach(el=>el.href=c.mainWebsite||'https://thelastcommit.xyz');
 document.querySelectorAll('[data-community]').forEach(el=>{if(c.communityUrl&&!c.communityUrl.includes('REPLACE_'))el.href=c.communityUrl;else el.href='#community-link-needed'});
 document.querySelectorAll('[data-github]').forEach(el=>{if(c.githubUrl&&!c.githubUrl.includes('REPLACE_'))el.href=c.githubUrl;else el.href='#github-link-needed'});
 document.querySelectorAll('[data-store]').forEach(el=>{if(c.chromeStoreUrl&&!c.chromeStoreUrl.includes('REPLACE_'))el.href=c.chromeStoreUrl;else {el.href='#store-link-pending';el.addEventListener('click',e=>{e.preventDefault();alert('The Chrome Web Store listing URL will be added after publication.')})}});
 const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
 const scan=document.querySelector('[data-demo-scan]');if(scan)scan.addEventListener('click',()=>{const result=document.querySelector('.demo-result');const empty=document.querySelector('.empty-state');const title=scan.querySelector('span');if(result.classList.contains('show')){result.classList.remove('show');empty.style.display='block';title.textContent='Scan this page';}else{empty.style.display='none';result.classList.add('show');title.textContent='Scan again';}});
})();
