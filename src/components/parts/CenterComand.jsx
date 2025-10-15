import React, { useState } from "react";

const CenterComand = () => {
  const comandCards = [
    {
      img: "https://cdn.sanity.io/images/7v5pteue/production/caef5ffa7a08f296a18044833ec693afc9543d21-591x591.png?w=591&h=591&auto=format",
      hoverImg: "https://cdn.sanity.io/images/7v5pteue/production/33f89e170b1fba15f481f85f3b5221671772acab-591x591.png?w=591&h=591&auto=format",
      title: "Connect insights to actionable growth playbooks",
      desc: "Don’t make decisions just on your gut feel. Learn from 📊 performance data to draw insights for your next strategy.",
    },
    {
      img: "https://cdn.sanity.io/images/7v5pteue/production/caef5ffa7a08f296a18044833ec693afc9543d21-591x591.png?w=591&h=591&auto=format",
      hoverImg: "https://cdn.sanity.io/images/7v5pteue/production/33f89e170b1fba15f481f85f3b5221671772acab-591x591.png?w=591&h=591&auto=format",
      title: "Run personalized shopping playbooks",
      desc: "From fashion to beauty to food & more. 🏆 Unlock tailored store playbooks which drive higher in-store conversions.",
    },
    {
      img: "https://cdn.sanity.io/images/7v5pteue/production/caef5ffa7a08f296a18044833ec693afc9543d21-591x591.png?w=591&h=591&auto=format",
      hoverImg: "https://cdn.sanity.io/images/7v5pteue/production/33f89e170b1fba15f481f85f3b5221671772acab-591x591.png?w=591&h=591&auto=format",
      title: "⚡ Lightning fast home ➪ checkout with nocode AI blocks",
      desc: "Transform your home into a smart hub with our AI-powered checkout solutions.",
    },
  ];

  // For hover effect, keep local state per-card
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="w-full bg-[#f6f8f8] py-16 flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 leading-tight">
        Intelligent <span className="text-[#6366f1]">command center</span><br />for your growth
      </h2>
      {/* Cards row */}
      <div className="w-full flex flex-row justify-center gap-8 flex-wrap">
        {comandCards.map((card, index) => (
          <div
            key={index}
            className="relative group bg-transparent flex flex-col items-center p-8 px-10 mx-2"
            style={{
              width: 370,
              minHeight: 420,
            }}
            onMouseEnter={() => setHoveredIdx(index)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Circle glow behind image */}
            <div className="absolute top-9 left-1/2  -translate-x-1/2 w-56 h-56 rounded-full bg-white opacity-90 z-0" />
            {/* Card image */}
            <img
              src={hoveredIdx === index && card.hoverImg ? card.hoverImg : card.img}
              alt={card.title}
              className={`relative z-10 w-64 h-64 object-contain mb-3 transition-all duration-300 ${
                card.hoverImg && hoveredIdx === index ? "scale-105 drop-shadow-lg" : "scale-100"
              }`}
              draggable={false}
            />
            {/* Title */}
            <h3 className="mt-12 mb-3 font-bold text-xl text-[#22223b] text-center">
              {card.title}
            </h3>
            {/* Desc */}
            <p className="text-base text-[#535466] text-center leading-normal">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CenterComand;
