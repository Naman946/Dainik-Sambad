import React, { useState, useEffect } from "react";
import "./CoverNews.css";

const carouselData = [
  {
    img: "https://picsum.photos/800/400?random=1",
    time: "39 mins ago",
    title: "राष्ट्रीय प्राकृतिक खेती मिशन अंतर्गत कृषि सखियों के 5 दिवसीय प्रशिक्षण कार्यक्रम का समापन",
    desc: "यह मुख्य समाचार विवरण होगा जो बीच वाले कार्ड में दिखेगा।",
  },
  {
    img: "https://picsum.photos/800/400?random=2",
    time: "1 hour ago",
    title: "भारत ने चांद पर नया रिकॉर्ड बनाया",
    desc: "इस मिशन की सफलता से भारत ने अंतरिक्ष जगत में इतिहास रच दिया।",
  },
  {
    img: "https://picsum.photos/800/400?random=3",
    time: "2 hours ago",
    title: "दिल्ली में भारी बारिश से जनजीवन प्रभावित",
    desc: "लोगों को ट्रैफिक और जलभराव की समस्या से जूझना पड़ रहा है।",
  },
];

const CoverNews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const newsList = [
    "पीलीभीत में कार और टेंपो की भिड़ंत, दर्दनाक हादसे में 5 लोगों की मौके पर मौत",
    "'महावतार नरसिंह' ने वीकेंड आते ही किया कमबैक, 225 करोड़ के बजट वाली...",
    "एशिया कप से पहले इस अंदाज में दिखे जसप्रीत बुमराह, कुछ यूं मना रहे छुट्टियां...",
    "बैंक में नौकरी करने का है सपना तो बढ़ गई है आवेदन करने की तारीख, 10 हजा...",
  ];

  return (
    <div className="news-section">
      {/* Left Carousel */}
      <div className="carousel">
        <img src={carouselData[currentIndex].img} alt="carousel" />
        <div className="carousel-overlay">
          <p className="time">{carouselData[currentIndex].time}</p>
          <h2 className="title">{carouselData[currentIndex].title}</h2>
          <p className="desc">{carouselData[currentIndex].desc}</p>
        </div>
      </div>

      {/* Right News List */}
      <div className="news-list">
        {newsList.map((item, i) => (
          <div key={i} className="news-item">
            <span className="arrow">▶</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoverNews;
