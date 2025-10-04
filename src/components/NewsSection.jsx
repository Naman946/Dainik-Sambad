import React from "react";
import "./NewsSection.css";

const NewsSection = () => {
  const bigNews = [
    "फेशियल हेयर से पाना चाहते हैं हमेशा के लिए छुटकारा? इन नेचुरल उपायों से मिलेगी मदद",
    "ChatGPT पर किया भरोसा, पहले हुआ बीमार फिर याददाश्त हुई कमजोर, डॉक्टर ने कहा...",
    "'टेस्ट ड्राइव मतलब मुंह मारना', वायरल बयान पर विवाद के बाद अनिरुद्धाचारी ने दी सफाई",
    "Video: सावन खत्म होते ही मछली खरीदने को लेकर दो पक्षों में चले लात-घूंसे और थप्पड़",
  ];

  const cardNews = [
    {
      img: "https://via.placeholder.com/400x250",
      text: "समुद्र में मौज-मस्ती और स्नान के दौरान तीन युवकों की मौत, हाई टाइड की वजह से हादसा",
    },
    {
      img: "https://via.placeholder.com/400x250",
      text: "शकुन रानी को 'डबल वोटर' बताकर फंसे राहुल, EC ने डेटा पर उठाए सवाल, कहा- स्रोत बताएं कांग्रेस नेता",
    },
    {
      img: "https://via.placeholder.com/400x250",
      text: "IPL में काटा था गदर... अब एशिया कप के लिए इस धुरंधर की होगी टीम में वापसी!",
    },
    {
      img: "https://via.placeholder.com/400x250",
      text: "IPL में काटा था गदर... अब एशिया कप के लिए इस धुरंधर की होगी टीम में वापसी!",
    },
  ];

  const liveUpdates = [
    { time: "3:20 AM", text: "आज से शुरू होगा कर्नाटक विधानमंडल का मानसून सत्र, 22 अगस्त को होगा खत्म" },
    { time: "2:17 AM", text: "राजस्थान: टोंक में तालाब में डूबने से 3 चचेरे भाइयों की मौत" },
    { time: "1:30 AM", text: "मुंबई के बाद, टेस्ला आज दिल्ली के एयरोसिटी में अपना शोरूम खोलेगी" },
    { time: "1:30 AM", text: "राजस्थान के बाद, टेस्ला आज दिल्ली के एयरोसिटी में अपना शोरूम खोलेगी" },

  ];

  return (
    <div className="news-container">
      {/* Left Section */}
      <div className="live-updates">
        <h2>बड़ी ख़बरें</h2>
        <ul>
          {liveUpdates.map((update, i) => (
            <li key={i}>
              <span className="time">{update.time}</span>
              <p>{update.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="big-news">
        {/* <h2>बड़ी ख़बरें</h2>
        <ul>
          {bigNews.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul> */}

        <div className="news-cards">
          {cardNews.map((news, i) => (
            <div className="card" key={i}>
              <img src={news.img} alt="news" />
              <p>{news.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Section */}
      <div className="live-updates">
        <h2>लाइव अपडेट</h2>
        <ul>
          {liveUpdates.map((update, i) => (
            <li key={i}>
              <span className="time">{update.time}</span>
              <p>{update.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NewsSection;
