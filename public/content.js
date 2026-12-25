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
    greeting: "आप सादर आमंत्रित हैं",
    subHeading: "",
    scriptTagline: "हमारा नया घर",
    quote: "एक ऐसा स्थान जिसे घर कहते हैं, जहाँ हर कोने में एक याद बसी होती है और हर पल एक आशीर्वाद बन जाता है।"
  },

  blessings: {
    heading: "दिव्य आशीर्वाद की कामना के साथ",

    openingSentiment: "हमारे परिवार में एक हर्षोल्लास एवं शुभ अवसर आने वाला है। आपसे सविनय अनुरोध है कि आप सपरिवार इस उत्सव में पधारें और हमें अपना स्नेह एवं शुभ आशीर्वाद प्रदान करें।",
    invitationRequest: "डॉ. बी. डी. शर्मा आप सभी को गृह प्रवेश के शुभ अवसर पर सादर आमंत्रित करते हैं।",
    fullMessage: "हमारे परिवार में एक हर्षोल्लास एवं शुभ अवसर आने वाला है। आपसे सविनय अनुरोध है कि आप सपरिवार इस उत्सव में पधारें और हमें अपना स्नेह एवं शुभ आशीर्वाद प्रदान करें।",
    invitationLead: "",
    ceremonyTitle: ""
  },

  // The three दिनांक / समय / कार्यक्रम tiles.
  eventCard: {
    day: "शनिवार",
    date: "16 जनवरी 2027",
    time: "प्रातः 7:30",
    timeSub: "बजे से",
    ceremony: "गृह प्रवेश",
    ceremonySub: ""
  },

  // Used by both the countdown timer and Add to Calendar.
  // Format: YYYY-MM-DDTHH:mm:ss+05:30 for India time.
  eventDateISO: "2027-01-16T07:30:00+05:30",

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
      value: "प्रातः 7:30",
      badge: "बजे से",
      subValue: "पूजन एवं उत्सव"
    }
  ],

  venueDetails: {
    name: "",
    addressLine1: "भारत गार्डन रोड, नन्हे पार्क",
    addressLine2: "ओम विहार, उत्तम नगर, दिल्ली - 110059",
    cityBadge: "दिल्ली",
    address: "भारत गार्डन रोड, नन्हे पार्क, ओम विहार, उत्तम नगर, दिल्ली - 110059",
    googleMapsUrl: "https://maps.app.goo.gl/vduYYVh82y5BL5oj6?g_st=it",
    metroMapsUrl: "https://www.google.com/maps/search/?api=1&query=Nawada+Metro+Station,+New+Delhi",
    mapEmbedUrl: "https://www.google.com/maps?q=28.61561,77.0479432&hl=en&z=18&output=embed"
  },

  itinerary: [
    {
      id: "pravesh",
      icon: "home",
      time: "7:30 AM",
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
      time: "7:30 PM",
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
    closingHeading: "हार्दिक शुभकामनाएँ एवं सादर अभिवादन",
    subHeading: "",
    closingScript: "",
    contactLabel: "संपर्क सूत्र",
    contacts: ["8826105665", "9871890928"],
    brandUrl: "",
    brand: ""
  }
};

// Keep the browser tab title in sync with pageTitle above.
document.title = window.AASHRAYA_CONTENT.pageTitle;
window.AASHRAYA_CONTENT_VERSION = "2.6-editable";
console.info("[AASHRAYA] Editable content loaded:", window.AASHRAYA_CONTENT.pageTitle);

