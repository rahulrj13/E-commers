import React from "react";
import { FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import {
 
  FaTruck,
  FaHeadset,

} from "react-icons/fa";
import { AiOutlineSafety } from "react-icons/ai";
const AboutPage = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 leading-7">
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sellers and 300 brands and serves 3 millions customers
            across the region.
          </p>
          <p className="text-gray-600 leading-7 mt-4">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>
        <div className="flex justify-center">
          <img
            src="/story1.jpg"
            alt="Our Story"
            className="shadow-lg object-cover"
          />
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        {[
          { label: "Sellers active our site", value: "10.5k" },
          {
            label: "Monthly Product Sale",
            value: "33k",
            highlight: true,
          },
          { label: "Customer active in our site", value: "45.5k" },
          { label: "Anual gross sale in our site", value: "25k" },
        ].map((stat, i) => (
          <div
            key={i}
            className={`flex flex-col items-center p-6 rounded-lg shadow-md border 
            ${stat.highlight ? "bg-red-500 text-white" : "bg-white"}`}
          >
            <span className="text-3xl font-bold">{stat.value}</span>
            <p
              className={`text-sm mt-2 text-center ${
                stat.highlight ? "text-white" : "text-gray-700"
              }`}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* TEAM SECTION */}
      <div className="mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Tom Cruise",
              title: "Founder & Chairman",
              img: "https://randomuser.me/api/portraits/men/32.jpg",
            },
            {
              name: "Emma Watson",
              title: "Managing Director",
              img: "https://randomuser.me/api/portraits/women/45.jpg",
            },
            {
              name: "Will Smith",
              title: "Product Designer",
              img: "https://randomuser.me/api/portraits/men/75.jpg",
            },
          ].map((member, i) => (
            <div key={i} className="text-center">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-80 object-cover rounded-lg shadow-md"
              />
              <h3 className="text-xl font-semibold mt-4">{member.name}</h3>
              <p className="text-gray-500">{member.title}</p>

              {/* Social Links */}
              <div className="flex justify-center space-x-4 mt-3 text-gray-700">
                <a href="#" className="hover:text-red-500">
                  <FaTwitter />
                </a>
                <a href="#" className="hover:text-red-500">
                  <FaInstagram />
                </a>
                <a href="#" className="hover:text-red-500">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Free Delivery */}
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

        {/* Customer Service */}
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

        {/* Money Back */}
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

export default AboutPage;
