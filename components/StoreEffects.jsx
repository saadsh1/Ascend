"use client";

import { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function StoreEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const controller = new AbortController();
    const { signal } = controller;
    const listen = (el, type, fn, options = {}) => el?.addEventListener(type, fn, { ...options, signal });
    const back = document.querySelector(".back-top");
    const hero = document.querySelector(".hero");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => back.classList.toggle("is-visible", hero.getBoundingClientRect().bottom <= 0);
    listen(window, "scroll", sync, { passive: true });
    listen(window, "resize", sync, { passive: true });
    listen(back, "click", () => scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" }));
    sync();

    const filterToggle = document.querySelector(".ref-filter-toggle");
    const filterPanel = document.querySelector(".ref-filters");
    listen(filterToggle, "click", () => {
      filterPanel.hidden = !filterPanel.hidden;
      filterToggle.setAttribute("aria-expanded", String(!filterPanel.hidden));
    });
    const buttons = [...document.querySelectorAll("[data-filter]")];
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.classList.contains("active")));
      listen(button, "click", () => {
        const filter = button.dataset.filter;
        buttons.forEach((item) => {
          item.classList.toggle("active", item.dataset.filter === filter);
          item.setAttribute("aria-pressed", String(item.dataset.filter === filter));
        });
        document.querySelectorAll(".product").forEach((product) => {
          product.hidden = filter !== "All" && product.dataset.category !== filter;
        });
        ScrollTrigger.refresh();
      });
    });

    const details = [...document.querySelectorAll(".shoe-points details")];
    const closeDetails = () => details.forEach((item) => {
      item.open = false;
      item.querySelector("summary").setAttribute("aria-expanded", "false");
    });
    details.forEach((item) => {
      listen(item.querySelector("summary"), "click", (event) => {
        event.preventDefault();
        const open = !item.open;
        closeDetails();
        item.open = open;
        item.querySelector("summary").setAttribute("aria-expanded", String(open));
      });
    });
    listen(document, "click", (event) => {
      if (!event.target.closest(".shoe-points details")) closeDetails();
    });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const mountain = document.querySelector(".manifesto");
      const word = mountain.querySelector(".mountain-word");
      const track = document.querySelector(".mountain-track");
      const tl = gsap.timeline({ scrollTrigger: { trigger: track, start: "top top", end: "bottom top", scrub: .35 } });
      tl.fromTo(word, { "--rise": "65px" }, { "--rise": "-55px", duration: .65, ease: "power1.out" })
        .to(word, { "--rise": () => -(mountain.clientHeight + word.clientHeight) + "px", duration: 1, ease: "power2.in" });
      gsap.fromTo(".shoe-stage img", { xPercent: 8 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".signature", start: "top bottom", end: "center center", scrub: .5 } });
      gsap.fromTo(".outline-word", { xPercent: -5 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".signature", start: "top bottom", end: "center center", scrub: .5 } });
      gsap.fromTo(".closing>img", { scale: .97 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".closing", start: "top bottom", end: "center center", scrub: .5 } });
    });
    const refresh = () => { if (!signal.aborted) ScrollTrigger.refresh(); };
    listen(window, "load", refresh);
    document.fonts?.ready.then(refresh);
    return () => { controller.abort(); mm.revert(); };
  }, []);
  return null;
}
