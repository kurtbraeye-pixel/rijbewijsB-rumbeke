(function () {
  const ONDERDELEN = [
    { sleutel: "woorden",  naam: "Moeilijke woorden", icoon: "site/icoon-woorden.png" },
    { sleutel: "huiswerk", naam: "Huiswerk",          icoon: "site/icoon-huiswerk.png" },
    { sleutel: "oefenen",  naam: "Extra oefenen",     icoon: "site/icoon-oefenen.png" },
  ];

  const doel = document.getElementById("lessen");

  // "Klaar"-vinkjes: bewaard op het toestel van de cursist zelf
  const OPSLAG = "rijbewijsB-klaar";
  let klaar = {};
  try { klaar = JSON.parse(localStorage.getItem(OPSLAG)) || {}; } catch (e) { klaar = {}; }
  function bewaar() {
    try { localStorage.setItem(OPSLAG, JSON.stringify(klaar)); } catch (e) { /* niet erg */ }
  }
  const VINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function maak(tag, klasse, tekst) {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (tekst) el.textContent = tekst;
    return el;
  }

  LESSEN.forEach(function (les) {
    const det = maak("details", "les");
    det.name = "les"; // maar één les tegelijk open
    det.id = "les-" + les.nr;
    const sum = maak("summary");
    sum.innerHTML = '<span class="nr">' + les.nr + '</span><span>Les ' + les.nr + '</span><span class="teller"></span>';
    det.appendChild(sum);
    const teller = sum.querySelector(".teller");
    const lesLinks = [];
    function telOp() {
      const n = lesLinks.filter(function (l) { return klaar[l]; }).length;
      teller.textContent = lesLinks.length ? n + "/" + lesLinks.length + " klaar" : "";
      teller.classList.toggle("alles", lesLinks.length > 0 && n === lesLinks.length);
    }

    const inhoud = maak("div", "inhoud");
    ONDERDELEN.forEach(function (o) {
      const items = les[o.sleutel] || [];
      const blok = maak("section", "blok");
      const kop = maak("h2");
      const img = maak("img");
      img.src = o.icoon; img.alt = ""; img.width = 40; img.height = 40;
      kop.appendChild(img);
      kop.appendChild(document.createTextNode(o.naam));
      blok.appendChild(kop);

      if (!items.length) {
        blok.appendChild(maak("p", "leeg", "Nog geen materiaal"));
      } else {
        const ul = maak("ul");
        items.forEach(function (it) {
          const li = maak("li");
          const a = maak("a", null, it.titel);
          a.href = it.link;
          a.addEventListener("click", function (e) {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            openKijker(it.titel, it.link);
          });
          const vink = maak("button", "vink");
          vink.type = "button";
          vink.innerHTML = VINK + "<span>Klaar</span>";
          vink.setAttribute("aria-label", it.titel + " klaar");
          function toon() {
            const aan = !!klaar[it.link];
            vink.setAttribute("aria-pressed", aan);
            li.classList.toggle("is-klaar", aan);
          }
          vink.addEventListener("click", function () {
            if (klaar[it.link]) delete klaar[it.link]; else klaar[it.link] = Date.now();
            bewaar(); toon(); telOp();
          });
          toon();
          lesLinks.push(it.link);
          li.appendChild(a); li.appendChild(vink); ul.appendChild(li);
        });
        blok.appendChild(ul);
      }
      inhoud.appendChild(blok);
    });
    det.appendChild(inhoud);
    telOp();
    doel.appendChild(det);
  });

  // Kijker: opent de oefeningen in de site zelf
  const kijker = maak("div", "kijker");
  kijker.hidden = true;
  kijker.setAttribute("role", "dialog");
  kijker.setAttribute("aria-modal", "true");
  kijker.innerHTML =
    '<div class="kijker-balk">' +
      '<button type="button" class="terug">&larr; Terug</button>' +
      '<span class="kijker-titel"></span>' +
      '<a class="apart" target="_blank" rel="noopener" title="Open in een nieuw venster" aria-label="Open in een nieuw venster">&#8599;</a>' +
    '</div>' +
    '<div class="kijker-vak"></div>';
  document.body.appendChild(kijker);
  const vak = kijker.querySelector(".kijker-vak");

  function youtubeId(url) {
    const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  function openKijker(titel, link) {
    const yt = youtubeId(link);
    // telkens een nieuw iframe, zodat de terugknop van de gsm goed blijft werken
    const frame = document.createElement("iframe");
    frame.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture; microphone";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.title = titel;
    frame.src = yt ? "https://www.youtube-nocookie.com/embed/" + yt + "?rel=0" : link;
    vak.replaceChildren(frame);
    kijker.classList.toggle("video", !!yt);
    kijker.querySelector(".kijker-titel").textContent = titel;
    kijker.querySelector(".apart").href = link;
    kijker.hidden = false;
    document.body.classList.add("kijkt");
    history.pushState({ kijker: true }, "");
    kijker.querySelector(".terug").focus();
  }

  function sluitKijker() {
    kijker.hidden = true;
    vak.replaceChildren();
    document.body.classList.remove("kijkt");
  }

  kijker.querySelector(".terug").addEventListener("click", function () {
    sluitKijker();
    if (history.state && history.state.kijker) history.back();
  });
  window.addEventListener("popstate", function () { if (!kijker.hidden) sluitKijker(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !kijker.hidden) kijker.querySelector(".terug").click();
  });

  // Open een les via de link, bv. index.html#les-3
  const open = document.getElementById(location.hash.slice(1));
  if (open && open.tagName === "DETAILS") open.open = true;
})();
