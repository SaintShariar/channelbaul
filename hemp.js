/* Keep Hemp Legal: the Channel Baul campaign page (#hemp). Sub-pages (#hemp/<page>) live in hemp-pages.js.
   Figures carry their primary source: CRS, Whitney Economics, Gallup, USDA, or the letter from 240 licensed hemp farms. */
(function () {
  var CRS = "https://www.congress.gov/crs-product/IF13136";
  var WHITNEY = "https://www.whitneyeconomics.com/";
  var GALLUP = "https://news.gallup.com/poll/263147/americans-say-cbd-products.aspx";
  var DEADLINE = Date.parse("2026-12-11T00:00:00-05:00");

  var STATS = [
    { id: "cap", n: 0.4, d: 1, s: " mg", label: "Total THC allowed per container, not per serving", src: "Section 781, P.L. 119-37 (CRS IF13136)", href: CRS },
    { id: "gone", n: 95, p: "~", s: "%", label: "Of hemp products estimated to be wiped out", src: "Industry estimate", href: "#hemp/faq" },
    { id: "econ", n: 28, p: "$", s: "B", label: "Legal hemp economy on the line", src: "Industry estimate", href: "#hemp/policy" },
    { id: "jobs", n: 328000, label: "American jobs on the line", src: "Industry estimate", href: "#hemp/policy" },
    { id: "lost", n: 225861, label: "American jobs lost under the new definition", src: "Whitney Economics, 2026", href: WHITNEY },
    { id: "output", n: 59.6, d: 1, p: "$", s: "B", label: "In lost economic output", src: "Whitney Economics, 2026", href: WHITNEY },
    { id: "close", n: 70, s: "%+", label: "Of hemp businesses close or leave the country", src: "Whitney Economics, 2026", href: WHITNEY },
    { id: "cbd", n: 7, p: "1 in ", label: "American adults use CBD products", src: "Gallup, 2019", href: GALLUP },
    { id: "farms", n: 240, label: "Licensed hemp farms signed the letter to Congress", src: "Farmers’ letter to Congress, Dec 3, 2026", href: "#hemp/letter" },
    { id: "states", n: 50, label: "States with a farm on that letter. All of them.", src: "Farmers’ letter to Congress, Dec 3, 2026", href: "#hemp/letter" },
    { id: "retail", n: 28.3, d: 1, p: "$", s: "B", label: "In retail sales projected to disappear", src: "Whitney Economics, cited in the farmers’ letter", href: "#hemp/letter" },
    { id: "acres", n: 500000, s: "+", label: "Licensed hemp acres in 2019, up from about 78,000 in 2018", src: "Farmers’ letter to Congress, Dec 3, 2026", href: "#hemp/letter" },
  ];

  var TIMELINE = [
    ["Nov 12, 2025", "The ban is signed", "Section 781 of P.L. 119-37 becomes law. It rewrites the federal meaning of hemp and caps finished products at 0.4 mg total THC per container, on a one-year fuse."],
    ["Apr 1, 2026", "Washington argues with itself", "A Medicare pilot lets eligible patients get up to $500 a year in hemp products for symptom relief, while another part of the government gets ready to outlaw them."],
    ["Jul 22, 2026", "A fix reaches Congress", "A bipartisan bill offers rules instead of a ban: 21+ sales, required testing, honest labels, child-safe packaging, and American-grown sourcing."],
    ["Aug 8, 2026", "Senate votes 90 to 6", "The Senate votes to push the deadline back. Pressure works."],
    ["Sep 1–2, 2026", "House votes 370 to 48", "The House passes H.R. 6500 with the Senate’s text, and the President signs it the next day. Most of Section 781 moves from November 12 to December 11, 2026. Twenty-nine more days."],
    ["Dec 3, 2026", "240 farms write to Congress", "Licensed hemp farms from all 50 states ask appropriators to replace the ban with regulation in the year-end funding bill."],
    ["Dec 11, 2026", "The deadline", "Unless Congress keeps hemp legal in the year-end funding bill, the new federal definition takes effect."],
  ];

  var ASKED = ["21-and-over age limit on every sale", "Required third-party lab testing", "Child-resistant packaging", "Honest, accurate labels", "Limits on marketing", "American-grown sourcing standards"];
  var GOT = ["A 0.4 mg total-THC cap for the whole container", "About 95% of products gone (industry estimate)", "Tested, labeled products treated as contraband", "No path for businesses that follow the rules", "A deadline instead of a rulebook"];

  var FAQ = [
    ["What happens on December 11, 2026?", "Most of Section 781 of P.L. 119-37 takes effect. Hemp gets a new federal definition, and every finished product is capped at 0.4 mg of total THC per container. Industry estimates say about 95% of hemp products on shelves today would not fit under that line."],
    ["Wasn’t the deadline November 12?", "It was. In August the Senate voted 90–6 to move it, the House followed 370–48 on September 1 (H.R. 6500), and the President signed it September 2. Most of the restrictions moved to December 11. The part banning cannabinoids the plant cannot make itself did take effect November 12, and the farmers say they are not asking to undo that."],
    ["Why is 0.4 mg per container such a big deal?", "It counts the whole jar, bottle, or bag, not one serving. For illustration: a typical full-spectrum CBD tincture holds about 100 mg total THC and one low-dose gummy about 5 mg. Both blow past the cap no matter how they are tested or labeled."],
    ["Total THC instead of delta-9. What changes for farmers?", "The 2018 Farm Bill looked at delta-9 THC. The new definition counts total THC, which farmers say hemp cannot reliably meet in the field. Flower that was legal hemp when it was planted can become a controlled substance sitting in the barn."],
    ["What does the hemp industry want instead?", "Regulate it, don’t eliminate it. That means 21+ sales, third-party testing, child-resistant packaging, honest labels, marketing limits, and American-grown sourcing standards."],
    ["Is there a fix on the table?", "Yes. A bipartisan bill reached Congress on July 22, 2026. On December 4 Senators Sheehy and Klobuchar released a rewrite that swaps the ban for dose caps, 21+ sales, and a ban on lab-made intoxicants. The White House has also asked Congress to fix the hemp definition in the December funding bill. None of it is law yet."],
    ["What can I actually do before Friday?", "Call your Representative and both Senators. Ask them to keep hemp legal in the year-end funding bill and to say so to the four leaders negotiating it: Speaker Johnson, Leader Jeffries, Leader Thune, and Leader Schumer. Then sign the petition and share this page."],
    ["Who runs this campaign page?", "Channel Baul. This is the Channel Baul Keep Hemp Legal campaign: a call tool, a petition, letter and email builders, share graphics, and plain-language hemp news. We are a channel, not a lobby or a trade group, and we don’t take donations for this. Facts come from the public sources named next to them. Nothing here is legal advice."],
    ["Does Channel Baul sell hemp?", "No. Hemp items in the Channel Baul shop are not available, and they stay unavailable on and after the federal deadline."],
  ];

  var NEWS = [
    ["Dec 8, 2026", "The new farm bill helps hemp growers. It doesn’t stop Friday’s cap.", "farm-bill-2026"],
    ["Dec 7, 2026", "Hemp ban week: what lands Friday, and the four ways it can end", "hemp-ban-week"],
    ["Dec 4, 2026", "The Senate hemp fix got rewritten. What the new draft would do", "guardrails-redraft"],
    ["Dec 3, 2026", "A court tossed the DEA’s HHC rule. December 11 still stands.", "hhc-ruling"],
    ["Dec 2, 2026", "Farmers in 13 states: we can’t plant 2027 without an answer", "farmers-2027"],
    ["Dec 1, 2026", "A hemp shop lost its card reader before the ban even started", "square-cutoff"],
    ["Nov 30, 2026", "The cap isn’t here yet. The layoffs and empty shelves are.", "damage-already"],
    ["Nov 27, 2026", "A hemp carve-out for veterans and seniors? Who it leaves out", "carve-out"],
    ["Nov 26, 2026", "Who actually enforces the hemp cap on December 11?", "who-enforces"],
  ];

  var SCRIPT = "Hi, my name is [your name] and I'm a constituent from [your city]. I'm calling to ask you to keep hemp legal in the year-end funding bill. Farmers need time to repay their loans. Veterans are asking for the right rules, not rushed rules. The President has asked Congress to fix this. Please keep today's law in place so the rules get finished right. Please ask the Congressman or Senator to raise this with their party's leader this week. Thank you.";

  var STATES = {
    AL: "Alabama", AK: "Alaska", AS: "American Samoa", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
    CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", GU: "Guam", HI: "Hawaii",
    ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine",
    MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
    NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
    NC: "North Carolina", ND: "North Dakota", MP: "Northern Mariana Islands", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
    PA: "Pennsylvania", PR: "Puerto Rico", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee",
    TX: "Texas", UT: "Utah", VT: "Vermont", VI: "U.S. Virgin Islands", VA: "Virginia", WA: "Washington",
    WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  };
  var CALL_KEY = "cb-hemp-call";
  var call = (function () {
    try {
      var saved = JSON.parse(localStorage.getItem(CALL_KEY) || "{}");
      return { zip: saved.zip || "", st: saved.st || "", name: saved.name || "", city: saved.city || "", called: saved.called || {} };
    } catch (e) {
      return { zip: "", st: "", name: "", city: "", called: {} };
    }
  })();
  var congress = null;
  var congressLoad = null;

  var done = Object.create(null);
  var observer = null;
  var clock = 0;

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function t(key, fallback) {
    var out = typeof tr === "function" ? tr(key) : key;
    return out && out !== key ? out : fallback;
  }

  function fmt(stat, value) {
    var d = stat.d || 0;
    var num = Number(value).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (stat.p || "") + num + (stat.s || "");
  }

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function passed(now) {
    return (now || Date.now()) >= DEADLINE;
  }

  function out(href, label, cls) {
    var ext = !/^#/.test(href);
    return '<a class="' + (cls || "btn") + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(label) + "</a>";
  }

  var SUBNAV = [["", "Overview"], ["call", "Call"], ["petition", "Petition"], ["letter", "Letter"], ["story", "Story"], ["hub", "Hub"], ["news", "News"], ["faq", "FAQ"], ["policy", "Policy"], ["about", "About"]];
  var UNDER_HUB = { write: 1, customers: 1, media: 1, "fly-in": 1 };

  function subnav(page) {
    var top = String(page || "").split("/")[0];
    if (UNDER_HUB[top]) top = "hub";
    return '<nav class="hemp-subnav" aria-label="Keep Hemp Legal pages"><ul>' + SUBNAV.map(function (row) {
      var on = row[0] === top;
      return '<li><a href="#hemp' + (row[0] ? "/" + row[0] : "") + '"' + (on ? ' aria-current="page"' : "") + ">" + esc(row[1]) + "</a></li>";
    }).join("") + "</ul></nav>";
  }

  function countdownHtml() {
    if (passed()) {
      return '<div class="hemp-clock is-past" data-hemp-clock role="status"><strong>' +
        esc(t("hempPast", "The new federal hemp definition took effect December 11, 2026.")) +
        "</strong><span>Congress can still fix it. Keep calling.</span></div>";
    }
    var cells = [["d", t("hempDays", "Days")], ["h", t("hempHours", "Hours")], ["m", t("hempMinutes", "Minutes")], ["s", t("hempSeconds", "Seconds")]];
    return '<div class="hemp-clock" data-hemp-clock role="timer" aria-label="' + esc(t("hempUntil", "Time until December 11, 2026")) + '">' +
      cells.map(function (c) {
        return '<div class="hemp-cell"><b data-hemp-unit="' + c[0] + '">–</b><span>' + esc(c[1]) + "</span></div>";
      }).join("") + "</div>";
  }

  function statHtml(stat) {
    var final = fmt(stat, stat.n);
    var shown = done[stat.id] || reduced() ? final : fmt(stat, 0);
    return '<li class="hemp-stat">' +
      '<span class="hemp-num" aria-hidden="true" data-hemp-count="' + esc(stat.id) + '">' + esc(shown) + "</span>" +
      '<span class="sr-only">' + esc(final) + "</span>" +
      '<span class="hemp-stat-label">' + esc(stat.label) + "</span>" +
      out(stat.href, stat.src, "hemp-src") + "</li>";
  }

  function saveCall() {
    try {
      localStorage.setItem(CALL_KEY, JSON.stringify(call));
    } catch (e) {}
  }

  function loadCongress() {
    if (congress) return Promise.resolve(congress);
    if (!congressLoad) {
      congressLoad = fetch("congress.json?v=1")
        .then(function (res) {
          if (!res.ok) throw new Error("congress.json " + res.status);
          return res.json();
        })
        .then(function (data) {
          var byZip = Object.create(null);
          Object.keys(data.zips).forEach(function (d) {
            data.zips[d].split(" ").forEach(function (z) {
              (byZip[z] = byZip[z] || []).push(d);
            });
          });
          data.byZip = byZip;
          congress = data;
          return data;
        })
        .catch(function (err) {
          congressLoad = null;
          throw err;
        });
    }
    return congressLoad;
  }

  function telHref(phone) {
    var digits = String(phone || "").replace(/\D/g, "");
    return digits.length === 10 ? "tel:+1" + digits : "tel:" + digits;
  }

  function scriptText() {
    return SCRIPT.replace("[your name]", call.name.trim() || "[your name]").replace("[your city]", call.city.trim() || "[your city]");
  }

  function scriptHtml() {
    return esc(SCRIPT)
      .replace("[your name]", call.name.trim() ? "<mark>" + esc(call.name.trim()) + "</mark>" : "<mark>[your name]</mark>")
      .replace("[your city]", call.city.trim() ? "<mark>" + esc(call.city.trim()) + "</mark>" : "<mark>[your city]</mark>");
  }

  function districtLabel(d) {
    var n = d.slice(2);
    return n === "00" ? d.slice(0, 2) + " at-large" : d.slice(0, 2) + "-" + n;
  }

  function memberCard(m, kind) {
    var key = kind === "senate" ? "S:" + m.s + ":" + m.n : "H:" + m.d;
    var isCalled = !!call.called[key];
    var role = kind === "senate" ? "Senator" : m.d && /^(AS|DC|GU|MP|PR|VI)/.test(m.d) ? "Delegate" : "Representative";
    if (!m.n) {
      return '<article class="hemp-member is-vacant"><span class="hemp-role">' + esc(role) + " · " + esc(districtLabel(m.d)) + "</span>" +
        "<h4>Seat vacant</h4><p>No one holds this seat right now. Call the Capitol switchboard and ask for the office of the " + esc(districtLabel(m.d)) + " district.</p>" +
        '<a class="btn hemp-dial" href="tel:+12022243121">Call (202) 224-3121</a></article>';
    }
    var where = kind === "senate" ? m.p + "-" + m.s : m.p + " · " + districtLabel(m.d);
    return '<article class="hemp-member' + (isCalled ? " is-called" : "") + '">' +
      '<span class="hemp-role">' + esc(role) + "</span>" +
      "<h4>" + esc(m.n) + " <small>(" + esc(where) + ")</small></h4>" +
      (m.o ? "<p>" + esc(m.o) + "</p>" : "") +
      '<a class="btn hemp-dial" href="' + esc(telHref(m.t)) + '">Call ' + esc(m.t) + "</a>" +
      '<button type="button" class="btn ghost hemp-done" data-hemp-called="' + esc(key) + '" aria-pressed="' + isCalled + '">' +
        (isCalled ? "✓ Called" : "I called") + "</button>" +
      (kind === "senate" && m.w ? '<a class="hemp-src" href="' + esc(m.w) + '" target="_blank" rel="noopener">Email this office</a>' : "") +
      "</article>";
  }

  function resultsHtml(data) {
    var zip = call.zip;
    var districts = [];
    var states = [];
    if (/^\d{5}$/.test(zip)) {
      districts = data.byZip[zip] || [];
      if (!districts.length) return '<p class="hemp-call-note">We couldn’t match ZIP ' + esc(zip) + ". Pick your state instead, or call the Capitol switchboard at (202) 224-3121.</p>";
      districts.forEach(function (d) {
        if (states.indexOf(d.slice(0, 2)) < 0) states.push(d.slice(0, 2));
      });
    } else if (call.st) {
      states = [call.st];
    } else {
      return "";
    }

    var reps = data.house.filter(function (h) { return districts.indexOf(h.d) >= 0; });
    var sens = data.senate.filter(function (s) { return states.indexOf(s.s) >= 0; });
    var shown = reps.concat(sens);
    var keys = reps.map(function (h) { return "H:" + h.d; }).concat(sens.map(function (s) { return "S:" + s.s + ":" + s.n; }));
    var made = keys.filter(function (k) { return call.called[k]; }).length;
    var place = states.map(function (s) { return STATES[s] || s; }).join(" / ");

    var html = '<p class="hemp-call-place"><b>' + esc(zip && districts.length ? "ZIP " + zip + " · " + place : place) + "</b></p>";
    if (reps.length > 1) {
      html += '<p class="hemp-call-note">Your ZIP crosses ' + reps.length + ' House districts. Call the one you live in. Not sure? <a href="https://www.house.gov/representatives/find-your-representative" target="_blank" rel="noopener">Check your street address on house.gov</a>.</p>';
    }
    if (!sens.length) {
      html += '<p class="hemp-call-note">' + esc(place) + " has no U.S. Senators. Call your Delegate, then ask friends in the states to call theirs.</p>";
    }
    html += '<div class="hemp-members">' + reps.map(function (m) { return memberCard(m, "house"); }).join("") +
      sens.map(function (m) { return memberCard(m, "senate"); }).join("") + "</div>";

    if (!districts.length) {
      var all = data.house.filter(function (h) { return h.s === call.st; });
      html += '<details class="hemp-reps"><summary>Find your Representative: ' + all.length + " House " + (all.length === 1 ? "seat" : "seats") + " in " + esc(place) + "</summary>" +
        '<p class="hemp-call-note">Type your ZIP above to pick yours automatically.</p>' +
        '<div class="hemp-members">' + all.map(function (m) { return memberCard(m, "house"); }).join("") + "</div></details>";
    }

    if (shown.length) {
      var total = keys.length;
      html += '<p class="hemp-progress" role="status">' + (made >= total && total
        ? "All " + total + " calls made. Thank you. Now send the same offices an email, and share this page so friends call too."
        : made + " of " + total + " calls made.") + "</p>";
    }
    return html;
  }

  function callHtml() {
    var stateOpts = '<option value="">Pick your state</option>' + Object.keys(STATES).sort(function (a, b) {
      return STATES[a].localeCompare(STATES[b]);
    }).map(function (code) {
      return '<option value="' + code + '"' + (call.st === code ? " selected" : "") + ">" + esc(STATES[code]) + "</option>";
    }).join("");
    return '<section class="hemp-block hemp-call" id="hemp-call" aria-labelledby="hemp-call-title">' +
      '<h2 class="label" id="hemp-call-title">' + esc(t("hempCallTitle", "Call your Representative and both Senators")) + "</h2>" +
      '<p class="hemp-big">Type your ZIP code or pick your state. Tap to call, read the script, done in under two minutes.</p>' +
      '<div class="hemp-find">' +
        '<label><span>Your ZIP code</span><input type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" placeholder="e.g. 20001" value="' + esc(call.zip) + '" data-hemp-zip /></label>' +
        '<span class="hemp-or">or</span>' +
        '<label><span>Your state</span><select data-hemp-state>' + stateOpts + "</select></label>" +
      "</div>" +
      '<div class="hemp-results" data-hemp-results aria-live="polite"></div>' +
      '<div class="hemp-script">' +
        "<h3>What to say when you call</h3>" +
        '<div class="hemp-find">' +
          '<label><span>Your name</span><input type="text" autocomplete="name" value="' + esc(call.name) + '" data-hemp-name /></label>' +
          '<label><span>Your city</span><input type="text" autocomplete="address-level2" value="' + esc(call.city) + '" data-hemp-city /></label>' +
        "</div>" +
        '<blockquote data-hemp-script>' + scriptHtml() + "</blockquote>" +
        '<div class="row"><button type="button" class="btn" data-hemp-copy>Copy script</button></div>' +
        "<h3>Before you call</h3>" +
        "<ul>" +
          "<li>A staffer or voicemail picks up. Read the script, give your ZIP code if they ask, and hang up. That’s it.</li>" +
          "<li>Be kind. Many offices haven’t heard the facts yet, and a friendly caller gets heard. Firm and polite works best.</li>" +
          "<li>Busy line? Call the Capitol switchboard at <a href=\"tel:+12022243121\">(202) 224-3121</a> and ask for the office by name.</li>" +
          "<li>Ask them to say so to the four leaders writing the funding bill: Speaker Johnson, Leader Jeffries, Leader Thune, and Leader Schumer.</li>" +
        "</ul>" +
      "</div>" +
      '<p class="hemp-fine" data-hemp-call-src>Channel Baul call tool. Names and phone numbers from the U.S. Senate (senate.gov) and the Clerk of the House (clerk.house.gov). ZIP-to-district matching uses the U.S. Census Bureau’s 119th Congress district file. Your name, city, and ZIP stay on this device.</p>' +
    "</section>";
  }

  function paintResults(main) {
    var box = main.querySelector("[data-hemp-results]");
    if (!box) return;
    if (!/^\d{5}$/.test(call.zip) && !call.st) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = '<p class="hemp-call-note">Looking up your members of Congress…</p>';
    loadCongress().then(function (data) {
      if (!box.isConnected) return;
      box.innerHTML = resultsHtml(data);
      var src = main.querySelector("[data-hemp-call-src]");
      if (src && data.checked && !src.getAttribute("data-dated")) {
        src.setAttribute("data-dated", "1");
        src.insertAdjacentHTML("beforeend", " Offices checked " + esc(data.checked) + ".");
      }
    }).catch(function () {
      if (box.isConnected) box.innerHTML = '<p class="hemp-call-note">Couldn’t load the directory. Call the Capitol switchboard at <a href="tel:+12022243121">(202) 224-3121</a> and ask for your Representative and Senators by name.</p>';
    });
  }

  function wireCall(main) {
    var zip = main.querySelector("[data-hemp-zip]");
    var st = main.querySelector("[data-hemp-state]");
    var name = main.querySelector("[data-hemp-name]");
    var city = main.querySelector("[data-hemp-city]");
    var script = main.querySelector("[data-hemp-script]");
    if (zip && st) wireFind(main, zip, st, name, city, script);
    wireClicks(main);
    paintResults(main);
  }

  function wireFind(main, zip, st, name, city, script) {
    zip.addEventListener("input", function () {
      var v = zip.value.replace(/\D/g, "").slice(0, 5);
      if (v !== zip.value) zip.value = v;
      if (v.length === 5 || (call.zip.length === 5 && v.length < 5)) {
        call.zip = v.length === 5 ? v : "";
        if (call.zip) {
          call.st = "";
          st.value = "";
        }
        saveCall();
        paintResults(main);
      }
    });
    st.addEventListener("change", function () {
      call.st = st.value;
      call.zip = "";
      zip.value = "";
      saveCall();
      paintResults(main);
    });
    [name, city].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () {
        call.name = name.value;
        call.city = city.value;
        saveCall();
        if (script) script.innerHTML = scriptHtml();
      });
    });
  }

  function wireClicks(main) {
    main.addEventListener("click", function (e) {
      var mark = e.target.closest("[data-hemp-called]");
      if (mark) {
        var key = mark.getAttribute("data-hemp-called");
        if (call.called[key]) delete call.called[key];
        else call.called[key] = Date.now();
        saveCall();
        paintResults(main);
        return;
      }
      if (e.target.closest("[data-hemp-copy]")) {
        copyText(scriptText(), "Script copied.");
        return;
      }
      var jump = e.target.closest("[data-hemp-jump]");
      if (jump) {
        var target = main.querySelector("#" + jump.getAttribute("data-hemp-jump"));
        if (target) {
          target.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
          var first = target.querySelector("[data-hemp-zip]");
          if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, reduced() ? 0 : 450);
        } else {
          location.hash = "#hemp/call";
        }
      }
    });
  }

  function copyText(text, done) {
    function ok() {
      if (typeof toast === "function") toast(done || "Copied.");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok).catch(function () {
        if (fallbackCopy(text)) ok();
      });
    } else if (fallbackCopy(text)) {
      ok();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {}
    ta.remove();
    return ok;
  }

  function view(opts) {
    opts = opts || {};
    if (opts.page && window.CBHemp.pages) return window.CBHemp.pages.view(opts.page, opts);
    var newsCards = opts.newsHtml || "";
    return '<main class="hemp base" data-hemp-page="" aria-labelledby="hemp-title">' +
      subnav("") +
      '<section class="hemp-hero">' +
        '<p class="hemp-kicker">' + esc(t("hempKicker", "Tell Congress before Friday, December 11")) + "</p>" +
        '<div class="hemp-hero-head"><img src="logo-small.jpg" alt="Channel Baul" width="64" height="64" />' +
        '<h1 id="hemp-title">' + esc(t("hempTitle", "Keep hemp legal.")) + "</h1></div>" +
        '<p class="hemp-lead">On Friday, December 11, 2026, a new federal definition of hemp kicks in before Congress has finished writing the rules. Call your Representative and both Senators today. Ask them to keep hemp legal in the year-end funding bill.</p>' +
        countdownHtml() +
        '<div class="hemp-cta">' +
          '<button type="button" class="btn" data-hemp-jump="hemp-call">' + esc(t("hempCall", "Call Congress now")) + "</button>" +
          out("#hemp/petition", t("hempSign", "Sign the petition"), "btn ghost") +
          '<button type="button" class="btn ghost" data-hemp-share>' + esc(t("hempShare", "Share this page")) + "</button>" +
        "</div>" +
        '<p class="hemp-slogan">Regulate it. Don’t eliminate it.</p>' +
      "</section>" +

      callHtml() +

      '<section class="hemp-letter inv">' +
        "<p><b>240 licensed hemp farms.</b> Delivered to Congress December 3, 2026.</p>" +
        "<h2>Hemp farmers in all 50 states told Congress: regulate it, don’t eliminate it.</h2>" +
        '<p class="hemp-quote">“The contracts disappear. The notes stay.”</p>' +
        '<div class="hemp-cta">' + out("#hemp/letter", "Read about the farmers’ letter") +
        out("#hemp/call", "Send it to your members", "btn ghost") + "</div>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-stats-title">' +
        '<h2 class="label" id="hemp-stats-title">' + esc(t("hempStats", "What the ban deletes")) + "</h2>" +
        '<ul class="hemp-stats">' + STATS.map(statHtml).join("") + "</ul>" +
        '<p class="hemp-fine">Sources: Section 781 of P.L. 119-37 as summarized by the Congressional Research Service (<a href="' + CRS + '" target="_blank" rel="noopener">IF13136</a>), the <a href="' + WHITNEY + '" target="_blank" rel="noopener">Whitney Economics</a> 2026 national survey, <a href="' + GALLUP + '" target="_blank" rel="noopener">Gallup</a> (2019), USDA, and the <a href="#hemp/letter">farmers’ letter to Congress</a> (Dec 3, 2026). The ~95%, $28B, and 328,000 figures are industry estimates.</p>' +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-ask-title">' +
        '<h2 class="label" id="hemp-ask-title">' + esc(t("hempAsk", "The ask")) + "</h2>" +
        '<p class="hemp-big">Call your Representative and both Senators. Ask them to keep hemp legal in the year-end funding bill, and to tell the four leaders negotiating it: Speaker Johnson, Leader Jeffries, Leader Thune, and Leader Schumer.</p>' +
        '<div class="hemp-vs">' +
          '<div class="hemp-col yes"><h3>What the industry asked for</h3><ul>' + ASKED.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
          '<div class="hemp-col no"><h3>What Washington wrote instead</h3><ul>' + GOT.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
        "</div>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-law-title">' +
        '<h2 class="label" id="hemp-law-title">' + esc(t("hempLaw", "What the law does")) + "</h2>" +
        '<p class="hemp-big">0.4 mg per container is a ban dressed up as a number.</p>' +
        "<p>The new definition caps every finished product at 0.4 mg of total THC for the entire container. Almost every full-spectrum product sold legally since the 2018 Farm Bill is over that line, however carefully it is tested, labeled, or age-gated. Nothing about the products changes on December 11. Their legal status does.</p>" +
        '<div class="hemp-bars" role="img" aria-label="Total THC per container: typical full-spectrum CBD tincture about 100 mg, one low-dose gummy about 5 mg, new federal cap 0.4 mg">' +
          '<div class="hemp-bar"><span>Typical full-spectrum CBD tincture</span><i style="--w:100%"></i><b>≈ 100 mg</b></div>' +
          '<div class="hemp-bar"><span>One low-dose gummy</span><i style="--w:5%"></i><b>≈ 5 mg</b></div>' +
          '<div class="hemp-bar cap"><span>New federal cap, whole container</span><i style="--w:0.4%"></i><b>0.4 mg</b></div>' +
        "</div>" +
        '<p class="hemp-fine">Example products are illustrative. Cap per Section 781 of P.L. 119-37 (CRS IF13136).</p>' +
        "<p>The farmers’ letter adds that the new rule counts total THC instead of delta-9, a standard they say hemp cannot reliably meet in the field. Floral hemp, the crop grown for cannabinoids, was about $656 million of the $739 million in U.S. hemp production in 2025 (USDA figures cited in the letter), and operators surveyed by Whitney Economics said non-intoxicating products were 29.2% of their revenue on average.</p>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-time-title">' +
        '<h2 class="label" id="hemp-time-title">' + esc(t("hempTimeline", "How we got here")) + "</h2>" +
        '<ol class="hemp-time">' + TIMELINE.map(function (row) {
          return "<li><time>" + esc(row[0]) + "</time><h3>" + esc(row[1]) + "</h3><p>" + esc(row[2]) + "</p></li>";
        }).join("") + "</ol>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-act-title">' +
        '<h2 class="label" id="hemp-act-title">' + esc(t("hempAct", "Ways you can help")) + "</h2>" +
        '<div class="hemp-acts">' +
          '<article><h3>Call Congress</h3><p>Two minutes. Find your Representative and both Senators, call, and say who you are and where you live. Ask them to keep hemp legal in the year-end funding bill and to raise it with their party’s leader this week. Be kind: a friendly caller gets heard.</p>' +
            '<p class="hemp-tel">Capitol switchboard: <a href="tel:+12022243121">(202) 224-3121</a></p>' +
            '<div class="row"><button type="button" class="btn" data-hemp-jump="hemp-call">Open the call tool</button>' + out("https://www.senate.gov/senators/senators-contact.htm", "Senate contacts", "btn ghost") + out("https://www.house.gov/representatives/find-your-representative", "Find your Rep", "btn ghost") + "</div></article>" +
          '<article><h3>Sign the petition</h3><p>Put your name on the record against elimination, then send it to your own members of Congress.</p><div class="row">' + out("#hemp/petition", "Sign now") + "</div></article>" +
          '<article><h3>Tell your story</h3><p>Four questions, answered on your phone. Record it here, keep it on your device, and post it tagging your members and Channel Baul. Any adult 21+ affected by hemp policy can take part.</p><div class="row">' + out("#hemp/story", "Share your voice") + "</div></article>" +
          '<article><h3>Back the farmers</h3><p>Read what 240 licensed hemp farms in all 50 states told Congress, and send it to your members.</p><div class="row">' + out("#hemp/letter", "Farmers’ letter") + "</div></article>" +
          '<article><h3>Write to your paper</h3><p>A short letter to the editor of your local paper, in your own words, about what hemp means where you live. Our builder names your Representative and Senators so their staff see it.</p><div class="row">' + out("#hemp/write", "Write a letter") + "</div></article>" +
          '<article><h3>Email your customers</h3><p>Run a hemp shop? Send your list a ready-made email asking them to call before Friday.</p><div class="row">' + out("#hemp/customers", "Get the email") + "</div></article>" +
          '<article><h3>Post and share</h3><p>Make a Channel Baul graphic, copy a caption, and ask friends and family to call too.</p><div class="row">' + out("#hemp/media", "Media toolkit") + '<button type="button" class="btn ghost" data-hemp-share>' + esc(t("hempShare", "Share this page")) + "</button></div></article>" +
        "</div>" +
        '<div class="row hemp-more">' + out("#hemp/hub", "Every way to help", "btn ghost") + "</div>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-faq-title">' +
        '<h2 class="label" id="hemp-faq-title">' + esc(t("hempFaq", "Hemp FAQ")) + "</h2>" +
        '<div class="hemp-faq">' + FAQ.map(function (row) {
          return "<details><summary>" + esc(row[0]) + "</summary><p>" + esc(row[1]) + "</p></details>";
        }).join("") + "</div>" +
      "</section>" +

      '<section class="hemp-block" aria-labelledby="hemp-news-title">' +
        '<h2 class="label" id="hemp-news-title">' + esc(t("hempNews", "Latest hemp news")) + "</h2>" +
        '<ul class="hemp-news">' + NEWS.map(function (row) {
          return '<li><time>' + esc(row[0]) + "</time>" + '<a href="#hemp/news/' + esc(row[2]) + '">' + esc(row[1]) + "</a><span>CHANNEL BAUL</span></li>";
        }).join("") + "</ul>" +
        (newsCards ? '<h3 class="hemp-sub">On Channel Baul</h3><div class="cards hemp-clips">' + newsCards + "</div>" : "") +
        '<div class="row">' + out("#hemp/news", "All Channel Baul hemp news", "btn ghost") + "</div>" +
      "</section>" +

      credit() +
    "</main>";
  }

  function credit() {
    return '<p class="hemp-credit">The Channel Baul Keep Hemp Legal campaign. Facts and figures come from the public sources named beside them: Congress, the Congressional Research Service, USDA, Whitney Economics, Gallup, and the letter from 240 licensed hemp farms. Not legal advice.</p>';
  }

  function tick() {
    var root = document.querySelector("[data-hemp-clock]");
    if (!root) {
      clearInterval(clock);
      clock = 0;
      return;
    }
    var left = DEADLINE - Date.now();
    if (left <= 0) {
      root.outerHTML = countdownHtml();
      clearInterval(clock);
      clock = 0;
      return;
    }
    var parts = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
    Object.keys(parts).forEach(function (k) {
      var el = root.querySelector('[data-hemp-unit="' + k + '"]');
      if (el) el.textContent = String(parts[k]).padStart(2, "0");
    });
  }

  function animate(el, stat) {
    done[stat.id] = true;
    if (reduced()) {
      el.textContent = fmt(stat, stat.n);
      return;
    }
    var start = performance.now();
    var ms = 1800;
    function step(now) {
      var k = Math.min(1, (now - start) / ms);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(stat, k < 1 ? stat.n * eased : stat.n);
      if (k < 1 && el.isConnected) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function share() {
    var url = location.origin + location.pathname + (/^#hemp/.test(location.hash) ? location.hash : "#hemp");
    var data = { title: "Keep hemp legal", text: "The federal hemp ban hits December 11, 2026. Call Congress.", url: url };
    if (navigator.share) return navigator.share(data).catch(function () {});
    copyText(url, "Link copied.");
  }

  function wire(root) {
    if (observer) observer.disconnect();
    observer = null;
    var main = root && root.querySelector(".hemp");
    if (!main) {
      clearInterval(clock);
      clock = 0;
      return;
    }
    tick();
    if (!clock && !passed()) clock = setInterval(tick, 1000);
    wireCall(main);
    main.querySelectorAll("[data-hemp-share]").forEach(function (btn) {
      btn.addEventListener("click", share);
    });
    var page = main.getAttribute("data-hemp-page");
    if (page && window.CBHemp.pages) window.CBHemp.pages.wire(main, page);
    var byId = {};
    STATS.forEach(function (s) { byId[s.id] = s; });
    var pending = [].slice.call(main.querySelectorAll("[data-hemp-count]")).filter(function (el) {
      return !done[el.getAttribute("data-hemp-count")];
    });
    if (!pending.length) return;
    if (reduced() || !("IntersectionObserver" in window)) {
      pending.forEach(function (el) { animate(el, byId[el.getAttribute("data-hemp-count")]); });
      return;
    }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animate(entry.target, byId[entry.target.getAttribute("data-hemp-count")]);
      });
    }, { threshold: 0.6 });
    pending.forEach(function (el) { observer.observe(el); });
  }

  function tickerText() {
    return passed()
      ? "Federal hemp ban took effect Dec 11. Congress can still fix it. Keep calling."
      : "Hemp ban hits Friday, Dec 11: 0.4 mg THC cap per container. Call Congress now.";
  }

  window.CBHemp = {
    view: view,
    wire: wire,
    tickerText: tickerText,
    deadline: DEADLINE,
    lib: {
      esc: esc, t: t, out: out, subnav: subnav, credit: credit, reduced: reduced, passed: passed, countdownHtml: countdownHtml,
      callHtml: callHtml, paintResults: paintResults, loadCongress: loadCongress, memberCard: memberCard, districtLabel: districtLabel,
      telHref: telHref, copyText: copyText, share: share, saveCall: saveCall, call: call, STATES: STATES, STATS: STATS,
      TIMELINE: TIMELINE, FAQ: FAQ, NEWS: NEWS, ASKED: ASKED, GOT: GOT, CRS: CRS, WHITNEY: WHITNEY, GALLUP: GALLUP,
    },
  };
})();
