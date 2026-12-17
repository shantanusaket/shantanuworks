"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export const LANGS: Record<string, string> = { en: "English", hi: "हिन्दी", bn: "বাংলা", mr: "मराठी", gu: "ગુજરાતી", ta: "தமிழ்", te: "తెలుగు" };
const K = ["nav.home", "nav.services", "nav.products", "nav.how", "nav.about", "nav.insights", "nav.contact", "cta.start", "cta.explore", "cta.sdgview", "cta.talk", "offer.text", "offer.btn", "learn.more", "wa.chat"];
const L = (v: string[]) => Object.fromEntries(K.map((k, i) => [k, v[i]])) as Record<string, string>;

// Menu, buttons and the offer bar are translated. Any missing key falls back to English.
const D: Record<string, Record<string, string>> = {
  en: {
    ...L(["Home", "Services", "Products", "How We Work", "About", "Insights", "Contact", "Start a Project", "Explore Services", "Discover SDGVIEW", "Talk to us",
      "Inauguration offer: special launch pricing on your first Dashboard or Website project.", "Claim offer", "Learn more", "Chat on WhatsApp"]),
    "offer.2": "Free discovery call: share your idea and get a clear plan.", "offer.b": "Dashboards, AI assistants, automation, websites and MVPs for growing businesses.", "offer.c": "Message us on WhatsApp to start your project.", "offer.go": "Get started",
    "nav.work": "Work & Demos", "ch.1": "Morning flock", "ch.2": "Spark", "ch.3": "Bird", "ch.4": "SW forms", "ch.5": "Slogan",
    "hero.kicker": "Technology • Data • AI", "hero.tag": "Technology. Data. AI. Delivered.",
    "footer.tag": "Building systems that transform information into insight, intelligence into action, and ideas into measurable impact.",
  },
  hi: {
    ...L(["होम", "सेवाएँ", "प्रोडक्ट्स", "हम कैसे काम करते हैं", "हमारे बारे में", "इनसाइट्स", "संपर्क", "प्रोजेक्ट शुरू करें", "सेवाएँ देखें", "SDGVIEW देखें", "हमसे बात करें",
      "उद्घाटन ऑफ़र: आपके पहले डैशबोर्ड या वेबसाइट प्रोजेक्ट पर विशेष लॉन्च कीमत।", "ऑफ़र पाएं", "और जानें", "WhatsApp पर चैट करें"]),
    "offer.2": "मुफ़्त डिस्कवरी कॉल: अपना आइडिया बताएं और साफ़ प्लान पाएं।", "offer.3": "त्योहारों और मौसमी ऑफ़र: WhatsApp पर पूछें।",
    "ch.1": "सुबह का झुंड", "ch.2": "चिंगारी", "ch.3": "पक्षी", "ch.4": "SW बनता है", "ch.5": "स्लोगन",
    "hero.kicker": "टेक्नोलॉजी • डेटा • एआई", "hero.tag": "टेक्नोलॉजी. डेटा. एआई. डिलीवर्ड.",
    "footer.tag": "ऐसे सिस्टम जो जानकारी को इनसाइट, इंटेलिजेंस को एक्शन और विचारों को मापने योग्य प्रभाव में बदलते हैं।",
  },
  bn: L(["হোম", "সেবা", "প্রোডাক্ট", "আমরা কীভাবে কাজ করি", "আমাদের সম্পর্কে", "ইনসাইটস", "যোগাযোগ", "প্রজেক্ট শুরু করুন", "সেবা দেখুন", "SDGVIEW দেখুন", "কথা বলুন",
    "উদ্বোধনী অফার: আপনার প্রথম ড্যাশবোর্ড বা ওয়েবসাইট প্রজেক্টে বিশেষ লঞ্চ মূল্য।", "অফার নিন", "আরও জানুন", "WhatsApp-এ চ্যাট করুন"]),
  mr: L(["मुख्यपृष्ठ", "सेवा", "प्रोडक्ट्स", "आम्ही कसे काम करतो", "आमच्याबद्दल", "इनसाइट्स", "संपर्क", "प्रोजेक्ट सुरू करा", "सेवा पाहा", "SDGVIEW पाहा", "आमच्याशी बोला",
    "उद्घाटन ऑफर: तुमच्या पहिल्या डॅशबोर्ड किंवा वेबसाइट प्रोजेक्टवर विशेष लॉन्च किंमत.", "ऑफर मिळवा", "अधिक जाणून घ्या", "WhatsApp वर चॅट करा"]),
  gu: L(["હોમ", "સેવાઓ", "પ્રોડક્ટ્સ", "અમે કેવી રીતે કામ કરીએ છીએ", "અમારા વિશે", "ઇનસાઇટ્સ", "સંપર્ક", "પ્રોજેક્ટ શરૂ કરો", "સેવાઓ જુઓ", "SDGVIEW જુઓ", "અમારી સાથે વાત કરો",
    "ઉદ્ઘાટન ઓફર: તમારા પ્રથમ ડેશબોર્ડ અથવા વેબસાઇટ પ્રોજેક્ટ પર ખાસ લૉન્ચ કિંમત.", "ઓફર મેળવો", "વધુ જાણો", "WhatsApp પર ચેટ કરો"]),
  ta: L(["முகப்பு", "சேவைகள்", "தயாரிப்புகள்", "நாங்கள் எப்படி செயல்படுகிறோம்", "எங்களைப் பற்றி", "இன்சைட்ஸ்", "தொடர்பு", "திட்டத்தைத் தொடங்குங்கள்", "சேவைகளைப் பாருங்கள்", "SDGVIEW ஐப் பாருங்கள்", "எங்களுடன் பேசுங்கள்",
    "தொடக்க விழா சலுகை: உங்கள் முதல் டாஷ்போர்டு அல்லது இணையதளத் திட்டத்தில் சிறப்பு அறிமுக விலை.", "சலுகையைப் பெறுங்கள்", "மேலும் அறிக", "WhatsApp இல் அரட்டையடிக்கவும்"]),
  te: L(["హోమ్", "సేవలు", "ప్రొడక్ట్స్", "మేము ఎలా పని చేస్తాము", "మా గురించి", "ఇన్‌సైట్స్", "సంప్రదించండి", "ప్రాజెక్ట్ ప్రారంభించండి", "సేవలను చూడండి", "SDGVIEW చూడండి", "మాతో మాట్లాడండి",
    "ప్రారంభోత్సవ ఆఫర్: మీ మొదటి డాష్‌బోర్డ్ లేదా వెబ్‌సైట్ ప్రాజెక్ట్‌పై ప్రత్యేక లాంచ్ ధర.", "ఆఫర్ పొందండి", "మరింత తెలుసుకోండి", "WhatsApp లో చాట్ చేయండి"]),
};
const Ctx = createContext<{ lang: string; setLang: (l: string) => void }>({ lang: "en", setLang: () => {} });
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState("en");
  useEffect(() => { try { const l = localStorage.getItem("sw_lang"); if (l && D[l]) { set(l); document.documentElement.lang = l; } } catch {} }, []);
  const setLang = (l: string) => { if (!D[l]) return; set(l); try { localStorage.setItem("sw_lang", l); } catch {} document.documentElement.lang = l; };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
export function T({ k }: { k: string }) { const { lang } = useLang(); return <>{D[lang]?.[k] ?? D.en[k] ?? k}</>; }
