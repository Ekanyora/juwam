/* JUWAM floating WhatsApp prompt
   Add ONE line before </body> on every page:
   <script src="assets/js/whatsapp.js" defer></script>
*/
(function () {
  /* ====== EDIT THESE ====== */
  var CONFIG = {
    phone: "254112913378",            // your number: country code + number, no "+" or spaces
    label: "WhatsApp Us",
    bubble: "Hi 👋 Planning a trip? Chat with us and get a free quote!",
    message: "Hello JUWAM, I would like to enquire about a trip.",
    bubbleEvery: 8000,                // the prompt pops up every 5 seconds (ms)
    bubbleVisible: 5000,              // how long it stays on screen each time (ms)
    bottom: 90,                       // px from bottom (sits above your scroll-to-top button)
    right: 20                         // px from right
  };

  if (document.getElementById("juwamWa")) return;

  var css = [
    "#juwamWa{position:fixed;z-index:9999;right:calc(" + CONFIG.right + "px + env(safe-area-inset-right,0px));bottom:calc(" + CONFIG.bottom + "px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:inherit}",
    "#juwamWa .wa-btn{position:relative;display:inline-flex;align-items:center;gap:12px;padding:13px 24px 13px 18px;border-radius:999px;color:#fff;text-decoration:none;font-weight:600;font-size:1rem;line-height:1;",
    "background:linear-gradient(135deg,#1b6b2b,#25a244);border:2px solid rgba(255,255,255,.28);box-shadow:0 14px 30px -10px rgba(14,70,28,.75),0 4px 10px rgba(0,0,0,.18);",
    "transition:transform .3s cubic-bezier(.34,1.6,.5,1),box-shadow .3s;opacity:0;transform:translateY(24px) scale(.9);animation:waIn .7s .5s cubic-bezier(.2,.8,.2,1) forwards}",
    "#juwamWa .wa-btn:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 20px 36px -12px rgba(14,70,28,.85),0 6px 14px rgba(0,0,0,.2)}",
    "#juwamWa .wa-btn:active{transform:scale(.96)}",
    "#juwamWa .wa-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}",
    "#juwamWa .wa-btn i{font-size:1.9rem;animation:waWiggle 5s 3s infinite}",
    /* pulsing ring */
    "#juwamWa .wa-btn::before{content:'';position:absolute;inset:-2px;border-radius:inherit;border:2px solid rgba(37,162,68,.7);animation:waPulse 2.2s ease-out infinite;pointer-events:none}",
    /* shine sweep */
    "#juwamWa .wa-btn::after{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-130%);animation:waShine 4.5s 2s infinite;pointer-events:none}",
    /* online dot */
    "#juwamWa .wa-dot{position:absolute;top:-3px;right:6px;width:14px;height:14px;border-radius:50%;background:#7CFC8A;border:2px solid #fff;box-shadow:0 0 0 0 rgba(124,252,138,.8);animation:waDot 2s infinite}",
    /* prompt bubble */
    "#juwamWa .wa-bubble{position:relative;max-width:240px;padding:14px 38px 14px 16px;border-radius:18px 18px 4px 18px;background:#fff;color:#2b2233;font-size:.92rem;line-height:1.45;box-shadow:0 18px 36px -14px rgba(0,0,0,.35);",
    "opacity:0;transform:translateY(12px) scale(.9);transform-origin:bottom right;pointer-events:none;transition:opacity .4s,transform .5s cubic-bezier(.34,1.6,.5,1)}",
    "#juwamWa .wa-bubble.show{opacity:1;transform:none;pointer-events:auto}",
    "#juwamWa .wa-bubble a{display:inline-block;margin-top:6px;color:#1b6b2b;font-weight:700;text-decoration:none}",
    "#juwamWa .wa-bubble a:hover{text-decoration:underline}",
    "#juwamWa .wa-x{position:absolute;top:6px;right:8px;width:24px;height:24px;border:0;border-radius:50%;background:transparent;color:#8a7f94;font-size:1.1rem;line-height:1;cursor:pointer}",
    "#juwamWa .wa-x:hover{background:rgba(0,0,0,.07);color:#333}",
    "@keyframes waIn{to{opacity:1;transform:none}}",
    "@keyframes waPulse{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.25,1.6);opacity:0}}",
    "@keyframes waShine{0%,60%{transform:translateX(-130%)}100%{transform:translateX(130%)}}",
    "@keyframes waWiggle{0%,92%,100%{transform:none}94%{transform:rotate(-14deg)}96%{transform:rotate(12deg)}98%{transform:rotate(-8deg)}}",
    "@keyframes waDot{0%{box-shadow:0 0 0 0 rgba(124,252,138,.8)}70%,100%{box-shadow:0 0 0 10px rgba(124,252,138,0)}}",
    "@media (max-width:560px){#juwamWa .wa-btn{padding:13px;gap:0}#juwamWa .wa-label{display:none}#juwamWa .wa-btn i{font-size:2rem}#juwamWa .wa-bubble{max-width:210px}}",
    "@media (prefers-reduced-motion:reduce){#juwamWa *,#juwamWa *::before,#juwamWa *::after{animation:none!important}#juwamWa .wa-btn{opacity:1;transform:none}}",
    "@media print{#juwamWa{display:none}}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var url = "https://wa.me/" + CONFIG.phone + "?text=" + encodeURIComponent(CONFIG.message);

  var wrap = document.createElement("div");
  wrap.id = "juwamWa";
  wrap.innerHTML =
    '<div class="wa-bubble" role="status">' +
      '<button class="wa-x" type="button" aria-label="Dismiss">&times;</button>' +
      CONFIG.bubble + '<br><a href="' + url + '" target="_blank" rel="noopener">Start chat &rarr;</a>' +
    '</div>' +
    '<a class="wa-btn" href="' + url + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
      '<span class="wa-dot" aria-hidden="true"></span>' +
      '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>' +
      '<span class="wa-label">' + CONFIG.label + '</span>' +
    '</a>';
  document.body.appendChild(wrap);

  var bubble = wrap.querySelector(".wa-bubble");
  var stopped = false, hovering = false, showT, hideT;

  function popUp() {
    if (stopped) return;
    bubble.classList.add("show");
    hideT = setTimeout(hide, CONFIG.bubbleVisible);
  }
  function hide() {
    if (hovering) { hideT = setTimeout(hide, 800); return; }   // don't hide while someone is reading/hovering
    bubble.classList.remove("show");
    if (!stopped) showT = setTimeout(popUp, CONFIG.bubbleEvery);  // wait 5s, then pop again
  }

  // first pop after 5 seconds, then it repeats forever
  showT = setTimeout(popUp, CONFIG.bubbleEvery);

  bubble.addEventListener("mouseenter", function () { hovering = true; });
  bubble.addEventListener("mouseleave", function () { hovering = false; });

  // clicking the x stops the prompt for this tab (the WhatsApp button stays)
  wrap.querySelector(".wa-x").addEventListener("click", function () {
    stopped = true;
    clearTimeout(showT); clearTimeout(hideT);
    bubble.classList.remove("show");
  });
})();
