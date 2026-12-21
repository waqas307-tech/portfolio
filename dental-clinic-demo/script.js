const btn=document.getElementById('langBtn');let ar=false;
btn.addEventListener('click',()=>{ar=!ar;document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';btn.textContent=ar?'English':'العربية';document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=ar?el.dataset.ar:el.dataset.en;});});
