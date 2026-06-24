"use client";

import React from "react";
import { AiOutlineExpandAlt, AiOutlinePrinter } from "react-icons/ai";
import { IoArrowBack, IoChevronBack, IoChevronForwardSharp } from "react-icons/io5";
import { PiBoxArrowDown } from "react-icons/pi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { CiStar } from "react-icons/ci";
import { HiOutlineDotsVertical, HiOutlineReply } from "react-icons/hi";


const DescriptionMsg = () => {
  return (
    <div className="bg-gray-100 p-3 sm:p-4 rounded-2xl">

      {/* TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-gray-400 mb-5">
        
        <div className="flex items-center gap-4">
          <IoArrowBack size={20} />
          <div className="flex items-center gap-3">
            <PiBoxArrowDown size={20} />
            <RiDeleteBin5Line size={20} />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <IoChevronBack size={18} />
          <span>1 of 36</span>
          <IoChevronForwardSharp size={18} />
        </div>

        <div className="flex items-center gap-3">
          <CiStar size={22} />
          <HiOutlineDotsVertical size={20} />
        </div>
      </div>

      {/* MESSAGE CARD */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <h1 className="text-base sm:text-lg font-semibold text-gray-700">
            Sound System Confirmation
          </h1>

          <div className="flex items-center gap-3 text-gray-600">
            <AiOutlinePrinter size={20} />
            <AiOutlineExpandAlt size={20} />
          </div>
        </div>

        {/* Sender */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#EEF0FF] flex items-center justify-center font-semibold">
              HA
            </div>
            <div>
              <p className="font-medium text-gray-900">Harmony Audio</p>
              <p className="text-sm text-gray-500">support@harmonyaudio.com</p>
            </div>
          </div>

          <span className="text-sm text-gray-500 whitespace-nowrap">
            February 20, 2029 <br /> 02:30 PM
          </span>
        </div>

        {/* Body */}
        <div className="text-gray-700 text-sm sm:text-[15px] leading-relaxed space-y-4 mb-10">
          <p>Dear Event Management Team,</p>

          <p>
            We hope this message finds you well. As the official sound partner
            for the Rhythm & Beats Music Festival, we are reaching out to
            confirm the delivery schedule for the sound system setup.
          </p>

          <p>Here are a few key points we’d like to discuss:</p>

          <ol className="list-decimal ml-5 space-y-3">
            <li>
              <span className="font-semibold">Delivery Timing:</span> Please
              confirm the preferred date and time for our team to deliver the
              equipment to Sunset Park.
            </li>

            <li>
              <span className="font-semibold">Access Requirements:</span> Let us
              know the details regarding venue access, loading dock
              availability, and any on-site contacts we should coordinate with.
            </li>

            <li>
              <span className="font-semibold">Setup Specifications:</span> We
              would appreciate it if you could share any specific requirements
              for the stage layout or unique aspects of the venue that might
              impact our installation.
            </li>

            <li>
              <span className="font-semibold">Testing and Rehearsal:</span> If
              there is a scheduled time for sound testing or rehearsal, kindly
              let us know so we can ensure our team is present for technical
              support.
            </li>
          </ol>

          <p>
            Please feel free to reach out with any questions or additional
            information you require from our side.
          </p>

          <p>
            Looking forward to your confirmation and further instructions.
          </p>

          <p className="pt-4">
            Warm regards,
            <br />
            <span className="font-medium">Harmony Audio Team</span>
            <br />
            +1-800-555-8976
            <br />
            <span className="text-gray-700">
              Email: support@harmonyaudio.com
            </span>
          </p>
        </div>
      </div>

      <div className="flex justify-start items-center mt-5 gap-5">
        <div className="flex items-cenetr gap-2 ">
          <HiOutlineReply/>
          <span className="text-xs text-gray-400 font-semibold">Reply</span>
        </div>
        <div className="flex  gap-2 ">
          <HiOutlineReply className="rotate-y-180"/>
          <span className="text-xs text-gray-400 font-semibold">Forward</span>
        </div>
      </div>
    </div>
  );
};

export default DescriptionMsg;
