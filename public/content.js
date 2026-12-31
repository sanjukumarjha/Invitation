/*
  EDIT THIS FILE to customize the invitation content.
  Keep the property names as they are; change only the values.
  Date/time must be ISO 8601 with an explicit timezone.
*/
window.AASHRAYA_CONTENT = {
  pageTitle: "गृह प्रवेश समारोह निमंत्रण",

  header: {
    symbol: "ॐ",
    shloka: "॥ श्री गणेशाय नमः ॥",
    blessingLineOne: "भगवान श्री गणेश के आशीर्वाद से",
    blessingLineTwo: "आपको सादर आमंत्रित करते हैं",

    titleMain: "गृह प्रवेश",
    titleScript: "समारोह"
  },

  heroImage: "/decor/door.png",

  hosts: {
    familyNames: "",
    greeting: "",
    subHeading: "",
    scriptTagline: "",
    quote: ""
  },

  blessings: {
    heading: "दिव्य आशीर्वाद की कामना के साथ",

    openingSentiment: "परमपिता परमेश्वर की असीम कृपा से हमारे नवनिर्मित गृह के नूतन गृह प्रवेश के शुभ अवसर पर आप सहपरिवार सादर आमंत्रित हैं।",
    invitationRequest: "",
    fullMessage: "परमपिता परमेश्वर की असीम कृपा से हमारे नवनिर्मित गृह के नूतन गृह प्रवेश के शुभ अवसर पर आप सहपरिवार सादर आमंत्रित हैं।",
    invitationLead: "",
    ceremonyTitle: ""
  },

  // The three दिनांक / समय / कार्यक्रम tiles.
  eventCard: {
    day: "शनिवार",
    date: "16 जनवरी 2027",
    time: "प्रातः 9:30",
    timeSub: "बजे से",
    ceremony: "गृह प्रवेश",
    ceremonySub: ""
  },

  // Keep this set — Add to Calendar uses eventDateISO.
  // Format: YYYY-MM-DDTHH:mm:ss+05:30 for India time.
  eventDateISO: "2027-01-16T09:30:00+05:30",

  eventDetails: [
    {
      id: "date",
      icon: "calendar",
      label: "दिनांक",
      value: "16 जनवरी 2027",
      badge: "शनिवार",
      subValue: "शुभ गृह प्रवेश दिवस"
    },
    {
      id: "time",
      icon: "clock",
      label: "समय",
      value: "प्रातः 9:30",
      badge: "बजे से",
      subValue: "पूजन एवं उत्सव"
    }
  ],

  venueDetails: {
    name: "",
    addressLine1: "प्लॉट नं. 7-बी, भारत गार्डन (मटियाला)\n उत्तम नगर, दिल्ली - 110059",
    addressLine2: "निकटतम मेट्रो: नवादा मेट्रो स्टेशन",
    cityBadge: "दिल्ली",
    address: "प्लॉट नं. 7-बी, भारत गार्डन (मटियाला), उत्तम नगर, दिल्ली - 110059 निकटतम मेट्रो: नवादा मेट्रो स्टेशन",
    googleMapsUrl: "https://maps.app.goo.gl/vduYYVh82y5BL5oj6?g_st=it",
    metroMapsUrl: "https://www.google.com/maps/search/?api=1&query=Nawada+Metro+Station,+New+Delhi",
    mapEmbedUrl: "https://www.google.com/maps?q=28.61561,77.0479432&hl=en&z=18&output=embed"
  },

  itinerary: [
    {
      id: "pravesh",
      icon: "home",
      time: "9:30 AM",
      title: "Griha Pravesh",
      desc: "Auspicious entrance & threshold rituals"
    },
    {
      id: "havan",
      icon: "flame",
      time: "8:30 AM",
      title: "Vastu Shanti & Havan",
      desc: "Sacred Ganesh Pujan, Vastu Shanti & holy havan"
    },
    {
      id: "lunch",
      icon: "feast",
      time: "11:30 AM - 3:30 PM",
      title: "Mahaprasad & Lunch",
      desc: "Celebratory feast & blessed prasad"
    },
    {
      id: "bhajan",
      icon: "music",
      time: "9:30 PM",
      title: "Bhajan Sandhya",
      desc: "Soulful devotional bhajans & evening kirtan"
    }
  ],

  // Synced with eventDateISO (16th Jan 2027, 7:30 AM - 3:30 PM IST).
  calendar: {
    durationHours: 8,
    summary: "गृह प्रवेश समारोह",
    description: "शुभ गृह प्रवेश समारोह में सपरिवार पधारें और हमें अपना स्नेह एवं आशीर्वाद प्रदान करें।",
    location: "Bharat Garden Rd, Nanhey Park, Om Vihar, Uttam Nagar, Delhi - 110059",
    fileName: "Aashraya-Griha-Pravesh.ics"
  },

  share: {
    title: "",
    message: ""
  },

  footer: {
    closingHeading: "सादर अभिवादन",
    subHeading: "",
    closingScript: "",
    contactLabel: "",
    contacts: ["8826105665", "9871890928"],
    swagatKarta: {
      heading: "स्वागतकर्ता",
      name: "रीता शर्मा एवं बिक्रमेंद्र कुमार शर्मा",
      mobileLabel: "मोबाइल:"
    },
    akankshi: {
      heading: "आकांक्षी",
      name: "डॉ. बी. डी. शर्मा",
      detailsLines: [
        "सेवानिवृत्त प्राचार्य,",
        "एस.एच.एम.सी. ग्वालियर,",
        "मध्य प्रदेश"
      ]
    },
    brandUrl: "",
    brand: ""
  }
};

