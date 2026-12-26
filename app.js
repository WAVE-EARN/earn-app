/* =====================================================================
   EARN Deliverable Tracker — WAVE Foundation
   Packages S-14 (Sylhet) and S-9.3 (Chattogram) — WAVE's own share only.

   Reference figures come from the approved Inception Reports
   (DAM-WAVE JV, September 2026) and the indicator weights from the
   Terms of Reference, Section 8 Deliverables and Section 10.

   Developed by Toufique Hossain · EARN Central Team · WAVE Foundation
   ===================================================================== */
const VERSION = "2.1";

/* ---------- WAVE's approved share, from the Inception Reports ---------- */
const PKGS = [
  { id:"s14", bn:"S-14 সিলেট", en:"S-14 Sylhet",
    upazilas:10, unions:109, vltc:247,
    skills:19760, sebOnly:14850, total:34610, female:20766, male:13844 },
  { id:"s93", bn:"S-9.3 চট্টগ্রাম", en:"S-9.3 Chattogram",
    upazilas:18, unions:234, vltc:438,
    skills:35040, sebOnly:21600, total:56640, female:33984, male:22656 }
];

/* ---------- The six bi-annual deliverables ----------
   Contract signed 16 July 2026, so Month 1 is July 2026.
   Months are from the Inception Report; dates are derived from them. */
const MS = [
  { id:"d1", month:7,  due:"2027-01-16", bn:"ষাণ্মাসিক প্রতিবেদন ১", en:"Bi-annual Report 1", sbn:"প্রতিবেদন ১", sen:"Report 1" },
  { id:"d2", month:13, due:"2027-07-16", bn:"ষাণ্মাসিক প্রতিবেদন ২", en:"Bi-annual Report 2", sbn:"প্রতিবেদন ২", sen:"Report 2" },
  { id:"d3", month:17, due:"2027-11-16", bn:"ষাণ্মাসিক প্রতিবেদন ৩", en:"Bi-annual Report 3", sbn:"প্রতিবেদন ৩", sen:"Report 3" },
  { id:"d4", month:21, due:"2028-03-16", bn:"ষাণ্মাসিক প্রতিবেদন ৪", en:"Bi-annual Report 4", sbn:"প্রতিবেদন ৪", sen:"Report 4" },
  { id:"d5", month:25, due:"2028-07-16", bn:"ষাণ্মাসিক প্রতিবেদন ৫", en:"Bi-annual Report 5", sbn:"প্রতিবেদন ৫", sen:"Report 5" },
  { id:"d6", month:29, due:"2028-11-16", bn:"ষাণ্মাসিক প্রতিবেদন ৬", en:"Bi-annual Report 6", sbn:"প্রতিবেদন ৬", sen:"Report 6" }
];

/* ---------- ToR indicators and their weights ----------
   kind: 'yesno'  — done or not done
         'count'  — a number against a target
         'share'  — a percentage against a required percentage
   target(p) gives a suggested starting target from the package figures.
   Every target stays editable: the ToR says the Consultant proposes them. */
const IND = {
  d1:[
    {k:"ben_id",     w:20, kind:"yesno", bn:"beneficiary শনাক্তকরণ", en:"Identification of beneficiaries"},
    {k:"trade_id",   w:20, kind:"yesno", bn:"Trade শনাক্তকরণ", en:"Identification of trades"},
    {k:"distrib",    w:20, kind:"yesno", bn:"Trade ও শ্রেণি অনুযায়ী beneficiary বণ্টন", en:"Distribution of beneficiaries by trades and categories"},
    {k:"cg_formed",  w:20, kind:"yesno", bn:"প্রতিটি ইউনিয়নে CG গঠন ও প্রশিক্ষণ", en:"CG formed and trained in every union"},
    {k:"upz_plan",   w:20, kind:"yesno", bn:"উপজেলা পর্যায়ের পরিকল্পনা অনুমোদিত", en:"Upazila level plan approved"}
  ],
  d2:[
    {k:"vltc_setup", w:20, kind:"count", bn:"স্থাপিত VLTC সংখ্যা", en:"Number of VLTC established", target:p=>p.vltc},
    {k:"enrolled",   w:50, kind:"count", bn:"ভর্তিকৃত beneficiary সংখ্যা", en:"Number of enrolled beneficiaries", target:p=>p.skills},
    {k:"seb_edt",    w:20, kind:"count", bn:"SEB ও EDT সম্পন্ন beneficiary", en:"SEB & EDT training completed", target:p=>p.total},
    {k:"cg_meeting", w:10, kind:"count", bn:"CG সভার সংখ্যা", en:"Number of CG meetings", target:p=>p.unions*6}
  ],
  d4:[
    {k:"completion", w:30, kind:"count", bn:"প্রশিক্ষণ সম্পন্ন beneficiary", en:"Training completion beneficiaries", target:p=>p.skills},
    {k:"employed",   w:40, kind:"count", bn:"কর্মসংস্থান / স্ব-কর্মসংস্থান", en:"Employed / self-employed", target:p=>Math.round(p.skills*0.6)},
    {k:"internship", w:30, kind:"count", bn:"internship শুরু করেছে", en:"Started internship", target:p=>Math.round(p.skills*0.175)}
  ],
  d5:[
    {k:"employed_c", w:40, kind:"count", bn:"কর্মসংস্থান (ক্রমপুঞ্জিত)", en:"Employed / self-employed (cumulative)", target:p=>Math.round(p.skills*0.6)},
    {k:"seed",       w:30, kind:"count", bn:"Seed financing ও mentorship প্রাপ্ত", en:"Received seed financing and mentorship", target:p=>Math.round(p.vltc*1.4)},
    {k:"intern_c",   w:20, kind:"count", bn:"Internship (ক্রমপুঞ্জিত)", en:"Internship (cumulative)", target:p=>Math.round(p.skills*0.175)},
    {k:"leadership", w:10, kind:"count", bn:"Leadership প্রশিক্ষণ", en:"Leadership training", target:p=>Math.round(p.total*0.07)}
  ],
  d6:[
    {k:"sh_employed",w:30, kind:"share", bn:"কর্মসংস্থানপ্রাপ্ত beneficiary-র হার", en:"Share of beneficiaries employed", target:()=>60},
    {k:"sh_fem_ns",  w:50, kind:"share", bn:"নন-স্টেরিওটাইপ trade-এ কর্মসংস্থানপ্রাপ্ত নারীর হার", en:"Share of female beneficiaries employed in non-stereotype trades", target:()=>50},
    {k:"sh_seed",    w:20, kind:"share", bn:"Seed financing ও mentorship প্রাপ্তদের হার", en:"Share receiving seed financing and mentorship", target:()=>20}
  ]
};
IND.d3 = IND.d2;   // the ToR applies the same indicator set to reports 2 and 3

const GATES = [
  {k:"site",      bn:"সাইট নির্বাচন", en:"Site selected"},
  {k:"rent",      bn:"ভাড়া চূড়ান্ত", en:"Rent agreed"},
  {k:"trainer",   bn:"Trainer নিয়োগ", en:"Trainer appointed"},
  {k:"trade",     bn:"Trade অনুমোদন", en:"Trade approved"},
  {k:"equipment", bn:"যন্ত্রপাতি", en:"Equipment in place"}
];

const SG_CAT = [
  {k:"sea",       bn:"যৌন শোষণ ও নির্যাতন (SEA)", en:"Sexual Exploitation and Abuse (SEA)"},
  {k:"sh",        bn:"কর্মক্ষেত্রে যৌন হয়রানি (SH)", en:"Sexual Harassment, workplace (SH)"},
  {k:"child",     bn:"শিশু সুরক্ষা", en:"Child Safeguarding"},
  {k:"other_gbv", bn:"অন্যান্য জেন্ডারভিত্তিক সহিংসতা", en:"Other GBV concern"},
  {k:"grievance", bn:"সাধারণ অভিযোগ (সুরক্ষা-বহির্ভূত)", en:"General grievance (non-safeguarding)"}
];
const SG_SEV = [
  {k:"critical", bn:"অতি গুরুতর", en:"Critical"},
  {k:"high",     bn:"গুরুতর", en:"High"},
  {k:"moderate", bn:"মাঝারি", en:"Moderate"}
];
const SG_CH = [
  {k:"hotline",   bn:"হটলাইন", en:"Hotline"},
  {k:"focal",     bn:"সুরক্ষা ফোকাল পয়েন্ট", en:"Safeguarding Focal Point"},
  {k:"written",   bn:"লিখিত অভিযোগ", en:"Written complaint"},
  {k:"community", bn:"কমিউনিটি / সিজি", en:"Community / CG"},
  {k:"anonymous", bn:"নাম-পরিচয়হীন বাক্স", en:"Anonymous box"}
];
const SG_ST = [
  {k:"reported",     bn:"অভিযোগ গৃহীত", en:"Reported"},
  {k:"acknowledged", bn:"প্রাপ্তি স্বীকৃত", en:"Acknowledged"},
  {k:"referred",     bn:"রেফার করা হয়েছে", en:"Referred"},
  {k:"actioned",     bn:"ব্যবস্থা গৃহীত", en:"Action taken"},
  {k:"closed",       bn:"নিষ্পত্তি সম্পন্ন", en:"Closed"}
];

