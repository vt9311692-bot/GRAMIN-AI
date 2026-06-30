// Language Translation Dictionary
// Language Translation Dictionary
const translations = {
  en: {
    "logo-text": "GraminAI",
    "current-language-label": "English",
    "hero-title": "Your Government Scheme Assistant",
    "hero-subtitle": "Find welfare benefits, pension details, and report corruption instantly.",
    "helper-text": "Tap the microphone to speak your question in your local dialect.",
    "processing-lbl": "Searching verified government schemes...",
    "matched-schemes-title": "Matched Welfare Benefits",
    "schemes-count-badge-template": "{count} Schemes Found",
    "profile-title": "My Demographics",
    "profile-subtitle": "Set your information to filter schemes automatically. Profile details are stored strictly on your device.",
    "label-state": "Select State / District",
    "label-income": "Annual Household Income",
    "label-occupation": "Occupation / Category",
    "opt-all-states": "All India Schemes",
    "opt-all-income": "No Limit",
    "opt-low-income": "Under ₹ 1 Lakh",
    "opt-mid-income": "₹ 1 Lakh to ₹ 3 Lakhs",
    "opt-high-income": "Above ₹ 3 Lakhs",
    "opt-all-jobs": "Any Category",
    "opt-job-farm": "Farmer / Agriculture",
    "opt-job-labor": "Daily Wage Laborer",
    "opt-job-elder": "Senior Citizen (60+)",
    "opt-job-youth": "Unemployed Youth",
    "opt-job-female": "Women / Female",
    "btn-reset": "Reset Filters",
    "btn-apply": "Apply Filter",
    "btn-view-details": "View Details",
    "btn-hide-details": "Hide Details",
    "label-age": "Age (in Years)",
    "profile-age-placeholder": "Enter age",
    "btn-signin-nav": "Sign In",
    "auth-modal-title": "Sign In to GraminAI",
    "auth-modal-subtitle": "Secure verification via OTP. Your personal data is stored locally and anonymously.",
    "auth-label-phone": "Mobile Phone Number",
    "auth-btn-send": "Send Secure OTP",
    "auth-otp-title": "Enter Verification Code",
    "auth-label-otp": "4-Digit OTP Code",
    "auth-btn-verify": "Verify and Sign In",
    "auth-welcome-back": "Welcome, {name}",
    "auth-signout": "Sign Out",
    "complaint-title": "Complaint Portal",
    "complaint-shield-tag": "Anonymity Active",
    "complaint-subtitle": "Report scheme delays, bribe demands, or corrupt officials anonymously without revealing your identity.",
    "label-complaint-desc": "Describe Grievance (Voice or Write)",
    "complaint-placeholder": "Describe the delay or bribe issue...",
    "label-attachment": "Attach Evidence (Document/Photo/Voice)",
    "upload-prompt": "Tap to Capture Photo or Voice Note",
    "upload-limits": "Max file size: 10MB",
    "btn-submit-complaint": "File Secure Complaint",
    "tracking-title": "Track Case Status",
    "tracking-placeholder": "Enter Case Number",
    "btn-track": "Track",
    "tracking-case-id-lbl": "Case ID: #GRM-20412",
    "tracking-status-badge": "Investigation Active",
    "tracking-status-desc": "Inquiry officer assigned. Information requested from Panchayat Officer.",
    "step-filed": "Filed",
    "step-review": "Review",
    "step-resolved": "Resolved",
    "nav-lbl-home": "Speak",
    "nav-lbl-profile": "Details",
    "nav-lbl-complaint": "Report",

    // Scheme 1: PM-KISAN
    "badge-farmer": "Farming Assistance",
    "pmkisan-desc": "Direct income support of ₹6,000 per year in three equal installments to small farmer families.",
    "pmkisan-step1-t": "Check Aadhaar Linking",
    "pmkisan-step1-d": "Verify that your Aadhaar number is correctly linked to your bank account.",
    "pmkisan-step2-t": "Visit Local CSC Center",
    "pmkisan-step2-d": "Take your land papers, bank passbook, and Aadhaar card to the nearest Pragya Kendra (CSC).",
    "pmkisan-step3-t": "Verify Bank Account Details",
    "pmkisan-step3-d": "Ensure name spelling in bank passbook matches exactly with Aadhaar card data.",

    // Scheme 2: PM Awas
    "badge-housing": "Housing Assistance",
    "pmay-desc": "Financial assistance to rural households below poverty line for building safe, permanent pucca houses.",
    "pmay-step1-t": "Check Gram Sabha SECC List",
    "pmay-step1-d": "Verify if your family name exists in the SECC-2011 housing deprivation list.",
    "pmay-step2-t": "Provide Land Ownership Documents",
    "pmay-step2-d": "Submit ownership record or certificate of land allotment in your local village council office.",
    "pmay-step3-t": "Verify Aadhaar Consents",
    "pmay-step3-d": "Provide written consent to use Aadhaar for seeding beneficiary verification records.",

    // Scheme 3: IGNOAP
    "badge-pension": "Pension Support",
    "ignoap-desc": "Monthly pension for senior citizens aged 60+ belonging to households living below poverty line.",
    "ignoap-step1-t": "Submit Age Verification",
    "ignoap-step1-d": "Verify age exceeds 60 using Aadhaar, school certificates, or voter list index.",
    "ignoap-step2-t": "Obtain BPL Card Copy",
    "ignoap-step2-d": "Get a certified copy of the Ration Card containing BPL status from Panchayat secretary.",
    "ignoap-step3-t": "Open DBT Enabled Bank Account",
    "ignoap-step3-d": "Open account in local post office or commercial bank with active DBT/Aadhaar seeding.",

    // Scheme 4: JMMSY (Maiya Samman Yojana)
    "badge-female-welfare": "Women Empowerment",
    "jmmsy-title": "Mukhyamantri Maiya Samman Yojana",
    "jmmsy-desc": "Monthly financial assistance of ₹2,500 to women aged 18-50 years in Jharkhand for socio-economic self-reliance.",
    "jmmsy-step1-t": "Fill Application Form",
    "jmmsy-step1-d": "Obtain application form free of cost from local Panchayat Office, Ward Office, or Pragya Kendra (CSC).",
    "jmmsy-step2-t": "Attach Documents",
    "jmmsy-step2-d": "Attach photocopy of Aadhaar Card, Ration Card (green/yellow), Bank Passbook copy, and passport photo.",
    "jmmsy-step3-t": "Submit and Get Receipt",
    "jmmsy-step3-d": "Submit the complete form to the Camp Officer or local Panchayat Secretary, and obtain a print receipt.",

    // Scheme 5: SPKSY
    "spksy-title": "Savitribai Phule Kishori Samriddhi Yojana",
    "spksy-desc": "Financial assistance to adolescent girls of Jharkhand for education support, distributed progressively from Class 8 to 12.",
    "spksy-step1-t": "Check Class-Wise Eligibility",
    "spksy-step1-d": "Verify eligibility: Class 8/9 get ₹2,500, Class 10/11/12 get ₹5,000, and age 18-19 gets ₹20,000 lump sum.",
    "spksy-step2-t": "Get Institutional Certificate",
    "spksy-step2-d": "Obtain certificate of enrollment/active study signed by your school Principal or headmaster.",
    "spksy-step3-t": "Submit at Anganwadi or BDO",
    "spksy-step3-d": "Submit the application form with bank details, Aadhaar, and certificate to the local Anganwadi worker or Block office.",

    // Scheme 6: GSCC
    "badge-education": "Education Support",
    "gscc-title": "Guruji Student Credit Card Scheme (GSCC)",
    "gscc-desc": "Institutional loan access up to ₹15 Lakhs at a highly subsidized simple interest rate of 4% per annum for professional, medical, legal, and engineering courses.",
    "gscc-step1-t": "Online Registration",
    "gscc-step1-d": "Register and apply online through the automated state credit framework portal.",
    "gscc-step2-t": "Institutional Verification",
    "gscc-step2-d": "Upload admission proof, official fee structure, and academic marksheets.",
    "gscc-step3-t": "Loan Approval",
    "gscc-step3-d": "Complete bank process for interest-subvention loan with zero collateral requirements.",

    // Scheme 7: AAY
    "badge-housing-state": "State Housing Support",
    "aay-title": "Abua Awas Yojana (AAY)",
    "aay-desc": "Financial assistance of ₹2 Lakhs in four phases to build a 3-room permanent pucca house with kitchen for families omitted from central housing lists.",
    "aay-step1-t": "Submit Application",
    "aay-step1-d": "Apply at Block offices or specialized community camps (Aapke Dwar camps).",
    "aay-step2-t": "Gram Sabha Verification",
    "aay-step2-d": "Gram Sabhas conduct mandatory structural verification of current kutcha/dilapidated shelter.",
    "aay-step3-t": "DBT Installments",
    "aay-step3-d": "Funding released in four structured phases directly to Aadhaar-seeded bank account.",

    // Scheme 8: JRFRY
    "badge-crop": "Crop Compensation",
    "jrfry-title": "Jharkhand Rajya Fasal Rahat Yojana (JRFRY)",
    "jrfry-desc": "Direct compensation of ₹3,000 to ₹4,000 per acre in the event of crop loss due to drought, unseasonal rain, or pest incursions. Zero premium required.",
    "jrfry-step1-t": "Land Portal Registration",
    "jrfry-step1-d": "Register land plots and upload LPC or land revenue receipt on the JRFRY portal.",
    "jrfry-step2-t": "Sowing Certificate",
    "jrfry-step2-d": "Submit crop sowing certificate signed by ward member or local authorities.",
    "jrfry-step3-t": "Claim Crop Loss",
    "jrfry-step3-d": "Apply for crop compensation during active crop loss claim windows at CSC center.",

    // Scheme 9: CMRSY
    "badge-business": "Self-Employment Credit",
    "cmrsy-title": "Mukhyamantri Rozgar Srijan Yojana (CMRSY)",
    "cmrsy-desc": "Subsidized capital loans up to ₹25 Lakhs with 40% government subsidy (capped at ₹5 Lakhs) for youth entering micro-enterprises, retail, or service sectors.",
    "cmrsy-step1-t": "Prepare Project Report",
    "cmrsy-step1-d": "Create a Detailed Project Report (DPR) detailing business plan and budget.",
    "cmrsy-step2-t": "Submit Application",
    "cmrsy-step2-d": "Apply online via CMRSY portal or physically to District Welfare Officer.",
    "cmrsy-step3-t": "Subsidy & Loan Sanction",
    "cmrsy-step3-d": "Get approval from Scheduled Tribe/Caste Development Corporation to release subsidy and credit.",

    // Scheme 10: Pension
    "badge-pension-state": "Universal Pension",
    "pension-title": "Jharkhand Sarvajan Pension Yojana",
    "pension-desc": "Universal pension of ₹1,000 per month for senior citizens, widows, destitute women, and disabled individuals, shifting from narrow BPL list restrictions.",
    "pension-step1-t": "Submit Demographics",
    "pension-step1-d": "Submit age and category proof at BDO, Circle Office, or Aapke Dwar camp.",
    "pension-step2-t": "Eligibility Verification",
    "pension-step2-d": "BDO/Panchayat verifies status (ST/SC aged 50+, others aged 60+, widows 18+, PwD >40%).",
    "pension-step3-t": "Universal DBT Credit",
    "pension-step3-d": "Benefit of ₹1,000 credited monthly directly via Aadhaar/DBT mapping during first week.",

    // Scheme 11: e-Kalyan
    "badge-scholarship": "Post-Matric Scholarship",
    "ekalyan-title": "e-Kalyan Post-Matric Scholarship",
    "ekalyan-desc": "Academic scholarship providing complete institutional fee coverage and monthly maintenance allowance for post-matric courses to OBC, SC, and ST students.",
    "ekalyan-step1-t": "Get Bonafide Certificate",
    "ekalyan-step1-d": "Obtain bonafide certificate and fee structure from registered college/institution.",
    "ekalyan-step2-t": "Online Registration",
    "ekalyan-step2-d": "Submit details and upload caste, income (≤₹2.5L), and marksheets on e-Kalyan portal.",
    "ekalyan-step3-t": "Verify & Disburse",
    "ekalyan-step3-d": "College verification followed by DWO approval and direct bank account transfer.",

    // Scheme 12: MGMS
    "badge-overseas": "Overseas Academic Aid",
    "mgms-title": "Marang Gomke Overseas Scholarship",
    "mgms-desc": "100% scholarship covering tuition, living expenses, visa, health insurance, and air travel for ST students pursuing postgraduate studies in selected UK and Ireland universities.",
    "mgms-step1-t": "Secure Admission Offer",
    "mgms-step1-d": "Secure a verified admission offer from listed high-ranking universities in UK or Ireland.",
    "mgms-step2-t": "Application Submission",
    "mgms-step2-d": "Submit scholarship application on MGMS portal with academic credentials and caste certificate.",
    "mgms-step3-t": "Committee Selection",
    "mgms-step3-d": "High-level selection committee interviews and approves candidates for full overseas funding.",

    // Interactive helper prompts
    "mic-listening": "Listening... Tap microphone again to finish speaking.",
    "no-schemes-found": "No schemes matched your details. Try changing the filters.",
    "toast-complaint-success": "Complaint filed anonymously! Tracking ID is: {id}. Save this id to check updates.",
    "file-attached-text": "File attached: {name}"
  },
  hi: {
    "logo-text": "GraminAI",
    "current-language-label": "हिन्दी",
    "hero-title": "आपका सरकारी योजना सहायक",
    "hero-subtitle": "कल्याणकारी लाभ, पेंशन विवरण ढूंढें और भ्रष्टाचार की तुरंत शिकायत करें।",
    "helper-text": "अपनी स्थानीय भाषा में प्रश्न पूछने के लिए माइक को दबाएं।",
    "processing-lbl": "सत्यापित सरकारी योजनाओं की खोज की जा रही है...",
    "matched-schemes-title": "योग्य कल्याणकारी योजनाएं",
    "schemes-count-badge-template": "{count} योजनाएं मिलीं",
    "profile-title": "मेरी जनसांख्यिकी",
    "profile-subtitle": "योजनाओं को फ़िल्टर करने के लिए अपनी जानकारी सेट करें। विवरण आपके डिवाइस पर सुरक्षित है।",
    "label-state": "राज्य / जिला चुनें",
    "label-income": "वार्षिक पारिवारिक आय",
    "label-occupation": "व्यवसाय / श्रेणी",
    "opt-all-states": "अखिल भारतीय योजनाएं",
    "opt-all-income": "कोई सीमा नहीं",
    "opt-low-income": "₹ 1 लाख से कम",
    "opt-mid-income": "₹ 1 लाख से ₹ 3 लाख",
    "opt-high-income": "₹ 3 लाख से अधिक",
    "opt-all-jobs": "कोई भी श्रेणी",
    "opt-job-farm": "किसान / कृषि",
    "opt-job-labor": "दैनिक वेतनभोगी मजदूर",
    "opt-job-elder": "वरिष्ठ नागरिक (60+)",
    "opt-job-youth": "बेरोजगार युवा",
    "opt-job-female": "महिला / गृहणी",
    "btn-reset": "फ़िल्टर रीसेट करें",
    "btn-apply": "फ़िल्टर लागू करें",
    "btn-view-details": "विवरण देखें",
    "btn-hide-details": "विवरण छिपाएं",
    "label-age": "उम्र (वर्षों में)",
    "profile-age-placeholder": "अपनी उम्र दर्ज करें",
    "btn-signin-nav": "साइन इन करें",
    "auth-modal-title": "ग्रामीनएआई में साइन इन करें",
    "auth-modal-subtitle": "ओटीपी के जरिए सुरक्षित सत्यापन। आपका विवरण स्थानीय और गुमनाम रूप से सहेजा जाता है।",
    "auth-label-phone": "मोबाइल फोन नंबर",
    "auth-btn-send": "सुरक्षित ओटीपी भेजें",
    "auth-otp-title": "सत्यापन कोड दर्ज करें",
    "auth-label-otp": "4-अंकीय ओटीपी कोड",
    "auth-btn-verify": "सत्यापित करें और साइन इन करें",
    "auth-welcome-back": "स्वागत है, {name}",
    "auth-signout": "साइन आउट",
    "complaint-title": "शिकायत पोर्टल",
    "complaint-shield-tag": "गुमनामी सक्रिय",
    "complaint-subtitle": "अपनी पहचान उजागर किए बिना योजनाओं में देरी या रिश्वत मांगों की गुमनाम शिकायत करें।",
    "label-complaint-desc": "शिकायत का विवरण (बोलें या लिखें)",
    "complaint-placeholder": "देरी या रिश्वत के मामले का विवरण लिखें...",
    "label-attachment": "सबूत संलग्न करें (दस्तावेज़/फ़ोटो/आवाज़)",
    "upload-prompt": "फोटो खींचने या वॉयस नोट रिकॉर्ड करने के लिए दबाएं",
    "upload-limits": "अधिकतम फ़ाइल आकार: 10MB",
    "btn-submit-complaint": "सुरक्षित शिकायत दर्ज करें",
    "tracking-title": "शिकायत की स्थिति ट्रैक करें",
    "tracking-placeholder": "शिकायत संख्या दर्ज करें",
    "btn-track": "ट्रैक करें",
    "tracking-case-id-lbl": "मामला संख्या: #GRM-20412",
    "tracking-status-badge": "जांच सक्रिय",
    "tracking-status-desc": "जांच अधिकारी नियुक्त। पंचायत सचिव से जानकारी मांगी गई है।",
    "step-filed": "दर्ज",
    "step-review": "समीक्षा",
    "step-resolved": "निवारण",
    "nav-lbl-home": "बोलें",
    "nav-lbl-profile": "विवरण",
    "nav-lbl-complaint": "शिकायत",

    // Scheme 1: PM-KISAN
    "badge-farmer": "कृषि सहायता",
    "pmkisan-desc": "छोटे किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता तीन समान किश्तों में।",
    "pmkisan-step1-t": "आधार लिंकिंग की जांच करें",
    "pmkisan-step1-d": "सत्यापित करें कि आपका आधार नंबर आपके बैंक खाते से सही ढंग से जुड़ा हुआ है।",
    "pmkisan-step2-t": "स्थानीय सीएससी केंद्र पर जाएं",
    "pmkisan-step2-d": "अपने भूमि के दस्तावेज, बैंक पासबुक और आधार कार्ड नजदीकी प्रज्ञा केंद्र (CSC) ले जाएं।",
    "pmkisan-step3-t": "बैंक खाता विवरण सत्यापित करें",
    "pmkisan-step3-d": "सुनिश्चित करें कि बैंक पासबुक में नाम की स्पेलिंग आधार कार्ड के डेटा से बिल्कुल मेल खाती हो।",

    // Scheme 2: PM Awas
    "badge-housing": "आवास सहायता",
    "pmay-desc": "गरीबी रेखा से नीचे के ग्रामीण परिवारों को सुरक्षित, स्थायी पक्का घर बनाने के लिए वित्तीय सहायता।",
    "pmay-step1-t": "ग्राम सभा SECC सूची की जाँच करें",
    "pmay-step1-d": "सत्यापित करें कि क्या आपका पारिवारिक नाम SECC-2011 आवास कमी सूची में मौजूद है।",
    "pmay-step2-t": "भूमि स्वामित्व दस्तावेज प्रदान करें",
    "pmay-step2-d": "अपने स्थानीय ग्राम पंचायत कार्यालय में स्वामित्व रिकॉर्ड या भूमि आवंटन का प्रमाण पत्र जमा करें।",
    "pmay-step3-t": "आधार सहमति सत्यापित करें",
    "pmay-step3-d": "लाभार्थी सत्यापन रिकॉर्ड में आधार जोड़ने के लिए लिखित सहमति प्रदान करें।",

    // Scheme 3: IGNOAP
    "badge-pension": "पेंशन सहायता",
    "ignoap-desc": "गरीबी रेखा से नीचे रहने वाले परिवारों के 60 वर्ष से अधिक आयु के वरिष्ठ नागरिकों के लिए मासिक पेंशन।",
    "ignoap-step1-t": "आयु सत्यापन जमा करें",
    "ignoap-step1-d": "आधार, स्कूल प्रमाण पत्र या मतदाता सूची का उपयोग करके सत्यापित करें कि आयु 60 वर्ष से अधिक है।",
    "ignoap-step2-t": "बीपीएल कार्ड की प्रति प्राप्त करें",
    "ignoap-step2-d": "पंचायत सचिव से बीपीएल स्थिति वाले राशन कार्ड की प्रमाणित प्रति प्राप्त करें।",
    "ignoap-step3-t": "डीबीटी सक्षम बैंक खाता खोलें",
    "ignoap-step3-d": "सक्रिय डीबीटी/आधार जोड़ने के साथ स्थानीय डाकघर या बैंक में खाता खोलें।",

    // Scheme 4: JMMSY (Maiya Samman Yojana)
    "badge-female-welfare": "महिला सशक्तिकरण",
    "jmmsy-title": "मुख्यमंत्री मइयां सम्मान योजना",
    "jmmsy-desc": "झारखंड में 18-50 वर्ष की महिलाओं को सामाजिक-आर्थिक आत्मनिर्भरता के लिए ₹2,500 प्रति माह की वित्तीय सहायता।",
    "jmmsy-step1-t": "आवेदन पत्र भरें",
    "jmmsy-step1-d": "स्थानीय पंचायत कार्यालय, वार्ड कार्यालय या प्रज्ञा केंद्र (सीएससी) से निःशुल्क आवेदन पत्र प्राप्त करें।",
    "jmmsy-step2-t": "दस्तावेज संलग्न करें",
    "jmmsy-step2-d": "आधार कार्ड, राशन कार्ड (हरा/पीला), बैंक पासबुक की प्रति और पासपोर्ट फोटो की फोटोकॉपी संलग्न करें।",
    "jmmsy-step3-t": "जमा करें और रसीद लें",
    "jmmsy-step3-d": "कैंप अधिकारी या स्थानीय पंचायत सचिव को पूरा फॉर्म जमा करें, और प्रिंट रसीद प्राप्त करें।",

    // Scheme 5: SPKSY
    "spksy-title": "सावित्रीबाई फुले किशोरी समृद्धि योजना",
    "spksy-desc": "झारखंड की किशोरियों को शिक्षा सहायता के लिए वित्तीय सहायता, जो कक्षा 8 से 12 तक प्रगतिशील रूप से वितरित की जाती है।",
    "spksy-step1-t": "कक्षा-वार पात्रता की जाँच करें",
    "spksy-step1-d": "पात्रता सत्यापित करें: कक्षा 8/9 को ₹2,500, कक्षा 10/11/12 को ₹5,000, और 18-19 वर्ष की आयु को ₹20,000 एकमुश्त।",
    "spksy-step2-t": "संस्थागत प्रमाण पत्र प्राप्त करें",
    "spksy-step2-d": "अपने स्कूल के प्राचार्य या प्रधानाध्यापक द्वारा हस्ताक्षरित नामांकन/सक्रिय अध्ययन का प्रमाण पत्र प्राप्त करें।",
    "spksy-step3-t": "आंगनवाड़ी या बीडीओ में जमा करें",
    "spksy-step3-d": "स्थानीय आंगनवाड़ी कार्यकर्ता या ब्लॉक कार्यालय को बैंक विवरण, आधार और प्रमाण पत्र के साथ आवेदन पत्र जमा करें।",

    // Scheme 6: GSCC
    "badge-education": "शिक्षा सहायता",
    "gscc-title": "गुरुजी स्टूडेंट क्रेडिट कार्ड योजना (GSCC)",
    "gscc-desc": "व्यावसायिक, चिकित्सा, कानून और इंजीनियरिंग पाठ्यक्रमों के लिए 4% वार्षिक ब्याज दर पर ₹15 लाख तक का शिक्षा ऋण।",
    "gscc-step1-t": "ऑनलाइन पंजीकरण",
    "gscc-step1-d": "स्वचालित राज्य क्रेडिट पोर्टल के माध्यम से ऑनलाइन पंजीकरण करें और आवेदन करें।",
    "gscc-step2-t": "संस्थान द्वारा सत्यापन",
    "gscc-step2-d": "प्रवेश प्रमाण, आधिकारिक शुल्क संरचना और शैक्षणिक अंक पत्र अपलोड करें।",
    "gscc-step3-t": "ऋण की स्वीकृति",
    "gscc-step3-d": "बिना किसी गारंटी (कोलैटरल) के ब्याज-अनुदानित ऋण के लिए बैंक प्रक्रिया पूरी करें।",

    // Scheme 7: AAY
    "badge-housing-state": "राज्य आवास सहायता",
    "aay-title": "अबुआ आवास योजना (AAY)",
    "aay-desc": "केंद्रीय आवास सूची से छूटे परिवारों के लिए रसोई सहित 3-कमरे का पक्का घर बनाने के लिए चार चरणों में ₹2 लाख की वित्तीय सहायता।",
    "aay-step1-t": "आवेदन जमा करें",
    "aay-step1-d": "प्रखंड (ब्लॉक) कार्यालय या विशेष शिविरों (जैसे आपके द्वार शिविर) में आवेदन करें।",
    "aay-step2-t": "ग्राम सभा सत्यापन",
    "aay-step2-d": "ग्राम सभाएं वर्तमान कच्चे/जर्जर आवास का अनिवार्य भौतिक सत्यापन करती हैं।",
    "aay-step3-t": "डीबीटी किस्तें",
    "aay-step3-d": "सहायता राशि सीधे आधार-लिंक बैंक खाते में चार चरणों में भेजी जाती है।",

    // Scheme 8: JRFRY
    "badge-crop": "फसल क्षतिपूर्ति",
    "jrfry-title": "झारखंड राज्य फसल राहत योजना (JRFRY)",
    "jrfry-desc": "सूखा, बेमौसम बारिश या कीट के प्रकोप से फसल नुकसान होने पर ₹3,000 से ₹4,000 प्रति एकड़ की सीधी क्षतिपूर्ति। कोई बीमा प्रीमियम नहीं।",
    "jrfry-step1-t": "भूमि पोर्टल पंजीकरण",
    "jrfry-step1-d": "भूमि विवरण दर्ज करें और जेआरएफआरवाई पोर्टल पर एलपीसी (LPC) या लगान रसीद अपलोड करें।",
    "jrfry-step2-t": "फसल बुआई प्रमाणपत्र",
    "jrfry-step2-d": "वार्ड सदस्य या स्थानीय राजस्व कर्मचारी द्वारा सत्यापित फसल बुआई विवरण जमा करें।",
    "jrfry-step3-t": "फसल राहत का दावा",
    "jrfry-step3-d": "नुकसान के समय सीएससी केंद्र के माध्यम से सक्रिय फसल राहत दावा आवेदन दर्ज करें।",

    // Scheme 9: CMRSY
    "badge-business": "स्वरोजगार ऋण",
    "cmrsy-title": "मुख्यमंत्री रोजगार सृजन योजना (CMRSY)",
    "cmrsy-desc": "सूक्ष्म उद्यम, खुदरा व्यापार या सेवा क्षेत्र शुरू करने वाले युवाओं के लिए ₹25 लाख तक का ऋण और 40% सरकारी अनुदान (अधिकतम ₹5 लाख)।",
    "cmrsy-step1-t": "परियोजना रिपोर्ट तैयार करें",
    "cmrsy-step1-d": "व्यवसाय योजना और अनुमानित बजट दर्शाते हुए एक विस्तृत परियोजना रिपोर्ट (DPR) तैयार करें।",
    "cmrsy-step2-t": "आवेदन जमा करें",
    "cmrsy-step2-d": "सीएमआरएसवाई पोर्टल पर ऑनलाइन या सीधे जिला कल्याण अधिकारी (DWO) के पास आवेदन जमा करें।",
    "cmrsy-step3-t": "अनुदान और ऋण स्वीकृति",
    "cmrsy-step3-d": "कल्याण निगम द्वारा ऋण स्वीकृति प्राप्त करें और अनुदान राशि का लाभ उठाएं।",

    // Scheme 10: Pension
    "badge-pension-state": "सर्वजन पेंशन",
    "pension-title": "झारखंड सर्वजन पेंशन योजना",
    "pension-desc": "वृद्धों, विधवाओं, निराश्रित महिलाओं और दिव्यांगों के लिए ₹1,000 प्रति माह की सामाजिक सुरक्षा पेंशन, बीपीएल सूची की अनिवार्यता समाप्त।",
    "pension-step1-t": "दस्तावेज जमा करें",
    "pension-step1-d": "प्रखंड (ब्लॉक), अंचल कार्यालय या सरकार आपके द्वार शिविर में आयु और श्रेणी प्रमाण जमा करें।",
    "pension-step2-t": "पात्रता सत्यापन",
    "pension-step2-d": "प्रखंड विकास अधिकारी (BDO) या पंचायत स्तर पर दस्तावेजों और पात्रता (एसटी/एससी 50+, अन्य 60+) का सत्यापन।",
    "pension-step3-t": "डीबीटी से मासिक पेंशन",
    "pension-step3-d": "माह के पहले सप्ताह में सीधे आधार-सीडेड बैंक खाते में ₹1,000 की पेंशन राशि प्राप्त करें।",

    // Scheme 11: e-Kalyan
    "badge-scholarship": "पोस्ट-मैट्रिक छात्रवृत्ति",
    "ekalyan-title": "ई-कल्याण पोस्ट-मैट्रिक छात्रवृत्ति",
    "ekalyan-desc": "ओबीसी, एससी और एसटी श्रेणी के छात्रों को उच्च शिक्षा के लिए पूर्ण शिक्षण शुल्क प्रतिपूर्ति और मासिक रखरखाव भत्ता सहायता।",
    "ekalyan-step1-t": "बोनाफाइड प्रमाणपत्र",
    "ekalyan-step1-d": "अपने कॉलेज/संस्थान से बोनाफाइड प्रमाणपत्र और शुल्क संरचना प्राप्त करें।",
    "ekalyan-step2-t": "ऑनलाइन आवेदन",
    "ekalyan-step2-d": "ई-कल्याण पोर्टल पर जाति, आय (≤₹2.5 लाख) और अंकपत्र अपलोड कर ऑनलाइन फॉर्म भरें।",
    "ekalyan-step3-t": "सत्यापन और भुगतान",
    "ekalyan-step3-d": "कॉलेज और जिला कल्याण अधिकारी (DWO) के सत्यापन के बाद सीधे बैंक खाते में राशि भेजी जाती है।",

    // Scheme 12: MGMS
    "badge-overseas": "विदेशी शिक्षा सहायता",
    "mgms-title": "मरंग गोमके जयपाल सिंह मुंडा विदेशी छात्रवृत्ति",
    "mgms-desc": "अनुसूचित जनजाति (ST) के छात्रों को ब्रिटेन और आयरलैंड के चुनिंदा विश्वविद्यालयों में उच्च शिक्षा हेतु 100% खर्च (शुल्क, भोजन, आवास, वीजा और हवाई टिकट)।",
    "mgms-step1-t": "प्रवेश प्रस्ताव पत्र",
    "mgms-step1-d": "ब्रिटेन या आयरलैंड के सूचीबद्ध शीर्ष विश्वविद्यालयों में से किसी एक से प्रवेश प्रस्ताव पत्र (Offer Letter) प्राप्त करें।",
    "mgms-step2-t": "आवेदन पत्र भरें",
    "mgms-step2-d": "एमजीएमएस पोर्टल पर अपनी शैक्षणिक योग्यता और जाति प्रमाण पत्र के साथ ऑनलाइन आवेदन दर्ज करें।",
    "mgms-step3-t": "कमेटी द्वारा चयन",
    "mgms-step3-d": "उच्च स्तरीय समिति द्वारा साक्षात्कार और अंतिम चयन के बाद विदेशी छात्रवृत्ति का पूर्ण वित्त पोषण।",

    // Interactive helper prompts
    "mic-listening": "सुन रहा हूँ... बोलना समाप्त करने के लिए माइक को फिर से दबाएं।",
    "no-schemes-found": "आपकी दी गई जानकारी से कोई योजना मेल नहीं खाई। फ़िल्टर बदलें।",
    "toast-complaint-success": "शिकायत गुमनाम रूप से दर्ज की गई! शिकायत आईडी: {id}। स्थिति जानने के लिए इसे सहेजें।",
    "file-attached-text": "संलग्न फ़ाइल: {name}"
  },
  khr: {
    "logo-text": "GraminAI",
    "current-language-label": "खोरठा",
    "hero-title": "तोहर सरकारी योजना सहायक",
    "hero-subtitle": "पेंशन, खेती-बारी के लाभ खोजा अउर घुसखोरी के शिकायत तुरंत करा।",
    "helper-text": "अपन खोरठा भासा में पूछे खातिर माइक दबावा।",
    "processing-lbl": "योजना सब खोजल जा रहल हउ...",
    "matched-schemes-title": "तोहर लायक योजना सब",
    "schemes-count-badge-template": "{count} योजना मिलल",
    "profile-title": "अपन जानकारी",
    "profile-subtitle": "योजना खोजे खातिर अपन जानकारी सेट करा। इ तोहरे मोबाइल में सुरक्षित रहत।",
    "label-state": "राज / जिला चुना",
    "label-income": "सालाना आय",
    "label-occupation": "काज-काम / कटेगरी",
    "opt-all-states": "सभै योजना",
    "opt-all-income": "कोनो सीमा नाय",
    "opt-low-income": "₹ 1 लाख से कम",
    "opt-mid-income": "₹ 1 लाख से ₹ 3 लाख",
    "opt-high-income": "₹ 3 लाख से बेसी",
    "opt-all-jobs": "कोनो काम",
    "opt-job-farm": "चासा / खेती-बारी",
    "opt-job-labor": "मजदूर / कुली",
    "opt-job-elder": "बुढ़ारी (60+)",
    "opt-job-youth": "बेरोजगार युवा",
    "opt-job-female": "महिला / बेटी-छौआ",
    "btn-reset": "रीसेट करा",
    "btn-apply": "लागू करा",
    "btn-view-details": "विवरण देखा",
    "btn-hide-details": "विवरण लुकावा",
    "label-age": "उम्र (साल में)",
    "profile-age-placeholder": "अपन उम्र लिखा",
    "btn-signin-nav": "साइन इन करा",
    "auth-modal-title": "ग्रामीनएआई में साइन इन करा",
    "auth-modal-subtitle": "ओटीपी से सुरक्षित सत्यापन। तोहर जानकारी मोबाइल में ही सुरक्षित रहत।",
    "auth-label-phone": "मोबाइल फोन नंबर",
    "auth-btn-send": "सुरक्षित ओटीपी भेजा",
    "auth-otp-title": "सत्यापन कोड लिखा",
    "auth-label-otp": "4-अंकीय ओटीपी कोड",
    "auth-btn-verify": "सत्यापित करा और साइन इन करा",
    "auth-welcome-back": "स्वागत हउ, {name}",
    "auth-signout": "साइन आउट",
    "complaint-title": "शिकायत निवारण",
    "complaint-shield-tag": "गुमनामी चालू हउ",
    "complaint-subtitle": "अपन नाम बिना बतवले कोनो योजना में देरी या घुस मांगे के गुमनाम शिकायत करा।",
    "label-complaint-desc": "शिकायत बतवा (बोल के या लिख के)",
    "complaint-placeholder": "घुस मांगे के या काम रोके के बात लिखा...",
    "label-attachment": "सबूत जोड़ा (फोटो/आवाज/कागज)",
    "upload-prompt": "फोटो खींचे या आवाज जोड़े खातिर दबावा",
    "upload-limits": "बेसी से बेसी: 10MB",
    "btn-submit-complaint": "सुरक्षित शिकायत भेजा",
    "tracking-title": "शिकायत के स्थिति जांचा",
    "tracking-placeholder": "केस नंबर लिखा",
    "btn-track": "जांचा",
    "tracking-case-id-lbl": "केस नंबर: #GRM-20412",
    "tracking-status-badge": "जांच चालू हउ",
    "tracking-status-desc": "जांच अधिकारी तय करल गेल हउ। पंचायत सचिव से जवाब मांगल गेल हउ।",
    "step-filed": "दर्ज",
    "step-review": "जांच",
    "step-resolved": "हल भेल",
    "nav-lbl-home": "बोलें",
    "nav-lbl-profile": "विवरण",
    "nav-lbl-complaint": "शिकायत",

    // Scheme 1: PM-KISAN
    "badge-farmer": "चासा सहायता",
    "pmkisan-desc": "छोटा चासा परिवार के सालाना ₹6,000 तीन किस्ती में सीधे खाता में।",
    "pmkisan-step1-t": "आधार लिंक जांचा",
    "pmkisan-step1-d": "जांचा की तोहर आधार नंबर तोहर बैंक खाता से लिंक हउ कि नाय।",
    "pmkisan-step2-t": "सीएससी केंद्र जावा",
    "pmkisan-step2-d": "जमीन के कागज, बैंक खाता अउर आधार कार्ड लेके प्रज्ञा केंद्र (CSC) जावा।",
    "pmkisan-step3-t": "बैंक पासबुक जांचा",
    "pmkisan-step3-d": "मिलावा की बैंक खाता के नाम अउर आधार कार्ड के नाम एक हउ कि नाय।",

    // Scheme 2: PM Awas
    "badge-housing": "घर-दुआर सहायता",
    "pmay-desc": "गरीब परिवार के पक्का मकान बनावे खातिर सरकारी आर्थिक मदद।",
    "pmay-step1-t": "ग्राम सभा SECC लिस्ट देखा",
    "pmay-step1-d": "जांचा की SECC-2011 लिस्ट में तोहर परिवार के नाम हउ कि नाय।",
    "pmay-step2-t": "जमीन के कागज जमा करा",
    "pmay-step2-d": "अपन पंचायत ऑफिस में जमीन के पट्टा या बंदोबस्ती के रसीद जमा करा।",
    "pmay-step3-t": "आधार सहमती देव",
    "pmay-step3-d": "योजना के लाभ लेवे खातिर अपन आधार नंबर के सहमती फॉर्म साइन करा।",

    // Scheme 3: IGNOAP
    "badge-pension": "पेंशन मदद",
    "ignoap-desc": "60 साल से बेसी उम्र के गरीब लोग खातिर हर महीना पेंशन के सहायता।",
    "ignoap-step1-t": "उम्र के सबूत देव",
    "ignoap-step1-d": "आधार कार्ड या वोटर लिस्ट से उम्र 60 साल से बेसी साबित करा।",
    "ignoap-step2-t": "बीपीएल कार्ड जुगाड़ करा",
    "ignoap-step2-d": "पंचायत सेवक से बीपीएल राशन कार्ड के कॉपी अटेस्ट करवा के लावा।",
    "ignoap-step3-t": "डीबीटी बैंक खाता खोला",
    "ignoap-step3-d": "डाकघर या बैंक में डीबीटी लिंक खाता खुलवावा जेहने सीधे पैसा आवे।",

    // Scheme 4: JMMSY (Maiya Samman Yojana)
    "badge-female-welfare": "महिला कल्याण",
    "jmmsy-title": "मुख्यमंत्री मइयां सम्मान योजना",
    "jmmsy-desc": "झारखंड में 18-50 साल के बेटी-छौआ सब के आर्थिक मदद खातिर हर महीना ₹2,500।",
    "jmmsy-step1-t": "फॉर्म भरा",
    "jmmsy-step1-d": "अपन पंचायत ऑफिस या प्रज्ञा केंद्र (CSC) से फॉर्म बिना कोनो पैसा के लवा।",
    "jmmsy-step2-t": "कागज सब जोड़ा",
    "jmmsy-step2-d": "आधार कार्ड, राशन कार्ड (हरा/पीला), बैंक पासबुक के फोटोकॉपी अउर फोटो लगावा।",
    "jmmsy-step3-t": "जमा करा के रसीद लवा",
    "jmmsy-step3-d": "कैंप में या पंचायत सेवक के फॉर्म देके प्रिंट रसीद जरुर लवा।",

    // Scheme 5: SPKSY
    "spksy-title": "सावित्रीबाई फुले किशोरी समृद्धि योजना",
    "spksy-desc": "झारखंड के बेटी-छौआ सब के पढ़ाई-लिखाई के खरचा खातिर क्लास 8 से 12 तक सरकारी मदद।",
    "spksy-step1-t": "क्लास के हिसाब से पात्रता देखा",
    "spksy-step1-d": "क्लास 8/9 खातिर ₹2,500, क्लास 10/11/12 खातिर ₹5,000, अउर 18-19 साल के उम्र में ₹20,000 सीधे खाता में।",
    "spksy-step2-t": "स्कूल से लिखवा के लावा",
    "spksy-step2-d": "School के हेडमास्टर से पढ़ाई करे के सर्टिफिकेट लिखवा के लावा।",
    "spksy-step3-t": "आंगनवाड़ी या ब्लॉक में जमा करा",
    "spksy-step3-d": "अपन आंगनवाड़ी दीदी या ब्लॉक ऑफिस में बैंक पासबुक अउर आधार के साथ जमा करा।",

    // Scheme 6: GSCC
    "badge-education": "पढ़ाई सहायता",
    "gscc-title": "गुरुजी स्टूडेंट क्रेडिट कार्ड योजना (GSCC)",
    "gscc-desc": "पढ़ाकू बेटी-बेटा सब के डाक्टरी, इंजीनियरी, अउर वकालत के पढ़ाई खातिर सालाना 4% सजल बियाज दर पर ₹15 लाख तक के सरकारी लोन।",
    "gscc-step1-t": "ऑनलाइन फॉर्म भरा",
    "gscc-step1-d": "राज्य के क्रेडिट पोर्टल पर ऑनलाइन जाकर अपन फॉर्म भरा।",
    "gscc-step2-t": "कॉलेज से जांचा",
    "gscc-step2-d": "अपन कॉलेज के नाम लिखल रसीद, दाखिला के कागज अउर रिजल्ट अपलोड करा।",
    "gscc-step3-t": "लोन पास हत",
    "gscc-step3-d": "बिना कोनो बंधक (गारंटी) के बैंक से सरकारी छूट वाला लोन पास करवावा।",

    // Scheme 7: AAY
    "badge-housing-state": "पक्का घर मदद",
    "aay-title": "अबुआ आवास योजना (AAY)",
    "aay-desc": "गरीब परिवार जेकर नाम दिल्ली वाला लिस्ट में नाय हउ, ओखिन खातिर 3 कोठरी अउर रसोई घर के पक्का मकान बनावे ले ₹2 लाख के मदद।",
    "aay-step1-t": "दरखास्त भेजा",
    "aay-step1-d": "अपन ब्लॉक ऑफिस में या 'सरकार आपके द्वार' कैंप में फॉर्म भर के जमा करा।",
    "aay-step2-t": "ग्राम सभा जांच",
    "aay-step2-d": "ग्राम सभा के सदस्य तोहर पुराना जर्जर घर-दुआर के खुद देख के पास करथिन।",
    "aay-step3-t": "पैसा सीधे खाता में",
    "aay-step3-d": "पक्का घर बनावे के पैसा चार बार में सीधे तोहर आधार लिंक खाता में मिलत।",

    // Scheme 8: JRFRY
    "badge-crop": "खेती नुकसान भरपाई",
    "jrfry-title": "झारखंड राज्य फसल राहत योजना (JRFRY)",
    "jrfry-desc": "सूखा, बेमौसम पानी या कीड़ा से फसल नुकसान भेले चासा भाई सब के ₹3,000 से ₹4,000 प्रति एकड़ के सीधा सरकारी मदद।",
    "jrfry-step1-t": "जमीन के रसीद जोड़ा",
    "jrfry-step1-d": "अपन जमीन के कागज अउर लगान रसीद जेआरएफआरवाई पोर्टल पर ऑनलाइन चढ़ावा।",
    "jrfry-step2-t": "बोआई सर्टिफिकेट",
    "jrfry-step2-d": "वार्ड सदस्य या कर्मचारी से लिखवा के फसल बुआई के कागज जमा करा।",
    "jrfry-step3-t": "नुकसान के दावा",
    "jrfry-step3-d": "फसल बर्बाद भेले प्रज्ञा केंद्र से नुकसान के सरकारी दावा दर्ज करवावा।",

    // Scheme 9: CMRSY
    "badge-business": "धंधा पानी लोन",
    "cmrsy-title": "मुख्यमंत्री रोजगार सृजन योजना (CMRSY)",
    "cmrsy-desc": "अपन काम-धंधा, दुकान या टेम्पो खरीदे खातिर ₹25 लाख तक के लोन अउर 40% तक सरकारी सब्सिडी (₹5 लाख तक के छूट)।",
    "cmrsy-step1-t": "काम के रिपोर्ट बनावा",
    "cmrsy-step1-d": "अपन धंधा के योजना अउर खरचा लिख के एक प्रोजेक्ट रिपोर्ट (DPR) तैयार करा।",
    "cmrsy-step2-t": "ऑफिस में जमा करा",
    "cmrsy-step2-d": "ऑनलाइन सीएमआरएसवाई पोर्टल पर या कल्याण अधिकारी के पास दरखास्त जमा करा।",
    "cmrsy-step3-t": "लोन अउर सब्सिडी",
    "cmrsy-step3-d": "कल्याण निगम से पास करवा के 40% छूट के साथ लोन के पैसा लवा।",

    // Scheme 10: Pension
    "badge-pension-state": "सर्वजन पेंशन",
    "pension-title": "झारखंड सर्वजन पेंशन योजना",
    "pension-desc": "बुढ़ारी, विधवा अउर दिव्यांग भाई-बहन सब खातिर बिना कोनो राशन कार्ड के झंझट के हर महीना ₹1,000 पेंशन।",
    "pension-step1-t": "उम्र के कागज देव",
    "pension-step1-d": "अपन ब्लॉक ऑफिस, अंचल या सरकार आपके द्वार कैंप में उम्र के कागज जमा करा।",
    "pension-step2-t": "अधिकारी जांचत",
    "pension-step2-d": "बीडीओ या पंचायत सेवक जांच करथिन (एसटी/एससी खातिर उम्र 50 साल, अउर सब खातिर 60 साल)।",
    "pension-step3-t": "पेंशन सीधे खाता में",
    "pension-step3-d": "हर महीना के पहिला हफ्ता में ₹1,000 सीधे तोहर आधार खाता में आ जत।",

    // Scheme 11: e-Kalyan
    "badge-scholarship": "मैट्रिक बाद छात्रवृत्ति",
    "ekalyan-title": "ई-कल्याण पोस्ट-मैट्रिक छात्रवृत्ति",
    "ekalyan-desc": "ओबीसी, एससी अउर एसटी के बेटा-बेटी सब के मैट्रिक के बाद कॉलेज के पढ़ाई खातिर पूरा कॉलेज फीस अउर खरचा के छात्रवृत्ति।",
    "ekalyan-step1-t": "बोनाफाइड सर्टिफिकेट लावा",
    "ekalyan-step1-d": "अपन कॉलेज से बोनाफाइड सर्टिफिकेट अउर फीस के रसीद लिखवा के लावा।",
    "ekalyan-step2-t": "पोर्टल पर अपलोड करा",
    "ekalyan-step2-d": "ई-कल्याण वेबसाइट पर जाति, आय (ढाई लाख से कम) अउर सर्टिफिकेट चढ़ावा।",
    "ekalyan-step3-t": "पैसा पास हत",
    "ekalyan-step3-d": "कल्याण विभाग के जांच पूरा भेले छात्रवृत्ति सीधे तोहर बैंक खाता में भेजल जत।",

    // Scheme 12: MGMS
    "badge-overseas": "विदेश पढ़ाई मदद",
    "mgms-title": "मरंग गोमके जयपाल सिंह मुंडा विदेशी छात्रवृत्ति",
    "mgms-desc": "अनुसूचित जनजाति (ST) के पढ़ाकू बेटी-बेटा सब के विदेश (ब्रिटेन/आयरलैंड) में पढ़े खातिर 100% खरचा, फीस अउर हवाई टिकट।",
    "mgms-step1-t": "विदेश कॉलेज से ऑफर",
    "mgms-step1-d": "विदेशी यूनिवर्सिटी से दाखिला के ऑफर लेटर (Offer Letter) जुगाड़ करा।",
    "mgms-step2-t": "दरखास्त भेजा",
    "mgms-step2-d": "एमजीएमएस पोर्टल पर अपन पढ़ाई के कागज अउर जाति सर्टिफिकेट के साथ फॉर्म भरा।",
    "mgms-step3-t": "कमेटी द्वारा इंटरव्यू",
    "mgms-step3-d": "बड़ अधिकारी सब के कमेटी तोहर इंटरव्यू लेके विदेश पढ़े के पूरा खरचा पास करथिन।",

    // Interactive helper prompts
    "mic-listening": "सुन रहल हियु... बोलना बंद करे खातिर माइक के दुबारा दबावा।",
    "no-schemes-found": "तोहर जानकारी से कोनो योजना नाय मिलल। जानकारी बदल के देखा।",
    "toast-complaint-success": "शिकायत गुमनाम भेजल गेल! केस नंबर हउ: {id}। स्थिति देखे खातिर याद रखा।",
    "file-attached-text": "जोड़ल फाइल: {name}"
  },
  sat: {
    "logo-text": "GraminAI",
    "current-language-label": "ᱥᱟᱱᱛᱟᱲᱤ",
    "hero-title": "Sarkar Yojana Dhenera",
    "hero-subtitle": "Pention ar chass ar labh sangte ghuskhori report lagye nongde auri tinme.",
    "helper-text": "Aamga ror te kuli lagid mic re jotem.",
    "processing-lbl": "Sarkar yojana panja lagit...",
    "matched-schemes-title": "Aam lagid Yojana ko",
    "schemes-count-badge-template": "{count} Yojana Namena",
    "profile-title": "Nijor Katha",
    "profile-subtitle": "Yojana ko parcha lagit aamga details emme. Niyar details aamga mobile re ge tahena.",
    "label-state": "State / District Bachao",
    "label-income": "Gharonj Sorasori Aay",
    "label-occupation": "Kami / Category",
    "opt-all-states": "Sanam India Re",
    "opt-all-income": "No Limit",
    "opt-low-income": "₹ 1 Lakh Khan Kom",
    "opt-mid-income": "₹ 1 Lakh khon ₹ 3 Lakh",
    "opt-high-income": "₹ 3 Lakh khon Jasti",
    "opt-all-jobs": "Sanam Kami",
    "opt-job-farm": "Chasi Kami",
    "opt-job-labor": "Din-hazira Kami",
    "opt-job-elder": "Haram-Budhi (60+)",
    "opt-job-youth": "Bina Kami Eken Koda",
    "opt-job-female": "Aimai / Kudiko",
    "btn-reset": "Filter Reset",
    "btn-apply": "Filter Lagao",
    "btn-view-details": "Details Nelme",
    "btn-hide-details": "Details Ukume",
    "label-age": "Umer (Serma re)",
    "profile-age-placeholder": "Aamga umer olme",
    "btn-signin-nav": "Sign In",
    "auth-modal-title": "GraminAI re Sign In me",
    "auth-modal-subtitle": "OTP te surakhya verification. Aamga details local ar anonymous tahena.",
    "auth-label-phone": "Mobile Phone Number",
    "auth-btn-send": "Secure OTP Bhejaome",
    "auth-otp-title": "Verification Code Olme",
    "auth-label-otp": "4-Digit OTP Code",
    "auth-btn-verify": "Verify ar Sign In me",
    "auth-welcome-back": "Welcome back, {name}",
    "auth-signout": "Sign Out",
    "complaint-title": "Grievance Portal",
    "complaint-shield-tag": "Anonymity Active",
    "complaint-subtitle": "Aamga nutum bina badoe te ghuskhori report barete nongde anonymous reportme.",
    "label-complaint-desc": "Nongde report olme ya rorme",
    "complaint-placeholder": "Grievance report olme...",
    "label-attachment": "Sabud Emme (Document/Photo/Ror)",
    "upload-prompt": "Photo capture ya voice record lagit jotem",
    "upload-limits": "Maximum file: 10MB",
    "btn-submit-complaint": "Report Bhejaeme",
    "tracking-title": "Case Status Panja",
    "tracking-placeholder": "Case Number Olme",
    "btn-track": "Panjame",
    "tracking-case-id-lbl": "Case ID: #GRM-20412",
    "tracking-status-badge": "Inquiry Active",
    "tracking-status-desc": "Inquiry officer assigned. Panchayat Officer requested for data.",
    "step-filed": "Filed",
    "step-review": "Review",
    "step-resolved": "Resolved",
    "nav-lbl-home": "Speak",
    "nav-lbl-profile": "Details",
    "nav-lbl-complaint": "Report",

    // Scheme 1: PM-KISAN
    "badge-farmer": "Chasi Labh",
    "pmkisan-desc": "Sanam chasi gharonj ko baro bochhor re ₹6,000 pe dhaote bank account re direct em.",
    "pmkisan-step1-t": "Aadhaar Link Panja",
    "pmkisan-step1-d": "Panja me aamga Aadhaar number bank passbook saonte link mena se bang.",
    "pmkisan-step2-t": "CSC Center Senome",
    "pmkisan-step2-d": "Otol, bank passbook ar Aadhaar card idikate sur Pragya Kendra (CSC) senome.",
    "pmkisan-step3-t": "Bank Passbook verify",
    "pmkisan-step3-d": "Bank passbook reya nutum ar Aadhaar card nutum thik milau me.",

    // Scheme 2: PM Awas
    "badge-housing": "Orag Labh",
    "pmay-desc": "BPL gharonj ko pakka orag benao lagid sarkari dhenera.",
    "pmay-step1-t": "SECC List re nutum check",
    "pmay-step1-d": "SECC-2011 list re aamga orag bahal nutum mena se bang checkme.",
    "pmay-step2-t": "Otol kagoj emme",
    "pmay-step2-d": "Aamga otol reya kagoj atoreya Panchayat office re dakhilme.",
    "pmay-step3-t": "Aadhaar Consent Verify",
    "pmay-step3-d": "Aadhaar number yojana saonte jokao lagid consent kagoj ol-sahi emme.",

    // Scheme 3: IGNOAP
    "badge-pension": "Pention Dhenera",
    "ignoap-desc": "60 bochhor khon jasti haram budhi ko lagid bochhori pention dhenera.",
    "ignoap-step1-t": "Umar sabud dakhil",
    "ignoap-step1-d": "Aadhaar card voter card ban khon 60 bochhor jasti umar thik sabud emme.",
    "ignoap-step2-t": "BPL Ration Card Panja",
    "ignoap-step2-d": "Panchayat Secretary khon BPL ration card reya certified nakal agui me.",
    "ignoap-step3-t": "DBT Enabled Bank Account",
    "ignoap-step3-d": "Post Office ya commercial bank re DBT seed account kholao me.",

    // Scheme 4: JMMSY (Maiya Samman Yojana)
    "badge-female-welfare": "Aimai Welfare",
    "jmmsy-title": "Mukhyamantri Maiya Samman Yojana",
    "jmmsy-desc": "Jharkhand ren 18-50 bochhor ren aimai ko lagid chando-chando ₹2,500 reya dhenera.",
    "jmmsy-step1-t": "Application Form Olme",
    "jmmsy-step1-d": "Panchayat Office, Ward Office ya Pragya Kendra (CSC) khon bina poisa te form agui me.",
    "jmmsy-step2-t": "Kagoj ko seed me",
    "jmmsy-step2-d": "Aadhaar Card, Ration Card (green/yellow), Bank Passbook nakal ar passport photo jokao me.",
    "jmmsy-step3-t": "Dakhilkate receipt agui me",
    "jmmsy-step3-d": "Camp officer ban local Panchayat secretary thej form dakhil kate receipt agui me.",

    // Scheme 5: SPKSY
    "spksy-title": "Savitribai Phule Kishori Samriddhi Yojana",
    "spksy-desc": "Jharkhand ren kudi gidra ko ol-parhao lagid Class 8 khon 12 dhabij sarkari dhenera.",
    "spksy-step1-t": "Class eligibility checkme",
    "spksy-step1-d": "Class 8/9 lagid ₹2,500, Class 10/11/12 lagid ₹5,000, ar 18-19 bochhor re ₹20,000 lump sum namena.",
    "spksy-step2-t": "School Certificate Agui me",
    "spksy-step2-d": "Aamga school Principal ya headmaster khon active study certificate agui me.",
    "spksy-step3-t": "Anganwadi ya BDO re emme",
    "spksy-step3-d": "Bank details, Aadhaar ar certificate saonte local Anganwadi worker ya Block office re dakhil me.",

    // Scheme 6: GSCC
    "badge-education": "Ol-Parhao Dhenera",
    "gscc-title": "Guruji Student Credit Card Scheme (GSCC)",
    "gscc-desc": "Doctor, engineer, kanoon ar professional ol-parhao lagye chando 4% simple interest te ₹15 Lakh dhabij sarkari loan.",
    "gscc-step1-t": "Online Olme",
    "gscc-step1-d": "State credit framework website re online register ar apply me.",
    "gscc-step2-t": "College Verification",
    "gscc-step2-d": "College admission letter, fee structure ar marksheets upload me.",
    "gscc-step3-t": "Loan Approved",
    "gscc-step3-d": "Bina collateral guarantee te bank khon interest subvention loan pass me.",

    // Scheme 7: AAY
    "badge-housing-state": "State Orag Dhenera",
    "aay-title": "Abua Awas Yojana (AAY)",
    "aay-desc": "Bina PMAY orag namakat gharonj ko lagid 3-room pucca orag ar kitchen benao lagid ₹2 Lakh dhenera.",
    "aay-step1-t": "Application Emme",
    "aay-step1-d": "Block office ban 'Sarkar Aapke Dwar' camp re form dakhil me.",
    "aay-step2-t": "Gram Sabha Janch",
    "aay-step2-d": "Gram Sabha ren hor ko aamga jiri/dilapidated orag panja-verify me.",
    "aay-step3-t": "DBT Installment",
    "aay-step3-d": "Paisa four phases re direct Aadhaar seed bank account re bhejaena.",

    // Scheme 8: JRFRY
    "badge-crop": "Chass Hal Dhenera",
    "jrfry-title": "Jharkhand Rajya Fasal Rahat Yojana (JRFRY)",
    "jrfry-desc": "Daha, jali-dagi ban roga lagid chasi loss hole ₹3,000 khon ₹4,000 per acre direct chasi account re em.",
    "jrfry-step1-t": "Land Register",
    "jrfry-step1-d": "LPC ban land revenue receipt JRFRY website re upload me.",
    "jrfry-step2-t": "Chass Sowing Paper",
    "jrfry-step2-d": "Ward member ban revenue officer thej khon certified sowing paper emme.",
    "jrfry-step3-t": "Loss Claim",
    "jrfry-step3-d": "Chasi loss claim active time re CSC center khon form submit me.",

    // Scheme 9: CMRSY
    "badge-business": "Karbar Kami Loan",
    "cmrsy-title": "Mukhyamantri Rozgar Srijan Yojana (CMRSY)",
    "cmrsy-desc": "Dukan, micro-business ban vehicle kin lagit ₹25 Lakh loan ar 40% government subsidy (₹5 Lakh max).",
    "cmrsy-step1-t": "Project Report Benao",
    "cmrsy-step1-d": "Business plan ar budget showing Detailed Project Report (DPR) benaome.",
    "cmrsy-step2-t": "Application Bhejae",
    "cmrsy-step2-d": "CMRSY portal re online ban District Welfare Officer (DWO) thej form emme.",
    "cmrsy-step3-t": "Subsidy Approved",
    "cmrsy-step3-d": "Welfare Corporation khon approval saonte subsidy ar bank loan namme.",

    // Scheme 10: Pension
    "badge-pension-state": "Sarvajan Pention",
    "pension-title": "Jharkhand Sarvajan Pension Yojana",
    "pension-desc": "Haram budhi, randi ar disabled hor ko lagid chando-chando ₹1,000 universal pention, BPL list reya jhamela bang.",
    "pension-step1-t": "Kagoj Bhejae",
    "pension-step1-d": "Block office ban Aapke Dwar camps re umar ar identity card submit me.",
    "pension-step2-t": "Eligibility Verification",
    "pension-step2-d": "BDO ban Panchayat verify me (ST/SC lagid umar 50+, others lagid 60+).",
    "pension-step3-t": "Universal DBT Pay",
    "pension-step3-d": "Chando reya pehlo hapta re ₹1,000 direct bank account re DBT transferna.",

    // Scheme 11: e-Kalyan
    "badge-scholarship": "Post-Matric Scholarship",
    "ekalyan-title": "e-Kalyan Post-Matric Scholarship",
    "ekalyan-desc": "OBC, SC, ST student ko lagid college admission fee cover ar chando-chando maintenance scholarship.",
    "ekalyan-step1-t": "College Bonafide",
    "ekalyan-step1-d": "College principal thej khon bonafide certificate ar fee structure agui me.",
    "ekalyan-step2-t": "Online Register",
    "ekalyan-step2-d": "e-Kalyan portal re caste, income certificate ar marksheets upload me.",
    "ekalyan-step3-t": "Janch ar Disbursal",
    "ekalyan-step3-d": "Welfare officer verify taom bank account re scholarship transferna.",

    // Scheme 12: MGMS
    "badge-overseas": "Bidesh Ol-Parhao",
    "mgms-title": "Marang Gomke Overseas Scholarship",
    "mgms-desc": "ST student ko lagid UK ar Ireland reya list university re postgrad lagid 100% cost cover (tuition, living, air ticket).",
    "mgms-step1-t": "Admission Offer",
    "mgms-step1-d": "Listed foreign university khon admission offer letter agui me.",
    "mgms-step2-t": "Application Olme",
    "mgms-step2-d": "MGMS portal re academic marks ar ST certificate saonte register me.",
    "mgms-step3-t": "Committee Selection",
    "mgms-step3-d": "Committee interview taom 100% overseas funding approve na.",

    // Interactive helper prompts
    "mic-listening": "Anjomada... Ror cabate mic re doho jotem.",
    "no-schemes-found": "Aamga details te yojana bang nama lena. details badlaome.",
    "toast-complaint-success": "Complaint safalna! Case Number: {id}. Niyar yaad dohome.",
    "file-attached-text": "Attached File: {name}"
  }
};

