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
    countdownTarget: "2027-03-04T17:30:00+05:30",
    countdownCaption: "2027 මාර්තු 04 බ්‍රහස්පතින්දා",
  },
  time: {
    reception: "ප.ව. 5:30 සිට ප.ව. 11:30 දක්වා",
  },
  timeline: [
    {
      time: "ප.ව. 5:30",
      title: "සාදයේ ආරම්භය",
      description: "සන්ධ්‍යා මංගල සාදය ආරම්භ වීම",
      icon: "/icon_start_clear.png",
    },
    {
      time: "ප.ව. 11:30",
      title: "සාදයේ අවසානය",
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
    reception: "5.30 p.m. to 11.30 p.m.",
  },
  timeline: [
    {
      time: "5.30 p.m.",
      title: "Reception Begins",
      description: "Welcome to our evening reception",
      icon: "/icon_start_clear.png",
    },
    {
      time: "11.30 p.m.",
      title: "Reception Ends",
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
