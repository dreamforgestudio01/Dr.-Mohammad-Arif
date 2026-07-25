/* Dr. Mohammad Arif Clinic - Main Application Script */

// ==================== 1. I18N PURE HINDI / ENGLISH DICTIONARY ====================
const TRANSLATIONS = {
  en: {
    navAbout: "About Doctor",
    navHours: "Timing & Location",
    navLiveQueueText: "Live Queue Status",
    portalBtnText: "My Live Ticket",
    adminDashboardBtnText: "Admin Dashboard",
    navBookCTAText: "Book Appointment",
    navSubtext: "General Physician • 21 Yrs Experience",
    heroBadgeText: "21+ Years of Trusted Medical Excellence in Deoria",
    heroHeadline: "Compassionate Care for Your Family's Health",
    heroSubheadline: "Expert General Physician services by Dr. Mohammad Arif (MBBS). Personalized diagnosis, preventative checkups, and compassionate care.",
    stat1Label: "Years Experience",
    stat2Label: "Google Rating (24 Reviews)",
    stat3Label: "Typical Visit Duration",
    heroPrimaryCTAText: "Book Appointment Now",
    heroSecondaryCTAText: "Check Live Queue Preview",
    heroLocationBadge: "Deoria, Uttar Pradesh",
    queueSectionBadge: "Real-Time Clinic Status",
    queueSectionHeading: "Live Token & Queue Status",
    queueSectionSubtext: "Check current patient being served and estimated wait time before arriving.",
    currentServingLabel: "Now In Consultation",
    estimatedWaitNewBooking: "Est. Wait for new token: ~25 mins",
    queueBatchHeader: "Showing Queue Batches (1 – 5)",
    queueAutoRefreshText: "Auto-updated live",
    aboutBadge: "About the Physician",
    aboutTitle: "Dr. Mohammad Arif — MBBS",
    aboutSubTitle: "Senior General Physician • 21 Years Clinical Experience",
    aboutBioText: "Serving the people of Deoria and surrounding regions for over two decades, Dr. Mohammad Arif provides expert diagnostic, therapeutic, and preventative primary care services.",
    qualTitle: "Medical Qualifications",
    qualSub: "MBBS Degree with advanced clinical training in General Medicine.",
    expTitle: "21+ Years Experience",
    expSub: "Over 50,000+ patient consultations delivered with empathy.",
    googleCardTitle: "Google Reviews",
    googleCardSub: "Verified Patient Feedback",
    googleCardCount: "Based on 24 reviews",
    reviewQuote1: '"Dr. Arif is very soft spoken and diagnose accurate medicine. Very trustworthy doctor in Deoria."',
    reviewQuote2: '"21 years experience shows clearly. Clean clinic near BRD Inter College."',
    bookingSectionBadge: "Instant Consultation Booking",
    bookingSectionTitle: "Book Your Clinic Appointment",
    bookingSectionSub: "Fill your details below to generate your official token number and live e-ticket receipt.",
    labelPatientName: "Patient Full Name *",
    labelPatientAge: "Patient Age (Years) *",
    labelPatientPhone: "Mobile Number *",
    feeNoticeTitle: "Consultation Fee: ₹300",
    feeNoticeSub: "Includes complete diagnosis & physical examination.",
    bookingSubmitBtnText: "Proceed to Payment & Confirm Token",
    galleryBadge: "Clinic Infrastructure",
    galleryTitle: "Clinic Interior & Consultation Facility",
    gallerySub: "Hygienic, comfortable environment designed for patient safety and peace of mind.",
    hoursSectionBadge: "Clinic Timetable",
    hoursSectionTitle: "Working Hours & Schedule",
    mapSectionBadge: "Location & Navigation",
    mapSectionTitle: "Find Clinic in Deoria",
    fullAddressLabel: "Exact Address",
    fullAddressText: "Srishti Medical Store, near B.R.D. Inter College, New Colony, Deoria, Uttar Pradesh – 274001",
    googleMapsBtnText: "Tap to see directions",
    loginModalTitle: "Sign In with Mobile Number",
    loginModalSub: "Enter your 10-digit mobile number to access your ticket or admin portal.",
    labelLoginPhone: "Mobile Number (10 digits)",
    adminNoticeText: "* Admin login: 9026465009",
    loginSubmitBtnText: "Continue",
    paymentModalTitle: "Razorpay / UPI Secure Payment",
    paymentModalSub: "Dr. Mohammad Arif Clinic Token Fee",
    paymentAmountLabel: "Total Amount Due",
    upiTextNotice: "Scan via GPay / PhonePe / Paytm or Click Pay below",
    confirmPaymentBtnText: "Complete Payment & Get Ticket",
    receiptModalTitle: "Digital Appointment Boarding Pass",
    ticketStatusWaiting: "Waiting in Queue",
    ticketStatusNext: "You're Next!",
    ticketStatusConsultation: "In Consultation",
    ticketStatusCompleted: "Completed",
    ticketTokenLabel: "Your Token Number",
    tLabelName: "Patient Name",
    tLabelAge: "Age / Gender",
    tLabelPhone: "Mobile Number",
    tLabelPayment: "Payment Status",
    printBtnText: "Print / Download Ticket",
    adminHeaderSub: "Dr. Mohammad Arif Clinic • Live Queue Controller",
    adminNextPatientBtnText: "NEXT PATIENT (अगला मरीज़)",
    tabQueueLabel: "Today's Queue",
    tabTimetableLabel: "Working Hours Editor",
    tabRecordsLabel: "Patient Records & Export",
    adminStat1Title: "Total Booked Today",
    adminStat2Title: "Currently Serving Token",
    adminStat3Title: "Waiting Patients",
    adminStat4Title: "Avg Consultation Duration",
    queueTableTitle: "Today's Live Queue",
    addWalkInBtnText: "+ Add Walk-in Patient",
    timetableTitle: "Weekly Clinic Schedule & Consultation Controls",
    labelAvgDurationSetting: "Average Consultation Duration (Minutes)",
    exportCsvBtnText: "Export to CSV",
    copyrightText: "© 2026 Dr. Mohammad Arif MBBS Clinic. All rights reserved."
  },
  hi: {
    navAbout: "डॉक्टर के बारे में",
    navHours: "समय एवं स्थान",
    navLiveQueueText: "लाइव टोकन स्थिति",
    portalBtnText: "मेरी लाइव रसीद",
    adminDashboardBtnText: "प्रबंधक डैशबोर्ड",
    navBookCTAText: "अपॉइंटमेंट बुक करें",
    navSubtext: "सामान्य चिकित्सक • 21 वर्षों का अनुभव",
    heroBadgeText: "देवरिया में 21+ वर्षों की समर्पित एवं विश्वसनीय स्वास्थ्य सेवा",
    heroHeadline: "आपके परिवार के स्वास्थ्य की करुणामयी देखरेख",
    heroSubheadline: "डॉ. मोहम्मद आरिफ़ (MBBS) द्वारा विशेषज्ञ प्राथमिक चिकित्सा, व्यक्तिगत निदान एवं स्वास्थ्य परामर्श।",
    stat1Label: "वर्षों का अनुभव",
    stat2Label: "गूगल रेटिंग (24 समीक्षाएं)",
    stat3Label: "परामर्श की समय अवधि",
    heroPrimaryCTAText: "अभी अपॉइंटमेंट बुक करें",
    heroSecondaryCTAText: "लाइव टोकन स्थिति देखें",
    heroLocationBadge: "देवरिया, उत्तर प्रदेश",
    queueSectionBadge: "वास्तविक समय स्थिति",
    queueSectionHeading: "लाइव टोकन एवं प्रतीक्षा स्थिति",
    queueSectionSubtext: "क्लीनिक आने से पूर्व वर्तमान में देखे जा रहे मरीज़ का टोकन एवं अनुमानित समय देखें।",
    currentServingLabel: "वर्तमान में परामर्श जारी",
    estimatedWaitNewBooking: "नए टोकन हेतु अनुमानित प्रतीक्षा: ~25 मिनट",
    queueBatchHeader: "टोकन सूची प्रदर्शित (1 – 5)",
    queueAutoRefreshText: "लाइव अपडेट जारी",
    aboutBadge: "चिकित्सक परिचय",
    aboutTitle: "डॉ. मोहम्मद आरिफ़ — MBBS",
    aboutSubTitle: "वरिष्ठ जनरल फिजिशियन • 21 वर्षों का नैदानिक अनुभव",
    aboutBioText: "पिछले दो दशकों से अधिक समय से देवरिया एवं आसपास के क्षेत्रों के लोगों की सेवा करते हुए, डॉ. मोहम्मद आरिफ़ विशेषज्ञ प्राथमिक चिकित्सा प्रदान करते हैं।",
    qualTitle: "चिकित्सा योग्यता",
    qualSub: "सामान्य चिकित्सा में उन्नत नैदानिक प्रशिक्षण के साथ एमबीबीएस डिग्री।",
    expTitle: "21+ वर्षों का अनुभव",
    expSub: "50,000 से अधिक मरीज़ों को सहानुभूतिपूर्ण चिकित्सा परामर्श।",
    googleCardTitle: "गूगल समीक्षाएं",
    googleCardSub: "सत्यापित मरीज़ों की प्रतिक्रियाएँ",
    googleCardCount: "24 समीक्षाओं के आधार पर",
    reviewQuote1: '"डॉ. आरिफ़ बहुत ही विनम्र स्वभाव के हैं और सटीक दवा देते हैं। देवरिया में बेहद विश्वसनीय डॉक्टर।"',
    reviewQuote2: '"21 साल का अनुभव स्पष्ट रूप से दिखता है। बीआरडी इंटर कॉलेज के पास साफ़-सुथरा क्लीनिक।"',
    bookingSectionBadge: "त्वरित अपॉइंटमेंट बुकिंग",
    bookingSectionTitle: "क्लीनिक अपॉइंटमेंट बुक करें",
    bookingSectionSub: "अपनी डिजिटल टोकन रसीद प्राप्त करने के लिए नीचे अपना विवरण भरें।",
    labelPatientName: "मरीज़ का पूरा नाम *",
    labelPatientAge: "मरीज़ की आयु (वर्षों में) *",
    labelPatientPhone: "मोबाइल नंबर *",
    feeNoticeTitle: "परामर्श शुल्क: ₹300",
    feeNoticeSub: "संपूर्ण शारीरिक जांच एवं दवा परामर्श शामिल।",
    bookingSubmitBtnText: "भुगतान करें और टोकन प्राप्त करें",
    galleryBadge: "क्लीनिक सुविधाएँ",
    galleryTitle: "क्लीनिक का आंतरिक परिसर एवं परामर्श कक्ष",
    gallerySub: "मरीज़ों की सुरक्षा और सुविधा के लिए स्वच्छ एवं आरामदायक माहौल।",
    hoursSectionBadge: "समय-सारणी",
    hoursSectionTitle: "क्लीनिक खुलने का समय एवं दिन",
    mapSectionBadge: "स्थान एवं मार्ग",
    mapSectionTitle: "देवरिया में क्लीनिक का पता",
    fullAddressLabel: "सटीक पता",
    fullAddressText: "सृष्टि मेडिकल स्टोर, बी.आर.डी. इंटर कॉलेज के पास, न्यू कॉलोनी, देवरिया, उत्तर प्रदेश – 274001",
    googleMapsBtnText: "दिशा देखने के लिए टैप करें",
    loginModalTitle: "मोबाइल नंबर से साइन इन करें",
    loginModalSub: "अपनी रसीद या प्रबंधक पोर्टल तक पहुँचने के लिए 10-अंकों का मोबाइल नंबर दर्ज करें।",
    labelLoginPhone: "मोबाइल नंबर (10 अंक)",
    adminNoticeText: "* प्रबंधक लॉग-इन: 9026465009",
    loginSubmitBtnText: "आगे बढ़ें",
    paymentModalTitle: "सुरक्षित ऑनलाइन भुगतान",
    paymentModalSub: "डॉ. मोहम्मद आरिफ़ क्लीनिक टोकन शुल्क",
    paymentAmountLabel: "कुल देय राशि",
    upiTextNotice: "गूगल पे / फोनपे / पेटीएम द्वारा स्कैन करें या नीचे क्लिक करें",
    confirmPaymentBtnText: "भुगतान पूर्ण करें और टोकन प्राप्त करें",
    receiptModalTitle: "डिजिटल अपॉइंटमेंट टोकन रसीद",
    ticketStatusWaiting: "प्रतीक्षा सूची में",
    ticketStatusNext: "आपकी बारी आने वाली है!",
    ticketStatusConsultation: "परामर्श कक्ष में",
    ticketStatusCompleted: "परामर्श पूर्ण हुआ",
    ticketTokenLabel: "आपका टोकन नंबर",
    tLabelName: "मरीज़ का नाम",
    tLabelAge: "आयु / लिंग",
    tLabelPhone: "मोबाइल नंबर",
    tLabelPayment: "भुगतान स्थिति",
    printBtnText: "रसीद प्रिंट / डाउनलोड करें",
    adminHeaderSub: "डॉ. मोहम्मद आरिफ़ क्लीनिक • लाइव कतार प्रबंधक",
    adminNextPatientBtnText: "अगला मरीज़ (Next Patient)",
    tabQueueLabel: "आज की कतार",
    tabTimetableLabel: "समय-सारणी संपादक",
    tabRecordsLabel: "मरीज़ों का रिकॉर्ड एवं एक्सपोर्ट",
    adminStat1Title: "आज के कुल बुक किए गए मरीज़",
    adminStat2Title: "वर्तमान में परामर्श प्राप्त टोकन",
    adminStat3Title: "प्रतीक्षारत मरीज़",
    adminStat4Title: "औसत परामर्श समय",
    queueTableTitle: "आज की लाइव कतार",
    addWalkInBtnText: "+ वॉक्-इन मरीज़ जोड़ें",
    timetableTitle: "साप्ताहिक समय-सारणी एवं परामर्श नियंत्रण",
    labelAvgDurationSetting: "औसत परामर्श अवधि (मिनट)",
    exportCsvBtnText: "डेटा एक्सपोर्ट (CSV)",
    copyrightText: "© 2026 डॉ. मोहम्मद आरिफ़ (MBBS) क्लीनिक। सर्वाधिकार सुरक्षित।"
  }
};

