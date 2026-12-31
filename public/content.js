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
      mobileLabel: "मोबाइल"
    },
    akankshi: {
      heading: "आकांक्षी",
      name: "डॉ. बी. डी. शर्मा",
      detailsLines: [
        "पूर्व प्राचार्य",
        "एस.एच.मेडिकल कॉलेज ग्वालियर, म.प्र."
      ]
    },
    brandUrl: "",
    brand: ""
  }
};

// Keep the browser tab title in sync with pageTitle above.
document.title = window.AASHRAYA_CONTENT.pageTitle;
window.AASHRAYA_CONTENT_VERSION = "3.2-editable";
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
    "  margin-top: 16px !important;",
    "  margin-bottom: 24px !important;",
    "  padding: 26px 12px 0 !important;",
    "  border-radius: 20px !important;",
    "  background: linear-gradient(180deg, rgba(255,253,248,0.92) 0%, rgba(252,247,236,0.96) 100%) !important;",
    "  border: 1.5px solid #d4af37 !important;",
    "  box-shadow: 0 16px 42px rgba(140, 94, 24, 0.12) !important;",
    "  overflow: hidden !important;",
    "}",
    "footer::before {",
    "  content: '';",
    "  position: absolute;",
    "  inset: 8px;",
    "  border: 1.5px dotted #c9a14a;",
    "  border-radius: 13px;",
    "  pointer-events: none;",
    "  z-index: 3;",
    "}",
    "footer > div:first-of-type {",
    "  max-width: 100% !important;",
    "  padding-left: 3px !important;",
    "  padding-right: 3px !important;",
    "  padding-bottom: 0 !important;",
    "  z-index: 10 !important;",
    "}",
    "footer img[alt='Sacred Mandala Halo'] {",
    "  width: 112px !important;",
    "  height: 112px !important;",
    "}",
    "footer img[alt='Auspicious Diya'] {",
    "  width: 64px !important;",
    "  height: auto !important;",
    "}",
    "footer h4 {",
    "  font-family: 'Amita', cursive !important;",
    "  font-style: normal !important;",
    "  font-weight: 700 !important;",
    "  font-size: 27px !important;",
    "  line-height: 1.45 !important;",
    "  letter-spacing: 0 !important;",
    "  color: #875912 !important;",
    "  margin-top: 8px !important;",
    "  margin-bottom: 6px !important;",
    "}",
    "footer h4 + p {",
    "  display: none !important;",
    "}",
    "footer [aria-label='Ornate Gold Floral Divider'] {",
    "  width: 220px !important;",
    "  height: 28px !important;",
    "}",
    "footer > p,",
    "footer svg[viewBox='0 0 200 24'] {",
    "  display: none !important;",
    "}",

    /* Always Two-Column Side-by-Side Footer Hosts Cards (स्वागतकर्ता & आकांक्षी) */
    "#footer-hosts-grid {",
    "  position: relative;",
    "  z-index: 10;",
    "  width: 100%;",
    "  max-width: 680px;",
    "  margin: 16px auto 20px;",
    "  padding: 0 2px;",
    "  display: grid;",
    "  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);",
    "  gap: clamp(8px, 2.2vw, 18px);",
    "  align-items: stretch;",
    "  text-align: center;",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif;",
    "  color: #26180a;",
    "}",
    "#footer-hosts-grid .host-col {",
    "  position: relative;",
    "  min-width: 0;",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  justify-content: center;",
    "  padding: clamp(14px, 3.2vw, 22px) clamp(6px, 1.8vw, 16px);",
    "  border-radius: clamp(12px, 2vw, 14px);",
    "  background: linear-gradient(180deg, rgba(255, 253, 247, 0.92) 0%, rgba(250, 242, 224, 0.72) 100%);",
    "  border: 1px solid rgba(204, 160, 68, 0.45);",
    "  box-shadow: 0 6px 20px rgba(143, 98, 22, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);",
    "}",
    "#footer-hosts-grid .host-heading {",
    "  position: relative;",
    "  display: inline-flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  font-size: clamp(18px, 4.7vw, 25px);",
    "  font-weight: 700;",
    "  color: #7a4b0d;",
    "  line-height: 1.3;",
    "  margin-bottom: clamp(8px, 2vw, 12px);",
    "  padding-bottom: clamp(4px, 1vw, 6px);",
    "  letter-spacing: 0;",
    "}",
    "#footer-hosts-grid .host-heading::after {",
    "  content: '';",
    "  display: block;",
    "  width: clamp(36px, 8.5vw, 48px);",
    "  height: 2px;",
    "  margin-top: clamp(3px, 0.8vw, 5px);",
    "  border-radius: 999px;",
    "  background: linear-gradient(90deg, transparent, #c99a3b, transparent);",
    "}",
    "#footer-hosts-grid .host-name,",
    "#footer-hosts-grid .host-name-single {",
    "  font-size: clamp(13.5px, 3.95vw, 19.5px);",
    "  font-weight: 700;",
    "  color: #211408;",
    "  line-height: 1.4;",
    "  margin-bottom: clamp(8px, 1.8vw, 10px);",
    "  white-space: normal;",
    "  letter-spacing: 0;",
    "}",
    "#footer-hosts-grid .host-name-part,",
    "#footer-hosts-grid .host-name-conj {",
    "  display: block;",
    "}",
    "#footer-hosts-grid .host-name-part {",
    "  white-space: nowrap;",
    "}",
    "#footer-hosts-grid .host-name-conj {",
    "  line-height: 1.25;",
    "}",
    "#footer-hosts-grid .host-details {",
    "  font-size: clamp(13.5px, 3.65vw, 18px);",
    "  font-weight: 500;",
    "  color: #362310;",
    "  line-height: 1.55;",
    "  text-wrap: balance;",
    "}",
    "#footer-hosts-grid .host-role {",
    "  font-size: 1.03em;",
    "  font-weight: 600;",
    "  color: #5e3a0c;",
    "  margin-bottom: 3px;",
    "}",
    "#footer-hosts-grid .host-mobile-section {",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  gap: clamp(5px, 1.4vw, 8px);",
    "  margin-top: 2px;",
    "  width: 100%;",
    "}",
    "#footer-hosts-grid .host-mobile-label {",
    "  font-size: clamp(13px, 3.4vw, 17px);",
    "  font-weight: 600;",
    "  color: #6b4614;",
    "  line-height: 1.3;",
    "}",
    "#footer-hosts-grid .host-phones-list {",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  justify-content: center;",
    "  gap: clamp(6px, 1.6vw, 9px);",
    "  width: 100%;",
    "}",
    "#footer-hosts-grid .host-phone-link {",
    "  display: inline-flex;",
    "  align-items: center;",
    "  justify-content: center;",
    "  gap: clamp(4px, 1.2vw, 6px);",
    "  padding: clamp(4.5px, 1.1vw, 6px) clamp(10px, 2.6vw, 15px);",
    "  border-radius: 999px;",
    "  background: rgba(212, 175, 55, 0.12);",
    "  border: 1px solid rgba(186, 138, 44, 0.38);",
    "  color: #2b1a09;",
    "  font-size: clamp(12.5px, 3.3vw, 18px);",
    "  font-weight: 600;",
    "  font-variant-numeric: tabular-nums;",
    "  white-space: nowrap;",
    "  text-decoration: none;",
    "  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;",
    "}",
    "#footer-hosts-grid .host-phone-link:hover,",
    "#footer-hosts-grid .host-phone-link:focus-visible {",
    "  background: rgba(212, 175, 55, 0.24);",
    "  border-color: #9e6e18;",
    "  color: #6a4208;",
    "  transform: translateY(-1px);",
    "}",
    "#footer-hosts-grid .host-phone-icon {",
    "  width: clamp(12px, 3vw, 14px);",
    "  height: clamp(12px, 3vw, 14px);",
    "  color: #8f6216;",
    "  flex-shrink: 0;",
    "}",

    /* Back to Top button polish */
    "footer button {",
    "  margin-top: 4px !important;",
    "  margin-bottom: 12px !important;",
    "  box-shadow: 0 6px 18px rgba(122, 79, 17, 0.22) !important;",
    "}",
    "footer button span {",
    "  font-family: 'Tiro Devanagari Hindi', Georgia, serif !important;",
    "  letter-spacing: 0 !important;",
    "  text-transform: none !important;",
    "  font-size: 15px !important;",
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
    "  footer h4 { font-size: 32px !important; }",
    "  footer [aria-label='Ornate Gold Floral Divider'] { width: 260px !important; height: 30px !important; }",
    "}",

    /* Desktop spacing & single-line स्वागतकर्ता name */
    "@media (min-width: 720px) {",
    "  #footer-hosts-grid {",
    "    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);",
    "    gap: 18px;",
    "    margin: 22px auto 26px;",
    "  }",
    "  #footer-hosts-grid .host-col {",
    "    padding: 22px 16px 20px;",
    "  }",
    "  #footer-hosts-grid .host-heading {",
    "    font-size: 25px;",
    "  }",
    "  #footer-hosts-grid .host-name,",
    "  #footer-hosts-grid .host-name-single {",
    "    font-size: 19.5px;",
    "    line-height: 1.42;",
    "  }",
    "  #footer-hosts-grid .host-name-single {",
    "    white-space: nowrap;",
    "  }",
    "  #footer-hosts-grid .host-name-part,",
    "  #footer-hosts-grid .host-name-conj {",
    "    display: inline;",
    "    line-height: inherit;",
    "  }",
    "  #footer-hosts-grid .host-details {",
    "    font-size: 18px;",
    "  }",
    "  #footer-hosts-grid .host-mobile-label {",
    "    font-size: 17px;",
    "  }",
    "  #footer-hosts-grid .host-phone-link {",
    "    font-size: 18px;",
    "    padding: 6px 15px;",
    "  }",
    "  #footer-hosts-grid .host-phone-icon {",
    "    width: 14px;",
    "    height: 14px;",
    "  }",
    "}"
  ].join("\n");
  document.head.appendChild(style);
})();

