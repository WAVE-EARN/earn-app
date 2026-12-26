/* =====================================================================
   EARN Deliverable Tracker — WAVE Foundation
   Packages S-14 (Sylhet) and S-9.3 (Chattogram) — WAVE's own share only.

   Reference figures come from the approved Inception Reports
   (DAM-WAVE JV, September 2026) and the indicator weights from the
   Terms of Reference, Section 8 Deliverables and Section 10.

   Developed by Toufique Hossain · EARN Central Team · WAVE Foundation
   ===================================================================== */
const VERSION = "3.0";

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
  {k:"app",       bn:"NEED HELP বার্তা", en:"NEED HELP message"},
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
  demoOn:"ডেমো তথ্য", waitOk:"আপনার অ্যাকাউন্ট তৈরি হয়েছে। ব্যবস্থাপনা অনুমোদন দিলে ঢুকতে পারবেন।",
  noNet:"ইন্টারনেট সংযোগ নেই। সংযোগ এলে পাতাটি আবার খুলুন।",
  codeRule:"VLTC কোড S বা C দিয়ে শুরু হবে, যেমন S12 বা C45।",
  vlNext:"সংরক্ষিত হয়েছে। এখন পরের VLTC-র কোড লিখুন।",
  coNeed:"VLTC কোড, Trade ও ব্যাচের নাম লাগবে। কোডটি নতুন হলে উপজেলাও লিখুন।",
  coOrder:"কাজে ঢোকা প্রশিক্ষিতের চেয়ে, বা আয় করা কাজে ঢোকার চেয়ে বেশি হতে পারে না।",
  coUpd:"এই ব্যাচ আগে থেকেই ছিল, তথ্য হালনাগাদ হয়েছে",
  impBadCode:(sh,r,c)=>`${sh} সারি ${r}: কোড "${c}" চেনা যায়নি। S1 বা C1-এর মতো লিখুন। সারিটি নেওয়া হয়নি।`,
  impBadDate:(sh,r)=>`${sh} সারি ${r}: তারিখ পড়া যায়নি। ৩১/০৩/২০২৭-এর মতো লিখুন।`,
  impNoPlace:(sh,r,c)=>`${sh} সারি ${r}: ${c} কোন উপজেলায় জানা নেই। উপজেলা লিখুন। সারিটি নেওয়া হয়নি।`,
  impTwice:(sh,r)=>`${sh} সারি ${r}: একই কোড বা ব্যাচ ফাইলে আগেও আছে। শেষেরটি রাখা হয়েছে।`,
  vidH:"দক্ষতাই সম্পদ", vidS:"EARN প্রকল্পের গল্প দেখুন", vidClose:"বন্ধ করুন",
  nav:{ms:"মাইলফলক", emp:"কর্মসংস্থান", vl:"VLTC", sg:"SHE নীতি", rep:"রিপোর্ট"},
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
  tplNote:"VLTC ও ব্যাচ শিট পূরণ করুন; নমুনা শিটটি শুধু দেখার জন্য। যে ঘর জানা নেই, খালি রাখুন, আগের তথ্য থেকে যাবে। ধাপ হয়ে গেলে লিখুন সম্পন্ন, না হলে না। একই ফাইল আবার দিলেও সংখ্যা দ্বিগুণ হবে না।",
  impH:"পূরণ করা ফাইল আপলোড", impS:"ডেটাবেসে লেখার আগে কী কী সমস্যা আছে দেখিয়ে দেবে।",
  dropTxt:"ফাইল এখানে টেনে ছাড়ুন, বা ক্লিক করে বেছে নিন (.xlsx)",
  impBtn:"আমদানি করুন", impIssues:"সমস্যা",
  impReading:"পড়া হচ্ছে…",
  impReady:(a,u)=>`নতুন ${a}টি সারি যোগ হবে, আগের ${u}টি হালনাগাদ হবে।`,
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
  vlistH:"রেকর্ডকৃত VLTC", vlistS:"যে ধাপ বাকি আছে তা পাশে দেখানো হলো। সবচেয়ে পিছিয়ে থাকা আগে। সম্পাদনা চাপলে উপরের ঘরে উঠে আসবে।",
  colH:"রেকর্ডকৃত ব্যাচ", colS:"সম্পাদনা চাপলে ব্যাচটি উপরের ঘরে উঠে আসবে, বদলে আবার সংরক্ষণ করুন।",
  edit:"সম্পাদনা", del:"মুছুন", fresh:"নতুন করে শুরু",
  onEdit:c=>`“${c}” সম্পাদনা করছেন। বদলে সংরক্ষণ চাপুন।`,
  cleared:"ঘর ফাঁকা করা হলো।",
  delAsk:c=>`“${c}” মুছে ফেলা হবে। এটি আর ফেরানো যাবে না। নিশ্চিত?`,
  deleted:"মুছে ফেলা হয়েছে।", delFail:"মোছা যায়নি। শুধু ব্যবস্থাপনা মুছতে পারেন।",
  sgEditH:c=>`কেস ${c} সম্পাদনা করছেন`, sgUpd:"কেসটি হালনাগাদ হয়েছে।",
  vlAllReady:"সব রেকর্ডকৃত VLTC পাঁচ ধাপই পেরিয়েছে।",
  /* safeguarding */
  sgWarn:"<b>এই রেজিস্টারে কোনো নাম, পরিচয় বা যোগাযোগের তথ্য রাখা হয় না।</b> ভুক্তভোগীর বিস্তারিত সুরক্ষা ফোকাল পয়েন্টের নিজস্ব সুরক্ষিত ফাইলে থাকে, এই সিস্টেমে নয়। এটি ভুক্তভোগী-কেন্দ্রিক চর্চা।",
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
  coTh:"ব্যাচ",
  save:"সংরক্ষণ", saved:"সংরক্ষিত", savefail:"সংরক্ষণ ব্যর্থ", needed:"প্রয়োজনীয় ঘর পূরণ করুন",
  days:n=>n<0?`${Math.abs(n)} দিন পার`:n===0?"আজ":`${n} দিন বাকি`,
  within:"২৪ ঘণ্টার মধ্যে", outside:"২৪ ঘণ্টার পরে", pending:"সাড়া বাকি", hr:" ঘণ্টা",
  foot:"<b>v{V}</b> · সূচক ও ওজন: EARN ToR · লক্ষ্যমাত্রা: অনুমোদিত Inception Report (DAM-WAVE JV, সেপ্টেম্বর ২০২৬) · শুধু WAVE-এর নিজস্ব অংশ · DYD MIS-এর বিকল্প নয়, পরিপূরক<br>Developed by Toufique Hossain · EARN Central Team · WAVE Foundation"
 },
 en:{
  title:"EARN Deliverable Tracker", sub:"WAVE Foundation · EARN Project",
  lang:"বাংলা", signin:"Sign in", email:"Email", pass:"Password",
  signingin:"Signing in…", badlogin:"Email or password is not recognised",
  demoOn:"Demo data", waitOk:"Your account exists. You can enter once management approves it.",
  noNet:"No internet connection. Open the page again when you are connected.",
  codeRule:"A VLTC code starts with S or C, such as S12 or C45.",
  vlNext:"Saved. Now write the next VLTC code.",
  coNeed:"VLTC code, trade and batch name are needed. For a new code, add the upazila too.",
  coOrder:"Placed cannot exceed trained, and earning cannot exceed placed.",
  coUpd:"This batch was already recorded; its figures were updated",
  impBadCode:(sh,r,c)=>`${sh} row ${r}: code "${c}" not recognised. Write it like S1 or C1. Row skipped.`,
  impBadDate:(sh,r)=>`${sh} row ${r}: date not readable. Write it like 31/03/2027.`,
  impNoPlace:(sh,r,c)=>`${sh} row ${r}: no upazila known for ${c}. Add the upazila. Row skipped.`,
  impTwice:(sh,r)=>`${sh} row ${r}: the same code or batch appears earlier in the file. The last one is kept.`,
  vidH:"Skill is wealth", vidS:"Watch the EARN story", vidClose:"Close",
  nav:{ms:"Milestones", emp:"Employability", vl:"VLTC", sg:"SHE policy", rep:"Report"},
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
  tplNote:"Fill the VLTC and batch sheets; the sample sheet is only an example. Leave a cell blank if it is not known; what is already recorded stays. For a gate write Done or No. Uploading the same file again does not double the numbers.",
  impH:"Upload the filled file", impS:"Everything wrong with it is shown before anything is written.",
  dropTxt:"Drop the file here, or click to choose one (.xlsx)",
  impBtn:"Import", impIssues:"Issues",
  impReading:"Reading…",
  impReady:(a,u)=>`${a} new rows will be added, ${u} existing rows updated.`,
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
  vlistH:"VLTCs recorded", vlistS:"The gate still missing is shown beside each. Furthest behind first. Edit brings one into the form above.",
  colH:"Batches recorded", colS:"Edit brings a batch into the form above; change it and save again.",
  edit:"Edit", del:"Delete", fresh:"Start fresh",
  onEdit:c=>`Editing “${c}”. Change it and press Save.`,
  cleared:"The form is empty again.",
  delAsk:c=>`“${c}” will be deleted. This cannot be undone. Are you sure?`,
  deleted:"Deleted.", delFail:"Could not delete. Only management can delete.",
  sgEditH:c=>`Editing case ${c}`, sgUpd:"The case has been updated.",
  vlAllReady:"Every VLTC recorded has passed all five gates.",
  sgWarn:"<b>No name, identity or contact detail is stored in this register.</b> Details about anyone involved stay in the safeguarding focal point's own secure file, off this system. That is survivor-centred practice.",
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
  coTh:"Batch",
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
let sb = null, me = null, isMgmt = false, isHelp = false;
let progress = [], vltcs = [], cohorts = [], cases = [];
let gateDraft = {}, vlFor = "";
let demo = false;

const T   = () => S[lang];
const $   = id => document.getElementById(id);
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nm  = o => lang==="bn" ? o.bn : o.en;
const sh  = o => lang==="bn" ? (o.sbn||o.bn) : (o.sen||o.en);
const P   = () => PKGS.find(p=>p.id===pkg);
const N   = n => Math.round(Number(n)||0).toLocaleString("en-US");
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset()*6e4).toISOString().slice(0,10); };
const nfc = x => String(x == null ? "" : x).normalize("NFC");
const enDigits = x => nfc(x).replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));

/* VLTC codes: S1, S2 … in Sylhet, C1, C2 … in Chattogram. "s-02" is S2. */
function vcode(x){
  const v = enDigits(x).trim().toUpperCase().replace(/[\s-]/g, "");
  return v.replace(/^([SC])0+(\d)/, "$1$2");
}
const pkgOf = code => /^S\d+$/.test(code) ? "s14" : /^C\d+$/.test(code) ? "s93" : null;

