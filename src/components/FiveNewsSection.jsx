import React from "react";
import "./FiveNewsSection.css";

const FiveNewsSection = () => {
  const leftNews = [
    { time: "2 hours ago", title: "विद्यार्थियों ने मिट्टी के गणेश जी बनाकर दिया पर्यावरण संरक्षण का संदेश" },
    { time: "2 hours ago", title: "CISF बड़वानी 2nd बैच दीक्षांत परेड/शपथ ग्रहण समारोह" },
    { time: "3 hours ago", title: "डमी समाचार 3" },
    { time: "4 hours ago", title: "डमी समाचार 4" },
  ];

  const rightNews = [
    { time: "8 hours ago", title: "बजरंग दल जिला संयोजक के ऊपर प्राण घातक हमला" },
    { time: "8 hours ago", title: "बजरंग दल कार्यकर्ताओं ने स्टेट हाईवे पर किया जाम" },
    { time: "9 hours ago", title: "डमी समाचार 3" },
    { time: "10 hours ago", title: "डमी समाचार 4" },
  ];

  const bigNews = {
    time: "39 mins ago",
    title: "राष्ट्रीय प्राकृतिक खेती मिशन अंतर्गत कृषि सखियों के 5 दिवसीय प्रशिक्षण कार्यक्रम का समापन",
    description: "यह मुख्य समाचार विवरण होगा जो बीच वाले कार्ड में दिखेगा।"
  };

  return (
    <div className="custom-news-container">
      {/* Left Column */}
      <div className="custom-news-column">
        {leftNews.map((news, index) => (
          <div 
            key={index} 
            className="custom-news-card" 
            style={{ backgroundImage: `url(https://picsum.photos/400/200?random=${index})` }}
          >
            <div className="custom-overlay">
              <span className="custom-time">{news.time}</span>
              <h3 className="custom-title">{news.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Big Card */}
      <div 
        className="custom-news-big-card" 
        style={{ backgroundImage: `url(https://picsum.photos/800/600)` }}
      >
        <div className="custom-overlay">
          <span className="custom-time">{bigNews.time}</span>
          <h2 className="custom-title">{bigNews.title}</h2>
          <p className="custom-desc">{bigNews.description}</p>
        </div>
      </div>

      {/* Right Column */}
      <div className="custom-news-column">
        {rightNews.map((news, index) => (
          <div 
            key={index} 
            className="custom-news-card" 
            style={{ backgroundImage: `url(https://picsum.photos/400/200?random=${index+5})` }}
          >
            <div className="custom-overlay">
              <span className="custom-time">{news.time}</span>
              <h3 className="custom-title">{news.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FiveNewsSection;
