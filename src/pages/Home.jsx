import React, { useState, useEffect, useRef } from "react";
import "./Home.css";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
// Top me import
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import GreetingCarousel from "../components/GreetingCarousel";
import NewsSection from "../components/NewsSection";
import AdNewsSection from "../components/AdNewsSection";
import FiveNewsSection from "../components/FiveNewsSection";
import CoverNews from "../components/CoverNews";


export default function Home() {
  const [breakingNewsList, setBreakingNewsList] = useState([]);
  const [allNews, setAllNews] = useState([]);
  const [greetings, setGreetings] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const topicsRef = useRef(null);
  const navigate = useNavigate();
  const fallbackImg = "https://picsum.photos/seed/fallback/800/450";

  const topics = [
    "उद्धव ठाकरे","जयराम रमेश","पीएम मोदी","अमिताभ बच्चन",
    "शेयर बाजार","ऑपरेशन महादेव","बिग बॉस 19","रूस","मौसम अपडेट",
    "कर्नाटक चुनाव","IPL 2025","क्रिकेट वर्ल्ड कप"
  ];

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const bnSnap = await getDocs(collection(db, "breakingNews"));
        setBreakingNewsList(bnSnap.docs.map(d => d.data().title || d.data().text || " "));
    
        const q = query(collection(db, "news"), orderBy("timestamp", "desc"), limit(9));
        const newsSnap = await getDocs(q);
        setAllNews(newsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    
        // ✅ Fetch posters instead of greetings
        const greetSnap = await getDocs(collection(db, "posters"));
        setGreetings(greetSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("Error fetching Firestore data:", err);
      }
    };
    
    fetchAll();
  }, []);


  

  useEffect(() => {
    if (!breakingNewsList.length) return;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % breakingNewsList.length);
        setFade(true);
      }, 500);
    }, 2000);
    return () => clearInterval(interval);
  }, [breakingNewsList]);

  const checkArrows = () => {
    const el = topicsRef.current;
    if (!el) return;
    setShowLeftArrow(el.scrollLeft > 0);
    setShowRightArrow(el.scrollWidth > el.clientWidth + el.scrollLeft + 1);
  };

  useEffect(() => {
    checkArrows();
    window.addEventListener("resize", checkArrows);
    return () => window.removeEventListener("resize", checkArrows);
  }, []);

  const scrollTopics = (dir) => {
    topicsRef.current?.scrollBy({ left: dir * 180, behavior: "smooth" });
    setTimeout(checkArrows, 250);
  };

  const onImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackImg;
  };

  const rightNews = allNews.slice(0, 6);
  const leftNews  = allNews.slice(4, 9);

  return (
    <>
      {/* Breaking News */}
      <div className="breaking-news">
        <strong>BREAKING NEWS</strong>
        <span className="divider">|</span>
        <span className={`news-text ${fade ? "fade-in" : "fade-out"}`}>
          {breakingNewsList[currentIndex] || "लोड हो रहा है..."}
        </span>
      </div>

      {/* Topics */}
      <div className="topics-scroll-wrapper">
        {showLeftArrow && <button className="scroll-btn left" onClick={() => scrollTopics(-1)}>‹</button>}
        <div className="topics-container" ref={topicsRef} onScroll={checkArrows}>
          {topics.map((t, i) => <button key={i} className="topic-btn">{t}</button>)}
        </div>
        {showRightArrow && <button className="scroll-btn right" onClick={() => scrollTopics(1)}>›</button>}
      </div>

      {/* ✅ Insert News Section here */}

      <CoverNews/>
      <NewsSection />
      <AdNewsSection/>
      <FiveNewsSection/>
      
      
      {/* Layout */}
      <div className="home-layout">
        <aside className="left-column">
          {leftNews.length ? leftNews.map(item => (
            <div className="left-news-card" key={item.id} onClick={() => navigate(`/news/${item.id}`)}>
              <img src={item.img || fallbackImg} alt={item.title} onError={onImgError} />
              <p>{item.title}</p>
            </div>
          )) : <div className="left-news-placeholder">कोई समाचार उपलब्ध नहीं</div>}
        </aside>

        <section className="right-grid">
          {rightNews.length ? rightNews.map(item => (
            <article key={item.id} className="grid-card" onClick={() => navigate(`/news/${item.id}`)}>
              <img src={item.img || fallbackImg} alt={item.title} onError={onImgError} />
              <h3>{item.title}</h3>
            </article>
          )) : <p className="loading-msg">लोड हो रहा है...</p>}
        </section>
      </div>


      <GreetingCarousel
  greetings={greetings}
  fallbackImg={fallbackImg}
  onImgError={onImgError}
/>
      {/* Layout */}
      
    </>
  );
}

