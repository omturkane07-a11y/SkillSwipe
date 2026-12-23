document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('[data-auth-form]'); if(!form)return;
 form.addEventListener('submit',e=>{e.preventDefault(); const fd=new FormData(form); const name=fd.get('name') || 'Alex Morgan'; localStorage.setItem('skillswipe_user',JSON.stringify({name,email:fd.get('email'),role:'Curious builder'})); localStorage.setItem('skillswipe_onboarded', 'false'); const note=document.querySelector('.notice'); if(note){note.textContent='You’re in! Taking you to your personalized setup…'; note.style.display='block';} setTimeout(()=>location.href=form.dataset.next || 'discover.html',500); });
});