/* ---------- strings ---------- */
const S = {
 bn:{
  title:"EARN ডেলিভারেবল ট্র্যাকার", sub:"ওয়েভ ফাউন্ডেশন · EARN প্রকল্প",
  lang:"English", signin:"প্রবেশ করুন", email:"ইমেইল", pass:"পাসওয়ার্ড",
  signingin:"প্রবেশ হচ্ছে…", badlogin:"ইমেইল বা পাসওয়ার্ড মিলছে না",
  nav:{ms:"মাইলফলক", emp:"কর্মসংস্থান", vl:"VLTC", sg:"সুরক্ষা", rep:"রিপোর্ট"},
  mapH:"কোথায় কী অবস্থা", mapS:"বিন্দুতে ক্লিক বা মাউস রাখলে ওই উপজেলার অগ্রগতি।",
  mapNote:"বিন্দুর আকার = রেকর্ডকৃত VLTC সংখ্যা, রঙ = কতটা প্রস্তুত। অবস্থান আনুমানিক।",
  mapMiss:n=>`${n}টি উপজেলার অবস্থান জানা নেই, তাই মানচিত্রে বসেনি — হিসাবে আছে।`,
  mUpz:"উপজেলা", mPkg:"পুরো প্যাকেজ", mBack:"পুরো প্যাকেজ দেখুন",
  mVltc:(n,r)=>`<b>${n}</b>টি VLTC রেকর্ড, <b>${r}</b>টি প্রস্তুত।`,
  mGate:(g,d)=>`আটকে আছে <b>${g}</b> ধাপে — ${d}% ঝরে যাচ্ছে।`,
  mEmp:(tr,pl,ea)=>`${tr} প্রশিক্ষিত · ${pl} কাজে · <b>${ea}</b> এক বছর পরেও আয়।`,
  mFem:p=>`নারীর হার <b>${p}%</b>।`,
  tplH:"Excel টেমপ্লেট", tplS:"মাঠের টিমকে এই ফাইলটি পাঠান। কলামের নাম বদলাবেন না।",
  tplBtn:"টেমপ্লেট নামান", tplMaking:"তৈরি হচ্ছে…", tplDone:"নামানো হয়েছে",
  tplNote:"দুটি শিট: VLTC ও ব্যাচ। যে ঘর জানা নেই, খালি রাখুন। হ্যাঁ/না-র ঘরে লিখুন সম্পন্ন বা খালি।",
  impH:"পূরণ করা ফাইল আপলোড", impS:"ডেটাবেসে লেখার আগে কী কী সমস্যা আছে দেখিয়ে দেবে।",
  dropTxt:"ফাইল এখানে টেনে ছাড়ুন, বা ক্লিক করে বেছে নিন (.xlsx)",
  impBtn:"আমদানি করুন", impIssues:"সমস্যা",
  impReading:"পড়া হচ্ছে…",
  impReady:(n,p)=>`${n}টি সারি পড়া হয়েছে — ${p} প্যাকেজে যাবে।`,
  impEmpty:"কোনো সারি পাওয়া যায়নি।",
  impDone:n=>`${n}টি সারি সংরক্ষিত হয়েছে।`,
  impDemo:"ডেমো অবস্থায় আমদানি করা যায় না। আগে ডেমো বন্ধ করুন।",
  impBadFile:"ফাইলটি পড়া গেল না। টেমপ্লেট অনুযায়ী .xlsx ফাইল দিন।",
  impNoNet:"ইন্টারনেট দরকার — Excel অংশটি প্রথমবার নামাতে হয়।",
  impNoSheet:n=>`"${n}" নামে শিট পাওয়া যায়নি।`,
  impNoCol:(sh,c)=>`${sh}: "${c}" কলামটি নেই।`,
  impRowMiss:(sh,r,c)=>`${sh} সারি ${r}: ${c} খালি।`,
  impMorePlaced:(sh,r)=>`${sh} সারি ${r}: কাজে ঢোকার সংখ্যা প্রশিক্ষিতের চেয়ে বেশি।`,
  impMoreEarn:(sh,r)=>`${sh} সারি ${r}: আয় করছেন এমন সংখ্যা কাজে ঢোকার চেয়ে বেশি।`,
  repH:"রিপোর্ট", repS:"এখনকার তথ্য থেকে ইনফোগ্রাফিকসহ রিপোর্ট তৈরি হবে।",
  repBtn:"রিপোর্ট তৈরি করুন", prnBtn:"ছাপুন / PDF",
  repTitle:"EARN অগ্রগতি প্রতিবেদন", repOn:"তৈরি:", repDemo:"ডেমো তথ্য — বাস্তব নয়",
  repFind:"মূল পর্যবেক্ষণ",
  fDue:(n,d,days,sc)=>`<b>${n}</b> জমার তারিখ ${d} — বাকি ${days} দিন। ওজনভিত্তিক অর্জন <b>${sc}%</b>।`,
  fWeak:(n,w,pc)=>`সবচেয়ে পিছিয়ে <b>${n}</b> (ওজন ${w}%) — অর্জন <b>${pc}%</b>।`,
  fVltc:(n,r,tg)=>`${n}টি VLTC রেকর্ড, <b>${r}</b>টি প্রশিক্ষণের জন্য প্রস্তুত। অনুমোদিত লক্ষ্য ${tg}।`,
  fGate:(g,d)=>`প্রধান বাধা <b>${g}</b> — এই ধাপে ${d}% ঝরে যাচ্ছে।`,
  fEmp:(tr,pl,ea)=>`${tr} জন প্রশিক্ষিত, ${pl} জন কাজে, <b>${ea}</b> জন এক বছর পরেও আয় করছেন।`,
  fFem:p=>`নারী beneficiary-র হার <b>${p}%</b> (ToR-এর শর্ত ন্যূনতম ৬০%)।`,
  fSg:(n,a,o)=>`${n}টি সুরক্ষা কেস, ${a}টি ২৪ ঘণ্টায় স্বীকৃত, ${o}টি এখনো খোলা।`,
  /* milestones */
  msCap:"পরবর্তী ডেলিভারেবল",
  msTxt:(n,d,p,c)=>`<b class="t-b">${n}</b> জমা দিতে হবে ${d}। সূচকের ভিত্তিতে এখন পর্যন্ত অর্জন <b class="t-${c}">${p}%</b>।`,
  msTxtOver:(n)=>`<b>${n}</b>-এর সময় পেরিয়ে গেছে।`,
  msTxtPast:(n,d,p,c)=>`<b class="t-b">${n}</b> জমার তারিখ ছিল ${d}। চূড়ান্ত অর্জন <b class="t-${c}">${p}%</b>।`,
  msBack:"বর্তমান ডেলিভারেবলে ফিরুন",
  msDone:"সব ডেলিভারেবলের সময় পার হয়েছে।",
  st:{upz:"উপজেলা", over:"দিন পেরিয়েছে", due:"জমার তারিখ", left:"বাকি দিন", month:"চুক্তির মাস", score:"ওজনভিত্তিক অর্জন", vltc:"VLTC লক্ষ্য", ben:"beneficiary লক্ষ্য", fem:"নারী লক্ষ্য"},
  indH:"এই ডেলিভারেবলের সূচক", indS:"চওড়া মানে ToR-এ কত ওজন, উঁচু মানে কতটা অর্জিত।",
  indNote:"ওজন ও সূচকের নাম ToR থেকে নেওয়া। লক্ষ্যমাত্রা Consultant প্রস্তাব করে, তাই সেটি সম্পাদনাযোগ্য।",
  allH:"ছয়টি ডেলিভারেবল", allS:"পুরো চুক্তিকালের সূচি ও অর্জন।",
  edH:"সূচক হালনাগাদ", edS:"ডেলিভারেবল ও সূচক বেছে নিয়ে অর্জন লিখুন।",
  ed:{ms:"ডেলিভারেবল", ind:"সূচক", tgt:"লক্ষ্যমাত্রা", ach:"অর্জন", by:"হালনাগাদ করেছেন"},
  pubBar:"<b>প্রদর্শনী সংস্করণ — সব সংখ্যা কাল্পনিক।</b> EARN অগ্রগতি অ্যাপটি কীভাবে কাজ করে তা দেখানোর জন্য। এখানে WAVE-এর কোনো বাস্তব তথ্য নেই, কিছু সংরক্ষণও করা যায় না।",
  pkgLab:"প্যাকেজ", tlNow:"আজ", bottleneck:"প্রধান বাধা", demoBtn:"ডেমো", demoBar:"<b>ডেমো তথ্য — বাস্তব নয়।</b> ED ও ব্যবস্থাপনাকে অ্যাপের কাজ দেখানোর জন্য বানানো কাল্পনিক সংখ্যা। ডেটাবেসে কিছুই লেখা হয়নি, আসল তথ্যও বদলায়নি। সাধারণ অবস্থায় ফিরতে উপরে <b>ডেমো</b> বোতামটি আবার চাপুন।",
  yes:"সম্পন্ন", no:"হয়নি", outAsk:"প্রস্থান করবেন? পরে আবার ইমেইল ও পাসওয়ার্ড দিতে হবে।",
  /* employability */
  emCap:"এক বছর পরেও আয় করছেন",
  emTxt:(e,t,c)=>`প্রশিক্ষণ সম্পন্ন ${t} জনের মধ্যে <b class="t-${c}">${e}</b> জন এক বছর পরেও আয় করছেন।`,
  emNone:"এখনো কোনো ব্যাচ রেকর্ড করা হয়নি।",
  emSt:{trained:"প্রশিক্ষণ সম্পন্ন", placed:"কাজে ঢুকেছে", earning:"১ বছর পরেও আয়", femShare:"নারীর হার", nsShare:"নন-স্টেরিওটাইপে নারী", target:"লক্ষ্য ৬০%"},
  funH:"ক্ষয়ের ধাপ", funS:"প্রশিক্ষণ → কাজ → এক বছর পরেও আয়। নারী ও পুরুষ আলাদা।",
  fun:{trained:"প্রশিক্ষণ সম্পন্ন", placed:"কাজে ঢুকেছে", earning:"১ বছর পরেও আয়"},
  nsH:"নন-স্টেরিওটাইপ trade-এ নারী", nsS:"শেষ ডেলিভারেবলের অর্ধেক ওজন এই এক সূচকে। আগে থেকে না সামলালে শেষে আর সময় থাকে না।",
  cohH:"ব্যাচ যোগ করুন", cohS:"প্রতিটি প্রশিক্ষণ ব্যাচের ফলাফল।",
  co:{up:"উপজেলা", code:"VLTC কোড", trade:"Trade", batch:"ব্যাচ", ns:"নন-স্টেরিওটাইপ trade", ns2:"হ্যাঁ, এটি নন-স্টেরিওটাইপ", end:"প্রশিক্ষণ শেষের তারিখ",
      tf:"প্রশিক্ষিত নারী", tm:"প্রশিক্ষিত পুরুষ", pf:"কাজে ঢোকা নারী", pm:"কাজে ঢোকা পুরুষ",
      ef:"১ বছর পরেও আয়, নারী", em:"১ বছর পরেও আয়, পুরুষ", by:"হালনাগাদ করেছেন"},
  /* vltc */
  vlCap:"VLTC প্রশিক্ষণের জন্য প্রস্তুত",
  vlTxt:(r,t,s,c)=>`${t}টি VLTC রেকর্ড হয়েছে, <b class="t-${c}">${r}</b>টি পাঁচ ধাপই পেরিয়েছে, <b class="t-c">${s}</b>টি আটকে আছে।`,
  vlNone:"এখনো কোনো VLTC রেকর্ড করা হয়নি।",
  vlSt:{rec:"রেকর্ডকৃত", target:"অনুমোদিত লক্ষ্য", ready:"প্রস্তুত", stuck:"আটকে"},
  ladH:"কোন ধাপে কতগুলো", ladS:"প্রতিটি ধাপ পেরোনো VLTC। সবচেয়ে বড় পতনই প্রধান বাধা।",
  vaH:"VLTC যোগ বা হালনাগাদ", vaS:"কোড আগে থাকলে সেটিই হালনাগাদ হবে।",
  vl:{code:"VLTC কোড", up:"উপজেলা", un:"ইউনিয়ন", by:"হালনাগাদ করেছেন", g:"যে ধাপগুলো পেরিয়েছে"},
  vlistH:"যেগুলো এখনো প্রস্তুত নয়", vlistS:"যে ধাপ বাকি আছে তা পাশে দেখানো হলো। সবচেয়ে পিছিয়ে থাকা আগে।",
  vlAllReady:"সব রেকর্ডকৃত VLTC পাঁচ ধাপই পেরিয়েছে।",
  /* safeguarding */
  sgWarn:"<b>এই পর্দায় কোনো নাম, পরিচয় বা যোগাযোগের তথ্য রাখা হয় না।</b> ভুক্তভোগীর বিস্তারিত সুরক্ষা ফোকাল পয়েন্টের নিজস্ব সুরক্ষিত ফাইলে থাকে, এই সিস্টেমে নয়। এটি ভুক্তভোগী-কেন্দ্রিক চর্চা।",
  sgCap:"২৪ ঘণ্টার মধ্যে প্রাপ্তি স্বীকার",
  sgTxt:(a,t,c)=>`${t}টি কেসের মধ্যে <b class="t-${c}">${a}</b>টির প্রাপ্তি ২৪ ঘণ্টার মধ্যে স্বীকার করা হয়েছে।`,
  sgNone:"এখনো কোনো কেস নিবন্ধিত হয়নি।",
  sgSt:{total:"মোট কেস", ack24:"২৪ ঘণ্টায় স্বীকৃত", open:"নিষ্পত্তি বাকি", crit:"অতি গুরুতর"},
  sgaH:"কেস নিবন্ধন", sgaS:"শুধু ঘটনার ধরন, মাত্রা, এলাকা ও সময়। কোনো পরিচয় নয়।",
  sg:{cat:"শ্রেণিবিভাগ", sev:"মাত্রা", ch:"অভিযোগ গ্রহণের মাধ্যম", up:"উপজেলা",
      rep:"অভিযোগ গ্রহণের সময়", ack:"প্রাপ্তি স্বীকারের সময়", st:"অবস্থা",
      foc:"দায়িত্বপ্রাপ্ত ভূমিকা", note:"গৃহীত ব্যবস্থা (পরিচয় নয়)"},
  sglH:"কেস রেজিস্টার", sglS:"সর্বশেষ আগে।",
  th:{ms:"ডেলিভারেবল", month:"মাস", due:"জমার তারিখ", score:"অর্জন", status:"অবস্থা",
      trade:"Trade", fem:"নারী", pct:"%", code:"কোড", up:"উপজেলা", un:"ইউনিয়ন", gates:"ধাপ", by:"হালনাগাদ", missing:"যা বাকি",
      ref:"নম্বর", cat:"ধরন", sev:"মাত্রা", ack:"সাড়াদান", stat:"অবস্থা"},
  save:"সংরক্ষণ", saved:"সংরক্ষিত", savefail:"সংরক্ষণ ব্যর্থ", needed:"প্রয়োজনীয় ঘর পূরণ করুন",
  days:n=>n<0?`${Math.abs(n)} দিন পার`:n===0?"আজ":`${n} দিন বাকি`,
  within:"২৪ ঘণ্টার মধ্যে", outside:"২৪ ঘণ্টার পরে", pending:"সাড়া বাকি", hr:" ঘণ্টা",
  foot:"<b>v{V}</b> · সূচক ও ওজন: EARN ToR · লক্ষ্যমাত্রা: অনুমোদিত Inception Report (DAM-WAVE JV, সেপ্টেম্বর ২০২৬) · শুধু WAVE-এর নিজস্ব অংশ · DYD MIS-এর বিকল্প নয়, পরিপূরক<br>Developed by Toufique Hossain · EARN Central Team · WAVE Foundation"
 },
 en:{
  title:"EARN Deliverable Tracker", sub:"WAVE Foundation · EARN Project",
  lang:"বাংলা", signin:"Sign in", email:"Email", pass:"Password",
  signingin:"Signing in…", badlogin:"Email or password is not recognised",
  nav:{ms:"Milestones", emp:"Employability", vl:"VLTC", sg:"Safeguarding", rep:"Report"},
  mapH:"Where things stand", mapS:"Click or hover a dot for that upazila's progress.",
  mapNote:"Dot size = VLTCs recorded, colour = how ready they are. Positions are approximate.",
  mapMiss:n=>`${n} upazilas have no stored position, so they are not on the map — they are still in the totals.`,
  mUpz:"Upazila", mPkg:"Whole package", mBack:"Back to the whole package",
  mVltc:(n,r)=>`<b>${n}</b> VLTCs recorded, <b>${r}</b> ready.`,
  mGate:(g,d)=>`Held up at <b>${g}</b> — ${d}% fall away there.`,
  mEmp:(tr,pl,ea)=>`${tr} trained · ${pl} in work · <b>${ea}</b> earning at one year.`,
  mFem:p=>`Female share <b>${p}%</b>.`,
  tplH:"Excel template", tplS:"Send this file to the field team. Do not rename the columns.",
  tplBtn:"Download template", tplMaking:"Building…", tplDone:"Downloaded",
  tplNote:"Two sheets: VLTC and batches. Leave a cell blank if it is not known. For yes/no cells write Done, or leave blank.",
  impH:"Upload the filled file", impS:"Everything wrong with it is shown before anything is written.",
  dropTxt:"Drop the file here, or click to choose one (.xlsx)",
  impBtn:"Import", impIssues:"Issues",
  impReading:"Reading…",
  impReady:(n,p)=>`${n} rows read — they will go into ${p}.`,
  impEmpty:"No rows found.",
  impDone:n=>`${n} rows saved.`,
  impDemo:"Import is off while demo data is showing. Turn demo off first.",
  impBadFile:"That file could not be read. Use an .xlsx file in the template's shape.",
  impNoNet:"This needs the internet the first time — the spreadsheet code is fetched once.",
  impNoSheet:n=>`No sheet named "${n}".`,
  impNoCol:(sh,c)=>`${sh}: column "${c}" is missing.`,
  impRowMiss:(sh,r,c)=>`${sh} row ${r}: ${c} is empty.`,
  impMorePlaced:(sh,r)=>`${sh} row ${r}: more placed than trained.`,
  impMoreEarn:(sh,r)=>`${sh} row ${r}: more earning than placed.`,
  repH:"Report", repS:"Built from the data as it stands, infographics included.",
  repBtn:"Build the report", prnBtn:"Print / PDF",
  repTitle:"EARN progress report", repOn:"Built:", repDemo:"Illustrative data — not real",
  repFind:"What stands out",
  fDue:(n,d,days,sc)=>`<b>${n}</b> is due ${d} — ${days} days left. Weighted achievement <b>${sc}%</b>.`,
  fWeak:(n,w,pc)=>`Furthest behind is <b>${n}</b> (weight ${w}%) at <b>${pc}%</b>.`,
  fVltc:(n,r,tg)=>`${n} VLTCs recorded, <b>${r}</b> ready to train. Approved target ${tg}.`,
  fGate:(g,d)=>`The bottleneck is <b>${g}</b> — ${d}% fall away at that gate.`,
  fEmp:(tr,pl,ea)=>`${tr} trained, ${pl} in work, <b>${ea}</b> still earning a year later.`,
  fFem:p=>`Female beneficiaries are <b>${p}%</b> (the ToR requires at least 60%).`,
  fSg:(n,a,o)=>`${n} safeguarding cases, ${a} acknowledged within 24 hours, ${o} still open.`,
  msCap:"Next deliverable",
  msTxt:(n,d,p,c)=>`<b class="t-b">${n}</b> is due ${d}. Weighted achievement so far is <b class="t-${c}">${p}%</b>.`,
  msTxtOver:(n)=>`<b>${n}</b> is past its due date.`,
  msTxtPast:(n,d,p,c)=>`<b class="t-b">${n}</b> was due ${d}. Final achievement <b class="t-${c}">${p}%</b>.`,
  msBack:"Back to the live deliverable",
  msDone:"All deliverable dates have passed.",
  st:{upz:"upazilas", over:"days past due", due:"Due", left:"Days left", month:"Contract month", score:"Weighted achievement", vltc:"VLTC target", ben:"Beneficiary target", fem:"Female target"},
  indH:"Indicators for this deliverable", indS:"Width is the weight the ToR gives it; height is how far it has come.",
  indNote:"Indicator names and weights are taken from the ToR. Targets are proposed by the Consultant, so they stay editable.",
  allH:"The six deliverables", allS:"Schedule and achievement across the contract.",
  edH:"Update an indicator", edS:"Choose a deliverable and an indicator, then enter the achievement.",
  ed:{ms:"Deliverable", ind:"Indicator", tgt:"Target", ach:"Achieved", by:"Updated by"},
  pubBar:"<b>Preview — every figure here is invented.</b> It shows how the EARN progress app works. No real WAVE data appears here, and nothing can be saved.",
  pkgLab:"Package", tlNow:"Today", bottleneck:"Bottleneck", demoBtn:"Demo", demoBar:"<b>Illustrative data — not real.</b> Invented figures, to show management what the app does. Nothing has been written to the database and no real record has changed. Press <b>Demo</b> again to return to the live data.",
  yes:"Done", no:"Not done", outAsk:"Sign out? You will need your email and password again.",
  emCap:"Still earning at one year",
  emTxt:(e,t,c)=>`Of ${t} who completed training, <b class="t-${c}">${e}</b> are still earning a year later.`,
  emNone:"No batch recorded yet.",
  emSt:{trained:"Completed training", placed:"Entered work", earning:"Earning at 1 year", femShare:"Female share", nsShare:"Women in non-stereotype", target:"Target 60%"},
  funH:"Where it leaks", funS:"Training → work → still earning at one year, women and men apart.",
  fun:{trained:"Completed training", placed:"Entered work", earning:"Earning at 1 year"},
  nsH:"Women in non-stereotype trades", nsS:"Half the weight of the final deliverable rests on this one indicator. It cannot be fixed late.",
  cohH:"Add a batch", cohS:"Outcomes of one training batch.",
  co:{up:"Upazila", code:"VLTC code", trade:"Trade", batch:"Batch", ns:"Non-stereotype trade", ns2:"Yes, non-stereotype", end:"Training end date",
      tf:"Women trained", tm:"Men trained", pf:"Women placed", pm:"Men placed",
      ef:"Women earning at 1 year", em:"Men earning at 1 year", by:"Updated by"},
  vlCap:"VLTCs ready to train",
  vlTxt:(r,t,s,c)=>`${t} VLTCs recorded, <b class="t-${c}">${r}</b> have passed all five gates, <b class="t-c">${s}</b> are stuck.`,
  vlNone:"No VLTC recorded yet.",
  vlSt:{rec:"Recorded", target:"Approved target", ready:"Ready", stuck:"Stuck"},
  ladH:"How far each gate has got", ladS:"VLTCs past each gate. The big drop is the bottleneck.",
  vaH:"Add or update a VLTC", vaS:"An existing code is updated.",
  vl:{code:"VLTC code", up:"Upazila", un:"Union", by:"Updated by", g:"Gates passed"},
  vlistH:"Not yet ready", vlistS:"The gate still missing is shown beside each. Furthest behind first.",
  vlAllReady:"Every VLTC recorded has passed all five gates.",
  sgWarn:"<b>No name, identity or contact detail is stored on this screen.</b> Details about anyone involved stay in the safeguarding focal point's own secure file, off this system. That is survivor-centred practice.",
  sgCap:"Acknowledged within 24 hours",
  sgTxt:(a,t,c)=>`<b class="t-${c}">${a}</b> of ${t} cases were acknowledged within 24 hours of receipt.`,
  sgNone:"No case registered yet.",
  sgSt:{total:"Cases", ack24:"Acknowledged in 24h", open:"Still open", crit:"Critical"},
  sgaH:"Register a case", sgaS:"Category, severity, area and timing only. No identities.",
  sg:{cat:"Category", sev:"Severity", ch:"Reporting channel", up:"Upazila",
      rep:"Received at", ack:"Acknowledged at", st:"Status",
      foc:"Role handling it", note:"Action taken (no identifying detail)"},
  sglH:"Case register", sglS:"Most recent first.",
  th:{ms:"Deliverable", month:"Month", due:"Due", score:"Achievement", status:"Status",
      trade:"Trade", fem:"Women", pct:"%", code:"Code", up:"Upazila", un:"Union", gates:"Gates", by:"Updated", missing:"Still missing",
      ref:"Ref", cat:"Category", sev:"Severity", ack:"Response", stat:"Status"},
  save:"Save", saved:"Saved", savefail:"Could not save", needed:"Fill the required fields",
  days:n=>n<0?`${Math.abs(n)} days over`:n===0?"today":`${n} days left`,
  within:"Within 24 hours", outside:"After 24 hours", pending:"Not yet acknowledged", hr:"h",
  foot:"<b>v{V}</b> · Indicators and weights: EARN ToR · Targets: approved Inception Report (DAM-WAVE JV, September 2026) · WAVE's own share only · Complements the DYD MIS, does not replace it<br>Developed by Toufique Hossain · EARN Central Team · WAVE Foundation"
 }
};