/* One batch, one row. The database builds the same key (norm_batch in update-v3.sql). */
function batchKey(c){
  const k = x => enDigits(x).toLowerCase().trim().replace(/\s+/g, " ");
  const b = k(c.batch).replace(/ব্যাচ|batch|no\.?|[\s#._-]/g, "").replace(/^0+(\d)/, "$1");
  const v = vcode(c.vltc_code).toLowerCase(), t = k(c.trade);
  return v && t && b ? [c.package, v, t, b].join("|") : null;
}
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
  const UP = { s14:["চুনারুঘাট","কুলাউড়া","কমলগঞ্জ","শ্রীমঙ্গল","মাধবপুর","নবীগঞ্জ","রাজনগর","মৌলভীবাজার সদর","গোলাপগঞ্জ","গোয়াইনঘাট"],
               s93:["বেগমগঞ্জ","নোয়াখালী সদর","সেনবাগ","হাতিয়া","সুবর্ণচর","সোনাইমুড়ী","চান্দিনা","বুড়িচং"] };
  const TRADE = [["Electrical house wiring",true],["Tailoring",false],["Mobile servicing",true],
                 ["Beautification",false],["Motorcycle servicing",true],["Food processing",false]];

  vltcs = []; cohorts = []; progress = []; cases = [];

  PKGS.forEach(p => {
    const n = Math.round(p.vltc * 0.38);          // about a third recorded so far
    for(let i = 1; i <= n; i++){
      const g = R();
      vltcs.push({
        code: (p.id === "s14" ? "S" : "C") + i,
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
        vltc_code:(p.id === "s14" ? "S" : "C") + (j+1),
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
      package: i % 2 ? "s93" : "s14", upazila: i % 2 ? "সেনবাগ" : "কুলাউড়া",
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

  // every batch recorded, newest first, each one editable
  const own = !demo && !publicView;
  $("t_colH").textContent = t.colH + (rows.length ? ` · ${rows.length}` : "");
  $("t_colS").textContent = t.colS;
  const byDate = rows.slice().sort((a,b)=> String(b.updated_at||"").localeCompare(String(a.updated_at||"")));
  $("coList").innerHTML = rows.length ? `<div class="tbl"><table class="lst"><thead><tr>
    <th>${esc(t.th.code)}</th><th>${esc(t.th.trade)}</th><th>${esc(t.coTh)}</th>
    <th class="r">${esc(t.fun.trained)}</th><th class="r hc">${esc(t.fun.placed)}</th><th class="r hc">${esc(t.fun.earning)}</th>${own ? "<th></th>" : ""}</tr></thead><tbody>` +
    byDate.map(c=>`<tr><td><b>${esc(c.vltc_code||"—")}</b></td><td>${esc(c.trade||"—")}</td><td>${esc(c.batch||"—")}</td>
      <td class="r">${N((+c.trained_f||0)+(+c.trained_m||0))}</td>
      <td class="r hc">${N((+c.placed_f||0)+(+c.placed_m||0))}</td>
      <td class="r hc">${N((+c.earning12_f||0)+(+c.earning12_m||0))}</td>${own ? `<td class="rowact"><button type="button" class="btn bsm" data-co="${esc(String(c.id))}">${esc(t.edit)}</button>${
        isMgmt ? `<button type="button" class="btn bsm bdel" data-codel="${esc(String(c.id))}">${esc(t.del)}</button>` : ""}</td>` : ""}</tr>`).join("") +
    `</tbody></table></div>`
    : `<div class="empty">${esc(t.emNone)}</div>`;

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

  // every centre recorded, the furthest behind first, each one editable
  const list = rows.slice()
    .sort((a,b)=> passed(a)-passed(b) || String(a.code).localeCompare(String(b.code)));
  const own = !demo && !publicView;
  $("t_vlistH").textContent = t.vlistH + (list.length ? ` · ${list.length}` : "");
  $("vlList").innerHTML = list.length ? `<div class="tbl"><table class="lst"><thead><tr>
    <th>${esc(t.th.code)}</th><th>${esc(t.th.up)}</th><th class="hc">${esc(t.th.un)}</th>
    <th class="r">${esc(t.th.gates)}</th><th class="hc">${esc(t.th.missing)}</th>${own ? "<th></th>" : ""}</tr></thead><tbody>` +
    list.map(v=>{
      const miss = GATES.filter(g=>!v[g.k]).map(g=>nm(g)).join(", ");
      return `<tr><td><b>${esc(v.code)}</b></td><td>${esc(v.upazila||"")}</td>
      <td class="hc">${esc(v.union_name||"")}</td><td class="r">${passed(v)}/5</td>
      <td class="hc">${esc(miss || "—")}</td>${own ? `<td class="rowact"><button type="button" class="btn bsm" data-vlt="${esc(v.code)}">${esc(t.edit)}</button>${
        isMgmt ? `<button type="button" class="btn bsm bdel" data-vldel="${esc(v.code)}">${esc(t.del)}</button>` : ""}</td>` : ""}</tr>`;}).join("") +
    `</tbody></table></div>`
    : `<div class="empty">${esc(t.vlNone)}</div>`;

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
  renderInbox(); renderSgTools();
  $("sgReg").hidden = $("sgListP").hidden = !canSg();
  $("sgPanel").hidden = !canSg() || demo || publicView;
  if(!canSg()) return;
  $("sgWarn").innerHTML = t.sgWarn;
  const rows = cases.filter(c=>c.package===pkg), own = !demo && !publicView;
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

  $("sgList").innerHTML = rows.length ? `<div class="tbl"><table class="lst"><thead><tr>
    <th>${esc(t.th.ref)}</th><th>${esc(t.th.cat)}</th><th>${esc(t.th.sev)}</th>
    <th class="hc">${esc(t.th.ack)}</th><th>${esc(t.th.stat)}</th>${own ? "<th></th>" : ""}</tr></thead><tbody>` +
    rows.map(c=>{
      const h = ackHours(c);
      const chip = h===null ? `<span class="chip c-c">${esc(t.pending)}</span>`
                 : h<=24   ? `<span class="chip c-g">${h.toFixed(0)}${esc(t.hr)}</span>`
                           : `<span class="chip c-c">${h.toFixed(0)}${esc(t.hr)}</span>`;
      const cat = SG_CAT.find(x=>x.k===c.category), sev = SG_SEV.find(x=>x.k===c.severity),
            st  = SG_ST.find(x=>x.k===c.status);
      return `<tr><td>${esc(c.ref||c.id)}</td><td>${esc(cat?nm(cat):c.category)}</td>
        <td>${esc(sev?nm(sev):c.severity)}</td><td class="hc">${chip}</td><td>${esc(st?nm(st):c.status)}</td>${
        own ? `<td class="rowact"><button type="button" class="btn bsm" data-sg="${esc(String(c.id))}">${esc(t.edit)}</button></td>` : ""}</tr>`;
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
  const t = T(), m = $("coMsg"), code = vcode($("co_code").value);
  const home = vltcs.find(v => v.code === code);
  const row = {
    package: pkgOf(code) || pkg, upazila:$("co_up").value.trim() || (home ? home.upazila : ""), vltc_code:code,
    trade:$("co_trade").value.trim(), non_stereo:$("co_ns").checked,
    batch:$("co_batch").value.trim(), end_date:$("co_end").value || null,
    trained_f:+$("co_tf").value||0, trained_m:+$("co_tm").value||0,
    placed_f:+$("co_pf").value||0,  placed_m:+$("co_pm").value||0,
    earning12_f:+$("co_ef").value||0, earning12_m:+$("co_em").value||0,
    updated_by:$("co_by").value.trim(), updated_at:new Date().toISOString()
  };
  if(!row.upazila || !batchKey(row)){ say(m,false,t.coNeed); return; }
  if(row.placed_f > row.trained_f || row.placed_m > row.trained_m ||
     row.earning12_f > row.placed_f || row.earning12_m > row.placed_m){ say(m,false,t.coOrder); return; }
  const was = cohorts.some(c => batchKey(c) === batchKey(row));
  try{
    await upsert("cohort", row, "batch_key");
    ["co_code","co_trade","co_batch","co_tf","co_tm","co_pf","co_pm","co_ef","co_em"].forEach(i=>$(i).value="");
    $("co_ns").checked = false;
    await load(); say(m,true, was ? t.coUpd : t.saved);
  }catch(e){ say(m,false,t.savefail); }
});

$("vlSave").addEventListener("click", async ()=>{
  const t = T(), m = $("vlMsg");
  const code = vcode($("vl_code").value);
  if(!code || !$("vl_up").value.trim()){ say(m,false,t.needed); return; }
  if(!pkgOf(code)){ say(m,false,t.codeRule); return; }
  try{
    const row = {code, package:pkgOf(code), upazila:$("vl_up").value.trim(),
      union_name:$("vl_un").value.trim(), updated_by:$("vl_by").value.trim(),
      updated_at:new Date().toISOString()};
    GATES.forEach(g=> row[g.k] = !!gateDraft[g.k]);
    await upsert("vltc", row, "code");
    // ready for the next centre: the form empties, only the name of whoever is entering stays
    ["vl_code","vl_up","vl_un"].forEach(i => $(i).value = "");
    gateDraft = {}; vlFor = "";
    await load(); say(m, true, t.vlNext); $("vl_code").focus();
  }catch(e){ say(m,false,t.savefail); }
});
/* Editing: a row from a list comes back into the form above, so a record is
   corrected rather than entered twice. Only management may delete, and only
   after saying yes. */
function editVltc(code){
  const v = vltcs.find(x => x.code === code); if(!v) return;
  $("vl_code").value = v.code; $("vl_up").value = v.upazila || ""; $("vl_un").value = v.union_name || "";
  if(v.updated_by) $("vl_by").value = v.updated_by;
  gateDraft = {}; GATES.forEach(g => gateDraft[g.k] = !!v[g.k]); vlFor = v.code;
  renderVl(); say($("vlMsg"), true, T().onEdit(v.code));
  $("vlPanel").scrollIntoView({ behavior:"smooth", block:"start" });
}
function editCohort(id){
  const c = cohorts.find(x => String(x.id) === String(id)); if(!c) return;
  $("co_up").value = c.upazila || ""; $("co_code").value = c.vltc_code || "";
  $("co_trade").value = c.trade || ""; $("co_batch").value = c.batch || "";
  $("co_ns").checked = !!c.non_stereo;
  $("co_end").value = c.end_date ? String(c.end_date).slice(0, 10) : "";
  [["co_tf","trained_f"],["co_tm","trained_m"],["co_pf","placed_f"],
   ["co_pm","placed_m"],["co_ef","earning12_f"],["co_em","earning12_m"]]
    .forEach(([i, k]) => $(i).value = Number(c[k]) || 0);
  if(c.updated_by) $("co_by").value = c.updated_by;
  say($("coMsg"), true, T().onEdit([c.vltc_code, c.trade, c.batch].filter(Boolean).join(" · ")));
  $("coPanel").scrollIntoView({ behavior:"smooth", block:"start" });
}
async function removeRow(table, col, val, label, m){
  const t = T();
  if(!confirm(t.delAsk(label))) return;
  // ask for the removed row back: the rules can refuse quietly, and
  // "deleted" must never be shown for something that is still there
  const { data, error } = await sb.from(table).delete().eq(col, val).select();
  if(error || !data || !data.length){ say(m, false, t.delFail); return; }
  await load(); say(m, true, t.deleted);
}
$("vlList").addEventListener("click", e => {
  const ed = e.target.closest("[data-vlt]"), rm = e.target.closest("[data-vldel]");
  if(ed) editVltc(ed.dataset.vlt);
  else if(rm) removeRow("vltc", "code", rm.dataset.vldel, rm.dataset.vldel, $("vlMsg"));
});
$("coList").addEventListener("click", e => {
  const ed = e.target.closest("[data-co]"), rm = e.target.closest("[data-codel]");
  if(ed) editCohort(ed.dataset.co);
  else if(rm){
    const c = cohorts.find(x => String(x.id) === String(rm.dataset.codel));
    removeRow("cohort", "id", rm.dataset.codel,
      c ? [c.vltc_code, c.trade, c.batch].filter(Boolean).join(" · ") : "—", $("coMsg"));
  }
});
$("vlFresh").addEventListener("click", ()=>{
  ["vl_code","vl_up","vl_un"].forEach(i => $(i).value = "");
  gateDraft = {}; vlFor = ""; renderVl(); say($("vlMsg"), true, T().cleared); $("vl_code").focus();
});
$("coFresh").addEventListener("click", ()=>{
  ["co_code","co_trade","co_batch","co_end","co_tf","co_tm","co_pf","co_pm","co_ef","co_em"].forEach(i => $(i).value = "");
  $("co_ns").checked = false; say($("coMsg"), true, T().cleared); $("co_code").focus();
});

$("vl_code").addEventListener("change", ()=>{
  const code = vcode($("vl_code").value);
  const v = vltcs.find(x=>x.code===code);
  if(v){
    $("vl_up").value = v.upazila || ""; $("vl_un").value = v.union_name || "";
    $("vl_by").value = v.updated_by || "";
    gateDraft = {}; GATES.forEach(g => gateDraft[g.k] = !!v[g.k]); vlFor = code; renderVl();
  } else if(vlFor && vlFor !== code){
    // another centre's details were on screen; they must not be saved under this code
    $("vl_up").value = ""; $("vl_un").value = ""; gateDraft = {}; vlFor = ""; renderVl();
  }
});

let sgFor = null;                                   // the case being corrected, if any
const localTime = iso => { const d = new Date(iso); return isNaN(d) ? "" :
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
function editCase(id){
  const c = cases.find(x => String(x.id) === String(id)); if(!c) return;
  sgFor = c.id;
  $("sg_cat").value = c.category || ""; $("sg_sev").value = c.severity || "";
  $("sg_ch").value = c.channel || ""; $("sg_st").value = c.status || "";
  $("sg_up").value = c.upazila || ""; $("sg_foc").value = c.focal || ""; $("sg_note").value = c.note || "";
  $("sg_rep").value = c.reported_at ? localTime(c.reported_at) : "";
  $("sg_ack").value = c.acknowledged_at ? localTime(c.acknowledged_at) : "";
  $("sgFor").textContent = T().sgEditH(c.ref || c.id); $("sgFor").hidden = false;
  say($("sgMsg"), true, T().onEdit(c.ref || c.id));
  $("sgPanel").scrollIntoView({ behavior:"smooth", block:"start" });
}
function sgClear(){
  sgFor = null; $("sgFor").hidden = true;
  ["sg_up","sg_rep","sg_ack","sg_foc","sg_note"].forEach(i => $(i).value = "");
}
$("sgList").addEventListener("click", e => {
  const ed = e.target.closest("[data-sg]"); if(ed) editCase(ed.dataset.sg);
});
$("sgFresh").addEventListener("click", ()=>{ sgClear(); say($("sgMsg"), true, T().cleared); });
$("sgSave").addEventListener("click", async ()=>{
  const t = T(), m = $("sgMsg");
  if(!$("sg_rep").value){ say(m,false,t.needed); return; }
  try{
    const row = {
      package:pkg,
      upazila:$("sg_up").value.trim(), category:$("sg_cat").value,
      severity:$("sg_sev").value, channel:$("sg_ch").value,
      reported_at:new Date($("sg_rep").value).toISOString(),
      acknowledged_at:$("sg_ack").value ? new Date($("sg_ack").value).toISOString() : null,
      status:$("sg_st").value, focal:$("sg_foc").value.trim(), note:$("sg_note").value.trim()
    };
    if(sgFor){                                        // a correction keeps the case number
      const {data, error} = await sb.from("safeguard").update(row).eq("id", sgFor).select();
      if(error) throw error;
      if(!data || !data.length) throw new Error("not changed");
      sgClear(); await load(); say(m,true,t.sgUpd); return;
    }
    const yr = new Date($("sg_rep").value).getFullYear();
    const seq = String(1 + Math.max(0, ...cases.map(c => {
      const x = /^WAVE-SG-(\d+)-(\d+)$/.exec(c.ref || ""); return x && +x[1] === yr ? +x[2] : 0; }))).padStart(3,"0");
    const {error} = await sb.from("safeguard").insert(Object.assign({ ref:`WAVE-SG-${yr}-${seq}` }, row));
    if(error) throw error;
    sgClear();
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
  if(canSg()){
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
    {k:"code",       h:["কোড","Code"], req:true, code:true},
    {k:"upazila",    h:["উপজেলা","Upazila"], req:true},
    {k:"union_name", h:["ইউনিয়ন","Union"]},
    {k:"site",       h:["সাইট নির্বাচন","Site"], bool:true},
    {k:"rent",       h:["ভাড়া চূড়ান্ত","Rent"], bool:true},
    {k:"trainer",    h:["Trainer নিয়োগ","Trainer"], bool:true},
    {k:"trade",      h:["Trade অনুমোদন","Trade"], bool:true},
    {k:"equipment",  h:["যন্ত্রপাতি","Equipment"], bool:true}
  ]},
  cohort: { name:"ব্যাচ", cols:[
    {k:"upazila",     h:["উপজেলা","Upazila"]},
    {k:"vltc_code",   h:["VLTC কোড","VLTC code"], req:true, code:true},
    {k:"trade",       h:["Trade","ট্রেড"], req:true},
    {k:"non_stereo",  h:["নন-স্টেরিওটাইপ","Non-stereotype"], bool:true},
    {k:"batch",       h:["ব্যাচ","Batch"], req:true},
    {k:"end_date",    h:["প্রশিক্ষণ শেষের তারিখ","End date"], date:true},
    {k:"trained_f",   h:["প্রশিক্ষিত নারী","Trained women"], num:true},
    {k:"trained_m",   h:["প্রশিক্ষিত পুরুষ","Trained men"], num:true},
    {k:"placed_f",    h:["কাজে ঢোকা নারী","Placed women"], num:true},
    {k:"placed_m",    h:["কাজে ঢোকা পুরুষ","Placed men"], num:true},
    {k:"earning12_f", h:["১ বছর পরেও আয় নারী","Earning women"], num:true},
    {k:"earning12_m", h:["১ বছর পরেও আয় পুরুষ","Earning men"], num:true}
  ]}
};
const YES = ["হ্যাঁ","হ্যা","হয়েছে","yes","y","true","1","✓","সম্পন্ন","done","ok"].map(nfc);
const toBool = v => v === true || YES.indexOf(enDigits(v).trim().toLowerCase()) >= 0;
function toNum(v){ const n = Number(enDigits(v).replace(/[^0-9.\-]/g, "")); return isFinite(n) ? Math.round(n) : 0; }
/* Excel dates arrive as real dates; typed ones as 31/03/2027 or 2027-03-31. */
function toDate(v){
  if(v instanceof Date && !isNaN(v)){
    const d = new Date(v.getTime() + 432e5);            // half a day, so a time-zone edge cannot move it back
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
  }
  const x = enDigits(v).trim();
  let m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(x), y, mo, d;
  if(m) [, y, mo, d] = m;
  else if((m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(x))) [, d, mo, y] = m;
  else return null;
  return +mo >= 1 && +mo <= 12 && +d >= 1 && +d <= 31 ? `${y}-${mo.padStart(2,"0")}-${d.padStart(2,"0")}` : null;
}

async function makeTemplate(){
  const X = await xlsxReady(), wb = X.utils.book_new(), S1 = pkg === "s14";
  const sample = {
    vltc:   [S1 ? "S1" : "C1", S1 ? "চুনারুঘাট" : "চান্দিনা", "গাজীপুর", "সম্পন্ন", "সম্পন্ন", "", "না", ""],
    cohort: [S1 ? "চুনারুঘাট" : "চান্দিনা", S1 ? "S1" : "C1", "Electrical", "হ্যাঁ", "ব্যাচ ১", "31/03/2027", 18, 7, 0, 0, 0, 0]
  };
  const add = (name, aoa) => {
    const ws = X.utils.aoa_to_sheet(aoa);
    const widest = aoa.reduce((a, r) => Math.max(a, r.length), 0);
    ws["!cols"] = Array.from({length:widest}, (_, i) => ({ wch: Math.max(12, ...aoa.map(r => String(r[i] == null ? "" : r[i]).length < 40 ? String(r[i] == null ? "" : r[i]).length + 3 : 12)) }));
    X.utils.book_append_sheet(wb, ws, name);
  };
  Object.keys(SHEETS).forEach(key => add(SHEETS[key].name, [SHEETS[key].cols.map(c => c.h[0])]));
  // the worked example sits on its own sheet, which the import never reads
  add("নমুনা", [["এই শিটটি শুধু দেখার জন্য — এখানে কিছু লিখবেন না"], [],
    ["শিট: VLTC"], SHEETS.vltc.cols.map(c => c.h[0]), sample.vltc, [],
    ["শিট: ব্যাচ"], SHEETS.cohort.cols.map(c => c.h[0]), sample.cohort]);
  X.writeFile(wb, "EARN-" + pkg.toUpperCase() + "-template.xlsx");
}

/* Read the workbook, match the headers, and say plainly what is wrong
   before anything is written. An empty cell means "not known": it keeps
   whatever is already recorded, and never wipes it. */
function readWorkbook(wb, X){
  const out = { vltc:[], cohort:[], issues:[], updates:0 }, t = T();
  Object.keys(SHEETS).forEach(key => {
    const sh = SHEETS[key];
    const ws = wb.Sheets[sh.name] || wb.Sheets[Object.keys(wb.Sheets).find(n => nfc(n).trim() === nfc(sh.name))];
    if(!ws){ out.issues.push(t.impNoSheet(sh.name)); return; }
    const aoa = X.utils.sheet_to_json(ws, { header:1, blankrows:true, raw:true, defval:"" });
    if(!aoa.length) return;
    const head = (aoa[0] || []).map(x => nfc(x).trim().toLowerCase());
    const idx = {};
    sh.cols.forEach(c => {
      const i = head.findIndex(h => c.h.some(n => nfc(n).toLowerCase() === h));
      if(i >= 0) idx[c.k] = i;
      else out.issues.push(t.impNoCol(sh.name, c.h[0]));
    });
    const seen = {};
    for(let r = 1; r < aoa.length; r++){
      const cell = c => { const v = idx[c.k] == null ? "" : aoa[r][idx[c.k]]; return v == null ? "" : typeof v === "string" ? nfc(v).trim() : v; };
      if(sh.cols.every(c => cell(c) === "")) continue;
      const miss = sh.cols.filter(c => c.req && cell(c) === "");
      if(miss.length){ out.issues.push(t.impRowMiss(sh.name, r + 1, miss.map(c => c.h[0]).join(", "))); continue; }

      const code = vcode(cell(sh.cols.find(c => c.code)));
      if(!pkgOf(code)){ out.issues.push(t.impBadCode(sh.name, r + 1, code)); continue; }
      const rec = { package: pkgOf(code) };
      rec[key === "vltc" ? "code" : "vltc_code"] = code;
      sh.cols.forEach(c => { if(!c.code && !c.bool && !c.num && !c.date) rec[c.k] = String(cell(c)); });

      const id  = key === "vltc" ? code : batchKey(rec);
      if(!id){ out.issues.push(t.impRowMiss(sh.name, r + 1, sh.cols.find(c => c.k === "batch").h[0])); continue; }
      const old = seen[id] || (key === "vltc" ? vltcs.find(v => v.code === id) : cohorts.find(c => batchKey(c) === id)) || {};
      sh.cols.forEach(c => {
        const v = cell(c);
        if(c.bool)      rec[c.k] = v === "" ? !!old[c.k] : toBool(v);
        else if(c.num)  rec[c.k] = v === "" ? Number(old[c.k]) || 0 : Math.max(0, toNum(v));
        else if(c.date){
          rec[c.k] = v === "" ? old[c.k] || null : toDate(v);
          if(v !== "" && !rec[c.k]){ out.issues.push(t.impBadDate(sh.name, r + 1)); rec[c.k] = old[c.k] || null; }
        }
        else if(!c.code && v === "" && old[c.k]) rec[c.k] = old[c.k];
      });
      if(key === "cohort"){
        const home = out.vltc.find(v => v.code === code) || vltcs.find(v => v.code === code);
        if(!rec.upazila && home) rec.upazila = home.upazila;      // the code already says where it is
        if(!rec.upazila){ out.issues.push(t.impNoPlace(sh.name, r + 1, code)); continue; }
        if(rec.placed_f > rec.trained_f || rec.placed_m > rec.trained_m)
          out.issues.push(t.impMorePlaced(sh.name, r + 1));
        if(rec.earning12_f > rec.placed_f || rec.earning12_m > rec.placed_m)
          out.issues.push(t.impMoreEarn(sh.name, r + 1));
      }
      rec.updated_by = (me && me.email) || "";
      rec.updated_at = new Date().toISOString();
      if(seen[id]){                                                // same VLTC or batch twice in one file
        out.issues.push(t.impTwice(sh.name, r + 1));
        out[key][out[key].indexOf(seen[id])] = rec;
      } else {
        out[key].push(rec);
        if(old[key === "vltc" ? "code" : "vltc_code"]) out.updates++;
      }
      seen[id] = rec;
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
    const wb = X.read(buf, { type:"array", cellDates:true });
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
    say(m, n > 0, n > 0 ? t.impReady(n - pending.updates, pending.updates) : t.impEmpty);
  }catch(e){
    pending = null; $("impBtn").disabled = true; $("impPrev").innerHTML = "";
    say(m, false, String(e && e.message) === "cdn" ? t.impNoNet : t.impBadFile);
  }
  $("impFile").value = "";                 // so the same corrected file can be chosen again
}

async function runImport(){
  const t = T(), m = $("impMsg");
  if(!pending) return;
  if(demo){ say(m, false, t.impDemo); return; }
  $("impBtn").disabled = true;
  try{
    for(let i = 0; i < pending.vltc.length; i += 200)
      await upsert("vltc", pending.vltc.slice(i, i + 200), "code");
    for(let i = 0; i < pending.cohort.length; i += 200)
      await upsert("cohort", pending.cohort.slice(i, i + 200), "batch_key");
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
  if(canSg()){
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
    <div class="rlogos">${logoHTML("wave")}${logoHTML("earn")}${logoHTML("dyd")}</div>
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

/* Upazila centres for WAVE's six districts (open dataset nuhil/bangladesh-geocode):
   package, English, Bangla, latitude, longitude. */
const UPZ = [["s93","Debidwar","দেবিদ্বার",23.58,90.998],
  ["s93","Barura","বরুড়া",23.357,91.04],
  ["s93","Brahmanpara","ব্রাহ্মণপাড়া",23.647,91.096],
  ["s93","Chandina","চান্দিনা",23.446,90.945],
  ["s93","Chauddagram","চৌদ্দগ্রাম",23.222,91.28],
  ["s93","Daudkandi","দাউদকান্দি",23.503,90.773],
  ["s93","Homna","হোমনা",23.68,90.811],
  ["s93","Laksam","লাকসাম",23.231,91.105],
  ["s93","Muradnagar","মুরাদনগর",23.678,90.943],
  ["s93","Nangalkot","নাঙ্গলকোট",23.14,91.209],
  ["s93","Adarsha Sadar","কুমিল্লা আদর্শ সদর",23.48,91.157],
  ["s93","Meghna","মেঘনা",23.626,90.69],
  ["s93","Manoharganj","মনোহরগঞ্জ",23.138,91.067],
  ["s93","Sadar Dakkhin","সদর দক্ষিণ",23.388,91.202],
  ["s93","Titas","তিতাস",23.591,90.796],
  ["s93","Burichang","বুড়িচং",23.535,91.117],
  ["s93","Lalmai","লালমাই",23.298,91.159],
  ["s93","Brahmanbaria Sadar","ব্রাহ্মণবাড়িয়া সদর",23.95,91.116],
  ["s93","Kasba","কসবা",23.761,91.131],
  ["s93","Nasirnagar","নাসিরনগর",24.182,91.187],
  ["s93","Sarail","সরাইল",24.103,91.113],
  ["s93","Ashuganj","আশুগঞ্জ",24.018,91.018],
  ["s93","Akhaura","আখাউড়া",23.841,91.19],
  ["s93","Nabinagar","নবীনগর",23.863,90.98],
  ["s93","Banchharampur","বাঞ্ছারামপুর",23.781,90.807],
  ["s93","Bijoynagar","বিজয়নগর",23.992,91.227],
  ["s93","Noakhali Sadar","নোয়াখালী সদর",22.808,91.049],
  ["s93","Companiganj","কোম্পানীগঞ্জ",22.759,91.301],
  ["s93","Begumganj","বেগমগঞ্জ",22.931,91.094],
  ["s93","Hatiya","হাতিয়া",22.348,91.091],
  ["s93","Subarnachar","সুবর্ণচর",22.619,91.156],
  ["s93","Kabirhat","কবিরহাট",22.811,91.199],
  ["s93","Senbag","সেনবাগ",22.991,91.213],
  ["s93","Chatkhil","চাটখিল",23.053,90.964],
  ["s93","Sonaimuri","সোনাইমুড়ী",23.026,91.078],
  ["s14","Balaganj","বালাগঞ্জ",24.689,91.83],
  ["s14","Beanibazar","বিয়ানীবাজার",24.849,92.16],
  ["s14","Bishwanath","বিশ্বনাথ",24.835,91.728],
  ["s14","Companiganj","কোম্পানীগঞ্জ",25.08,91.773],
  ["s14","Fenchuganj","ফেঞ্চুগঞ্জ",24.694,91.963],
  ["s14","Golapganj","গোলাপগঞ্জ",24.81,92.018],
  ["s14","Gowainghat","গোয়াইনঘাট",25.081,91.959],
  ["s14","Jaintapur","জৈন্তাপুর",25.058,92.105],
  ["s14","Kanaighat","কানাইঘাট",24.993,92.219],
  ["s14","Sylhet Sadar","সিলেট সদর",24.944,91.846],
  ["s14","Zakiganj","জকিগঞ্জ",24.925,92.368],
  ["s14","Dakkhin Surma","দক্ষিণ সুরমা",24.817,91.877],
  ["s14","Osmaninagar","ওসমানী নগর",24.703,91.732],
  ["s14","Baralekha","বড়লেখা",24.709,92.176],
  ["s14","Kamalganj","কমলগঞ্জ",24.317,91.86],
  ["s14","Kulaura","কুলাউড়া",24.49,92.015],
  ["s14","Moulvibazar Sadar","মৌলভীবাজার সদর",24.499,91.713],
  ["s14","Rajnagar","রাজনগর",24.565,91.864],
  ["s14","Sreemangal","শ্রীমঙ্গল",24.302,91.699],
  ["s14","Juri","জুড়ী",24.554,92.145],
  ["s14","Nabiganj","নবীগঞ্জ",24.571,91.548],
  ["s14","Bahubal","বাহুবল",24.361,91.545],
  ["s14","Ajmiriganj","আজমিরীগঞ্জ",24.554,91.281],
  ["s14","Baniachong","বানিয়াচং",24.499,91.367],
  ["s14","Lakhai","লাখাই",24.299,91.261],
  ["s14","Chunarughat","চুনারুঘাট",24.18,91.516],
  ["s14","Habiganj Sadar","হবিগঞ্জ সদর",24.351,91.416],
  ["s14","Madhabpur","মাধবপুর",24.12,91.337],
  ["s14","Shayestaganj","শায়েস্তাগঞ্জ",24.275,91.407]];
const UPZ_ALIAS = { baudkandi:"Daudkandi", brahmambariasadar:"Brahmanbaria Sadar",
  moulvibazar:"Moulvibazar Sadar", brahmanbaria:"Brahmanbaria Sadar", southsurma:"Dakkhin Surma",
  comillasadar:"Adarsha Sadar", cumillasadar:"Adarsha Sadar" };
/* The same upazila is spelled several ways across sheets — Sreemangal, Sreemongol,
   শ্রীমঙ্গল. Compare the consonants only, so they land on one dot. */
function upzKey(x){
  let v = nfc(x).toLowerCase().replace(/upazila|upazilla|উপজেলা/g, "").trim();
  if(/[a-z]/.test(v)){
    v = v.replace(/[^a-z]/g, "");
    if(UPZ_ALIAS[v]) v = UPZ_ALIAS[v].toLowerCase().replace(/[^a-z]/g, "");
    return v.replace(/[aeiouwyh]/g, "").replace(/(.)\1+/g, "$1");
  }
  return v.replace(/[\s\u0981-\u0983\u09bc\u09be-\u09cd]/g, "");
}
let UPZ_IDX = null;
function upzFind(name, pack){
  if(!UPZ_IDX){
    UPZ_IDX = {};
    UPZ.forEach(u => [u[1], u[2]].forEach(n => { UPZ_IDX[u[0] + "|" + upzKey(n)] = u; }));
  }
  return UPZ_IDX[pack + "|" + upzKey(name)] || null;
}
const upzName = u => lang === "bn" ? u[2] : u[1];
const REGION = { s14:[24.55,91.75], s93:[23.35,91.12] };

const upzId = n => { const u = upzFind(n, pkg); return u ? u[1] : String(n || "").trim(); };
function upzStats(code){                       // code = upazila name, or null for the package
  const same = x => !code || upzId(x.upazila) === code;
  const vr = vltcs.filter(v => v.package === pkg && same(v));
  const cr = cohorts.filter(c => c.package === pkg && same(c));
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
    const key = upzId(v.upazila);
    (groups[key] = groups[key] || []).push(v);
  });
  const names = Object.keys(groups).filter(Boolean);
  const placed = names.filter(n => upzFind(n, pkg));
  const biggest = Math.max(1, ...placed.map(n => groups[n].length));

  const pins = PKGS.map(p => {
    const [la, lo] = REGION[p.id], on = p.id === pkg;
    return `<g class="rpin ${on ? "on" : ""}" data-p="${p.id}">
      <circle cx="${mapX(lo).toFixed(1)}" cy="${mapY(la).toFixed(1)}" r="${on ? 30 : 22}"/>
      <text x="${mapX(lo).toFixed(1)}" y="${(mapY(la) + 4).toFixed(1)}">${esc(p.id === "s14" ? "S-14" : "S-9.3")}</text>
    </g>`;
  }).join("");

  const dots = placed.map(n => {
    const u = upzFind(n, pkg), c = [u[3], u[4]], g = groups[n];
    const ready = g.filter(v => passed(v) === 5).length;
    const r = 3.5 + 5.5 * Math.sqrt(g.length / biggest);
    return `<circle class="udot ${mapPick === n ? "sel" : ""}" data-u="${esc(n)}"
      cx="${mapX(c[1]).toFixed(1)}" cy="${mapY(c[0]).toFixed(1)}" r="${r.toFixed(1)}"
      fill="${tone(band(g.length ? ready / g.length * 100 : 0))}"><title>${esc(upzName(u))}</title></circle>`;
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

  $("mapWho").textContent = pick ? (upzFind(pick, pkg) ? upzName(upzFind(pick, pkg)) : pick) : nm(P());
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

/* ---------- logos and the short film ----------
   Transparent PNGs. The dark-screen version only lightens the grey and
   black lettering, so it stays readable; nothing sits on a white box. */
const BRAND = {"earn": "data:image/png;base64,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", "wave": "data:image/png;base64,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", "waveD": "data:image/png;base64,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", "dyd": "data:image/png;base64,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", "dydD": "data:image/png;base64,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", "poster": "data:image/jpeg;base64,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"};
const LOGO_ALT = { earn:"EARN — Economic Acceleration and Resilience for NEET", wave:"ওয়েভ ফাউন্ডেশন · WAVE Foundation", dyd:"যুব উন্নয়ন অধিদপ্তর, যুব ও ক্রীড়া মন্ত্রণালয়" };
function logoHTML(k){                    // the report is printed, so it carries both versions
  return `<picture class="lgo">${BRAND[k + "D"] ? `<source srcset="${BRAND[k + "D"]}" media="screen and (prefers-color-scheme:dark)">` : ""}
    <img src="${BRAND[k]}" alt="${LOGO_ALT[k]}"></picture>`;
}
function drawLogos(){
  document.querySelectorAll("[data-logo]").forEach(el => { el.innerHTML = logoHTML(el.dataset.logo); });
  document.querySelectorAll(".vidthumb").forEach(el => { el.style.backgroundImage = `url("${BRAND.poster}")`; });
}
function openVideo(){
  $("vidBox").hidden = false;
  const v = $("vid");
  if(!v.src){ v.poster = BRAND.poster; v.src = "earn-intro.mp4"; }
  v.play().catch(()=>{});
  $("vidX").focus();
}
function closeVideo(){ $("vid").pause(); $("vidBox").hidden = true; }

/* =====================================================================
   NEED HELP
   One word and a button. No account, no name. The message goes straight
   to the database with a plain request, so it works even if the rest of
   the app did not load. It says "sent" only after the database answers.
   ===================================================================== */
const H = {
 bn:{
  h:"সাহায্য দরকার?", p:"লাল বোতামে একবার চাপ দিন। সঙ্গে সঙ্গে WAVE-এর ঢাকার কেন্দ্রীয় টিমের কাছে সংকেত যাবে। কিছু লিখতে হবে না, নামও লাগবে না।",
  cd:n=>`${n} সেকেন্ডে সংকেত যাবে`, cancel:"ভুলে চেপেছি, বাতিল", sending:"সংকেত যাচ্ছে…",
  addH:"আরও কিছু জানাতে চান?", addS:"দিতেই হবে এমন নয়। দিলে টিম তাড়াতাড়ি আপনার কাছে পৌঁছাতে পারবে।",
  phL:"ফোন নম্বর", phN:"এই নম্বরে ফোন করা আপনার জন্য নিরাপদ হলে তবেই দিন। নম্বর না দিলে টিম আপনাকে ফোন করতে পারবে না।",
  vL:"VLTC কোড", msgL:"কী হয়েছে, নিজের কথায়", behalf:"আমি অন্য একজনের হয়ে জানাচ্ছি", add:"টিমকে জানান", added:"টিমের কাছে পৌঁছেছে।", addBad:"এই তথ্যটুকু যায়নি। আগের সংকেত টিমের কাছে আছে। ইন্টারনেট দেখে আবার চাপুন।", shut:"টিম এই বার্তার কাজ শেষ করেছে। আবার সাহায্য দরকার হলে নতুন করে NEED HELP চাপুন।",
  who:"সংকেত যায় শুধু ঢাকার কেন্দ্রীয় টিম ও জেন্ডার ফোকালের কাছে। আর কেউ দেখতে পারেন না।",
  hot:"এখনই বিপদে থাকলে ফোন করুন। নম্বরগুলোতে ফোন করতে টাকা লাগে না।",
  n999:"পুলিশ, অ্যাম্বুলেন্স", n109:"নারী ও শিশু নির্যাতন", n1098:"শিশু সহায়তা",
  okH:"সংকেত পৌঁছেছে", okP:"এখনো কেউ খোলেননি। পাতাটি খোলা রাখলে এখানেই দেখবেন কখন টিম দেখেছে।",
  seenH:"টিম আপনার বার্তা দেখেছে", seenP:"কেন্দ্রীয় টিম এখন এটি নিয়ে কাজ করছে।",
  ref:"বার্তা নম্বর",
  bad:"সংকেত যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন, অথবা এখনই ১০৯ বা ৯৯৯ নম্বরে ফোন করুন।",
  busy:"এই মুহূর্তে বার্তা নেওয়া যাচ্ছে না। এখনই ১০৯ বা ৯৯৯ নম্বরে ফোন করুন।",
  exit:"দ্রুত বেরিয়ে যান", back:"ফিরে যান",
  simBar:"<b>এটি প্রদর্শনী।</b> এখান থেকে পাঠানো বার্তা কারও কাছে যায় না। সত্যি সাহায্য দরকার হলে ১০৯ বা ৯৯৯ নম্বরে ফোন করুন।",
  simH:"এভাবেই সংকেত যাবে", simOk:"এখান থেকে সংকেত কোথাও যায়নি। আসল অ্যাপে এটি টিমের ফোনে অ্যালার্ট হয়ে পৌঁছাত।", simGo:"টিম কী দেখবে, দেখুন",
  /* team side */
  behalfC:"অন্য একজনের হয়ে",
  inH:"NEED HELP বার্তা", inS:"সবার আগে এগুলো দেখুন। “দেখেছি” চাপলে প্রেরক তাঁর ফোনে জানতে পারবেন।",
  inNone:"কোনো বার্তা অপেক্ষায় নেই।", inOld:n=>`আগে নিষ্পত্তি হয়েছে ${n}টি।`,
  st:{new:"নতুন", seen:"দেখা হয়েছে", referred:"রেফার করা হয়েছে", closed:"নিষ্পত্তি"},
  place:"অবস্থান", noPlace:"জানাননি", phone:"ফোন", noPhone:"দেননি",
  aSeen:"দেখেছি", aRef:"রেফার করেছি", aClose:"নিষ্পত্তি", aReg:"কেস রেজিস্টারে তুলুন",
  askClose:"নিষ্পত্তি করলে বার্তার লেখা ও ফোন নম্বর চিরতরে মুছে যাবে। শুধু সময় ও VLTC কোড থাকবে। করবেন?",
  ago:m=>m<1?"এইমাত্র":m<60?`${m} মিনিট আগে`:m<1440?`${Math.floor(m/60)} ঘণ্টা আগে`:`${Math.floor(m/1440)} দিন আগে`,
  alarm:n=>`${n}টি NEED HELP বার্তা কেউ দেখেনি। এখনই দেখুন`,
  opH:"সাহায্য দরকার হলে", opS:"একবার চাপলেই ঢাকার কেন্দ্রীয় টিমের কাছে সংকেত যাবে। লগইনের নাম সংকেতের সঙ্গে যায় না।", more:"নতুন তথ্য এসেছে",
  poliH:"SHE নীতি: যৌন হয়রানি, শোষণ ও নির্যাতনে শূন্য সহনশীলতা",
  poliS:"প্রতিটি অভিযোগে সাড়া দেওয়া হবে, আর প্রয়োজন হলে দ্রুত ব্যবস্থা। সব কর্মী, প্রশিক্ষক, পরামর্শক, স্বেচ্ছাসেবী ও পার্টনার এই নীতি মানতে বাধ্য।",
  poli:[
   ["কোনগুলো অপরাধ",[["যৌন হয়রানি","অনাকাঙ্ক্ষিত যৌন প্রস্তাব, যৌন সুবিধা চাওয়া, কিংবা কথা বা আচরণে যৌন ইঙ্গিত।"],
     ["যৌন শোষণ","ক্ষমতা, আস্থা বা কারও অসহায় অবস্থার সুযোগ নিয়ে যৌন উদ্দেশ্য হাসিল করা, বা তার চেষ্টা। যেমন ভর্তি, সনদ বা চাকরির বদলে কিছু চাওয়া।"],
     ["যৌন নির্যাতন","জোর করে, ভয় দেখিয়ে বা চাপের মধ্যে ফেলে যৌন আক্রমণ, কিংবা তার হুমকি।"]]],
   ["আপনার অধিকার",[["পরিচয় গোপন","নাম না জানিয়েও অভিযোগ করা যায়। যাঁদের জানা জরুরি, শুধু তাঁরাই জানবেন।"],
     ["প্রতিশোধ থেকে সুরক্ষা","অভিযোগ করার জন্য কেউ আপনার ক্ষতি করতে পারবে না, প্রশিক্ষণ থেকেও বাদ দিতে পারবে না।"],
     ["সিদ্ধান্ত আপনার","চিকিৎসা, আইনি বা মানসিক সহায়তা কোনটি নেবেন, তা আপনি ঠিক করবেন।"]]],
   ["জানানোর পর কী হয়",[["সঙ্গে সঙ্গে","সংকেত পৌঁছায় ঢাকার কেন্দ্রীয় টিম ও জেন্ডার ফোকালের কাছে।"],
     ["২৪ ঘণ্টার মধ্যে","দায়িত্বপ্রাপ্ত ব্যক্তি প্রথম পদক্ষেপ নেন এবং নিয়ম অনুযায়ী ঊর্ধ্বতন কর্তৃপক্ষকে জানান।"],
     ["এরপর","আপনার সম্মতি নিয়ে প্রয়োজনীয় সেবায় পাঠানো হয় এবং তদন্ত চলে।"]]]],
  poliN:"সূত্র: EARN Inception Report, অধ্যায় ১৩ (PSHEA), এবং চুক্তিপত্রের SEA/SH সংজ্ঞা। এটি সহজ ভাষায় সারাংশ, মূল নীতির বিকল্প নয়।",
  qrH:"মেয়েদের হাতে NEED HELP পৌঁছে দিন", qrS:"VLTC কোড লিখুন, তারপর যেকোনো একটি বা সবগুলো ব্যবহার করুন। লগইন লাগে না। সংকেতের সঙ্গে কোডটি নিজে থেকে যায়, তাই কোন VLTC তা টিম বুঝতে পারে।",
  w1:"নিজের ফোনে লাল বোতাম", w1s:"লিংকটি WhatsApp-এ পাঠান। একবার খুলে ফোনের পর্দায় রাখলে পরে শুধু বোতাম চাপলেই হবে।", wa:"WhatsApp-এ পাঠান", cp:"লিংক কপি", op:"খুলে দেখুন",
  w2:"যাঁর স্মার্টফোন নেই", w2s:"VLTC-র একটি ফোন বা ট্যাবে এই লিংক খুলে রাখুন। চাপার এক মিনিট পর পর্দা আবার লাল বোতামে ফেরে, কিছু লেখা থাকে না।",
  w3:"দেয়ালের QR পোস্টার", w3s:"যাঁরা স্ক্যান করতে পারেন, তাঁদের জন্য। স্ক্যান করলেও একই লাল বোতাম খোলে।", cpd:"লিংক কপি হয়েছে।",
  waT:"সাহায্য দরকার হলে এই লিংক খুলে লাল NEED HELP বোতামটি চাপুন। সংকেত সঙ্গে সঙ্গে WAVE-এর ঢাকার কেন্দ্রীয় টিমের কাছে যাবে। নাম লাগবে না, কিছু লিখতেও হবে না।",
  qrL:"VLTC কোড", qrB:"পোস্টার দেখুন", qrP:"ছাপুন", qrBad:"কোডটি S12 বা C45-এর মতো লিখুন।",
  poH:"সাহায্য দরকার?", poS:"যেভাবে পারেন, যেকোনো একভাবে জানান",
  po1:"স্মার্টফোন থাকলে", po1s:"ক্যামেরা দিয়ে কোডটি স্ক্যান করুন, তারপর লাল বোতামে চাপ দিন।",
  po2:"স্মার্টফোন না থাকলে", po2s:"VLTC-র ফোন বা প্রশিক্ষকের ফোন থেকে একই কাজ করা যায়। কাউকে বলতে না চাইলে নিচের নম্বরে ফোন করুন।",
  po3:"যেকোনো ফোন থেকে ফোন করুন", po3s:"ফোন করতে টাকা লাগে না। দিনরাত ২৪ ঘণ্টা খোলা।",
  poW:"WAVE জেন্ডার ফোকাল", poN:"১০৯ · নারী ও শিশু নির্যাতন প্রতিরোধ",
  poQ:"নাম লাগবে না, কিছু লিখতেও হবে না। খবর যায় শুধু WAVE-এর ঢাকার কেন্দ্রীয় টিম ও জেন্ডার ফোকালের কাছে।",
  poE:"এখনই বিপদে থাকলে ৯৯৯",
  poPh:"পোস্টারে যে নম্বর ছাপা হবে", poPhN:"জেন্ডার ফোকাল বা WAVE অফিসের নম্বর। যিনি ফোন ধরবেন তিনি যেন জানেন। খালি রাখলে শুধু ১০৯ ছাপা হবে।",
  chH:"ফোনে অ্যালার্ট চালু করুন", chS:"অ্যাপ বন্ধ থাকলেও নতুন বার্তা এলে ফোন বেজে উঠবে। টিমের প্রত্যেকে নিজের ফোনে একবার করবেন।",
  ch:["Play Store বা App Store থেকে <b>ntfy</b> অ্যাপটি নামান। এটি বিনামূল্যে পাওয়া যায়।","অ্যাপে <b>+</b> চেপে নিচের নামটি হুবহু বসিয়ে <b>Subscribe</b> করুন।","নিচের বোতাম দিয়ে একটি পরীক্ষামূলক বার্তা পাঠিয়ে দেখুন ফোন বাজে কি না।"],
  chN:"এই নামটি পাসওয়ার্ডের মতো। শুধু সুরক্ষা টিমকে দেবেন। অ্যালার্টে বার্তার লেখা, জায়গা বা ফোন নম্বর থাকে না।",
  copy:"নাম কপি করুন", copied:"কপি হয়েছে", test:"পরীক্ষামূলক বার্তা", testMsg:"পরীক্ষা",
  testOk:"পাঠানো হয়েছে। এক মিনিটের মধ্যে ফোনে অ্যালার্ট আসার কথা। না এলে নামটি আবার মিলিয়ে দেখুন।",
  pH:"কে কী দেখবেন", pS:"নতুন অ্যাকাউন্ট এখানে অনুমোদন না করা পর্যন্ত কিছুই দেখতে পায় না।",
  pName:"ব্যবহারকারী", pOk:"অনুমোদিত", pMg:"ব্যবস্থাপনা", pHp:"NEED HELP পাবেন",
  pErr:{own_access:"নিজের প্রবেশাধিকার নিজে বন্ধ করা যায় না।", help_team_empty:"অন্তত একজনকে NEED HELP বার্তা পেতে হবে।"}
 },
 en:{
  h:"Do you need help?", p:"Press the red button once. A signal goes to WAVE's central team in Dhaka at once. You do not have to write anything or give your name.",
  cd:n=>`Signal goes in ${n} s`, cancel:"Pressed by mistake, cancel", sending:"Sending the signal…",
  addH:"Want to tell us more?", addS:"You do not have to. It helps the team reach you sooner.",
  phL:"Phone number", phN:"Give a number only if it is safe for you to be called on it. Without one, the team cannot phone you.",
  vL:"VLTC code", msgL:"What happened, in your own words", behalf:"I am reporting for someone else", add:"Tell the team", added:"The team has it.", addBad:"These details did not go. The team still has your first signal. Check the internet and press again.", shut:"The team has finished with this message. If you need help again, press NEED HELP again.",
  who:"The signal reaches only the central team in Dhaka and the gender focal point. Nobody else can see it.",
  hot:"In danger right now? Call. These numbers are free.",
  n999:"Police, ambulance", n109:"Violence against women and children", n1098:"Child helpline",
  okH:"Your signal has arrived", okP:"Nobody has opened it yet. Keep this page open and you will see here when the team has read it.",
  seenH:"The team has read your message", seenP:"The central team is now working on it.",
  ref:"Message number",
  bad:"The signal did not go. Check your connection and try again, or call 109 or 999 now.",
  busy:"Messages cannot be taken at this moment. Call 109 or 999 now.",
  exit:"Leave quickly", back:"Back",
  simBar:"<b>This is a demonstration.</b> Messages sent here reach nobody. If you really need help, call 109 or 999.",
  simH:"This is how a message goes", simOk:"Here it went nowhere. In the real app it would ring the team's phones.", simGo:"See what the team sees",
  behalfC:"For someone else",
  inH:"NEED HELP messages", inS:"Read these first. The sender's phone shows it when you press “I have read this”.",
  inNone:"No message is waiting.", inOld:n=>`${n} closed earlier.`,
  st:{new:"New", seen:"Read", referred:"Referred", closed:"Closed"},
  place:"Place", noPlace:"Not given", phone:"Phone", noPhone:"Not given",
  aSeen:"I have read this", aRef:"Referred", aClose:"Close", aReg:"Add to case register",
  askClose:"Closing erases the message text and the phone number for good. Only the times and the VLTC code remain. Close it?",
  ago:m=>m<1?"just now":m<60?`${m} min ago`:m<1440?`${Math.floor(m/60)} h ago`:`${Math.floor(m/1440)} days ago`,
  alarm:n=>`${n} NEED HELP message${n>1?"s":""} unread. Open now`,
  opH:"If you need help", opS:"One press sends a signal to the central team in Dhaka. Your login name does not travel with it.", more:"New details added",
  poliH:"SHE policy: zero tolerance of sexual harassment, exploitation and abuse",
  poliS:"Every concern gets a response and, where needed, prompt action. All staff, trainers, consultants, volunteers and partners are bound by this policy.",
  poli:[
   ["What is prohibited",[["Sexual harassment","Unwelcome sexual advances, asking for sexual favours, or sexual words and conduct."],
     ["Sexual exploitation","Using power, trust or someone's vulnerable position for sexual purposes, or trying to. For example, asking for something in return for a seat, a certificate or a job."],
     ["Sexual abuse","Sexual assault by force, threat or pressure, or the threat of it."]]],
   ["Your rights",[["Confidentiality","You can report without giving a name. Only those who must know will know."],
     ["Protection from retaliation","Nobody may harm you, or remove you from training, because you reported."],
     ["Your choice","You decide which medical, legal or psychosocial support to take."]]],
   ["After you report",[["At once","The signal reaches the central team in Dhaka and the gender focal point."],
     ["Within 24 hours","The responsible person takes first action and informs the higher authority as the rules require."],
     ["Then","With your consent you are referred to the services you need, and the inquiry goes on."]]]],
  poliN:"Source: EARN Inception Report, chapter 13 (PSHEA), and the contract's SEA/SH definitions. A plain-language summary, not a substitute for the policy itself.",
  qrH:"Put NEED HELP in women's hands", qrS:"Write the VLTC code, then use any or all of these. No login is needed. The code travels with the signal, so the team knows which VLTC it came from.",
  w1:"Red button on her own phone", w1s:"Send the link by WhatsApp. Once it is opened and kept on the phone's screen, one press is enough.", wa:"Send by WhatsApp", cp:"Copy link", op:"Open it",
  w2:"No smartphone", w2s:"Keep this link open on a phone or tablet at the VLTC. A minute after a press the screen returns to the red button and nothing written stays on it.",
  w3:"QR poster for the wall", w3s:"For those who can scan. It opens the same red button.", cpd:"Link copied.",
  waT:"If you need help, open this link and press the red NEED HELP button. The signal goes at once to WAVE's central team in Dhaka. No name and no writing needed.",
  qrL:"VLTC code", qrB:"Show poster", qrP:"Print", qrBad:"Write the code like S12 or C45.",
  poH:"Do you need help?", poS:"Use whichever of these you can",
  po1:"If you have a smartphone", po1s:"Scan this code with the camera, then press the red button.",
  po2:"If you have no smartphone", po2s:"The VLTC's phone or a trainer's phone does the same. If you would rather not tell anyone, call the number below.",
  po3:"Call from any phone", po3s:"Calls are free. Open day and night.",
  poW:"WAVE gender focal point", poN:"109 · violence against women and children",
  poQ:"No name is needed and nothing has to be written. It reaches only WAVE's central team in Dhaka and the gender focal point.",
  poE:"In danger right now? 999",
  poPh:"Number to print on the poster", poPhN:"The gender focal point's or WAVE office number. Whoever answers should know about it. Left empty, only 109 is printed.",
  chH:"Turn on phone alerts", chS:"A phone rings for every new message even when this app is closed. Each team member does this once on their own phone.",
  ch:["Install the free <b>ntfy</b> app from the Play Store or App Store.","In the app press <b>+</b>, enter the name below exactly, and <b>Subscribe</b>.","Send a test message with the button below and check that the phone rings."],
  chN:"This name works like a password. Share it only with the safeguarding team. The alert never contains the message, the place or a phone number.",
  copy:"Copy the name", copied:"Copied", test:"Test message", testMsg:"Test",
  testOk:"Sent. The phone should ring within a minute. If it does not, check the name again.",
  pH:"Who sees what", pS:"A new account sees nothing until it is approved here.",
  pName:"User", pOk:"Approved", pMg:"Management", pHp:"Gets NEED HELP",
  pErr:{own_access:"You cannot close your own access.", help_team_empty:"At least one person must receive NEED HELP messages."}
 }
};
const HT = () => H[lang];
const canSg = () => publicView || demo || isMgmt || isHelp;
let helpReqs = [], demoReqs = null, helpOnly = false, helpTok = null, helpTimer = null, people = null, topic = null;

async function rpcAnon(fn, body){          // sent without the signed-in user's token, on purpose
  const c = window.EARN_CONFIG, ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
  try{
    const r = await fetch(c.url + "/rest/v1/rpc/" + fn, { method:"POST", signal:ctl.signal, cache:"no-store",
      headers:{ "Content-Type":"application/json", apikey:c.key }, body:JSON.stringify(body) });
    const out = await r.json().catch(() => null);
    if(!r.ok) throw new Error(out && out.message || "http " + r.status);
    return out;
  } finally { clearTimeout(tm); }
}

/* One press sends. From a button inside the app the signal goes after three
   seconds, so a slip of the thumb can be taken back; on the QR page the big
   button sends at once. Words, a phone number and the place come afterwards. */
let countT = null, sentStatus = "new", helpCode = "";
function openHelp(code, only, auto){
  helpOnly = !!only; helpCode = vcode(code || "");
  if(only){ document.title = "WAVE"; $("login").hidden = true; }
  $("hpV").value = helpCode; $("hpMsg").value = ""; $("hpPhone").value = ""; $("hpBehalf").checked = false;
  $("hpErr").textContent = ""; $("hpAddMsg").textContent = "";
  $("hpForm").hidden = false; $("hpDone").hidden = true; $("hpAdd").hidden = true;
  helpTok = null; clearInterval(helpTimer); stopCount();
  drawHelp();
  $("helpPage").hidden = false; document.body.style.overflow = "hidden"; $("helpPage").scrollTop = 0;
  $("hpSend").focus({ preventScroll:true });
  if(auto){
    let n = 3;
    const tick = () => { if(n === 0){ stopCount(); sendHelp(); return; } $("hpCount").textContent = HT().cd(n); n--; countT = setTimeout(tick, 1000); };
    $("hpCancel").hidden = false; tick();
  }
}
function stopCount(){ clearTimeout(countT); countT = null; $("hpCount").textContent = ""; $("hpCancel").hidden = true; }
function closeHelp(){
  stopCount(); clearInterval(helpTimer);
  $("hpMsg").value = ""; $("hpPhone").value = "";
  $("helpPage").hidden = true; document.body.style.overflow = "";
}
function drawHelp(){
  const t = HT();
  [["hpH","h"],["hpP","p"],["hpCancel","cancel"],["hpAddH","addH"],["hpAddS","addS"],["hpMsgL","msgL"],["hpVL","vL"],["hpPhL","phL"],["hpPhN","phN"],
   ["hpAddB","add"],["hpBehalfL","behalf"],["hpWho","who"],["hpHot","hot"],["hp999","n999"],["hp109","n109"],["hp1098","n1098"],["hpExit","exit"],["hpBack","back"],["hpRefL","ref"],["hpGo","simGo"]]
    .forEach(([id,k]) => $(id).textContent = t[k]);
  $("hpLang").textContent = T().lang;
  $("hpBack").hidden = helpOnly;
  $("hpSim").hidden = !publicView; $("hpSim").innerHTML = t.simBar;
  drawSent();
}
function drawSent(){
  const t = HT(), seen = sentStatus !== "new";
  $("hpDone").classList.toggle("seen", seen && !publicView);
  $("hpOkH").textContent = publicView ? t.simH : seen ? t.seenH : t.okH;
  $("hpOkP").textContent = publicView ? t.simOk : seen ? t.seenP : t.okP;
  $("hpGo").hidden = !publicView;
}
async function sendHelp(){
  stopCount();
  $("hpErr").textContent = ""; $("hpSend").disabled = true; $("hpCount").textContent = HT().sending;
  try{
    helpTok = helpTok || crypto.randomUUID();                 // a retry carries the same number, so it is saved once
    let out;
    if(publicView){
      const v = vltcs.find(x => x.code === helpCode) || {};
      out = { ref:"H-DEMO", status:"new" };
      demoHelp().unshift({ id:helpTok, ref:"H-DEMO", created_at:new Date().toISOString(), message:"NEED HELP", phone:null,
        vltc_code:helpCode || null, package:pkgOf(helpCode), upazila:v.upazila || null, union_name:v.union_name || null, status:"new" });
    } else out = await rpcAnon("send_help", { p_token:helpTok, p_message:"NEED HELP", p_vltc:helpCode, p_phone:"" });
    if(!out || !out.ref) throw new Error("no answer");
    sentStatus = out.status || "new";
    $("hpForm").hidden = true; $("hpDone").hidden = false; $("hpAdd").hidden = false; $("hpRef").textContent = out.ref;
    drawSent(); $("helpPage").scrollTop = 0;
    if(!publicView){
      const tok = helpTok;
      clearInterval(helpTimer);
      helpTimer = setInterval(async () => {
        try{ const st = await rpcAnon("help_status", { p_token:tok }); if(st && st !== "new"){ sentStatus = st; drawSent(); clearInterval(helpTimer); } }catch(e){}
      }, 10000);
    }
  }catch(e){ $("hpErr").textContent = /busy/.test(String(e && e.message)) ? HT().busy : HT().bad; }
  $("hpSend").disabled = false; $("hpCount").textContent = "";
}
async function addDetails(){
  const t = HT(), d = { p_token:helpTok, p_message:$("hpMsg").value.trim(), p_vltc:vcode($("hpV").value),
                        p_phone:enDigits($("hpPhone").value).trim(), p_behalf:$("hpBehalf").checked };
  if(!d.p_message && !d.p_vltc && !d.p_phone && !d.p_behalf) return;
  $("hpAddB").disabled = true;
  try{
    if(publicView){
      const r = demoHelp().find(x => x.id === helpTok), v = vltcs.find(x => x.code === d.p_vltc);
      r.on_behalf = d.p_behalf;
      if(d.p_message) r.message = d.p_message;
      if(d.p_phone) r.phone = d.p_phone;
      if(d.p_vltc){ r.vltc_code = d.p_vltc; r.package = pkgOf(d.p_vltc); r.upazila = v ? v.upazila : null; r.union_name = v ? v.union_name : null; }
    } else await rpcAnon("add_help", d);
    say($("hpAddMsg"), true, t.added);
  }catch(e){ say($("hpAddMsg"), false, /closed/.test(String(e && e.message)) ? t.shut : t.addBad); }
  $("hpAddB").disabled = false;
}

/* ---------- the team's side ---------- */
function demoHelp(){
  if(!demoReqs){
    const ago = h => new Date(Date.now() - h*36e5).toISOString();
    demoReqs = [
      { id:2, ref:"H-7C2E1", created_at:ago(0.2), message:"NEED HELP", phone:null, vltc_code:"S12", package:"s14", upazila:"কুলাউড়া", union_name:"ইউনিয়ন ১২", status:"new" },
      { id:1, ref:"H-41B9A", created_at:ago(27), seen_at:ago(26.5), message:"need help", phone:"01XXXXXXXXX", vltc_code:"C8", package:"s93", upazila:"বুড়িচং", union_name:"ইউনিয়ন ৮", status:"referred" } ];
  }
  return demoReqs;
}
const inbox = () => (demo || publicView) ? demoHelp() : helpReqs;

function renderInbox(){
  const t = HT(), show = isHelp || demo || publicView;
  $("hpInbox").hidden = !show;
  $("t_poH").textContent = t.poliH; $("t_poS").textContent = t.poliS; $("poN").textContent = t.poliN;
  $("poList").innerHTML = t.poli.map(([h, xs]) => `<section><h3>${esc(h)}</h3><dl>${xs.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></section>`).join("");
  $("t_opH").textContent = t.opH; $("t_opS").textContent = t.opS;
  if(!show) return;
  $("t_inH").textContent = t.inH; $("t_inS").textContent = t.inS;
  const all = inbox(), live = all.filter(r => r.status !== "closed"), old = all.length - live.length;
  $("hpList").innerHTML = (live.length ? live.map(r => {
    const m = Math.max(0, Math.floor((Date.now() - new Date(r.created_at)) / 6e4)), u = r.upazila && upzFind(r.upazila, r.package);
    const place = [r.vltc_code, u ? upzName(u) : r.upazila, r.union_name].filter(Boolean).join(" · ");
    return `<article class="hreq ${r.status}">
      <div class="hreqt"><b>${esc(r.ref)}</b><span class="chip ${r.status === "new" ? "c-c" : "c-w"}">${esc(t.st[r.status])}</span>
        ${r.on_behalf ? `<span class="chip c-w">${esc(t.behalfC)}</span>` : ""}
        ${r.detail_at && r.seen_at && r.detail_at > r.seen_at ? `<span class="chip c-c">${esc(t.more)}</span>` : ""}
        <span class="hago ${r.status === "new" && m >= 1440 ? "t-c" : ""}">${esc(t.ago(m))}</span></div>
      <p class="hmsg">${esc(r.message)}</p>
      <dl><dt>${esc(t.place)}</dt><dd>${esc(place || t.noPlace)}</dd>
        <dt>${esc(t.phone)}</dt><dd>${r.phone ? `<a href="tel:${esc(String(r.phone).replace(/[^0-9+]/g, ""))}">${esc(r.phone)}</a>` : esc(t.noPhone)}</dd></dl>
      <div class="hact">
        ${r.status === "new" ? `<button class="btn pri" data-a="seen" data-i="${r.id}">${esc(t.aSeen)}</button>` : ""}
        ${r.status === "seen" ? `<button class="btn" data-a="referred" data-i="${r.id}">${esc(t.aRef)}</button>` : ""}
        ${r.status !== "new" ? `<button class="btn" data-a="closed" data-i="${r.id}">${esc(t.aClose)}</button>` : ""}
        ${r.status !== "new" && !demo && !publicView ? `<button class="btn" data-a="reg" data-i="${r.id}">${esc(t.aReg)}</button>` : ""}
      </div></article>`;
  }).join("") : `<div class="empty">${esc(t.inNone)}</div>`) + (old ? `<div class="note">${esc(t.inOld(old))}</div>` : "");
  $("hpList").querySelectorAll("[data-a]").forEach(b => b.onclick = () => actHelp(b.dataset.a, b.dataset.i));
}
async function actHelp(a, id){
  const r = inbox().find(x => String(x.id) === String(id));
  if(!r) return;
  if(a === "reg"){
    const loc = d => d ? new Date(new Date(d) - new Date(d).getTimezoneOffset()*6e4).toISOString().slice(0,16) : "";
    if(r.package && r.package !== pkg){ pkg = r.package; buildPkg(); render(); }
    $("sg_up").value = r.upazila || ""; $("sg_rep").value = loc(r.created_at); $("sg_ack").value = loc(r.seen_at);
    $("sg_ch").value = "app"; $("sg_st").value = r.status === "referred" ? "referred" : "acknowledged";
    $("sgPanel").scrollIntoView({ behavior:"smooth" });
    return;
  }
  if(a === "closed" && !confirm(HT().askClose)) return;
  if(demo || publicView){
    r.status = a; r.seen_at = r.seen_at || new Date().toISOString();
    if(a === "closed"){ r.message = null; r.phone = null; }
    renderInbox(); return;
  }
  const { error } = await sb.rpc("help_act", { p_id:r.id, p_status:a });
  if(error){ say($("hpInMsg"), false, T().savefail); return; }
  $("hpInMsg").textContent = "";
  await pullHelp();
}

let lastNew = 0;
async function pullHelp(){
  const { data, error } = await sb.from("help_request").select("*").order("created_at", { ascending:false }).limit(200);
  if(error) return;
  helpReqs = data || [];
  const n = helpReqs.filter(r => r.status === "new").length, bar = $("helpAlarm");
  bar.hidden = n === 0; bar.textContent = n ? HT().alarm(n) : "";
  document.title = (n ? `(${n}) ` : "") + "EARN Deliverable Tracker — WAVE";
  if(n > lastNew) beep();
  lastNew = n;
  if(view === "sg") renderInbox();
}
function beep(){
  try{
    if(navigator.vibrate) navigator.vibrate([300,120,300,120,300]);
    const A = new (window.AudioContext || window.webkitAudioContext)();
    [0,.35,.7].forEach(s => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = 880; g.gain.value = .2;
      o.connect(g); g.connect(A.destination); o.start(A.currentTime + s); o.stop(A.currentTime + s + .22); });
  }catch(e){}
}
function watchHelp(){ pullHelp(); setInterval(pullHelp, 20000); document.addEventListener("visibilitychange", () => { if(!document.hidden) pullHelp(); }); }

/* ---------- QR poster, phone alerts, people ---------- */
const QR_URL = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";
function qrReady(){
  if(window.qrcode) return Promise.resolve();
  return new Promise((ok, no) => { const el = document.createElement("script"); el.src = QR_URL; el.onload = ok; el.onerror = no; document.head.appendChild(el); });
}
/* The same red button, handed over three ways: a link for her own phone,
   a link for a phone shared at the VLTC, and the wall poster. */
let phoneLoaded = false;
function helpLink(shared){
  const code = vcode($("qrCode").value);
  if(!pkgOf(code)){ say($("qrMsg"), false, HT().qrBad); $("qrCode").focus(); return ""; }
  $("qrMsg").textContent = "";
  return location.origin + location.pathname.replace(/index\.html$/, "") + "help.html?v=" + code + (shared ? "&k=1" : "") + (publicView ? "&view=1" : "");
}
async function copyLink(shared){
  const u = helpLink(shared); if(!u) return;
  try{ await navigator.clipboard.writeText(u); say($("qrMsg"), true, HT().cpd); }catch(e){ window.prompt("", u); }
}
async function makePoster(){
  const t = HT(), m = $("qrMsg"), code = vcode($("qrCode").value);
  if(!pkgOf(code)){ say(m, false, t.qrBad); return; }
  try{ await qrReady(); }catch(e){ say(m, false, T().noNet); return; }
  m.textContent = "";
  const q = window.qrcode(0, "M");
  q.addData(location.origin + location.pathname.replace(/index\.html$/, "") + "help.html?v=" + code + (publicView ? "&view=1" : "")); q.make();
  const n = q.getModuleCount(); let d = "";
  for(let y = 0; y < n; y++) for(let x = 0; x < n; x++) if(q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  const v = vltcs.find(x => x.code === code), where = v && !demo ? [v.union_name, v.upazila].filter(Boolean).join(", ") : "";
  // Three ways in, because many women at a VLTC have no smartphone of their own
  const ph = $("qrPhone").value.trim();
  try{ localStorage.setItem("earn_help_phone", ph); }catch(e){}
  $("poster").innerHTML = `<div class="plogos"><img src="${BRAND.wave}" alt="${LOGO_ALT.wave}"><img src="${BRAND.earn}" alt="${LOGO_ALT.earn}"><img src="${BRAND.dyd}" alt="${LOGO_ALT.dyd}"></div>
    <h2>${esc(t.poH)}</h2><p class="psub">${esc(t.poS)}</p>
    <div class="pway"><span class="pn">১</span><div><b>${esc(t.po1)}</b>
      <svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="QR ${esc(code)}" shape-rendering="crispEdges"><rect width="${n + 8}" height="${n + 8}" fill="#fff"/><path d="${d}" fill="#000"/></svg>
      <p>${esc(t.po1s)}</p><strong>সাহায্য চাই</strong></div></div>
    <div class="pway"><span class="pn">২</span><div><b>${esc(t.po2)}</b><p>${esc(t.po2s)}</p></div></div>
    <div class="pway"><span class="pn">৩</span><div><b>${esc(t.po3)}</b>
      ${ph ? `<em class="ptel">${esc(ph)}</em><p class="pwho">${esc(t.poW)}</p>` : ""}
      <em class="ptel">১০৯</em><p class="pwho">${esc(t.poN)}</p>
      <p>${esc(t.po3s)}</p></div></div>
    <p class="psm">${esc(t.poQ)}</p><p class="pem">${esc(t.poE)}</p>
    <p class="pcode">VLTC ${esc(code)}${where ? " · " + esc(where) : ""}</p>`;
  $("poster").hidden = false; $("qrPrint").hidden = false;
}
function printPoster(){
  document.body.classList.add("posterprint");
  window.print();
  document.body.classList.remove("posterprint");
}
function renderSgTools(){
  const t = HT(), real = !demo && !publicView;
  $("t_qrH").textContent = t.qrH; $("t_qrS").textContent = t.qrS; $("l_qr").textContent = t.qrL;
  $("l_qrPhone").textContent = t.poPh; $("qrPhoneN").textContent = t.poPhN;
  [["t_w1","w1"],["t_w1s","w1s"],["t_w2","w2"],["t_w2s","w2s"],["t_w3","w3"],["t_w3s","w3s"],["waBtn","wa"],["cpBtn","cp"],["opBtn","op"],["cpBtn2","cp"],["opBtn2","op"]].forEach(([i, k]) => $(i).textContent = t[k]);
  $("qrBtn").textContent = t.qrB; $("qrPrint").textContent = t.qrP;
  if(!phoneLoaded){ phoneLoaded = true;
    try{ $("qrPhone").value = localStorage.getItem("earn_help_phone") || ""; }catch(e){} }
  $("chPanel").hidden = !(real && isHelp);
  $("ppPanel").hidden = !(real && isMgmt);
  if(real && isHelp){
    $("t_chH").textContent = t.chH; $("t_chS").textContent = t.chS; $("chN").textContent = t.chN;
    $("chL").innerHTML = t.ch.map(x => `<li>${x}</li>`).join("");
    $("chCopy").textContent = t.copy; $("chTest").textContent = t.test;
    if(topic === null){ topic = ""; sb.from("help_channel").select("topic").maybeSingle().then(({data}) => { topic = data ? data.topic : null; $("chTopic").textContent = topic || "—"; }); }
  }
  if(real && isMgmt){
    $("t_ppH").textContent = t.pH; $("t_ppS").textContent = t.pS;
    if(people) drawPeople(); else pullPeople();
  }
}
async function pullPeople(){
  const { data } = await sb.from("profiles").select("*").order("created_at");
  if(!data || !data.length || !("approved" in data[0])){ $("ppPanel").hidden = true; return; }
  people = data; drawPeople();
}
function drawPeople(){
  const t = HT();
  $("ppList").innerHTML = `<div class="tbl"><table><thead><tr><th>${esc(t.pName)}</th><th>${esc(t.pOk)}</th><th>${esc(t.pMg)}</th><th>${esc(t.pHp)}</th></tr></thead><tbody>` +
    people.map(p => `<tr data-i="${p.id}"><td>${esc(p.full_name || p.id)}</td>` +
      [["approved", p.approved, t.pOk], ["mgmt", p.role === "mgmt", t.pMg], ["help", p.help_team, t.pHp]].map(([k, on, l]) =>
        `<td><input type="checkbox" data-k="${k}" aria-label="${esc(l)}" ${on ? "checked" : ""} ${k !== "approved" && !p.approved ? "disabled" : ""}></td>`).join("") + `</tr>`).join("") + `</tbody></table></div>`;
  $("ppList").querySelectorAll("input").forEach(el => el.onchange = async () => {
    const tr = el.closest("tr"), v = k => tr.querySelector(`[data-k="${k}"]`).checked;
    const { error } = await sb.rpc("set_staff", { p_id:tr.dataset.i, p_role:v("mgmt") ? "mgmt" : "field", p_approved:v("approved"), p_help:v("help") });
    if(error) say($("ppMsg"), false, HT().pErr[error.message] || T().savefail);
    else{ say($("ppMsg"), true, T().saved); if(me && tr.dataset.i === me.id){ const was = isHelp; isHelp = v("help"); if(isHelp && !was) watchHelp(); } }
    await pullPeople(); if(!error) render();
  });
}
function brandText(){
  const t = T();
  document.querySelectorAll(".vidh").forEach(e => e.textContent = t.vidH);
  document.querySelectorAll(".vids").forEach(e => e.textContent = t.vidS);
  $("vidX").textContent = t.vidClose;
  drawHelp();
}
document.querySelectorAll(".vidcard").forEach(b => b.addEventListener("click", openVideo));
$("vidX").addEventListener("click", closeVideo);
$("vidBox").addEventListener("click", e => { if(e.target === $("vidBox")) closeVideo(); });
document.querySelectorAll(".sos").forEach(b => b.addEventListener("click", () => openHelp("", false, true)));
$("hpSend").addEventListener("click", sendHelp);
$("hpCancel").addEventListener("click", closeHelp);
$("hpAddB").addEventListener("click", addDetails);
$("hpBack").addEventListener("click", closeHelp);
$("hpExit").addEventListener("click", () => { $("hpMsg").value = $("hpPhone").value = ""; $("helpPage").innerHTML = ""; location.replace("https://www.google.com/search?q=weather"); });
$("hpLang").addEventListener("click", () => { lang = lang === "bn" ? "en" : "bn"; applyLang(); });
$("hpGo").addEventListener("click", () => { closeHelp(); view = "sg"; show(); });
$("helpAlarm").addEventListener("click", () => { if(demo){ demo = false; load(); } view = "sg"; show(); });
$("qrBtn").addEventListener("click", makePoster);
$("waBtn").addEventListener("click", () => { const u = helpLink(false); if(u) window.open("https://wa.me/?text=" + encodeURIComponent(HT().waT + "\n" + u), "_blank", "noopener"); });
$("cpBtn").addEventListener("click", () => copyLink(false)); $("cpBtn2").addEventListener("click", () => copyLink(true));
$("opBtn").addEventListener("click", () => { const u = helpLink(false); if(u) window.open(u, "_blank", "noopener"); });
$("opBtn2").addEventListener("click", () => { const u = helpLink(true); if(u) window.open(u, "_blank", "noopener"); });
$("qrPrint").addEventListener("click", printPoster);
$("chCopy").addEventListener("click", async () => { try{ await navigator.clipboard.writeText(topic || ""); say($("chMsg"), true, HT().copied); }catch(e){} });
$("chTest").addEventListener("click", async () => {
  try{ await rpcAnon("send_help", { p_token:crypto.randomUUID(), p_message:HT().testMsg, p_vltc:"", p_phone:"" }); say($("chMsg"), true, HT().testOk); pullHelp(); }
  catch(e){ say($("chMsg"), false, T().savefail); }
});
document.addEventListener("keydown", e => { if(e.key === "Escape" && !$("vidBox").hidden) closeVideo(); });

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
  $("bDemo").textContent = publicView ? t.demoOn : t.demoBtn;
  $("bDemo").setAttribute("aria-pressed", String(demo));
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
  ["vlFresh","coFresh","sgFresh"].forEach(id=> $(id).textContent = t.fresh);
  $("mapBack").textContent = t.mBack;
  $("msBack").textContent = t.msBack;
  $("foot").innerHTML = t.foot.replace("{V}", VERSION);
  fillSelect("sg_cat", SG_CAT); fillSelect("sg_sev", SG_SEV);
  fillSelect("sg_ch", SG_CH);   fillSelect("sg_st", SG_ST);
  brandText(); buildPkg(); buildNavs(); show();
}

/* ---------- auth ---------- */
$("lgLang").addEventListener("click", ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bLang").addEventListener("click",  ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bDemo").addEventListener("click", async ()=>{
  if(publicView){ $("demoBar").scrollIntoView({behavior:"smooth", block:"center"}); return; }
  demo = !demo; await load();
});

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

let started = false;
async function start(){
  if(started) return;
  started = true;
  const {data:{user}} = await sb.auth.getUser();
  if(!user){ started = false; return; }
  me = user;
  const {data:prof} = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if(prof && prof.approved === false){          // a new account waits until management opens it
    started = false;
    $("login").classList.remove("checking");
    say($("lgMsg"), false, T().waitOk);
    return;
  }
  isMgmt = !!prof && prof.role === "mgmt";
  isHelp = !!prof && !!prof.help_team;
  $("login").hidden = true;
  $("app").hidden = false;
  ["co_by","vl_by","ed_by"].forEach(id=>{ if(!$(id).value) $(id).value = (prof&&prof.full_name) || user.email; });
  if(/[?&]open=help(&|$)/.test(location.search)) view = "sg";
  applyLang();
  await load();
  if(isHelp) watchHelp();
}

/* ---------- boot ---------- */
(async function boot(){
  publicView = /[?&]view=1(&|$)/.test(location.search);
  drawLogos();
  const hp = new URLSearchParams(location.search);
  if(hp.get("help") === "1" && !publicView){                  // the QR on a VLTC wall opens this and nothing else
    applyLang();
    openHelp(hp.get("v") || "", true);
    return;
  }
  if(publicView){
    demo = true; isMgmt = false; me = null;
    $("bOut").hidden = true;
    $("login").hidden = true;
    $("app").hidden = false;
    if(hp.get("open") === "help") view = "sg";
    applyLang();
    await load();
    if(hp.get("help") === "1") openHelp(hp.get("v") || "");
    if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
    return;
  }
  if(!window.EARN_CONFIG || !EARN_CONFIG.url || EARN_CONFIG.url.indexOf("PASTE") === 0){
    $("login").classList.remove("checking");
    $("lgMsg").style.color = "var(--crit)";
    $("lgMsg").textContent = "config.js is not filled in yet.";
    return;
  }
  if(!window.supabase){                         // offline, or the library did not load
    applyLang();
    $("login").classList.remove("checking");
    say($("lgMsg"), false, T().noNet);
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
    if(s2 && $("app").hidden) setTimeout(start, 0);
  });
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
