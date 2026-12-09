/* Keep Hemp Legal sub-pages (#hemp/<page>): call, petition, letter, story, write, customers, media, fly-in, news, hub, faq, policy, about.
   Static site: anything a visitor types or records stays in their browser. */
(function () {
  if (!window.CBHemp || !window.CBHemp.lib) return;
  var L = window.CBHemp.lib;
  var esc = L.esc;
  var out = L.out;
  var call = L.call;
  var SITE = "https://channelbaul.com/";
  var YT = "https://www.youtube.com/@ChannelBaul420";
  var IG = "https://www.instagram.com/baul_international/";
  var LSB = "https://www.congress.gov/crs-product/LSB11496";
  var IN12620 = "https://www.congress.gov/crs-product/IN12620";
  var PETITION_KEY = "cb-hemp-petition";

  var FARMS = "28base|FL;3DnE Growers|OR;4K Pharm LLC|TX;A Homestead Brew|SD;Acrely|UT;AD Distribution LLC|TX;Ag Products International|WA;Aguilar|CA;ALCHEMY TX|TX;Alex Ufford Farms|SD;Allenbrooke Farms|TN;ARC FARMS|AZ;Armstrong Farms|OH;Asa Phillips Farm|KY;Asher North Group|CA;Badlands Hemp LLC|ND;Ballard farms|ME;Beacon Hemp|CA;Beaver Dam Farm LLC|OR;Beleafer|PA;Big Sky Scientific|CO;Big Sky Scientific|MT;Biovara Mfg|LA;Black Bear Wellness|PA;BlackBarn Holdings|KY;Blue 42 Organics, LLC|GA;Blue Star Health and Wellness|CT;Bobrowicz Farms LLC|PA;Bossville Farms/ GLC Inc/ GFP LP|SC;Botsch Enterprises LLC|IL;Bryan Schmidt SP|TX;Bud Brother Hemp|FL;CannaSure, LLC|SC;Canvast|TN;CBD for Dogs LLC|OR;Cbdxtract llc|IL;Chameleon Wellness|TX;Champlain Valley Organics LLC DBA Vermont Pure CBD|VT;Citadelle Green Mountain|IL;Clare de Lune Farm, LLC|GA;Cloud CO. Farms|CO;Clover & Clouds|NC;Coffee Pott Co|KS;Cornelius Farms LLC|KS;C&R Hemp Co LLC|AL;Crescent Farm|SC;Dakota Hemp LLC|SD;Danmike LLC|TX;DC Logistics LLC|KS;Debiie's Homegrown|WI;Debra Ann Parker|ME;Diez Manos|AZ;Discount Sales|AL;Dr Wonderstone|NC;Dyerfire Industries|MD;East Fork Cultivars and Tweedle Farms|OR;Eco Chic Brands|IL;Edj Integrated LLC|OR;Eldridge Ag|MD;Eleve|MS;Endo ranch|PA;ESSENTIAL OIL RESEARCH FARM LLC|ID;Fairey Hemp farm llc|SC;Fern Valley Farms|OR;Fields of Hemp|OR;Fingerboard Farm|MD;FLM|IN;Flowgardens|TN;Foothills Botanicals|OR;Freestone Farms (STYG LLC)|NJ;Fresh grown systems|NM;Fresh Grown TX|TX;G2|FL;Gagneaux|LA;Garden District|NC;Geaux Green Genetics|OR;Geremy Greens Farm LLC|TX;Geronimo Cannabis|TX;Gifford Farms|KY;Giovannani Farms|MA;GL Farms LLC|OR;Glenn Chappell Farms|KS;Global Hemp Solutions|OR;Goecke Brothers|KY;Gonzales|SC;Good Shepherd Ranch|TX;Goodies|WA;Gray Farms|IN;Green Buffalo Pharmz|NJ;Green Up Corp|AL;Greenwood Agricultural Innovations of Ohio, LLC|OH;Greenwood Farms, Loganville, Georgia|GA;Greg Nichols|KY;GripFast Consulting|OR;Groby|TX;Grooby|OH;Grooby|PA;GrowWorksnj llc|NJ;Grundy Hemp Co|KY;GT Distribution LLC|NC;Halie Elain Mayle|WV;Heal Thyself Gardens|CA;Hemp 4 Heroes Agriculture LLC|WI;Hemp Farmacy|NC;Hemp Helps Us LLC|MI;Hemp Zilla|AL;Hemp1848|WI;Hempire Advisors Llc|FL;Hempyre|TX;High Alpine Genetics|CO;High point|NY;Holy City Farms|SC;Homestead Farms|MS;Horn Creek Hemp|OR;Humble Collective|MI;Inda loud|NY;Infinity Wholesale Groups|FL;J & I Old-School Hemp Farm|TX;Jack Hempicine LLC|OR;JAG Farms|KS;Jason Mitchell|GA;JJ PATEL CORP|FL;Jones Brothers Farms, LLC|KY;JT’s Jungle, INC.|FL;Just Cannabis LLC|IA;Kaua'i Hemp Co (Omao Labs LLC)|HI;Keeper of the Flower llc|KS;Kefi Kanna|NC;Keystone Farms CBD|PA;Kimberly Poole|TN;Kimberly Wallace|WA;Kinsley|FL;Konoplje LLC|AK;Lady Dimf LLC|NC;Lakeland Hemp|MI;Lister|WV;Living LLC|NV;Lost Oak Farms|OR;Lovewell Farms|RI;Lowcountry Legacy Farms|SC;Lucky’s|OR;Luna Haze|FL;Lush Leaf Farm|IN;Mann Organics|CA;Maple Heights Farm|KS;McLeod Brothers Farms/ Farm Life Hemp/ GMFJ|NC;Meco Smoke Distribution LLC|FL;Migliore|SC;Mitzel Farms|WY;Moody Moon Hemp LLC|OR;Moon Flower Hemp|WV;Moonlite Enterprise|CA;MR S&V LLC|OH;Munsee Three Sisters Medicinal Farm|NJ;Naturallife|FL;NE Clones|CT;Necessity CBD|PA;Nelson Farms|SD;Never Winter Botanicals|CO;New England Hemp Farm|CT;New Hampshire Hemp Company LLC|NH;North Adams Hemp|IL;NVF LLC|OR;Ockerman Farms|KS;Ok Clone Company LLC|OK;Old Bluff Farms|SC;Oregon Valley Organics|OR;Otherside Farm|NC;Otherside Hemp|NC;Ozark Garden Wellness|MO;Pacific Sensi|OR;Pagel Farm|WI;Paradise Farms of Florida|FL;Phillips Farm|KS;PolyC Composites & Aesyon Farms|VA;Popp’s Farm, llc|CT;Ranchera Familia|CA;RDSP Farms|OR;Rebel Gardens LLC|GA;Recovery Road Ministries|CO;Redfern Hemp Co.|VA;Redwood Family Farms|OR;Re-Thinking The Leaf Corp|VA;Retro Gardens LLC|SC;Riegel Dairy inc|MO;Riley Farms|KY;RND Solutions LLC|OR;Rogue Origin|OR;Ronvollmar|VA;Run-a-muck Farms|PA;Sacred Seeds Foundation|AK;Salmon Farm|KS;Sarno Hemp|MA;Seed Success LLC|NC;Serene Infusions|VA;Sheid Hemp Farm LLC|AR;Simone Sommerville|CT;Simply Sol LLC|OR;Slipke Farm|OR;Smoke Central LLC|TX;Smoke Rings|NC;SOS Strategic Solutions|SC;Stanton Legacy Acres|WI;Stietzel Family Farm|CT;Stumbo Farm|KY;SweetTiva Farms|CT;Tackett Farms|KS;Terra Linda Farms|CA;Texas Hemp and Honey|TX;TGH ENTERPRISES|OR;The Flower Pharm LLC|FL;The Fountain Cannabis Company|NC;The Hemp Mine|SC;The Smoke Shack|NE;Tiki Farms|FL;Titan Logistics Group|OH;TKO Hemp LLC|OR;Top Crop Farms|MT;Trinity Hemp co|GA;Triple CCC Enterprises LLC|DE;T&T Roots LLC|TX;Typhoon Farma Inc|CO;Ulmer Farms, LLC|SC;Umo llc|FL;US Aetos LLC|TX;Valez|AZ;Wagon Trail Hemp Farms|AL;Wandering Fields LLC|OR;Whitaker Agricultural|KY;Whitehead|FL;Willow's Keep Farm|MN;Windy Ridge Ag Corp|OR;Windy Village Cooperative|MA;Wisconsin Hemp Flower|WI;Workman Farms, Inc|KY;Workman Farms, Inc|TN;Zitro Farms|SC;Zoe Therapeutics|OR;Zonas Finest 520 Medicinals|AZ;Zooted Enterprises LLC|NC";

  function p(text) {
    return "<p>" + esc(text) + "</p>";
  }

  function list(items, tag) {
    return "<" + (tag || "ul") + ">" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + (tag || "ul") + ">";
  }

  var uidN = 0;
  function block(title, inner, opts) {
    opts = opts || {};
    var id = "hp-h" + ++uidN;
    return '<section class="hemp-block' + (opts.cls ? " " + opts.cls : "") + '"' + (opts.id ? ' id="' + opts.id + '"' : "") + ' aria-labelledby="' + id + '">' +
      '<h2 class="label" id="' + id + '">' + esc(title) + "</h2>" + inner + "</section>";
  }

  function page(id, kicker, title, lead, body) {
    return '<main class="hemp hemp-page base" data-hemp-page="' + esc(id) + '" aria-labelledby="hemp-page-title">' +
      L.subnav(id) +
      '<p class="hemp-back"><a href="#hemp">← Keep Hemp Legal</a></p>' +
      '<header class="hemp-hero hemp-page-hero">' +
        '<p class="hemp-kicker">' + esc(kicker) + "</p>" +
        '<div class="hemp-hero-head"><img src="logo-small.jpg" alt="Channel Baul" width="56" height="56" />' +
        '<h1 id="hemp-page-title">' + esc(title) + "</h1></div>" +
        (lead ? '<p class="hemp-lead">' + esc(lead) + "</p>" : "") +
      "</header>" +
      body +
      askBox() +
      L.credit() +
    "</main>";
  }

  function askBox() {
    return '<aside class="hemp-letter inv hemp-ask-box"><p><b>The ask</b></p>' +
      "<h2>Keep hemp legal in the year-end funding bill.</h2>" +
      "<p>Call your Representative and both Senators. Ask them to say so to the four leaders negotiating it: Speaker Johnson, Leader Jeffries, Leader Thune, and Leader Schumer. The law changes Friday, December 11.</p>" +
      '<div class="hemp-cta">' + out("#hemp/call", "Call Congress") + out("#hemp/letter", "The farmers’ letter", "btn ghost") + "</div></aside>";
  }

  function field(label, attrs, kind) {
    if (kind === "textarea") return '<label class="hemp-field"><span>' + esc(label) + "</span><textarea " + attrs + "></textarea></label>";
    return '<label class="hemp-field"><span>' + esc(label) + "</span><input " + attrs + " /></label>";
  }

  function stateOptions(sel, first) {
    return '<option value="">' + esc(first || "Pick your state") + "</option>" + Object.keys(L.STATES).sort(function (a, b) {
      return L.STATES[a].localeCompare(L.STATES[b]);
    }).map(function (c) {
      return '<option value="' + c + '"' + (sel === c ? " selected" : "") + ">" + esc(L.STATES[c]) + "</option>";
    }).join("");
  }

  function words(text) {
    var m = String(text || "").trim().match(/\S+/g);
    return m ? m.length : 0;
  }

  function membersFor(zip) {
    return L.loadCongress().then(function (data) {
      var districts = data.byZip[zip] || [];
      var states = [];
      districts.forEach(function (d) {
        if (states.indexOf(d.slice(0, 2)) < 0) states.push(d.slice(0, 2));
      });
      return {
        reps: data.house.filter(function (h) { return districts.indexOf(h.d) >= 0 && h.n; }),
        sens: data.senate.filter(function (s) { return states.indexOf(s.s) >= 0; }),
      };
    });
  }

  function membersLine(m) {
    if (!m) return "";
    var names = m.reps.slice(0, 1).map(function (r) { return "Rep. " + r.n; }).concat(m.sens.map(function (s) { return "Sen. " + s.n; }));
    if (!names.length) return "";
    if (names.length === 1) return names[0];
    return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  }

  function contactLinks() {
    return '<p class="hemp-call-note">Senate offices take email through the contact form on their own website: use <b>Email this office</b> on each Senator. House offices do the same; reach yours through ' +
      '<a href="https://www.house.gov/representatives/find-your-representative" target="_blank" rel="noopener">house.gov’s Find Your Representative</a>. ' +
      'Every Senate contact page: <a href="https://www.senate.gov/senators/senators-contact.htm" target="_blank" rel="noopener">senate.gov</a>.</p>';
  }

  /* ---------- call ---------- */

  var EMAIL_SUBJECT = "Keep hemp legal in the year-end funding bill";
  var EMAIL = "Dear [member of Congress],\n\nMy name is [your name], and I live in [your city]. I’m writing to ask you to keep hemp legal in the year-end funding bill.\n\nOn Friday, December 11, a new federal definition of hemp takes effect before Congress has written the rules for these products. It caps every finished product at 0.4 milligrams of total THC per container, which rules out nearly every full-spectrum product sold legally since 2018.\n\nLicensed hemp farms in all 50 states have told Congress they need time to pay back the loans they took out to grow a legal crop. Local shops stand to lose most of what they sell. Adults like me want tested, labeled, age-restricted products, not a ban.\n\nPlease keep today’s law in place until the rules are finished, and raise this with your party’s leader this week.\n\n[Add a line in your own words. Offices give personal messages more weight.]\n\nThank you,\n[your name]\n[your city]";

  function emailText() {
    return EMAIL.replace(/\[your name\]/g, call.name.trim() || "[your name]").replace(/\[your city\]/g, call.city.trim() || "[your city]");
  }

  function callPage() {
    return page("call", "Before Friday, December 11", "Tell Congress: keep hemp legal",
      "On Friday, December 11, a change to the federal definition of hemp takes effect before Congress has finished the rules. Call your Representative and both Senators today and ask them to keep hemp legal in the year-end funding bill.",
      L.countdownHtml() +
      L.callHtml() +
      block("Made your calls? Thank you.",
        p("Now send the same offices an email, then share a post and ask friends and family to call too.") +
        '<div class="hemp-mail"><p><b>Subject:</b> ' + esc(EMAIL_SUBJECT) + "</p>" +
        '<pre class="hemp-pre" data-hp-email>' + esc(emailText()) + "</pre>" +
        '<div class="row"><button type="button" class="btn" data-hp-copy="email">Copy the email</button><button type="button" class="btn ghost" data-hp-copy="subject">Copy the subject</button>' +
        out("#hemp/media", "Make a post to share", "btn ghost") + "</div>" +
        '<p class="hemp-fine">Replace the parts in [brackets] before you send. Your name and city from the script fill in automatically.</p></div>' +
        contactLinks()) +
      block("Look up any member of Congress",
        p("Search by name, state, or ZIP code to find any Senator or House member.") +
        '<div class="hemp-find">' +
          field("Name, state, or ZIP", 'type="search" data-hp-dir-q placeholder="e.g. Klobuchar or 40601"') +
          '<label class="hemp-field"><span>State</span><select data-hp-dir-st>' + stateOptions("", "All states") + "</select></label>" +
        "</div>" +
        '<div class="row" role="group" aria-label="Filter by chamber">' +
          '<button type="button" class="btn ghost" data-hp-dir-ch="" aria-pressed="true">All</button>' +
          '<button type="button" class="btn ghost" data-hp-dir-ch="senate" aria-pressed="false">Senate</button>' +
          '<button type="button" class="btn ghost" data-hp-dir-ch="house" aria-pressed="false">House</button>' +
        "</div>" +
        '<div data-hp-dir aria-live="polite"><p class="hemp-call-note">Type a name or pick a state to search every member of Congress.</p></div>' +
        '<p class="hemp-fine">Names, offices, and phone numbers from the U.S. Senate (senate.gov) and the Clerk of the House (clerk.house.gov). Offices change; the Capitol switchboard is <a href="tel:+12022243121">(202) 224-3121</a>.</p>')
    );
  }

  function wireCallPage(main) {
    var q = main.querySelector("[data-hp-dir-q]");
    var st = main.querySelector("[data-hp-dir-st]");
    var box = main.querySelector("[data-hp-dir]");
    var chamber = "";
    function paint() {
      var term = q.value.trim().toLowerCase();
      var s = st.value;
      if (!term && !s) {
        box.innerHTML = '<p class="hemp-call-note">Type a name or pick a state to search every member of Congress.</p>';
        return;
      }
      L.loadCongress().then(function (data) {
        var zipDistricts = /^\d{5}$/.test(term) ? data.byZip[term] || [] : null;
        var zipStates = (zipDistricts || []).map(function (d) { return d.slice(0, 2); });
        function hit(m, kind) {
          var code = kind === "senate" ? m.s : m.d.slice(0, 2);
          if (s && code !== s) return false;
          if (!term) return true;
          if (zipDistricts) return kind === "senate" ? zipStates.indexOf(code) >= 0 : zipDistricts.indexOf(m.d) >= 0;
          return String(m.n || "").toLowerCase().indexOf(term) >= 0 || code.toLowerCase() === term || String(L.STATES[code] || "").toLowerCase().indexOf(term) >= 0;
        }
        var sens = chamber === "house" ? [] : data.senate.filter(function (m) { return hit(m, "senate"); });
        var reps = chamber === "senate" ? [] : data.house.filter(function (m) { return hit(m, "house"); });
        var total = sens.length + reps.length;
        var shown = sens.map(function (m) { return L.memberCard(m, "senate"); }).concat(reps.map(function (m) { return L.memberCard(m, "house"); })).slice(0, 40);
        box.innerHTML = total
          ? '<p class="hemp-call-note">' + total + (total === 1 ? " member" : " members") + (total > 40 ? ", showing the first 40. Narrow it down with a state." : ".") + "</p>" +
            '<div class="hemp-members">' + shown.join("") + "</div>"
          : '<p class="hemp-call-note">No member matches that search.</p>';
      }).catch(function () {
        box.innerHTML = '<p class="hemp-call-note">Couldn’t load the directory. Call the Capitol switchboard at <a href="tel:+12022243121">(202) 224-3121</a>.</p>';
      });
    }
    q.addEventListener("input", paint);
    st.addEventListener("change", paint);
    main.querySelectorAll("[data-hp-dir-ch]").forEach(function (b) {
      b.addEventListener("click", function () {
        chamber = b.getAttribute("data-hp-dir-ch");
        main.querySelectorAll("[data-hp-dir-ch]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        paint();
      });
    });
    var email = main.querySelector("[data-hp-email]");
    ["[data-hemp-name]", "[data-hemp-city]"].forEach(function (sel) {
      var el = main.querySelector(sel);
      if (el) el.addEventListener("input", function () { email.textContent = emailText(); });
    });
    main.addEventListener("click", function (e) {
      var c = e.target.closest("[data-hp-copy]");
      if (!c) return;
      if (c.getAttribute("data-hp-copy") === "email") L.copyText(emailText(), "Email copied.");
      else L.copyText(EMAIL_SUBJECT, "Subject copied.");
    });
  }

  /* ---------- petition ---------- */

  var PETITION = "To the United States Congress:\n\nWe ask you to keep hemp legal in the year-end funding bill. Do not let the new federal definition of hemp in Section 781 of P.L. 119-37 take effect on December 11, 2026, before real rules exist.\n\nReplace the ban with regulation: sales only to adults 21 and over, required third-party lab testing, child-resistant packaging, honest labels, limits on marketing, and American-grown sourcing. Give licensed farmers, local shops, and the adults who rely on these products the time it takes to get the rules right.\n\nRegulate it. Don’t eliminate it.";

  function loadSig() {
    try {
      return JSON.parse(localStorage.getItem(PETITION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function signedText(sig) {
    return PETITION + "\n\nSigned,\n" + sig.name + (sig.zip ? "\nZIP " + sig.zip : "") + "\n" + new Date(sig.at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function petitionPage() {
    var sig = loadSig();
    return page("petition", "The Channel Baul petition", "Regulate hemp. Don’t eliminate it.",
      "Two minutes. Put your name on the record against elimination, then send it straight to the three people in Congress who represent you.",
      block("The petition", '<blockquote class="hemp-petition"><p>' + esc(PETITION).replace(/\n\n/g, "</p><p>") + "</p></blockquote>") +
      block("Sign it", '<div data-hp-sign>' + (sig ? signedHtml(sig) : signForm()) + "</div>", { id: "hemp-sign" }) +
      block("How this petition works",
        list([
          "Channel Baul’s site has no database. Your name, ZIP, and email are saved only in this browser. Nobody, including Channel Baul, receives them, counts them, or delivers them.",
          "Your signature reaches Congress when you send it. After you sign, you’ll see your Representative and both Senators with a call button and a link to each office’s own contact page.",
          "Paste your signed petition into each office’s contact form, or read it when you call. Offices keep track of what constituents tell them, so yours counts where it lands.",
          "Want it off this device? Use “Remove my signature” any time.",
        ]))
    );
  }

  function signForm() {
    return '<form class="hemp-form" data-hp-sign-form novalidate>' +
      '<div class="hemp-find">' +
        field("Your name", 'type="text" name="name" autocomplete="name" required value="' + esc(call.name) + '"') +
        field("Your ZIP code", 'type="text" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" required value="' + esc(call.zip) + '"') +
        field("Email (optional, stays on this device)", 'type="email" name="email" autocomplete="email"') +
      "</div>" +
      '<p class="hemp-call-note" data-hp-sign-err role="alert"></p>' +
      '<div class="row"><button type="submit" class="btn">Sign the petition</button></div></form>';
  }

  function signedHtml(sig) {
    return '<div class="hemp-signed"><p class="hemp-big">Signed, ' + esc(sig.name) + ". Thank you.</p>" +
      p("Now make it count: send it to the people who vote on this. Call, then paste your signed petition into each office’s contact form.") +
      '<pre class="hemp-pre">' + esc(signedText(sig)) + "</pre>" +
      '<div class="row"><button type="button" class="btn" data-hp-copy-sig>Copy my signed petition</button>' +
      '<button type="button" class="btn ghost" data-hp-unsign>Remove my signature</button></div>' +
      '<h3 class="hemp-sub">Your members of Congress</h3>' +
      '<div class="hemp-results" data-hemp-results aria-live="polite"></div>' +
      contactLinks() + "</div>";
  }

  function wirePetition(main) {
    var host = main.querySelector("[data-hp-sign]");
    function show() {
      var sig = loadSig();
      host.innerHTML = sig ? signedHtml(sig) : signForm();
      if (sig) {
        call.zip = sig.zip;
        call.st = "";
        L.saveCall();
        L.paintResults(main);
      }
    }
    host.addEventListener("submit", function (e) {
      e.preventDefault();
      var el = e.target.elements;
      var name = el.namedItem("name").value.trim();
      var zip = el.namedItem("zip").value.replace(/\D/g, "").slice(0, 5);
      var err = host.querySelector("[data-hp-sign-err]");
      if (!name) return (err.textContent = "Add your name to sign.");
      if (!/^\d{5}$/.test(zip)) return (err.textContent = "Add your 5-digit ZIP code so we can show your members of Congress.");
      try {
        localStorage.setItem(PETITION_KEY, JSON.stringify({ name: name, zip: zip, email: el.namedItem("email").value.trim(), at: Date.now() }));
      } catch (x) {}
      call.name = name;
      show();
      host.scrollIntoView({ behavior: L.reduced() ? "auto" : "smooth", block: "start" });
    });
    host.addEventListener("click", function (e) {
      if (e.target.closest("[data-hp-copy-sig]")) {
        var sig = loadSig();
        if (sig) L.copyText(signedText(sig), "Signed petition copied.");
      }
      if (e.target.closest("[data-hp-unsign]")) {
        try {
          localStorage.removeItem(PETITION_KEY);
        } catch (x) {}
        show();
      }
    });
    if (loadSig()) show();
  }

  /* ---------- farmers' letter ---------- */

  function farms() {
    return FARMS.split(";").map(function (row) {
      var i = row.lastIndexOf("|");
      return [row.slice(0, i), row.slice(i + 1)];
    });
  }

  function letterPage() {
    var states = {};
    farms().forEach(function (f) { states[f[1]] = 1; });
    var opts = '<option value="">All 50 states</option>' + Object.keys(states).sort(function (a, b) {
      return (L.STATES[a] || a).localeCompare(L.STATES[b] || b);
    }).map(function (c) { return '<option value="' + c + '">' + esc(L.STATES[c] || c) + "</option>"; }).join("");
    return page("letter", "Letter to Congress · December 3, 2026", "240 hemp farms. All 50 states. One message.",
      "On December 3, 2026, licensed hemp farms from every state wrote to the leaders of the House and Senate agriculture appropriations subcommittees. Their message: regulate it, don’t eliminate it. Here is what they said, in our words, with their own lines quoted.",
      '<ul class="hemp-stats hemp-stats-3">' +
        '<li class="hemp-stat"><span class="hemp-num">240</span><span class="hemp-stat-label">Licensed hemp farms signed</span></li>' +
        '<li class="hemp-stat"><span class="hemp-num">50</span><span class="hemp-stat-label">States with a farm on the letter</span></li>' +
        '<li class="hemp-stat"><span class="hemp-num">Dec 11</span><span class="hemp-stat-label">The day the rest of the ban takes effect</span></li>' +
      "</ul>" +
      '<p class="hemp-quote hemp-pull">“The contracts disappear. The notes stay.”<span>— the letter from 240 licensed hemp farms</span></p>' +
      block("Who it went to",
        list([
          "Rep. Andy Harris, Chairman, House Appropriations Subcommittee on Agriculture, Rural Development, Food and Drug Administration, and Related Agencies",
          "Sen. John Hoeven, Chair of the Senate counterpart subcommittee",
          "Rep. Sanford Bishop, Jr., Ranking Member of the House subcommittee",
          "Sen. Jeanne Shaheen, Ranking Member of the Senate subcommittee",
        ]) +
        p("Its subject, in short: hemp farmers who invested under the 2018 Farm Bill now face foreclosure, so replace the ban with regulation in the year-end funding bill.")) +
      block("What the farmers told Congress",
        '<div class="hemp-prose">' +
        p("They planted because Washington invited them to. After the 2018 Farm Bill, licensed hemp acreage jumped from about 78,000 acres in 2018 to more than 500,000 in 2019. USDA wrote licensing rules, offered crop insurance, and opened its farm loan programs to hemp. The farmers say they took out land notes and equipment loans on the strength of that.") +
        p("They kept going while the President asked Congress to fix the ban. The letter quotes his April message that the fix must be done “RIGHT and FAST.” In September, Congress moved the deadline by one month. The farmers are grateful, but as they put it: “A month does not pay down a note.”") +
        p("The uncertainty did the damage. Buyers cut orders and banks pulled credit; demand held up, confidence did not. Some farms can’t pay their electric bills, and some are in foreclosure. Drying barns, harvesters, and processing gear built for hemp don’t convert to other crops.") +
        p("The money is in the flower. Citing USDA, the letter says floral hemp, the crop grown for cannabinoids, was about $656 million of the $739 million in U.S. hemp production in 2025. Fiber and grain together were under $22 million. In the Whitney Economics survey, non-intoxicating products were 29.2% of operators’ revenue on average, so a CBD-only fix leaves most of the market, and most of the debt, uncovered.") +
        p("December 11 takes out their buyers. Whitney Economics projects $28.3 billion in retail sales and more than 225,000 jobs gone under the new definition, with nearly three of every four hemp retailers closing or moving. The switch from delta-9 to total THC, the farmers say, is a standard cannabinoid hemp can’t reliably meet in the field: flower that was legal when planted can become a controlled substance in the barn.") +
        p("They are not defending bad actors. The ban on cannabinoids the plant can’t make itself took effect November 12, and they aren’t asking to undo it. They point to tobacco instead of Prohibition: a grower transition program in 2004, FDA oversight in 2009, and a purchase age of 21 passed in a year-end funding bill in 2019.") +
        p("“We are not asking for a bailout.” USDA farm loans run up to seven years for equipment and up to forty for land; hemp farmers got twelve months of notice, then one more month.") +
        "</div>") +
      block("The rules they support", list([
        "A minimum purchase age of 21, with real age verification",
        "Mandatory third-party testing and accurate labeling",
        "Child-resistant packaging and clear dosing and serving information on every label",
        "Oversight by a federal regulator, with clear rules from the farm gate to the retail shelf",
        "Protection for lawful, compliant American farms and businesses",
      ])) +
      block("Their specific ask",
        p("In the year-end funding bill, before December 11, replace the ban with a regulatory framework, or move the effective date far enough for one to be written and for farms to pay down what they borrowed.") +
        p("They point to the bipartisan Hemp Planting Predictability Act (H.R. 7024 and S. 3686), which would move the date to November 2028, and close with: “This crop was never a loophole to us.” The letter says no signer was paid for their support.") +
        '<div class="row">' + out("#hemp/call", "Send it to your members") + out("#hemp/petition", "Sign the petition", "btn ghost") + "</div>") +
      block("The farms that signed",
        p("Licensed American hemp farms, listed by farm or business name with their state, as they appear on the letter. Pick a state to see its farms.") +
        '<div class="hemp-find"><label class="hemp-field"><span>State</span><select data-hp-farm-st>' + opts + "</select></label>" +
        field("Search farms", 'type="search" data-hp-farm-q placeholder="Farm name"') + "</div>" +
        '<p class="hemp-call-note" data-hp-farm-count aria-live="polite"></p>' +
        '<ul class="hemp-farms" data-hp-farms></ul>' +
        p("Quotes on this page are short excerpts from the letter, with attribution. Everything else is Channel Baul’s summary."))
    );
  }

  function wireLetter(main) {
    var all = farms();
    var st = main.querySelector("[data-hp-farm-st]");
    var q = main.querySelector("[data-hp-farm-q]");
    var ul = main.querySelector("[data-hp-farms]");
    var count = main.querySelector("[data-hp-farm-count]");
    function paint() {
      var s = st.value;
      var term = q.value.trim().toLowerCase();
      var rows = all.filter(function (f) { return (!s || f[1] === s) && (!term || f[0].toLowerCase().indexOf(term) >= 0); });
      count.textContent = rows.length ? (s ? L.STATES[s] + ": " : "") + rows.length + (rows.length === 1 ? " farm" : " farms") : "No farm matches that search.";
      ul.innerHTML = rows.map(function (f) { return "<li>" + esc(f[0]) + " <small>" + esc(f[1]) + "</small></li>"; }).join("");
    }
    st.addEventListener("change", paint);
    q.addEventListener("input", paint);
    paint();
  }

  /* ---------- tell your story ---------- */

  var QUESTIONS = [
    "Who are you, and where do you live?",
    "What do hemp products mean in your life, your work, or your family?",
    "What happens to you if they become illegal on December 11?",
    "What do you want your members of Congress to do?",
  ];
  var clips = [];

  function storyPage() {
    return page("story", "Share your voice", "Numbers make the case. People make it real.",
      "Jobs, dollars, and statutes only go so far. What moves a vote is a customer, a farmer, a veteran, a shop owner, or a parent on camera, telling the truth about what hemp means in their life. Four questions, on your phone, no script and no crew.",
      block("Three steps", '<ol class="hemp-steps">' +
        "<li><b>Record your answers.</b> Four short questions appear below. Talk to your phone like you’re talking to a friend. Real beats polished.</li>" +
        "<li><b>Say who you are.</b> Your first name, your state, and how hemp touches your life. That’s what makes it count to the office that sees it.</li>" +
        "<li><b>Share it yourself.</b> Download the clip, post it, send it to your members’ offices, and tag Channel Baul.</li></ol>") +
      block("Record your story",
        '<div class="hemp-rec" data-hp-rec>' +
          '<p class="hemp-rec-q" aria-live="polite"><span data-hp-q-n>Question 1 of 4</span><b data-hp-q>' + esc(QUESTIONS[0]) + "</b></p>" +
          '<video class="hemp-rec-view" data-hp-preview playsinline muted aria-label="Camera preview"></video>' +
          '<p class="hemp-rec-state" data-hp-rec-state role="status">Camera is off.</p>' +
          '<div class="row">' +
            '<button type="button" class="btn" data-hp-cam>Turn on camera</button>' +
            '<button type="button" class="btn" data-hp-rec-go disabled>Record answer</button>' +
            '<button type="button" class="btn ghost" data-hp-rec-stop disabled>Stop</button>' +
            '<button type="button" class="btn ghost" data-hp-q-prev>Previous question</button>' +
            '<button type="button" class="btn ghost" data-hp-q-next>Next question</button>' +
          "</div>" +
          '<label class="hemp-field hemp-file"><span>Or pick a video you already recorded</span><input type="file" accept="video/*,audio/*" data-hp-file /></label>' +
          '<p class="hemp-fine"><b>Your clip stays on this device.</b> Nothing is uploaded. Channel Baul never receives it unless you post it yourself.</p>' +
          '<div class="hemp-clips-list" data-hp-clips></div>' +
        "</div>") +
      block("The four questions", list(QUESTIONS, "ol")) +
      block("Share it",
        p("Post your clip where your members of Congress and their staff will see it. Tag them, tag Channel Baul, and use #KeepHempLegal.") +
        '<div class="row">' + out(YT, "YouTube @ChannelBaul420", "btn ghost") + out(IG, "Instagram @baul_international", "btn ghost") + out("#hemp/media", "Captions and graphics", "btn ghost") + "</div>" +
        p("Send it to your members’ offices too: post it publicly and paste the link into each office’s contact form, which you can find with the call tool.") +
        '<div class="row">' + out("#hemp/call", "Find your members’ offices", "btn ghost") + "</div>" +
        p("You can also put a clip on your Channel Baul Wall with “Post to my Wall” under each recording. The Wall lives in this browser, so that keeps it on your device too.")) +
      block("Tips for a good clip", list([
        "Hold the phone at eye level, with light in front of you, not behind.",
        "Find a quiet spot. A closet full of clothes makes a great sound booth.",
        "Keep each answer to 20 to 40 seconds. Mess up? Record that question again.",
        "Say your state out loud. Offices listen hardest to their own constituents.",
        "Don’t make medical claims. Say what you’ve experienced, in your own words.",
      ])) +
      block("Questions, answered", '<div class="hemp-faq">' + [
        ["Who can take part?", "Any adult 21 or older affected by hemp policy: consumers, farmers, shop owners and workers, veterans, caregivers."],
        ["Where does my video go?", "Nowhere, unless you send it. It is recorded and kept in your browser. You choose whether to download it, post it, put it on your Wall, or delete it."],
        ["Who owns it?", "You do. Channel Baul doesn’t collect, edit, or license your recording."],
        ["What if my browser can’t record?", "Use the file picker to choose a video from your camera roll, or record with your phone’s camera app and post it from there."],
      ].map(function (r) { return "<details><summary>" + esc(r[0]) + "</summary><p>" + esc(r[1]) + "</p></details>"; }).join("") + "</div>")
    );
  }

  function pickMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    var opts = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
    for (var i = 0; i < opts.length; i++) if (MediaRecorder.isTypeSupported(opts[i])) return opts[i];
    return "";
  }

  function wireStory(main) {
    var root = main.querySelector("[data-hp-rec]");
    var view = root.querySelector("[data-hp-preview]");
    var stateEl = root.querySelector("[data-hp-rec-state]");
    var camBtn = root.querySelector("[data-hp-cam]");
    var goBtn = root.querySelector("[data-hp-rec-go]");
    var stopBtn = root.querySelector("[data-hp-rec-stop]");
    var box = root.querySelector("[data-hp-clips]");
    var qi = 0;
    var stream = null;
    var rec = null;
    var chunks = [];

    function setQ(i) {
      qi = (i + QUESTIONS.length) % QUESTIONS.length;
      root.querySelector("[data-hp-q-n]").textContent = "Question " + (qi + 1) + " of " + QUESTIONS.length;
      root.querySelector("[data-hp-q]").textContent = QUESTIONS[qi];
    }

    function stopStream() {
      if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
      stream = null;
    }

    function paintClips() {
      box.innerHTML = clips.map(function (c, i) {
        return '<article class="hemp-clip"><h4>' + esc(c.label) + "</h4>" +
          (/^audio/.test(c.type) ? '<audio controls src="' + c.url + '"></audio>' : '<video controls playsinline src="' + c.url + '"></video>') +
          '<div class="row"><a class="btn" href="' + c.url + '" download="' + esc(c.file) + '">Download</a>' +
          '<button type="button" class="btn ghost" data-hp-clip-share="' + i + '">Share</button>' +
          (/^video/.test(c.type) && window.CBWallUpload ? '<button type="button" class="btn ghost" data-hp-clip-wall="' + i + '">Post to my Wall</button>' : "") +
          '<button type="button" class="btn ghost" data-hp-clip-del="' + i + '">Delete</button></div></article>';
      }).join("");
    }

    function addClip(blob, label, name) {
      clips.push({ blob: blob, url: URL.createObjectURL(blob), type: blob.type || "video/webm", label: label, file: name });
      paintClips();
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      camBtn.disabled = true;
      stateEl.textContent = "This browser can’t record here. Use the file picker below, or record with your camera app.";
    }

    camBtn.addEventListener("click", function () {
      if (stream) {
        stopStream();
        view.srcObject = null;
        camBtn.textContent = "Turn on camera";
        goBtn.disabled = true;
        stateEl.textContent = "Camera is off.";
        return;
      }
      stateEl.textContent = "Asking for your camera and microphone…";
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: true }).then(function (s) {
        if (!view.isConnected) return s.getTracks().forEach(function (tr) { tr.stop(); });
        stream = s;
        view.srcObject = s;
        view.play().catch(function () {});
        camBtn.textContent = "Turn off camera";
        goBtn.disabled = false;
        stateEl.textContent = "Camera is on. Read the question, then tap Record answer.";
      }).catch(function () {
        stateEl.textContent = "No camera access. Allow it in your browser settings, or use the file picker below.";
      });
    });

    goBtn.addEventListener("click", function () {
      if (!stream) return;
      var mime = pickMime();
      try {
        rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      } catch (e) {
        stateEl.textContent = "Recording failed to start. Use the file picker below.";
        return;
      }
      chunks = [];
      var q = qi;
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        var type = rec.mimeType || mime || "video/webm";
        var blob = new Blob(chunks, { type: type.split(";")[0] });
        var ext = /mp4/.test(type) ? "mp4" : "webm";
        addClip(blob, "Question " + (q + 1) + ": " + QUESTIONS[q], "channel-baul-hemp-story-q" + (q + 1) + "." + ext);
        stateEl.textContent = "Saved on this device. Next question when you’re ready.";
        goBtn.disabled = !stream;
        stopBtn.disabled = true;
      };
      rec.start();
      goBtn.disabled = true;
      stopBtn.disabled = false;
      stateEl.textContent = "Recording question " + (q + 1) + "…";
    });

    stopBtn.addEventListener("click", function () {
      if (rec && rec.state !== "inactive") rec.stop();
    });
    root.querySelector("[data-hp-q-prev]").addEventListener("click", function () { setQ(qi - 1); });
    root.querySelector("[data-hp-q-next]").addEventListener("click", function () { setQ(qi + 1); });
    root.querySelector("[data-hp-file]").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      addClip(f, "Your video: " + f.name, f.name);
      e.target.value = "";
    });

    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-hp-clip-share],[data-hp-clip-wall],[data-hp-clip-del]");
      if (!b) return;
      var i = +(b.getAttribute("data-hp-clip-share") || b.getAttribute("data-hp-clip-wall") || b.getAttribute("data-hp-clip-del"));
      var c = clips[i];
      if (!c) return;
      if (b.hasAttribute("data-hp-clip-del")) {
        URL.revokeObjectURL(c.url);
        clips.splice(i, 1);
        return paintClips();
      }
      var file = c.blob instanceof File ? c.blob : new File([c.blob], c.file, { type: c.type });
      if (b.hasAttribute("data-hp-clip-wall")) {
        window.CBWallUpload(file, "My hemp story", "#KeepHempLegal " + c.label);
        return;
      }
      var data = { files: [file], title: "My hemp story", text: "Keep hemp legal. #KeepHempLegal @ChannelBaul420" };
      if (navigator.canShare && navigator.canShare(data)) {
        navigator.share(data).catch(function () {});
      } else if (typeof toast === "function") {
        toast("Sharing files isn’t supported here. Download the clip, then post it.");
      }
    });

    paintClips();
    window.addEventListener("hashchange", function off() {
      window.removeEventListener("hashchange", off);
      if (rec && rec.state !== "inactive") rec.stop();
      stopStream();
    });
  }

  /* ---------- letter to the editor ---------- */

  var ROLES = [
    ["customer", "someone who buys hemp products"],
    ["shop", "a hemp shop owner"],
    ["worker", "someone who works in the hemp industry"],
    ["farmer", "a hemp farmer"],
    ["veteran", "a veteran"],
    ["parent", "a parent"],
    ["neighbor", "a concerned neighbor"],
  ];
  var OPENINGS = [
    "On Friday, December 11, a change to federal law will make most hemp products in {city} illegal overnight, and Congress still hasn’t written the rules that should replace it.",
    "I’m writing as {role} in {city}, because something most of my neighbors haven’t heard about is about to hit our community.",
    "Congress has until Friday, December 11, to decide whether hemp stays legal, and the people it affects deserve a say.",
  ];
  var TIES = [
    ["", "No tie to the hemp industry"],
    ["I own or manage a hemp business.", "I own or manage a hemp business"],
    ["I work for a hemp business.", "I work for a hemp business"],
    ["I grow hemp.", "I grow hemp"],
  ];
  var ed = { role: "customer", paper: "", zip: "", story: "", open: 0, tie: "", name: "", city: "", members: null, edited: false };

  function edLetter() {
    var role = (ROLES.filter(function (r) { return r[0] === ed.role; })[0] || ROLES[0])[1];
    var city = ed.city.trim() || "[your city]";
    var open = OPENINGS[ed.open].replace("{city}", city.split(",")[0]).replace("{role}", role);
    var who = membersLine(ed.members) || "[your Representative and Senators]";
    return [
      "To the editor" + (ed.paper.trim() ? " of " + ed.paper.trim() : "") + ":",
      open,
      ed.story.trim() || "[Your story: two to four sentences about what hemp means to you.]",
      "The new federal definition of hemp in Section 781 of P.L. 119-37 caps every finished hemp product at 0.4 milligrams of total THC per container, not per serving. That rules out nearly every full-spectrum product sold legally since the 2018 Farm Bill, no matter how carefully it is tested or labeled. Licensed hemp farms in all 50 states have asked Congress to replace the ban with real rules.",
      "Regulation works: sales only to adults 21 and older, independent lab testing, child-resistant packaging, and honest labels. A ban protects no one. It just hands the market to sellers who follow no rules at all.",
      "I urge " + who + " to keep hemp legal in the year-end funding bill and to say so to their party’s leaders this week.",
      ed.tie ? "Disclosure: " + ed.tie : "",
      (ed.name.trim() || "[Your name]") + "\n" + city,
    ].filter(Boolean).join("\n\n");
  }

  function writePage() {
    return page("write", "Write to your paper", "A letter to the editor, in your own words",
      "Local papers still get read in congressional offices: staff clip letters that name their boss. Answer a few questions, pick an opening, and make the letter yours. Papers usually want 200 to 250 words.",
      block("Build your letter",
        '<form class="hemp-form" data-hp-ed novalidate>' +
        '<h3 class="hemp-sub">1. Who are you writing as?</h3><div class="hemp-find"><label class="hemp-field"><span>I am</span><select name="role">' +
          ROLES.map(function (r) { return '<option value="' + r[0] + '">' + esc(r[1].charAt(0).toUpperCase() + r[1].slice(1)) + "</option>"; }).join("") + "</select></label></div>" +
        '<h3 class="hemp-sub">2. Your paper and your members</h3><div class="hemp-find">' +
          field("Newspaper", 'type="text" name="paper" placeholder="e.g. your local daily"') +
          field("Your ZIP code (fills in your members)", 'type="text" name="zip" inputmode="numeric" maxlength="5" autocomplete="postal-code" value="' + esc(call.zip) + '"') + "</div>" +
        '<p class="hemp-call-note" data-hp-ed-who aria-live="polite"></p>' +
        '<h3 class="hemp-sub">3. Your story</h3>' + field("Two to four sentences", 'name="story" rows="4" placeholder="What do hemp products mean to you, your work, or your family?"', "textarea") +
        '<h3 class="hemp-sub">4. Pick an opening</h3><div class="hemp-radios">' +
          OPENINGS.map(function (o, i) { return '<label><input type="radio" name="open" value="' + i + '"' + (i === 0 ? " checked" : "") + " /> <span>" + esc(o.replace("{city}", "[your city]").replace("{role}", "[who you are]")) + "</span></label>"; }).join("") + "</div>" +
        '<h3 class="hemp-sub">5. Any tie to the hemp industry?</h3><div class="hemp-find"><label class="hemp-field"><span>Disclosure</span><select name="tie">' +
          TIES.map(function (r) { return '<option value="' + esc(r[0]) + '">' + esc(r[1]) + "</option>"; }).join("") + "</select></label></div>" +
          '<p class="hemp-fine">Many papers require you to say so. It’s added to the end of your letter.</p>' +
        '<h3 class="hemp-sub">6. Sign it</h3><div class="hemp-find">' +
          field("Full name", 'type="text" name="name" autocomplete="name" value="' + esc(call.name) + '"') +
          field("City and state", 'type="text" name="city" autocomplete="address-level2" value="' + esc(call.city) + '"') + "</div>" +
        "</form>") +
      block("Your letter",
        p("Edit anything. Papers reject letters that match other letters, so change the wording until it sounds like you.") +
        '<textarea class="hemp-out" data-hp-ed-out rows="16" aria-label="Your letter"></textarea>' +
        '<p class="hemp-count" data-hp-ed-count aria-live="polite"></p>' +
        '<div class="row"><button type="button" class="btn" data-hp-ed-copy>Copy letter</button><button type="button" class="btn ghost" data-hp-ed-reset>Start over from my answers</button></div>' +
        p("To send it: most papers take letters through a web form or a letters email address on their opinion page. Include your phone number and home address for the editor only; papers call to confirm you wrote it and publish just your name and town. Everything here stays in your browser.")) +
      block("Tips editors like", list([
        "Lead with your own story. It’s the one thing no other letter has.",
        "Stay under the paper’s word limit, usually 200 to 250 words.",
        "Name your members of Congress. That’s what gets the letter clipped for their office.",
        "Send to one paper at a time, and wait a week before trying another.",
      ]))
    );
  }

  function wireWrite(main) {
    var form = main.querySelector("[data-hp-ed]");
    var f = form.elements;
    var outEl = main.querySelector("[data-hp-ed-out]");
    var count = main.querySelector("[data-hp-ed-count]");
    var who = main.querySelector("[data-hp-ed-who]");
    function countPaint() {
      var n = words(outEl.value);
      count.textContent = n + " words" + (n < 200 ? ". Aim for 200 to 250." : n > 250 ? ". Most papers want 250 or fewer; trim a little." : ". Right in range.");
      count.classList.toggle("is-ok", n >= 200 && n <= 250);
    }
    function regen() {
      if (!ed.edited) outEl.value = edLetter();
      countPaint();
    }
    function lookup() {
      if (!/^\d{5}$/.test(ed.zip)) {
        ed.members = null;
        who.textContent = "";
        return regen();
      }
      who.textContent = "Looking up your members…";
      membersFor(ed.zip).then(function (m) {
        ed.members = m;
        var line = membersLine(m);
        who.textContent = line ? "Your members: " + line + "." : "We couldn’t match that ZIP. Add your members’ names by hand.";
        regen();
      }).catch(function () {
        who.textContent = "Couldn’t load the directory. Add your members’ names by hand.";
      });
    }
    function read() {
      ed.role = f.namedItem("role").value;
      ed.paper = f.namedItem("paper").value;
      ed.story = f.namedItem("story").value;
      ed.open = +(form.querySelector('input[name="open"]:checked') || { value: 0 }).value;
      ed.tie = f.namedItem("tie").value;
      ed.name = f.namedItem("name").value;
      ed.city = f.namedItem("city").value;
      var zipEl = f.namedItem("zip");
      var z = zipEl.value.replace(/\D/g, "").slice(0, 5);
      if (z !== zipEl.value) zipEl.value = z;
      if (z !== ed.zip) {
        ed.zip = z;
        return lookup();
      }
      regen();
    }
    form.addEventListener("input", read);
    form.addEventListener("change", read);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    outEl.addEventListener("input", function () {
      ed.edited = true;
      countPaint();
    });
    main.querySelector("[data-hp-ed-reset]").addEventListener("click", function () {
      ed.edited = false;
      regen();
    });
    main.querySelector("[data-hp-ed-copy]").addEventListener("click", function () {
      L.copyText(outEl.value, "Letter copied.");
    });
    ed.edited = false;
    ed.zip = "";
    read();
  }

  /* ---------- email your customers ---------- */

  var CUST_SUBJECT = "Congress decides by Friday. Can you give hemp 2 minutes?";

  function custEmail(name, store) {
    var s = store.trim() || "[store name]";
    return "Hi friends,\n\n" +
      "On Friday, December 11, a federal law is set to take effect that would make most hemp products illegal. It limits every hemp product to 0.4 milligrams of THC per container, which rules out most full-spectrum CBD and much of what we carry at " + s + ".\n\n" +
      "We’re for sensible rules: sales only to adults 21 and over, independent lab testing, and honest labels. What a shop like ours can’t survive is a ban.\n\n" +
      "Congress needs to hear from the people this affects, and that’s you. Two things you can do today:\n\n" +
      "1. Call your Representative and both Senators. Ask them to keep hemp legal in the year-end funding bill and to tell their party’s leader this week. It takes about two minutes, and this page gives you the numbers and what to say:\n" + SITE + "#hemp/call\n\n" +
      "2. Tell your story. Why do these products matter to you?\n" + SITE + "#hemp/story\n\n" +
      "Then forward this to one person who would do the same. Thank you for standing with us.\n\n" +
      (name.trim() || "[your name]") + "\n" + s;
  }

  function customersPage() {
    return page("customers", "For hemp shop owners", "Send this to your customers",
      "Congress is writing the year-end funding bill now, and calls from real customers move members. Here’s a ready-made email for your store’s list. Add your name, copy it, and send it from the email tool you already use.",
      block("1. Add your details",
        '<div class="hemp-find">' + field("Your name", 'type="text" data-hp-cu-name autocomplete="name"') + field("Store name", 'type="text" data-hp-cu-store autocomplete="organization"') + "</div>" +
        '<p class="hemp-fine">Nothing you type here is saved or sent anywhere.</p>') +
      block("2. Copy the subject line",
        '<p class="hemp-big">' + esc(CUST_SUBJECT) + "</p>" +
        '<div class="row"><button type="button" class="btn" data-hp-cu-copy="subject">Copy the subject line</button></div>') +
      block("3. Copy the email",
        '<pre class="hemp-pre" data-hp-cu-out>' + esc(custEmail("", "")) + "</pre>" +
        '<div class="row"><button type="button" class="btn" data-hp-cu-copy="email">Copy the email</button></div>' +
        p("Plain text works in every email tool, including Klaviyo, Mailchimp, and Constant Contact. Want a header picture? Make one in the media toolkit.") +
        '<div class="row">' + out("#hemp/media", "Get a header graphic", "btn ghost") + "</div>") +
      block("4. Send it", list([
        "Send yourself a test first and tap both links.",
        "Send it to your whole customer list as soon as you can. The deadline is Friday, December 11.",
        "Send it from the name your customers know: your store’s.",
        "Your email tool adds its own unsubscribe link.",
      ]))
    );
  }

  function wireCustomers(main) {
    var n = main.querySelector("[data-hp-cu-name]");
    var s = main.querySelector("[data-hp-cu-store]");
    var o = main.querySelector("[data-hp-cu-out]");
    function paint() { o.textContent = custEmail(n.value, s.value); }
    n.addEventListener("input", paint);
    s.addEventListener("input", paint);
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-hp-cu-copy]");
      if (!b) return;
      if (b.getAttribute("data-hp-cu-copy") === "subject") L.copyText(CUST_SUBJECT, "Subject copied.");
      else L.copyText(custEmail(n.value, s.value), "Email copied.");
    });
  }

  /* ---------- media toolkit ---------- */

  var CAPTIONS = [
    ["X", "The federal hemp cap hits Friday, Dec 11: 0.4 mg THC per container, not per serving. That’s a ban. I called my Representative and both Senators. Takes 2 minutes: channelbaul.com/#hemp/call #KeepHempLegal"],
    ["Instagram", "On Friday, December 11, a new federal rule caps every hemp product at 0.4 mg of total THC per container. Not per serving. Per container. 240 licensed hemp farms in all 50 states asked Congress for rules instead of a ban.\n\nI called my Representative and both Senators and asked them to keep hemp legal in the year-end funding bill. You can too, in two minutes: channelbaul.com/#hemp/call\n\nRegulate it. Don’t eliminate it.\n\n#KeepHempLegal #Hemp #CBD #Congress @baul_international"],
    ["Facebook", "If you use CBD or any hemp product, this affects you. On Friday, December 11, a new federal definition caps hemp products at 0.4 mg of total THC per container, which rules out nearly every full-spectrum product sold since 2018.\n\nCongress can fix it in the year-end funding bill. Call your Representative and both Senators. This page finds them from your ZIP code and gives you a short script: https://channelbaul.com/#hemp/call\n\nRegulate it. Don’t eliminate it. #KeepHempLegal"],
    ["TikTok", "POV: your CBD becomes illegal Friday. 0.4 mg THC per container is the new federal cap. Call Congress in 2 min, link in bio. #KeepHempLegal #hemp #cbd #fyp"],
  ];
  var DESIGNS = [
    { id: "keep", big: "KEEP HEMP LEGAL.", sub: "Call Congress before Friday, December 11." },
    { id: "cap", big: "0.4 MG", sub: "Total THC allowed per container. Not per serving. That’s a ban." },
    { id: "dec11", big: "DEC 11", sub: "The day the federal hemp cap hits. Call your Representative and both Senators." },
    { id: "farms", big: "240 FARMS. 50 STATES.", sub: "Licensed hemp farmers told Congress: regulate it, don’t eliminate it." },
    { id: "regulate", big: "REGULATE IT. DON’T ELIMINATE IT.", sub: "21+ sales. Lab testing. Honest labels. Child-safe packaging." },
    { id: "called", big: "I CALLED CONGRESS.", sub: "Did you? It takes two minutes." },
    { id: "thanks", big: "THANK YOU FOR LISTENING.", sub: "To my members of Congress: keep hemp legal in the funding bill." },
  ];
  var SIZES = [["square", "Square 1:1", 1080, 1080], ["post", "Post 4:5", 1080, 1350], ["story", "Story 9:16", 1080, 1920]];
  var gfx = { design: "keep", size: "square", photo: null };

  function mediaPage() {
    return page("media", "Media toolkit", "Print it. Post it. Share it.",
      "Everything you need to speak up for legal hemp online: captions you can copy, and Channel Baul graphics you can make and download right here. Free, and updated as the fight moves.",
      block("Make a graphic",
        '<div class="hemp-gfx">' +
          '<div class="hemp-gfx-controls">' +
            '<h3 class="hemp-sub">1. Pick a design</h3><div class="hemp-chips" role="group" aria-label="Design">' +
              DESIGNS.map(function (d) { return '<button type="button" class="btn ghost" data-hp-design="' + d.id + '" aria-pressed="' + (d.id === gfx.design) + '">' + esc(d.big) + "</button>"; }).join("") + "</div>" +
            '<h3 class="hemp-sub">2. Pick a size</h3><div class="hemp-chips" role="group" aria-label="Size">' +
              SIZES.map(function (s) { return '<button type="button" class="btn ghost" data-hp-size="' + s[0] + '" aria-pressed="' + (s[0] === gfx.size) + '">' + esc(s[1]) + "</button>"; }).join("") + "</div>" +
            '<h3 class="hemp-sub">3. Your photo (optional)</h3>' +
            '<label class="hemp-field hemp-file"><span>Use my photo as the background</span><input type="file" accept="image/*" data-hp-photo /></label>' +
            '<div class="row"><button type="button" class="btn ghost" data-hp-photo-clear>Use the plain background</button></div>' +
            '<p class="hemp-fine">Your photo never leaves your device.</p>' +
            '<h3 class="hemp-sub">4. Save</h3><div class="row"><button type="button" class="btn" data-hp-gfx-save>Download image</button></div>' +
          "</div>" +
          '<div class="hemp-gfx-view"><canvas data-hp-canvas width="1080" height="1080" role="img" aria-label="Preview of your Channel Baul graphic"></canvas></div>' +
        "</div>") +
      block("Copy a caption",
        '<div class="hemp-caps">' + CAPTIONS.map(function (c, i) {
          return '<article class="hemp-cap"><h3>' + esc(c[0]) + "</h3>" + '<pre class="hemp-pre">' + esc(c[1]) + "</pre>" +
            '<div class="row"><button type="button" class="btn" data-hp-cap="' + i + '">Copy ' + esc(c[0]) + " caption</button></div></article>";
        }).join("") + "</div>" +
        p("Hashtags: #KeepHempLegal #RegulateDontEliminate #Hemp #CBD. Tag your Representative and Senators, and tag Channel Baul: @ChannelBaul420 on YouTube, @baul_international on Instagram.")) +
      block("Print it", p("Printing a sign for your counter or a rally? Make the Story-size graphic, download it, and print it on letter paper. Add a handwritten line about why you care."))
    );
  }

  var logoImg = null;

  function wrap(ctx, text, maxW) {
    var parts = text.split(" ");
    var lines = [];
    var line = "";
    parts.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function draw(canvas) {
    var size = SIZES.filter(function (s) { return s[0] === gfx.size; })[0];
    var d = DESIGNS.filter(function (x) { return x.id === gfx.design; })[0];
    var W = size[2];
    var H = size[3];
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");
    var Y = "#ffe500";
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
    if (gfx.photo) {
      var img = gfx.photo;
      var k = Math.max(W / img.width, H / img.height);
      ctx.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
      ctx.fillStyle = "rgba(0,0,0,0.62)";
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.save();
      ctx.globalAlpha = 0.07;
      ctx.fillStyle = Y;
      for (var i = -H; i < W; i += 120) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 40, 0);
        ctx.lineTo(i + 40 + H, H);
        ctx.lineTo(i + H, H);
        ctx.fill();
      }
      ctx.restore();
    }
    var pad = 72;
    ctx.strokeStyle = Y;
    ctx.lineWidth = 16;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    var top = pad + 10;
    if (logoImg && logoImg.complete && logoImg.naturalWidth) {
      ctx.drawImage(logoImg, pad, top, 110, 110);
      ctx.lineWidth = 6;
      ctx.strokeRect(pad, top, 110, 110);
    }
    ctx.fillStyle = Y;
    ctx.font = "800 44px Inter, Arial, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("CHANNEL BAUL", pad + 136, top + 55);
    var maxW = W - pad * 2;
    var bigSize = W * (d.big.length > 16 ? 0.13 : 0.2);
    ctx.font = bigSize + "px Anton, Impact, sans-serif";
    var bigLines = wrap(ctx, d.big, maxW);
    while (bigLines.length * bigSize * 1.02 > H * 0.42 && bigSize > 60) {
      bigSize -= 6;
      ctx.font = bigSize + "px Anton, Impact, sans-serif";
      bigLines = wrap(ctx, d.big, maxW);
    }
    var subFont = "700 " + Math.round(W * 0.045) + "px Inter, Arial, sans-serif";
    ctx.font = subFont;
    var subLines = wrap(ctx, d.sub, maxW);
    var blockH = bigLines.length * bigSize * 1.02 + 40 + subLines.length * W * 0.06;
    var y = Math.max(top + 180, (H - blockH) / 2);
    ctx.textBaseline = "top";
    ctx.fillStyle = Y;
    ctx.font = bigSize + "px Anton, Impact, sans-serif";
    bigLines.forEach(function (l) {
      ctx.fillText(l, pad, y);
      y += bigSize * 1.02;
    });
    y += 40;
    ctx.fillStyle = "#fff";
    ctx.font = subFont;
    subLines.forEach(function (l) {
      ctx.fillText(l, pad, y);
      y += W * 0.06;
    });
    ctx.fillStyle = Y;
    ctx.fillRect(24, H - 150, W - 48, 126);
    ctx.fillStyle = "#000";
    ctx.textBaseline = "middle";
    ctx.font = "800 " + Math.round(W * 0.04) + "px Inter, Arial, sans-serif";
    ctx.fillText("#KeepHempLegal · channelbaul.com/#hemp", pad, H - 87);
  }

  function wireMedia(main) {
    var canvas = main.querySelector("[data-hp-canvas]");
    function redraw() { if (canvas.isConnected) draw(canvas); }
    if (!logoImg) {
      logoImg = new Image();
      logoImg.src = "logo-small.jpg";
    }
    logoImg.onload = redraw;
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load("80px Anton"), document.fonts.load("800 40px Inter")]).then(redraw).catch(function () {});
    }
    redraw();
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-hp-design],[data-hp-size],[data-hp-cap],[data-hp-gfx-save],[data-hp-photo-clear]");
      if (!b) return;
      if (b.hasAttribute("data-hp-design")) {
        gfx.design = b.getAttribute("data-hp-design");
        main.querySelectorAll("[data-hp-design]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        return redraw();
      }
      if (b.hasAttribute("data-hp-size")) {
        gfx.size = b.getAttribute("data-hp-size");
        main.querySelectorAll("[data-hp-size]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        return redraw();
      }
      if (b.hasAttribute("data-hp-photo-clear")) {
        gfx.photo = null;
        return redraw();
      }
      if (b.hasAttribute("data-hp-cap")) return L.copyText(CAPTIONS[+b.getAttribute("data-hp-cap")][1], "Caption copied.");
      canvas.toBlob(function (blob) {
        if (!blob) return;
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "channel-baul-keep-hemp-legal-" + gfx.design + "-" + gfx.size + ".png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }, "image/png");
    });
    main.querySelector("[data-hp-photo]").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var img = new Image();
      img.onload = function () {
        gfx.photo = img;
        redraw();
      };
      img.src = URL.createObjectURL(f);
    });
  }

  /* ---------- fly-in ---------- */

  function flyInPage() {
    var over = Date.now() > Date.parse("2026-11-19T00:00:00-05:00");
    return page("fly-in", "Capitol Hill · November 17–18, 2026", "The hemp industry fly-in",
      "Hemp farmers, shop owners, veterans, seniors, parents, and patients traveled to Washington on November 17 and 18 to meet their members of Congress face to face, after an earlier trip to the Hill in September 2026.",
      block(over ? "That trip is over. The fight isn’t." : "Coming up",
        p(over
          ? "The November 17–18 fly-in has passed. You don’t need a plane ticket to be heard before December 11: a phone call to the same offices counts, and so does a letter in your local paper."
          : "The fly-in is November 17–18, 2026.") +
        '<div class="row">' + out("#hemp/call", "Call Congress") + out("#hemp/write", "Write to your paper", "btn ghost") + out("#hemp/media", "Make a post", "btn ghost") + "</div>") +
      block("Reach your members’ Washington offices", list([
        "Every Senator and Representative has an office in the Senate or House office buildings on Capitol Hill. The call tool lists each office and its direct phone number.",
        "The Capitol switchboard, (202) 224-3121, connects you to any office by name.",
        "Visiting D.C.? Call the office ahead and ask for a meeting with the member or the staffer who handles agriculture or health. Constituents get priority.",
      ]) + '<div class="row">' + out("#hemp/call", "Find your members’ offices") + "</div>") +
      block("Meeting your members back home", list([
        "Every member of Congress also has offices in your state or district. Ask the local office for a meeting.",
        "Bring one page: who you are, where you live, what hemp means to you, and the one thing you want them to do.",
        "Tell your own story first. Then ask: will you keep hemp legal in the year-end funding bill?",
        "Take a photo, post it, and thank them publicly. The media toolkit has a “Thank you for listening” graphic.",
      ]))
    );
  }

  /* ---------- hub ---------- */

  var HUB = [
    ["call", "Call your members", "Two minutes. ZIP code, tap to call, read the script."],
    ["petition", "Sign the petition", "Your name on the record against elimination, sent to your own members."],
    ["letter", "Back the farmers", "What 240 licensed hemp farms in all 50 states told Congress."],
    ["story", "Tell your story", "Four questions on your phone. Your clip stays on your device."],
    ["write", "Write to your paper", "A letter-to-the-editor builder that names your members."],
    ["customers", "Email your customers", "For hemp shop owners: a ready-made email for your list."],
    ["media", "Media toolkit", "Captions and Channel Baul graphics for every platform."],
    ["fly-in", "The hemp fly-in", "What happened on the Hill Nov 17–18, and how to reach your members’ offices."],
    ["news", "Hemp news", "This week in hemp policy, in plain language."],
    ["policy", "Where we stand", "Four rules, not a ban. What Congress should do."],
    ["faq", "FAQ", "Clear answers about December 11."],
    ["about", "About this campaign", "Who runs this page and how it works."],
  ];

  function hubPage() {
    return page("hub", "Before Friday, December 11", "Every way to help",
      "On Friday, December 11, a change to the federal definition of hemp takes effect before Congress has finished the rules. Pick one thing below, then call.",
      '<div class="hemp-acts hemp-hub">' + HUB.map(function (h, i) {
        return "<article><h3>" + esc(h[1]) + "</h3><p>" + esc(h[2]) + '</p><div class="row">' + out("#hemp/" + h[0], i === 0 ? "Call now" : "Open") + "</div></article>";
      }).join("") + "</div>"
    );
  }

  /* ---------- FAQ ---------- */

  var MORE_FAQ = [
    ["Why is hemp at risk right now?", "Two ways at once. Federally, Section 781 of P.L. 119-37 rewrites the definition of hemp on December 11. In the states, lawmakers keep proposing bans of their own. Both threaten family farms, small shops, and adults who buy tested products."],
    ["Who is affected?", "Hemp farmers, extractors, manufacturers, shop owners and their workers, and the adults who use hemp-derived products. That includes plenty of veterans, seniors, and patients."],
    ["How do rules protect people better than a ban?", "Age limits keep products away from kids. Lab testing catches contaminants and wrong labels. Child-resistant, honestly labeled packaging stops candy look-alikes. A ban removes the shops that follow those rules and leaves the market to sellers who don’t."],
    ["What about lab-made intoxicants like delta-8 or HHC?", "Products made with cannabinoids the plant can’t produce itself lost federal hemp status on November 12, 2026. We support banning lab-made intoxicants in plain words. The December 11 cap goes much further and reaches products made from the real plant."],
    ["Is there a grace period for products already on shelves?", "Not as the law is written. Reporting in November found no sell-through period, so shops are clearing inventory now. If you run a shop, talk to your own attorney."],
    ["Who enforces the cap?", "On paper, the FDA and the DEA. The Congressional Research Service has written that it is unclear if and how they will enforce it, and states are giving businesses different answers. Our news write-up has the details."],
    ["Where does Channel Baul stand on cannabis more broadly?", "Evidence first. Adults should be able to choose natural alternatives, and federal policy should reflect the science and what states with legal access have learned."],
  ];

  function faqPage() {
    return page("faq", "Clear answers, no spin", "Frequently asked questions",
      "About hemp, the December 11 deadline, and why we want regulation instead of elimination. Don’t see your question? Ask us on YouTube or Instagram.",
      '<div class="hemp-faq hemp-faq-page">' + L.FAQ.concat(MORE_FAQ).map(function (r) {
        return "<details><summary>" + esc(r[0]) + "</summary><p>" + esc(r[1]) + "</p></details>";
      }).join("") + "</div>" +
      '<div class="row hemp-more">' + out("#hemp/call", "Take action instead") + out(YT, "Ask on YouTube", "btn ghost") + out(IG, "Ask on Instagram", "btn ghost") + "</div>"
    );
  }

  /* ---------- policy ---------- */

  var PILLARS = [
    ["01", "Age limits", "21 and over.", "ID checked on every sale, in store and online.", ["Products restricted to adults 21 and older.", "Retail controls to prevent youth access.", "Restrictions on sales near schools and childcare facilities."]],
    ["02", "Testing", "Every batch.", "Independent lab results customers can look up.", ["Independent laboratory testing.", "Verification of cannabinoid content.", "Testing for heavy metals, pesticides, solvents, and contaminants.", "Good Manufacturing Practices."]],
    ["03", "Packaging", "Child-resistant.", "Honestly labeled, never a candy look-alike.", ["Clear ingredient disclosures.", "Serving size information.", "Warnings about age limits and other health considerations.", "Child-resistant packaging requirements."]],
    ["04", "Marketing", "Adults only.", "No kid appeal, no false claims.", ["No marketing aimed at anyone under 21.", "No cartoon characters or child-appealing packaging.", "No imitation of candy or snack brands.", "No unsupported health claims."]],
  ];
  var HISTORY = [
    ["Dec 20, 2018", "The Farm Bill", "Hemp is legalized federally and removed from the Controlled Substances Act, with a 0.3% delta-9 THC standard and interstate commerce allowed."],
    ["2019–2021", "The market grows", "USDA-licensed acreage grows from roughly 78,000 acres to more than 500,000, and a national hemp-derived cannabinoid industry appears."],
    ["2021–2025", "State by state", "Without a federal cannabinoid framework from FDA, states write their own rules, creating a patchwork."],
    ["Nov 10, 2025", "The Senate keeps the ban", "By 76 to 24, the Senate rejects an effort to protect the legal hemp definition."],
    ["Nov 12, 2025", "P.L. 119-37 is signed", "Section 781 swaps the delta-9 standard for total THC, adds a 0.4 mg per-container cap, and sets the effective date one year out."],
    ["Dec 18, 2025", "Executive order on cannabinoid research", "The order recognizes that hemp-derived cannabinoid products are widely used and directs agencies to expand research on CBD and other cannabinoids."],
    ["Apr 2026", "The President’s budget", "The FY 2027 budget appendix proposes language that would repeal Section 781."],
    ["Jun 24, 2026", "OMB asks Congress to act", "The OMB Director urges Congress to revise federal hemp rules consistent with Amendment 54 to H.R. 8646."],
    ["Aug 8, 2026", "Senate: 90 to 6", "The Senate passes H.R. 6500 with the hemp delay intact, hours after rejecting an attempt to strip it, 61 to 32."],
    ["Sep 1–2, 2026", "House: 370 to 48", "The House passes the Senate’s version of H.R. 6500 and the President signs it, moving most of Section 781 from November 12 to December 11, 2026."],
    ["Dec 11, 2026", "The deadline", "Unless Congress acts, the new federal hemp definition takes effect."],
  ];

  function policyPage() {
    return page("policy", "Where Channel Baul stands", "Regulate it. Don’t eliminate it.",
      "A common-sense federal framework for hemp-derived cannabinoid products: strong consumer protections, clear national standards, and legal access for adults.",
      block("Four rules. Not a ban.",
        p("Long before any deadline, the hemp industry asked Congress for four basic rules that protect kids and consumers and keep responsible businesses open. Washington wrote a ban instead.") +
        '<div class="hemp-pillars">' + PILLARS.map(function (r) {
          return "<article><span>" + esc(r[0]) + " · " + esc(r[1]) + "</span><h3>" + esc(r[2]) + "</h3><p>" + esc(r[3]) + "</p><details><summary>Read the rule</summary>" + list(r[4]) + "</details></article>";
        }).join("") + "</div>") +
      block("Regulation over prohibition",
        p("We support a federal framework that keeps lawful hemp-derived products on the market with strong consumer protections and clear national standards. Congress should keep the industrial hemp provisions and the product categories in Section 781 while fixing the hemp definition, and direct the FDA to set national standards for age limits, testing, labeling, packaging, manufacturing, and marketing.") +
        p("One national rulebook would give businesses certainty, protect consumers, end the patchwork of state rules, and let responsible companies keep investing and hiring in the United States.")) +
      block("What Congress should do", '<ol class="hemp-steps">' +
        "<li>Repeal the hemp definition and product exclusion provisions added by Section 781, while keeping the industrial hemp provisions.</li>" +
        "<li>Write a hemp definition modeled on Amendment 54 to H.R. 8646.</li>" +
        "<li>Direct the FDA to build a full federal regulatory framework for hemp-derived cannabinoid products.</li></ol>" +
        p("In the meantime, suspend the Section 781 hemp definition until those reforms are law and the FDA framework is in place.") +
        '<div class="row">' + out("#hemp/call", "Tell Congress") + "</div>") +
      block("Why Congress should act",
        '<ul class="hemp-stats hemp-stats-3">' +
          '<li class="hemp-stat"><span class="hemp-num">351,855</span><span class="hemp-stat-label">Jobs supported by the hemp-derived cannabinoid market</span></li>' +
          '<li class="hemp-stat"><span class="hemp-num">$13.9B</span><span class="hemp-stat-label">In wages paid across the industry</span></li>' +
          '<li class="hemp-stat"><span class="hemp-num">$38.7B</span><span class="hemp-stat-label">Estimated retail market</span></li>' +
        "</ul>" +
        p("If the restrictions take effect, more than 70% of businesses could close or relocate and more than 225,000 jobs could be lost. Industry participants name federal regulatory uncertainty as their biggest concern and back common-sense rules over prohibition.") +
        '<p class="hemp-fine">Source: <a href="' + L.WHITNEY + '" target="_blank" rel="noopener">Whitney Economics</a>, 2026 U.S. Hemp-Derived Cannabinoid National Survey. Elsewhere on this site, the $28B and 328,000 figures are industry estimates.</p>') +
      block("How we got here, 2018 to today", '<ol class="hemp-time">' + HISTORY.map(function (r) {
        return "<li><time>" + esc(r[0]) + "</time><h3>" + esc(r[1]) + "</h3><p>" + esc(r[2]) + "</p></li>";
      }).join("") + "</ol>" +
      '<p class="hemp-fine">Law and dates per the Congressional Research Service (<a href="' + L.CRS + '" target="_blank" rel="noopener">IF13136</a>, <a href="' + LSB + '" target="_blank" rel="noopener">LSB11496</a>) and <a href="https://www.congress.gov/bill/119th-congress/house-bill/6500" target="_blank" rel="noopener">H.R. 6500 on congress.gov</a>.</p>')
    );
  }

  /* ---------- about ---------- */

  function aboutPage() {
    return page("about", "About this campaign", "Channel Baul’s Keep Hemp Legal campaign",
      "Channel Baul covers cannabis, hemp, and psychedelics. When a federal rule threatened to make most hemp products illegal on December 11, 2026, we built this campaign so anyone can act on it in a couple of minutes.",
      block("The thirty-second version, for anyone who asks",
        '<p class="hemp-big">On December 11, a new federal rule caps every hemp product at 0.4 mg of THC per container, which wipes out most of the legal market. Congress can fix it in the year-end funding bill. Call your Representative and both Senators and ask them to keep hemp legal.</p>') +
      block("What’s here", '<div class="hemp-vs">' +
        '<div class="hemp-col yes"><h3>Tools that work on your device</h3>' + list(["A call tool that finds your members from your ZIP code", "A petition you sign and send to your own members", "Letter and email builders with copy buttons", "A story recorder and a graphics maker", "Plain-language news about the week in hemp policy"]) + "</div>" +
        '<div class="hemp-col no"><h3>What we are not</h3>' + list(["Not a lobby, trade group, or law firm", "Not collecting money: no donations, no memberships", "Not collecting your data: what you type stays in your browser", "Not legal advice", "Not selling hemp: the hemp shop items are unavailable"]) + "</div></div>") +
      block("Where our facts come from",
        p("Every number on these pages names its source: the text of Section 781 of P.L. 119-37 and the Congressional Research Service’s summaries of it, the Whitney Economics 2026 national survey, Gallup’s 2019 survey, USDA, the votes on H.R. 6500, and the letter from 240 licensed hemp farms to Congress dated December 3, 2026. Figures that come from the industry without an independent study are labeled as industry estimates. Members’ names and phone numbers come from senate.gov and clerk.house.gov; ZIP matching uses the U.S. Census Bureau’s district file.") +
        p("Our news pages are Channel Baul write-ups of public reporting and records, in our own words, naming the outlets and documents they rely on.")) +
      block("Talk to us",
        p("Questions, corrections, or a story to share? Reach Channel Baul on YouTube or Instagram.") +
        '<div class="row">' + out(YT, "YouTube @ChannelBaul420") + out(IG, "Instagram @baul_international", "btn ghost") + "</div>")
    );
  }

  /* ---------- news ---------- */

  var ARTICLES = {
    "farm-bill-2026": {
      dek: "The negotiated farm bill gives hemp growers real relief on testing, labs, and eligibility. It leaves the 0.4 mg per-container cap untouched, and that’s the part that hits Friday.",
      body: [
        "If you hoped this week’s farm bill would keep gummies, drinks, and tinctures on shelves after Friday, it won’t. It does help farmers, though, and it’s worth knowing how.",
        ["h", "What’s in it for growers"],
        "House and Senate Agriculture Committee leaders released the negotiated Farm, Food, and National Security Act of 2026 on Sunday, December 6. The House passed its own version on April 30 and the Senate Agriculture Committee advanced its version on September 16; Sunday’s text is the compromise.",
        "Hemp is Section 10005, “Hemp Production,” on pages 970 to 981 of the 1,370-page bill, according to a National Hemp Association statement published by Cannabis Business Times on December 8. Per the committee’s summary and that reporting, it would:",
        ["ul", [
          "Split growers into two tracks: industrial-hemp-only growers and everyone else.",
          "Let USDA, states, and tribes reduce or drop sampling and testing for industrial hemp growers.",
          "Count total THC, including THCA, in crop testing, with a 1% total THC threshold for negligent violations.",
          "Have USDA accredit hemp testing labs, working with the DEA.",
          "Let plans drop the 10-year ban on growers with a past felony drug conviction.",
        ]],
        ["h", "What it doesn’t do"],
        "The National Hemp Association itself said the reforms “do not extend, amend or otherwise resolve” the federal changes that take effect December 11. The farm bill governs the plant in the field. The December 11 change governs the product in your hand: the 0.4 mg total THC per-container cap described by the Congressional Research Service.",
        "At the counter, that difference is everything. Eric Stahl, who owns Modern Apotheca in Raleigh, told WRAL on December 5 that about 92% of what he sells legally today becomes federally illegal Friday. He has already closed the café next door.",
        ["h", "The bill that still matters"],
        "The farm bill hasn’t passed. Senators are trying to attach it to must-pass government funding legislation, possibly alongside a hemp extension, the Georgia Recorder reported December 7. That funding bill is the only vehicle left this week for shoppers, and for farmers who still need someone to sell to. As of Tuesday afternoon, no funding bill text with hemp language had surfaced.",
        "Our view: regulate the real plant, get lab-made synthetics off shelves, require 21+, testing, and honest labels. Tell your Senators and your Representative the funding bill has to carry a hemp extension.",
      ],
      sources: [["House Committee on Agriculture, negotiated farm bill release, Dec 6, 2026", "https://agriculture.house.gov/"], ["Cannabis Business Times, Dec 7 and Dec 8, 2026"], ["Congressional Research Service, LSB11496", LSB], ["WRAL, Dec 5, 2026"], ["Georgia Recorder, Dec 7, 2026"]],
    },
    "hemp-ban-week": {
      dek: "The cap lands Friday unless Congress acts in a funding bill it hasn’t released. Here’s the vote schedule and the four ways this week can end.",
      body: [
        "On Friday, December 11, every finished hemp cannabinoid product in America becomes subject to a new federal limit: 0.4 milligrams of total THC and similar cannabinoids, combined, per container. Government funding also runs out at 11:59 p.m. that night, and the package meant to keep the government open is the only realistic vehicle for a hemp fix.",
        ["h", "Nothing has to pass for Friday to happen"],
        "Congress rewrote the hemp definition in P.L. 119-37, the law that ended the November 2025 shutdown. One piece took effect on schedule November 12, 2026: products with cannabinoids the plant can’t make itself lost federal hemp status. The rest, including the cap, was pushed to December 11 by a stopgap law, P.L. 119-103, according to CRS. CRS defines the container as the innermost packaging touching the product. The cap is already law; stopping it takes a new one.",
        ["h", "The vehicle"],
        "Leaders plan to use H.R. 2913 as a shell for the funding package. Majority Leader John Thune filed cloture on the motion to proceed on December 3, and votes were set for 5:30 p.m. Eastern on Monday, December 7, per the Senate Press Gallery. Each cloture step needs 60 votes, then passage, then a House vote, all before Friday night.",
        "There was still no text Monday morning. Roll Call reported a dispute over Iran war spending as the biggest obstacle, and Politico reported that top lawmakers see the Republican split over hemp as a sleeper issue that could derail a deal.",
        ["h", "Four ways this week ends"],
        ["ul", [
          "Rules: Sens. Tim Sheehy and Amy Klobuchar’s revised Hemp Guardrails Act draft would set 21+, cap non-drink products at 5 mg per serving and 50 mg per container, cap single-serve drinks at 10 mg, ban delta-8, delta-10, and THC-O-acetate, and bar inhalables. It would have to ride the package.",
          "An extension: Sen. Rand Paul and Rep. James Comer asked the President in a December 4 letter to push for a one-year extension.",
          "A narrow carve-out: the White House is pushing to let certain hemp products stay on shelves, Politico reported. No language is public.",
          "Nothing: if the package leaves hemp out or fails, the cap takes effect Friday. At least 14 Senate Republicans have urged the President to enforce it, USA Today reported.",
        ]],
        "Whitney Economics estimates the cap could cut retail revenue by $28 billion and displace 225,000 jobs in an industry it sizes at $38 billion and about 350,000 jobs, as USA Today reported December 6. Those are industry estimates, not government counts.",
        "Rules are the real answer. An extension is the next best thing. A cliff hands the market to sellers who never followed the rules. Call your two Senators and your Representative this week.",
      ],
      sources: [["CRS, IF13136", L.CRS], ["CRS, LSB11496", LSB], ["H.R. 2913 on congress.gov", "https://www.congress.gov/bill/119th-congress/house-bill/2913"], ["Senate Press Gallery, Dec 3 and Dec 7, 2026"], ["Roll Call, Dec 3, 2026"], ["Politico, Dec 6, 2026"], ["USA Today, Dec 6, 2026"], ["Marijuana Moment, Dec 4, 2026"]],
    },
    "guardrails-redraft": {
      dek: "Sens. Sheehy and Klobuchar rewrote their hemp bill to replace the December 11 cap with dose limits, 21+ sales, and a ban on lab-made intoxicants. It’s a draft, and it can still change.",
      body: [
        "One week before the cap, a bipartisan alternative got more specific. On December 3, Sens. Tim Sheehy (R-Mont.) and Amy Klobuchar (D-Minn.) circulated a revised draft of the Hemp Guardrails Act, which Marijuana Moment published on December 4. It is a draft, not a filed bill.",
        ["h", "Dose limits you can read on a label"],
        "The original bill, introduced November 17 as S. 5736, already set a minimum age of 21, required U.S.-grown hemp, and banned delta-8, delta-10, and THC-O. The new draft adds caps by serving and by container:",
        ["ul", [
          "Single-serve drinks: up to 750 mL, no more than 10 mg per container.",
          "Multi-serve drinks: at least 750 mL, no more than 17 servings, no more than 5 mg per serving.",
          "Everything else: no more than 5 mg per serving and 50 mg per container.",
        ]],
        "For farmers it keeps the plant THC limit at 1% on a dry-weight basis, up from 0.3% under current law. Compare that with the December 11 cap, which has no serving size at all and no room for a single 5 mg gummy.",
        ["h", "What would stay legal, and what wouldn’t"],
        "Allowed forms include ingestibles, beverages, tinctures, sublingual products, capsules, tablets, and topicals. Sales under 21 would be illegal, and products would have to be grown, processed, packaged, and labeled in the U.S. Federal health regulators would have 180 days to write packaging, labeling, manufacturing, and testing rules. States could be stricter inside their borders but couldn’t block compliant products in transit. The draft also sets up a 12-month Medicare demonstration for people 65 and older.",
        "Banned: delta-8, delta-10, HHC, and THC-O-acetate with their isomers and analogs, plus any product meant to be inhaled. The original bill named raw floral hemp, smokable flower, and pre-rolls. For flower farmers and shops, that’s a real loss. But rules can be argued and improved; a ban can’t.",
        ["h", "Where it goes"],
        "S. 5736 was in the Senate HELP Committee with no action as of December 3, so the funding package is its only quick path. Opponents are organized: Sen. Pete Ricketts said he and Sen. Ted Budd are working on carve-outs for veterans and seniors and that, otherwise, these products should be banned from convenience stores.",
        "Tell your Senators and Representative to put real rules in the funding bill instead of letting the cap hit December 11.",
      ],
      sources: [["S. 5736 on congress.gov", "https://www.congress.gov/bill/119th-congress/senate-bill/5736"], ["Marijuana Moment, Dec 4, 2026"], ["Office of Sen. Tim Sheehy, Nov 17, 2026"], ["CRS, IF13136", L.CRS], ["Farm Policy News, University of Illinois, Dec 4, 2026"]],
    },
    "hhc-ruling": {
      dek: "A federal appeals court vacated the DEA’s rule listing HHC as Schedule I. The judges read the 2018 law and said they couldn’t say how the new one applies.",
      body: [
        "If you saw headlines about a court ruling on HHC this week, here’s what matters: nothing the court said stops the December 11 change.",
        ["h", "The decision"],
        "In Bluestar Operations v. DEA, No. 26-1691, decided December 2, 2026, the U.S. Court of Appeals for the Fourth Circuit vacated a DEA rule. Bluestar, a North Carolina company, makes products with HHC (hexahydrocannabinol). In May 2026 the DEA published a final rule, without notice and comment, that specifically listed HHC under Schedule I. According to the opinion, HHC products had been about 30% of Bluestar’s sales and it was left holding more than $2.5 million in unusable inventory.",
        "The panel split 2 to 1. Chief Judge Diaz wrote for himself and Judge Heytens that the rule contravenes the text of the Farm Bill. Their reasoning was narrow: under the 2018 law, the only line between hemp and marijuana is delta-9 THC concentration, so HHC products at or under 0.3% delta-9 THC were lawful hemp. Judge Quattlebaum dissented in part.",
        ["h", "What the court left open"],
        "The judges said plainly that they couldn’t tell how the amended definition treats these products, and noted that the new exclusion for cannabinoids synthesized outside the plant might squarely cover them. That exclusion is part of what takes effect December 11. Under Federal Rule of Appellate Procedure 40, any party may seek rehearing within 45 days when a federal agency is in the case.",
        ["h", "Why December 11 still applies"],
        "The ruling interprets a definition that is being replaced. Since November 12, products with cannabinoids the plant can’t naturally produce are no longer federal hemp. On December 11 the rest arrives: the exclusion for cannabinoids made outside the plant and the 0.4 mg per-container cap, which, as CRS describes it, covers final products whether lab-made or not.",
        "Henry Dailey, owner of HH Smoke Shop in Hoover, Alabama, told WBRC the cap would eliminate 100% of the hemp products he sells, even though Alabama already requires buyers to be 21 and products to be lab tested. His ask was a two-year extension and a crackdown on bad players.",
        "We don’t want HHC on hemp shelves either. Ban the lab-made stuff in plain words, and regulate the real plant. Only Congress can settle this, and it has until Friday.",
      ],
      sources: [["Bluestar Operations, LLC v. DEA, No. 26-1691 (4th Cir. Dec 2, 2026)", "https://www.ca4.uscourts.gov/opinions"], ["CRS, IF13136", L.CRS], ["CRS, LSB11496", LSB], ["Federal Rule of Appellate Procedure 40", "https://www.law.cornell.edu/rules/frap/rule_40"], ["WBRC, Dec 2, 2026"]],
    },
    "farmers-2027": {
      dek: "Growers from 13 states asked Congress for real rules, or a one- or two-year extension, before December 11, so they can order seed and talk to lenders.",
      body: [
        "A few weeks after December 11, hemp farmers start ordering seed for 2027. Right now, they can’t say whether anyone will buy what they grow.",
        "In a letter dated November 23, more than 60 growers from California, Colorado, Indiana, Kansas, Kentucky, Montana, North Carolina, Ohio, Oregon, South Carolina, Tennessee, Virginia, and Washington wrote to the leaders of the House and Senate Appropriations and Agriculture Committees. (This is a separate, earlier letter from the December 3 letter signed by 240 farms.)",
        ["h", "Their ask"],
        "First choice: real rules, through the bipartisan Hemp Guardrails Act (S. 5736). Fallback: a one- or two-year extension of current law so farmers can secure contracts, finance operations, and plant their 2027 crops. They spelled out the safeguards they want: sales only to adults 21 and older, packaging a parent can tell apart from candy at a glance, no copycat marketing aimed at kids, and FDA standards for testing, labeling, and manufacturing.",
        ["h", "Why a December vote decides a spring crop"],
        "The farmers wrote that by January 2027 many of them will be sitting down with lenders, and the first question will be who is going to buy the harvest. A processor buying CBD-rich hemp has to know it can extract the oil, sell it to a manufacturer, and get paid. Break the chain at the end and it breaks at the farm first. Meanwhile their 2026 crop is already in the barn, and final payment often comes months after harvest.",
        ["h", "The numbers"],
        "USDA’s National Agricultural Statistics Service, in a report released April 16, 2026, estimated that U.S. farmers harvested 16,880 acres of open-field floral hemp in 2025, worth $574 million. All outdoor hemp, counting fiber, grain, and seed, covered 43,707 harvested acres worth $646 million. The flower crop is where most of the money is, and it’s the part most tied to December 11.",
        "Congress has already used a funding law once to move the date, from November 12 to December 11. Government funding runs out again December 11. A few more weeks won’t get anyone through a spring. Tell your members to give farmers an answer.",
      ],
      sources: [["Letter from the Undersigned Hemp Farmers of America, Nov 23, 2026"], ["USDA NASS, National Hemp Report, Apr 16, 2026", "https://www.nass.usda.gov/"], ["CRS, IF13136", L.CRS], ["CRS, LSB11496", LSB], ["Spotlight on America, Dec 1, 2026"], ["The Fiscal Times, Dec 1, 2026"]],
    },
    "square-cutoff": {
      dek: "Square shut down a Pennsylvania hemp shop’s account weeks before the federal rules take effect. Payment cutoffs can close a shop as surely as a law.",
      body: [
        "Nicholas Martin is closing his hemp shop. Before the federal rules even took full effect, the company behind his card reader cut him off.",
        "On October 21, Square told Martin it would shut down his account on November 5 because of the federal changes, the Pittsburgh Post-Gazette reported November 28. The email said selling CBD and hemp-derived products would no longer be permitted on Square’s platform. Martin started Burnsville Hemp in Washington County, Pennsylvania, in 2020 and opened in 2021. “Five, six years later, it’s all for nothing,” he told the paper.",
        ["h", "Why processors are pulling out now"],
        "A Square spokesperson told the Post-Gazette the company began notifying affected sellers in August 2026 and is helping some update their catalogs so they can keep processing. For a shop that sells mostly hemp, there isn’t much left. The cutoff didn’t sort products by what’s in them, so a THC-free CBD product and an intoxicating one landed in the same bucket.",
        "The rules behind it come from P.L. 119-37, enacted November 12, 2025. Per CRS, a finished product over 0.4 mg of total THC and similar cannabinoids per container falls outside the hemp definition and would be regulated as marijuana under the Controlled Substances Act. The first step took effect November 12, 2026; the cap arrives December 11.",
        ["h", "At the counter"],
        "Around Pittsburgh, the Post-Gazette reports Hippie & French in Lawrenceville is closing too. Carter Utz, co-owner of Lawrenceville Hemp Co., expects 95% of her products to be unsellable on December 11, her own estimate for her own shelves. In South Carolina, sellers and customers told Fox Carolina on November 30 that shelves are already thinning.",
        "When a local shop goes cash-only or closes, demand doesn’t vanish. It moves to sellers nobody checks: no ID, no lab report.",
        ["h", "Banks need rules they can follow"],
        "It’s happened before. On December 3, 2019, the Federal Reserve, FDIC, FinCEN, and OCC, with the Conference of State Bank Supervisors, told banks they no longer had to file suspicious activity reports on a customer solely because it grows hemp legally. A rulebook tells a bank or a card processor what a compliant business looks like. Finished hemp products don’t have one yet; they have a cliff.",
        "If a bank, card processor, or shipper dropped your hemp business, lawmakers need specifics: the date, the email, what it cost. Tell your members, and record your story.",
      ],
      sources: [["Pittsburgh Post-Gazette, Nov 28, 2026"], ["CRS, IF13136", L.CRS], ["Fox Carolina, Nov 30, 2026"], ["Federal Reserve Board, joint statement on hemp-related businesses, Dec 3, 2019", "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20191203a.htm"], ["WGHN, Nov 30, 2026"]],
    },
    "damage-already": {
      dek: "The federal rules don’t fully take effect until December 11, but farms, brands, and shops are already cutting staff and clearing shelves.",
      body: [
        "Walk into a hemp shop this week and you may see clearance tags, thinner shelves, or a last-day-to-order sign. The cap isn’t here yet. The fallout is.",
        ["h", "Why shelves are changing early"],
        "Under P.L. 119-37, a finished product over 0.4 mg of total THC and similar cannabinoids per container loses federal hemp status on December 11, per CRS. As PolitiFact reported November 23, the law includes no sell-through period, so stock over the limit would have to come off shelves at once. Owners are clearing inventory now; one popular THC drink brand set a final shipping date of December 2.",
        ["h", "What businesses are reporting"],
        "These come from the businesses themselves, as told to reporters, not official counts:",
        ["ul", [
          "Angus Rittenburg, founder of the low-dose THC seltzer WYNK, told Agri-Pulse on November 25 he laid off 85% of his team ahead of the ban.",
          "Cornbread Hemp, a Kentucky company with more than 100 employees, boxed over 7,500 orders on a single Saturday, WHAS11 reported. Co-founder Jim Higdon called it the best day in company history, with less than two weeks left to keep it legal.",
          "Kentucky farmer Brian Furnish told Agri-Pulse his buyers have pretty much quit buying over the past two months.",
          "Mike Halsema of Halsema Hemp Farm told Agri-Pulse a straightforward ban would force the farm to close.",
        ]],
        "A record sales day with a federal cutoff days away isn’t a boom. It’s a countdown.",
        ["h", "What Congress is doing"],
        "Lawmakers returned with funding set to expire after December 11, according to CBS News reporting published by WGHN. The White House has proposed a stopgap through March 31 and asked Congress to protect access to some non-intoxicating CBD products; Rep. Rosa DeLauro reportedly prefers a shorter extension to February, and Sen. Tom Cotton opposes the CBD request.",
        "Josh Lardie, chief compliance officer at the retailer Apotheca, told WBTV the industry wants to work with lawmakers to remove bad actors. That’s the deal on the table: 21+, lab testing, honest labels, synthetics gone, and rules a shop can follow. If this is hitting your counter or your payroll, tell your members in your own words.",
      ],
      sources: [["CRS, IF13136", L.CRS], ["PolitiFact, Nov 23, 2026"], ["Agri-Pulse, Nov 25, 2026"], ["WBTV, Nov 26, 2026"], ["WHAS11, Nov 29, 2026"], ["CBS News via WGHN, Nov 30, 2026"]],
    },
    "carve-out": {
      dek: "Two senators pushing the ban now float exceptions for veterans and seniors. That leaves every other adult out, and it quietly concedes the case for rules.",
      body: [
        "If you’re a veteran or a senior, two of the senators pushing hardest for the December 11 cap now say you might get to keep buying hemp products. By their account, everyone else would not.",
        "Sen. Pete Ricketts of Nebraska told Bloomberg that he and Sen. Ted Budd of North Carolina are working on carve-outs for veterans and seniors, and that otherwise these products should be banned from convenience stores, Marijuana Moment reported November 27. There’s no bill text and no agreement.",
        ["h", "Who’s behind it"],
        "Both were among 14 Senate Republicans who signed a November 23 letter to the President, released by Budd’s office, calling a federal framework for intoxicating hemp “not a solution.” On manufactured THC, we agree: products with cannabinoids the plant can’t make lost federal hemp status on November 12, per CRS. Where we part ways is the real plant.",
        ["h", "Who a carve-out leaves out"],
        "Every other adult loses legal access on December 11, along with the shops that stock these products and the farms that grow them. And the basics are unanswered:",
        ["ul", ["Which products: CBD only, or low-dose THC too?", "Who counts as a senior, starting at what age?", "How does a buyer prove eligibility at the counter?", "Where do they buy, if convenience stores are off the table?"]],
        ["h", "A carve-out is a framework by another name"],
        "To make an exception work, Congress would have to define who qualifies, which products count, where they’re sold, and who checks. Once lawmakers write those rules for some adults, the argument against writing them for all adults gets thin. An age check works the same whatever the cutoff is.",
        "Veterans have already said what they want. On November 17, a coalition of veterans organizations and veteran-owned businesses, including the VFW, asked congressional leaders to replace the ban with regulation, starting with a minimum purchase age of 21 and real age verification.",
        "Meanwhile the bipartisan Hemp Guardrails Act would bar sales to anyone under 21 nationwide and give FDA oversight, MPR News reported November 19. Tell your members the answer is every responsible adult, under real rules.",
      ],
      sources: [["Marijuana Moment, Nov 27, 2026 (relaying Bloomberg)"], ["Office of Sen. Ted Budd, letter to the President, Nov 23, 2026"], ["Veterans organizations’ letter to congressional leaders, Nov 17, 2026"], ["CRS, LSB11496", LSB], ["CRS, IF13136", L.CRS], ["Carolina Journal, Nov 27, 2026"], ["MPR News, Nov 19, 2026"]],
    },
    "who-enforces": {
      dek: "The cap takes effect December 11 with no sell-through period and no FDA guidance. Here’s who can enforce it, and what states are telling businesses.",
      body: [
        "On Friday, December 11, most intoxicating hemp gummies and drinks stop counting as hemp under federal law. What Washington hasn’t said is who’s going to check.",
        ["h", "What changes"],
        "Congress rewrote the hemp definition in a funding law enacted November 12, 2025. The first piece took effect November 12, 2026; the rest, including the cap, takes effect December 11 after a short-term funding law enacted September 2 moved the date. The cap is 0.4 mg of total THC and similar cannabinoids per container, the innermost packaging touching the product. Anything over it would, in CRS’s words, be regulated under the Controlled Substances Act as marijuana. PolitiFact reported there is no sell-through period.",
        ["h", "On paper: FDA and DEA"],
        "A December 2025 CRS analysis says FDA and DEA, with the Justice Department, have a range of civil and criminal remedies. It also says it remains unclear if and how they will enforce the new prohibitions, and that both agencies may lack the resources to do it broadly. Experts interviewed by PolitiFact, Katharine Harris of the Baker Institute and attorney Jason Klimek, expect most enforcement to stay with the states. That’s a read, not a promise.",
        ["h", "The guidance that never came"],
        "Congress gave FDA 90 days, until February 10, 2026, to publish lists of naturally occurring cannabinoids, THC-class cannabinoids, and similar cannabinoids, plus more detail on “container.” In its October 28 legal sidebar, CRS reported that FDA had not published any of them.",
        ["h", "States fill the gap, differently"],
        "In South Carolina, lawmakers never agreed on a plan, Live 5 News reported November 25. State Sen. Deon Tedder called it a gray area. James McMillan, who owns The Advanced Apothecary & Coffee Joint in Columbia, said his store is his family’s only income and he’ll have to close two days after its first anniversary.",
        "Maine put its position in writing. On November 17, the state’s Bureau of Alcoholic Beverages and Lottery Operations and Office of Cannabis Policy told licensees that, absent federal changes, most intoxicating hemp products will be prohibited from sale at gas stations, liquor stores, bars, restaurants, and many other retailers starting December 11. A Westbrook market owner told WGME they’ll pull the products.",
        ["h", "What to watch"],
        ["ul", ["The funding bill, which shares the December 11 deadline.", "Your state regulator. If it hasn’t said anything in writing, ask.", "The Federal Register, for any FDA notice with the cannabinoid lists or container guidance.", "Your own lawyer, before deciding what to do with inventory."]],
        "A shop in Columbia and a market in Westbrook are getting different answers about the same federal law. That’s what a cliff looks like. Give states and shops rules they can follow.",
      ],
      sources: [["CRS, IF13136", L.CRS], ["CRS, LSB11496", LSB], ["CRS, IN12620", IN12620], ["Federal Register, FDA documents", "https://www.federalregister.gov/agencies/food-and-drug-administration"], ["Maine BABLO and Office of Cannabis Policy notice, Nov 17, 2026"], ["PolitiFact, Nov 23, 2026"], ["Live 5 News, Nov 25, 2026"], ["WGME, Nov 25, 2026"]],
    },
  };

  function newsIndex() {
    return page("news", "Channel Baul hemp news", "The week in hemp policy, on the record",
      "Plain-language write-ups of the bills, votes, rulings, and shop-floor stories moving hemp policy toward December 11, written by Channel Baul from public records and reporting.",
      '<div class="hemp-news-grid">' + L.NEWS.map(function (row) {
        var a = ARTICLES[row[2]] || {};
        return '<article class="hemp-news-card"><time>' + esc(row[0]) + '</time><h2><a href="#hemp/news/' + esc(row[2]) + '">' + esc(row[1]) + "</a></h2>" +
          (a.dek ? "<p>" + esc(a.dek) + "</p>" : "") + '<a class="btn ghost" href="#hemp/news/' + esc(row[2]) + '">Read now</a></article>';
      }).join("") + "</div>" +
      '<div class="row hemp-more">' + out("#hemp/petition", "Sign the petition") + "</div>"
    );
  }

  function articlePage(slug) {
    var row = L.NEWS.filter(function (r) { return r[2] === slug; })[0];
    var a = ARTICLES[slug];
    if (!row || !a) return missing("news/" + slug);
    var i = L.NEWS.indexOf(row);
    var older = L.NEWS[i + 1];
    var newer = L.NEWS[i - 1];
    var body = a.body.map(function (b) {
      if (typeof b === "string") return p(b);
      if (b[0] === "h") return "<h2>" + esc(b[1]) + "</h2>";
      return list(b[1]);
    }).join("");
    return page("news/" + slug, "Channel Baul hemp news · " + row[0], row[1], a.dek,
      '<article class="hemp-article hemp-prose">' + body +
        '<p class="hemp-cta">' + out("#hemp/call", "Call Congress now") + out("#hemp/story", "Tell your story", "btn ghost") + "</p>" +
        '<h2 class="label">Sources</h2><ul class="hemp-sources">' + a.sources.map(function (s) {
          return "<li>" + (s[1] ? '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>" : esc(s[0])) + "</li>";
        }).join("") + "</ul>" +
        '<p class="hemp-fine">A Channel Baul write-up in our own words. Quotes and figures are attributed to the people, outlets, and documents named above. Not legal advice.</p>' +
      "</article>" +
      '<nav class="hemp-pager" aria-label="More hemp news">' +
        (older ? '<a href="#hemp/news/' + esc(older[2]) + '"><span>Older</span>' + esc(older[1]) + "</a>" : "<span></span>") +
        (newer ? '<a href="#hemp/news/' + esc(newer[2]) + '"><span>Newer</span>' + esc(newer[1]) + "</a>" : '<a href="#hemp/news"><span>All news</span>Channel Baul hemp news</a>') +
      "</nav>"
    );
  }

  function missing(id) {
    return page(id, "Keep Hemp Legal", "That page isn’t here",
      "The link may be old. Every Keep Hemp Legal page is listed in the hub.",
      '<div class="row">' + out("#hemp/hub", "Open the hub") + out("#hemp", "Main page", "btn ghost") + "</div>");
  }

  var VIEWS = {
    call: callPage, petition: petitionPage, letter: letterPage, story: storyPage, write: writePage, customers: customersPage,
    media: mediaPage, "fly-in": flyInPage, hub: hubPage, faq: faqPage, policy: policyPage, about: aboutPage, news: newsIndex,
  };
  var WIRES = { call: wireCallPage, petition: wirePetition, letter: wireLetter, story: wireStory, write: wireWrite, customers: wireCustomers, media: wireMedia };

  function view(pageId) {
    var id = String(pageId || "");
    if (id.indexOf("news/") === 0) return articlePage(id.slice(5));
    return VIEWS[id] ? VIEWS[id]() : missing(id);
  }

  function wire(main, pageId) {
    var fn = WIRES[pageId];
    if (!fn) return;
    try {
      fn(main);
    } catch (e) {
      console.error("Hemp page wire failed", pageId, e);
    }
  }

  window.CBHemp.pages = { view: view, wire: wire };
})();