/* ---------- state ---------- */
let lang = localStorage.getItem("earn_lang") || "bn";
let pkg  = localStorage.getItem("earn_pkg")  || "s14";
let view = "ms";
let sb = null, me = null, isMgmt = false;
let progress = [], vltcs = [], cohorts = [], cases = [];
let gateDraft = {};
let demo = false;

const T   = () => S[lang];
const $   = id => document.getElementById(id);
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nm  = o => lang==="bn" ? o.bn : o.en;
const sh  = o => lang==="bn" ? (o.sbn||o.bn) : (o.sen||o.en);
const P   = () => PKGS.find(p=>p.id===pkg);
const N   = n => Math.round(Number(n)||0).toLocaleString("en-US");
const today = () => new Date().toISOString().slice(0,10);
const daysTo = d => Math.round((new Date(d+"T00:00:00") - new Date(today()+"T00:00:00"))/864e5);
const VIEWS = ["ms","emp","vl","sg","rep"];
const AUTHKEY = "earn-auth-copy";
function keepSession(s){
  try{ s ? localStorage.setItem(AUTHKEY, JSON.stringify({a:s.access_token, r:s.refresh_token}))
         : localStorage.removeItem(AUTHKEY); }catch(e){}
}

/* ---------- illustrative data ----------
   Built in memory only. Nothing here is ever written to the database,
   and the banner says so on every screen. */
function rnd(seed){ let x = seed; return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648; }

function demoFill(){
  const R = rnd(20261224);
  const UP = { s14:["চুনারুঘাট","কুলাউড়া","কমলগঞ্জ","শ্রীমঙ্গল","বাহুবল"],
               s93:["বেগমগঞ্জ","নোয়াখালী সদর","সেনবাগ","হাতিয়া","সুবর্ণচর","সোনাইমুড়ি"] };
  const TRADE = [["Electrical house wiring",true],["Tailoring",false],["Mobile servicing",true],
                 ["Beautification",false],["Motorcycle servicing",true],["Food processing",false]];

  vltcs = []; cohorts = []; progress = []; cases = [];

  PKGS.forEach(p => {
    const n = Math.round(p.vltc * 0.38);          // about a third recorded so far
    for(let i = 1; i <= n; i++){
      const g = R();
      vltcs.push({
        code: (p.id === "s14" ? "S14-" : "C93-") + String(i).padStart(3,"0"),
        package: p.id,
        upazila: UP[p.id][i % UP[p.id].length],
        union_name: "ইউনিয়ন " + (i % 13 + 1),
        site: true, rent: g > 0.10, trainer: g > 0.40, trade: g > 0.52, equipment: g > 0.70,
        updated_by: "মাঠ কর্মী", updated_at: "2026-12-" + String(5 + (i % 18)).padStart(2,"0")
      });
    }
    // a few early batches, to show what the employability screen will carry
    TRADE.forEach((t, j) => {
      const tf = 14 + Math.round(R() * 14), tm = 6 + Math.round(R() * 12);
      const pf = Math.round(tf * (0.55 + R() * 0.2)), pm = Math.round(tm * (0.6 + R() * 0.2));
      cohorts.push({ package:p.id, upazila: UP[p.id][j % UP[p.id].length],
        vltc_code:(p.id === "s14" ? "S14-" : "C93-") + String(j+1).padStart(3,"0"),
        trade:t[0], non_stereo:t[1], batch:"ব্যাচ ১",
        trained_f:tf, trained_m:tm, placed_f:pf, placed_m:pm,
        earning12_f: Math.round(pf * (0.7 + R() * 0.2)),
        earning12_m: Math.round(pm * (0.75 + R() * 0.2)) });
    });
    // deliverable 1 largely done, deliverable 2 under way
    ["ben_id","trade_id","upz_plan"].forEach(k =>
      progress.push({package:p.id, milestone:"d1", indicator:k, target:1, achieved:1, updated_by:"—"}));
    progress.push({package:p.id, milestone:"d1", indicator:"distrib", target:1, achieved: p.id === "s93" ? 0 : 1, updated_by:"—"});
    progress.push({package:p.id, milestone:"d1", indicator:"cg_formed", target:1, achieved:0, updated_by:"—"});
    progress.push({package:p.id, milestone:"d2", indicator:"vltc_setup", target:p.vltc,   achieved:Math.round(p.vltc*0.26), updated_by:"—"});
    progress.push({package:p.id, milestone:"d2", indicator:"enrolled",   target:p.skills, achieved:Math.round(p.skills*0.21), updated_by:"—"});
    progress.push({package:p.id, milestone:"d2", indicator:"seb_edt",    target:p.total,  achieved:Math.round(p.total*0.12),  updated_by:"—"});
    progress.push({package:p.id, milestone:"d2", indicator:"cg_meeting", target:p.unions*6, achieved:Math.round(p.unions*1.6), updated_by:"—"});
  });

  const base = new Date("2026-12-01T09:00:00Z").getTime();
  [["sh","high","hotline",8,"closed"], ["child","critical","focal",41,"referred"],
   ["grievance","moderate","community",6,"actioned"], ["sea","critical","anonymous",null,"reported"],
   ["other_gbv","moderate","written",19,"closed"]].forEach((c, i) => {
    const rep = new Date(base + i * 86400000 * 4);
    cases.push({ id:i+1, ref:"WAVE-SG-2026-" + String(i+1).padStart(3,"0"),
      package: i % 2 ? "s93" : "s14", upazila:"—",
      category:c[0], severity:c[1], channel:c[2], status:c[4],
      reported_at: rep.toISOString(),
      acknowledged_at: c[3] === null ? null : new Date(rep.getTime() + c[3]*36e5).toISOString() });
  });
}

