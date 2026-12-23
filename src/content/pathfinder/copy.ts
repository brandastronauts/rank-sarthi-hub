import type { PathfinderLang } from "./data";

/** Every visible string of the Pathfinder tool, in both languages. No dates, eligibility or outcome claims. */
export interface PathfinderCopy {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  /** The same headline in the other language, shown under the H1. */
  h1Other: string;
  intro: string;
  privacyNote: string;
  switchLabel: string;
  switchAria: string;
  heroIntro: string;
  heroCta: string;
  freeFact: string;
  opportunityFact: string;
  photoAlt: string;
  photoLabel: string;
  builderEyebrow: string;
  progressLabel: string;
  classStep: string;
  interestsStep: string;
  roadmapStep: string;
  selectedCount: (n: number) => string;
  exploreNow: string;
  comingNext: string;
  toolHeading: string;
  step: (n: number) => string;
  classLegend: string;
  classHint: string;
  interestLegend: string;
  interestHint: string;
  submit: string;
  needClass: string;
  needInterest: string;
  resultsHeading: string;
  summary: (cls: string, interests: string) => string;
  nowHeading: (cls: string) => string;
  nowCount: (n: number) => string;
  nextHeading: (cls: string) => string;
  nextIntro: (cls: string) => string;
  emptyWithNext: (cls: string, next: string) => string;
  emptyNoNext: (cls: string) => string;
  showMore: (n: number) => string;
  listedFor: string;
  timing: string;
  noTiming: string;
  guide: string;
  guideRef: (chapter: number, page: number) => string;
  matched: string;
  sourceLink: (host: string) => string;
  sourceAria: (title: string, host: string) => string;
  sourcePartial: string;
  sourceGeneral: string;
  universalHeading: string;
  universalBody: string;
  edit: string;
  reset: string;
  print: string;
  disclaimerHeading: string;
  disclaimer: string[];
  howHeading: string;
  how: { title: string; body: string }[];
  familyHeading: string;
  family: { title: string; body: string }[];
  allHeading: string;
  allIntro: string;
  allSummary: string;
  faqHeading: string;
  faq: { q: string; a: string }[];
  linksHeading: string;
  linksIntro: string;
  links: { label: string; body: string; href: string }[];
}