let currentLanguage = "en";

// Initialize UI Elements
document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav logic
  setupMobileNavigation();

  // Language popover logic
  setupLanguageDropdown();

  // Voice recording simulation logic
  setupVoiceRecording();

  // Profile Filter logic
  setupProfileFilters();

  // Grievance Redressal logic
  setupComplaintSystem();

  // Dynamic collapsible cards logic
  setupCollapsibleCards();

  // Theme (Dark/Light mode) logic
  setupThemeManagement();

  // Simulated OTP Authentication flow
  setupAuthSystem();
});

/* ----------------------------------------------------
 * 1. Mobile Navigation & Tabs Routing
 * ---------------------------------------------------- */
function setupMobileNavigation() {
  const homeBtn = document.getElementById("nav-btn-home");
  const profileBtn = document.getElementById("nav-btn-profile");
  const complaintBtn = document.getElementById("nav-btn-complaint");

  const homePanel = document.getElementById("section-home-panel");
  const profilePanel = document.getElementById("section-profile-panel");
  const complaintPanel = document.getElementById("section-complaint-panel");

  const navs = [
    { btn: homeBtn, panel: homePanel },
    { btn: profileBtn, panel: profilePanel },
    { btn: complaintBtn, panel: complaintPanel }
  ];

  navs.forEach(nav => {
    nav.btn.addEventListener("click", () => {
      // Deactivate all
      navs.forEach(n => {
        n.panel.classList.add("hidden");
        n.panel.classList.remove("block");
        n.btn.classList.add("text-slate-400", "font-medium");
        n.btn.classList.remove("text-brand-blue-800", "font-bold");
      });

      // Activate clicked
      nav.panel.classList.remove("hidden");
      nav.panel.classList.add("block");
      nav.btn.classList.add("text-brand-blue-800", "font-bold");
      nav.btn.classList.remove("text-slate-400", "font-medium");
    });
  });

  // Ensure default state matches screens (on desktop show all)
  const handleResize = () => {
    if (window.innerWidth >= 768) {
      homePanel.classList.remove("hidden");
      profilePanel.classList.remove("hidden");
      complaintPanel.classList.remove("hidden");
    } else {
      // By default home is open
      navs.forEach((n, idx) => {
        if (idx === 0) {
          n.panel.classList.remove("hidden");
          n.btn.classList.add("text-brand-blue-800", "font-bold");
        } else {
          n.panel.classList.add("hidden");
          n.btn.classList.add("text-slate-400", "font-medium");
        }
      });
    }
  };

  window.addEventListener("resize", handleResize);
  handleResize(); // trigger initial layout check
}

