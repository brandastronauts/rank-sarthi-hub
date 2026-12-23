// Pathfinder dataset, extracted verbatim from the team's Pathfinder_Online.html (English) and
// Pathfinder_Online_HINDI.html (Hindi). Row order is the source order and defines the stable id.
// Do not edit titles, chapters, pages, classes, timings or links here without the source owner.

export type PathfinderLang = "en" | "hi";
export const PATHFINDER_CLASSES = [8, 9, 10, 11, 12] as const;
export type PathfinderClass = (typeof PATHFINDER_CLASSES)[number];

export const PATHFINDER_INTERESTS = [
  { id: "maths", en: "Mathematics and puzzles", hi: "मैथ्स और पहेलियाँ" },
  { id: "engg", en: "Physics, machines and technology (engineering)", hi: "फ़िज़िक्स, मशीनें और टेक्नोलॉजी (इंजीनियरिंग)" },
  { id: "code", en: "Coding and computers", hi: "कोडिंग और कंप्यूटर" },
  { id: "med", en: "Biology, medicine and helping people", hi: "बायोलॉजी, मेडिसिन और लोगों की मदद" },
  { id: "res", en: "Research: the “why” of nature", hi: "रिसर्च: प्रकृति का “क्यों”" },
  { id: "design", en: "Drawing, design and architecture", hi: "ड्रॉइंग, डिज़ाइन और आर्किटेक्चर" },
  { id: "def", en: "Armed forces and flying", hi: "सेना और उड़ान" },
  { id: "biz", en: "Law, business, economics and finance", hi: "लॉ, बिज़नेस, इकोनॉमिक्स और फ़ाइनेंस" },
  { id: "abroad", en: "Studying abroad", hi: "विदेश में पढ़ाई" },
  { id: "unsure", en: "Not sure yet", hi: "अभी पक्का नहीं" },
] as const;
export type InterestId = (typeof PATHFINDER_INTERESTS)[number]["id"];

export interface PathfinderRow {
  /** Stable id from the source row index (pf-01 is the first source row). */
  id: string;
  title: Record<PathfinderLang, string>;
  /** Chapter number in the Pathfinder guide (same in both editions). */
  chapter: number;
  /** Page in each edition; the Hindi edition differs on some rows. */
  page: Record<PathfinderLang, number>;
  classes: readonly PathfinderClass[];
  interests: readonly InterestId[];
  /** Typical, indicative timing as written in the source. "-" means none is listed. */
  timing: Record<PathfinderLang, string>;
  /** Starting point for checking, as listed in the source; not a verified deadline or eligibility proof. */
  source: string;
}

type Raw = [string, string, number, number, number, PathfinderClass[], InterestId[], string, string, string];

