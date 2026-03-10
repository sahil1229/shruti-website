function handleSubmit(e){
  e.preventDefault();
  const msg=document.getElementById('successMsg');
  msg.style.display='block';
  e.target.reset();
  setTimeout(()=>{msg.style.display='none'},5000);
}
// Sticky nav shadow on scroll
window.addEventListener('scroll',()=>{
  document.querySelector('nav').style.boxShadow=
    window.scrollY>30?'0 4px 30px rgba(0,0,0,0.07)':'none';
});