// Keep the browser tab title in sync with pageTitle above.
document.title = window.AASHRAYA_CONTENT.pageTitle;
window.AASHRAYA_CONTENT_VERSION = "2.8-editable";
console.info("[AASHRAYA] Editable content loaded:", window.AASHRAYA_CONTENT.pageTitle);

// Remove #invitation & #countdown + apply Hindi typography and ornate footer styles.
(function applyCustomTypography() {
  var style = document.createElement("style");
  style.id = "hindi-font-overrides";
  style.textContent = [
    /* Completely hide the "हमारा नया घर" (#invitation) and Countdown (#countdown) sections */
    "#invitation,",
    "#countdown {",
    "  display: none !important;",
    "}",

    /* Blessings card */
    "#blessings span.font-sans {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 19px !important;",
    "  letter-spacing: 0 !important;",
    "  line-height: 1.45 !important;",
    "  text-transform: none !important;",
    "}",
    "#blessings p:nth-of-type(1) {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 21px !important;",
    "  line-height: 1.75 !important;",
    "  font-weight: 500 !important;",
    "  margin-top: 10px !important;",
    "  margin-bottom: 6px !important;",
    "}",
    "#blessings p:nth-of-type(2) {",
    "  display: none !important;",
    "}",

    /* Event Highlights card (दिनांक / समय / कार्यक्रम) */
    "#event-highlights span,",
    "#event-highlights h4,",
    "#event-highlights p {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "}",
    "#event-highlights .grid span {",
    "  font-size: 14px !important;",
    "  line-height: 1.4 !important;",
    "}",
    "#event-highlights .grid h4 {",
    "  font-size: 16px !important;",
    "  line-height: 1.35 !important;",
    "}",
    "#event-highlights .grid p {",
    "  font-size: 13px !important;",
    "  line-height: 1.4 !important;",
    "}",
    "#event-highlights button {",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "}",
    "#event-highlights button span {",
    "  font-size: 15px !important;",
    "}",

    /* Venue & Location section (स्थान एवं पता, पता, मैप / मेट्रो) */
    "#directions > div > span:first-of-type {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 18px !important;",
    "  font-weight: 700 !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "}",
    "#directions .max-w-xs {",
    "  max-width: 100% !important;",
    "}",
    "#directions p {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  letter-spacing: 0 !important;",
    "}",
    "#directions p:first-of-type {",
    "  font-size: 18px !important;",
    "  line-height: 1.45 !important;",
    "  white-space: pre-line !important;",
    "}",
    "#directions p:last-of-type {",
    "  font-size: 15.5px !important;",
    "  line-height: 1.5 !important;",
    "}",
    "#directions a span,",
    "#directions button span {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 15px !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "}",

    /* Ornate Framed Footer Card */
    "footer {",
    "  position: relative !important;",
    "  margin-top: 14px !important;",
    "  margin-bottom: 24px !important;",
    "  padding: 28px 12px 0 !important;",
    "  border-radius: 18px !important;",
    "  background: linear-gradient(180deg, rgba(255,253,248,0.88) 0%, rgba(252,248,239,0.92) 100%) !important;",
    "  border: 1.5px solid #d4af37 !important;",
    "  box-shadow: 0 14px 40px rgba(140, 94, 24, 0.1) !important;",
    "  overflow: hidden !important;",
    "}",
    "footer::before {",
    "  content: '';",
    "  position: absolute;",
    "  inset: 8px;",
    "  border: 1.5px dotted #c9a14a;",
    "  border-radius: 12px;",
    "  pointer-events: none;",
    "  z-index: 3;",
    "}",
    "footer > div:first-of-type {",
    "  max-width: 100% !important;",
    "  padding-left: 8px !important;",
    "  padding-right: 8px !important;",
    "  padding-bottom: 0 !important;",
    "  z-index: 10 !important;",
    "}",
    "footer img[alt='Sacred Mandala Halo'] {",
    "  width: 108px !important;",
    "  height: 108px !important;",
    "}",
    "footer img[alt='Auspicious Diya'] {",
    "  width: 62px !important;",
    "  height: auto !important;",
    "}",
    "footer h4 {",
    "  font-family: 'Amita', cursive !important;",
    "  font-style: normal !important;",
    "  font-weight: 700 !important;",
    "  font-size: 24px !important;",
    "  line-height: 1.5 !important;",
    "  letter-spacing: 0 !important;",
    "  color: #8f6216 !important;",
    "  margin-top: 8px !important;",
    "  margin-bottom: 4px !important;",
    "}",
    "footer h4 + p {",
    "  display: none !important;",
    "}",
    "footer [aria-label='Ornate Gold Floral Divider'] {",
    "  width: 210px !important;",
    "  height: 26px !important;",
    "}",
    "footer > p,",
    "footer svg[viewBox='0 0 200 24'] {",
    "  display: none !important;",
    "}",

    /* Two-column Footer Hosts Grid (स्वागतकर्ता & आकांक्षी) */
    "#footer-hosts-grid {",
    "  position: relative;",
    "  z-index: 10;",
    "  width: 100%;",
    "  max-width: 600px;",
    "  margin: 14px auto 16px;",
    "  padding: 0 2px;",
    "  display: grid;",
    "  grid-template-columns: max-content minmax(0, 1fr);",
    "  align-items: start;",
    "  justify-content: center;",
    "  column-gap: 12px;",
    "  text-align: center;",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif;",
    "  color: #2b1d0e;",
    "}",
    "#footer-hosts-grid .host-col {",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "}",
    "#footer-hosts-grid .host-heading {",
    "  font-size: clamp(16px, 4.3vw, 22px);",
    "  font-weight: 700;",
    "  color: #6d4410;",
    "  line-height: 1.35;",
    "  margin-bottom: 8px;",
    "  letter-spacing: 0;",
    "}",
    "#footer-hosts-grid .host-name {",
    "  font-size: clamp(10.5px, 2.85vw, 16px);",
    "  font-weight: 600;",
    "  color: #24180b;",
    "  line-height: 1.45;",
    "  margin-bottom: 10px;",
    "}",
    "#footer-hosts-grid .host-name-single {",
    "  white-space: nowrap;",
    "}",
    "#footer-hosts-grid .host-details {",
    "  font-size: clamp(10.5px, 2.85vw, 15.5px);",
    "  font-weight: 500;",
    "  color: #2b1d0e;",
    "  line-height: 1.55;",
    "}",
    "#footer-hosts-grid .host-phone-link {",
    "  color: inherit;",
    "  text-decoration: none;",
    "}",
    "#footer-hosts-grid .host-phone-link:hover {",
    "  color: #8f6216;",
    "  text-decoration: underline;",
    "}",

    "footer button span {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "  font-size: 13.5px !important;",
    "}",
    "footer img[alt='Auspicious Marigold Flowers'] {",
    "  position: relative;",
    "  z-index: 2;",
    "}",

    /* Larger sizes on tablet / desktop */
    "@media (min-width: 640px) {",
    "  #blessings span.font-sans { font-size: 21px !important; }",
    "  #blessings p:nth-of-type(1) { font-size: 25px !important; line-height: 1.78 !important; }",
    "  #event-highlights .grid span { font-size: 16px !important; }",
    "  #event-highlights .grid h4 { font-size: 19px !important; }",
    "  #event-highlights .grid p { font-size: 15px !important; }",
    "  #event-highlights button span { font-size: 16px !important; }",
    "  #directions > div > span:first-of-type { font-size: 20px !important; }",
    "  #directions p:first-of-type { font-size: 21px !important; }",
    "  #directions p:last-of-type { font-size: 17.5px !important; }",
    "  #directions a span, #directions button span { font-size: 16px !important; }",
    "  footer { padding: 34px 24px 0 !important; }",
    "  footer > div:first-of-type { padding-left: 12px !important; padding-right: 12px !important; }",
    "  footer img[alt='Sacred Mandala Halo'] { width: 126px !important; height: 126px !important; }",
    "  footer img[alt='Auspicious Diya'] { width: 74px !important; }",
    "  footer h4 { font-size: 30px !important; }",
    "  footer [aria-label='Ornate Gold Floral Divider'] { width: 260px !important; height: 30px !important; }",
    "  #footer-hosts-grid { column-gap: 32px; margin: 18px auto 20px; }",
    "  #footer-hosts-grid .host-heading { font-size: 24px; margin-bottom: 10px; }",
    "  #footer-hosts-grid .host-name { font-size: 17.5px; margin-bottom: 12px; }",
    "  #footer-hosts-grid .host-details { font-size: 17px; line-height: 1.6; }",
    "}"
  ].join("\n");
  document.head.appendChild(style);
})();