/* ----------------------------------------------------
 * 2. Language Popover Menu Logic
 * ---------------------------------------------------- */
function setupLanguageDropdown() {
  const langBtn = document.getElementById("language-btn");
  const dropdown = document.getElementById("language-dropdown");

  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("hidden");
    dropdown.classList.toggle("scale-95");
    dropdown.classList.toggle("scale-100");
  });

  document.addEventListener("click", () => {
    dropdown.classList.add("hidden");
    dropdown.classList.remove("scale-100");
    dropdown.classList.add("scale-95");
  });

  const optionBtns = dropdown.querySelectorAll("button[data-lang]");
  optionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      setLanguage(selectedLang);
    });
  });
}

function setLanguage(lang) {
  currentLanguage = lang;
  const dict = translations[lang];

  // Update DOM text for elements with data-key mapping
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (dict[key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = dict[key];
      } else {
        el.innerText = dict[key];
      }
    }
  });

  // Unique elements
  document.getElementById("logo-text").innerText = dict["logo-text"];
  document.getElementById("current-language-label").innerText = dict["current-language-label"];
  document.getElementById("hero-title").innerText = dict["hero-title"];
  document.getElementById("hero-subtitle").innerText = dict["hero-subtitle"];
  document.getElementById("helper-text").innerText = dict["helper-text"];
  document.getElementById("processing-lbl").innerText = dict["processing-lbl"];
  document.getElementById("matched-schemes-title").querySelector("span:nth-child(2)").innerText = dict["matched-schemes-title"];
  
  // Update scheme count badge text
  updateSchemeCount();

  // Helper elements placeholder update
  const compText = document.getElementById("complaint-text");
  if (compText) compText.placeholder = dict["complaint-placeholder"];

  const trackInput = document.getElementById("tracking-input");
  if (trackInput) trackInput.placeholder = dict["tracking-placeholder"];

  // Update dynamic elements if visible
  const filePrompt = document.getElementById("file-upload-prompt");
  if (filePrompt && !filePrompt.classList.contains("attached")) {
    filePrompt.innerText = dict["upload-prompt"];
  }

  // Stepper labels
  document.getElementById("tracking-case-id-lbl").innerText = dict["tracking-case-id-lbl"];
  document.getElementById("tracking-status-badge").innerText = dict["tracking-status-badge"];
  document.getElementById("tracking-status-desc").innerText = dict["tracking-status-desc"];
}