const en: PathfinderCopy = {
  seoTitle: "Pathfinder: Find Your Next Academic Opportunity (Class 8–12) | Rank Sarthi",
  seoDescription:
    "Pick your class (VIII–XII) and interests to see Olympiads, scholarships, entrance exams and study routes worth exploring, with typical timing and source links to check.",
  eyebrow: "Free tool · Classes VIII–XII",
  h1: "Pathfinder — Find your next academic opportunity",
  h1Other: "पाथफ़ाइंडर — अपना अगला शैक्षणिक अवसर खोजें",
  intro:
    "Tell Pathfinder your class and what interests you. It lists the Olympiads, scholarships, entrance exams and study routes that are worth exploring now, and the ones that open up next year.",
  privacyNote: "No sign-up and no personal details. Your choices stay in this browser tab and are not sent to Rank Sarthi.",
  switchLabel: "हिंदी में देखें",
  switchAria: "View Pathfinder in Hindi. Your class and interests are kept.",
  heroIntro: "Explore Olympiads, scholarships, entrance exams and study routes for your class — and see what comes next year.",
  heroCta: "Build my roadmap",
  freeFact: "Free to explore · No sign-up",
  opportunityFact: "42 opportunities · Classes VIII–XII",
  photoAlt: "Indian school students exploring study pathways together with a laptop and notebook in a library",
  photoLabel: "Representative image · AI-generated",
  builderEyebrow: "Your next step starts here",
  progressLabel: "Roadmap builder steps",
  classStep: "Class",
  interestsStep: "Interests",
  roadmapStep: "Roadmap",
  selectedCount: (n) => `${n} ${n === 1 ? "interest" : "interests"} selected`,
  exploreNow: "Explore now",
  comingNext: "Coming next year",
  toolHeading: "Build your roadmap",
  step: (n) => `Step ${n} of 3`,
  classLegend: "Which class are you in?",
  classHint: "Choose one.",
  interestLegend: "What interests you?",
  interestHint: "Choose one or more. Your roadmap includes anything that matches at least one of them.",
  submit: "Show my roadmap",
  needClass: "Choose your class to continue.",
  needInterest: "Choose at least one interest to continue.",
  resultsHeading: "Your roadmap",
  summary: (cls, interests) => `${cls} · ${interests}`,
  nowHeading: (cls) => `Worth exploring in ${cls}`,
  nowCount: (n) => (n === 1 ? "1 entry matches at least one of your interests." : `${n} entries match at least one of your interests.`),
  nextHeading: (cls) => `Coming up in ${cls}`,
  nextIntro: (cls) => `These are listed from ${cls} onwards. Knowing about them a year early gives you time to plan.`,
  emptyWithNext: (cls, next) =>
    `Nothing in the Pathfinder list matches these interests for ${cls} yet. That is common in earlier classes. Try adding another interest, or see what comes up in ${next} below.`,
  emptyNoNext: (cls) => `Nothing in the Pathfinder list matches these interests for ${cls}. Try adding another interest.`,
  showMore: (n) => `Show ${n} more`,
  listedFor: "Listed for",
  timing: "Typical timing (indicative)",
  noTiming: "No typical timing listed",
  guide: "In the Pathfinder guide",
  guideRef: (chapter, page) => `Chapter ${chapter}, page ${page} (English edition)`,
  matched: "Matches your interest in",
  sourceLink: (host) => `Start checking at ${host}`,
  sourceAria: (title, host) => `${title}: start checking at ${host} (opens in a new tab)`,
  sourcePartial: "This link covers only part of this entry. Look up the other bodies named above separately.",
  sourceGeneral: "This is a general starting point and is not specific to this topic.",
  universalHeading: "Reading for every student",
  universalBody: "Whatever you selected, the Pathfinder guide suggests reading these two chapters first.",
  edit: "Edit preferences",
  reset: "Start over",
  print: "Print or save roadmap",
  disclaimerHeading: "Before you rely on this",
  disclaimer: [
    "Timings are typical months from past years. They are indicative and are not confirmed dates.",
    "Rules, eligibility, fees and schedules change. Always check the latest official notification before you act.",
    "Source links are starting points for your own checking. Rank Sarthi is not affiliated with these organisations.",
    "Appearing in your roadmap does not mean you are eligible, and nothing here guarantees a scholarship, selection or admission.",
    "Stream and interest choices here are for exploring. They do not decide which courses you can be admitted to.",
  ],
  howHeading: "How Pathfinder works",
  how: [
    { title: "Select your class", body: "Pathfinder covers Classes VIII to XII." },
    { title: "Choose your interests", body: "Pick one or several. If you are not sure yet, choose “Not sure yet”." },
    { title: "See your roadmap", body: "You get what is listed for your class now, and what is first listed for the next class." },
  ],
  familyHeading: "For students and parents",
  family: [
    {
      title: "Use it to start a conversation",
      body: "The roadmap is a list of things to look into, not a plan to follow line by line. Pick two or three entries and read about them together.",
    },
    {
      title: "Look one year ahead",
      body: "Many entries need enrolment through school or months of lead time. The “Coming up” section shows what first appears in the next class.",
    },
    {
      title: "Check before you commit",
      body: "Open the source link, find the current notification and confirm eligibility, dates and fees there. Ask your school about entries that need school nomination.",
    },
    {
      title: "Print it and come back",
      body: "Use “Print or save roadmap” to keep a copy. Interests change, so it is worth trying again after a few months.",
    },
  ],
  allHeading: "Everything in the Pathfinder list",
  allIntro: "The tool draws on 42 entries across 10 interest areas. This is the complete list, with the classes each entry is listed for and its typical timing.",
  allSummary: "Show all 42 entries",
  faqHeading: "Questions about Pathfinder",
  faq: [
    { q: "Do I need to sign up or share personal details?", a: "No. Pathfinder asks only for your class and interests, and it works without an account." },
    {
      q: "Where do my class and interests go?",
      a: "They stay in your browser tab so they survive a language switch or a refresh. They are not put in the page address and Pathfinder does not send them to Rank Sarthi.",
    },
    {
      q: "Are the timings confirmed dates?",
      a: "No. They are typical months and are only indicative. Check the organiser's latest official notification for actual dates.",
    },
    {
      q: "If something appears in my roadmap, am I eligible for it?",
      a: "Not necessarily. The roadmap shows what is generally listed for your class. Eligibility depends on the organiser's current rules, which you need to check yourself.",
    },
    {
      q: "Can I choose more than one interest?",
      a: "Yes. The roadmap includes every entry that matches at least one of the interests you choose.",
    },
    {
      q: "What do the chapter and page numbers mean?",
      a: "They point to where the topic is covered in the Pathfinder guide. The English and Hindi editions use different page numbers for some chapters, so each page shows the numbers for its own edition.",
    },
    {
      q: "Why is there no “Coming up” section for Class XII?",
      a: "Pathfinder covers Classes VIII to XII, so there is no later class to preview.",
    },
  ],
  linksHeading: "Preparing for JEE, NEET or NDA?",
  linksIntro: "Pathfinder is useful on its own. If one of these exams is already your goal, these Rank Sarthi pages may help.",
  links: [
    { label: "JEE or NEET diagnostic", body: "Choose your exam to continue to the diagnostic.", href: "/diagnostic" },
    { label: "JEE preparation", body: "Syllabus, chapters and tools for JEE Main & Advanced.", href: "/jee" },
    { label: "NEET preparation", body: "Syllabus, NCERT mapping and tools for NEET UG.", href: "/neet" },
    { label: "Free NDA resources", body: "Previous year papers and NDA guidance.", href: "/nda/previous-year-papers" },
    { label: "Free tools", body: "Score and study calculators.", href: "/tools" },
  ],
};

