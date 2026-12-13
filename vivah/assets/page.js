(function () {
  'use strict';

  // text fade-up, one shot per element
  var fades = Array.prototype.slice.call(document.querySelectorAll('.ls-fade-up'));
  function show(el) { el.classList.add('ls-fade-up-visible'); }

  // videos: attach the source and play only while the card is on screen
  var videos = Array.prototype.slice.call(document.querySelectorAll('.event-video'));
  function playVideo(v) {
    if (!v.getAttribute('src')) v.setAttribute('src', v.dataset.src);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  if ('IntersectionObserver' in window) {
    var textIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); textIO.unobserve(e.target); }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
    fades.forEach(function (el) { textIO.observe(el); });

    var videoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) playVideo(e.target);
        else e.target.pause();
      });
    }, { threshold: 0.25 });
    videos.forEach(function (v) { videoIO.observe(v); });

    // nothing may stay hidden if the observer never fires
    setTimeout(function () { fades.forEach(show); }, 2200);
    setTimeout(function () { videos.forEach(playVideo); }, 2600);
  } else {
    fades.forEach(show);
  }

  // countdown to the wedding muhurat, 22 Feb 2027 2:00 PM IST
  var target = new Date('2027-02-22T14:00:00+05:30').getTime();
  var pad = function (n) { return String(Math.max(0, n)).padStart(2, '0'); };
  function tick() {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    document.getElementById('cd-d').textContent = pad(Math.floor(s / 86400));
    document.getElementById('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
    document.getElementById('cd-m').textContent = pad(Math.floor(s % 3600 / 60));
    document.getElementById('cd-s').textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  // story gallery: rotate the framed portraits, tap to advance
  var slides = Array.prototype.slice.call(document.querySelectorAll('.story-photo-slide'));
  var current = 0;
  function nextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }
  if (slides.length > 1) {
    slides.forEach(function (s) { s.addEventListener('click', nextSlide); });
    setInterval(nextSlide, 4500);
  }

  // music player
  var player = document.querySelector('.music-player');
  if (player) {
    var audio = player.querySelector('audio');
    player.querySelector('.music-play').addEventListener('click', function () {
      if (audio.paused) { audio.play(); player.classList.add('playing'); }
      else { audio.pause(); player.classList.remove('playing'); }
    });
  }
})();