const RAW: Raw[] = [
  ["Choosing a stream after Class X", "क्लास 10 के बाद स्ट्रीम का चुनाव", 5, 26, 27, [10], ["maths", "engg", "code", "med", "res", "design", "def", "biz", "abroad", "unsure"], "Class X", "क्लास 10", "https://ncert.nic.in/national-talent-examination.php"],
  ["NMMS scholarship", "NMMS स्कॉलरशिप", 6, 37, 37, [8], ["unsure", "maths", "res", "med", "engg"], "Form Aug-Oct; exam Nov-Dec", "फ़ॉर्म अग-अक्टू; परीक्षा नवं-दिसं", "https://scholarships.gov.in"],
  ["SOF Olympiads (NSO, IMO, IEO)", "SOF ओलंपियाड (NSO, IMO, IEO)", 6, 37, 37, [8, 9, 10], ["unsure", "maths", "res"], "Oct-Feb (school)", "अक्टू-फ़र (स्कूल में)", "https://sofworld.org"],
  ["Vidyarthi Vigyan Manthan (VVM)", "विद्यार्थी विज्ञान मंथन (VVM)", 6, 37, 37, [8, 9, 10, 11], ["res", "unsure"], "Register Jul-Sep; exam Nov", "रजिस्ट्रेशन जुला-सित; परीक्षा नवं", "https://vvm.org.in"],
  ["INSPIRE-MANAK", "INSPIRE-MANAK", 6, 37, 37, [8, 9, 10], ["res", "engg", "unsure"], "School nominations Jun-Sep", "स्कूल से नामांकन जून-सित", "https://www.inspireawards-dst.gov.in"],
  ["IOQM, RMO, INMO (Maths Olympiad)", "IOQM, RMO, INMO (मैथ्स ओलंपियाड)", 7, 44, 44, [8, 9, 10, 11, 12], ["maths", "engg", "res"], "IOQM Sep; RMO Nov; INMO Jan", "IOQM सित; RMO नवं; INMO जन", "https://mtai.org.in"],
  ["SEHSS (Standard Examination in High School Science)", "SEHSS (स्टैंडर्ड एग्ज़ामिनेशन इन हाई स्कूल साइंस)", 8, 48, 48, [8, 9, 10], ["res", "engg", "med"], "Enrol late Sep-early Oct; exam late Nov", "नामांकन सित के आख़िर-अक्टू की शुरुआत; परीक्षा नवं के आख़िर में", "https://iapt.org.in"],
  ["NSEJS, INJSO, IJSO (Junior Science)", "NSEJS, INJSO, IJSO (जूनियर साइंस)", 8, 48, 48, [9, 10], ["res", "engg", "med", "maths"], "Enrol Aug-Sep; NSEJS Nov", "नामांकन अग-सित; NSEJS नवं", "https://iapt.org.in"],
  ["NSEP, INPhO (Physics Olympiad)", "NSEP, INPhO (फ़िज़िक्स ओलंपियाड)", 9, 52, 52, [11, 12], ["engg", "res"], "Enrol Aug-Sep; NSEP Nov", "नामांकन अग-सित; NSEP नवं", "https://iapt.org.in"],
  ["NSEC, INChO (Chemistry Olympiad)", "NSEC, INChO (केमिस्ट्री ओलंपियाड)", 10, 54, 54, [11, 12], ["engg", "med", "res"], "Enrol Aug-Sep; NSEC Nov", "नामांकन अग-सित; NSEC नवं", "https://iapt.org.in"],
  ["NSEB, INBO (Biology Olympiad)", "NSEB, INBO (बायोलॉजी ओलंपियाड)", 11, 56, 56, [11, 12], ["med", "res"], "Enrol Aug-Sep; NSEB Nov", "नामांकन अग-सित; NSEB नवं", "https://iapt.org.in"],
  ["NSEA, INAO (Astronomy Olympiad)", "NSEA, INAO (एस्ट्रोनॉमी ओलंपियाड)", 12, 58, 58, [11, 12], ["res", "engg"], "Enrol Aug-Sep; NSEA Nov", "नामांकन अग-सित; NSEA नवं", "https://iapt.org.in"],
  ["ZIO, ZCO, INOI (Informatics Olympiad)", "ZIO, ZCO, INOI (इन्फ़ॉर्मेटिक्स ओलंपियाड)", 13, 60, 60, [9, 10, 11, 12], ["code", "maths"], "Nov-Feb", "नवं-फ़र", "https://www.iarcs.org.in/inoi/"],
  ["International contests (AMC, USACO and others)", "अंतरराष्ट्रीय प्रतियोगिताएँ (AMC, USACO वगैरह)", 14, 62, 62, [8, 9, 10, 11, 12], ["maths", "code", "abroad"], "Varies", "अलग-अलग", "https://maa.org"],
  ["JEE Main", "JEE Main", 16, 69, 69, [10, 11, 12], ["engg", "code", "maths", "design"], "Jan and Apr", "जन और अप्रै", "https://jeemain.nta.nic.in"],
  ["JEE Advanced (IITs)", "JEE Advanced (IIT)", 17, 72, 72, [12], ["engg", "code", "maths", "res"], "May", "मई", "https://jeeadv.ac.in"],
  ["JoSAA and CSAB counselling", "JoSAA और CSAB काउंसलिंग", 18, 76, 76, [12], ["engg", "code"], "Jun-Aug", "जून-अग", "https://josaa.nic.in"],
  ["BITSAT", "BITSAT", 19, 82, 82, [12], ["engg", "code"], "Apr-Jun", "अप्रै-जून", "https://www.bitsadmission.com"],
  ["IIIT Hyderabad, JAC Delhi and independent routes", "IIIT हैदराबाद, JAC दिल्ली और स्वतंत्र रास्ते", 20, 84, 84, [12], ["code", "engg"], "Varies", "अलग-अलग", "https://ugadmissions.iiit.ac.in"],
  ["State engineering exams (MHT CET, KCET, WBJEE and others)", "राज्यों की इंजीनियरिंग परीक्षाएँ (MHT CET, KCET, WBJEE वगैरह)", 21, 87, 87, [12], ["engg", "code"], "Apr-Jun", "अप्रै-जून", "https://cetcell.mahacet.org"],
  ["Private university exams (VITEEE, SRMJEEE, MET)", "प्राइवेट यूनिवर्सिटी परीक्षाएँ (VITEEE, SRMJEEE, MET)", 22, 90, 90, [12], ["engg", "code"], "Apr-Jun", "अप्रै-जून", "https://viteee.vit.ac.in"],
  ["NEET UG", "NEET UG", 23, 94, 94, [10, 11, 12], ["med"], "Early May", "मई की शुरुआत", "https://neet.nta.nic.in"],
  ["Medical counselling (MCC, states, AFMC)", "मेडिकल काउंसलिंग (MCC, राज्य, AFMC)", 24, 99, 99, [12], ["med", "def"], "Jul-Oct", "जुला-अक्टू", "https://mcc.nic.in"],
  ["Other health courses (BDS, AYUSH, nursing, pharmacy)", "हेल्थ के दूसरे कोर्स (BDS, AYUSH, नर्सिंग, फ़ार्मेसी)", 25, 105, 105, [12], ["med"], "Jul-Oct", "जुला-अक्टू", "https://aaccc.gov.in"],
  ["IAT (IISERs), IISc BS, NEST", "IAT (IISER), IISc BS, NEST", 26, 109, 109, [12], ["res", "med", "engg", "maths"], "Early June", "जून की शुरुआत", "https://www.iiseradmission.in"],
  ["ISI and CMI entrance", "ISI और CMI प्रवेश परीक्षा", 27, 114, 115, [12], ["maths", "code", "res"], "May", "मई", "https://admission.isical.ac.in"],
  ["CUET UG (central universities)", "CUET UG (केंद्रीय यूनिवर्सिटी)", 28, 117, 118, [12], ["unsure", "res", "biz", "med", "maths"], "May-June", "मई-जून", "https://cuet.nta.nic.in"],
  ["NDA and Navy B.Tech entry", "NDA और नेवी B.Tech एंट्री", 29, 120, 121, [12], ["def", "engg"], "Apr and Sep", "अप्रै और सित", "https://upsc.gov.in"],
  ["UCEED, NID, NIFT, NATA (design and architecture)", "UCEED, NID, NIFT, NATA (डिज़ाइन और आर्किटेक्चर)", 30, 124, 125, [11, 12], ["design"], "Dec-Jan; NATA Apr-Jun", "दिसं-जन; NATA अप्रै-जून", "https://www.uceed.iitb.ac.in"],
  ["CLAT and AILET (law)", "CLAT और AILET (लॉ)", 31, 129, 130, [11, 12], ["biz"], "December", "दिसंबर", "https://consortiumofnlus.ac.in"],
  ["IPMAT and JIPMAT (IIM 5-year programme)", "IPMAT और JIPMAT (IIM का 5 साल का प्रोग्राम)", 31, 129, 130, [12], ["biz", "maths"], "May-June", "मई-जून", "https://www.iimidr.ac.in"],
  ["IIM BS/BSc in data science, AI, economics (JEE or own test)", "डेटा साइंस, AI, इकोनॉमिक्स में IIM BS/BSc (JEE या अपना टेस्ट)", 31, 129, 130, [12], ["code", "maths", "biz", "engg"], "Aug-Oct (IIMB); May-Jul (JEE-based)", "अग-अक्टू (IIMB); मई-जुला (JEE वाले)", "https://ug.iimb.ac.in"],
  ["CA Foundation", "CA फ़ाउंडेशन", 31, 129, 130, [12], ["biz"], "Jan, May/Jun, Sep", "जन, मई/जून, सित", "https://www.icai.org/"],
  ["SAT, IELTS, TOEFL and other tests", "SAT, IELTS, TOEFL और दूसरे टेस्ट", 32, 140, 141, [10, 11, 12], ["abroad"], "Year-round", "साल भर", "https://satsuite.collegeboard.org/sat"],
  ["USA and Canada", "अमेरिका और कनाडा", 34, 147, 147, [11, 12], ["abroad"], "Nov-Jan of Class XII", "क्लास 12 में नवं-जन", "https://www.commonapp.org"],
  ["UK and Ireland (UCAS)", "UK और आयरलैंड (UCAS)", 35, 151, 151, [11, 12], ["abroad", "med"], "Oct-Jan of Class XII", "क्लास 12 में अक्टू-जन", "https://www.ucas.com"],
  ["Europe (Germany and others)", "यूरोप (जर्मनी वगैरह)", 36, 154, 154, [10, 11, 12], ["abroad", "engg"], "Plan from Class X", "क्लास 10 से योजना", "https://www.daad.de/en"],
  ["Singapore (NUS, NTU and others)", "सिंगापुर (NUS, NTU वगैरह)", 37, 157, 157, [11, 12], ["abroad", "engg", "code"], "Dec-Feb of Class XII", "क्लास 12 में दिसं-फ़र", "https://www.nus.edu.sg/oam"],
  ["Australia and New Zealand", "ऑस्ट्रेलिया और न्यूज़ीलैंड", 38, 160, 160, [12], ["abroad"], "Feb and Jul intakes", "फ़र और जुला में दाख़िले", "https://www.studyaustralia.gov.au"],
  ["MBBS abroad (NMC rules)", "विदेश से MBBS (NMC नियम)", 40, 164, 164, [12], ["med", "abroad"], "After NEET", "NEET के बाद", "https://www.nmc.org.in"],
  ["Scholarships after Class XII (INSPIRE-SHE, CSSS, Pragati)", "क्लास 12 के बाद स्कॉलरशिप (INSPIRE-SHE, CSSS, प्रगति)", 44, 174, 174, [12], ["unsure", "res", "engg", "med", "maths", "code", "biz"], "Aug-Dec", "अग-दिसं", "https://scholarships.gov.in"],
  ["Careers outside science", "साइंस से हटकर करियर", 43, 172, 172, [10, 11, 12], ["biz", "unsure", "design"], "-", "-", "https://www.ncs.gov.in"],
];

export const PATHFINDER_ROWS: readonly PathfinderRow[] = RAW.map(
  ([en, hi, chapter, enPage, hiPage, classes, interests, enTiming, hiTiming, source], index) => ({
    id: `pf-${String(index + 1).padStart(2, "0")}`,
    title: { en, hi },
    chapter,
    page: { en: enPage, hi: hiPage },
    classes,
    interests,
    timing: { en: enTiming, hi: hiTiming },
    source,
  }),
);

/** Reading recommended to every student, whatever they select. */
export const UNIVERSAL_READING: readonly { chapter: number; page: Record<PathfinderLang, number> }[] = [
  { chapter: 3, page: { en: 14, hi: 14 } },
  { chapter: 5, page: { en: 26, hi: 27 } },
];
