import React, { useRef } from "react";
import Loaders from "../components/Loaders";
import profile1 from "../Images/3.png";
import profile2 from "../Images/5.png";
import profile3 from "../Images/girl.png";
import profile4 from "../Images/men.png";
import MagneticButton from "./Button";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    text: "We were doing manual cycle counts every month. FDA audits terrified us. Stockount automated our batch tracking scan, timestamp, photo proof. Our audit prep dropped from 6 weeks to 2 days. For the first time, expansion doesn't feel impossible.",
    name: "Dr. Richard",
    band: "Regulatory Compliance Director, Metro Pharmaceuticals (Verified User)",
    image: profile1,
  },
  {
    text: "Running 3 retail locations with spreadsheets was chaos. Each location had different inventory counts. Stockount synchronized everything real-time visibility, instant stock transfers between locations. One location's overstock became another's solution. Sales increased 18%.",
    name: "Madison",
    band: "Operations Manager, FreshMart Retail (Verified User)",
    image: profile2,
  },
  {
  text: "Warehouse picking errors were killing us. Inventory said 100 units, we picked 98. Customers complained every time. Stockount's barcode scanning eliminated manual counting errors. Our mis-pick rate dropped from 2% to under 0.3%. Fulfillment time is 25% faster.",
  name: "Anita Sharma",
  band: "Warehouse Manager, QuickShip Commerce Pvt Ltd (Verified User)",
  image: profile3,
},
{
  text: "Inventory discrepancies cost us Rs 30 lakh last year. We didn't know if items were stolen, damaged, or just miscounted. Stockount's photo-timestamped proof and real-time alerts caught problems before they became disasters. We recovered Rs 8 lakh in the first month.",
  name: "Rohit Iyer",
  band: "Finance Operations Lead, Bharat Supply Solutions Ltd (Verified User)",
  image: profile4,
},

];

export default function TestimonialsImageBG() {
  const sliderRef = useRef(null);

  const settings = {
    arrows: false,
    autoplay: false,
    infinite: true,
    centerMode: true,
    centerPadding: "0px",
    slidesToShow: 3,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  };

  return (
    <section className="relative py-10 lg:py-14 overflow-hidden bg-gradient-to-br from-[#2a0140] via-[#3b0066] to-[#14001f]">
      
      {/* Heading */}
      <div className="relative max-w-7xl mx-auto px-4 text-center mb-14 z-10">
        <h2 className="text-[30px] md:text-4xl font-bold text-white">
          Join 400+ Operations Leaders Who Stopped Chasing Audits and Started Scaling
        </h2>
      </div>

      {/* Slider */}
      <div className="relative max-w-7xl mx-auto px-4">
        
        {/* Left Arrow */}
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="absolute left-0 top-1/2 z-20 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white hover:scale-110"
        >
          <ChevronLeft />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="absolute right-0 top-1/2 z-20 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white hover:scale-110"
        >
          <ChevronRight />
        </button>

        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((item, i) => (
            <div key={i} className="px-4">
              <div className="testimonial-card relative rounded-2xl border border-white/20 bg-gradient-to-b from-[#1a002a]/90 to-[#0b0014]/90 p-10 shadow-2xl flex flex-col justify-between min-h-[420px]">
                <p className="text-gray-200 text-lg leading-relaxed italic mb-6">
                  ⭐⭐⭐⭐⭐ <br /> “{item.text}”
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full border-2 border-violet-500 object-cover"
                  />
                  <div>
                    <h4 className="text-violet-300 font-semibold text-lg">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{item.band}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* CTA */}
      <div className="mt-6 lg:mt-16 flex flex-col items-center gap-4 relative z-10 text-center">
        <MagneticButton
         onClick={() => {
    const section = document.getElementById("audit");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }} 
         className="bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-semibold py-4 px-12 rounded-xl text-[10px] lg:text-xl">
         Join 400+ Trusted Operations Leaders Now
        </MagneticButton>
         <p className="text-[#FFF] font-semibold mt-4 ">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
  </p>

        <p className="text-white text-lg">
          Pharmaceutical Compliance Ready | 60% Audit Time Reduction Proven
        </p>

        <Loaders />
      </div>
    </section>
  );
}
