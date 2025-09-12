document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',()=>console.log('Form enviado:', f.action)))
});