/* ---------- status bands ----------
   One scale, used on every screen, and never colour alone:
   a number or a word always sits beside the colour. */
const CONTRACT = { start:"2026-07-16", end:"2028-12-31" };
function band(pc){ return pc>=90 ? "g" : pc>=65 ? "w" : pc>=40 ? "s" : "c"; }
function tone(c){ return {g:"var(--good)", w:"var(--warn)", s:"var(--serious)",
                          c:"var(--crit)", n:"var(--dim)", b:"var(--blue)"}[c]; }
function spanPct(d){
  const a = new Date(CONTRACT.start), b = new Date(CONTRACT.end), x = new Date(d);
  return Math.max(0, Math.min(100, (x - a) / (b - a) * 100));
}

/* ---------- deliverable maths ---------- */
function rowFor(msId, k){
  return progress.find(r => r.package===pkg && r.milestone===msId && r.indicator===k) || null;
}
function targetFor(msId, k){
  const r = rowFor(msId,k);
  if(r && Number(r.target)>0) return Number(r.target);
  const def = (IND[msId]||[]).find(i=>i.k===k);
  return def && def.target ? def.target(P()) : 0;
}
function pctFor(msId, ind){
  const r = rowFor(msId, ind.k);
  const ach = r ? Number(r.achieved) : 0;
  if(ind.kind === "yesno") return ach >= 1 ? 100 : 0;
  const tgt = targetFor(msId, ind.k);
  if(!tgt) return 0;
  return Math.max(0, Math.min(100, Math.round(ach / tgt * 100)));
}
function scoreFor(msId){
  const list = IND[msId] || [];
  const w = list.reduce((a,i)=>a+i.w, 0) || 1;
  return Math.round(list.reduce((a,i)=> a + pctFor(msId,i) * i.w, 0) / w);
}
function currentMs(){
  return MS.find(m => daysTo(m.due) >= 0) || null;
}