// Larger Hindi typography across all sections + ornate framed footer card.
(function applyCustomTypography() {
  var style = document.createElement("style");
  style.id = "hindi-font-overrides";
  style.textContent = [
    /* Blessings card */
    "#blessings span.font-sans {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 18px !important;",
    "  letter-spacing: 0 !important;",
    "  line-height: 1.45 !important;",
    "  text-transform: none !important;",
    "}",
    "#blessings p:nth-of-type(1) {",
    "  font-size: 17px !important;",
    "  line-height: 1.6 !important;",
    "}",
    "#blessings p:nth-of-type(2) {",
    "  font-size: 18px !important;",
    "  line-height: 1.65 !important;",
    "  font-weight: 600 !important;",
    "}",

    /* Invitation / Hosts card */
    "#invitation span.font-sans {",
    "  font-family: 'Amita', cursive !important;",
    "  font-weight: 700 !important;",
    "  font-size: 22px !important;",
    "  letter-spacing: 0 !important;",
    "  line-height: 1.4 !important;",
    "  text-transform: none !important;",
    "  color: #7a5416 !important;",
    "}",
    "#invitation p {",
    "  font-size: 16px !important;",
    "  line-height: 1.65 !important;",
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

    /* Countdown card (अपना रिमाइंडर सेट करें, दिन/घंटे/मिनट/सेकंड, तारीख) */
    "#countdown h3 {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 18px !important;",
    "  font-weight: 700 !important;",
    "  letter-spacing: 0 !important;",
    "  line-height: 1.4 !important;",
    "  text-transform: none !important;",
    "}",
    "#countdown .grid > div > span:last-child {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 14px !important;",
    "  font-weight: 700 !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "}",
    "#countdown p {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  font-size: 14.5px !important;",
    "  line-height: 1.5 !important;",
    "  letter-spacing: 0 !important;",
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

    /* Ornate Framed Footer Card (matching golden-border reference) */
    "footer {",
    "  position: relative !important;",
    "  margin-top: 14px !important;",
    "  margin-bottom: 24px !important;",
    "  padding: 28px 16px 0 !important;",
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
    "  padding-left: 12px !important;",
    "  padding-right: 12px !important;",
    "  padding-bottom: 0 !important;",
    "  z-index: 10 !important;",
    "}",
    /* Enlarge Mandala + Diya to match framed reference */
    "footer img[alt='Sacred Mandala Halo'] {",
    "  width: 108px !important;",
    "  height: 108px !important;",
    "}",
    "footer img[alt='Auspicious Diya'] {",
    "  width: 62px !important;",
    "  height: auto !important;",
    "}",
    /* Large Gold Calligraphy Heading: हार्दिक शुभकामनाएँ एवं सादर अभिवादन */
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
    /* Remove "We eagerly look forward to your gracious presence & blessings" */
    "footer h4 + p {",
    "  display: none !important;",
    "}",
    /* Wider Gold Floral Divider right below heading */
    "footer [aria-label='Ornate Gold Floral Divider'] {",
    "  width: 210px !important;",
    "  height: 26px !important;",
    "}",
    /* Hide empty brand line and extra SVG squiggle */
    "footer > p,",
    "footer svg[viewBox='0 0 200 24'] {",
    "  display: none !important;",
    "}",
    /* Contact Numbers Block */
    "#footer-contact-box {",
    "  position: relative;",
    "  z-index: 10;",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  gap: 8px;",
    "  margin: 10px auto 6px;",
    "}",
    "#footer-contact-box .contact-title {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif;",
    "  font-size: 16px;",
    "  font-weight: 700;",
    "  color: #6d4410;",
    "  letter-spacing: 0;",
    "}",
    "#footer-contact-box .contact-links {",
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  align-items: center;",
    "  justify-content: center;",
    "  gap: 10px;",
    "}",
    "#footer-contact-box .contact-pill {",
    "  display: inline-flex;",
    "  align-items: center;",
    "  gap: 7px;",
    "  padding: 7px 16px;",
    "  border-radius: 9999px;",
    "  background: rgba(255, 255, 255, 0.94);",
    "  border: 1px solid rgba(212, 175, 55, 0.75);",
    "  color: #5c3a0d;",
    "  font-family: 'Plus Jakarta Sans', sans-serif;",
    "  font-size: 14.5px;",
    "  font-weight: 700;",
    "  letter-spacing: 0.04em;",
    "  text-decoration: none;",
    "  box-shadow: 0 3px 10px rgba(140, 94, 24, 0.1);",
    "  transition: transform 0.15s ease, background-color 0.15s ease;",
    "}",
    "#footer-contact-box .contact-pill:hover {",
    "  background: #fbf5e6;",
    "  transform: translateY(-1px);",
    "}",
    /* Back to Top button in Hindi */
    "footer button span {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "  font-size: 13.5px !important;",
    "}",
    /* Marigold Flowers seated cleanly at bottom of framed card */
    "footer img[alt='Auspicious Marigold Flowers'] {",
    "  position: relative;",
    "  z-index: 2;",
    "}",

    /* Larger sizes on tablet / desktop */
    "@media (min-width: 640px) {",
    "  #blessings span.font-sans { font-size: 20px !important; }",
    "  #blessings p:nth-of-type(1) { font-size: 19px !important; }",
    "  #blessings p:nth-of-type(2) { font-size: 20px !important; }",
    "  #invitation span.font-sans { font-size: 26px !important; }",
    "  #invitation p { font-size: 18px !important; }",
    "  #event-highlights .grid span { font-size: 16px !important; }",
    "  #event-highlights .grid h4 { font-size: 19px !important; }",
    "  #event-highlights .grid p { font-size: 15px !important; }",
    "  #event-highlights button span { font-size: 16px !important; }",
    "  #countdown h3 { font-size: 22px !important; }",
    "  #countdown .grid > div > span:last-child { font-size: 16px !important; }",
    "  #countdown p { font-size: 16.5px !important; }",
    "  #directions > div > span:first-of-type { font-size: 20px !important; }",
    "  #directions p:first-of-type { font-size: 21px !important; }",
    "  #directions p:last-of-type { font-size: 17.5px !important; }",
    "  #directions a span, #directions button span { font-size: 16px !important; }",
    "  footer { padding: 34px 24px 0 !important; }",
    "  footer img[alt='Sacred Mandala Halo'] { width: 126px !important; height: 126px !important; }",
    "  footer img[alt='Auspicious Diya'] { width: 74px !important; }",
    "  footer h4 { font-size: 30px !important; }",
    "  footer [aria-label='Ornate Gold Floral Divider'] { width: 260px !important; height: 30px !important; }",
    "  #footer-contact-box .contact-title { font-size: 18px; }",
    "  #footer-contact-box .contact-pill { font-size: 15.5px; padding: 8px 18px; }",
    "}"
  ].join("\n");
  document.head.appendChild(style);
})();

