# Pathfinder — source links for academic review (Prashant)

Pathfinder (`/pathfinder`, `/hi/pathfinder`) shows the 42 rows supplied from `Pathfinder_Online.html` and
`Pathfinder_Online_HINDI.html` unchanged (`src/content/pathfinder/data.ts`). No title, class, chapter, page, timing or
link was edited. Every link is presented as a "start checking at …" starting point, never as proof of eligibility or a
current deadline. The items below need a decision from the academic owner; until then the page shows a short caution
under the affected link (`SOURCE_REVIEW` in `src/lib/pathfinder.ts`).

## A. Link is general, not specific to the entry (caution shown on the card)

| Row | Entry | Supplied link | Concern |
| --- | --- | --- | --- |
| pf-01 | Choosing a stream after Class X | ncert.nic.in/national-talent-examination.php | This is NCERT's National Talent Search page, not stream guidance. |
| pf-42 | Careers outside science | ncs.gov.in | National Career Service is a general jobs/career portal. |

## B. Entry names several bodies or regions; the link covers one (caution shown on the card)

| Row | Entry | Supplied link covers |
| --- | --- | --- |
| pf-06 | IOQM, RMO, INMO | MTA(I) (IOQM); later stages are announced elsewhere |
| pf-14 | International contests (AMC, USACO and others) | MAA (AMC) only |
| pf-17 | JoSAA and CSAB counselling | JoSAA only |
| pf-19 | IIIT Hyderabad, JAC Delhi and independent routes | IIIT Hyderabad only |
| pf-20 | State engineering exams (MHT CET, KCET, WBJEE and others) | Maharashtra CET Cell only |
| pf-21 | Private university exams (VITEEE, SRMJEEE, MET) | VITEEE only |
| pf-23 | Medical counselling (MCC, states, AFMC) | MCC only |
| pf-24 | Other health courses (BDS, AYUSH, nursing, pharmacy) | AACCC (AYUSH counselling) only |
| pf-25 | IAT (IISERs), IISc BS, NEST | IISER admissions only |
| pf-26 | ISI and CMI entrance | ISI only |
| pf-28 | NDA and Navy B.Tech entry | UPSC only |
| pf-29 | UCEED, NID, NIFT, NATA | UCEED only |
| pf-30 | CLAT and AILET | Consortium of NLUs (CLAT) only |
| pf-31 | IPMAT and JIPMAT | IIM Indore only |
| pf-32 | IIM BS/BSc in data science, AI, economics | IIM Bangalore UG only |
| pf-34 | SAT, IELTS, TOEFL and other tests | College Board SAT only |
| pf-35 | USA and Canada | Common App only |
| pf-36 | UK and Ireland (UCAS) | UCAS only |
| pf-37 | Europe (Germany and others) | DAAD (Germany) only |
| pf-38 | Singapore (NUS, NTU and others) | NUS only |
| pf-39 | Australia and New Zealand | Study Australia only |
| pf-41 | Scholarships after Class XII (INSPIRE-SHE, CSSS, Pragati) | National Scholarship Portal only |

## C. Link behaviour seen on 23 December 2026 (automated request from the build sandbox, not a content check)

| Supplied link | Result |
| --- | --- |
| www.bitsadmission.com (pf-18) | Redirects to admissions.bits-pilani.ac.in — consider updating |
| www.daad.de/en (pf-37) | Redirected to daad-interim.de (German page) — confirm the intended address |
| mtai.org.in (pf-06) | No response from the sandbox — check manually |
| ncert.nic.in/national-talent-examination.php (pf-01) | No response from the sandbox — check manually |
| ugadmissions.iiit.ac.in (pf-19) | No response from the sandbox — check manually |
| www.nus.edu.sg/oam (pf-38) | No response from the sandbox — check manually |
| ug.iimb.ac.in (pf-32) | Returned a temporary redirect without a final page — check manually |
| All other 29 links | Responded normally (HTTP 200) |

A normal response only shows the site is reachable. It does not confirm the page is the right or current source.

## D. Content questions the data alone cannot answer

- Typical timings are shown as "Typical timing (indicative)". None was checked against a current notification.
- Class mappings are shown as "Listed for", not as eligibility. Examples worth a second look: JEE Main and NEET UG listed
  from Class X; SOF Olympiads listed only for VIII–X; NSEJS listed for IX–X.
- pf-42 has "-" as timing; the page shows "No typical timing listed".
- The chapter and page numbers refer to "the Pathfinder guide". The page does not name a publisher, price or where to
  get the guide, because none was supplied.
- Universal reading (Chapter 3 p14; Chapter 5 p26 English / p27 Hindi) is shown without chapter titles, because none
  were supplied.
