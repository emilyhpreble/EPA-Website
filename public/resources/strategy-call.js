/* "Book a Strategy Call" for the standalone guide and tool files.
 *
 * Every full guide, tool, and the in-app library page loads this one file,
 * so the link and the copy live in one place. It adds two things:
 *   1. a small pill in the top bar, next to Contents (wide screens only);
 *   2. a closing card at the end of the page (every screen size).
 * The guides repaint their own DOM, so a MutationObserver puts both back
 * whenever a repaint removes them.
 *
 * The link must match site.strategyCall in lib/site.ts, and the copy must
 * match components/StrategyCallCta.tsx. Change them together.
 */
(function () {
  "use strict";

  var BASE = "https://calendly.com/emilyprebleauctions/quick-connect";
  var TOOLS = ["event-budget-calculator", "event-data-analyzer", "event-goal-builder"];

  var COPY = {
    guide: {
      headline: "Your playbook is ready. Let’s walk through it.",
      body: "A guide can show you the way. A partner helps you get there. In fifteen minutes, we’ll talk through your event, your goal, and the moments where your room is ready to give more."
    },
    tool: {
      headline: "You have the numbers. Let’s build the night.",
      body: "This tool gives you the math. A strategy call turns it into a plan. In fifteen minutes, we’ll talk through your goal and the moments that move a room from good to unforgettable."
    },
    library: {
      headline: "Not sure where to start? Let\u2019s chat.",
      body: "Every event has its own story and its own room. Book fifteen minutes and we’ll find the guide, the strategy, and the next step that fits yours."
    }
  };

  var slug = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  var kind = slug === "epa-resource-guides" ? "library" : TOOLS.indexOf(slug) > -1 ? "tool" : "guide";
  var campaign = kind === "library" ? "library" : slug;

  function url(content) {
    return BASE + "?utm_source=resource-library&utm_medium=website" +
      "&utm_campaign=" + encodeURIComponent(campaign) +
      "&utm_content=" + encodeURIComponent(content);
  }

  var css =
    ".epa-sc-pill{margin-left:12px;flex:none;display:inline-block;padding:5px 13px;border-radius:999px;" +
      "background:#D74025;color:#FFFFFF;font:600 14px/1.3 'Albert Sans',Helvetica,Arial,sans-serif;text-transform:uppercase;letter-spacing:.05em;" +
      "text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}" +
    ".epa-sc-pill:hover,.epa-sc-pill:focus-visible{background:#EAE5D6;color:#321426}" +
    "@media (max-width:760px){.epa-sc-pill{display:none}}" +
    ".epa-sc-card{box-sizing:border-box;max-width:816px;margin:56px auto 24px;padding:56px 48px;background:#321426;" +
      "color:#EAE5D6;text-align:center;border-top:3px solid #DD5037;font-family:'Albert Sans',Helvetica,Arial,sans-serif}" +
    ".epa-sc-card h2{margin:0;font-family:'Louize Display',Georgia,serif;font-style:italic;font-weight:400;" +
      "font-size:clamp(28px,4vw,40px);line-height:1.2;letter-spacing:-.02em;color:#EAE5D6;text-wrap:balance}" +
    ".epa-sc-card p{margin:20px auto 0;max-width:560px;font-size:17px;line-height:1.6;color:rgba(234,229,214,.85);text-wrap:pretty}" +
    ".epa-sc-card .epa-sc-btn{display:inline-block;margin-top:32px;padding:16px 40px;border-radius:999px;background:#D74025;" +
      "color:#FFFFFF;font-weight:600;font-size:14px;line-height:1.3;text-transform:uppercase;letter-spacing:.05em;text-decoration:none;transition:filter .2s}" +
    ".epa-sc-card .epa-sc-btn:hover,.epa-sc-card .epa-sc-btn:focus-visible{filter:brightness(.88)}" +
    ".epa-sc-card .epa-sc-note{margin-top:14px;font-size:13px;color:rgba(234,229,214,.65)}" +
    ".epa-sc-card .epa-sc-btn{text-align:center}@media (max-width:640px){.epa-sc-card .epa-sc-btn{padding:16px 28px}.epa-sc-card{margin:40px 16px 16px;padding:40px 24px}.epa-sc-card p{font-size:16px}}" +
    "@media print{.epa-sc-pill,.epa-sc-card{display:none!important}}";

  function addStyle() {
    if (document.getElementById("epa-sc-style")) return;
    var s = document.createElement("style");
    s.id = "epa-sc-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function pill() {
    var bar = document.querySelector(".app-bar");
    if (!bar || bar.querySelector(".epa-sc-pill")) return;
    var a = document.createElement("a");
    a.className = "epa-sc-pill";
    a.href = url("top-bar");
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Book a strategy call";
    var toc = bar.querySelector(".app-toc");
    if (toc && toc.nextSibling) bar.insertBefore(a, toc.nextSibling);
    else bar.appendChild(a);
  }

  function card() {
    if (document.querySelector(".epa-sc-card")) return;
    var copy = COPY[kind];
    var box = document.createElement("section");
    box.className = "epa-sc-card";
    box.setAttribute("aria-label", "Book a strategy call with Emily");
    box.innerHTML =
      "<h2></h2><p></p>" +
      '<a class="epa-sc-btn" target="_blank" rel="noopener">Book a strategy call</a>' +
      '<div class="epa-sc-note">A free, 15-minute call with Emily.</div>';
    box.querySelector("h2").textContent = copy.headline;
    box.querySelector("p").textContent = copy.body;
    box.querySelector(".epa-sc-btn").href = url("end-of-" + kind);

    /* Guides: just above "Return to the EPA Resource Library".
       Tools and the library: after the last page section. */
    var ret = document.querySelector(".lib-return-wrap");
    if (ret && ret.parentNode) { ret.parentNode.insertBefore(box, ret); return; }
    var pages = document.querySelectorAll("body > .page");
    var last = pages[pages.length - 1];
    if (last && last.parentNode) { last.parentNode.insertBefore(box, last.nextSibling); return; }
    var app = document.getElementById("app");
    if (app && app.children.length) { app.appendChild(box); return; }
    document.body.appendChild(box);
  }

  var busy = false;
  function ensure() {
    if (busy) return;
    busy = true;
    try { addStyle(); pill(); card(); } finally { busy = false; }
  }

  function start() {
    ensure();
    var queued = false;
    new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; ensure(); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