/* ----------------------------------------------------
 * 3. Core Voice Assistant Push-to-Talk Simulation
 * ---------------------------------------------------- */
function setupVoiceRecording() {
  const micBtn = document.getElementById("mic-button");
  const waveVisualizer = document.getElementById("audio-visualizer");
  const helperText = document.getElementById("helper-text");
  const loadingSkeleton = document.getElementById("loading-skeleton");
  const schemesFeed = document.getElementById("schemes-feed");

  let isRecording = false;

  micBtn.addEventListener("click", () => {
    if (!isRecording) {
      // Start Recording State
      isRecording = true;
      micBtn.classList.remove("bg-emerald-500", "hover:bg-emerald-400");
      micBtn.classList.add("bg-red-500", "hover:bg-red-400", "pulse-ring-active");
      waveVisualizer.classList.remove("hidden");
      
      const activeDict = translations[currentLanguage];
      helperText.innerText = activeDict["mic-listening"];
      helperText.classList.remove("text-emerald-300");
      helperText.classList.add("text-red-400");

      // Stop previous processing layouts
      loadingSkeleton.classList.add("hidden");
    } else {
      // Stop Recording State & trigger search processing
      isRecording = false;
      micBtn.classList.remove("bg-red-500", "hover:bg-red-400", "pulse-ring-active");
      micBtn.classList.add("bg-emerald-500", "hover:bg-emerald-400");
      waveVisualizer.classList.add("hidden");

      const activeDict = translations[currentLanguage];
      helperText.innerText = activeDict["helper-text"];
      helperText.classList.remove("text-red-400");
      helperText.classList.add("text-emerald-300");

      // Show processing skeleton screen
      loadingSkeleton.classList.remove("hidden");
      schemesFeed.classList.add("opacity-40");

      // Simulate network processing search latency
      setTimeout(() => {
        loadingSkeleton.classList.add("hidden");
        schemesFeed.classList.remove("opacity-40");
        
        // Auto filter schemes randomly to simulate a voice response
        simulateVoiceMatching();
      }, 2200);
    }
  });
}

