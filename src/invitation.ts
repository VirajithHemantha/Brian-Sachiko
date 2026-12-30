// Wedding details shared by the invitation page and the /admin link generator.
export const INVITATION = {
  couple: {
    bride: "සචිකෝ",
    groom: "බ්‍රයන්",
    brideFull: "සචිකෝ",
    groomFull: "බ්‍රයන්",
  },
  parents: {
    bride: "ධම්මික මහතා සහ මහත්මිය",
    groom: "බෙනට් මහතා සහ මහත්මිය",
  },
  date: {
    displayNumeric: "04 . 03 . 2027",
    displayLong: "වර්ෂ 2027 ක් වූ මාර්තු මස 04 වන බ්‍රහස්පතින්දා",
    countdownTarget: "2027-03-04T09:00:00+05:30",
    countdownCaption: "2027 මාර්තු 04 බ්‍රහස්පතින්දා",
  },
  time: {
    morning: "පෙ.ව. 9:00 සිට ප.ව. 1:50 දක්වා",
    reception: "ප.ව. 5:30 සිට ප.ව. 11:30 දක්වා",
  },
  timeline: [
    {
      time: "පෙ.ව. 9:00",
      title: "උදෑසන උත්සවයේ ආරම්භය",
      description: "උදෑසන මංගල උත්සවය ආරම්භ වීම",
      icon: "/icon_start_clear.png",
    },
    {
      time: "ප.ව. 1:50",
      title: "උදෑසන උත්සවයේ අවසානය",
      description: "උදෑසන මංගල උත්සවය අවසන් වීම",
      icon: "/icon_dance_clear.png",
    },
    {
      time: "ප.ව. 5:30",
      title: "රාත්‍රී උත්සවයේ ආරම්භය",
      description: "රාත්‍රී මංගල උත්සවය ආරම්භ වීම",
      icon: "/icon_start_clear.png",
    },
    {
      time: "ප.ව. 11:30",
      title: "රාත්‍රී උත්සවයේ අවසානය",
      description: "සුන්දර මතකයන් සමඟ සමුගැනීම",
      icon: "/icon_dance_clear.png",
    },
  ],
  contacts: [
    { name: "බ්‍රයන්", phone: "071 731 0445", tel: "+94717310445" },
    // Japanese mobile number, so it dials with +81.
    { name: "සචිකෝ", phone: "080 1980 6955", tel: "+818019806955" },
  ],
  venue: {
    name: "Paradise Inn",
    city: "Bolgoda",
    nameSinhala: "පැරඩයිස් ඉන්",
    addressSinhala: "බොල්ගොඩ.",
    mapQuery: "Paradise Inn, Bolgoda, Sri Lanka",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Paradise+Inn+Bolgoda+Sri+Lanka",
  },

} as const;

// English version, worded as on the printed card.
const INVITATION_EN = {
  couple: {
    bride: "Sachiko",
    groom: "Brian",
    brideFull: "Sachiko",
    groomFull: "Brian",
  },
  parents: {
    bride: "Mr. & Mrs. Dhammika",
    groom: "Mr. & Mrs. Benat",
  },
  date: {
    ...INVITATION.date,
    displayLong: "Thursday, 4 March 2027",
    countdownCaption: "Thursday, 4 March 2027",
  },
  time: {
    morning: "9.00 a.m. to 1.50 p.m.",
    reception: "5.30 p.m. to 11.30 p.m.",
  },
  timeline: [
    {
      time: "9.00 a.m.",
      title: "Morning Function Begins",
      description: "Welcome to our morning function",
      icon: "/icon_start_clear.png",
    },
    {
      time: "1.50 p.m.",
      title: "Morning Function Ends",
      description: "The morning celebrations conclude",
      icon: "/icon_dance_clear.png",
    },
    {
      time: "5.30 p.m.",
      title: "Night Function Begins",
      description: "Welcome to our night function",
      icon: "/icon_start_clear.png",
    },
    {
      time: "11.30 p.m.",
      title: "Night Function Ends",
      description: "Farewell, with beautiful memories",
      icon: "/icon_dance_clear.png",
    },
  ],
  contacts: [
    { ...INVITATION.contacts[0], name: "Brian" },
    { ...INVITATION.contacts[1], name: "Sachiko" },
  ],
  venue: {
    ...INVITATION.venue,
    nameSinhala: "Paradise Inn",
    addressSinhala: "Bolgoda",
  },
} as const;

export const INVITATIONS = { si: INVITATION, en: INVITATION_EN } as const;
