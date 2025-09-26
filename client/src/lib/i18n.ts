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
  }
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