// seedData.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "dainik-sambad-b6eab",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "...",
  measurementId: "..."
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const breakingNewsList = [
  { title: "आज से शुरू होगा कर्नाटक विधानसभा का मानसून सत्र, 22 अगस्त को होगा खत्म" },
  { title: "भारत ने चांद पर नया रिकॉर्ड बनाया" },
  { title: "दिल्ली में भारी बारिश से जनजीवन प्रभावित" },
  { title: "स्टॉक मार्केट में आई भारी गिरावट" },
  { title: "ओलंपिक में भारत ने जीते 5 स्वर्ण पदक" }
];

const newsList = [
  {
    title: "प्रधानमंत्री ने नई योजना की घोषणा की",
    img: "https://picsum.photos/seed/news1/800/450",
    details: "प्रधानमंत्री ने आज नई योजना की घोषणा की जो गरीब वर्ग के विकास के लिए बनाई गई है। विस्तृत जानकारी..."
  },
  {
    title: "भारत ने क्रिकेट मैच में बड़ी जीत दर्ज की",
    img: "https://picsum.photos/seed/news2/800/450",
    details: "भारतीय टीम ने एक रोमांचक मैच में विजय पाई। मैच के प्रमुख घटनाक्रम..."
  },
  {
    title: "मौसम विभाग ने भारी बारिश की चेतावनी दी",
    img: "https://picsum.photos/seed/news3/800/450",
    details: "मौसम विभाग ने कई राज्यों के लिए भारी बारिश की चेतावनी जारी की है। आगे क्या करें..."
  },
  {
    title: "बॉलीवुड स्टार की नई फिल्म हुई रिलीज़",
    img: "https://picsum.photos/seed/news4/800/450",
    details: "नवीनतम फिल्म ने बॉक्स ऑफिस पर जबरदस्त शुरुआत की। समीक्षकों ने क्या कहा..."
  },
  {
    title: "खेल जगत में नया इतिहास",
    img: "https://picsum.photos/seed/news5/800/450",
    details: "खेल जगत में आज एक नया इतिहास रचा गया। पूरी जानकारी..."
  },
  {
    title: "पर्यावरण बचाने की नई योजना",
    img: "https://picsum.photos/seed/news6/800/450",
    details: "पर्यावरण संरक्षण के लिए सरकार ने नई योजना की घोषणा की है..."
  },
  {
    title: "शेयर बाजार में उछाल",
    img: "https://picsum.photos/seed/news7/800/450",
    details: "आज शेयर बाजार में जबरदस्त उछाल देखा गया। निवेशकों के लिए क्या मायने..."
  },
  {
    title: "नई तकनीक का आगमन",
    img: "https://picsum.photos/seed/news8/800/450",
    details: "तकनीकी जगत में एक नई तकनीक का आगमन हुआ है, जो उद्योगों को बदल सकती है..."
  }
];

// ✅ Posters collection (new)
const postersList = [
  {
    title: "स्वतंत्रता दिवस की शुभकामनाएं",
    img: "https://picsum.photos/seed/poster1/800/400",
    link: "#"
  },
  {
    title: "रक्षा बंधन की शुभकामनाएं",
    img: "https://picsum.photos/seed/poster2/800/400",
    link: "#"
  },
  {
    title: "गणेश चतुर्थी की शुभकामनाएं",
    img: "https://picsum.photos/seed/poster3/800/400",
    link: "#"
  }
];

const seed = async () => {
  try {
    // Breaking news
    for (const bn of breakingNewsList) {
      await addDoc(collection(db, "breakingNews"), bn);
    }

    // News
    for (const n of newsList) {
      await addDoc(collection(db, "news"), {
        ...n,
        timestamp: serverTimestamp()
      });
    }

    // Posters
    for (const p of postersList) {
      await addDoc(collection(db, "posters"), {
        ...p,
        timestamp: serverTimestamp()
      });
    }

    console.log("✅ Data seeded successfully (Breaking News, News, Posters)");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
  }
};

seed();
