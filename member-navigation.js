(() => {
 const links=document.querySelectorAll('[data-member-link]');
 const content=document.querySelector('[data-member-content]');
 const notice=document.querySelector('[data-member-notice]');
 function show(allowed){links.forEach(link=>link.hidden=!allowed);if(content)content.hidden=!allowed;if(notice){notice.hidden=allowed;notice.textContent='';if(!allowed){notice.append('Please sign in as an approved member to view this page. ');const link=document.createElement('a');link.href='./index.html';link.textContent='Go to Home';notice.append(link)}}}
 if(document.getElementById('demo-dashboard')){
 const panels=['demo-dashboard','dashboard'].map(id=>document.getElementById(id));
 const sync=()=>show(panels.some(panel=>!panel.classList.contains('hidden')));
 const observer=new MutationObserver(sync);
 panels.forEach(panel=>observer.observe(panel,{attributes:true,attributeFilter:['class']}));
 sync();return;
 }
 (async()=>{
 try{
 if(['tenant','owner','manager'].includes(sessionStorage.getItem('stewart-demo-role'))){show(true);return}
 const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.95.0');
 const client=createClient('https://pulbcpjwxliwnmkiyfhe.supabase.co','sb_publishable_ljmRZCY1QvS4G64eDgTuUQ_GfWXky0x');
 const {data:{user},error}=await client.auth.getUser();
 if(error||!user){show(false);return}
 const {data}=await client.from('daw82_profiles').select('approved').eq('user_id',user.id).maybeSingle();
 show(data?.approved===true);
 }catch{show(false)}
 })();
})();