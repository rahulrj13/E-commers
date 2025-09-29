import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { NavLink } from "react-router-dom";
const ContactPage = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 py-12">
      <div className="mb-6 text-sm text-gray-500">
        <NavLink to="/">
          <span className="text-black font-medium"> Home</span>/
        </NavLink>
        <span className="text-black font-medium">Contact</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white shadow-md rounded-xl p-6 flex flex-col gap-6">
          <div className="flex gap-4 flex-wrap items-start">
            <div className="flex items-center gap-2">
              <div className="bg-red-500 p-2 text-white rounded-full text-xl">
                <FaPhoneAlt />
              </div>
              <h3 className="text-lg font-semibold">Call To Us</h3>
            </div>
            <div className="flex flex-wrap">
              <p className="text-gray-600 mt-1">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-gray-900 mt-1 font-medium">
                Phone: +91 6377462062
              </p>
            </div>
          </div>

          <hr />

          <div className="flex gap-4  flex-wrap items-start">
            <div className=" flex  items-center gap-2">
              <div className="bg-red-500 p-2 text-white rounded-full text-xl">
                <FaEnvelope className="" />
              </div>

              <h3 className="text-lg font-semibold">Write To Us</h3>
            </div>
            <div>
              <p className="text-gray-600 mt-1">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-gray-900 mt-1 font-medium">
                Emails: customer@exclusive.com
              </p>
              <p className="text-gray-900 font-medium">
                Emails: support@exclusive.com
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 md:col-span-2">
          <form className="space-y-6">
           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <input
                type="tel"
                placeholder="Your Phone *"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <textarea
              placeholder="Your Message"
              rows="6"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-md transition-all duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
