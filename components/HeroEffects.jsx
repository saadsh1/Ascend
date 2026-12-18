"use client";

import { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { slides } from "../lib/slides";

const DURATION = 6.2;

export default function HeroEffects() {
  useEffect(() => {
    const backgrounds = [...document.querySelectorAll("#bgs .bg")];
    const panes = [...document.querySelectorAll("#stage .pane")];
    const nextCard = document.getElementById("nextCard");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const counter = document.getElementById("cNum");
    const bar = document.getElementById("cBar");
    const preview = document.getElementById("nextImg");
    const title = document.getElementById("nextTitle");
    const copy = document.getElementById("nextCopy");
    let index = -1, timer;
    const delayed = new Set();
    const ctx = gsap.context(() => {});
    const show = ctx.add("show", (i) => {
      if (i === index) return;
      const previous = index;
      index = i;
      const active = backgrounds[i];
      const prev = backgrounds[previous];
      backgrounds.forEach((el, j) => {
        gsap.killTweensOf(el);
        if (j !== i && j !== previous) {
          gsap.set(el, { opacity: 0, zIndex: 0 });
          el.classList.remove("is-on");
        }
      });
      if (prev) gsap.set(prev, { opacity: 1, zIndex: 1 });
      gsap.set(active, { zIndex: 2 });
      active.classList.add("is-on");
      gsap.fromTo(active, { opacity: previous < 0 ? 1 : 0 },
        { opacity: 1, duration: previous < 0 || reduced.matches ? 0 : 1.1, ease: "power2.out", overwrite: true });
      if (prev) {
        const call = gsap.delayedCall(reduced.matches ? 0 : 1.1, () => {
          if (index !== previous) {
            gsap.set(prev, { opacity: 0, zIndex: 0 });
            prev.classList.remove("is-on");
          }
          delayed.delete(call);
        });
        delayed.add(call);
      }
      panes.forEach((pane, j) => {
        pane.classList.toggle("is-on", j === i);
        pane.setAttribute("aria-hidden", String(j !== i));
      });
      const bits = panes[i].querySelectorAll(".mask > *");
      const swoosh = panes[i].querySelector(".swoosh");
      const path = swoosh.querySelector("path");
      gsap.killTweensOf([bits, path, swoosh]);
      if (!reduced.matches) {
        gsap.fromTo(bits, { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: .075, ease: "power3.out" });
        gsap.fromTo(path, { opacity: 0 }, { opacity: 1, duration: .6, delay: .35 });
        gsap.fromTo(swoosh, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: .9, delay: .3, ease: "power3.out" });
      } else {
        gsap.set(bits, { yPercent: 0 });
        gsap.set(path, { opacity: 1 });
        gsap.set(swoosh, { scaleX: 1 });
      }
      counter.textContent = String(i + 1).padStart(2, "0");
      gsap.killTweensOf(bar);
      gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: reduced.matches ? 0 : DURATION, ease: "none" });
      preview.style.backgroundImage = `url(${slides[(i + 1) % slides.length].img})`;
      title.textContent = slides[i].card.t;
      copy.textContent = slides[i].card.c;
    });
    const next = () => show((index + 1) % slides.length);
    const play = () => {
      clearInterval(timer);
      if (!reduced.matches && !document.hidden) timer = setInterval(next, DURATION * 1000);
    };
    const onNext = (event) => { event.preventDefault(); next(); play(); };
    nextCard.addEventListener("click", onNext);
    document.addEventListener("visibilitychange", play);
    reduced.addEventListener("change", play);
    show(0);
    play();
    return () => {
      clearInterval(timer);
      delayed.forEach((call) => call.kill());
      ctx.revert();
      nextCard.removeEventListener("click", onNext);
      document.removeEventListener("visibilitychange", play);
      reduced.removeEventListener("change", play);
    };
  }, []);
  return null;
}