// Hide Share Invitation button, translate labels to Hindi, and enhance footer with frame & contacts.
(function customizeRenderedUI() {
  var eventLabelMap = {
    "DATE": "दिनांक",
    "TIME": "समय",
    "CEREMONY": "कार्यक्रम",
    "ADD TO CALENDAR": "कैलेंडर में जोड़ें"
  };

  var countdownUnitMap = {
    "DAYS": "दिन",
    "HOURS": "घंटे",
    "MINUTES": "मिनट",
    "SECONDS": "सेकंड"
  };

  var directionsLabelMap = {
    "VENUE & LOCATION": "स्थान एवं पता",
    "MAP": "मैप",
    "METRO": "मेट्रो"
  };

  var hindiCountdownWords = ["अपना", "रिमाइंडर", "सेट", "करें"];
  var hindiDatePill = "शनिवार, 16 जनवरी 2027 • प्रातः 7:30 बजे से";

  var cornerSvg =
    '<svg viewBox="0 0 64 64" width="46" height="46" fill="none" stroke="#c89d42" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 4 H58 M4 4 V58"/>' +
    '<path d="M4 4 C14 4 18 10 24 10 C30 10 32 4 40 4"/>' +
    '<path d="M4 4 C4 14 10 18 10 24 C10 30 4 32 4 40"/>' +
    '<path d="M10 10 C22 10 24 22 14 26 C10 28 8 22 12 18 C16 14 22 18 26 26"/>' +
    '<circle cx="28" cy="14" r="1.6" fill="#c89d42"/>' +
    '<circle cx="14" cy="28" r="1.6" fill="#c89d42"/>' +
    "</svg>";

  var phoneSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#8c601a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' +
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

    // 3. Countdown heading -> "अपना रिमाइंडर सेट करें"
    var countdownHeading = document.querySelector("#countdown h3");
    if (countdownHeading && countdownHeading.dataset.hindiApplied !== "1") {
      var h3Spans = countdownHeading.querySelectorAll("span");
      if (h3Spans.length >= 4) {
        h3Spans.forEach(function (span, idx) {
          if (idx < hindiCountdownWords.length) {
            span.textContent = hindiCountdownWords[idx];
          } else {
            span.textContent = "";
            span.style.display = "none";
          }
        });
        countdownHeading.dataset.hindiApplied = "1";
      }
    }

    // 4. Countdown units -> दिन / घंटे / मिनट / सेकंड
    document.querySelectorAll("#countdown span").forEach(function (el) {
      if (el.children.length > 0) return;
      var key = (el.textContent || "").trim().toUpperCase();
      if (countdownUnitMap[key]) {
        el.textContent = countdownUnitMap[key];
      }
    });

    // 5. Countdown date pill -> "शनिवार, 16 जनवरी 2027 • प्रातः 7:30 बजे से"
    document.querySelectorAll("#countdown p").forEach(function (el) {
      var txt = (el.textContent || "").trim();
      if ((txt.includes("2027") || txt.includes("2030") || txt.toLowerCase().includes("onwards")) && txt !== hindiDatePill) {
        el.textContent = hindiDatePill;
      }
    });

    // 6. Venue & Location heading and MAP / METRO buttons -> Hindi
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

    // 7. Footer enhancements: ornate corners, contact numbers, Hindi Back-to-Top
    var footer = document.querySelector("footer");
    if (footer) {
      // Translate BACK TO TOP button
      footer.querySelectorAll("button span").forEach(function (el) {
        if ((el.textContent || "").trim().toUpperCase() === "BACK TO TOP") {
          el.textContent = "ऊपर जाएँ";
        }
      });

      // Inject 4 ornate corner flourishes inside the framed footer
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

      // Inject Contact Numbers right below the Gold Floral Divider
      var footerDivider = footer.querySelector("[aria-label='Ornate Gold Floral Divider']");
      var footerCfg = window.AASHRAYA_CONTENT && window.AASHRAYA_CONTENT.footer;
      var contacts = (footerCfg && footerCfg.contacts) || [];
      if (footerDivider && footerDivider.parentElement && contacts.length && !document.getElementById("footer-contact-box")) {
        var contactBox = document.createElement("div");
        contactBox.id = "footer-contact-box";

        var titleEl = document.createElement("div");
        titleEl.className = "contact-title";
        titleEl.textContent = (footerCfg && footerCfg.contactLabel) || "संपर्क सूत्र";
        contactBox.appendChild(titleEl);

        var linksWrap = document.createElement("div");
        linksWrap.className = "contact-links";
        contacts.forEach(function (num) {
          var clean = String(num).replace(/[^\d+]/g, "");
          var a = document.createElement("a");
          a.className = "contact-pill";
          a.href = "tel:+91" + clean;
          a.title = "Call " + clean;
          a.innerHTML = phoneSvg + "<span>" + num + "</span>";
          linksWrap.appendChild(a);
        });
        contactBox.appendChild(linksWrap);

        var dividerRow = footerDivider.parentElement;
        dividerRow.parentElement.insertBefore(contactBox, dividerRow.nextSibling);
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