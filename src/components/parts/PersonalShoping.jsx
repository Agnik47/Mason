import React, { useState } from "react";

const PowerImage = [
  {
    btnText: "Conversion Engine",
    img: "https://cdn.sanity.io/images/7v5pteue/production/16296684bab750db73cfac4048800a14fe47cec5-216x380.png?w=216&h=380&auto=format",
    hoverDetail: (
      <div>
        <span className="font-bold">Did you know?</span>
        <br />
        91% of customers are willing to share data for a personalized experience
        <br />
        <br />
        <span className="font-bold">Need for data driven automation engine</span>
        <br />
        Mason enables zero-party data collection to craft personalized
        experiences
      </div>
    ),
  },
  {
    btnText: "Merchandising Engine",
    img: "https://cdn.sanity.io/images/7v5pteue/production/2768aef243f019ec2d8c3608666a3f22c0885222-216x380.png?w=216&h=380&auto=format",
    hoverDetail: (
      <div>
        <span className="font-bold">Back in Stock</span>
        <br />
        91% of customers are willing to share data for a personalized experience
        <br />
        <br />
        <span className="font-bold">Need for data driven automation engine</span>
        <br />
        Mason enables zero-party data collection to craft personalized
        experiences
      </div>
    ),
  },
  {
    btnText: "Promotion Engine",
    img: "https://cdn.sanity.io/images/7v5pteue/production/382628aa5fea5189070166646bf20dd8e6586670-216x380.png?w=216&h=380&auto=format",
    hoverDetail: (
      <div>
        <span className="font-bold">Did you know?</span>
        <br />
        91% customers are willing to share data for a personalized experience.
        <br />
        <br />
        <span className="font-bold">Need for data driven automation engine</span>
        <br />
        Mason enables zero-party data collection to craft personalized
        experiences.
      </div>
    ),
  },
  {
    btnText: "Gamification Engine",
    img: "https://cdn.sanity.io/images/7v5pteue/production/1b5cca0d6e1c49a629b06b28c25e2b57a858b35a-216x380.png?w=216&h=380&auto=format",
    hoverDetail: (
      <div>
        <span className="font-bold">Did you know?</span>
        <br />
        91% customers are willing to share data for a personalized experience.
        <br />
        <br />
        <span className="font-bold">Need for data driven automation engine</span>
        <br />
        Mason enables zero-party data collection to craft personalized
        experiences.
      </div>
    ),
  },
];

const PersonalShoping = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="flex flex-col items-center w-full bg-white min-h-screen pt-10 px-4 sm:px-6 lg:px-10">
      {/* Heading */}
      <h1 className="mt-10 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#11133a] mb-2 text-center">
        Power Truly Personal Shopping
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-gray-600 text-center mb-12 max-w-2xl">
        Auto-identify anonymous visitors & turn every visit into a 1-1 concierge
        like personal shopping journey
      </p>

      {/* Card Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 justify-center w-full max-w-7xl">
        {PowerImage.map((card, idx) => (
          <div
            key={card.btnText}
            className="bg-white rounded-2xl shadow-md border border-[#bfc6f9] flex flex-col items-center px-2 pb-4 pt-5 relative transition-all duration-300 w-full sm:w-[270px] mx-auto"
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <button className="font-bold text-sm sm:text-base md:text-lg transition-all duration-400 text-[#4b6cff] border-2 border-[#5d6afd] cursor-pointer hover:text-white hover:bg-[#4b6cff] rounded-md min-w-[180px] sm:min-w-[200px] py-2 mb-4">
              {card.btnText}
            </button>

            {/* Hover detail - visible only on md+ screens */}
            {hoveredIdx === idx && card.hoverDetail && (
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-[110px] bg-white rounded-xl shadow-xl border border-[#e3e8fd] p-4 w-64 z-30 animate-fade">
                <div className="text-[#232323] text-sm">{card.hoverDetail}</div>
              </div>
            )}

            <img
              src={card.img}
              alt={card.btnText}
              className="rounded-2xl object-cover w-[190px] sm:w-[210px] h-[300px] sm:h-[330px] mb-3"
              style={{ zIndex: 1 }}
            />
          </div>
        ))}
      </div>

      {/* Bottom Card Section */}
      <div className="mt-16 bg-white border border-gray-200 rounded-2xl shadow-lg flex flex-col lg:flex-row items-stretch justify-start p-6 sm:p-8 md:p-10 max-w-6xl w-full mx-auto gap-6">
        {/* Left Text */}
        <div className="flex flex-col justify-center items-start w-full lg:w-[45%] text-center lg:text-left">
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-[#5361ff] leading-snug mb-3">
            Measure lift & incrementality, not just attribution
          </h2>
          <p className="text-gray-700 text-base sm:text-lg mb-6">
            Get transparent visibility into the full customer journey including
            a trace of all micro-interactions the customer has done. Run
            holdouts, A/B and measure lift and incrementality with a fully
            integrated experimentation engine.
          </p>
          <button className="font-bold text-base sm:text-lg border-2 transition-all duration-400 text-[#4b6cff] border-[#5d6afd] cursor-pointer hover:text-white hover:bg-[#4b6cff] rounded-md py-2 px-6 sm:px-8 mx-auto lg:mx-0">
            Book Demo
          </button>
        </div>

        {/* Right Image */}
        <div className="flex flex-1 overflow-hidden justify-center items-center w-full">
          <img
            className="w-full max-w-[600px] h-auto object-contain rounded-xl border border-gray-100 shadow"
            src="https://cdn.sanity.io/images/7v5pteue/production/aab7f59be79a8cf6d6b4acc1be696e938b9b1204-1320x880.png?w=1320&h=880&auto=format"
            alt="Dashboard"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalShoping;