// Simulate matching schemes based on what the user said
function simulateVoiceMatching() {
  const occupations = ["agriculture", "laborer", "elderly", "female"];
  const randomOccupation = occupations[Math.floor(Math.random() * occupations.length)];

  // Preset occupation dropdown to the matched one
  const occSelect = document.getElementById("profile-occupation");
  occSelect.value = randomOccupation;

  // Filter schemes
  filterSchemes(
    document.getElementById("profile-state").value,
    document.getElementById("profile-income").value,
    randomOccupation,
    document.getElementById("profile-age").value
  );

  // Trigger floating speech bubble notification
  if (randomOccupation === "female") {
    showToast(
      currentLanguage === "hi" ? "महिला सशक्तिकरण और शिक्षा योजनाएं मिल गईं!" : 
      currentLanguage === "khr" ? "बेटी-छौआ कल्याण अउर शिक्षा योजना मिलल!" :
      currentLanguage === "sat" ? "Aimai ar gidra ol-parhao yojana nama lena!" :
      "Voice Query Matched Women Welfare and Education Schemes!"
    );
  } else {
    showToast(
      currentLanguage === "hi" ? "कृषि और पेंशन योजनाएं मिल गईं!" : 
      currentLanguage === "khr" ? "खेती बाड़ी और पेंशन योजना मिलल!" :
      currentLanguage === "sat" ? "Chasi ar pention yojana nama lena!" :
      "Voice Query Matched Welfare and Pension Benefits!"
    );
  }
}