/* ---------- milestones view ---------- */
function renderMs(){
  const t = T(), live = currentMs();
  const cur = MS.find(m => m.id === msPick) || live;

  if(!cur){
    $("msNum").textContent = "—";
    $("msCap").textContent = t.msCap;
    $("msTxt").textContent = t.msDone;
    $("msStats").innerHTML = "";
  } else {
    const d = daysTo(cur.due), sc = scoreFor(cur.id);
    $("msNum").textContent = Math.abs(d);
    $("msNum").style.color = d < 0 ? tone("n") : d<=30 ? tone("c") : d<=90 ? tone("w") : tone("b");
    $("msCap").textContent = d < 0 ? t.st.over : t.st.left;
    $("msTxt").innerHTML = (d < 0 ? t.msTxtPast(esc(nm(cur)), esc(cur.due), sc, band(sc))
                                  : t.msTxt(esc(nm(cur)), esc(cur.due), sc, band(sc)));
    $("msBack").hidden = !msPick || (live && cur.id === live.id);
    const p = P();
    $("msStats").innerHTML = [
      {k:t.st.due,   v:cur.due},
      {k:t.st.month, v:"Month "+cur.month},
      {k:t.st.score, v:sc+"%"},
      {k:t.st.vltc,  v:N(p.vltc)},
      {k:t.st.ben,   v:N(p.total)},
      {k:t.st.fem,   v:N(p.female)}
    ].map(x=>`<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("");
  }

  drawTimeline(cur);
  drawMap();

  // indicators of whichever deliverable is on screen
  const msId = cur ? cur.id : MS[MS.length-1].id;
  $("t_indH").textContent = t.indH + " — " + nm(MS.find(m=>m.id===msId) || {bn:"",en:""});
  const list = IND[msId] || [];
  drawWeights(msId, list);
  $("msRows").innerHTML = list.map(i=>{
    const pc = pctFor(msId,i), r = rowFor(msId,i.k);
    const cls = "b-" + band(pc);
    const detail = i.kind==="yesno"
      ? (pc>=100 ? t.yes : t.no)
      : i.kind==="share"
        ? `${r?N(r.achieved):0}% / ${targetFor(msId,i.k)}%`
        : `${r?N(r.achieved):0} / ${N(targetFor(msId,i.k))}`;
    return `<div class="row">
      <div><div class="nm">${esc(nm(i))}</div><div class="wt">${esc(t.th.score)} ${i.w}% · ${esc(detail)}</div></div>
      <div class="rt"><div class="pc t-${band(pc)}">${pc}%</div></div>
      <div class="bar ${cls}"><span style="width:${pc}%"></span></div>
    </div>`;
  }).join("");
  $("msNote").textContent = t.indNote;

  // all six
  $("msAll").innerHTML = `<div class="tbl"><table><thead><tr>
    <th>${esc(t.th.ms)}</th><th>${esc(t.th.month)}</th><th>${esc(t.th.due)}</th>
    <th class="r">${esc(t.th.score)}</th><th>${esc(t.th.status)}</th></tr></thead><tbody>` +
    MS.map(m=>{
      const d = daysTo(m.due), sc = scoreFor(m.id);
      const chip = d<0 ? `<span class="chip c-m">${esc(t.days(d))}</span>`
                 : d<=30 ? `<span class="chip c-c">${esc(t.days(d))}</span>`
                 : d<=90 ? `<span class="chip c-w">${esc(t.days(d))}</span>`
                 : `<span class="chip c-g">${esc(t.days(d))}</span>`;
      const future = d > 0 && m.id !== (currentMs()||{}).id;
      return `<tr class="pickms ${m.id === msId ? "on" : ""}" data-m="${m.id}"><td>${esc(sh(m))}</td><td>${m.month}</td><td class="num">${esc(m.due)}</td>
        <td class="r ${future ? "" : "t-"+band(sc)}"><b>${sc}%</b></td><td>${chip}</td></tr>`;
    }).join("") + `</tbody></table></div>`;
  $("msAll").querySelectorAll(".pickms").forEach(tr =>
    tr.addEventListener("click", () => { msPick = tr.dataset.m; renderMs(); window.scrollTo({top:0,behavior:"smooth"}); }));

  fillEditor();
}

/* The whole contract on one rail: six deliverables, and where today sits. */
function drawTimeline(cur){
  $("msTl").innerHTML = timelineHTML(cur);
  $("msTl").querySelectorAll(".pickms").forEach(el =>
    el.addEventListener("click", () => { msPick = el.dataset.m; renderMs(); }));
}
function timelineHTML(cur){
  const t = T(), now = spanPct(today());
  const liveId = (currentMs() || {}).id;          // the one that is actually due next
  const dots = MS.map(m=>{
    const d = daysTo(m.due), sc = scoreFor(m.id);
    const future = d > 0 && m.id !== liveId;      // not yet in play, so no score to show
    const c = future ? "n" : band(sc);
    const on = cur && m.id === cur.id;
    const i = MS.indexOf(m) + 1;
    return `<div class="pt pickms" data-m="${m.id}" style="left:${spanPct(m.due)}%">
      <div class="dot d-${c} ${on ? "seldot" : ""}" title="${esc(nm(m))}">${i}</div>
      <div class="lab">${esc(m.due.slice(0,7))}</div>
      <div class="pct ${future ? "" : "t-"+c}">${future ? "—" : sc+"%"}</div>
    </div>`;
  }).join("");
  return `<div class="rail"></div><div class="done" style="width:${now}%"></div>` +
    `<div class="now" style="left:${now}%"></div>` +
    `<div class="nowlab" style="left:${now}%">${esc(t.tlNow)}</div>` + dots;
}

/* Each indicator as wide as its ToR weight, as tall as what has been achieved.
   Width says how much it counts for; height says how far it has come. */
function drawWeights(msId, list){ $("msWeight").innerHTML = weightsHTML(msId, list); }
function weightsHTML(msId, list){
  const t = T();
  if(!list.length) return "";
  const total = list.reduce((a,i)=>a+i.w, 0) || 1;
  return `<div class="wstrip">` + list.map(i=>{
      const pc = pctFor(msId,i), c = band(pc);
      return `<div class="wseg" style="flex:${i.w} 0 0;background:var(--${c==="g"?"goodw":c==="w"?"warnw":c==="s"?"seriousw":"critw"})"
                   title="${esc(nm(i))} — ${esc(t.th.score)} ${i.w}% · ${pc}%">
        <span class="fill" style="height:${pc}%;background:${tone(c)};opacity:.9"></span>
        <span class="wnum ${pc>=55?"hi":""}">${i.w}</span></div>`;
    }).join("") + `</div>` +
    `<div class="wlegend">` + list.map(i=>{
      const pc = pctFor(msId,i);
      return `<div><i style="background:${tone(band(pc))}"></i>${esc(nm(i))} · <b>${pc}%</b></div>`;
    }).join("") + `</div>`;
}

function fillEditor(){
  const t = T();
  const keep = $("ed_ms").value;
  $("ed_ms").innerHTML = MS.map(m=>`<option value="${m.id}">${esc(nm(m))}</option>`).join("");
  $("ed_ms").value = keep || (currentMs() ? currentMs().id : "d1");
  fillIndicatorList();
}
function fillIndicatorList(){
  const msId = $("ed_ms").value, list = IND[msId] || [];
  const keep = $("ed_ind").value;
  $("ed_ind").innerHTML = list.map(i=>`<option value="${i.k}">${esc(nm(i))}</option>`).join("");
  if(list.some(i=>i.k===keep)) $("ed_ind").value = keep;
  loadEditorValues();
}
function loadEditorValues(){
  const msId = $("ed_ms").value, k = $("ed_ind").value;
  const r = rowFor(msId,k);
  $("ed_tgt").value = r && Number(r.target)>0 ? r.target : (targetFor(msId,k) || "");
  $("ed_ach").value = r ? r.achieved : "";
  const def = (IND[msId]||[]).find(i=>i.k===k);
  $("ed_ach").placeholder = def && def.kind==="yesno" ? "1 = " + T().yes + ", 0 = " + T().no : "";
}

/* ---------- employability ---------- */
const sum = (arr,f) => arr.reduce((a,x)=>a+(Number(f(x))||0),0);
function renderEmp(){
  const t = T(), rows = cohorts.filter(c=>c.package===pkg);
  const tr = sum(rows,c=>c.trained_f)+sum(rows,c=>c.trained_m);
  const pl = sum(rows,c=>c.placed_f)+sum(rows,c=>c.placed_m);
  const ea = sum(rows,c=>c.earning12_f)+sum(rows,c=>c.earning12_m);
  const trF = sum(rows,c=>c.trained_f), plF = sum(rows,c=>c.placed_f), eaF = sum(rows,c=>c.earning12_f);
  const ns  = rows.filter(c=>c.non_stereo);
  const nsPlacedF = sum(ns,c=>c.placed_f);

  $("emNum").textContent = N(ea);
  $("emNum").style.color = tr > 0 ? tone(band(ea / tr * 100 / 0.6)) : tone("n");
  $("emCap").textContent = t.emCap;
  $("emTxt").innerHTML = rows.length ? t.emTxt(N(ea), N(tr), tr ? band(ea/tr*100/0.6) : "n") : esc(t.emNone);

  $("emStats").innerHTML = [
    {k:t.emSt.trained, v:N(tr)},
    {k:t.emSt.placed,  v:N(pl)},
    {k:t.emSt.earning, v:N(ea)},
    {k:t.emSt.femShare,v:tr? "\u2640 " + Math.round(trF/tr*100)+"%" : "—"},
    {k:t.emSt.nsShare, v:plF? Math.round(nsPlacedF/plF*100)+"%" : "—"},
    {k:t.emSt.target,  v:tr? Math.round(pl/tr*100)+"%" : "—"}
  ].map(x=>`<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("");

  const steps = [
    {k:"trained", f:trF, m:tr-trF, v:tr},
    {k:"placed",  f:plF, m:pl-plF, v:pl},
    {k:"earning", f:eaF, m:ea-eaF, v:ea}
  ];
  const max = steps[0].v || 1;
  $("emFun").innerHTML = steps.map((s,i)=>{
    const pc = Math.round(s.v/max*100);
    const drop = i>0 && steps[i-1].v>0 ? Math.round((1-s.v/steps[i-1].v)*100) : 0;
    return `<div class="row">
      <div><div class="nm">${esc(t.fun[s.k])}${drop>25?` <span class="t-c" style="font-size:11.5px;font-weight:700">−${drop}%</span>`:""}</div>
      <div class="wt gm"><span class="gw">\u2640 ${N(s.f)}</span> &nbsp; <span class="gmn">\u2642 ${N(s.m)}</span></div></div>
      <div class="rt"><div class="pc">${N(s.v)}</div></div>
      <div class="bar"><span style="width:${pc}%"></span></div>
    </div>`;
  }).join("");

  // non-stereotype
  if(!rows.length){ $("emNS").innerHTML = `<div class="empty">${esc(t.emNone)}</div>`; }
  else{
    const byTrade = {};
    rows.forEach(c=>{
      const key = (c.trade||"—")+"|"+(c.non_stereo?"1":"0");
      byTrade[key] = byTrade[key] || {trade:c.trade||"—", ns:!!c.non_stereo, tf:0, pf:0};
      byTrade[key].tf += Number(c.trained_f)||0;
      byTrade[key].pf += Number(c.placed_f)||0;
    });
    const list = Object.values(byTrade).sort((a,b)=>b.pf-a.pf);
    $("emNS").innerHTML = `<div class="tbl"><table><thead><tr>
      <th>${esc(t.th.trade)}</th><th>${esc(t.nsH)}</th>
      <th class="r">\u2640 ${esc(t.fun.trained)}</th><th class="r">\u2640 ${esc(t.fun.placed)}</th></tr></thead><tbody>` +
      list.map(x=>`<tr><td>${esc(x.trade)}</td>
        <td>${x.ns?`<span class="chip c-g">${esc(t.yes)}</span>`:`<span class="chip c-m">${esc(t.no)}</span>`}</td>
        <td class="r">${N(x.tf)}</td><td class="r">${N(x.pf)}</td></tr>`).join("") +
      `</tbody></table></div>`;
  }
}

/* ---------- vltc ---------- */
const passed = v => GATES.reduce((a,g)=>a+(v[g.k]?1:0),0);
/* The five gates as a funnel: each bar as wide as the share that got through,
   and the steepest fall called out as the bottleneck. */
function funnelHTML(rows){
  const counts = GATES.map(g => rows.filter(v => v[g.k]).length);
  const top = counts[0] || 1;
  const drops = counts.map((c,i) => i === 0 ? 0 :
    (counts[i-1] > 0 ? Math.round((1 - c / counts[i-1]) * 100) : 0));
  const worst = drops.indexOf(Math.max.apply(null, drops));
  return GATES.map((g,i) => {
    const c = counts[i], w = Math.round(c / top * 100), pc = Math.round(c / rows.length * 100);
    const bc = band(pc);
    return `<div class="fstep">
      <span class="fb" style="width:${w}%;background:${tone(bc)}"></span>
      <span class="fin">
        <span class="fnm">${esc(nm(g))}${
          drops[i] > 0 ? ` <span class="t-${drops[i]>=25?"c":"s"}" style="font-size:11.5px;font-weight:700">−${drops[i]}%</span>` : ""
        }${ i === worst && drops[i] > 0 ? `<span class="block">${esc(T().bottleneck)}</span>` : "" }</span>
        <span class="fct t-${bc}">${N(c)}</span>
        <span class="fpc">${pc}%</span>
      </span></div>`;
  }).join("");
}
function worstGate(rows){
  const counts = GATES.map(g => rows.filter(v => v[g.k]).length);
  const drops = counts.map((c,i) => i === 0 ? 0 :
    (counts[i-1] > 0 ? Math.round((1 - c / counts[i-1]) * 100) : 0));
  const w = drops.indexOf(Math.max.apply(null, drops));
  return drops[w] > 0 ? { gate: GATES[w], drop: drops[w] } : null;
}

function renderVl(){
  const t = T(), rows = vltcs.filter(v=>v.package===pkg);
  const ready = rows.filter(v=>passed(v)===5).length;
  $("vlNum").textContent = ready;
  $("vlNum").style.color = rows.length===0 ? tone("n") : tone(band(rows.length ? ready/rows.length*100 : 0));
  $("vlCap").textContent = t.vlCap;
  $("vlTxt").innerHTML = rows.length ? t.vlTxt(ready, rows.length, rows.length-ready, band(ready/rows.length*100)) : esc(t.vlNone);
  $("vlStats").innerHTML = [
    {k:t.vlSt.rec, v:N(rows.length)},
    {k:t.vlSt.target, v:N(P().vltc)},
    {k:t.vlSt.ready, v:N(ready)},
    {k:t.vlSt.stuck, v:N(rows.length-ready)}
  ].map(x=>`<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("");

  if(!rows.length){ $("vlLad").innerHTML = `<div class="empty">${esc(t.vlNone)}</div>`; }
  else $("vlLad").innerHTML = funnelHTML(rows);

  const list = rows.filter(v=>passed(v)<5)
    .sort((a,b)=> passed(a)-passed(b) || String(a.code).localeCompare(String(b.code)));
  $("t_vlistH").textContent = t.vlistH + (list.length ? ` · ${list.length}` : "");
  $("vlList").innerHTML = list.length ? `<div class="tbl"><table><thead><tr>
    <th>${esc(t.th.code)}</th><th>${esc(t.th.up)}</th><th>${esc(t.th.un)}</th>
    <th class="r">${esc(t.th.gates)}</th><th>${esc(t.th.missing)}</th></tr></thead><tbody>` +
    list.slice(0,40).map(v=>{
      const miss = GATES.filter(g=>!v[g.k]).map(g=>nm(g)).join(", ");
      return `<tr><td><b>${esc(v.code)}</b></td><td>${esc(v.upazila||"")}</td>
      <td>${esc(v.union_name||"")}</td><td class="r">${passed(v)}/5</td>
      <td>${esc(miss)}</td></tr>`;}).join("") +
    (list.length>40 ? `<tr><td colspan="5" style="color:var(--dim)">+ ${list.length-40}</td></tr>` : "") +
    `</tbody></table></div>`
    : `<div class="empty">${esc(t.vlAllReady)}</div>`;

  $("vlGates").innerHTML = GATES.map(g=>
    `<button type="button" class="gb ${gateDraft[g.k]?"on":""}" data-g="${g.k}">${esc(nm(g))}</button>`).join("");
  $("vlGates").querySelectorAll(".gb").forEach(b=>b.onclick=()=>{
    gateDraft[b.dataset.g] = !gateDraft[b.dataset.g]; renderVl();
  });
}

/* ---------- safeguarding ---------- */
function ackHours(c){
  if(!c.acknowledged_at || !c.reported_at) return null;
  return (new Date(c.acknowledged_at) - new Date(c.reported_at)) / 36e5;
}
function renderSg(){
  const t = T();
  $("sgWarn").innerHTML = t.sgWarn;
  if(!isMgmt){
    $("sgNum").textContent = "—";
    $("sgCap").textContent = t.sgCap;
    $("sgTxt").textContent = "—";
    $("sgStats").innerHTML = "";
    $("sgList").innerHTML = "";
    return;
  }
  const rows = cases.filter(c=>c.package===pkg);
  const ack24 = rows.filter(c=>{ const h = ackHours(c); return h!==null && h<=24; }).length;
  const open  = rows.filter(c=>c.status!=="closed").length;
  const crit  = rows.filter(c=>c.severity==="critical").length;
  const pc = rows.length ? Math.round(ack24/rows.length*100) : 0;

  $("sgNum").textContent = rows.length ? pc+"%" : "—";
  $("sgNum").style.color = !rows.length ? tone("n") : tone(band(pc));
  $("sgCap").textContent = t.sgCap;
  $("sgTxt").innerHTML = rows.length ? t.sgTxt(N(ack24), N(rows.length), band(pc)) : esc(t.sgNone);
  $("sgStats").innerHTML = [
    {k:t.sgSt.total, v:N(rows.length)},
    {k:t.sgSt.ack24, v:N(ack24)},
    {k:t.sgSt.open,  v:N(open)},
    {k:t.sgSt.crit,  v:N(crit)}
  ].map(x=>`<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("");

  $("sgList").innerHTML = rows.length ? `<div class="tbl"><table><thead><tr>
    <th>${esc(t.th.ref)}</th><th>${esc(t.th.cat)}</th><th>${esc(t.th.sev)}</th>
    <th>${esc(t.th.ack)}</th><th>${esc(t.th.stat)}</th></tr></thead><tbody>` +
    rows.map(c=>{
      const h = ackHours(c);
      const chip = h===null ? `<span class="chip c-c">${esc(t.pending)}</span>`
                 : h<=24   ? `<span class="chip c-g">${h.toFixed(0)}${esc(t.hr)}</span>`
                           : `<span class="chip c-c">${h.toFixed(0)}${esc(t.hr)}</span>`;
      const cat = SG_CAT.find(x=>x.k===c.category), sev = SG_SEV.find(x=>x.k===c.severity),
            st  = SG_ST.find(x=>x.k===c.status);
      return `<tr><td>${esc(c.ref||c.id)}</td><td>${esc(cat?nm(cat):c.category)}</td>
        <td>${esc(sev?nm(sev):c.severity)}</td><td>${chip}</td><td>${esc(st?nm(st):c.status)}</td></tr>`;
    }).join("") + `</tbody></table></div>`
    : `<div class="empty">${esc(t.sgNone)}</div>`;
}

/* ---------- saving ---------- */
async function upsert(table, row, onConflict){
  const q = sb.from(table).upsert(row, onConflict ? {onConflict} : undefined);
  const {error} = await q;
  if(error) throw error;
}
function say(el, ok, text){ el.style.color = ok ? "var(--good)" : "var(--crit)"; el.textContent = text; }

$("edSave").addEventListener("click", async ()=>{
  const t = T(), m = $("edMsg");
  try{
    await upsert("progress", {
      package:pkg, milestone:$("ed_ms").value, indicator:$("ed_ind").value,
      target:Number($("ed_tgt").value)||0, achieved:Number($("ed_ach").value)||0,
      updated_by:$("ed_by").value.trim(), updated_at:new Date().toISOString()
    }, "package,milestone,indicator");
    await load(); say(m,true,t.saved);
  }catch(e){ say(m,false,t.savefail); }
});
["ed_ms"].forEach(id=>$(id).addEventListener("change", fillIndicatorList));
["ed_ind"].forEach(id=>$(id).addEventListener("change", loadEditorValues));

$("coSave").addEventListener("click", async ()=>{
  const t = T(), m = $("coMsg");
  if(!$("co_up").value.trim()){ say(m,false,t.needed); return; }
  try{
    const {error} = await sb.from("cohort").insert({
      package:pkg, upazila:$("co_up").value.trim(), vltc_code:$("co_code").value.trim(),
      trade:$("co_trade").value.trim(), non_stereo:$("co_ns").checked,
      batch:$("co_batch").value.trim(), end_date:$("co_end").value || null,
      trained_f:+$("co_tf").value||0, trained_m:+$("co_tm").value||0,
      placed_f:+$("co_pf").value||0,  placed_m:+$("co_pm").value||0,
      earning12_f:+$("co_ef").value||0, earning12_m:+$("co_em").value||0,
      updated_by:$("co_by").value.trim(), updated_at:new Date().toISOString()
    });
    if(error) throw error;
    ["co_code","co_trade","co_batch","co_tf","co_tm","co_pf","co_pm","co_ef","co_em"].forEach(i=>$(i).value="");
    $("co_ns").checked = false;
    await load(); say(m,true,t.saved);
  }catch(e){ say(m,false,t.savefail); }
});

$("vlSave").addEventListener("click", async ()=>{
  const t = T(), m = $("vlMsg");
  const code = $("vl_code").value.trim().toUpperCase();
  if(!code || !$("vl_up").value.trim()){ say(m,false,t.needed); return; }
  try{
    const row = {code, package:pkg, upazila:$("vl_up").value.trim(),
      union_name:$("vl_un").value.trim(), updated_by:$("vl_by").value.trim(),
      updated_at:new Date().toISOString()};
    GATES.forEach(g=> row[g.k] = !!gateDraft[g.k]);
    await upsert("vltc", row, "code");
    await load(); say(m,true,t.saved);
  }catch(e){ say(m,false,t.savefail); }
});
$("vl_code").addEventListener("change", ()=>{
  const code = $("vl_code").value.trim().toUpperCase();
  const v = vltcs.find(x=>x.code===code);
  if(v){ $("vl_up").value=v.upazila||""; $("vl_un").value=v.union_name||"";
    $("vl_by").value=v.updated_by||""; gateDraft={}; GATES.forEach(g=>gateDraft[g.k]=!!v[g.k]); renderVl(); }
});

$("sgSave").addEventListener("click", async ()=>{
  const t = T(), m = $("sgMsg");
  if(!$("sg_rep").value){ say(m,false,t.needed); return; }
  try{
    const yr = new Date($("sg_rep").value).getFullYear();
    const seq = String(cases.length+1).padStart(3,"0");
    const {error} = await sb.from("safeguard").insert({
      ref:`WAVE-SG-${yr}-${seq}`, package:pkg,
      upazila:$("sg_up").value.trim(), category:$("sg_cat").value,
      severity:$("sg_sev").value, channel:$("sg_ch").value,
      reported_at:new Date($("sg_rep").value).toISOString(),
      acknowledged_at:$("sg_ack").value ? new Date($("sg_ack").value).toISOString() : null,
      status:$("sg_st").value, focal:$("sg_foc").value.trim(), note:$("sg_note").value.trim()
    });
    if(error) throw error;
    ["sg_up","sg_rep","sg_ack","sg_foc","sg_note"].forEach(i=>$(i).value="");
    await load(); say(m,true,t.saved);
  }catch(e){ say(m,false,t.savefail); }
});

/* ---------- data ---------- */
async function load(){
  if(demo || publicView){ demoFill(); render(); return; }
  const [pr, vl, co] = await Promise.all([
    sb.from("progress").select("*"),
    sb.from("vltc").select("*"),
    sb.from("cohort").select("*")
  ]);
  progress = pr.data || []; vltcs = vl.data || []; cohorts = co.data || [];
  if(isMgmt){
    const sg = await sb.from("safeguard").select("*").order("reported_at",{ascending:false});
    cases = sg.data || [];
  }
  render();
}


/* =====================================================================
   Excel in, report out.
   The workbook library is fetched only when it is first needed, so the
   app still opens fast (and offline) for people who never import.
   ===================================================================== */
const XLSX_URL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
let xlsxLoading = null;
function xlsxReady(){
  if(window.XLSX) return Promise.resolve(window.XLSX);
  if(xlsxLoading) return xlsxLoading;
  xlsxLoading = new Promise((res, rej) => {
    const el = document.createElement("script");
    el.src = XLSX_URL;
    el.onload = () => res(window.XLSX);
    el.onerror = () => rej(new Error("cdn"));
    document.head.appendChild(el);
  });
  return xlsxLoading;
}

/* The two sheets a field team fills in. Headers are matched on text,
   so columns may be reordered; only the spelling has to match. */
const SHEETS = {
  vltc: { name:"VLTC", cols:[
    {k:"code",       h:["কোড","Code"], req:true},
    {k:"upazila",    h:["উপজেলা","Upazila"], req:true},
    {k:"union_name", h:["ইউনিয়ন","Union"]},
    {k:"site",       h:["সাইট নির্বাচন","Site"], bool:true},
    {k:"rent",       h:["ভাড়া চূড়ান্ত","Rent"], bool:true},
    {k:"trainer",    h:["Trainer নিয়োগ","Trainer"], bool:true},
    {k:"trade",      h:["Trade অনুমোদন","Trade"], bool:true},
    {k:"equipment",  h:["যন্ত্রপাতি","Equipment"], bool:true}
  ]},
  cohort: { name:"ব্যাচ", cols:[
    {k:"upazila",     h:["উপজেলা","Upazila"], req:true},
    {k:"vltc_code",   h:["VLTC কোড","VLTC code"]},
    {k:"trade",       h:["Trade","ট্রেড"]},
    {k:"non_stereo",  h:["নন-স্টেরিওটাইপ","Non-stereotype"], bool:true},
    {k:"batch",       h:["ব্যাচ","Batch"]},
    {k:"end_date",    h:["প্রশিক্ষণ শেষের তারিখ","End date"], date:true},
    {k:"trained_f",   h:["প্রশিক্ষিত নারী","Trained women"], num:true},
    {k:"trained_m",   h:["প্রশিক্ষিত পুরুষ","Trained men"], num:true},
    {k:"placed_f",    h:["কাজে ঢোকা নারী","Placed women"], num:true},
    {k:"placed_m",    h:["কাজে ঢোকা পুরুষ","Placed men"], num:true},
    {k:"earning12_f", h:["১ বছর পরেও আয় নারী","Earning women"], num:true},
    {k:"earning12_m", h:["১ বছর পরেও আয় পুরুষ","Earning men"], num:true}
  ]}
};
const YES = ["হ্যাঁ","হ্যা","হয়েছে","yes","y","true","1","✓","সম্পন্ন","ok"];
function toBool(v){
  if(v === true) return true;
  if(v === false || v == null || v === "") return false;
  return YES.indexOf(String(v).trim().toLowerCase()) >= 0;
}
function toNum(v){ const n = Number(String(v == null ? "" : v).replace(/[^0-9.\-]/g, "")); return isFinite(n) ? n : 0; }

async function makeTemplate(){
  const t = T(), X = await xlsxReady();
  const wb = X.utils.book_new();
  Object.keys(SHEETS).forEach(key => {
    const sh = SHEETS[key];
    const head = sh.cols.map(c => c.h[0]);
    const sample = sh.cols.map(c =>
      c.bool ? t.yes : c.num ? 0 : c.date ? "2027-03-31" :
      c.k === "code" ? (pkg === "s14" ? "S14-001" : "C93-001") :
      c.k === "upazila" ? (pkg === "s14" ? "চুনারুঘাট" : "বেগমগঞ্জ") : "");
    const ws = X.utils.aoa_to_sheet([head, sample]);
    ws["!cols"] = head.map(h => ({ wch: Math.max(12, h.length + 4) }));
    X.utils.book_append_sheet(wb, ws, sh.name);
  });
  X.writeFile(wb, "EARN-" + pkg.toUpperCase() + "-template.xlsx");
}

/* Read the workbook, match the headers, and say plainly what is wrong
   before anything is written. */
function readWorkbook(wb, X){
  const out = { vltc:[], cohort:[], issues:[] }, t = T();
  Object.keys(SHEETS).forEach(key => {
    const sh = SHEETS[key];
    const ws = wb.Sheets[sh.name];
    if(!ws){ out.issues.push(t.impNoSheet(sh.name)); return; }
    const aoa = X.utils.sheet_to_json(ws, { header:1, blankrows:false, raw:false });
    if(!aoa.length){ return; }
    const head = (aoa[0] || []).map(x => String(x == null ? "" : x).trim());
    const idx = {};
    sh.cols.forEach(c => {
      const i = head.findIndex(h => c.h.some(n => n.toLowerCase() === h.toLowerCase()));
      if(i >= 0) idx[c.k] = i;
      else if(c.req) out.issues.push(t.impNoCol(sh.name, c.h[0]));
    });
    for(let r = 1; r < aoa.length; r++){
      const row = aoa[r] || {};
      const rec = { package: pkg };
      let empty = true;
      sh.cols.forEach(c => {
        const raw = idx[c.k] == null ? "" : row[idx[c.k]];
        if(raw !== "" && raw != null) empty = false;
        rec[c.k] = c.bool ? toBool(raw) : c.num ? toNum(raw) : String(raw == null ? "" : raw).trim();
      });
      if(empty) continue;
      const missing = sh.cols.filter(c => c.req && !rec[c.k]);
      if(missing.length){ out.issues.push(t.impRowMiss(sh.name, r + 1, missing.map(c => c.h[0]).join(", "))); continue; }
      if(key === "cohort"){
        if(rec.placed_f + rec.placed_m > rec.trained_f + rec.trained_m)
          out.issues.push(t.impMorePlaced(sh.name, r + 1));
        if(rec.earning12_f + rec.earning12_m > rec.placed_f + rec.placed_m)
          out.issues.push(t.impMoreEarn(sh.name, r + 1));
        if(!rec.end_date) delete rec.end_date;
      }
      if(key === "vltc") rec.code = rec.code.toUpperCase();
      rec.updated_by = (me && me.email) || "";
      rec.updated_at = new Date().toISOString();
      out[key].push(rec);
    }
  });
  return out;
}

let pending = null;
async function handleFile(file){
  const t = T(), m = $("impMsg");
  say(m, true, t.impReading);
  try{
    const X = await xlsxReady();
    const buf = await file.arrayBuffer();
    const wb = X.read(buf, { type:"array", cellDates:false });
    pending = readWorkbook(wb, X);
    const n = pending.vltc.length + pending.cohort.length;
    $("impPrev").innerHTML =
      `<div class="stats" style="margin-top:13px">
         <div class="st"><div class="k">${esc(SHEETS.vltc.name)}</div><div class="v">${N(pending.vltc.length)}</div></div>
         <div class="st"><div class="k">${esc(SHEETS.cohort.name)}</div><div class="v">${N(pending.cohort.length)}</div></div>
         <div class="st"><div class="k">${esc(t.impIssues)}</div><div class="v ${pending.issues.length ? "t-w" : "t-g"}">${N(pending.issues.length)}</div></div>
       </div>` +
      (pending.issues.length
        ? `<div class="issues"><b>${esc(t.impIssues)}</b><br>` +
          pending.issues.slice(0, 25).map(esc).join("<br>") +
          (pending.issues.length > 25 ? `<br>+ ${pending.issues.length - 25}` : "") + `</div>`
        : "");
    $("impBtn").disabled = n === 0;
    say(m, n > 0, n > 0 ? t.impReady(n, nm(P())) : t.impEmpty);
  }catch(e){
    pending = null; $("impBtn").disabled = true; $("impPrev").innerHTML = "";
    say(m, false, String(e && e.message) === "cdn" ? t.impNoNet : t.impBadFile);
  }
}

async function runImport(){
  const t = T(), m = $("impMsg");
  if(!pending) return;
  if(demo){ say(m, false, t.impDemo); return; }
  $("impBtn").disabled = true;
  try{
    for(let i = 0; i < pending.vltc.length; i += 200)
      await upsert("vltc", pending.vltc.slice(i, i + 200), "code");
    for(let i = 0; i < pending.cohort.length; i += 200){
      const { error } = await sb.from("cohort").insert(pending.cohort.slice(i, i + 200));
      if(error) throw error;
    }
    const n = pending.vltc.length + pending.cohort.length;
    pending = null; $("impPrev").innerHTML = ""; $("impFile").value = "";
    await load(); say(m, true, t.impDone(n));
  }catch(e){ $("impBtn").disabled = false; say(m, false, t.savefail); }
}

/* ---------- the report ---------- */
function findings(){
  const t = T(), out = [];
  const cur = currentMs();
  if(cur){
    const sc = scoreFor(cur.id), d = daysTo(cur.due);
    out.push({ c: band(sc), s: t.fDue(nm(cur), cur.due, d, sc) });
    const list = (IND[cur.id] || []).slice().sort((a,b) =>
      (pctFor(cur.id,a) - pctFor(cur.id,b)) || (b.w - a.w));
    const worst = list[0];
    if(worst && pctFor(cur.id, worst) < 100)
      out.push({ c: band(pctFor(cur.id, worst)), s: t.fWeak(nm(worst), worst.w, pctFor(cur.id, worst)) });
  }
  const vr = vltcs.filter(v => v.package === pkg);
  if(vr.length){
    const ready = vr.filter(v => passed(v) === 5).length;
    out.push({ c: band(ready / vr.length * 100), s: t.fVltc(vr.length, ready, P().vltc) });
    const w = worstGate(vr);
    if(w) out.push({ c:"c", s: t.fGate(nm(w.gate), w.drop) });
  }
  const cr = cohorts.filter(c => c.package === pkg);
  if(cr.length){
    const tr = sum(cr,c=>c.trained_f) + sum(cr,c=>c.trained_m);
    const pl = sum(cr,c=>c.placed_f)  + sum(cr,c=>c.placed_m);
    const ea = sum(cr,c=>c.earning12_f) + sum(cr,c=>c.earning12_m);
    const femShare = tr ? Math.round(sum(cr,c=>c.trained_f) / tr * 100) : 0;
    out.push({ c: band(tr ? pl / tr * 100 / 0.6 : 0), s: t.fEmp(tr, pl, ea) });
    out.push({ c: femShare >= 60 ? "g" : "c", s: t.fFem(femShare) });
  }
  if(isMgmt){
    const sr = cases.filter(c => c.package === pkg);
    if(sr.length){
      const ack = sr.filter(c => { const h = ackHours(c); return h !== null && h <= 24; }).length;
      const open = sr.filter(c => c.status !== "closed").length;
      out.push({ c: band(ack / sr.length * 100), s: t.fSg(sr.length, ack, open) });
    }
  }
  return out;
}

function buildReport(){
  const t = T(), cur = currentMs(), p = P();
  const msId = cur ? cur.id : MS[MS.length - 1].id;
  const vr = vltcs.filter(v => v.package === pkg);
  const cr = cohorts.filter(c => c.package === pkg);
  const tr = sum(cr,c=>c.trained_f) + sum(cr,c=>c.trained_m);
  const pl = sum(cr,c=>c.placed_f)  + sum(cr,c=>c.placed_m);
  const ea = sum(cr,c=>c.earning12_f) + sum(cr,c=>c.earning12_m);
  const ready = vr.filter(v => passed(v) === 5).length;

  $("rep").innerHTML = `<div class="panel wm">
    <div class="rhead">
      <div><div class="rtitle">${esc(t.repTitle)}</div>
        <div class="rsub">${esc(nm(p))} · ${esc(t.sub)}</div></div>
      <div class="rt">${esc(t.repOn)} ${esc(today())}${demo ? `<br><b class="t-w">${esc(t.repDemo)}</b>` : ""}</div>
    </div>

    <div class="stats" style="margin-top:17px">
      ${[ {k:t.st.score,     v:(cur ? scoreFor(cur.id) : 0) + "%"},
          {k:t.st.due,       v:cur ? cur.due : "—"},
          {k:t.vlSt.ready,   v:N(ready) + " / " + N(vr.length)},
          {k:t.fun.trained,  v:N(tr)},
          {k:t.fun.placed,   v:N(pl)},
          {k:t.fun.earning,  v:N(ea)} ]
        .map(x => `<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("")}
    </div>

    <div class="rsec"><h3>${esc(t.repFind)}</h3>
      <ul class="rfind" style="padding:0;margin:0">
        ${findings().map(f => `<li class="${f.c}">${f.s}</li>`).join("")}
      </ul></div>

    <div class="rsec"><h3>${esc(t.allH)}</h3>
      <div class="tlwrap"><div class="tl">${timelineHTML(cur)}</div></div></div>

    <div class="rsec"><h3>${esc(t.indH)}</h3>
      ${weightsHTML(msId, IND[msId] || [])}</div>

    <div class="rsec"><h3>${esc(t.ladH)}</h3>
      ${vr.length ? `<div class="fun">${funnelHTML(vr)}</div>` : `<div class="empty">${esc(t.vlNone)}</div>`}</div>

    <p class="foot" style="margin-top:22px">${t.foot.replace("{V}", VERSION)}</p>
  </div>`;
  $("prnBtn").hidden = false;
  $("rep").scrollIntoView({ behavior:"smooth", block:"start" });
}

function renderRep(){
  const t = T();
  $("tplBtn").textContent  = t.tplBtn;
  $("tplNote").textContent = t.tplNote;
  $("dropTxt").textContent = t.dropTxt;
  $("impBtn").textContent  = t.impBtn;
  $("repBtn").textContent  = t.repBtn;
  $("prnBtn").textContent  = t.prnBtn;
}


/* =====================================================================
   Where the work is.
   Outline: Natural Earth 1:50m, public domain, projected once and baked
   in — no tile service, no key, works offline.
   Markers: only the upazilas that actually appear in the data, placed
   from a lookup. Anything not in the lookup is counted, not guessed at.
   ===================================================================== */
const BD = { w:420, h:571, mnx:88.0227, mxy:26.5719, kx:0.915793, k:96.6821, pad:6 };
const BD_PATH = "M97.2 439L97.5 430L96.8 421.4L90.1 398.6L85.4 387L86 383.1L85.7 381.6L83.8 366.5L80.9 357.3L79.3 347.4L86.3 333.3L83.5 330.9L75.5 329.1L68.2 326.7L66.2 323.1L69.4 309.1L65.6 303.7L60.2 298.2L58.6 296L56.7 293.2L54.1 286.1L59.2 271.5L65.9 254.4L67.2 247.9L68.5 236.6L68.8 232.2L68.2 228.1L60.8 223.2L48.1 221.2L39.2 217L33.7 210.8L29.3 208.2L23.8 210.1L16.8 207.7L11.1 201.5L6 194L6.6 190.5L7.9 185.8L17.2 166.3L20.7 165.6L28.6 169.3L31.8 169.5L36.9 161.8L44.3 139.8L54.8 139.8L64 140.6L70.1 141.6L76.4 140.9L82.8 139.1L86.3 136.4L88.2 132.9L87.6 129.9L79.6 125.7L76.8 122.6L74.5 113.9L72 110.6L56.7 110.1L48.4 106L43.9 102.5L36.3 90.4L26.4 81.7L17.2 79.5L13.3 76.7L11.4 72.1L12.7 65.6L15.6 59.5L17.5 52.8L24.8 44.1L33.4 36.4L37.6 31.2L43 25.6L43.6 22.4L42.7 19.1L38.2 15.7L35 14.6L34.7 12.5L36.6 6.7L41.1 6L50 11.2L58.9 19.6L64.3 27.1L64.3 33L67.8 34L71.3 34.2L77.4 36.9L83.5 36L87.3 37.6L89.8 37.1L90.8 33.7L87.9 28.7L85.7 25L88.2 21.4L91.1 20.8L94.3 21.6L98.4 24.8L101.6 31.5L102.3 41.8L109 51L118.2 57.7L125.2 60.7L133.8 62.9L141.2 60.7L145 54.3L143.4 48.5L144.3 43.3L147.2 40.4L152 40.6L155.5 44.8L165.4 66.9L163.5 76.8L165.7 103.9L163.1 121.6L163.5 125.5L164.7 128.5L166.3 129.7L169.2 129.7L181.3 133.1L191.5 136.7L203.3 140.1L219.9 142.8L230.1 141.8L235.5 141.8L245.7 142.6L273.1 141.1L295.4 140.8L304.7 143.3L312 144.3L337.2 142.5L362.7 141.6L376.4 147.3L391.4 156.6L399.7 163.4L401.2 167.3L400.3 170.7L397.4 172.5L392.3 172.7L380.5 168.1L378.3 169.5L378.6 178.7L378.3 180.1L375.7 188.3L368.4 206.9L367.1 215.1L365.6 217.3L364 218.5L358.2 218.8L353.8 220.2L352.2 223.2L349.3 229.4L347.4 235.8L344.5 237.8L338.1 234.3L334 234.8L328.9 236.3L323.8 239.8L320.3 244.3L316.1 245.8L304.3 245L302.1 245.7L300.5 248.9L299.2 252.9L290 262.3L286.5 277.6L283.9 287.5L284.3 295.2L292.2 315.2L297.7 341.2L299.6 343.9L301.5 344.7L302.1 344.2L302.1 338.7L302.4 332.1L305 330.6L308.2 331.9L311.4 337.7L314.9 348.1L318.7 352.1L324.4 353.3L331.1 350.9L336.2 346.2L338.1 341L336.9 331.1L336.5 323.6L339.4 316.5L350.9 305.8L352.8 302.6L351.8 293.5L351.8 285L356.3 284.4L362 285.8L369.4 281.6L371.6 281.6L374.8 286L379.9 285.3L383.7 303.7L387.9 320L387.9 327.9L388.5 344.5L390.1 358.1L393 361.3L396.2 368.5L399.3 377.1L401.6 381.8L403.2 397.2L405.4 408.3L407.9 443.4L408.9 450.1L409.9 453.8L409.9 485.9L410.8 499.5L413.4 510.9L414 515.1L411.1 518.6L408.6 519.3L406 513.7L400 509.7L391 505.2L387.5 502.1L382.8 503.3L376.7 510L374.2 516.4L375.1 525.1L377 533.9L381.5 538.7L381.8 544.3L383.4 551.3L385.6 557.9L386.9 564.9L385.3 564.9L380.2 556L375.4 546.3L363 527.8L359.2 494.8L358.9 478.5L350.6 459.3L344.8 432.8L342.6 425.9L345.5 417.4L346.1 414.2L344.5 414.9L340 419.2L334.6 408.6L331.1 399.3L316.5 379.6L312.3 370.9L312 362.5L305.9 370.9L297.3 376.9L288.7 386L283 388.7L264.8 390.4L254.3 378.3L239.3 348.9L237.1 342.2L239 324.9L235.5 308.6L235.5 299.9L234.5 294.2L232 295.5L230.7 299.4L231.4 305.4L230.4 310.6L217.3 309.6L204.9 307.3L215.7 315.8L227.2 317.8L233.3 325.6L234.2 331.6L233.9 338.3L227.8 343.2L222.4 346L223.4 352.6L230.1 360.5L221.8 362.8L219.9 368L219.6 375.2L223.7 381.8L225.3 386.7L224.3 391L228.2 395.9L233.9 406L235.5 413L233.3 423.1L230.1 426.9L225 430.8L212.6 443.4L206.5 457.8L201.4 464.5L195 465.7L192.8 462.7L187.4 459L187.4 452L189 446.4L199.5 432.8L193.7 434.7L187.1 438.5L177.2 445.7L173.7 436.8L171.7 428.5L171.7 418.2L179.7 402.9L170.5 410.5L167.9 420.1L169.2 431.3L167.9 439.2L164.4 449.6L159.6 455.8L151.7 459.8L148.2 466.1L142.7 470.6L142.7 461.5L141.2 449.6L135.4 421.4L134.1 427.4L137 444.9L137 456.3L132.5 465.4L123.9 474.9L117.2 476.3L113.4 474.9L107.4 468.9L101 460.3L99.7 446.6L97.2 439ZM319 411L314.9 413.9L311 411.5L305.9 402.1L308.5 390.2L310.1 388.3L312.3 392.2L315.8 400.6L318.1 407L319 411ZM249.8 439.4L234.5 442.7L226.6 441.7L241.2 416.4L240.9 405L238.7 395.7L231 388.3L230.7 383L227.2 375.8L225.6 367.2L233.9 364.5L240.6 369.4L241.6 372.1L242.8 379.1L246.3 386.3L257.8 401.1L257.8 410.3L254.6 432.5L249.8 439.4ZM347.1 464.2L343.9 472.1L342.3 466.4L343.6 459.2L344.8 455.1L345.8 455.1L347.7 459.3L347.1 464.2ZM353.8 495.6L348.3 496.1L345.8 493.2L347.1 489.2L345.5 476.1L349.9 474.8L352.2 474.9L353.8 478.6L354.7 485.7L353.8 495.6Z";
const mapX = lo => BD.pad + (lo - BD.mnx) * BD.kx * BD.k;
const mapY = la => BD.pad + (BD.mxy - la) * BD.k;

/* Approximate upazila centres, for placing a dot. Indicative only. */
const UPZ = {
  "চুনারুঘাট":[24.30,91.55], "কুলাউড়া":[24.52,92.03], "কমলগঞ্জ":[24.30,91.88],
  "শ্রীমঙ্গল":[24.31,91.73], "বাহুবল":[24.37,91.52], "মাধবপুর":[24.17,91.25],
  "নবীগঞ্জ":[24.40,91.42], "রাজনগর":[24.47,91.90], "বড়লেখা":[24.70,92.19], "জুড়ী":[24.63,92.13],
  "বেগমগঞ্জ":[22.93,91.12], "নোয়াখালী সদর":[22.87,91.10], "সেনবাগ":[22.98,91.25],
  "হাতিয়া":[22.35,91.11], "সুবর্ণচর":[22.65,91.05], "সোনাইমুড়ি":[22.96,91.10],
  "কোম্পানীগঞ্জ":[22.85,91.30], "চাটখিল":[23.05,90.95], "কবিরহাট":[22.80,91.20],
  "ফেনী সদর":[23.02,91.40], "লক্ষ্মীপুর সদর":[22.94,90.83], "রামগঞ্জ":[23.10,90.84],
  "sreemongol":[24.31,91.73], "chunarughat":[24.30,91.55], "kulaura":[24.52,92.03],
  "kamalganj":[24.30,91.88], "begumganj":[22.93,91.12], "senbagh":[22.98,91.25],
  "hatiya":[22.35,91.11], "subarnachar":[22.65,91.05], "sonaimuri":[22.96,91.10]
};
const REGION = { s14:[24.70,91.70], s93:[22.90,91.45] };

function upzStats(code){                       // code = upazila name, or null for the package
  const vr = vltcs.filter(v => v.package === pkg && (!code || v.upazila === code));
  const cr = cohorts.filter(c => c.package === pkg && (!code || c.upazila === code));
  const tr = sum(cr,c=>c.trained_f) + sum(cr,c=>c.trained_m);
  const pl = sum(cr,c=>c.placed_f)  + sum(cr,c=>c.placed_m);
  const ea = sum(cr,c=>c.earning12_f) + sum(cr,c=>c.earning12_m);
  return { vr, cr, n:vr.length, ready:vr.filter(v=>passed(v)===5).length,
           tr, pl, ea, femF:sum(cr,c=>c.trained_f),
           gate: vr.length ? worstGate(vr) : null };
}

let mapPick = null;
let msPick  = null;
let publicView = false;   // ?view=1 — a signed-out preview, demo data only   // a deliverable the user has clicked on; null = the one that is due next
function drawMap(){
  const t = T();
  const groups = {};
  vltcs.filter(v => v.package === pkg).forEach(v => {
    const key = (v.upazila || "").trim();
    (groups[key] = groups[key] || []).push(v);
  });
  const names = Object.keys(groups).filter(Boolean);
  const placed = names.filter(n => UPZ[n] || UPZ[n.toLowerCase()]);
  const biggest = Math.max(1, ...placed.map(n => groups[n].length));

  const pins = PKGS.map(p => {
    const [la, lo] = REGION[p.id], on = p.id === pkg;
    return `<g class="rpin ${on ? "on" : ""}" data-p="${p.id}">
      <circle cx="${mapX(lo).toFixed(1)}" cy="${mapY(la).toFixed(1)}" r="${on ? 26 : 20}"/>
      <text x="${mapX(lo).toFixed(1)}" y="${(mapY(la) + 4).toFixed(1)}">${esc(p.id === "s14" ? "S-14" : "S-9.3")}</text>
    </g>`;
  }).join("");

  const dots = placed.map(n => {
    const c = UPZ[n] || UPZ[n.toLowerCase()], g = groups[n];
    const ready = g.filter(v => passed(v) === 5).length;
    const r = 3.5 + 5.5 * Math.sqrt(g.length / biggest);
    return `<circle class="udot ${mapPick === n ? "sel" : ""}" data-u="${esc(n)}"
      cx="${mapX(c[1]).toFixed(1)}" cy="${mapY(c[0]).toFixed(1)}" r="${r.toFixed(1)}"
      fill="${tone(band(g.length ? ready / g.length * 100 : 0))}"><title>${esc(n)}</title></circle>`;
  }).join("");

  $("mapSvg").innerHTML =
    `<path class="bdland" d="${BD_PATH}"/>${pins}${dots}`;
  $("mapSvg").setAttribute("viewBox", `0 0 ${BD.w} ${BD.h}`);

  const miss = names.length - placed.length;
  $("mapNote").textContent = t.mapNote + (miss > 0 ? " " + t.mapMiss(miss) : "");

  const pick = mapPick && groups[mapPick] ? mapPick : null;
  const st = upzStats(pick);
  const femPc = st.tr ? Math.round(st.femF / st.tr * 100) : null;
  const items = [
    { c: band(st.n ? st.ready / st.n * 100 : 0), s: t.mVltc(st.n, st.ready) },
    st.gate ? { c:"c", s: t.mGate(nm(st.gate.gate), st.gate.drop) } : null,
    st.tr ? { c: band(st.pl / st.tr * 100 / 0.6), s: t.mEmp(st.tr, st.pl, st.ea) } : null,
    femPc !== null ? { c: femPc >= 60 ? "g" : "c", s: t.mFem(femPc) } : null
  ].filter(Boolean);

  $("mapWho").textContent = pick || nm(P());
  $("mapKind").textContent = pick ? t.mUpz : t.mPkg;
  $("mapList").innerHTML = st.n || st.tr
    ? items.map(i => `<li class="${i.c}">${i.s}</li>`).join("")
    : `<li>${esc(t.vlNone)}</li>`;
  $("mapBack").hidden = !pick;

  $("mapSvg").querySelectorAll(".udot").forEach(el => {
    const go = () => { mapPick = el.dataset.u; drawMap(); };
    el.addEventListener("click", go);
    el.addEventListener("mouseenter", go);
  });
  $("mapSvg").querySelectorAll(".rpin").forEach(el =>
    el.addEventListener("click", () => {
      if(el.dataset.p !== pkg){ pkg = el.dataset.p; localStorage.setItem("earn_pkg", pkg); buildPkg(); }
      mapPick = null; render();
    }));
}

/* ---------- shell ---------- */
const ICON = {
  // milestones — a flag on a timeline
  ms:'<path d="M4 21V4"/><path d="M4 5h11l-1.6 3L15 11H4"/><circle cx="4" cy="21" r="1"/>',
  // employability — a young worker, and the job secured
  emp:'<circle cx="9" cy="6.5" r="3"/><path d="M3.5 20v-2.2A4.3 4.3 0 0 1 7.8 13.5h2.4"/><path d="M14 17.5l2 2 4.5-4.5"/>',
  // VLTC — a village training centre with its tools
  vl:'<path d="M3 10.5 12 4l9 6.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  // safeguarding — a shield that is being watched over
  sg:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  // report — a sheet with a chart on it
  rep:'<path d="M14 2H6.5A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h11a1.5 1.5 0 0 0 1.5-1.5V7z"/><path d="M14 2v5h5"/><path d="M9 17v-3"/><path d="M12 17v-6"/><path d="M15 17v-4"/>'
};
function buildNavs(){
  const t = T();
  $("nav").innerHTML = VIEWS.map(v=>`<button class="navb" role="tab" data-v="${v}" aria-selected="${v===view}">${esc(t.nav[v])}</button>`).join("");
  $("bnav").innerHTML = VIEWS.map(v=>`<button type="button" role="tab" data-v="${v}" aria-selected="${v===view}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[v]}</svg>
    <span>${esc(t.nav[v])}</span></button>`).join("");
  [...$("nav").children, ...$("bnav").children].forEach(b=> b.onclick = ()=>{ view=b.dataset.v; show(); });
}
function buildPkg(){
  $("pkgLab").textContent = T().pkgLab;
  $("pkgSeg").innerHTML = PKGS.map(p=>
    `<button type="button" data-p="${p.id}" aria-pressed="${p.id===pkg}"
       title="${esc(nm(p))} · ${p.upazilas} ${esc(T().st.upz)}">${esc(nm(p))}</button>`).join("");
  $("pkgSeg").querySelectorAll("button").forEach(b=> b.onclick = ()=>{
    pkg = b.dataset.p; localStorage.setItem("earn_pkg", pkg); buildPkg(); render();
  });
}
function show(){
  VIEWS.forEach(v=> $("v-"+v).hidden = (v!==view));
  [...$("nav").children, ...$("bnav").children].forEach(b=>
    b.setAttribute("aria-selected", String(b.dataset.v===view)));
  window.scrollTo({top:0, behavior:"instant"});
  render();
}
function render(){
  const t = T();
  $("demoBar").hidden = !demo;
  $("demoBar").innerHTML = publicView ? t.pubBar : t.demoBar;
  document.querySelectorAll(".entry").forEach(el => el.hidden = demo || publicView);
  $("bDemo").classList.toggle("on", demo);
  $("bDemo").textContent = t.demoBtn;
  if(view==="ms")  renderMs();
  if(view==="emp") renderEmp();
  if(view==="vl")  renderVl();
  if(view==="sg")  renderSg();
  if(view==="rep") renderRep();
}
function fillSelect(id, arr){
  const keep = $(id).value;
  $(id).innerHTML = arr.map(o=>`<option value="${o.k}">${esc(nm(o))}</option>`).join("");
  if(keep) $(id).value = keep;
}
function applyLang(){
  const t = T();
  document.documentElement.lang = lang;
  localStorage.setItem("earn_lang", lang);
  // login
  $("lgT").textContent = t.title; $("lgS").textContent = t.sub;
  $("lgEL").textContent = t.email; $("lgPL").textContent = t.pass;
  $("lgBtn").textContent = t.signin; $("lgLang").textContent = t.lang;
  // shell
  $("hT").childNodes[0].nodeValue = t.title;
  $("hS").textContent = t.sub;
  $("bLang").textContent = t.lang;
  ["indH","indS","allH","allS","edH","edS","funH","funS","nsH","nsS","cohH","cohS",
   "ladH","ladS","vaH","vaS","vlistH","vlistS","sgaH","sgaS","sglH","sglS",
   "tplH","tplS","impH","impS","repH","repS","mapH","mapS"]
    .forEach(k=>{ const el=$("t_"+k); if(el) el.textContent = t[k]; });
  const L = {
    l_edMs:["ed","ms"], l_edInd:["ed","ind"], l_edTgt:["ed","tgt"], l_edAch:["ed","ach"], l_edBy:["ed","by"],
    l_coUp:["co","up"], l_coCode:["co","code"], l_coTrade:["co","trade"], l_coBatch:["co","batch"],
    l_coNS:["co","ns"], l_coNS2:["co","ns2"], l_coEnd:["co","end"],
    l_coTF:["co","tf"], l_coTM:["co","tm"], l_coPF:["co","pf"], l_coPM:["co","pm"],
    l_coEF:["co","ef"], l_coEM:["co","em"], l_coBy:["co","by"],
    l_vlCode:["vl","code"], l_vlUp:["vl","up"], l_vlUn:["vl","un"], l_vlBy:["vl","by"], l_vlG:["vl","g"],
    l_sgCat:["sg","cat"], l_sgSev:["sg","sev"], l_sgCh:["sg","ch"], l_sgUp:["sg","up"],
    l_sgRep:["sg","rep"], l_sgAck:["sg","ack"], l_sgSt:["sg","st"], l_sgFoc:["sg","foc"], l_sgNote:["sg","note"]
  };
  Object.entries(L).forEach(([id,[g,k]])=>{ const el=$(id); if(el) el.textContent = t[g][k]; });
  ["edSave","coSave","vlSave","sgSave"].forEach(id=> $(id).textContent = t.save);
  $("mapBack").textContent = t.mBack;
  $("msBack").textContent = t.msBack;
  $("foot").innerHTML = t.foot.replace("{V}", VERSION);
  fillSelect("sg_cat", SG_CAT); fillSelect("sg_sev", SG_SEV);
  fillSelect("sg_ch", SG_CH);   fillSelect("sg_st", SG_ST);
  buildPkg(); buildNavs(); show();
}

/* ---------- auth ---------- */
$("lgLang").addEventListener("click", ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bLang").addEventListener("click",  ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bDemo").addEventListener("click", async ()=>{ demo = !demo; await load(); });

$("tplBtn").addEventListener("click", async ()=>{
  const t = T(), m = $("tplMsg");
  say(m, true, t.tplMaking);
  try{ await makeTemplate(); say(m, true, t.tplDone); }
  catch(e){ say(m, false, t.impNoNet); }
});
$("dropArea").addEventListener("click", ()=> $("impFile").click());
$("impFile").addEventListener("change", e=>{ if(e.target.files[0]) handleFile(e.target.files[0]); });
["dragenter","dragover"].forEach(ev => $("dropArea").addEventListener(ev, e=>{
  e.preventDefault(); $("dropArea").classList.add("over"); }));
["dragleave","drop"].forEach(ev => $("dropArea").addEventListener(ev, e=>{
  e.preventDefault(); $("dropArea").classList.remove("over"); }));
$("dropArea").addEventListener("drop", e=>{
  const f = e.dataTransfer && e.dataTransfer.files[0]; if(f) handleFile(f); });
$("impBtn").addEventListener("click", runImport);
$("repBtn").addEventListener("click", buildReport);
$("mapBack").addEventListener("click", ()=>{ mapPick = null; drawMap(); });
$("msBack").addEventListener("click", ()=>{ msPick = null; renderMs(); });
$("prnBtn").addEventListener("click", ()=> window.print());
$("bOut").addEventListener("click", async ()=>{
  if(!confirm(T().outAsk)) return;
  keepSession(null);
  await sb.auth.signOut();
  location.reload();
});

$("lgForm").addEventListener("submit", async e=>{
  e.preventDefault();
  const t = T(), m = $("lgMsg");
  m.style.color = "var(--dim)"; m.textContent = t.signingin;
  const {data, error} = await sb.auth.signInWithPassword({
    email: $("lgEmail").value.trim(), password: $("lgPass").value
  });
  if(error){ say(m,false,t.badlogin); return; }
  keepSession(data && data.session);
  m.textContent = "";
  await start();
});

async function start(){
  const {data:{user}} = await sb.auth.getUser();
  if(!user) return;
  me = user;
  const {data:prof} = await sb.from("profiles").select("role,full_name").eq("id", user.id).maybeSingle();
  isMgmt = !!prof && prof.role === "mgmt";
  if(!isMgmt){ const i = VIEWS.indexOf("sg"); if(i >= 0) VIEWS.splice(i, 1); }  // field staff: no safeguarding register
  $("login").hidden = true;
  $("app").hidden = false;
  ["co_by","vl_by","ed_by"].forEach(id=>{ if(!$(id).value) $(id).value = (prof&&prof.full_name) || user.email; });
  applyLang();
  await load();
}

/* ---------- boot ---------- */
(async function boot(){
  publicView = /[?&]view=1(&|$)/.test(location.search);
  if(publicView){
    demo = true; isMgmt = false; me = null;
    ["sg"].forEach(v => { const i = VIEWS.indexOf(v); if(i >= 0) VIEWS.splice(i, 1); });
    $("bDemo").hidden = true;
    $("bOut").hidden = true;
    $("login").hidden = true;
    $("app").hidden = false;
    applyLang();
    await load();
    if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
    return;
  }
  if(!window.EARN_CONFIG || !EARN_CONFIG.url || EARN_CONFIG.url.indexOf("PASTE") === 0){
    $("login").classList.remove("checking");
    $("lgMsg").style.color = "var(--crit)";
    $("lgMsg").textContent = "config.js is not filled in yet.";
    return;
  }
  sb = window.supabase.createClient(EARN_CONFIG.url, EARN_CONFIG.key, {
    auth: {
      persistSession: true,          // keep the session in localStorage
      autoRefreshToken: true,        // renew it quietly before it expires
      detectSessionInUrl: false,
      storage: window.localStorage,  // say it outright, no guessing
      storageKey: "earn-auth"        // our own key, so we can check it
    }
  });
  applyLang();

  // ---- visible diagnosis: why the sign-in card is showing ----
  let diag = "v" + VERSION;
  let keys = -1;
  try{
    localStorage.setItem("earn_probe", "1");
    localStorage.removeItem("earn_probe");
    keys = Object.keys(localStorage).length;
    diag += " · storage ok · keys: " + keys
          + " · saved: " + (localStorage.getItem(AUTHKEY) ? "yes" : "no")
          + " [" + Object.keys(localStorage).join(",").slice(0, 90) + "]";
  }catch(e){ diag += " · STORAGE BLOCKED"; }
  let session = null;
  try{
    const r = await sb.auth.getSession();
    session = r.data && r.data.session;
    if(r.error) diag += " · getSession error: " + r.error.message;
  }catch(e){ diag += " · getSession threw: " + (e && e.message); }

  if(!session){                       // the library kept nothing — use our own copy
    let raw = null;
    try{ raw = localStorage.getItem(AUTHKEY); }catch(e){}
    if(raw){
      try{
        const k = JSON.parse(raw);
        const r = await sb.auth.setSession({ access_token:k.a, refresh_token:k.r });
        session = r.data && r.data.session;
        if(r.error) diag += " · restore failed: " + r.error.message;
        else        diag += " · restored";
        keepSession(session);
      }catch(e){ diag += " · restore threw: " + (e && e.message); }
    } else {
      diag += " · nothing saved";
    }
  } else {
    diag += " · session found";
    keepSession(session);
  }
  if(session) await start();
  // show the diagnosis only when something actually went wrong
  $("lgDiag").textContent = /failed|threw|error|BLOCKED/.test(diag) ? diag : "";

  $("login").classList.remove("checking");
  // a refreshed token, or a sign-in in another tab, lands here too
  if(typeof sb.auth.onAuthStateChange === "function") sb.auth.onAuthStateChange((evt, s2)=>{
    if(s2) keepSession(s2);
    if(evt === "SIGNED_OUT") keepSession(null);
    if(s2 && $("app").hidden) start();
  });
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
