import React from "react";
import "./AdNewsSection.css";

const AdNewsSection = () => {
  const cardNews = [
    { img: "https://via.placeholder.com/350x200", text: "नई शिक्षा नीति पर बड़ा ऐलान, छात्रों को मिलेगा फायदा" },
    { img: "https://via.placeholder.com/350x200", text: "मौसम अपडेट: दिल्ली-NCR में भारी बारिश की संभावना" },
    { img: "https://via.placeholder.com/350x200", text: "स्टॉक मार्केट में उतार-चढ़ाव, निवेशकों के लिए बड़ी खबर" },
    { img: "https://via.placeholder.com/350x200", text: "क्रिकेट: टीम इंडिया ने जीता रोमांचक मुकाबला" },
    { img: "https://via.placeholder.com/350x200", text: "सिनेमा जगत में नई फिल्म का धमाका" },
    { img: "https://via.placeholder.com/350x200", text: "टेक्नोलॉजी: भारत में लॉन्च हुआ नया स्मार्टफोन" },
  ];

  return (
    <div className="ad-news-wrapper">
      {/* Left Ad */}
      <aside className="ad-section">
        <div className="google-ad">Google Ad</div>
      </aside>

      {/* News Cards */}
      <section className="news-cardsgrid">
        {cardNews.map((news, i) => (
          <div className="card" key={i}>
            <img src={news.img} alt="news" />
            <p>{news.text}</p>
          </div>
        ))}
      </section>

      {/* Right Ad */}
      <aside className="ad-section">
        <div className="google-ad">Google Ad</div>
      </aside>
    </div>
  );
};

export default AdNewsSection;