// Hide Share Invitation button, translate labels to Hindi, and enhance footer with frame & hosts grid.
(function customizeRenderedUI() {
  var eventLabelMap = {
    "DATE": "दिनांक",
    "TIME": "समय",
    "CEREMONY": "कार्यक्रम",
    "ADD TO CALENDAR": "कैलेंडर में जोड़ें"
  };

  var directionsLabelMap = {
    "VENUE & LOCATION": "स्थान एवं पता",
    "MAP": "मैप",
    "METRO": "मेट्रो"
  };

  var cornerSvg =
    '<svg viewBox="0 0 64 64" width="46" height="46" fill="none" stroke="#c89d42" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 4 H58 M4 4 V58"/>' +
    '<path d="M4 4 C14 4 18 10 24 10 C30 10 32 4 40 4"/>' +
    '<path d="M4 4 C4 14 10 18 10 24 C10 30 4 32 4 40"/>' +
    '<path d="M10 10 C22 10 24 22 14 26 C10 28 8 22 12 18 C16 14 22 18 26 26"/>' +
    '<circle cx="28" cy="14" r="1.6" fill="#c89d42"/>' +
    '<circle cx="14" cy="28" r="1.6" fill="#c89d42"/>' +
    "</svg>";

  function applyUpdates() {
    // 1. Hide "Share Invitation" button
    document.querySelectorAll("button, a").forEach(function (el) {
      var text = (el.textContent || "").trim().toLowerCase();
      if (text.includes("share invitation") || text === "share") {
        el.style.display = "none";
      }
    });

    // 2. Event Highlights labels -> Hindi
    document.querySelectorAll("#event-highlights span").forEach(function (el) {
      if (el.children.length > 0) return;
      var key = (el.textContent || "").trim().toUpperCase();
      if (eventLabelMap[key]) {
        el.textContent = eventLabelMap[key];
      }
    });

    // 3. Venue & Location heading and MAP / METRO buttons -> Hindi
    document.querySelectorAll("#directions span").forEach(function (el) {
      if (el.children.length > 0) return;
      var key = (el.textContent || "").trim().toUpperCase();
      if (directionsLabelMap[key]) {
        el.textContent = directionsLabelMap[key];
      }
    });

    // Fallback: if COPY button still exists, replace it with "मेट्रो" button
    var copyBtn = Array.prototype.find.call(document.querySelectorAll("#directions button"), function (btn) {
      var t = (btn.textContent || "").trim().toUpperCase();
      return t === "COPY" || t === "COPIED";
    });
    if (copyBtn && copyBtn.parentElement) {
      copyBtn.style.display = "none";
      if (!copyBtn.parentElement.querySelector("#btn-metro-station")) {
        var metroUrl =
          (window.AASHRAYA_CONTENT &&
            window.AASHRAYA_CONTENT.venueDetails &&
            window.AASHRAYA_CONTENT.venueDetails.metroMapsUrl) ||
          "https://www.google.com/maps/search/?api=1&query=Nawada+Metro+Station,+New+Delhi";
        var metroLink = document.createElement("a");
        metroLink.id = "btn-metro-station";
        metroLink.href = metroUrl;
        metroLink.target = "_blank";
        metroLink.rel = "noopener noreferrer";
        metroLink.title = "नवादा मेट्रो स्टेशन (Google Maps)";
        metroLink.className = copyBtn.className;
        metroLink.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-[#8c601a]" aria-hidden="true">' +
          '<rect width="16" height="16" x="4" y="3" rx="2"></rect>' +
          '<path d="M4 11h16"></path><path d="M12 3v8"></path>' +
          '<path d="m8 19-2 3"></path><path d="m18 22-2-3"></path>' +
          '<path d="M8 15h.01"></path><path d="M16 15h.01"></path>' +
          "</svg><span>मेट्रो</span>";
        copyBtn.parentElement.insertBefore(metroLink, copyBtn.nextSibling);
      }
    }

    // 4. Footer enhancements: ornate corners, स्वागतकर्ता / आकांक्षी columns, Hindi Back-to-Top
    var footer = document.querySelector("footer");
    if (footer) {
      footer.querySelectorAll("button span").forEach(function (el) {
        if ((el.textContent || "").trim().toUpperCase() === "BACK TO TOP") {
          el.textContent = "ऊपर जाएँ";
        }
      });

      if (!document.getElementById("footer-corner-ornaments")) {
        var corners = document.createElement("div");
        corners.id = "footer-corner-ornaments";
        corners.style.cssText = "position:absolute;inset:10px;pointer-events:none;z-index:4;";
        corners.innerHTML =
          '<div style="position:absolute;top:0;left:0;opacity:0.85;">' + cornerSvg + "</div>" +
          '<div style="position:absolute;top:0;right:0;transform:scaleX(-1);opacity:0.85;">' + cornerSvg + "</div>" +
          '<div style="position:absolute;bottom:0;left:0;transform:scaleY(-1);opacity:0.75;">' + cornerSvg + "</div>" +
          '<div style="position:absolute;bottom:0;right:0;transform:scale(-1,-1);opacity:0.75;">' + cornerSvg + "</div>";
        footer.appendChild(corners);
      }

      // Remove old contact box if present
      var oldContactBox = document.getElementById("footer-contact-box");
      if (oldContactBox) {
        oldContactBox.remove();
      }

      var footerDivider = footer.querySelector("[aria-label='Ornate Gold Floral Divider']");
      var footerCfg = window.AASHRAYA_CONTENT && window.AASHRAYA_CONTENT.footer;

      if (footerDivider && footerDivider.parentElement && footerCfg && !document.getElementById("footer-hosts-grid")) {
        var swagat = footerCfg.swagatKarta || {};
        var akankshi = footerCfg.akankshi || {};
        var contacts = footerCfg.contacts || [];

        var hostsGrid = document.createElement("div");
        hostsGrid.id = "footer-hosts-grid";

        // Left Column: स्वागतकर्ता
        var leftCol = document.createElement("div");
        leftCol.className = "host-col";

        var leftHeading = document.createElement("div");
        leftHeading.className = "host-heading";
        leftHeading.textContent = swagat.heading || "स्वागतकर्ता";
        leftCol.appendChild(leftHeading);

        var leftName = document.createElement("div");
        leftName.className = "host-name host-name-single";
        leftName.textContent = swagat.name || "रीता शर्मा एवं बिक्रमेंद्र कुमार शर्मा";
        leftCol.appendChild(leftName);

        if (contacts.length) {
          var mobileWrap = document.createElement("div");
          mobileWrap.className = "host-details";

          var firstNum = String(contacts[0]).replace(/[^\d+]/g, "");
          var line1 = document.createElement("div");
          line1.appendChild(document.createTextNode((swagat.mobileLabel || "मोबाइल:") + " "));
          var link1 = document.createElement("a");
          link1.className = "host-phone-link";
          link1.href = "tel:+91" + firstNum;
          link1.textContent = contacts[0];
          line1.appendChild(link1);
          if (contacts.length > 1) {
            line1.appendChild(document.createTextNode(","));
          }
          mobileWrap.appendChild(line1);

          for (var i = 1; i < contacts.length; i++) {
            var numStr = String(contacts[i]).replace(/[^\d+]/g, "");
            var lineNext = document.createElement("div");
            var linkNext = document.createElement("a");
            linkNext.className = "host-phone-link";
            linkNext.href = "tel:+91" + numStr;
            linkNext.textContent = contacts[i];
            lineNext.appendChild(linkNext);
            if (i < contacts.length - 1) {
              lineNext.appendChild(document.createTextNode(","));
            }
            mobileWrap.appendChild(lineNext);
          }

          leftCol.appendChild(mobileWrap);
        }

        // Right Column: आकांक्षी
        var rightCol = document.createElement("div");
        rightCol.className = "host-col";

        var rightHeading = document.createElement("div");
        rightHeading.className = "host-heading";
        rightHeading.textContent = akankshi.heading || "आकांक्षी";
        rightCol.appendChild(rightHeading);

        var rightName = document.createElement("div");
        rightName.className = "host-name";
        rightName.textContent = akankshi.name || "डॉ. बी. डी. शर्मा";
        rightCol.appendChild(rightName);

        var rightDetails = document.createElement("div");
        rightDetails.className = "host-details";
        var detailLines = akankshi.detailsLines || [
          "सेवानिवृत्त प्राचार्य,",
          "एस.एच.एम.सी. ग्वालियर,",
          "मध्य प्रदेश"
        ];
        detailLines.forEach(function (lineText) {
          var dLine = document.createElement("div");
          dLine.textContent = lineText;
          rightDetails.appendChild(dLine);
        });
        rightCol.appendChild(rightDetails);

        hostsGrid.appendChild(leftCol);
        hostsGrid.appendChild(rightCol);

        var dividerRow = footerDivider.parentElement;
        dividerRow.parentElement.insertBefore(hostsGrid, dividerRow.nextSibling);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyUpdates);
  } else {
    applyUpdates();
  }

  var observer = new MutationObserver(applyUpdates);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();