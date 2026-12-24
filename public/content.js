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
    blessingLineOne: "With the Divine Blessings of",
    blessingLineTwo: "Lord Ganesha",
    invitationLine: "inviting you to",
    titleMain: "गृह प्रवेश",
    titleScript: "समारोह"
  },

  heroImage: "/decor/door.png",

  hosts: {
    familyNames: "",
    greeting: "YOU ARE INVITED",
    subHeading: "",
    scriptTagline: "हमारा नया घर",
    quote: "A place called home, where every corner holds a memory and every moment becomes a blessing."
  },

  blessings: {
    heading: "SEEKING",
    title: "Divine Blessings",
    openingSentiment: "हमारे परिवार में एक हर्षोल्लास एवं शुभ अवसर आने वाला है। आपसे सविनय अनुरोध है कि आप सपरिवार इस उत्सव में पधारें और हमें अपना स्नेह एवं शुभ आशीर्वाद प्रदान करें।",
    invitationRequest: "Dr. B. D. Sharma cordially invite you to join us for the auspicious occasion of our GRIHA PRAVESH",
    fullMessage: "हमारे परिवार में एक हर्षोल्लास एवं शुभ अवसर आने वाला है। आपसे सविनय अनुरोध है कि आप सपरिवार इस उत्सव में पधारें और हमें अपना स्नेह एवं शुभ आशीर्वाद प्रदान करें।",
    invitationLead: "",
    ceremonyTitle: "गृह प्रवेश"
  },

  // The three DATE / TIME / CEREMONY tiles.
  eventCard: {
    day: "Saturday",
    date: "16th January 2027",
    time: "7:30 AM",
    timeSub: "Onwards",
    ceremony: "Housewarming",
    ceremonySub: "Followed by Lunch"
  },

  // Used by both the countdown timer and Add to Calendar.
  // Format: YYYY-MM-DDTHH:mm:ss+05:30 for India time.
  eventDateISO: "2027-01-16T07:30:00+05:30",

  eventDetails: [
    {
      id: "date",
      icon: "calendar",
      label: "DATE",
      value: "January 16, 2027",
      badge: "Saturday",
      subValue: "Auspicious Griha Pravesh Day"
    },
    {
      id: "time",
      icon: "clock",
      label: "TIME",
      value: "7:30 AM",
      badge: "Onwards",
      subValue: "Celebration & Auspicious Puja"
    }
  ],

  venueDetails: {
    name: "",
    addressLine1: "Bharat Garden Rd, Nanhey Park",
    addressLine2: "Om Vihar, Uttam Nagar, Delhi - 110059",
    cityBadge: "Delhi",
    address: "Bharat Garden Rd, Nanhey Park, Om Vihar, Uttam Nagar, Delhi - 110059",
    googleMapsUrl: "https://maps.app.goo.gl/vduYYVh82y5BL5oj6?g_st=it",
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
    summary: "Griha Pravesh Ceremony",
    description: "Auspicious Griha Pravesh Housewarming Ceremony. Join us with your family to celebrate our new beginning.",
    location: "Bharat Garden Rd, Nanhey Park, Om Vihar, Uttam Nagar, Delhi - 110059",
    fileName: "Aashraya-Griha-Pravesh.ics"
  },

  share: {
    title: "",
    message: ""
  },

  footer: {
    closingHeading: "Best Wishes & Warm Regards",
    subHeading: "We eagerly look forward to your gracious presence & blessings",
    closingScript: "",
    brandUrl: "",
    brand: ""
  }
};

// Keep the browser tab title in sync with pageTitle above.
document.title = window.AASHRAYA_CONTENT.pageTitle;
window.AASHRAYA_CONTENT_VERSION = "2.1-editable";
console.info("[AASHRAYA] Editable content loaded:", window.AASHRAYA_CONTENT.pageTitle);

// Hide Share Invitation button once rendered.
(function hideRemovedSections() {
  function applyRemovals() {
    document.querySelectorAll("button, a").forEach(function (el) {
      var text = (el.textContent || "").trim().toLowerCase();
      if (text.includes("share invitation") || text === "share") {
        el.style.display = "none";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyRemovals);
  } else {
    applyRemovals();
  }

  var observer = new MutationObserver(applyRemovals);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();