/* ----------------------------------------------------
 * 4. Demographic Profile Stepper Filtering
 * ---------------------------------------------------- */
function setupProfileFilters() {
  const stateSel = document.getElementById("profile-state");
  const incomeSel = document.getElementById("profile-income");
  const occupationSel = document.getElementById("profile-occupation");
  const ageInput = document.getElementById("profile-age");

  const btnApply = document.getElementById("profile-apply");
  const btnReset = document.getElementById("profile-reset");
  const profileForm = document.getElementById("profile-filters");

  // Helper function to get current filter values and execute filter
  const executeFilter = () => {
    filterSchemes(stateSel.value, incomeSel.value, occupationSel.value, ageInput.value);
  };

  // Prevent default form submit on Enter and apply filter instead
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      executeFilter();
    });
  }

  // Real-time dynamic auto-filtering on input/change events
  if (stateSel) stateSel.addEventListener("change", executeFilter);
  if (incomeSel) incomeSel.addEventListener("change", executeFilter);
  if (occupationSel) occupationSel.addEventListener("change", executeFilter);
  if (ageInput) ageInput.addEventListener("input", executeFilter);

  // Filter schemes immediately on apply
  btnApply.addEventListener("click", () => {
    executeFilter();
    showToast(
      currentLanguage === "hi" ? "फ़िल्टर लागू कर दिया गया है!" : 
      currentLanguage === "khr" ? "फ़िल्टर लागू भेल!" :
      currentLanguage === "sat" ? "Filter lagao lena!" :
      "Demographics filters applied successfully!"
    );
  });

  // Reset dropdown filters
  btnReset.addEventListener("click", () => {
    stateSel.value = "All";
    incomeSel.value = "All";
    occupationSel.value = "All";
    ageInput.value = "";
    
    filterSchemes("All", "All", "All", "");
    
    showToast(
      currentLanguage === "hi" ? "सारे फ़िल्टर रीसेट कर दिए गए हैं।" : 
      currentLanguage === "khr" ? "सब फ़िल्टर रीसेट भेल।" :
      currentLanguage === "sat" ? "Sanam filter resetena." :
      "All profile filters reset."
    );
  });
}

