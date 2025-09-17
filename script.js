
document.addEventListener('DOMContentLoaded',()=>{
  const hamburger=document.querySelector('.hamburger');
  const mobileMenu=document.querySelector('.mobile-menu');
  const closeBtn=document.querySelector('.close-menu');
  hamburger.addEventListener('click',()=>{
    mobileMenu.classList.toggle('open');
  });
  closeBtn.addEventListener('click',()=>{
    mobileMenu.classList.remove('open');
  });

  // Dil seçimi
  const langSelect=document.getElementById('dil-sec');
  const heroText=document.querySelector('.hero-text');
  langSelect.addEventListener('change',()=>{
    heroText.textContent=langSelect.value==='tr'?heroText.dataset.tr:heroText.dataset.en;
  });

  // Devamını Oku popup
  const devamBtns=document.querySelectorAll('.devam-btn');
  const popup=document.getElementById('popup');
  const popupText=document.getElementById('popup-text');
  const popupClose=document.getElementById('popup-close');

  devamBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const card=btn.closest('.card');
      const lang=langSelect.value;
      popupText.textContent=lang==='tr'?card.dataset.tr:card.dataset.en;
      popup.style.display='flex';
    });
  });
  popupClose.addEventListener('click',()=>{popup.style.display='none';});
  popup.addEventListener('click',e=>{if(e.target===popup) popup.style.display='none';});

  // Kart animasyon
  const cards=document.querySelectorAll('.card');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  },{threshold:0.2});
  cards.forEach(card=>observer.observe(card));

  // Arama
  document.querySelector('.arama-buton').addEventListener('click',()=>{
    const query=document.querySelector('.arama-yazi').value.toLowerCase();
    cards.forEach(card=>{
      const title=card.querySelector('h3').textContent.toLowerCase();
      card.style.display=title.includes(query)?'block':'none';
    });
  });
});
