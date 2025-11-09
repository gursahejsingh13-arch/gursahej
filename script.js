// small UI helpers
document.addEventListener('DOMContentLoaded', function(){
  // Set year
  const y = new Date().getFullYear();
  ['year','year2','year3'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });

  // mobile menu: toggles nav visibility by adding a class to body
  const toggles = document.querySelectorAll('.menu-toggle');
  toggles.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.body.classList.toggle('menu-open');
      // simple fallback: show/hide nav for small screens
      const nav = document.querySelector('.nav');
      if(nav){
        const visible = nav.style.display === 'flex';
        nav.style.display = visible ? 'none' : 'flex';
      }
    });
  });
});