function filterSchemes(state, income, occupation, age) {
  // Collapse all card details back when search filters change
  collapseAllCards();

  const cards = document.querySelectorAll("#schemes-feed > div");
  let visibleCount = 0;

  const userAge = age ? parseInt(age, 10) : NaN;

  cards.forEach(card => {
    const cardState = card.getAttribute("data-state");
    const cardIncome = card.getAttribute("data-income");
    const cardOccupation = card.getAttribute("data-occupation");

    const cardMinAge = parseInt(card.getAttribute("data-min-age") || "0", 10);
    const cardMaxAge = parseInt(card.getAttribute("data-max-age") || "120", 10);

    const stateMatch = (state === "All" || cardState === state);
    const incomeMatch = (income === "All" || cardIncome === income);
    const occMatch = (occupation === "All" || cardOccupation === occupation);
    
    const ageMatch = (isNaN(userAge) || (cardMinAge <= userAge && userAge <= cardMaxAge));

    if (stateMatch && incomeMatch && occMatch && ageMatch) {
      card.classList.remove("hidden");
      card.classList.add("block");
      visibleCount++;
    } else {
      card.classList.add("hidden");
      card.classList.remove("block");
    }
  });

  // Update badge count
  updateSchemeCount(visibleCount);

  // If none matches, render temporary notice card
  let noticeCard = document.getElementById("no-schemes-notice");
  if (visibleCount === 0) {
    if (!noticeCard) {
      noticeCard = document.createElement("div");
      noticeCard.id = "no-schemes-notice";
      noticeCard.className = "bg-slate-100 rounded-3xl p-8 text-center text-slate-500 font-bold border border-slate-200";
      document.getElementById("schemes-feed").appendChild(noticeCard);
    }
    const dict = translations[currentLanguage];
    noticeCard.innerText = dict["no-schemes-found"];
    noticeCard.classList.remove("hidden");
  } else if (noticeCard) {
    noticeCard.classList.add("hidden");
  }
}

function updateSchemeCount(countVal) {
  const badge = document.getElementById("schemes-count-badge");
  if (!badge) return;

  let count = countVal;
  if (count === undefined) {
    // Count visible cards
    count = document.querySelectorAll("#schemes-feed > div:not(.hidden):not(#no-schemes-notice)").length;
  }

  const dict = translations[currentLanguage];
  const template = dict["schemes-count-badge-template"] || "{count} Schemes Found";
  badge.innerText = template.replace("{count}", count);
}

/* ----------------------------------------------------
 * 5. Secure Anonymous Complaint Redressal Systems
 * ---------------------------------------------------- */
function setupComplaintSystem() {
  const fileInput = document.getElementById("file-upload");
  const dropArea = document.getElementById("file-drop-area");
  const attachedBadge = document.getElementById("attached-file-badge");
  const attachedName = document.getElementById("attached-file-name");
  const removeFileBtn = document.getElementById("remove-file-btn");

  const complaintText = document.getElementById("complaint-text");
  const submitBtn = document.getElementById("complaint-submit");

  const trackingInput = document.getElementById("tracking-input");
  const trackingBtn = document.getElementById("tracking-btn");
  const statusDisplay = document.getElementById("tracking-status-display");

  // File Upload Logic
  dropArea.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      attachedName.innerText = file.name;
      attachedBadge.classList.remove("hidden");
      attachedBadge.classList.add("flex");
      dropArea.classList.add("hidden");
    }
  });

  removeFileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    fileInput.value = "";
    attachedBadge.classList.add("hidden");
    attachedBadge.classList.remove("flex");
    dropArea.classList.remove("hidden");
  });

  // Complaint Submit Simulation
  submitBtn.addEventListener("click", () => {
    if (!complaintText.value.trim() && !fileInput.value) {
      showToast(
        currentLanguage === "hi" ? "कृपया शिकायत लिखें या कोई फ़ाइल संलग्न करें!" : 
        currentLanguage === "khr" ? "शिकायत लिखा या कोनो सबूत जोड़ा!" :
        currentLanguage === "sat" ? "Nongde report olme ya capture-me!" :
        "Please provide complaint details or evidence file."
      , true);
      return;
    }

    // Generate random tracking code
    const randId = "GRM-" + Math.floor(10000 + Math.random() * 90000);
    const activeDict = translations[currentLanguage];
    
    // Clear fields
    complaintText.value = "";
    fileInput.value = "";
    attachedBadge.classList.add("hidden");
    attachedBadge.classList.remove("flex");
    dropArea.classList.remove("hidden");

    // Copy to tracking field
    trackingInput.value = randId;

    // Show toast alerts
    const successMsg = activeDict["toast-complaint-success"].replace("{id}", randId);
    showToast(successMsg);

    // Auto trigger check case
    setTimeout(() => {
      trackCase(randId);
    }, 1000);
  });

  // Tracking Action
  trackingBtn.addEventListener("click", () => {
    const val = trackingInput.value.trim();
    if (!val) return;
    trackCase(val);
  });
}

function trackCase(caseId) {
  const statusDisplay = document.getElementById("tracking-status-display");
  const caseIdLbl = document.getElementById("tracking-case-id-lbl");
  const statusBadge = document.getElementById("tracking-status-badge");
  const statusDesc = document.getElementById("tracking-status-desc");
  
  const progressBar = document.getElementById("tracking-bar");
  const nodeResolve = document.getElementById("node-resolve");
  const lblResolve = document.getElementById("lbl-resolve");

  statusDisplay.classList.remove("hidden");
  caseIdLbl.innerText = `${currentLanguage === "hi" ? "मामला संख्या" : currentLanguage === "khr" ? "केस नंबर" : "Case ID"}: #${caseId}`;

  // Custom states based on case patterns
  if (caseId.startsWith("GRM-20")) {
    // Review active state
    statusBadge.innerText = currentLanguage === "hi" ? "जांच सक्रिय" : currentLanguage === "khr" ? "जांच चालू हउ" : "Investigation Active";
    statusBadge.className = "text-xs font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-100";
    statusDesc.innerText = currentLanguage === "hi" ? "जांच अधिकारी नियुक्त। पंचायत सचिव से जानकारी मांगी गई है।" : 
                          currentLanguage === "khr" ? "जांच अधिकारी तय करल गेल हउ। पंचायत सचिव से जवाब मांगल गेल हउ।" :
                          "Inquiry officer assigned. Information requested from Panchayat Officer.";
    
    progressBar.style.width = "50%";
    nodeResolve.className = "w-3.5 h-3.5 rounded-full bg-slate-300 border-2 border-white shadow-sm";
    lblResolve.className = "text-[9px] font-bold text-slate-500 mt-1";
  } else {
    // Success / Filed state
    statusBadge.innerText = currentLanguage === "hi" ? "शिकायत दर्ज" : currentLanguage === "khr" ? "दर्ज भेल" : "Complaint Filed";
    statusBadge.className = "text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100";
    statusDesc.innerText = currentLanguage === "hi" ? "आपकी गुमनाम शिकायत दर्ज हो गई है। प्रारंभिक समीक्षा शुरू हो रही है।" :
                          currentLanguage === "khr" ? "तोहर शिकायत दर्ज भेल। जांच प्रक्रिया जल्दी शुरू हत।" :
                          "Anonymous complaint filed. Initial review queue started.";

    progressBar.style.width = "0%";
    nodeResolve.className = "w-3.5 h-3.5 rounded-full bg-slate-300 border-2 border-white shadow-sm";
    lblResolve.className = "text-[9px] font-bold text-slate-500 mt-1";
  }
}