// ==================== 2. INITIAL STATE & LOCALSTORAGE ====================
const ADMIN_PHONE = "9026465009";

const DEFAULT_TIMETABLE = [
  { day: "Sunday", dayHi: "रविवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Monday", dayHi: "सोमवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Tuesday", dayHi: "मंगलवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Wednesday", dayHi: "बुधवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Thursday", dayHi: "गुरुवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Friday", dayHi: "शुक्रवार", open: "09:00 AM", close: "08:00 PM", active: true },
  { day: "Saturday", dayHi: "शनिवार", open: "Closed", close: "Closed", active: false } // Saturday Closed based on real data
];

const DEFAULT_QUEUE = [
  { token: 1, name: "Ramesh Kumar", age: 45, phone: "9876543210", status: "Completed", time: "09:15 AM", date: "2026-07-25" },
  { token: 2, name: "Sunita Devi", age: 52, phone: "9812345678", status: "Completed", time: "09:40 AM", date: "2026-07-25" },
  { token: 3, name: "Vikas Sharma", age: 29, phone: "9988776655", status: "In Consultation", time: "10:05 AM", date: "2026-07-25" },
  { token: 4, name: "Pooja Verma", age: 34, phone: "9123456789", status: "Waiting", time: "10:30 AM", date: "2026-07-25" },
  { token: 5, name: "Anil Gupta", age: 41, phone: "9765432109", status: "Waiting", time: "10:55 AM", date: "2026-07-25" }
];

