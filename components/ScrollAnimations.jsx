"use client";

import { useEffect } from "react";
import "./ScrollAnimations.css";

const REVEAL_GROUPS = [
  { selector: "section.packages > .container > .row:first-child" },
  { selector: "section.packages .desktopPackages .col-md-4", variant: "sr-zoom", stagger: 80 },
  { selector: ".portfoliowrp .txtwrp" },
  { selector: ".portfoliowrp .desktopPackagess .port-box ul li", variant: "sr-zoom", stagger: 60 },
  { selector: ".cp-two-col .cp-total" },
  { selector: ".cp-two-col .cp-holder", variant: "sr-zoom", stagger: 80 },
  { selector: ".our-progress .info-prog", variant: "sr-left" },
  { selector: ".our-progress .info-prog2", variant: "sr-right" },
  { selector: ".our-choice .img-choice", variant: "sr-left" },
  { selector: ".our-choice .info-textchoice", variant: "sr-right" },
  { selector: ".our-cta .row", variant: "sr-zoom" },
  { selector: ".our-testimonial h2.heading, .our-testimonial .head" },
  { selector: ".our-testimonial .info-test", variant: "sr-zoom", stagger: 90 },
  { selector: "footer .col-lg-6", variant: "sr-left" },
  { selector: "footer .col-lg-4", variant: "sr-right" },
];

export default function ScrollAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const progressBar = document.createElement("div");
    progressBar.className = "sr-progress";
    document.body.appendChild(progressBar);

    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    const targets = [];
    const seen = new Set();

    for (const group of REVEAL_GROUPS) {
      const nodes = document.querySelectorAll(group.selector);
      nodes.forEach((el, idx) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add("sr-item");
        if (group.variant) el.classList.add(group.variant);
        if (group.stagger) {
          const delay = Math.min((idx % 6) * group.stagger, 420);
          el.style.setProperty("--sr-delay", `${delay}ms`);
        }
        targets.push(el);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("sr-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      progressBar.remove();
      targets.forEach((el) => {
        el.classList.remove("sr-item", "sr-left", "sr-right", "sr-zoom", "sr-visible");
        el.style.removeProperty("--sr-delay");
      });
    };
  }, []);

  return null;
}
