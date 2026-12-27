// Easter egg: tap the coin or the portrait, or type the Konami code.
(function () {
  var hero = document.getElementById('hero'), timer;
  function run() {
    clearTimeout(timer);
    hero.classList.remove('run');
    hero.getBoundingClientRect();
    hero.classList.add('run');
    timer = setTimeout(function () { hero.classList.remove('run'); }, 4600);
  }
  document.getElementById('coin').addEventListener('click', run);
  var face = document.querySelector('header img');
  if (face) face.addEventListener('click', run);
  var code = 'ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a', keys = [];
  addEventListener('keydown', function (e) {
    keys = keys.concat(e.key.length === 1 ? e.key.toLowerCase() : e.key).slice(-10);
    if (keys.join() === code) run();
  });
})();
