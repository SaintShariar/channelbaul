/* Channel Baul About tab: layout mirrors a standing advocacy About page,
   with an interactive USA map that opens each state's members of Congress. */
(function () {
  var MAP_URL = "media/us-states.svg?v=1";
  var selected = "";
  var mapSvg = null;
  var mapLoad = null;

  var MILESTONES = [
    ["01 / 06", "November 10, 2025", "The Senate writes a ban.", "By a vote of 76 to 24, the Senate rejected an effort to protect the legal hemp definition. Section 781 of P.L. 119-37 was born: a 0.4 milligram total-THC cap per container that most legal hemp products cannot meet."],
    ["02 / 06", "Spring 2026", "The industry organizes.", "Businesses, farmers, and consumers asked Congress for rules instead of a ban: age restrictions, mandatory testing, child-resistant packaging, responsible marketing. Regulate it, don’t eliminate it."],
    ["03 / 06", "Summer 2026", "A bipartisan fix reaches Congress.", "A lawful hemp protection bill arrived in the House with real regulatory standards, and lawmakers in both parties began saying the quiet part out loud: this market needs rules, not prohibition."],
    ["04 / 06", "August 8, 2026", "The Senate moves, 90 to 6.", "The Senate passed H.R. 6500, 90 to 6, with the hemp delay intact. Hours earlier it crushed an attempt to strip that delay out, 61 to 32. Pressure works."],
    ["05 / 06", "September 1 to 2, 2026", "The House votes 370 to 48. The President signs.", "The House passed H.R. 6500 by 370 to 48. The President signed it the next day. Most of Section 781’s restrictions moved from November 12 to December 11, 2026."],
    ["06 / 06", "December 11, 2026", "The deadline.", "Most of Section 781 takes effect this day unless Congress acts. What happens between now and then depends on people willing to use their voice."],
  ];
  var slide = 0;

  var STATES = {
    AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
    DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
    IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
    MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
    NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
    NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
    RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
    VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function t(key, fallback) {
    var out = typeof tr === "function" ? tr(key) : key;
    return out && out !== key ? out : fallback;
  }

  function go(hash) {
    return '<a class="btn" href="#' + esc(hash) + '">';
  }

  function loadMap() {
    if (mapSvg) return Promise.resolve(mapSvg);
    if (!mapLoad) {
      mapLoad = fetch(MAP_URL)
        .then(function (res) {
          if (!res.ok) throw new Error("map " + res.status);
          return res.text();
        })
        .then(function (text) {
          mapSvg = text.replace(/^<\?xml[^>]*>\s*/i, "");
          return mapSvg;
        })
        .catch(function (err) {
          mapLoad = null;
          throw err;
        });
    }
    return mapLoad;
  }

  function stateOptions() {
    return Object.keys(STATES)
      .sort(function (a, b) { return STATES[a].localeCompare(STATES[b]); })
      .map(function (code) {
        return '<option value="' + code + '"' + (selected === code ? " selected" : "") + ">" + esc(STATES[code]) + "</option>";
      })
      .join("");
  }

  function memberList(data, code) {
    if (!data || !code) return '<p class="about-map-empty">Tap a state on the map, or pick one from the list.</p>';
    var sens = (data.senate || []).filter(function (s) { return s.s === code; });
    var reps = (data.house || []).filter(function (h) { return h.s === code; });
    var lib = window.CBHemp && window.CBHemp.lib;
    var cards = "";
    if (lib && lib.memberCard) {
      cards = reps.map(function (m) { return lib.memberCard(m, "house"); }).join("") +
        sens.map(function (m) { return lib.memberCard(m, "senate"); }).join("");
    } else {
      cards = sens.concat(reps).map(function (m) {
        return "<article class=\"hemp-member\"><h4>" + esc(m.n || "Seat vacant") + "</h4>" +
          (m.t ? '<a class="btn hemp-dial" href="tel:+1' + esc(String(m.t).replace(/\D/g, "")) + '">Call ' + esc(m.t) + "</a>" : "") +
          "</article>";
      }).join("");
    }
    var note = "";
    if (!sens.length) note = "<p class=\"hemp-call-note\">" + esc(STATES[code]) + " has no U.S. Senators. Call the Delegate below, then ask friends in the states to call theirs.</p>";
    if (reps.length > 8) note += "<p class=\"hemp-call-note\">This state has " + reps.length + " House seats. Call the one that covers your address, or open the call tool with your ZIP.</p>";
    return '<div class="about-map-head"><h3>' + esc(STATES[code] || code) + "</h3>" +
      '<p class="about-map-count">' + (sens.length + reps.length) + " members of Congress</p></div>" +
      note +
      '<div class="hemp-members">' + cards + "</div>" +
      '<div class="row">' + go("hemp/call") + "Open the call tool with a script</a></div>";
  }

  function milestoneHtml() {
    var row = MILESTONES[slide] || MILESTONES[0];
    return '<div class="about-mile" data-about-mile>' +
      '<span class="about-mile-n">' + esc(row[0]) + "</span>" +
      "<time>" + esc(row[1]) + "</time>" +
      "<h3>" + esc(row[2]) + "</h3>" +
      "<p>" + esc(row[3]) + "</p></div>";
  }

  function view() {
    return '<main class="about base" aria-labelledby="about-title">' +
      '<section class="about-hero">' +
        '<div class="about-hero-copy">' +
          '<p class="about-kicker">' + esc(t("aboutKicker", "How Channel Baul works")) + "</p>" +
          '<h1 id="about-title">' + esc(t("aboutTitle", "Built for the people. Fighting for hemp.")) + "</h1>" +
          "<p>Channel Baul covers hemp, cannabis, and psychedelic legalization news, Baul music, and the culture around them. When Congress moved to wipe out most legal hemp products, we built a Keep Hemp Legal desk so anyone can call their members of Congress from this site.</p>" +
          '<div class="hemp-cta">' + go("hemp/call") + "Call Congress now</a><a class=\"btn ghost\" href=\"#hemp/petition\">Sign the petition</a></div>" +
        "</div>" +
        '<div class="about-hero-card">' +
          '<img src="logo.jpg" alt="Channel Baul" width="220" height="220" />' +
          '<p class="about-pillars"><b>Four pillars we ask for</b><span>Age · Testing · Marketing · Packaging</span></p>' +
        "</div>" +
      "</section>" +

      '<section class="about-band about-band-yellow" aria-labelledby="about-who">' +
        '<p class="about-kicker dark">' + esc(t("aboutBand", "About Channel Baul")) + "</p>" +
        '<h2 id="about-who">' + esc(t("aboutVoice", "A standing voice for hemp legality.")) + "</h2>" +
        "<p>Channel Baul is an independent media and shop project run by Shariar Payer. We are not a trade association and we do not take membership dues. We amplify the fight to keep hemp legal, and we put the tools in your hands.</p>" +
        '<div class="about-tri">' +
          '<article><h3>What we are</h3><p>A black-and-yellow Channel Baul site for clips, shorts, the Wall, legalization news, and a shop of apparel, shawls, ektaras, and goods.</p></article>' +
          '<article><h3>What we do</h3><p>Publish hemp and cannabis news, keep a live countdown on the federal hemp deadline, and give every visitor a ZIP-based call tool, petition, letter, and share kit.</p></article>' +
          '<article><h3>Where we stand</h3><p>Regulation over elimination: 21+ sales, mandatory testing, honest labels, child-safe packaging, and an American-grown supply chain.</p></article>' +
        "</div>" +
      "</section>" +

      '<section class="about-block" aria-labelledby="about-explain">' +
        '<p class="about-kicker">' + esc(t("aboutExplain", "How to explain Channel Baul")) + "</p>" +
        '<h2 id="about-explain">The thirty-second version, for anyone who asks.</h2>' +
        "<p>Channel Baul is a Baul-rooted media channel covering hemp, cannabis, and psychedelic news, with a Keep Hemp Legal desk that helps people call Congress before bad bans land. Baul is a Bengali minstrel tradition; the ektara is the one-string instrument you’ll see on our logo and in the shop.</p>" +
        '<div class="about-tri">' +
          '<article><h3>Industry news</h3><p>We surface the bills, deadlines, and farm letters that decide whether legal hemp products stay on shelves.</p></article>' +
          '<article><h3>Early alerts</h3><p>The breaking ticker and hemp page track the December 11, 2026 federal deadline in real time.</p></article>' +
          '<article><h3>Action tools</h3><p>Call, petition, letter-to-the-editor, story recorder, and share graphics — all on this site.</p></article>' +
        "</div>" +
      "</section>" +

      '<section class="about-map-band" aria-labelledby="about-map-title">' +
        '<div class="about-map-card">' +
          '<p class="about-kicker dark">Tap a state</p>' +
          '<h2 id="about-map-title">Call Congress from the map.</h2>' +
          '<div class="about-map-legend"><span class="is-on">selected</span><span>tap any state</span></div>' +
          '<label class="about-map-select"><span class="sr-only">Pick a state</span><select data-about-state><option value="">Pick a state</option>' + stateOptions() + "</select></label>" +
          '<div class="about-map-frame" data-about-map aria-label="United States map">Loading map…</div>' +
          '<div class="about-map-panel" data-about-panel aria-live="polite"></div>' +
        "</div>" +
      "</section>" +

      '<section class="about-block" aria-labelledby="about-ban">' +
        '<p class="about-kicker">How we got here and how we fix it</p>' +
        '<h2 id="about-ban">The Hemp Ban.</h2>' +
        milestoneHtml() +
        '<div class="row about-mile-nav">' +
          '<button type="button" class="btn ghost" data-about-prev aria-label="Previous milestone">←</button>' +
          '<button type="button" class="btn ghost" data-about-next aria-label="Next milestone">→</button>' +
          go("hemp") + "Read the full hemp page</a>" +
        "</div>" +
      "</section>" +

      '<section class="about-cta-band">' +
        "<h2>Keep hemp legal.</h2>" +
        "<p>Every call puts a constituent voice in front of the offices writing the year-end funding bill.</p>" +
        '<div class="hemp-cta">' + go("hemp/call") + "Call your members</a><a class=\"btn ghost\" href=\"#hemp\">Keep Hemp Legal desk</a></div>" +
      "</section>" +

      '<section class="about-block about-links">' +
        "<h2>Find Channel Baul</h2>" +
        '<div class="row">' +
          '<a class="btn ghost" href="https://www.youtube.com/@ChannelBaul420" target="_blank" rel="noopener">YouTube</a>' +
          '<a class="btn ghost" href="https://www.instagram.com/baul_international/" target="_blank" rel="noopener">Instagram</a>' +
          '<a class="btn ghost" href="https://channelbaul.substack.com/" target="_blank" rel="noopener">Substack</a>' +
        "</div>" +
        '<p class="hemp-fine">Run by Shariar Payer. Map outlines are public-domain U.S. state shapes. Phone numbers from the U.S. Senate and the Clerk of the House.</p>' +
      "</section>" +
    "</main>";
  }

  function paintPanel(main) {
    var panel = main.querySelector("[data-about-panel]");
    if (!panel) return;
    if (!selected) {
      panel.innerHTML = '<p class="about-map-empty">Tap a state on the map, or pick one from the list.</p>';
      return;
    }
    panel.innerHTML = '<p class="about-map-empty">Looking up ' + esc(STATES[selected] || selected) + "…</p>";
    var lib = window.CBHemp && window.CBHemp.lib;
    if (!lib || !lib.loadCongress) {
      panel.innerHTML = '<p class="about-map-empty">Open the <a href="#hemp/call">call tool</a> to reach Congress.</p>';
      return;
    }
    lib.loadCongress().then(function (data) {
      if (!panel.isConnected) return;
      panel.innerHTML = memberList(data, selected);
    }).catch(function () {
      if (panel.isConnected) panel.innerHTML = '<p class="about-map-empty">Couldn’t load the directory. Use the <a href="#hemp/call">call tool</a>.</p>';
    });
  }

  function setSelected(main, code) {
    selected = code || "";
    var sel = main.querySelector("[data-about-state]");
    if (sel) sel.value = selected;
    main.querySelectorAll("[data-state]").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-state") === selected);
    });
    paintPanel(main);
  }

  function paintMile(main) {
    var host = main.querySelector("[data-about-mile]");
    if (!host) return;
    var row = MILESTONES[slide] || MILESTONES[0];
    host.innerHTML = '<span class="about-mile-n">' + esc(row[0]) + "</span><time>" + esc(row[1]) + "</time><h3>" + esc(row[2]) + "</h3><p>" + esc(row[3]) + "</p>";
  }

  function wire(root) {
    var main = root && root.querySelector(".about");
    if (!main) return;
    var frame = main.querySelector("[data-about-map]");
    if (frame) {
      loadMap().then(function (svg) {
        if (!frame.isConnected) return;
        frame.innerHTML = svg;
        frame.querySelectorAll("[data-state]").forEach(function (el) {
          el.setAttribute("tabindex", "0");
          el.setAttribute("role", "button");
          el.setAttribute("aria-label", STATES[el.getAttribute("data-state")] || el.getAttribute("data-state"));
        });
        if (selected) setSelected(main, selected);
        else paintPanel(main);
      }).catch(function () {
        if (frame.isConnected) frame.innerHTML = '<p class="about-map-empty">Map failed to load. Pick a state from the list.</p>';
      });
    } else {
      paintPanel(main);
    }

    main.addEventListener("click", function (e) {
      var stateEl = e.target.closest("[data-state]");
      if (stateEl && frame && frame.contains(stateEl)) {
        setSelected(main, stateEl.getAttribute("data-state"));
        return;
      }
      if (e.target.closest("[data-about-prev]")) {
        slide = (slide + MILESTONES.length - 1) % MILESTONES.length;
        paintMile(main);
        return;
      }
      if (e.target.closest("[data-about-next]")) {
        slide = (slide + 1) % MILESTONES.length;
        paintMile(main);
      }
    });
    main.addEventListener("keydown", function (e) {
      var stateEl = e.target.closest("[data-state]");
      if (!stateEl || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      setSelected(main, stateEl.getAttribute("data-state"));
    });
    var sel = main.querySelector("[data-about-state]");
    if (sel) {
      sel.addEventListener("change", function () {
        setSelected(main, sel.value);
      });
    }
  }

  window.CBAbout = { view: view, wire: wire };
})();
