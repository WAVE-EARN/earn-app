/* =====================================================================
   EARN Deliverable Tracker — WAVE Foundation
   Packages S-14 (Sylhet) and S-9.3 (Chattogram) — WAVE's own share only.

   Reference figures come from the approved Inception Reports
   (DAM-WAVE JV, September 2026) and the indicator weights from the
   Terms of Reference, Section 8 Deliverables and Section 10.

   Developed by Toufique Hossain · EARN Central Team · WAVE Foundation
   ===================================================================== */
const VERSION = "1.5";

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
  nav:{ms:"মাইলফলক", emp:"কর্মসংস্থান", vl:"VLTC", sg:"সুরক্ষা"},
  /* milestones */
  msCap:"পরবর্তী ডেলিভারেবল",
  msTxt:(n,d,p)=>`<b>${n}</b> জমা দিতে হবে ${d}। সূচকের ভিত্তিতে এখন পর্যন্ত অর্জন <b>${p}%</b>।`,
  msTxtOver:(n)=>`<b>${n}</b>-এর সময় পেরিয়ে গেছে।`,
  msDone:"সব ডেলিভারেবলের সময় পার হয়েছে।",
  st:{due:"জমার তারিখ", left:"বাকি দিন", month:"চুক্তির মাস", score:"ওজনভিত্তিক অর্জন", vltc:"VLTC লক্ষ্য", ben:"beneficiary লক্ষ্য", fem:"নারী লক্ষ্য"},
  indH:"এই ডেলিভারেবলের সূচক", indS:"ToR-এ নির্ধারিত ওজনসহ। প্রতিটির অর্জন নিচে সম্পাদনা করুন।",
  indNote:"ওজন ও সূচকের নাম ToR থেকে নেওয়া। লক্ষ্যমাত্রা Consultant প্রস্তাব করে, তাই সেটি সম্পাদনাযোগ্য।",
  allH:"ছয়টি ডেলিভারেবল", allS:"পুরো চুক্তিকালের সূচি ও অর্জন।",
  edH:"সূচক হালনাগাদ", edS:"ডেলিভারেবল ও সূচক বেছে নিয়ে অর্জন লিখুন।",
  ed:{ms:"ডেলিভারেবল", ind:"সূচক", tgt:"লক্ষ্যমাত্রা", ach:"অর্জন", by:"হালনাগাদ করেছেন"},
  demoBtn:"ডেমো", demoBar:"<b>ডেমো তথ্য — বাস্তব নয়।</b> ED ও ব্যবস্থাপনাকে অ্যাপের কাজ দেখানোর জন্য বানানো কাল্পনিক সংখ্যা। ডেটাবেসে কিছুই লেখা হয়নি, আসল তথ্যও বদলায়নি। সাধারণ অবস্থায় ফিরতে উপরে <b>ডেমো</b> বোতামটি আবার চাপুন।",
  yes:"সম্পন্ন", no:"হয়নি", outAsk:"প্রস্থান করবেন? পরে আবার ইমেইল ও পাসওয়ার্ড দিতে হবে।",
  /* employability */
  emCap:"এক বছর পরেও আয় করছেন",
  emTxt:(e,t)=>`প্রশিক্ষণ সম্পন্ন ${t} জনের মধ্যে <b>${e}</b> জন এক বছর পরেও আয় করছেন।`,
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
  vlTxt:(r,t,s)=>`${t}টি VLTC রেকর্ড হয়েছে, <b>${r}</b>টি পাঁচ ধাপই পেরিয়েছে, <b>${s}</b>টি আটকে আছে।`,
  vlNone:"এখনো কোনো VLTC রেকর্ড করা হয়নি।",
  vlSt:{rec:"রেকর্ডকৃত", target:"অনুমোদিত লক্ষ্য", ready:"প্রস্তুত", stuck:"আটকে"},
  ladH:"কোন ধাপে কতগুলো", ladS:"প্রতিটি ধাপ পেরোনো VLTC। যেখানে বড় পতন, সেখানেই বাধা।",
  vaH:"VLTC যোগ বা হালনাগাদ", vaS:"কোড আগে থাকলে সেটিই হালনাগাদ হবে।",
  vl:{code:"VLTC কোড", up:"উপজেলা", un:"ইউনিয়ন", by:"হালনাগাদ করেছেন", g:"যে ধাপগুলো পেরিয়েছে"},
  vlistH:"যেগুলো এখনো প্রস্তুত নয়", vlistS:"যে ধাপ বাকি আছে তা পাশে দেখানো হলো। সবচেয়ে পিছিয়ে থাকা আগে।",
  vlAllReady:"সব রেকর্ডকৃত VLTC পাঁচ ধাপই পেরিয়েছে।",
  /* safeguarding */
  sgWarn:"<b>এই পর্দায় কোনো নাম, পরিচয় বা যোগাযোগের তথ্য রাখা হয় না।</b> ভুক্তভোগীর বিস্তারিত সুরক্ষা ফোকাল পয়েন্টের নিজস্ব সুরক্ষিত ফাইলে থাকে, এই সিস্টেমে নয়। এটি ভুক্তভোগী-কেন্দ্রিক চর্চা।",
  sgCap:"২৪ ঘণ্টার মধ্যে প্রাপ্তি স্বীকার",
  sgTxt:(a,t)=>`${t}টি কেসের মধ্যে <b>${a}</b>টির প্রাপ্তি ২৪ ঘণ্টার মধ্যে স্বীকার করা হয়েছে।`,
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
  nav:{ms:"Milestones", emp:"Employability", vl:"VLTC", sg:"Safeguarding"},
  msCap:"Next deliverable",
  msTxt:(n,d,p)=>`<b>${n}</b> is due ${d}. Weighted achievement so far is <b>${p}%</b>.`,
  msTxtOver:(n)=>`<b>${n}</b> is past its due date.`,
  msDone:"All deliverable dates have passed.",
  st:{due:"Due", left:"Days left", month:"Contract month", score:"Weighted achievement", vltc:"VLTC target", ben:"Beneficiary target", fem:"Female target"},
  indH:"Indicators for this deliverable", indS:"With the weights set in the ToR. Edit achievement below.",
  indNote:"Indicator names and weights are taken from the ToR. Targets are proposed by the Consultant, so they stay editable.",
  allH:"The six deliverables", allS:"Schedule and achievement across the contract.",
  edH:"Update an indicator", edS:"Choose a deliverable and an indicator, then enter the achievement.",
  ed:{ms:"Deliverable", ind:"Indicator", tgt:"Target", ach:"Achieved", by:"Updated by"},
  demoBtn:"Demo", demoBar:"<b>Illustrative data — not real.</b> Invented figures, to show management what the app does. Nothing has been written to the database and no real record has changed. Press <b>Demo</b> again to return to the live data.",
  yes:"Done", no:"Not done", outAsk:"Sign out? You will need your email and password again.",
  emCap:"Still earning at one year",
  emTxt:(e,t)=>`Of ${t} who completed training, <b>${e}</b> are still earning a year later.`,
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
  vlTxt:(r,t,s)=>`${t} VLTCs recorded, <b>${r}</b> have passed all five gates, <b>${s}</b> are stuck.`,
  vlNone:"No VLTC recorded yet.",
  vlSt:{rec:"Recorded", target:"Approved target", ready:"Ready", stuck:"Stuck"},
  ladH:"How far each gate has got", ladS:"VLTCs past each gate. The big drop is the bottleneck.",
  vaH:"Add or update a VLTC", vaS:"An existing code is updated.",
  vl:{code:"VLTC code", up:"Upazila", un:"Union", by:"Updated by", g:"Gates passed"},
  vlistH:"Not yet ready", vlistS:"The gate still missing is shown beside each. Furthest behind first.",
  vlAllReady:"Every VLTC recorded has passed all five gates.",
  sgWarn:"<b>No name, identity or contact detail is stored on this screen.</b> Details about anyone involved stay in the safeguarding focal point's own secure file, off this system. That is survivor-centred practice.",
  sgCap:"Acknowledged within 24 hours",
  sgTxt:(a,t)=>`<b>${a}</b> of ${t} cases were acknowledged within 24 hours of receipt.`,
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
const VIEWS = ["ms","emp","vl","sg"];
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
    progress.push({package:p.id, milestone:"d1", indicator:"distrib",   target:1, achieved:1, updated_by:"—"});
    progress.push({package:p.id, milestone:"d1", indicator:"cg_formed", target:p.unions, achieved:Math.round(p.unions*0.82), updated_by:"—"});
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
  const t = T(), cur = currentMs();

  if(!cur){
    $("msNum").textContent = "—";
    $("msCap").textContent = t.msCap;
    $("msTxt").textContent = t.msDone;
    $("msStats").innerHTML = "";
  } else {
    const d = daysTo(cur.due), sc = scoreFor(cur.id);
    $("msNum").textContent = d;
    $("msNum").style.color = d<=30 ? "var(--crit)" : d<=90 ? "var(--warn)" : "var(--blue)";
    $("msCap").textContent = t.st.left;
    $("msTxt").innerHTML = t.msTxt(esc(nm(cur)), esc(cur.due), sc);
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

  // indicators of the current deliverable
  const msId = cur ? cur.id : MS[MS.length-1].id;
  const list = IND[msId] || [];
  $("msRows").innerHTML = list.map(i=>{
    const pc = pctFor(msId,i), r = rowFor(msId,i.k);
    const cls = pc>=100 ? "full" : pc<40 ? "low" : "";
    const detail = i.kind==="yesno"
      ? (pc>=100 ? t.yes : t.no)
      : i.kind==="share"
        ? `${r?N(r.achieved):0}% / ${targetFor(msId,i.k)}%`
        : `${r?N(r.achieved):0} / ${N(targetFor(msId,i.k))}`;
    return `<div class="row">
      <div><div class="nm">${esc(nm(i))}</div><div class="wt">${esc(t.th.score)} ${i.w}% · ${esc(detail)}</div></div>
      <div class="rt"><div class="pc">${pc}%</div></div>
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
      return `<tr><td>${esc(sh(m))}</td><td>${m.month}</td><td class="num">${esc(m.due)}</td>
        <td class="r">${sc}%</td><td>${chip}</td></tr>`;
    }).join("") + `</tbody></table></div>`;

  fillEditor();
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
  $("emNum").style.color = tr>0 && ea/tr < 0.6 ? "var(--crit)" : "var(--good)";
  $("emCap").textContent = t.emCap;
  $("emTxt").innerHTML = rows.length ? t.emTxt(N(ea), N(tr)) : esc(t.emNone);

  $("emStats").innerHTML = [
    {k:t.emSt.trained, v:N(tr)},
    {k:t.emSt.placed,  v:N(pl)},
    {k:t.emSt.earning, v:N(ea)},
    {k:t.emSt.femShare,v:tr? Math.round(trF/tr*100)+"%" : "—"},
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
      <div><div class="nm">${esc(t.fun[s.k])}${drop>25?` <span style="color:var(--crit);font-size:11.5px;font-weight:700">−${drop}%</span>`:""}</div>
      <div class="wt">${esc(t.th.fem)} ${N(s.f)} · ${N(s.m)}</div></div>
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
      <th class="r">${esc(t.fun.trained)}</th><th class="r">${esc(t.fun.placed)}</th></tr></thead><tbody>` +
      list.map(x=>`<tr><td>${esc(x.trade)}</td>
        <td>${x.ns?`<span class="chip c-g">${esc(t.yes)}</span>`:`<span class="chip c-m">${esc(t.no)}</span>`}</td>
        <td class="r">${N(x.tf)}</td><td class="r">${N(x.pf)}</td></tr>`).join("") +
      `</tbody></table></div>`;
  }
}

/* ---------- vltc ---------- */
const passed = v => GATES.reduce((a,g)=>a+(v[g.k]?1:0),0);
function renderVl(){
  const t = T(), rows = vltcs.filter(v=>v.package===pkg);
  const ready = rows.filter(v=>passed(v)===5).length;
  $("vlNum").textContent = ready;
  $("vlNum").style.color = rows.length===0 ? "var(--dim)" : ready===rows.length ? "var(--good)" : "var(--blue)";
  $("vlCap").textContent = t.vlCap;
  $("vlTxt").innerHTML = rows.length ? t.vlTxt(ready, rows.length, rows.length-ready) : esc(t.vlNone);
  $("vlStats").innerHTML = [
    {k:t.vlSt.rec, v:N(rows.length)},
    {k:t.vlSt.target, v:N(P().vltc)},
    {k:t.vlSt.ready, v:N(ready)},
    {k:t.vlSt.stuck, v:N(rows.length-ready)}
  ].map(x=>`<div class="st"><div class="k">${esc(x.k)}</div><div class="v">${esc(x.v)}</div></div>`).join("");

  if(!rows.length){ $("vlLad").innerHTML = `<div class="empty">${esc(t.vlNone)}</div>`; }
  else{
    const counts = GATES.map(g=>rows.filter(v=>v[g.k]).length);
    $("vlLad").innerHTML = GATES.map((g,i)=>{
      const c = counts[i], prev = i>0?counts[i-1]:null;
      const drop = prev!==null && prev>0 ? Math.round((1-c/prev)*100) : 0;
      const pc = Math.round(c/rows.length*100);
      return `<div class="row">
        <div><div class="nm">${esc(nm(g))}${drop>25?` <span style="color:var(--crit);font-size:11.5px;font-weight:700">−${drop}%</span>`:""}</div></div>
        <div class="rt"><div class="pc">${c}</div></div>
        <div class="bar"><span style="width:${pc}%"></span></div>
      </div>`;
    }).join("");
  }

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
  $("sgNum").style.color = !rows.length ? "var(--dim)" : pc>=90 ? "var(--good)" : pc>=70 ? "var(--warn)" : "var(--crit)";
  $("sgCap").textContent = t.sgCap;
  $("sgTxt").innerHTML = rows.length ? t.sgTxt(N(ack24), N(rows.length)) : esc(t.sgNone);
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
  if(demo){ demoFill(); render(); return; }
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

/* ---------- shell ---------- */
const ICON = {
  ms:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  emp:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 11 2 2 4-4"/>',
  vl:'<path d="M9 11l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2.5"/>',
  sg:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>'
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
  $("pkgSeg").innerHTML = PKGS.map(p=>
    `<button type="button" data-p="${p.id}" aria-pressed="${p.id===pkg}">${esc(nm(p))}</button>`).join("");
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
  $("demoBar").innerHTML = t.demoBar;
  document.querySelectorAll(".entry").forEach(el => el.hidden = demo);
  $("bDemo").classList.toggle("on", demo);
  $("bDemo").textContent = t.demoBtn;
  if(view==="ms")  renderMs();
  if(view==="emp") renderEmp();
  if(view==="vl")  renderVl();
  if(view==="sg")  renderSg();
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
   "ladH","ladS","vaH","vaS","vlistH","vlistS","sgaH","sgaS","sglH","sglS"]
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
  $("foot").innerHTML = t.foot.replace("{V}", VERSION);
  fillSelect("sg_cat", SG_CAT); fillSelect("sg_sev", SG_SEV);
  fillSelect("sg_ch", SG_CH);   fillSelect("sg_st", SG_ST);
  buildPkg(); buildNavs(); show();
}

/* ---------- auth ---------- */
$("lgLang").addEventListener("click", ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bLang").addEventListener("click",  ()=>{ lang = lang==="bn"?"en":"bn"; applyLang(); });
$("bDemo").addEventListener("click", async ()=>{ demo = !demo; await load(); });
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
  if(!isMgmt){ VIEWS.length = 3; }        // field staff do not see the safeguarding register
  $("login").hidden = true;
  $("app").hidden = false;
  ["co_by","vl_by","ed_by"].forEach(id=>{ if(!$(id).value) $(id).value = (prof&&prof.full_name) || user.email; });
  applyLang();
  await load();
}

/* ---------- boot ---------- */
(async function boot(){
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
