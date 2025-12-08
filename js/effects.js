document.addEventListener('mousemove', (e) => {
  const card = document.querySelector('.card-grid');
  if (!card) return;

  const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
  const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

  card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset on mouse leave
document.addEventListener('mouseleave', () => {
  const card = document.querySelector('.card-grid');
  if (!card) return;

  card.style.transform = `rotateY(0deg) rotateX(0deg)`;
  card.style.transition = 'all 0.5s ease';
});

// Add smooth transition on mouse enter
document.addEventListener('mouseenter', () => {
  const card = document.querySelector('.card-grid');
  if (!card) return;
  card.style.transition = 'none';
});
