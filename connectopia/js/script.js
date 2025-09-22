// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Hero button scroll
document.querySelector('.cta-button').addEventListener('click', () => {
  document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
});

// Play button popup (stub)
document.querySelectorAll('.play-button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('🎮 Launching game... ready up!');
  });
});