let appState = {
  lang: localStorage.getItem("clinic_lang") || "en",
  userPhone: localStorage.getItem("clinic_user_phone") || null,
  userRole: localStorage.getItem("clinic_user_role") || "public", // 'admin', 'patient', 'public'
  queue: JSON.parse(localStorage.getItem("clinic_queue")) || DEFAULT_QUEUE,
  timetable: JSON.parse(localStorage.getItem("clinic_timetable")) || DEFAULT_TIMETABLE,
  avgDuration: parseInt(localStorage.getItem("clinic_avg_duration") || "12"),
  currentPatientBooking: null
};

// Broadcast Channel for Realtime Multi-tab sync
const broadcastChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("clinic_sync_channel") : null;

function saveAppState() {
  localStorage.setItem("clinic_lang", appState.lang);
  if (appState.userPhone) localStorage.setItem("clinic_user_phone", appState.userPhone);
  else localStorage.removeItem("clinic_user_phone");
  
  localStorage.setItem("clinic_user_role", appState.userRole);
  localStorage.setItem("clinic_queue", JSON.stringify(appState.queue));
  localStorage.setItem("clinic_timetable", JSON.stringify(appState.timetable));
  localStorage.setItem("clinic_avg_duration", appState.avgDuration.toString());

  // Broadcast sync event to all open tabs
  if (broadcastChannel) {
    broadcastChannel.postMessage({ type: "STATE_UPDATED", timestamp: Date.now() });
  }
}