/* ----------------------------------------------------
 * 6. Floating Accessible Toast Alerts
 * ---------------------------------------------------- */
function showToast(message, isError = false) {
  // Check if previous toast exists and delete
  const oldToast = document.getElementById("floating-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.id = "floating-toast";
  toast.className = `fixed top-20 right-4 left-4 md:left-auto md:w-96 p-4 rounded-2xl shadow-2xl border text-sm font-bold transition-all duration-300 z-50 flex items-center space-x-3 transform translate-y-2 opacity-0 ${
    isError 
      ? "bg-red-50 text-red-800 border-red-100" 
      : "bg-white text-brand-blue-900 border-slate-100"
  }`;

  // Icon
  const iconHtml = isError
    ? `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
         <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
       </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
         <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
       </svg>`;

  toast.innerHTML = `
    <div class="flex-shrink-0">${iconHtml}</div>
    <div class="flex-1">${message}</div>
    <button type="button" class="text-slate-400 hover:text-slate-600 font-extrabold focus:outline-none" onclick="this.parentElement.remove()">×</button>
  `;

  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100");
  }, 50);

  // Auto disappear
  setTimeout(() => {
    toast.classList.remove("translate-y-0", "opacity-100");
    toast.classList.add("translate-y-2", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* ----------------------------------------------------
 * 7. Collapsible Details Cards Logic
 * ---------------------------------------------------- */
function setupCollapsibleCards() {
  const toggleButtons = document.querySelectorAll(".toggle-details-btn");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".relative");
      const details = card.querySelector(".scheme-details");
      const textSpan = btn.querySelector("span[data-key]");
      const chevron = btn.querySelector("svg");

      const isCollapsed = details.classList.contains("hidden");

      if (isCollapsed) {
        // Expand
        details.classList.remove("hidden");
        // Update translation key and translate text
        textSpan.setAttribute("data-key", "btn-hide-details");
        const dict = translations[currentLanguage];
        textSpan.innerText = dict["btn-hide-details"];
        // Rotate chevron
        chevron.classList.add("rotate-180");
      } else {
        // Collapse
        details.classList.add("hidden");
        // Update translation key and translate text
        textSpan.setAttribute("data-key", "btn-view-details");
        const dict = translations[currentLanguage];
        textSpan.innerText = dict["btn-view-details"];
        // Rotate chevron back
        chevron.classList.remove("rotate-180");
      }
    });
  });
}

function collapseAllCards() {
  const toggleButtons = document.querySelectorAll(".toggle-details-btn");
  toggleButtons.forEach((btn) => {
    const card = btn.closest(".relative");
    const details = card.querySelector(".scheme-details");
    const textSpan = btn.querySelector("span[data-key]");
    const chevron = btn.querySelector("svg");

    if (details && !details.classList.contains("hidden")) {
      details.classList.add("hidden");
      textSpan.setAttribute("data-key", "btn-view-details");
      const dict = translations[currentLanguage];
      textSpan.innerText = dict["btn-view-details"];
      chevron.classList.remove("rotate-180");
    }
  });
}

/* ----------------------------------------------------
 * 8. Theme Management (Dark/Light mode) Logic
 * ---------------------------------------------------- */
function setupThemeManagement() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-toggle-sun");
  const moonIcon = document.getElementById("theme-toggle-moon");

  function updateThemeUI() {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      sunIcon.classList.remove("hidden");
      moonIcon.classList.add("hidden");
    } else {
      sunIcon.classList.add("hidden");
      moonIcon.classList.remove("hidden");
    }
  }

  // Initial Sync
  updateThemeUI();

  themeToggleBtn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeUI();
  });

  // Listen for system preference changes
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    // Only update if the user hasn't explicitly set a preference
    if (!localStorage.getItem("theme")) {
      if (e.matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      updateThemeUI();
    }
  });
}

/* ----------------------------------------------------
 * 9. Simulated OTP User Authentication Flow
 * ---------------------------------------------------- */
function setupAuthSystem() {
  const modal = document.getElementById("auth-modal");
  const closeBtn = document.getElementById("auth-close-btn");
  const stepPhone = document.getElementById("auth-step-phone");
  const stepOtp = document.getElementById("auth-step-otp");
  const phoneInput = document.getElementById("auth-phone-input");
  const otpInput = document.getElementById("auth-otp-input");
  const sendOtpBtn = document.getElementById("auth-send-otp-btn");
  const verifyOtpBtn = document.getElementById("auth-verify-otp-btn");
  const headerContainer = document.getElementById("auth-header-container");

  function openModal() {
    modal.classList.remove("hidden");
    stepPhone.classList.remove("hidden");
    stepOtp.classList.add("hidden");
    phoneInput.value = "";
    otpInput.value = "";
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  // Open / Close events
  headerContainer.addEventListener("click", (e) => {
    const trigger = e.target.closest("#auth-modal-btn");
    if (trigger) {
      openModal();
    }
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Step 1: Send OTP
  sendOtpBtn.addEventListener("click", () => {
    const phone = phoneInput.value.trim();
    if (phone.length !== 10 || isNaN(phone)) {
      const msg = currentLanguage === "hi" ? "कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें!" :
                  currentLanguage === "khr" ? "10 अंक के मोबाइल नंबर लिखा!" :
                  currentLanguage === "sat" ? "10-digit mobile number olme!" :
                  "Please enter a valid 10-digit mobile number!";
      showToast(msg, true);
      return;
    }
    // Transition to OTP step
    stepPhone.classList.add("hidden");
    stepOtp.classList.remove("hidden");
    otpInput.value = "";
    otpInput.focus();
  });

  // Step 2: Verify OTP
  verifyOtpBtn.addEventListener("click", () => {
    const code = otpInput.value.trim();
    if (code !== "1234") {
      const msg = currentLanguage === "hi" ? "गलत ओटीपी! कृपया 1234 दर्ज करें।" :
                  currentLanguage === "khr" ? "गलत ओटीपी! 1234 लिखा।" :
                  currentLanguage === "sat" ? "Wrong OTP! 1234 olme." :
                  "Invalid OTP code! Please use mock code 1234.";
      showToast(msg, true);
      return;
    }

    // Mock Login Success
    const mockUser = {
      name: "Sunita Devi",
      phone: phoneInput.value.trim(),
      state: "Jharkhand",
      income: "0-100000",
      occupation: "female",
      age: "28"
    };

    localStorage.setItem("authenticatedUser", JSON.stringify(mockUser));
    closeModal();
    renderAuthenticatedState(mockUser);

    const successMsg = currentLanguage === "hi" ? "साइन इन सफल! स्वागत है सुनीता देवी।" :
                       currentLanguage === "khr" ? "साइन इन सफल! स्वागत हउ सुनीता देवी।" :
                       currentLanguage === "sat" ? "Sign in successfully! Welcome Sunita Devi." :
                       "Sign In successful! Welcome Sunita Devi.";
    showToast(successMsg);
  });

  // Render states
  function renderAuthenticatedState(user) {
    headerContainer.innerHTML = `
      <div class="relative">
        <button id="user-profile-menu-btn" class="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-3 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-emerald-300/50 cursor-pointer">
          <div class="w-6 h-6 rounded-full bg-white text-emerald-700 flex items-center justify-center font-extrabold text-xs shadow-inner">
            ${user.name.charAt(0)}
          </div>
          <span class="max-w-[90px] truncate text-xs">${user.name}</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        <div id="user-profile-dropdown" class="hidden absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden z-50 transition-all duration-150 transform scale-95 origin-top-right">
          <div class="py-1">
            <div class="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
              <p class="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Logged In As</p>
              <p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">+91 ${user.phone}</p>
            </div>
            <button id="auth-signout-btn" class="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold flex items-center space-x-2 transition-colors cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span data-key="auth-signout">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    `;

    // Connect Dropdown Events
    const menuBtn = document.getElementById("user-profile-menu-btn");
    const dropdown = document.getElementById("user-profile-dropdown");
    const signoutBtn = document.getElementById("auth-signout-btn");

    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("hidden");
      dropdown.classList.toggle("scale-95");
      dropdown.classList.toggle("scale-100");
    });

    document.addEventListener("click", () => {
      dropdown.classList.add("hidden");
      dropdown.classList.remove("scale-100");
      dropdown.classList.add("scale-95");
    });

    signoutBtn.addEventListener("click", () => {
      localStorage.removeItem("authenticatedUser");
      renderSignedOutState();
      
      // Reset Form fields
      document.getElementById("profile-state").value = "All";
      document.getElementById("profile-income").value = "All";
      document.getElementById("profile-occupation").value = "All";
      document.getElementById("profile-age").value = "";
      filterSchemes("All", "All", "All", "");

      const signoutMsg = currentLanguage === "hi" ? "सफलतापूर्वक साइन आउट कर दिया गया।" :
                         currentLanguage === "khr" ? "साइन आउट भेल।" :
                         currentLanguage === "sat" ? "Successfully signed out." :
                         "Successfully signed out.";
      showToast(signoutMsg);
    });

    // Auto Pre-fill and Filter demographics
    document.getElementById("profile-state").value = user.state;
    document.getElementById("profile-income").value = user.income;
    document.getElementById("profile-occupation").value = user.occupation;
    document.getElementById("profile-age").value = user.age;
    
    filterSchemes(user.state, user.income, user.occupation, user.age);
    
    // Translate new buttons
    setLanguage(currentLanguage);
  }

  function renderSignedOutState() {
    headerContainer.innerHTML = `
      <button id="auth-modal-btn" class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-2 px-3.5 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-emerald-300/50 cursor-pointer" aria-label="Sign In">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 01-3-3h3a3 3 0 013 3v1" />
        </svg>
        <span data-key="btn-signin-nav">Sign In</span>
      </button>
    `;
    setLanguage(currentLanguage);
  }

  // Load session from storage if exists
  const savedUser = localStorage.getItem("authenticatedUser");
  if (savedUser) {
    try {
      renderAuthenticatedState(JSON.parse(savedUser));
    } catch(e) {
      renderSignedOutState();
      const stateSel = document.getElementById("profile-state");
      const incomeSel = document.getElementById("profile-income");
      const occupationSel = document.getElementById("profile-occupation");
      const ageInput = document.getElementById("profile-age");
      if (stateSel && incomeSel && occupationSel && ageInput) {
        filterSchemes(stateSel.value, incomeSel.value, occupationSel.value, ageInput.value);
      }
    }
  } else {
    renderSignedOutState();
    const stateSel = document.getElementById("profile-state");
    const incomeSel = document.getElementById("profile-income");
    const occupationSel = document.getElementById("profile-occupation");
    const ageInput = document.getElementById("profile-age");
    if (stateSel && incomeSel && occupationSel && ageInput) {
      filterSchemes(stateSel.value, incomeSel.value, occupationSel.value, ageInput.value);
    }
  }
}
