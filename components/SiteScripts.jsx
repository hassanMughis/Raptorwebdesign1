"use client";
import { useEffect } from "react";

function loadScript(src) {
  const script = document.createElement("script");
  script.src = src;
  script.async = false;
  document.body.appendChild(script);
}

let initialized = false;
function initialize() {
  if (initialized) return;
  initialized = true;
  // Keep plugin dependencies in order and let React hydrate before Owl changes the DOM.
  for (const file of [
    "libs",
    "mask",
    "functions",
    "form-script",
    "lazyload.min",
  ]) {
    loadScript("/assets/js/" + file + ".js");
  }
  window.id = "3e234f23-f5df-4946-9877-354af6f78d00299";
  window.src = "https://pblivechat.com/";
  window.ref = document.referrer;
  loadScript("/assets/js/widget.js");
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", "AW-11309018208/PqfvCLC25sgdEODYx5Aq", {
    phone_conversion_number: "(877) 514-4860",
  });
  gtag("config", "AW-11309018208/F_z6CLzF5sgdEODYx5Aq", {
    phone_conversion_number: "(323) 538-5971",
  });
  loadScript("https://www.googletagmanager.com/gtag/js?id=AW-11309018208");
}
export default function SiteScripts() {
  useEffect(() => {
    initialize();
    function openChat(event) {
      if (event.target.closest("[data-chat]")) {
        event.preventDefault();
        window.pD?.("widget", "open");
      }
    }
    document.addEventListener("click", openChat);
    return () => document.removeEventListener("click", openChat);
  }, []);
  return null;
}
