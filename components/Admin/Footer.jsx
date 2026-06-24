import Link from "next/link";
import React from "react";
import { PiFacebookLogo } from "react-icons/pi";
import { BsTwitterX } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";
import { CiLinkedin } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="w-full ">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

        {/* Left Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-center sm:text-left">
          <span className="text-sm font-semibold text-gray-400">
            Copyright © 2025 Ventixe
          </span>

          <ul className="flex justify-center sm:justify-start items-center gap-5 text-gray-400 text-xs font-semibold">
            <li>
              <Link href="#" className="hover:text-gray-600 transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-600 transition">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-600 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-end items-center gap-4">
          <Link href="#" className="hover:text-gray-600 transition">
            <PiFacebookLogo size={22} className="text-gray-400" />
          </Link>
          <Link href="#" className="hover:text-gray-600 transition">
            <BsTwitterX size={18} className="text-gray-400" />
          </Link>
          <Link href="#" className="hover:text-gray-600 transition">
            <FaInstagram size={20} className="text-gray-400" />
          </Link>
          <Link href="#" className="hover:text-gray-600 transition">
            <AiOutlineYoutube size={22} className="text-gray-400" />
          </Link>
          <Link href="#" className="hover:text-gray-600 transition">
            <CiLinkedin size={22} className="text-gray-400" />
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
