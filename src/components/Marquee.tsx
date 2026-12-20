"use client";

export default function Marquee() {
  const items = [
    "PHOTOGRAPHY",
    "VIDEOGRAPHY",
    "GRAPHIC DESIGN",
    "CONTENT CREATION",
    "EVENT COVERAGE",
    "SOCIAL MEDIA",
  ];

  const track = [...items, ...items];

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span key={i}>
            {item}
            <span className="sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
