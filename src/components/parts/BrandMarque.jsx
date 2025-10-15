import React, { useState, useEffect, useRef } from 'react';
import Marquee from 'react-fast-marquee';
import { BrandMarques } from '../../assets/asssets';

const BrandMarque = () => {


  const [marqueeDirection, setMarqueeDirection] = useState('right'); 
  const lastScrollY = useRef(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY.current) {
        // Scrolled down
        setMarqueeDirection('left');
      } else if (window.scrollY < lastScrollY.current) {
        // Scrolled up
        setMarqueeDirection('right');
      }
      lastScrollY.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full bg-[#F6F8F8] py-8">
      <div className="flex justify-center items-center mb-6">
        <span className="font-bold text-[2rem] md:text-[2.2rem] text-[#3237EC]">8000+ brands</span>
        <span className="font-bold text-[2rem] md:text-[2.2rem] text-[#232323] ml-2">trust mason</span>
      </div>
      <Marquee direction={marqueeDirection} speed={40} gradient={false} pauseOnHover loop={0}>
        {BrandMarques.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`brand-logo-${idx + 1}`}
            className="mx-8 h-[30px] object-contain"
            loading="lazy"
          />
        ))}
      </Marquee>
    </div>
  );
};

export default BrandMarque;
