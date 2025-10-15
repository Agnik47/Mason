import React, { useState } from 'react';
import Marquee from 'react-fast-marquee';

const GrowingBrands = () => {
  const BrandCards = [
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
    {
      img:"https://cdn.sanity.io/images/7v5pteue/production/077010a3d417059e54790a9fdfeca18ab20dd4fe-463x561.png?w=463&h=561&auto=format",
      hoverImage: "https://cdn.sanity.io/images/7v5pteue/production/ffc98e219a340b91d19290aef1ec91339b88b636-463x561.png?w=463&h=561&auto=format"
    },
  ];

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const handleCardHover = (idx) => {
    setHoveredIdx(idx);
    setIsPaused(true);
  };
  const handleCardUnhover = () => {
    setHoveredIdx(null);
    setIsPaused(false);
  };

  return (
    <div className="w-full py-12 bg-white">
      <h2 className="text-4xl md:text-5xl font-bold text-[#131241] mb-10 text-center">
        See how 8K+ brands are growing with mason
      </h2>
      <div className="w-full max-w-7xl mx-auto">
        <Marquee
          gradient={false}
          speed={32}
          pauseOnHover={false}
          pauseOnClick={false}
          play={!isPaused}
        >
          {BrandCards.map((card, idx) => (
            <div
              key={idx}
              className="relative flex flex-col justify-between items-center bg-white rounded-2xl shadow-lg mx-7 min-w-[330px] h-[410px] overflow-hidden border border-[#f2f3f9] cursor-pointer transition-transform duration-200"
              onMouseEnter={() => handleCardHover(idx)}
              onMouseLeave={handleCardUnhover}
              style={{ userSelect: 'none' }}
            >
              {/* The two images layered with smooth fade */}
              <img
                src={card.img}
                alt="Brand"
                className={`absolute left-0 top-0 w-full h-full object-cover z-10 transition-opacity duration-300 rounded-2xl ${hoveredIdx === idx ? 'opacity-0' : 'opacity-100'}`}
                draggable={false}
              />
              <img
                src={card.hoverImage}
                alt="Brand Hover"
                className={`absolute left-0 top-0 w-full h-full object-cover z-20 transition-opacity duration-300 rounded-2xl ${hoveredIdx === idx ? 'opacity-100' : 'opacity-0'}`}
                draggable={false}
              />             
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default GrowingBrands;
