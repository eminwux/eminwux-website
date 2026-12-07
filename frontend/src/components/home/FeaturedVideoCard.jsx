import React from "react";
import { Play } from "lucide-react";
import VideoThumbnail from "../VideoThumbnail";
import { useLanguage } from "../../i18n/LanguageContext";

const FeaturedVideoCard = ({ video, index }) => {
  const { t } = useLanguage();
  return (
    <a
      href={`/video/${video.id}`}
      className="card-term focus-ring"
      style={{ textDecoration: "none", display: "block" }}
    >
      <div className="thumb">
        <VideoThumbnail video={video} loading={index === 0 ? "eager" : "lazy"} />
        <div className="thumb-play">
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--accent)", display: "grid", placeItems: "center", boxShadow: "0 0 30px var(--accent-glow)" }}>
            <Play size={22} fill="#0a0c0a" color="#0a0c0a" />
          </div>
        </div>
        {video.duration && (
          <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(10,12,10,0.92)", color: "var(--fg)", fontSize: 11, padding: "2px 6px", borderRadius: 2, fontFamily: "'JetBrains Mono', monospace" }}>
            {video.duration}
          </div>
        )}
      </div>
      <div style={{ marginTop: 14 }}>
        <div style={{ color: "var(--fg)", fontSize: 14, fontWeight: 500, lineHeight: 1.4, marginBottom: 8 }}>
          {video.title}
        </div>
        <div style={{ color: "var(--fg-mute)", fontSize: 12, display: "flex", gap: 8 }}>
          {video.views && (
            <>
              <span style={{ color: "var(--accent)" }}>{video.views} {t('youtube.views')}</span>
              <span>·</span>
            </>
          )}
          <span>{video.age}</span>
        </div>
      </div>
    </a>
  );
};

export default FeaturedVideoCard;
