import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./NewsDetail.css";

export default function NewsDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const navigate = useNavigate();
  const fallbackImg = "https://picsum.photos/seed/fallback/1200/600";

  useEffect(() => {
    const load = async () => {
      try {
        const dref = doc(db, "news", id);
        const snap = await getDoc(dref);
        if (snap.exists()) setArticle(snap.data());
      } catch (err) {
        console.error("Error loading article:", err);
      }
    };
    load();
  }, [id]);

  if (!article) return <p style={{ textAlign: "center", marginTop: 40 }}>लोड हो रहा है...</p>;

  return (
    <div className="news-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← पिछला</button>
      <img
        className="news-banner"
        src={article.img || fallbackImg}
        alt={article.title}
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg; }}
      />
      <h1>{article.title}</h1>
      <p className="news-content">{article.details}</p>
    </div>
  );
}
