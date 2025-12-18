var tl = gsap.timeline({});

tl.from(".hero__title", { duration: 0.3, y: 60, opacity: 0, ease: "sine" });
tl.from(".hero__btn", { duration: 0.3, y: 60, opacity: 0, ease: "sine" }, "<");
tl.from(".hero__descr", { duration: 1, opacity: 0, ease: "sine" });
tl.fromTo(".photo__one", { opacity: 0, scale: 0.9 }, { duration: 0.3, opacity: 1, scale: 1, ease: "sine" })
tl.from(".photo__two", { duration: 0.3, opacity: 0, ease: "sine" });
tl.from(".photo__three", { duration: 0.3, opacity: 0, ease: "sine" });
tl.from(".photos__author", { duration: 0.3, opacity: 0, ease: "sine" }, "<");

var burger = document.querySelector(".burger");
var close = document.querySelector(".close");
var tl = gsap.timeline({ paused: true });

tl.fromTo(".menu", { display: "none", opacity: 0 }, { display: "block", duration: 0.3, opacity: 1, ease: "sine" })
  .from(".menu__top", { duration: 0.1, y: -30, opacity: 0, ease: "sine" })
  .from(".menu__nav", { duration: 0.7, y: 30, opacity: 0, stagger: 0.2, ease: "sine" })
  .from(".social", { duration: 0.5, y: 30, opacity: 0, ease: "sine" })
  .from(".sub-menu", { duration: 0.5, y: 30, opacity: 0, ease: "sine" }, "<");

burger.onclick = function () {
  tl.play();
}

close.onclick = function () {
  tl.reverse();
}