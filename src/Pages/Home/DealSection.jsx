import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa";

const DealSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 23,
    minutes: 59,
    seconds: 35,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        const { days, hours, minutes, seconds } = prevTime;

        if (seconds > 0) {
          return { ...prevTime, seconds: seconds - 1 };
        } else if (minutes > 0) {
          return { ...prevTime, minutes: minutes - 1, seconds: 59 };
        } else if (hours > 0) {
          return { ...prevTime, hours: hours - 1, minutes: 59, seconds: 59 };
        } else if (days > 0) {
          return {
            ...prevTime,
            days: days - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        } else {
          clearInterval(timer);
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-5 h-10 bg-red-600 rounded"></div>
          <h2 className="text-2xl md:text-3xl font-bold">Deal</h2>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-500  to-red-600 rounded-lg overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row">
          <div className=" w-full p-8 md:p-12 flex flex-col justify-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Enhance Your <br /> Music Experience
            </h3>

            <div className="flex items-center space-x-4 my-6 p-4">
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg md:text-xl font-bold py-2 px-3 rounded">
                  {timeLeft.days.toString().padStart(2, "0")}
                </div>
                <span className="text-xs text-white">Days</span>
              </div>
              <span className="text-xl font-bold">:</span>
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg md:text-xl font-bold py-2 px-3 rounded">
                  {timeLeft.hours.toString().padStart(2, "0")}
                </div>
                <span className="text-xs text-white">Hours</span>
              </div>
              <span className="text-xl font-bold">:</span>
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg md:text-xl font-bold py-2 px-3 rounded">
                  {timeLeft.minutes.toString().padStart(2, "0")}
                </div>
                <span className="text-xs text-white">Minutes</span>
              </div>
              <span className="text-xl font-bold">:</span>
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg md:text-xl font-bold py-2 px-3 rounded">
                  {timeLeft.seconds.toString().padStart(2, "0")}
                </div>
                <span className="text-xs text-white">Seconds</span>
              </div>
            </div>

            <button className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition-colors duration-300 flex items-center justify-center w-fit mt-4">
              Buy Now! <FaArrowRight className="ml-2" />
            </button>
          </div>

          <div className="w-full my-2 flex items-center justify-center p-3">
            <div className="w-full max-w-4xl bg-gray-100  shadow-md flex items-center justify-center">
              <img
                src="https://m.media-amazon.com/images/I/61sC2FVpyeL._AC_UL640_FMwebp_QL65_.jpg"
                alt="Music Experience"
                className="w-full h-[400px] object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealSection;
