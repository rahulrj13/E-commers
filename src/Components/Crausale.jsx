import React, { useState, useEffect } from "react";

const Crausale = () => {
  const crausal = [
    {
      img: "https://www.apple.com/v/iphone-17-pro/a/images/overview/welcome/hero_endframe__xdzisdq1ppem_large_2x.jpg",
    },
    {
      img: "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/a591f90a559bc7ae.jpeg?q=60",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % crausal.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [crausal.length]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Carousel Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${current * 100}%)`,
          width: `${crausal.length * 100}%`,
        }}
      >
        {crausal.map((item, idx) => (
          <div key={idx} className="w-full h-[300px] p-9 flex-shrink-0">
            <img
              src={item.img}
              alt={`slide-${idx}`}
              className="w-full h-[300px] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {crausal.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              current === idx ? "bg-blue-600 w-6" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Crausale;
