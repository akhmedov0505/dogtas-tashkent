(() => {
  const hero = document.querySelector('.lookbook');
  const hall = document.querySelector('.hall');
  const room = document.querySelector('.world');
  const enter = document.querySelector('#walk');
  function position() {
    const distance = Math.max(0,document.querySelector('header').offsetHeight - hall.getBoundingClientRect().top);
    const progress = Math.min(1,distance / Math.min(innerHeight * .5, 350));
    hero.style.opacity = 1 - progress;
    hero.style.visibility = progress === 1 ? 'hidden' : '';
    hero.inert = progress > .65;
    room.inert = progress < .65;
    document.querySelector('.go').inert = room.inert;
  }
  enter.onclick = () => {
    const y = hall.offsetTop - document.querySelector('header').offsetHeight + .16*(hall.offsetHeight-innerHeight+70);
    window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  };
  addEventListener('scroll',position,{passive:true});
  addEventListener('resize',position);
  position();
})();