// ==================== 3. I18N DOM UPDATER ====================
function updateLanguageUI() {
  const dict = TRANSLATIONS[appState.lang];
  
  // Update all elements with matching IDs
  Object.keys(dict).forEach((key) => {
    const el = document.getElementById(key);
    if (el) {
      if (el.tagName === "INPUT" && el.type === "placeholder") {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Language Header Label
  const langLabel = document.getElementById("currentLangLabel");
  if (langLabel) {
    langLabel.textContent = appState.lang === "hi" ? "भाषा: हिंदी" : "Language: English";
  }

  // Render dynamic components
  renderTimetableWidget();
  renderPublicQueueGrid();
  renderAdminQueueTable();
  renderAdminTimetableEditor();
  renderAdminRecordsTable();
  updateTicketDetails();
  
  // Refresh Lucide Icons
  if (window.lucide) window.lucide.createIcons();
}

// ==================== 4. QUEUE COMPUTATION LOGIC ====================
function getCurrentServingToken() {
  const serving = appState.queue.find((q) => q.status === "In Consultation");
  return serving ? serving.token : appState.queue.find((q) => q.status === "Waiting")?.token || 1;
}

function getNextAvailableToken() {
  if (appState.queue.length === 0) return 1;
  const maxToken = Math.max(...appState.queue.map((q) => q.token));
  return maxToken + 1;
}

function getEstimatedTimeForToken(tokenNumber) {
  const servingToken = getCurrentServingToken();
  const waitingAhead = Math.max(0, tokenNumber - servingToken);
  const minutes = waitingAhead * appState.avgDuration;

  // Base calculation from 09:30 AM
  const now = new Date();
  const estDate = new Date(now.getTime() + minutes * 60000);
  let hours = estDate.getHours();
  const mins = estDate.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const formattedMins = mins < 10 ? `0${mins}` : mins;

  return `~ ${hours}:${formattedMins} ${ampm}`;
}

// ==================== 5. RENDER FUNCTIONS ====================
function renderPublicQueueGrid() {
  const grid = document.getElementById("publicQueueGrid");
  const currentTokenDisplay = document.getElementById("currentServingTokenDisplay");
  const currentPatientName = document.getElementById("currentServingPatientName");
  const estimatedWaitNew = document.getElementById("estimatedWaitNewBooking");
  const nextTokenBadge = document.getElementById("nextAvailableTokenNumber");

  const servingPatient = appState.queue.find((q) => q.status === "In Consultation");
  const currentToken = servingPatient ? servingPatient.token : 1;

  if (currentTokenDisplay) currentTokenDisplay.textContent = `#${currentToken < 10 ? '0' + currentToken : currentToken}`;
  if (currentPatientName) currentPatientName.textContent = servingPatient ? servingPatient.name : (appState.lang === 'hi' ? 'कोई नहीं' : 'None');
  
  const waitingCount = appState.queue.filter((q) => q.status === "Waiting").length;
  const estWaitMins = waitingCount * appState.avgDuration;
  if (estimatedWaitNew) {
    estimatedWaitNew.textContent = appState.lang === 'hi' 
      ? `नए टोकन हेतु अनुमानित प्रतीक्षा: ~${estWaitMins} मिनट`
      : `Est. Wait for new token: ~${estWaitMins} mins`;
  }

  const nextTok = getNextAvailableToken();
  if (nextTokenBadge) nextTokenBadge.textContent = `#${nextTok < 10 ? '0' + nextTok : nextTok}`;

  // Batch rendering 1-5
  if (!grid) return;
  grid.innerHTML = "";

  appState.queue.slice(0, 5).forEach((item) => {
    let statusBg = "bg-slate-800 border-slate-700 text-slate-300";
    let statusBadgeText = TRANSLATIONS[appState.lang].ticketStatusWaiting;

    if (item.status === "Completed") {
      statusBg = "bg-slate-900/60 border-slate-800 text-slate-500 opacity-60";
      statusBadgeText = TRANSLATIONS[appState.lang].ticketStatusCompleted;
    } else if (item.status === "In Consultation") {
      statusBg = "bg-gradient-to-r from-teal-900 to-slate-900 border-teal-500/80 text-white shadow-lg shadow-teal-500/20 ring-1 ring-teal-500";
      statusBadgeText = TRANSLATIONS[appState.lang].ticketStatusConsultation;
    }

    const card = document.createElement("div");
    card.className = `p-4 rounded-2xl border ${statusBg} transition space-y-2 relative overflow-hidden`;

    const tokenFormatted = item.token < 10 ? `0${item.token}` : item.token;

    card.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-mono text-xl font-black ${item.status === 'In Consultation' ? 'text-teal-400' : 'text-slate-400'}">#${tokenFormatted}</span>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${item.status === 'In Consultation' ? 'bg-teal-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-slate-400'}">${statusBadgeText}</span>
      </div>
      <div class="font-bold text-sm truncate">${item.name}</div>
      <div class="text-[11px] text-slate-400 flex items-center gap-1">
        <i data-lucide="clock" class="w-3 h-3 text-teal-400"></i>
        <span>Est: ${getEstimatedTimeForToken(item.token)}</span>
      </div>
    `;

    grid.appendChild(card);
  });

  if (window.lucide) window.lucide.createIcons();
}

function renderTimetableWidget() {
  const container = document.getElementById("workingHoursList");
  if (!container) return;

  container.innerHTML = "";

  appState.timetable.forEach((item) => {
    const isToday = new Date().toLocaleDateString("en-US", { weekday: "long" }) === item.day;
    const dayText = appState.lang === "hi" ? item.dayHi : item.day;
    const timeText = item.active ? `${item.open} – ${item.close}` : (appState.lang === "hi" ? "बंद (Closed)" : "Closed");

    const row = document.createElement("div");
    row.className = `flex items-center justify-between p-3 rounded-xl transition ${isToday ? 'bg-teal-950/80 border border-teal-500/50 text-white font-bold' : 'text-slate-300'}`;

    row.innerHTML = `
      <div class="flex items-center gap-2">
        ${isToday ? '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>' : ''}
        <span class="text-xs ${isToday ? 'text-teal-300 font-bold' : 'font-medium'}">${dayText} ${isToday ? (appState.lang === 'hi' ? '(आज)' : '(Today)') : ''}</span>
      </div>
      <span class="text-xs font-mono ${item.active ? 'text-emerald-400' : 'text-rose-400'}">${timeText}</span>
    `;

    container.appendChild(row);
  });
}

function renderAdminQueueTable() {
  const tbody = document.getElementById("adminQueueTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  appState.queue.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.className = item.status === "In Consultation" ? "bg-teal-950/50 text-teal-200 font-bold" : "hover:bg-slate-800/40 text-slate-300";

    let statusPill = `<span class="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded text-[10px] font-semibold">${item.status}</span>`;
    if (item.status === "Completed") {
      statusPill = `<span class="bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px]">${item.status}</span>`;
    } else if (item.status === "In Consultation") {
      statusPill = `<span class="bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded text-[10px] font-bold animate-pulse">In Consultation</span>`;
    }

    tr.innerHTML = `
      <td class="p-3 font-mono font-bold text-teal-400">#${item.token < 10 ? '0' + item.token : item.token}</td>
      <td class="p-3 font-bold">${item.name}</td>
      <td class="p-3">${item.age} Yrs</td>
      <td class="p-3 font-mono text-slate-400">${item.phone}</td>
      <td class="p-3">${statusPill}</td>
      <td class="p-3 flex items-center gap-2">
        ${item.status === "Waiting" ? `<button onclick="markPatientStatus(${item.token}, 'In Consultation')" class="bg-teal-600 hover:bg-teal-500 text-white px-2 py-1 rounded text-[10px] font-bold">Call Now</button>` : ''}
        ${item.status !== "Completed" ? `<button onclick="markPatientStatus(${item.token}, 'Completed')" class="bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-1 rounded text-[10px] font-bold">Done</button>` : ''}
        <button onclick="removePatientFromQueue(${item.token})" class="bg-rose-900/60 hover:bg-rose-800 text-rose-300 px-2 py-1 rounded text-[10px]">Remove</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  // Update Stats
  const statTotal = document.getElementById("adminStatTotal");
  const statServing = document.getElementById("adminStatServing");
  const statWaiting = document.getElementById("adminStatWaiting");
  const statAvg = document.getElementById("adminStatAvgDuration");

  if (statTotal) statTotal.textContent = appState.queue.length.toString();
  if (statServing) {
    const serving = appState.queue.find((q) => q.status === "In Consultation");
    statServing.textContent = serving ? `#0${serving.token}` : "#--";
  }
  if (statWaiting) statWaiting.textContent = appState.queue.filter((q) => q.status === "Waiting").length.toString();
  if (statAvg) statAvg.textContent = `${appState.avgDuration} mins`;
}

function renderAdminTimetableEditor() {
  const container = document.getElementById("timetableEditorList");
  if (!container) return;

  container.innerHTML = "";

  appState.timetable.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs";

    card.innerHTML = `
      <div class="flex items-center gap-3">
        <label class="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" ${item.active ? 'checked' : ''} onchange="toggleDayActive(${idx})" class="sr-only peer">
          <div class="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-600"></div>
        </label>
        <span class="font-bold text-white">${appState.lang === 'hi' ? item.dayHi : item.day}</span>
      </div>

      <div class="flex items-center gap-2">
        <input type="text" value="${item.open}" ${!item.active ? 'disabled' : ''} onchange="updateDayHours(${idx}, 'open', this.value)" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-white text-center font-mono w-24 outline-none" />
        <span class="text-slate-500">to</span>
        <input type="text" value="${item.close}" ${!item.active ? 'disabled' : ''} onchange="updateDayHours(${idx}, 'close', this.value)" class="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-white text-center font-mono w-24 outline-none" />
      </div>
    `;

    container.appendChild(card);
  });
}

function renderAdminRecordsTable(searchQuery = "") {
  const tbody = document.getElementById("adminRecordsTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  const filtered = appState.queue.filter((q) => 
    q.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    q.phone.includes(searchQuery)
  );

  filtered.forEach((item) => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-800/40 text-slate-300";

    tr.innerHTML = `
      <td class="p-3 font-mono text-slate-400">${item.date || '2026-07-25'}</td>
      <td class="p-3 font-mono font-bold text-teal-400">#0${item.token}</td>
      <td class="p-3 font-bold">${item.name}</td>
      <td class="p-3 font-mono">${item.phone}</td>
      <td class="p-3"><span class="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-300">${item.status}</span></td>
    `;

    tbody.appendChild(tr);
  });
}

function updateTicketDetails() {
  if (!appState.currentPatientBooking) return;

  const b = appState.currentPatientBooking;
  const itemInQueue = appState.queue.find((q) => q.token === b.token) || b;

  const tValName = document.getElementById("tValName");
  const tValAge = document.getElementById("tValAge");
  const tValPhone = document.getElementById("tValPhone");
  const ticketTokenValue = document.getElementById("ticketTokenValue");
  const ticketEstTimeDisplay = document.getElementById("ticketEstTimeDisplay");
  const ticketStatusText = document.getElementById("ticketStatusText");
  const ticketStatusPill = document.getElementById("ticketStatusPill");
  const ticketBarcodeText = document.getElementById("ticketBarcodeText");
  const activeTokenBadge = document.getElementById("activeTokenBadge");

  if (tValName) tValName.textContent = itemInQueue.name;
  if (tValAge) tValAge.textContent = `${itemInQueue.age} Yrs`;
  if (tValPhone) tValPhone.textContent = itemInQueue.phone;
  if (ticketTokenValue) ticketTokenValue.textContent = `#${itemInQueue.token < 10 ? '0' + itemInQueue.token : itemInQueue.token}`;
  if (activeTokenBadge) activeTokenBadge.textContent = `#${itemInQueue.token < 10 ? '0' + itemInQueue.token : itemInQueue.token}`;
  if (ticketBarcodeText) ticketBarcodeText.textContent = `TKN-2026-ARIF-${itemInQueue.token < 10 ? '0' + itemInQueue.token : itemInQueue.token}`;
  if (ticketEstTimeDisplay) ticketEstTimeDisplay.textContent = `Est. Time: ${getEstimatedTimeForToken(itemInQueue.token)}`;

  if (ticketStatusText && ticketStatusPill) {
    if (itemInQueue.status === "Waiting") {
      ticketStatusText.textContent = TRANSLATIONS[appState.lang].ticketStatusWaiting;
      ticketStatusPill.className = "bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5";
    } else if (itemInQueue.status === "In Consultation") {
      ticketStatusText.textContent = TRANSLATIONS[appState.lang].ticketStatusConsultation;
      ticketStatusPill.className = "bg-emerald-100 text-emerald-900 border border-emerald-400 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse";
    } else if (itemInQueue.status === "Completed") {
      ticketStatusText.textContent = TRANSLATIONS[appState.lang].ticketStatusCompleted;
      ticketStatusPill.className = "bg-slate-200 text-slate-700 border border-slate-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5";
    }
  }
}

// ==================== 6. ADMIN CONTROL ACTIONS ====================
window.markPatientStatus = function(token, newStatus) {
  appState.queue = appState.queue.map((q) => q.token === token ? { ...q, status: newStatus } : q);
  saveAppState();
  updateLanguageUI();
};

window.removePatientFromQueue = function(token) {
  appState.queue = appState.queue.filter((q) => q.token !== token);
  saveAppState();
  updateLanguageUI();
};

window.toggleDayActive = function(idx) {
  appState.timetable[idx].active = !appState.timetable[idx].active;
  saveAppState();
  updateLanguageUI();
};

window.updateDayHours = function(idx, field, val) {
  appState.timetable[idx][field] = val;
  saveAppState();
  updateLanguageUI();
};

// "NEXT PATIENT" Main Trigger
function handleNextPatient() {
  const currentServing = appState.queue.find((q) => q.status === "In Consultation");
  
  if (currentServing) {
    currentServing.status = "Completed";
  }

  const nextWaiting = appState.queue.find((q) => q.status === "Waiting");
  if (nextWaiting) {
    nextWaiting.status = "In Consultation";
  }

  saveAppState();
  updateLanguageUI();
}

// ==================== 7. EVENT LISTENERS & AUTH ====================
function initEventListeners() {
  // Language Switcher Modal & Triggers
  const langToggleBtn = document.getElementById("langToggleBtn");
  const langModal = document.getElementById("langModal");
  const selectHindiBtn = document.getElementById("selectHindiBtn");
  const selectEnglishBtn = document.getElementById("selectEnglishBtn");

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      langModal.classList.remove("hidden");
      langModal.classList.add("flex");
    });
  }

  if (selectHindiBtn) {
    selectHindiBtn.addEventListener("click", () => {
      appState.lang = "hi";
      saveAppState();
      updateLanguageUI();
      langModal.classList.add("hidden");
      langModal.classList.remove("flex");
    });
  }

  if (selectEnglishBtn) {
    selectEnglishBtn.addEventListener("click", () => {
      appState.lang = "en";
      saveAppState();
      updateLanguageUI();
      langModal.classList.add("hidden");
      langModal.classList.remove("flex");
    });
  }

  // Auth & Single Login Screen Logic
  const authHeaderBtn = document.getElementById("authHeaderBtn");
  const loginModal = document.getElementById("loginModal");
  const closeLoginModal = document.getElementById("closeLoginModal");
  const loginForm = document.getElementById("loginForm");
  const loginPhoneInput = document.getElementById("loginPhoneInput");

  if (authHeaderBtn) {
    authHeaderBtn.addEventListener("click", () => {
      if (appState.userPhone) {
        // Logout
        appState.userPhone = null;
        appState.userRole = "public";
        appState.currentPatientBooking = null;
        saveAppState();
        updateRoleBadgeUI();
        updateLanguageUI();
      } else {
        loginModal.classList.remove("hidden");
        loginModal.classList.add("flex");
      }
    });
  }

  if (closeLoginModal) {
    closeLoginModal.addEventListener("click", () => {
      loginModal.classList.add("hidden");
      loginModal.classList.remove("flex");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = loginPhoneInput.value.trim();
      if (phone.length === 10) {
        appState.userPhone = phone;
        if (phone === ADMIN_PHONE) {
          appState.userRole = "admin";
          openAdminModalView();
        } else {
          appState.userRole = "patient";
          // Pre-fill booking phone input
          const patientPhoneInput = document.getElementById("patientPhoneInput");
          if (patientPhoneInput) patientPhoneInput.value = phone;
        }

        saveAppState();
        updateRoleBadgeUI();
        loginModal.classList.add("hidden");
        loginModal.classList.remove("flex");

        // Ask Language if first time
        if (!localStorage.getItem("clinic_lang")) {
          langModal.classList.remove("hidden");
          langModal.classList.add("flex");
        }
      }
    });
  }

  // Booking Form Submission -> Open Payment Step
  const bookingForm = document.getElementById("bookingForm");
  const paymentModal = document.getElementById("paymentModal");
  const closePaymentModal = document.getElementById("closePaymentModal");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      paymentModal.classList.remove("hidden");
      paymentModal.classList.add("flex");
    });
  }

  if (closePaymentModal) {
    closePaymentModal.addEventListener("click", () => {
      paymentModal.classList.add("hidden");
      paymentModal.classList.remove("flex");
    });
  }

  // Payment Confirmation -> Generate Receipt & Token
  const confirmPaymentBtn = document.getElementById("confirmPaymentBtn");
  const receiptModal = document.getElementById("receiptModal");

  if (confirmPaymentBtn) {
    confirmPaymentBtn.addEventListener("click", () => {
      const name = document.getElementById("patientNameInput").value.trim() || "Patient";
      const age = parseInt(document.getElementById("patientAgeInput").value) || 30;
      const phone = document.getElementById("patientPhoneInput").value.trim() || "9876543210";

      const newToken = getNextAvailableToken();
      const newEntry = {
        token: newToken,
        name: name,
        age: age,
        phone: phone,
        status: "Waiting",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split("T")[0]
      };

      appState.queue.push(newEntry);
      appState.currentPatientBooking = newEntry;
      appState.userPhone = phone;
      appState.userRole = "patient";

      saveAppState();
      updateRoleBadgeUI();
      updateLanguageUI();

      paymentModal.classList.add("hidden");
      paymentModal.classList.remove("flex");

      // Confetti Celebration
      if (window.confetti) {
        window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }

      // Open Receipt Modal
      receiptModal.classList.remove("hidden");
      receiptModal.classList.add("flex");
    });
  }

  // Receipt Modal Close & Portal Trigger
  const closeReceiptModal = document.getElementById("closeReceiptModal");
  const openPatientPortalBtn = document.getElementById("openPatientPortalBtn");

  if (closeReceiptModal) {
    closeReceiptModal.addEventListener("click", () => {
      receiptModal.classList.add("hidden");
      receiptModal.classList.remove("flex");
    });
  }

  if (openPatientPortalBtn) {
    openPatientPortalBtn.addEventListener("click", () => {
      updateTicketDetails();
      receiptModal.classList.remove("hidden");
      receiptModal.classList.add("flex");
    });
  }

  // Print Receipt
  const printReceiptBtn = document.getElementById("printReceiptBtn");
  if (printReceiptBtn) {
    printReceiptBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Admin Dashboard Triggers
  const openAdminDashboardBtn = document.getElementById("openAdminDashboardBtn");
  const adminModal = document.getElementById("adminModal");
  const closeAdminModal = document.getElementById("closeAdminModal");
  const adminNextPatientBtn = document.getElementById("adminNextPatientBtn");

  if (openAdminDashboardBtn) {
    openAdminDashboardBtn.addEventListener("click", openAdminModalView);
  }

  if (closeAdminModal) {
    closeAdminModal.addEventListener("click", () => {
      adminModal.classList.add("hidden");
      adminModal.classList.remove("flex");
    });
  }

  if (adminNextPatientBtn) {
    adminNextPatientBtn.addEventListener("click", handleNextPatient);
  }

  // Admin Sidebar Tabs
  const tabQueueBtn = document.getElementById("tabQueueBtn");
  const tabTimetableBtn = document.getElementById("tabTimetableBtn");
  const tabRecordsBtn = document.getElementById("tabRecordsBtn");

  const tabContentQueue = document.getElementById("tabContentQueue");
  const tabContentTimetable = document.getElementById("tabContentTimetable");
  const tabContentRecords = document.getElementById("tabContentRecords");

  if (tabQueueBtn) {
    tabQueueBtn.addEventListener("click", () => {
      tabContentQueue.classList.remove("hidden");
      tabContentTimetable.classList.add("hidden");
      tabContentRecords.classList.add("hidden");

      tabQueueBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold bg-teal-600 text-white flex items-center gap-2.5 transition";
      tabTimetableBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
      tabRecordsBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
    });
  }

  if (tabTimetableBtn) {
    tabTimetableBtn.addEventListener("click", () => {
      tabContentQueue.classList.add("hidden");
      tabContentTimetable.classList.remove("hidden");
      tabContentRecords.classList.add("hidden");

      tabTimetableBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold bg-teal-600 text-white flex items-center gap-2.5 transition";
      tabQueueBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
      tabRecordsBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
    });
  }

  if (tabRecordsBtn) {
    tabRecordsBtn.addEventListener("click", () => {
      tabContentQueue.classList.add("hidden");
      tabContentTimetable.classList.add("hidden");
      tabContentRecords.classList.remove("hidden");

      tabRecordsBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold bg-teal-600 text-white flex items-center gap-2.5 transition";
      tabQueueBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
      tabTimetableBtn.className = "w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white flex items-center gap-2.5 transition";
    });
  }

  // Avg Duration Slider
  const avgDurationSlider = document.getElementById("avgDurationSlider");
  const avgDurationValueDisplay = document.getElementById("avgDurationSliderValue");
  if (avgDurationSlider) {
    avgDurationSlider.addEventListener("input", (e) => {
      appState.avgDuration = parseInt(e.target.value);
      if (avgDurationValueDisplay) avgDurationValueDisplay.textContent = `${appState.avgDuration} mins`;
      saveAppState();
      updateLanguageUI();
    });
  }

  // Walk-in Patient Modal Trigger
  const addWalkInBtn = document.getElementById("addWalkInBtn");
  if (addWalkInBtn) {
    addWalkInBtn.addEventListener("click", () => {
      const walkInName = prompt("Enter Walk-in Patient Name:");
      if (walkInName) {
        const newToken = getNextAvailableToken();
        appState.queue.push({
          token: newToken,
          name: walkInName,
          age: 30,
          phone: "Walk-in",
          status: "Waiting",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          date: new Date().toISOString().split("T")[0]
        });
        saveAppState();
        updateLanguageUI();
      }
    });
  }

  // CSV Export Button
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", exportQueueToCSV);
  }

  // Search Filter
  const recordSearchInput = document.getElementById("recordSearchInput");
  if (recordSearchInput) {
    recordSearchInput.addEventListener("input", (e) => {
      renderAdminRecordsTable(e.target.value);
    });
  }

  // Realtime multi-tab Sync listener
  if (broadcastChannel) {
    broadcastChannel.onmessage = (event) => {
      if (event.data && event.data.type === "STATE_UPDATED") {
        appState.queue = JSON.parse(localStorage.getItem("clinic_queue")) || DEFAULT_QUEUE;
        appState.timetable = JSON.parse(localStorage.getItem("clinic_timetable")) || DEFAULT_TIMETABLE;
        appState.avgDuration = parseInt(localStorage.getItem("clinic_avg_duration") || "12");
        updateLanguageUI();
      }
    };
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "clinic_queue" || e.key === "clinic_timetable") {
      appState.queue = JSON.parse(localStorage.getItem("clinic_queue")) || DEFAULT_QUEUE;
      appState.timetable = JSON.parse(localStorage.getItem("clinic_timetable")) || DEFAULT_TIMETABLE;
      updateLanguageUI();
    }
  });
}

