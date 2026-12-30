// The site's own words for its chrome, its tool and its states, keyed and
// returned in the page's language: a client component never writes copy itself
// and never imports lib/site-config — it receives `t` (this record) as a prop.

export type UiStrings = Record<string, string>;

const en: UiStrings = {
  // Chrome
  skipToContent: "Skip to content",
  primaryNav: "Primary",

  // Build board (the home tool)
  boardLabel: "Mac client build status board",
  boardHint: "Pick what your Mac shows — the matched fix appears below.",
  toolHint: "Not sure which fix you need? Use the symptom finder above; today's Mac build is on [/updates/](/updates/) and reinstall steps are on [/install/](/install/).",
  symptomLabel: "What is happening?",
  symptomLoop: "The update screen loops",
  symptomNoOpen: "The app won't open at all",
  symptomFails: "The update fails mid-download",
  symptomToday: "Just want today's build",
  findFix: "Find my fix",
  fixHeading: "Suggested fix",
  fixLoopTitle: "Break the update loop",
  fixLoopBody: "Quit Roblox, drag the app from Applications to Trash, and install a fresh copy from the Roblox website. The reinstall clears the cached files the loop keeps re-reading, and the update screen stops coming back.",
  fixNoOpenTitle: "Reinstall to get it opening",
  fixNoOpenBody: "Drag the app from Applications to Trash, download the installer again from the Roblox website, and sign in. Your account, avatar and items live on Roblox's servers — reinstalling removes nothing.",
  fixFailsTitle: "Turn off your VPN",
  fixFailsBody: "Switch off any VPN and run the update again — most failed Mac updates are the VPN interfering with Roblox's servers.",
  fixTodayTitle: "The table above is today's build",
  fixTodayBody: "The row dated most recently is the exact build Roblox's version service was serving on that date. Launch any game and the client settles onto the same build on its own — nothing on your Mac needs changing.",
  fixNoMatch: "That symptom has no tested fix on this page yet — pick one from the list.",
  stampChecked: "Checked {date}",
  statusStripLabel: "Current build status",
  asideLink: "See the version history",
  tableLastChecked: "Last checked",

  // Closing bands
  closingTitle: "Pick your symptom and get back past the update",
  closingLine: "The board re-checks the build table every time we publish, and every check is dated.",
  faqSectionTitle: "Questions about the history",
  updatesClosingTitle: "Fix the update from the quick-fix page",
  installFaqTitle: "Questions about installing",
  installClosingTitle: "Installed — keep it updated",
  installClosingLine: "If the update screen ever loops or a download fails, the quick-fix page names what your Mac shows and hands over the matched fix.",
  updatesClosingLine: "The home page carries the same build table with the symptom finder beside it: pick what your Mac shows and the matched fix appears under the table.",
  updateTroubleshootingFaqTitle: "Questions about a Mac that won't update",
  updateTroubleshootingClosingTitle: "From the causes to your fix",
  updateTroubleshootingClosingLine: "The quick-fix page names what your screen shows and hands over the matched fix beside the current dated build table.",
  updateNotesTroubleshootingNote: "If a fix on this page doesn't clear your client, the causes have a page of their own.",
  updateNotesTroubleshootingLinkLabel: "Open the troubleshooting guide: every verified cause and the fix order.",
  installTroubleshootingNote: "If a later update stalls or loops on the install you just made, the causes have a page of their own.",
  installTroubleshootingLinkLabel: "Open the troubleshooting guide.",
  updateNotesFaqTitle: "Questions about Mac updates",
  updateNotesClosingTitle: "From the notes to a fix",
  updateNotesClosingLine: "If reading the build table shows your Mac is stuck rather than just behind, the quick-fix page names what your screen shows and hands over the matched fix.",
  updatesRelatedLinkLabel: "Read the update notes: what changed in the current Mac build, and how Mac updates actually work.",
  installRelatedNote: "Installed is not the end of it: Roblox keeps pushing new Mac builds without telling you what changed.",
  installRelatedLinkLabel: "Read the update notes for the current build.",
  legalUpdated: "Last updated",
  imageCredit: "Photo: Pexels",

  // Contact form
  contactName: "Your name (optional)",
  contactEmail: "Your email (for a reply)",
  contactEmailPlaceholder: "you@example.com",
  contactMessage: "What stopped working?",
  contactMessagePlaceholder: "The step you followed, the exact message you saw, and what happened instead.",
  contactSubmit: "Send report",
  contactSending: "Sending…",
  contactClosingTitle: "Write the report now",
  contactClosingLine: "The form at the top of this page is the fastest way to reach the owner — the more specific the message, the faster the page gets re-checked.",
  contactStatusSent: "Thanks — your report is stored. The owner reads these messages and re-checks the page.",
  contactStatusError: "The report could not be stored. Please try again in a moment.",
  contactStatusInvalid: "Write what stopped working, and add an email so we can reply.",
  contactFormNote: "Only what you write here is stored, so the owner can read and answer it.",
  contactPrivacyLink: "Privacy Policy",
};

const strings: Record<string, UiStrings> = { en };

export type UiLanguage = keyof typeof strings;

export function uiStringsFor(language?: string): UiStrings {
  return strings[language ?? "en"] ?? strings.en;
}
