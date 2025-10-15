// Add in your project entry or index.html: 
// <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet">

import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#06122b] pt-0 pb-6 flex flex-col items-center">
      {/* Backed by / Featured on */}
      {/* <div className="w-full flex justify-center items-center bg-[rgba(254,233,237,0.98)] shadow-xl" style={{paddingTop:40, paddingBottom:40}}>
        <div className="rounded-2xl bg-white flex flex-row justify-between items-center px-8 py-6 w-[1300px] shadow-[0_8px_50px_0_#bfc8fb66] border border-gray-100">
          <div className="flex-1 flex flex-col items-center border-r border-[#e3e8fd] pr-10">
            <div className="text-[#2f384e] text-lg font-medium mb-2">Backed by</div>
            <div className="flex flex-row gap-7 items-end">
              <div className="flex flex-col items-center">
                <i className="ri-funds-line text-3xl" />
                <span className="font-semibold text-base">Lightspeed</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">Lightspeed Venture Partners</span>
              </div>
              <div className="flex flex-col items-center">
                <i className="ri-bar-chart-box-line text-3xl" />
                <span className="font-semibold text-base">Accel</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">Accel Partners</span>
              </div>
              <div className="flex flex-col items-center">
                <i className="ri-lightbulb-flash-line text-3xl" />
                <span className="font-semibold text-base">Ideaspring</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">Ideaspring Capital</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center px-10">
            <div className="text-[#2f384e] text-lg font-medium mb-2">Featured on</div>
            <div className="flex flex-row gap-7 items-end">
              <div className="flex flex-col items-center">
                <i className="ri-shopping-bag-3-line text-3xl" />
                <span className="font-semibold text-base">Shopify</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">500+ User Reviews</span>
                <div className="flex text-yellow-400 text-xs mt-1">
                  {Array.from({length: 5}).map((_,i)=>(
                    <i className="ri-star-fill" key={i}/>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center">
                <i className="ri-award-line text-3xl" />
                <span className="font-semibold text-base">Golden Kitty Winner!</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">2021 Product Hunt</span>
              </div>
              <div className="flex flex-col items-center">
                <i className="ri-medal-line text-3xl" />
                <span className="font-semibold text-base">Shopify <br/>Commerce Awards</span>
              </div>
              <div className="flex flex-col items-center">
                <i className="ri-global-line text-3xl" />
                <span className="font-semibold text-base">Forbes</span>
                <span className="text-xs text-[#959ed7] -mt-0.5">Forbes Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer */}
      <div className="w-full max-w-7xl mt-8 px-2">
        {/* Social */}
        <div className="flex justify-center items-center gap-7 my-8">
          <a href="#" className="text-white text-2xl hover:text-[#bfc8fb]"><i className="ri-facebook-fill" /></a>
          <a href="#" className="text-white text-2xl hover:text-[#bfc8fb]"><i className="ri-twitter-x-line" /></a>
          <a href="#" className="text-white text-2xl hover:text-[#bfc8fb]"><i className="ri-instagram-line" /></a>
          <a href="#" className="text-white text-2xl hover:text-[#bfc8fb]"><i className="ri-youtube-line" /></a>
          <a href="#" className="text-white text-2xl hover:text-[#bfc8fb]"><i className="ri-linkedin-fill" /></a>
        </div>
        {/* Columns */}
        <div className="flex justify-center gap-16 md:gap-40 flex-wrap text-white mb-10 w-full">
          {/* Products */}
          <div>
            <h3 className="font-bold text-lg mb-2">Products</h3>
            <div className="flex flex-col gap-1 text-[#c1c5d8]">
              <a href="#">AI Shopping Engine</a>
              <a href="#">AI Content Engine</a>
              <a href="#">Developers</a>
              <a href="#">Pricing</a>
            </div>
          </div>
          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-2">Resources</h3>
            <div className="flex flex-col gap-1 text-[#c1c5d8]">
              <a href="#">FAQ's</a>
              <a href="#">Blog</a>
              <a href="#">Shelf</a>
              <a href="#">Case Studies</a>
              <a href="#">Interactive Demo</a>
            </div>
          </div>
          {/* Compare */}
          <div>
            <h3 className="font-bold text-lg mb-2">Compare</h3>
            <div className="flex flex-col gap-1 text-[#c1c5d8]">
              <a href="#">Rebuy</a>
              <a href="#">Vitals</a>
              <a href="#">Justuno</a>
              <a href="#">Octane</a>
              <a href="#">Mutiny</a>
              <a href="#">Optimonk</a>
            </div>
          </div>
          {/* Why Mason */}
          <div>
            <h3 className="font-bold text-lg mb-2">Why Mason</h3>
            <div className="flex flex-col gap-1 text-[#c1c5d8]">
              <a href="#">Understand Customers</a>
              <a href="#">Engage better</a>
              <a href="#">Boost Conversions</a>
            </div>
          </div>
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-2">Company</h3>
            <div className="flex flex-col gap-1 text-[#c1c5d8]">
              <a href="#">Careers</a>
              <a href="#">About Us</a>
              <a href="#">News & Press</a>
              <a href="#">Media Enquiries</a>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="flex justify-center items-center w-full mb-4">
          <div className="w-full border-t border-[#252f47]"></div>
        </div>
        {/* Bottom row */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-[#c1c5d8] text-sm">
          <span>Terms of Use</span>
          <span>|</span>
          <span>Security</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Mason Status</span>
          <span>|</span>
          <span>&copy; 2023 Creative Sparks Inc.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
