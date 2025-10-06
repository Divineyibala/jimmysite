// Custom cursor
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', e => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
  gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

// GSAP animations
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.animate-fade-up').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: el.classList.contains('delay-200') ? 0.2 : el.classList.contains('delay-400') ? 0.4 : el.classList.contains('delay-600') ? 0.6 : 0,
    scrollTrigger: { trigger: el, start: "top 80%" }
  });
});

gsap.utils.toArray('.animate-fade-left').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1,
    x: 0,
    duration: 1,
    delay: el.classList.contains('delay-200') ? 0.2 : el.classList.contains('delay-400') ? 0.4 : 0,
    scrollTrigger: { trigger: el, start: "top 80%" }
  });
});
