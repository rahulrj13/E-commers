import React from "react";
import {
  FaGooglePlay,
  FaApple,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { IoSendOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const links = [
    { name: "My Account", path: "/account" },
    { name: "Login / Register", path: "/login" },
    { name: "Cart", path: "/cart" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Shop", path: "/shop" },
  ];
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
        
        <div>
          <h2 className="text-3xl font-bold mb-4">Exclusive</h2>
          <h3 className="text-xl font-semibold mb-4">Subscribe</h3>
          <p className="text-gray-400 mb-4">Get 10% off your first order</p>
          <div className="flex items-center border border-white rounded-md px-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent outline-none flex-grow text-white py-2"
            />
            <button className="p-2">
              <IoSendOutline className="text-white text-xl" />
            </button>
          </div>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Support</h4>
          <address className="text-gray-400 not-italic leading-7 text-sm">
            <p>Ill Bijby sorani, Dhaka,</p>
            <p>DH 1515, Bangladesh.</p>
            <p className="my-3">rajput.rahul.com</p>
            <p>+916377462062</p>
          </address>
        </div>

  
        <div>
      <h4 className="text-lg font-semibold mb-6">Account</h4>
      <ul className="text-gray-400 space-y-3 text-sm">
        {links.map((link, i) => (
          <li key={i}>
            <NavLink
              to={link.path}
              className="hover:text-white transition-colors"
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>

       
        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Link</h4>
          <ul className="text-gray-400 space-y-3 text-sm">
            {["Privacy Policy", "Terms Of Use", "FAQ", "Contact"].map(
              (link, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

      
        <div>
          <h4 className="text-lg font-semibold mb-6">Download App</h4>
          <p className="text-gray-400 mb-6 text-sm">
            Save $3 with App New User Only
          </p>

          <div className="space-y-3 mb-6">
            <div className="bg-gray-800 rounded-lg p-3 flex items-center">
              <FaGooglePlay className="text-2xl mr-3" />
              <div>
                <span className="text-xs text-gray-400 block">GET IT ON</span>
                <span className="font-medium">Google Play</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-3 flex items-center">
              <FaApple className="text-2xl mr-3" />
              <div>
                <span className="text-xs text-gray-400 block">
                  Download on the
                </span>
                <span className="font-medium">App Store</span>
              </div>
            </div>
          </div>

         
          <div className="flex space-x-4 flex-wrap">
            {[
              {
                icon: FaFacebookF,
                link: "https://www.facebook.com/rahul.rahulsarvan.102",
              },
              { icon: FaTwitter, link: "https://twitter.com" },
              {
                icon: FaInstagram,
                link: "https://www.instagram.com/13rahul_005/",
              },
              { icon: FaLinkedinIn, link: "https://linkedin.com" },
            ].map(({ icon: Icon, link }, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-gray-700 mb-6"></div>

      <div className="text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Exclusive. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
