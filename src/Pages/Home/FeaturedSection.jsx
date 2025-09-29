import React from "react";
import {
  FaArrowRight,
  FaTruck,
  FaHeadset,
  FaMoneyBillWave,
} from "react-icons/fa";
import { AiOutlineSafety } from "react-icons/ai";
const FeaturedSection = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-5 h-10 bg-red-600 rounded"></div>
          <h2 className="text-2xl md:text-3xl font-bold">Featured</h2>
        </div>
      </div>

      <div className="mb-16">
        <h3 className="text-xl font-semibold mb-6">New Arrival</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="bg-black text-white rounded-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-6 flex flex-col justify-center">
                <h4 className="text-2xl font-bold mb-3">PlayStation 5</h4>
                <p className="text-gray-300 mb-4">
                  Black and White version of the PS5 coming out on sale.
                </p>
                <button className="text-black bg-white text-nowrap hover:bg-gray-200 font-medium py-2 px-4 rounded-md transition-colors duration-300 flex items-center w-fit">
                  Shop Now <FaArrowRight className="ml-2" />
                </button>
              </div>
              <div className="">
                <img
                  src="/ps5.png"
                  alt="PlayStation 5"
                  className="w-full h-full object-contain p-6 "
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <div className="bg-black text-white rounded-lg overflow-hidden flex-1">
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 p-6 flex flex-col justify-center">
                  <h4 className="text-xl font-bold mb-3">
                    Women's Collections
                  </h4>
                  <p className="text-gray-300 mb-4 text-sm">
                    Featured woman collections that give you another vibe.
                  </p>
                  <button className="text-black bg-white text-nowrap hover:bg-gray-200 font-medium py-2 px-4 rounded-md transition-colors duration-300 flex items-center w-fit text-sm">
                    Shop Now <FaArrowRight className="ml-2" />
                  </button>
                </div>
                <div className="md:w-1/2 flex items-center justify-center p-4">
                  <div className="w-full h-40  rounded-lg flex items-center justify-center">
                    <img
                      src="/lady.jpg"
                      alt="Women's Collections"
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black text-white rounded-lg overflow-hidden bg-[url('/sbt.png')] bg-cover">
                <div className="p-4 flex flex-col h-full ">
                  <div className="mb-4 flex-1">
                    <h4 className="text-lg font-bold mb-2">Speakers</h4>
                    <p className="text-gray-300 text-sm">
                      Amazon wireless spectrum*
                    </p>
                  </div>
                  <button className="text-black bg-white hover:bg-gray-200 font-medium py-2 px-4 rounded-md transition-colors duration-300 flex items-center w-fit text-sm">
                    Shop Now <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>

              <div className="bg-black text-white rounded-lg overflow-hidden bg-[url('/porfume.png')] bg-cover">
                <div className="p-4 flex flex-col h-full">
                  <div className="mb-4 flex-1">
                    <h4 className="text-lg font-bold mb-2">Perfume</h4>
                    <p className="text-gray-300 text-sm">
                      GUCCI INTENSE OUD FOR SHOP NOW
                    </p>
                  </div>
                  <button className="text-black bg-white hover:bg-gray-200 font-medium py-2 px-4 rounded-md transition-colors duration-300 flex items-center w-fit text-sm">
                    Shop Now <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       
        <div className="bg-gray-100 rounded-lg p-6 flex items-start">
          <div className=" p-3 bg-black  rounded-full flex items-center justify-center mr-4">
            <FaTruck className="text-white text-2xl" />
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-1">
              FREE AND FAST DELIVERY
            </h4>
            <p className="text-gray-600 text-sm">
              Free delivery for all orders over $140
            </p>
          </div>
        </div>

      
        <div className="bg-gray-100 rounded-lg p-6 flex items-start">
          <div className="bg-black p-3 rounded-full flex items-center justify-center mr-4">
            <FaHeadset className="text-white text-2xl" />
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-1">
              24/7 CUSTOMER SERVICE
            </h4>
            <p className="text-gray-600 text-sm">
              Friendly 24/7 customer support
            </p>
          </div>
        </div>

       
        <div className="bg-gray-100 rounded-lg p-6 flex items-start">
          <div className="bg-black p-3 rounded-full flex items-center justify-center mr-4">
            <AiOutlineSafety className="text-white text-2xl" />
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-1">MONEY BACK GUARANTEE</h4>
            <p className="text-gray-600 text-sm">
              We return money within 30 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