// Hide Share Invitation button, translate labels to Hindi, and enhance footer with frame & hosts cards.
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

  var phoneSvg =
    '<svg class="host-phone-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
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

    // 4. Footer enhancements: ornate corners, स्वागतकर्ता / आकांक्षी cards, Hindi Back-to-Top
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

        // Card 1: स्वागतकर्ता
        var leftCol = document.createElement("div");
        leftCol.className = "host-col";

        var leftHeading = document.createElement("div");
        leftHeading.className = "host-heading";
        leftHeading.textContent = swagat.heading || "स्वागतकर्ता";
        leftCol.appendChild(leftHeading);

        var leftName = document.createElement("div");
        leftName.className = "host-name host-name-single";
        var rawSwagatName = swagat.name || "रीता शर्मा एवं बिक्रमेंद्र कुमार शर्मा";
        var swagatNameParts = rawSwagatName.split(/\s+एवं\s+/);
        if (swagatNameParts.length === 2) {
          var partOne = document.createElement("span");
          partOne.className = "host-name-part";
          partOne.textContent = swagatNameParts[0];

          var partConj = document.createElement("span");
          partConj.className = "host-name-conj";
          partConj.textContent = " एवं ";

          var partTwo = document.createElement("span");
          partTwo.className = "host-name-part";
          partTwo.textContent = swagatNameParts[1];

          leftName.appendChild(partOne);
          leftName.appendChild(partConj);
          leftName.appendChild(partTwo);
        } else {
          leftName.textContent = rawSwagatName;
        }
        leftCol.appendChild(leftName);

        if (contacts.length) {
          var mobileSection = document.createElement("div");
          mobileSection.className = "host-mobile-section";

          var mobileLabel = document.createElement("div");
          mobileLabel.className = "host-mobile-label";
          mobileLabel.textContent = (swagat.mobileLabel || "मोबाइल").replace(/:$/, "") + ":";
          mobileSection.appendChild(mobileLabel);

          var phonesList = document.createElement("div");
          phonesList.className = "host-phones-list";

          contacts.forEach(function (contact) {
            var numStr = String(contact).replace(/[^\d+]/g, "");
            var phoneLink = document.createElement("a");
            phoneLink.className = "host-phone-link";
            phoneLink.href = "tel:+91" + numStr;
            phoneLink.innerHTML = phoneSvg + "<span>" + contact + "</span>";
            phonesList.appendChild(phoneLink);
          });

          mobileSection.appendChild(phonesList);
          leftCol.appendChild(mobileSection);
        }

        // Card 2: आकांक्षी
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
          "पूर्व प्राचार्य",
          "एस.एच.मेडिकल कॉलेज ग्वालियर, म.प्र."
        ];
        detailLines.forEach(function (lineText, idx) {
          var dLine = document.createElement("div");
          if (idx === 0) {
            dLine.className = "host-role";
          }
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