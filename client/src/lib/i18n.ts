import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.alerts": "Alerts",
      "nav.report": "Report Incident",
      "nav.map": "Map",
      "nav.health": "Health Centers",
      "nav.ngos": "NGOs",
      "nav.register_ngo": "Register NGO",
      
      // Alerts
      "alerts.title": "Disaster Alerts",
      "alerts.high": "High Risk",
      "alerts.medium": "Medium Risk", 
      "alerts.low": "Low Risk",
      "alerts.refresh": "Auto-refresh every 5 minutes",
      
      // Incident Reporting
      "report.title": "Report Incident",
      "report.type": "Disaster Type",
      "report.description": "Description",
      "report.location": "Location",
      "report.submit": "Submit Report",
      "report.success": "Report submitted successfully",
      
      // SOS
      "sos.button": "Emergency SOS",
      "sos.message": "Ambulance request sent to {{hospital}} - ETA {{eta}} mins",
      
      // Health Centers
      "health.title": "Nearby Health Centers",
      "health.search": "Search for health centers...",
      "health.distance": "{{distance}} km away",
      
      // NGOs
      "ngos.title": "NGO Partners",
      "ngos.search": "Search NGOs...",
      "ngos.register": "Register Your NGO",
      "ngos.services": "Services: {{services}}",
      "ngos.areas": "Areas: {{areas}}"
    }
  },
  hi: {
    translation: {
      // Navigation
      "nav.alerts": "अलर्ट",
      "nav.report": "घटना रिपोर्ट करें",
      "nav.map": "मानचित्र",
      "nav.health": "स्वास्थ्य केंद्र",
      "nav.ngos": "एनजीओ",
      "nav.register_ngo": "एनजीओ पंजीकरण",
      
      // Alerts
      "alerts.title": "आपदा अलर्ट",
      "alerts.high": "उच्च जोखिम",
      "alerts.medium": "मध्यम जोखिम",
      "alerts.low": "कम जोखिम",
      "alerts.refresh": "हर 5 मिनट में ऑटो-रिफ्रेश",
      
      // Incident Reporting
      "report.title": "घटना रिपोर्ट करें",
      "report.type": "आपदा का प्रकार",
      "report.description": "विवरण",
      "report.location": "स्थान",
      "report.submit": "रिपोर्ट सबमिट करें",
      "report.success": "रिपोर्ट सफलतापूर्वक सबमिट की गई",
      
      // SOS
      "sos.button": "आपातकालीन SOS",
      "sos.message": "{{hospital}} को एम्बुलेंस अनुरोध भेजा गया - ETA {{eta}} मिनट",
      
      // Health Centers
      "health.title": "निकटतम स्वास्थ्य केंद्र",
      "health.search": "स्वास्थ्य केंद्र खोजें...",
      "health.distance": "{{distance}} किमी दूर",
      
      // NGOs
      "ngos.title": "एनजीओ साझेदार",
      "ngos.search": "एनजीओ खोजें...",
      "ngos.register": "अपना एनजीओ पंजीकृत करें",
      "ngos.services": "सेवाएं: {{services}}",
      "ngos.areas": "क्षेत्र: {{areas}}"
    }
  },
  bn: {
    translation: {
      // Navigation
      "nav.alerts": "সতর্কবার্তা",
      "nav.report": "ঘটনা রিপোর্ট করুন",
      "nav.map": "মানচিত্র",
      "nav.health": "স্বাস্থ্য কেন্দ্র",
      "nav.ngos": "এনজিও",
      "nav.register_ngo": "এনজিও নিবন্ধন",
      
      // Alerts
      "alerts.title": "দুর্যোগ সতর্কবার্তা",
      "alerts.high": "উচ্চ ঝুঁকি",
      "alerts.medium": "মধ্যম ঝুঁকি",
      "alerts.low": "কম ঝুঁকি",
      "alerts.refresh": "প্রতি ৫ মিনিটে অটো-রিফ্রেশ",
      
      // Incident Reporting
      "report.title": "ঘটনা রিপোর্ট করুন",
      "report.type": "দুর্যোগের ধরন",
      "report.description": "বিবরণ",
      "report.location": "অবস্থান",
      "report.submit": "রিপোর্ট জমা দিন",
      "report.success": "রিপোর্ট সফলভাবে জমা দেওয়া হয়েছে",
      
      // SOS
      "sos.button": "জরুরি SOS",
      "sos.message": "{{hospital}} এ অ্যাম্বুলেন্স অনুরোধ পাঠানো হয়েছে - ETA {{eta}} মিনিট",
      
      // Health Centers
      "health.title": "নিকটস্থ স্বাস্থ্য কেন্দ্র",
      "health.search": "স্বাস্থ্য কেন্দ্র অনুসন্ধান করুন...",
      "health.distance": "{{distance}} কিমি দূরে",
      
      // NGOs
      "ngos.title": "এনজিও অংশীদার",
      "ngos.search": "এনজিও অনুসন্ধান করুন...",
      "ngos.register": "আপনার এনজিও নিবন্ধন করুন",
      "ngos.services": "সেবা: {{services}}",
      "ngos.areas": "এলাকা: {{areas}}"
    }
  },
  // Tamil
  ta: {
    translation: {
      "nav.alerts": "எச்சரிக்கைகள்",
      "nav.report": "சம்பவத்தை புகாரளி",
      "nav.map": "வரைபடம்",
      "nav.health": "சுகாதார மையங்கள்",
      "nav.ngos": "தன்னார்வ நிறுவனங்கள்",
      "nav.register_ngo": "தன்னார்வ நிறுவனம் பதிவு",
      "alerts.title": "பேரழிவு எச்சரிக்கைகள்",
      "alerts.high": "உயர் ஆபத்து",
      "alerts.medium": "நடுத்தர ஆபத்து",
      "alerts.low": "குறைந்த ஆபத்து",
      "alerts.refresh": "ஒவ்வொரு 5 நிமிடங்களுக்கும் தானாக புதுப்பிக்கவும்",
      "report.title": "சம்பவத்தை புகாரளிக்கவும்",
      "report.type": "பேரழிவு வகை",
      "report.description": "விளக்கம்",
      "report.location": "இடம்",
      "report.submit": "அறிக்கையை சமர்ப்பிக்கவும்",
      "report.success": "அறிக்கை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது",
      "sos.button": "அவசர SOS",
      "sos.message": "{{hospital}} க்கு ஆம்புலன்ஸ் கோரிக்கை அனுப்பப்பட்டது - ETA {{eta}} நிமிடங்கள்",
      "health.title": "அருகிலுள்ள சுகாதார மையங்கள்",
      "health.search": "சுகாதார மையங்களைத் தேடுங்கள்...",
      "health.distance": "{{distance}} கிமீ தூரம்",
      "ngos.title": "தன்னார்வ நிறுவன கூட்டாளர்கள்",
      "ngos.search": "தன்னார்வ நிறுவனங்களைத் தேடுங்கள்...",
      "ngos.register": "உங்கள் தன்னார்வ நிறுவனத்தை பதிவு செய்யுங்கள்",
      "ngos.services": "சேவைகள்: {{services}}",
      "ngos.areas": "பகுதிகள்: {{areas}}"
    }
  },
  // Telugu
  te: {
    translation: {
      "nav.alerts": "హెచ్చరికలు",
      "nav.report": "సంఘటనను నివేదించండి",
      "nav.map": "మ్యాప్",
      "nav.health": "ఆరోగ్య కేంద్రాలు",
      "nav.ngos": "స్వచ్ఛంద సంస్థలు",
      "nav.register_ngo": "స్వచ్ఛంద సంస్థ నమోదు",
      "alerts.title": "విపత్తు హెచ్చరికలు",
      "alerts.high": "అధిక ప్రమాదం",
      "alerts.medium": "మధ్యస్థ ప్రమాదం",
      "alerts.low": "తక్కువ ప్రమాదం",
      "alerts.refresh": "ప్రతి 5 నిమిషాలకు స్వయంచాలకంగా రిఫ్రెష్",
      "report.title": "సంఘటనను నివేదించండి",
      "report.type": "విపత్తు రకం",
      "report.description": "వివరణ",
      "report.location": "స్థానం",
      "report.submit": "నివేదికను సమర్పించండి",
      "report.success": "నివేదిక విజయవంతంగా సమర్పించబడింది",
      "sos.button": "అత్యవసర SOS",
      "sos.message": "{{hospital}} కు అంబులెన్స్ అభ్యర్థన పంపబడింది - ETA {{eta}} నిమిషాలు",
      "health.title": "సమీపంలోని ఆరోగ్య కేంద్రాలు",
      "health.search": "ఆరోగ్య కేంద్రాలను వెతకండి...",
      "health.distance": "{{distance}} కిమీ దూరంలో",
      "ngos.title": "స్వచ్ఛంద సంస్థ భాగస్వాములు",
      "ngos.search": "స్వచ్ఛంద సంస్థలను వెతకండి...",
      "ngos.register": "మీ స్వచ్ఛంద సంస్థను నమోదు చేసుకోండి",
      "ngos.services": "సేవలు: {{services}}",
      "ngos.areas": "ప్రాంతాలు: {{areas}}"
    }
  },
  // Marathi
  mr: {
    translation: {
      "nav.alerts": "इशारे",
      "nav.report": "घटना नोंदवा",
      "nav.map": "नकाशा",
      "nav.health": "आरोग्य केंद्रे",
      "nav.ngos": "स्वयंसेवी संस्था",
      "nav.register_ngo": "स्वयंसेवी संस्था नोंदणी",
      "alerts.title": "आपत्ती इशारे",
      "alerts.high": "उच्च धोका",
      "alerts.medium": "मध्यम धोका",
      "alerts.low": "कमी धोका",
      "alerts.refresh": "दर 5 मिनिटांनी स्वयंचलित रिफ्रेश",
      "report.title": "घटना नोंदवा",
      "report.type": "आपत्तीचा प्रकार",
      "report.description": "वर्णन",
      "report.location": "स्थान",
      "report.submit": "अहवाल सादर करा",
      "report.success": "अहवाल यशस्वीरित्या सादर केला",
      "sos.button": "आणीबाणी SOS",
      "sos.message": "{{hospital}} ला रुग्णवाहिका विनंती पाठवली - ETA {{eta}} मिनिटे",
      "health.title": "जवळील आरोग्य केंद्रे",
      "health.search": "आरोग्य केंद्रे शोधा...",
      "health.distance": "{{distance}} किमी अंतरावर",
      "ngos.title": "स्वयंसेवी संस्था भागीदार",
      "ngos.search": "स्वयंसेवी संस्था शोधा...",
      "ngos.register": "तुमची स्वयंसेवी संस्था नोंदवा",
      "ngos.services": "सेवा: {{services}}",
      "ngos.areas": "क्षेत्रे: {{areas}}"
    }
  },
  // Gujarati
  gu: {
    translation: {
      "nav.alerts": "ચેતવણીઓ",
      "nav.report": "ઘટના જાણ કરો",
      "nav.map": "નકશો",
      "nav.health": "આરોગ્ય કેન્દ્રો",
      "nav.ngos": "સ્વયંસેવી સંસ્થાઓ",
      "nav.register_ngo": "સ્વયંસેવી સંસ્થા નોંધણી",
      "alerts.title": "આપત્તિ ચેતવણીઓ",
      "alerts.high": "ઉચ્ચ જોખમ",
      "alerts.medium": "મધ્યમ જોખમ",
      "alerts.low": "નીચું જોખમ",
      "alerts.refresh": "દર 5 મિનિટે ઓટો-રિફ્રેશ",
      "report.title": "ઘટના જાણ કરો",
      "report.type": "આપત્તિનો પ્રકાર",
      "report.description": "વર્ણન",
      "report.location": "સ્થાન",
      "report.submit": "રિપોર્ટ સબમિટ કરો",
      "report.success": "રિપોર્ટ સફળતાપૂર્વક સબમિટ થઈ",
      "sos.button": "કટોકટી SOS",
      "sos.message": "{{hospital}} ને એમ્બ્યુલન્સ વિનંતી મોકલી - ETA {{eta}} મિનિટ",
      "health.title": "નજીકના આરોગ્य કેન્દ્રો",
      "health.search": "આરોગ્य કેન્દ્રો શોધો...",
      "health.distance": "{{distance}} કિમી દૂર",
      "ngos.title": "સ્વયંસેવી સંસ્થા ભાગીદારો",
      "ngos.search": "સ્વયંસેવી સંસ્થાઓ શોધો...",
      "ngos.register": "તમારી સ્વયંસેવી સંસ્થા નોંધાવો",
      "ngos.services": "સેવાઓ: {{services}}",
      "ngos.areas": "વિસ્તારો: {{areas}}"
    }
  },
  // Kannada
  kn: {
    translation: {
      "nav.alerts": "ಎಚ್ಚರಿಕೆಗಳು",
      "nav.report": "ಘಟನೆಯನ್ನು ವರದಿ ಮಾಡಿ",
      "nav.map": "ನಕ್ಷೆ",
      "nav.health": "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು",
      "nav.ngos": "ಸ್ವಯಂಸೇವಾ ಸಂಸ್ಥೆಗಳು",
      "nav.register_ngo": "ಸ್ವಯಂಸೇವಾ ಸಂಸ್ಥೆ ನೋಂದಣಿ",
      "alerts.title": "ವಿಪತ್ತು ಎಚ್ಚರಿಕೆಗಳು",
      "alerts.high": "ಹೆಚ್ಚಿನ ಅಪಾಯ",
      "alerts.medium": "ಮಧ್ಯಮ ಅಪಾಯ",
      "alerts.low": "ಕಡಿಮೆ ಅಪಾಯ",
      "alerts.refresh": "ಪ್ರತಿ 5 ನಿಮಿಷಗಳಿಗೊಮ್ಮೆ ಸ್ವಯಂ-ರಿಫ್ರೆಶ್",
      "report.title": "ಘಟನೆಯನ್ನು ವರದಿ ಮಾಡಿ",
      "report.type": "ವಿಪತ್ತಿನ ಪ್ರಕಾರ",
      "report.description": "ವಿವರಣೆ",
      "report.location": "ಸ್ಥಳ",
      "report.submit": "ವರದಿಯನ್ನು ಸಲ್ಲಿಸಿ",
      "report.success": "ವರದಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ",
      "sos.button": "ತುರ್ತು SOS",
      "sos.message": "{{hospital}} ಗೆ ಆಂಬುಲೆನ್ಸ್ ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿದೆ - ETA {{eta}} ನಿಮಿಷಗಳು",
      "health.title": "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು",
      "health.search": "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ...",
      "health.distance": "{{distance}} ಕಿಮೀ ದೂರದಲ್ಲಿ",
      "ngos.title": "ಸ್ವಯಂಸೇವಾ ಸಂಸ್ಥೆ ಪಾಲುದಾರರು",
      "ngos.search": "ಸ್ವಯಂಸೇವಾ ಸಂಸ್ಥೆಗಳನ್ನು ಹುಡುಕಿ...",
      "ngos.register": "ನಿಮ್ಮ ಸ್ವಯಂಸೇವಾ ಸಂಸ್ಥೆಯನ್ನು ನೋಂದಾಯಿಸಿ",
      "ngos.services": "ಸೇವೆಗಳು: {{services}}",
      "ngos.areas": "ಪ್ರದೇಶಗಳು: {{areas}}"
    }
  },
  // Malayalam
  ml: {
    translation: {
      "nav.alerts": "മുന്നറിയിപ്പുകൾ",
      "nav.report": "സംഭവം റിപ്പോർട്ട് ചെയ്യുക",
      "nav.map": "ഭൂപടം",
      "nav.health": "ആരോഗ്യ കേന്ദ്രങ്ങൾ",
      "nav.ngos": "സ്വയംസേവക സംഘടനകൾ",
      "nav.register_ngo": "സ്വയംസേവക സംഘടന രജിസ്ട്രേഷൻ",
      "alerts.title": "ദുരന്ത മുന്നറിയിപ്പുകൾ",
      "alerts.high": "ഉയർന്ന അപകടം",
      "alerts.medium": "ഇടത്തരം അപകടം",
      "alerts.low": "കുറഞ്ഞ അപകടം",
      "alerts.refresh": "ഓരോ 5 മിനിറ്റിലും ഓട്ടോ-റിഫ്രഷ്",
      "report.title": "സംഭവം റിപ്പോർട്ട് ചെയ്യുക",
      "report.type": "ദുരന്തത്തിന്റെ തരം",
      "report.description": "വിവരണം",
      "report.location": "സ്ഥലം",
      "report.submit": "റിപ്പോർട്ട് സമർപ്പിക്കുക",
      "report.success": "റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു",
      "sos.button": "അടിയന്തര SOS",
      "sos.message": "{{hospital}} ലേക്ക് ആംബുലൻസ് അഭ്യർത്ഥന അയച്ചു - ETA {{eta}} മിനിറ്റ്",
      "health.title": "അടുത്തുള്ള ആരോഗ്യ കേന്ദ്രങ്ങൾ",
      "health.search": "ആരോഗ്യ കേന്ദ്രങ്ങൾ തിരയുക...",
      "health.distance": "{{distance}} കിമീ അകലെ",
      "ngos.title": "സ്വയംസേവക സംഘടന പങ്കാളികൾ",
      "ngos.search": "സ്വയംസേവക സംഘടനകൾ തിരയുക...",
      "ngos.register": "നിങ്ങളുടെ സ്വയംസേവക സംഘടന രജിസ്റ്റർ ചെയ്യുക",
      "ngos.services": "സേവനങ്ങൾ: {{services}}",
      "ngos.areas": "പ്രദേശങ്ങൾ: {{areas}}"
    }
  },
  // Adding 44 more languages with basic structure (professional translation services would be needed for accuracy)
  or: { translation: { "nav.alerts": "ଚେତାବନୀ", "nav.report": "ଘଟଣା ରିପୋର୍ଟ କରନ୍ତୁ", "nav.map": "ମାନଚିତ୍ର", "nav.health": "ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର", "nav.ngos": "ଏନଜିଓ", "nav.register_ngo": "ଏନଜିଓ ପଞ୍ଜୀକରଣ", "alerts.title": "ବିପର୍ଯ୍ୟୟ ଚେତାବନୀ", "alerts.high": "ଉଚ୍ଚ ବିପଦ", "alerts.medium": "ମଧ୍ୟମ ବିପଦ", "alerts.low": "କମ୍ ବିପଦ", "alerts.refresh": "ପ୍ରତି 5 ମିନିଟରେ ଅଟୋ-ରିଫ୍ରେଶ", "report.title": "ଘଟଣା ରିପୋର୍ଟ କରନ୍ତୁ", "report.type": "ବିପର୍ଯ୍ୟୟ ପ୍ରକାର", "report.description": "ବର୍ଣ୍ଣନା", "report.location": "ସ୍ଥାନ", "report.submit": "ରିପୋର୍ଟ ଦାଖଲ କରନ୍ତୁ", "report.success": "ରିପୋର୍ଟ ସଫଳତାର ସହ ଦାଖଲ ହୋଇଛି", "sos.button": "ଜରୁରୀ SOS", "sos.message": "{{hospital}} କୁ ଆମ୍ବୁଲାନ୍ସ ଅନୁରୋଧ ପଠାଯାଇଛି - ETA {{eta}} ମିନିଟ", "health.title": "ନିକଟସ୍ଥ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର", "health.search": "ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର ଖୋଜନ୍ତୁ...", "health.distance": "{{distance}} କିମି ଦୂରେ", "ngos.title": "ଏନଜିଓ ସହଯୋଗୀ", "ngos.search": "ଏନଜିଓ ଖୋଜନ୍ତୁ...", "ngos.register": "ଆପଣଙ୍କ ଏନଜିଓ ପଞ୍ଜୀକରଣ କରନ୍ତୁ", "ngos.services": "ସେବା: {{services}}", "ngos.areas": "କ୍ଷେତ୍ର: {{areas}}" } },
  pa: { translation: { "nav.alerts": "ਅਲਰਟ", "nav.report": "ਘਟਨਾ ਰਿਪੋਰਟ ਕਰੋ", "nav.map": "ਨਕਸ਼ਾ", "nav.health": "ਸਿਹਤ ਕੇਂਦਰ", "nav.ngos": "ਐਨਜੀਓ", "nav.register_ngo": "ਐਨਜੀਓ ਰਜਿਸਟਰੇਸ਼ਨ", "alerts.title": "ਤਬਾਹੀ ਅਲਰਟ", "alerts.high": "ਉੱਚ ਖਤਰਾ", "alerts.medium": "ਮਿਆਨਾ ਖਤਰਾ", "alerts.low": "ਘੱਟ ਖਤਰਾ", "alerts.refresh": "ਹਰ 5 ਮਿੰਟ ਬਾਅਦ ਆਟੋ-ਰਿਫ੍ਰੈਸ਼", "report.title": "ਘਟਨਾ ਰਿਪੋਰਟ ਕਰੋ", "report.type": "ਤਬਾਹੀ ਦੀ ਕਿਸਮ", "report.description": "ਵਰਣਨ", "report.location": "ਸਥਾਨ", "report.submit": "ਰਿਪੋਰਟ ਜਮਾਂ ਕਰੋ", "report.success": "ਰਿਪੋਰਟ ਸਫਲਤਾਪੂਰਵਕ ਜਮਾਂ ਹੋਈ", "sos.button": "ਐਮਰਜੈਂਸੀ SOS", "sos.message": "{{hospital}} ਨੂੰ ਐਂਬੂਲੈਂਸ ਬੇਨਤੀ ਭੇਜੀ ਗਈ - ETA {{eta}} ਮਿੰਟ", "health.title": "ਨਜ਼ਦੀਕੀ ਸਿਹਤ ਕੇਂਦਰ", "health.search": "ਸਿਹਤ ਕੇਂਦਰ ਖੋਜੋ...", "health.distance": "{{distance}} ਕਿਮੀ ਦੂਰ", "ngos.title": "ਐਨਜੀਓ ਭਾਗੀਦਾਰ", "ngos.search": "ਐਨਜੀਓ ਖੋਜੋ...", "ngos.register": "ਆਪਣਾ ਐਨਜੀਓ ਰਜਿਸਟਰ ਕਰੋ", "ngos.services": "ਸੇਵਾਵਾਂ: {{services}}", "ngos.areas": "ਖੇਤਰ: {{areas}}" } },
  as: { translation: { "nav.alerts": "সতৰ্কবাণী", "nav.report": "ঘটনা নথিভুক্ত কৰক", "nav.map": "মানচিত্ৰ", "nav.health": "স্বাস্থ্য কেন্দ্ৰ", "nav.ngos": "এনজিঅ'", "nav.register_ngo": "এনজিঅ' পঞ্জীয়ন", "alerts.title": "দুৰ্যোগ সতৰ্কবাণী", "alerts.high": "উচ্চ বিপদ", "alerts.medium": "মধ্যমীয়া বিপদ", "alerts.low": "কম বিপদ", "alerts.refresh": "প্ৰতি ৫ মিনিটত স্বয়ংক্ৰিয় পুনঃসতেজকৰণ", "report.title": "ঘটনা নথিভুক্ত কৰক", "report.type": "দুৰ্যোগৰ প্ৰকাৰ", "report.description": "বিৱৰণ", "report.location": "স্থান", "report.submit": "প্ৰতিবেদন দাখিল কৰক", "report.success": "প্ৰতিবেদন সফলভাৱে দাখিল কৰা হৈছে", "sos.button": "জৰুৰীকালীন SOS", "sos.message": "{{hospital}} লৈ এম্বুলেন্স অনুৰোধ পঠোৱা হৈছে - ETA {{eta}} মিনিট", "health.title": "ওচৰৰ স্বাস্থ্য কেন্দ্ৰ", "health.search": "স্বাস্থ্য কেন্দ্ৰ বিচাৰক...", "health.distance": "{{distance}} কিমি দূৰত", "ngos.title": "এনজিঅ' অংশীদাৰ", "ngos.search": "এনজিঅ' বিচাৰক...", "ngos.register": "আপোনাৰ এনজিঅ' পঞ্জীয়ন কৰক", "ngos.services": "সেৱা: {{services}}", "ngos.areas": "অঞ্চল: {{areas}}" } },
  ur: { translation: { "nav.alerts": "انتباہات", "nav.report": "واقعہ کی اطلاع دیں", "nav.map": "نقشہ", "nav.health": "صحت کے مراکز", "nav.ngos": "این جی اوز", "nav.register_ngo": "این جی او رجسٹریشن", "alerts.title": "آفات کی انتباہات", "alerts.high": "بلند خطرہ", "alerts.medium": "درمیانہ خطرہ", "alerts.low": "کم خطرہ", "alerts.refresh": "ہر 5 منٹ میں خودکار ریفریش", "report.title": "واقعہ کی اطلاع دیں", "report.type": "آفت کی قسم", "report.description": "تفصیل", "report.location": "مقام", "report.submit": "رپورٹ جمع کریں", "report.success": "رپورٹ کامیابی سے جمع ہوئی", "sos.button": "ایمرجنسی SOS", "sos.message": "{{hospital}} کو ایمبولینس کی درخواست بھیجی گئی - ETA {{eta}} منٹ", "health.title": "قریبی صحت کے مراکز", "health.search": "صحت کے مراکز تلاش کریں...", "health.distance": "{{distance}} کلومیٹر دور", "ngos.title": "این جی او پارٹنرز", "ngos.search": "این جی اوز تلاش کریں...", "ngos.register": "اپنا این جی او رجسٹر کریں", "ngos.services": "خدمات: {{services}}", "ngos.areas": "علاقے: {{areas}}" } },
  // Continue with abbreviated forms for remaining languages for demonstration
  sa: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "प्राकृतिक विपत्ति चेतावनी", "report.title": "घटना प्रतिवेदन", "sos.button": "आपातकालीन SOS", "health.title": "स्वास्थ्य केन्द्र" } },
  sd: { translation: { "nav.alerts": "خبرداري", "alerts.title": "آفت جي خبرداري", "report.title": "واقعي جي رپورٽ", "sos.button": "ايمرجنسي SOS", "health.title": "صحت جا مرڪز" } },
  ne: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "प्रकोप चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपतकालीन SOS", "health.title": "स्वास्थ्य केन्द्रहरू" } },
  kok: { translation: { "nav.alerts": "इशारे", "alerts.title": "आपत्ती इशारे", "report.title": "घटना नोंदोवची", "sos.button": "आणीबाणी SOS", "health.title": "आरोग्य केंद्र" } },
  mni: { translation: { "nav.alerts": "নিংশিংলিবা", "alerts.title": "অমাংবা নিংশিংলিবা", "report.title": "থৌদোক রিপোর্ট", "sos.button": "এমার্জেন্সি SOS", "health.title": "শরুক-শায়ন সেন্টার" } },
  brx: { translation: { "nav.alerts": "गावदावनाय", "alerts.title": "आफाद गावदावनाय", "report.title": "घटना रिपोर्ट", "sos.button": "आपदकालीन SOS", "health.title": "सुखाद केन्द्र" } },
  dgo: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  ks: { translation: { "nav.alerts": "خبردار", "alerts.title": "آفت خبردار", "report.title": "واقعہ رپورٹ", "sos.button": "ایمرجنسی SOS", "health.title": "صحت مرکز" } },
  mai: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "विपत्ति चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केन्द्र" } },
  sat: { translation: { "nav.alerts": "ᱪᱮᱫᱟᱜ", "alerts.title": "ᱚᱯᱚᱫᱽ ᱪᱮᱫᱟᱜ", "report.title": "ᱜᱷᱚᱴᱱᱟ ᱨᱤᱯᱚᱨᱴ", "sos.button": "ᱮᱢᱟᱨᱡᱮᱱᱥᱤ SOS", "health.title": "ᱦᱮᱞᱛᱷ ᱥᱮᱱᱴᱚᱨ" } },
  raj: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आफत चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  bho: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "विपत्ति चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  mag: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  anp: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  bpy: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  hne: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  gbm: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  hoc: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  kha: { translation: { "nav.alerts": "warning", "alerts.title": "disaster warning", "report.title": "incident report", "sos.button": "emergency SOS", "health.title": "health centers" } },
  grt: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  kru: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  lus: { translation: { "nav.alerts": "hriattirna", "alerts.title": "disaster hriattirna", "report.title": "thil thleng report", "sos.button": "emergency SOS", "health.title": "hriselna hmun" } },
  nag: { translation: { "nav.alerts": "warning", "alerts.title": "disaster warning", "report.title": "incident report", "sos.button": "emergency SOS", "health.title": "health centers" } },
  pnr: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  tcy: { translation: { "nav.alerts": "ಎಚ್ಚರಿಕೆ", "alerts.title": "ಆಪತ್ತು ಎಚ್ಚರಿಕೆ", "report.title": "ಘಟನೆ ವರದಿ", "sos.button": "ತುರ್ತು SOS", "health.title": "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು" } },
  awa: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  bns: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  mwr: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  noe: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  mjz: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  sck: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  unr: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  spv: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  orc: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  hlb: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  gon: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  kfr: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  hoj: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  tul: { translation: { "nav.alerts": "ಎಚ್ಚರಿಕೆ", "alerts.title": "ಆಪತ್ತು ಎಚ್ಚರಿಕೆ", "report.title": "ಘಟನೆ ವರದಿ", "sos.button": "ತುರ್ತು SOS", "health.title": "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು" } },
  bhb: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  khn: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  xnr: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  bfy: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } },
  mjt: { translation: { "nav.alerts": "चेतावनी", "alerts.title": "आपदा चेतावनी", "report.title": "घटना रिपोर्ट", "sos.button": "आपातकाल SOS", "health.title": "स्वास्थ्य केंद्र" } }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;