const hi: PathfinderCopy = {
  seoTitle: "पाथफ़ाइंडर: क्लास 8–12 के लिए अगला शैक्षणिक अवसर खोजें | Rank Sarthi",
  seoDescription:
    "अपनी क्लास (8 से 12) और रुचियाँ चुनें और देखें कौन-से ओलंपियाड, स्कॉलरशिप, प्रवेश परीक्षाएँ और पढ़ाई के रास्ते देखने लायक हैं — सामान्य समय और जाँच के लिए स्रोत लिंक के साथ।",
  eyebrow: "मुफ़्त टूल · क्लास 8 से 12",
  h1: "पाथफ़ाइंडर — अपना अगला शैक्षणिक अवसर खोजें",
  h1Other: "Pathfinder — Find your next academic opportunity",
  intro:
    "पाथफ़ाइंडर को अपनी क्लास और अपनी रुचियाँ बताइए। यह उन ओलंपियाड, स्कॉलरशिप, प्रवेश परीक्षाओं और पढ़ाई के रास्तों की सूची दिखाता है जो अभी देखने लायक हैं, और वे भी जो अगले साल खुलते हैं।",
  privacyNote: "न साइन-अप, न कोई निजी जानकारी। आपके चुनाव इसी ब्राउज़र टैब में रहते हैं और Rank Sarthi को नहीं भेजे जाते।",
  switchLabel: "View in English",
  switchAria: "पाथफ़ाइंडर अंग्रेज़ी में देखें। आपकी क्लास और रुचियाँ बनी रहेंगी।",
  heroIntro: "अपनी क्लास के ओलंपियाड, स्कॉलरशिप, प्रवेश परीक्षाएँ और पढ़ाई के रास्ते खोजें — और देखें कि अगले साल क्या आएगा।",
  heroCta: "मेरा रोडमैप बनाएँ",
  freeFact: "मुफ़्त खोजें · साइन-अप नहीं",
  opportunityFact: "42 अवसर · क्लास 8 से 12",
  photoAlt: "लाइब्रेरी में लैपटॉप और नोटबुक के साथ पढ़ाई के रास्ते खोजते भारतीय स्कूली छात्र",
  photoLabel: "प्रतिनिधि तस्वीर · AI से बनाई गई",
  builderEyebrow: "आपका अगला क़दम यहाँ से शुरू होता है",
  progressLabel: "रोडमैप बनाने के चरण",
  classStep: "क्लास",
  interestsStep: "रुचियाँ",
  roadmapStep: "रोडमैप",
  selectedCount: (n) => `${n} ${n === 1 ? "रुचि चुनी गई" : "रुचियाँ चुनी गईं"}`,
  exploreNow: "अभी खोजें",
  comingNext: "अगले साल आने वाले अवसर",
  toolHeading: "अपना रोडमैप बनाइए",
  step: (n) => `चरण ${n} / 3`,
  classLegend: "आप किस क्लास में हैं?",
  classHint: "एक चुनें।",
  interestLegend: "आपकी रुचि किसमें है?",
  interestHint: "एक या एक से ज़्यादा चुनें। रोडमैप में वह सब आएगा जो इनमें से कम से कम एक से मेल खाता है।",
  submit: "मेरा रोडमैप दिखाएँ",
  needClass: "आगे बढ़ने के लिए अपनी क्लास चुनें।",
  needInterest: "आगे बढ़ने के लिए कम से कम एक रुचि चुनें।",
  resultsHeading: "आपका रोडमैप",
  summary: (cls, interests) => `${cls} · ${interests}`,
  nowHeading: (cls) => `${cls} में देखने लायक`,
  nowCount: (n) => (n === 1 ? "1 प्रविष्टि आपकी कम से कम एक रुचि से मेल खाती है।" : `${n} प्रविष्टियाँ आपकी कम से कम एक रुचि से मेल खाती हैं।`),
  nextHeading: (cls) => `${cls} में आगे आने वाला`,
  nextIntro: (cls) => `ये ${cls} से सूचीबद्ध हैं। एक साल पहले जान लेने से तैयारी की योजना बनाने का समय मिलता है।`,
  emptyWithNext: (cls, next) =>
    `पाथफ़ाइंडर सूची में ${cls} के लिए इन रुचियों से मेल खाती कोई प्रविष्टि अभी नहीं है। शुरुआती क्लासों में ऐसा होना आम है। एक और रुचि जोड़कर देखें, या नीचे देखें कि ${next} में क्या आता है।`,
  emptyNoNext: (cls) => `पाथफ़ाइंडर सूची में ${cls} के लिए इन रुचियों से मेल खाती कोई प्रविष्टि नहीं है। एक और रुचि जोड़कर देखें।`,
  showMore: (n) => `${n} और दिखाएँ`,
  listedFor: "इनके लिए सूचीबद्ध",
  timing: "सामान्य समय (अनुमानित)",
  noTiming: "कोई सामान्य समय सूचीबद्ध नहीं",
  guide: "पाथफ़ाइंडर गाइड में",
  guideRef: (chapter, page) => `अध्याय ${chapter}, पेज ${page} (हिंदी संस्करण)`,
  matched: "आपकी इस रुचि से मेल",
  sourceLink: (host) => `${host} पर जाँच शुरू करें`,
  sourceAria: (title, host) => `${title}: ${host} पर जाँच शुरू करें (नए टैब में खुलेगा)`,
  sourcePartial: "यह लिंक इस प्रविष्टि के केवल एक हिस्से के लिए है। ऊपर बताई गई बाकी संस्थाओं की जानकारी अलग से देखें।",
  sourceGeneral: "यह एक सामान्य शुरुआती लिंक है; ख़ास इसी विषय का नहीं है।",
  universalHeading: "हर छात्र के लिए पढ़ने लायक",
  universalBody: "आपने जो भी चुना हो, पाथफ़ाइंडर गाइड सबसे पहले ये दो अध्याय पढ़ने की सलाह देती है।",
  edit: "चुनाव बदलें",
  reset: "फिर से शुरू करें",
  print: "रोडमैप प्रिंट या सेव करें",
  disclaimerHeading: "इस पर भरोसा करने से पहले",
  disclaimer: [
    "समय पिछले सालों के सामान्य महीने हैं। ये केवल अनुमानित हैं, पक्की तारीख़ें नहीं।",
    "नियम, पात्रता, फ़ीस और कार्यक्रम बदलते रहते हैं। कोई भी क़दम उठाने से पहले ताज़ा आधिकारिक सूचना ज़रूर देखें।",
    "स्रोत लिंक आपकी अपनी जाँच की शुरुआत के लिए हैं। Rank Sarthi इन संस्थाओं से संबद्ध नहीं है।",
    "रोडमैप में दिखने का मतलब यह नहीं कि आप पात्र हैं, और यहाँ कुछ भी स्कॉलरशिप, चयन या दाख़िले की गारंटी नहीं देता।",
    "यहाँ स्ट्रीम और रुचि का चुनाव केवल खोजबीन के लिए है। इससे यह तय नहीं होता कि आपको किस कोर्स में दाख़िला मिल सकता है।",
  ],
  howHeading: "पाथफ़ाइंडर कैसे काम करता है",
  how: [
    { title: "अपनी क्लास चुनें", body: "पाथफ़ाइंडर क्लास 8 से 12 तक के लिए है।" },
    { title: "अपनी रुचियाँ चुनें", body: "एक या कई चुनें। अगर अभी पक्का नहीं है, तो “अभी पक्का नहीं” चुनें।" },
    { title: "अपना रोडमैप देखें", body: "आपको दिखेगा कि आपकी क्लास के लिए अभी क्या सूचीबद्ध है, और अगली क्लास में पहली बार क्या आता है।" },
  ],
  familyHeading: "छात्रों और अभिभावकों के लिए",
  family: [
    {
      title: "इसे बातचीत की शुरुआत बनाइए",
      body: "रोडमैप देखने-समझने लायक चीज़ों की सूची है, हूबहू पालन करने की योजना नहीं। दो-तीन प्रविष्टियाँ चुनें और उनके बारे में साथ बैठकर पढ़ें।",
    },
    {
      title: "एक साल आगे देखिए",
      body: "कई प्रविष्टियों के लिए स्कूल के ज़रिए नामांकन या कई महीनों की तैयारी चाहिए। “आगे आने वाला” हिस्सा दिखाता है कि अगली क्लास में पहली बार क्या आता है।",
    },
    {
      title: "फ़ैसले से पहले जाँचिए",
      body: "स्रोत लिंक खोलें, ताज़ा सूचना ढूँढें और वहीं पात्रता, तारीख़ें और फ़ीस पक्की करें। जिन प्रविष्टियों में स्कूल से नामांकन चाहिए, उनके बारे में अपने स्कूल से पूछें।",
    },
    {
      title: "प्रिंट करें और फिर लौटें",
      body: "“रोडमैप प्रिंट या सेव करें” से एक कॉपी रख लें। रुचियाँ बदलती हैं, इसलिए कुछ महीनों बाद दोबारा आज़माना अच्छा रहता है।",
    },
  ],
  allHeading: "पाथफ़ाइंडर सूची में सब कुछ",
  allIntro: "यह टूल 10 रुचि-क्षेत्रों की 42 प्रविष्टियों पर आधारित है। यह पूरी सूची है — हर प्रविष्टि किन क्लासों के लिए सूचीबद्ध है और उसका सामान्य समय क्या है।",
  allSummary: "सभी 42 प्रविष्टियाँ दिखाएँ",
  faqHeading: "पाथफ़ाइंडर के बारे में सवाल",
  faq: [
    { q: "क्या साइन-अप करना या निजी जानकारी देना ज़रूरी है?", a: "नहीं। पाथफ़ाइंडर केवल आपकी क्लास और रुचियाँ पूछता है, और बिना अकाउंट के चलता है।" },
    {
      q: "मेरी क्लास और रुचियाँ कहाँ जाती हैं?",
      a: "वे आपके ब्राउज़र टैब में रहती हैं, ताकि भाषा बदलने या पेज रीफ़्रेश करने पर बनी रहें। वे पेज के पते में नहीं जोड़ी जातीं और पाथफ़ाइंडर उन्हें Rank Sarthi को नहीं भेजता।",
    },
    {
      q: "क्या दिए गए समय पक्की तारीख़ें हैं?",
      a: "नहीं। ये सामान्य महीने हैं और केवल अनुमानित हैं। असली तारीख़ों के लिए आयोजक की ताज़ा आधिकारिक सूचना देखें।",
    },
    {
      q: "अगर कुछ मेरे रोडमैप में दिखे, तो क्या मैं उसके लिए पात्र हूँ?",
      a: "ज़रूरी नहीं। रोडमैप दिखाता है कि आपकी क्लास के लिए आम तौर पर क्या सूचीबद्ध है। पात्रता आयोजक के मौजूदा नियमों पर निर्भर है, जिन्हें आपको ख़ुद जाँचना होगा।",
    },
    {
      q: "क्या मैं एक से ज़्यादा रुचियाँ चुन सकता/सकती हूँ?",
      a: "हाँ। रोडमैप में हर वह प्रविष्टि आती है जो आपकी चुनी हुई रुचियों में से कम से कम एक से मेल खाती है।",
    },
    {
      q: "अध्याय और पेज नंबर का क्या मतलब है?",
      a: "ये बताते हैं कि पाथफ़ाइंडर गाइड में वह विषय कहाँ है। कुछ अध्यायों में अंग्रेज़ी और हिंदी संस्करणों के पेज नंबर अलग हैं, इसलिए हर पेज अपने संस्करण के नंबर दिखाता है।",
    },
    {
      q: "क्लास 12 के लिए “आगे आने वाला” हिस्सा क्यों नहीं है?",
      a: "पाथफ़ाइंडर क्लास 8 से 12 तक के लिए है, इसलिए उसके बाद दिखाने को कोई क्लास नहीं है।",
    },
  ],
  linksHeading: "JEE, NEET या NDA की तैयारी कर रहे हैं?",
  linksIntro: "पाथफ़ाइंडर अपने आप में उपयोगी है। अगर इनमें से कोई परीक्षा पहले से आपका लक्ष्य है, तो Rank Sarthi के ये पेज काम आ सकते हैं। ये पेज अंग्रेज़ी में हैं।",
  links: [
    { label: "JEE या NEET डायग्नोस्टिक", body: "डायग्नोस्टिक पर जाने के लिए अपनी परीक्षा चुनें।", href: "/diagnostic" },
    { label: "JEE की तैयारी", body: "JEE Main और Advanced के लिए सिलेबस, अध्याय और टूल।", href: "/jee" },
    { label: "NEET की तैयारी", body: "NEET UG के लिए सिलेबस, NCERT मैपिंग और टूल।", href: "/neet" },
    { label: "मुफ़्त NDA संसाधन", body: "पिछले सालों के प्रश्नपत्र और NDA मार्गदर्शन।", href: "/nda/previous-year-papers" },
    { label: "मुफ़्त टूल", body: "स्कोर और पढ़ाई के कैलकुलेटर।", href: "/tools" },
  ],
};

export const PATHFINDER_COPY: Record<PathfinderLang, PathfinderCopy> = { en, hi };
