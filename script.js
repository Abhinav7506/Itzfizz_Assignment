gsap.registerPlugin(ScrollTrigger);

gsap.set(".headline", { clipPath: "inset(0 100% 0 0)" });
gsap.set(".stat", { opacity: 0 });

const tl = gsap.timeline({
  scrollTrigger: { trigger: ".hero", start: "top top", end: "+=200%", scrub: 1, pin: true }
});

tl.to(".car",      { x: window.innerWidth + 300, ease: "none", duration: 1 }, 0);
tl.to(".headline", { clipPath: "inset(0 0% 0 0)",  ease: "none", duration: 0.65 }, 0.05);

const statAnims = [
  { x: -300, y:  80,  r: -8  },
  { x:  300, y: -120, r:  10 },
  { x: -250, y: -100, r: -12 },
  { x:  280, y:  120, r:   8 },
];

statAnims.forEach(({ x, y, r }, i) => {
  tl.fromTo(`.stat:nth-child(${i + 1})`,
    { opacity: 0, x, y, rotation: r },
    { opacity: 1, x: 0, y: 0, rotation: 0, ease: "none", duration: 0.15 },
    0.5 + i * 0.15
  );
});