import React from "react";
import Marquee from "react-fast-marquee";

const cards = [
  {
    emoji: "👌",
    text: "Installed the app to highlight top products. Everything works very easily, support is super fast and responds in minutes. I totally recommend this app, helps utilise badges easily",
    name: "eCommerce Manager",
    subtitle: "Parfümerie Brückner GmbH",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    emoji: "💯",
    text: "This app is very useful for my store & I love it. Easy to install & use. It helps my least selling products get more attention once I apply a badge to it. Easy to install & use too. Recommended!",
    name: "Founder & Manager",
    subtitle: "DD’S Bridal",
    avatar: "https://randomuser.me/api/portraits/women/19.jpg"
  },
  {
    emoji: "💜",
    text: "Very easy to setup and easy, clean and beautiful badges/icons. You can change them easily also to change any promotion or new feature. Will continue to use this as we grow our business.",
    name: "On-Site Marketer",
    subtitle: "North Legends",
    avatar: "https://randomuser.me/api/portraits/men/55.jpg"
  }
];

const PeopleMarque = () => {
  // Utility to duplicate cards for full row
  const rowCards = [...cards, ...cards, ...cards];
  return (
    <div className="relative w-full py-16 flex flex-col items-center bg-[#feeae9] overflow-hidden">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 flex items-center justify-center gap-4">
        <span className="text-2xl">🤎</span>
        <span>People are talkin'</span>
      </h2>

      {/* Marquee Rows with blur/fade edges */}
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Fade overlays */}
        <div className="pointer-events-none absolute z-50 top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-[#feeae9] via-[#feeae9cc] to-transparent" />
        <div className="pointer-events-none absolute z-50 top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#feeae9] via-[#feeae9cc] to-transparent" />
        {/* Row 1: left > right */}
        <Marquee
          direction="right"
          speed={28}
          gradient={true}
          className="mb-8"
        >
          {rowCards.map((card, idx) => (
            <div
              key={`row1-${idx}`}
              className="bg-white rounded-2xl shadow-lg border-none mx-6 px-7 py-7 flex flex-col justify-between items-start min-w-[340px] max-w-[350px] h-[240px]"
              style={{ boxShadow: "0 8px 28px 0 rgba(221,142,142,.10)", border: "none" }}
            >
              <div className="text-xl mb-3">{card.emoji} <span className="text-[#23233b] text-base font-normal">{card.text}</span></div>
              <div className="flex items-center gap-3 mt-auto">
                <img src={card.avatar} alt={card.name} className="w-10 h-10 rounded-full object-cover border-2 border-[#feeae9]" />
                <div>
                  <div className="font-bold text-lg text-[#23233b]">{card.name}</div>
                  <div className="text-base text-[#76707d]">{card.subtitle}</div>
                </div>
              </div>
            </div>
          ))}
        </Marquee>

        {/* Row 2: right > left */}
        <Marquee
          direction="left"
          speed={24}
          gradient={false}
          className=""
        >
          {rowCards.map((card, idx) => (
            <div
              key={`row2-${idx}`}
              className="bg-white rounded-2xl shadow-lg border-none mx-6 px-7 py-7 flex flex-col justify-between items-start min-w-[340px] max-w-[350px] h-[240px]"
              style={{ boxShadow: "0 8px 28px 0 rgba(221,142,142,.10)", border: "none" }}
            >
              <div className="text-xl mb-3">{card.emoji} <span className="text-[#23233b] text-base font-normal">{card.text}</span></div>
              <div className="flex items-center gap-3 mt-auto">
                <img src={card.avatar} alt={card.name} className="w-10 h-10 rounded-full object-cover border-2 border-[#feeae9]" />
                <div>
                  <div className="font-bold text-lg text-[#23233b]">{card.name}</div>
                  <div className="text-base text-[#76707d]">{card.subtitle}</div>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default PeopleMarque;
