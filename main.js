// Smooth scrolling and a gentle entrance. Skipped if the visitor prefers less motion.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && window.gsap) {
  gsap.from('.hero h1, .hero p, .hero .btn', { y: 40, opacity: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out' });
}
if (!calm && window.Lenis) {
  const lenis = new Lenis({ anchors: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
