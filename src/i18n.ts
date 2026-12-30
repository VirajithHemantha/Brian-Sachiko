// Page wording in both languages. Wedding details live in invitation.ts.
export type Lang = "si" | "en";

export const LANGUAGES: { key: Lang; label: string }[] = [
  { key: "si", label: "සිංහල" },
  { key: "en", label: "English" },
];

const si = {
  days: "දින",
  hours: "පැය",
  minutes: "මිනිත්තු",
  seconds: "තත්පර",
  programmeTitle: "උත්සව සැලැස්ම",
  inviteTitle: "විවාහ ආරාධනයයි",
  coverTitle: "මංගල ආරාධනය",
  coverButton: "ආරාධනා පත්‍රය බලන්න",
  clickToStart: "ආරම්භ කිරීමට ක්ලික් කරන්න",
  enter: "ආරාධනයට පිවිසෙන්න",
  close: "වසා දමන්න",
  and: "සහ",
  heroText: "අපගේ ජීවිතයේ අමතක නොවන සුබ මොහොත ඔබ සමඟ බෙදා ගැනීමට කැමැත්තෙමු!",
  blessing: "ශ්‍රී සුබ මංගලම්",
  inviteLead: "අතිනත ගැනීමේ ප්‍රීතිය නිමිත්තෙන්",
  inviteEnd: "කෙරෙන සුහද ඇරයුමයි මේ.",
  date: "දිනය",
  time: "වේලාව",
  venue: "ස්ථානය",
  morning: "උදෑසන මංගල උත්සවය",
  reception: "රාත්‍රී මංගල උත්සවය",
  viewMap: "සිතියමෙන් බලන්න",
  countdownTitle: "සුබ මොහොත එළඹෙන තුරු",
  venueTitle: "උත්සව ස්ථානය",
  rsvpTitle: "පැමිණීම දන්වන්න",
  rsvpText: "ඔබගේ පැමිණීම අපට මහත් සතුටකි. කරුණාකර කලින් දන්වන්න.",
  fullName: "සම්පූර්ණ නම",
  yourName: "ඔබගේ නම",
  attendingQ: "සහභාගි වෙනවාද?",
  attendYes: "සතුටින් සහභාගි වෙමි",
  attendNo: "සහභාගි විය නොහැක",
  guestCount: "පැමිණෙන ගණන",
  optional: "(අවශ්‍ය නම්)",
  wishes: "සුබ පැතුම්",
  wishesPlaceholder: "නව යුවළට ඔබගේ ආදරණීය සුබ පැතුම් ලියන්න...",
  rsvpSuccess: "ඔබගේ පිළිතුර සාර්ථකව යවා ඇත. ස්තූතියි!",
  rsvpError: "කරුණාකර ඔබගේ නම ඇතුළත් කර නැවත උත්සාහ කරන්න.",
  sending: "යවමින්...",
  send: "පිළිතුර යවන්න",
  inquiries: "විමසීම් සඳහා",
  thanks: "ස්තූතියි",
  thanksText: "සෙනෙහසින් ලියැවෙන අපගේ ජීවිත කතාවේ සුන්දරතම දිනය, ඔබගේ පැමිණීමෙන් තවත් අර්ථවත් වනු ඇතැයි අප විශ්වාස කරමු.",
  pageTitle: "බ්‍රයන් සහ සචිකෝගේ විවාහ ආරාධනය",
};

const en: typeof si = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  programmeTitle: "Order of Events",
  inviteTitle: "You're Invited",
  coverTitle: "Wedding Invitation",
  coverButton: "View Invitation",
  clickToStart: "Click to begin",
  enter: "Enter Invitation",
  close: "Close",
  and: "&",
  heroText: "We would love to share this unforgettable moment of our lives with you!",
  blessing: "Wedding Reception",
  inviteLead: "Request the pleasure of the presence of",
  inviteEnd: "to celebrate our marriage",
  date: "Date",
  time: "Time",
  venue: "Venue",
  morning: "Morning Function",
  reception: "Night Function",
  viewMap: "View on Map",
  countdownTitle: "Until the Big Day",
  venueTitle: "Reception Venue",
  rsvpTitle: "Will You Join Us?",
  rsvpText: "Your presence would mean so much to us. Please let us know in advance.",
  fullName: "Full Name",
  yourName: "Your name",
  attendingQ: "Will you be attending?",
  attendYes: "Happily attending",
  attendNo: "Unable to attend",
  guestCount: "Number of guests",
  optional: "(optional)",
  wishes: "Wishes",
  wishesPlaceholder: "Write your wishes for the couple...",
  rsvpSuccess: "Your response has been sent. Thank you!",
  rsvpError: "Please enter your name and try again.",
  sending: "Sending...",
  send: "Send Response",
  inquiries: "For Inquiries",
  thanks: "With Gratitude",
  thanksText: "Your presence will make the most beautiful day of our story all the more meaningful.",
  pageTitle: "Brian & Sachiko's Wedding Invitation",
};

export const TEXT = { si, en };

const STORAGE_KEY = "invitation-lang";

// A language set in the guest's link (?l=en) wins over the saved choice.
// Storage can be blocked in private or in-app browsers; Sinhala is the default.
export const loadLang = (): Lang => {
  const linkLang = new URLSearchParams(window.location.search).get("l");
  if (linkLang === "en" || linkLang === "si") return linkLang;
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "si";
  } catch {
    return "si";
  }
};

export const saveLang = (lang: Lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // The choice still applies to this visit.
  }
};