function openAdminModalView() {
  if (appState.userRole !== "admin") {
    alert("Admin access restricted to 9026465009!");
    return;
  }
  const adminModal = document.getElementById("adminModal");
  if (adminModal) {
    adminModal.classList.remove("hidden");
    adminModal.classList.add("flex");
  }
}

function updateRoleBadgeUI() {
  const roleText = document.getElementById("roleText");
  const loggedInNumberText = document.getElementById("loggedInNumberText");
  const authHeaderBtnText = document.getElementById("authHeaderBtnText");
  const openPatientPortalBtn = document.getElementById("openPatientPortalBtn");
  const openAdminDashboardBtn = document.getElementById("openAdminDashboardBtn");

  if (appState.userRole === "admin") {
    if (roleText) roleText.textContent = "Admin / Compounder Panel";
    if (loggedInNumberText) {
      loggedInNumberText.textContent = `Phone: ${appState.userPhone}`;
      loggedInNumberText.classList.remove("hidden");
    }
    if (authHeaderBtnText) authHeaderBtnText.textContent = "Logout";
    if (openAdminDashboardBtn) openAdminDashboardBtn.classList.remove("hidden");
    if (openPatientPortalBtn) openPatientPortalBtn.classList.add("hidden");
  } else if (appState.userRole === "patient") {
    if (roleText) roleText.textContent = "Patient Session";
    if (loggedInNumberText) {
      loggedInNumberText.textContent = `Phone: ${appState.userPhone}`;
      loggedInNumberText.classList.remove("hidden");
    }
    if (authHeaderBtnText) authHeaderBtnText.textContent = "Logout";
    if (openAdminDashboardBtn) openAdminDashboardBtn.classList.add("hidden");

    if (appState.currentPatientBooking && openPatientPortalBtn) {
      openPatientPortalBtn.classList.remove("hidden");
    }
  } else {
    if (roleText) roleText.textContent = "Public Visitor";
    if (loggedInNumberText) loggedInNumberText.classList.add("hidden");
    if (authHeaderBtnText) authHeaderBtnText.textContent = "Login";
    if (openAdminDashboardBtn) openAdminDashboardBtn.classList.add("hidden");
    if (openPatientPortalBtn) openPatientPortalBtn.classList.add("hidden");
  }
}

function exportQueueToCSV() {
  const headers = ["Date", "Token", "Name", "Age", "Phone", "Status", "Time"];
  const rows = appState.queue.map((q) => [
    q.date || "2026-07-25",
    q.token,
    `"${q.name}"`,
    q.age,
    q.phone,
    q.status,
    q.time
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Dr_Arif_Patient_Records_${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ==================== 8. APP INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  updateRoleBadgeUI();
  updateLanguageUI();
  initEventListeners();

  // If initial load and no language chosen, show language selector
  if (!localStorage.getItem("clinic_lang")) {
    const langModal = document.getElementById("langModal");
    if (langModal) {
      langModal.classList.remove("hidden");
      langModal.classList.add("flex");
    }
  }
});
