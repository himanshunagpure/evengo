"use client";

import { useEffect, useState } from "react";
import DetailMessage from "../inbox/DetailMessage";
import Labels from "../inbox/Labels";
import MessageOptions from "../inbox/MessageOptions";
import DescriptionMsg from "./DescriptionMsg";

const Inbox = () => {
  const [openMenu, setOpenMenu] = useState(false);

   useEffect(() => {
    if (openMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  return (
    <div className="relative grid grid-cols-1 xl:grid-cols-12 gap-6">

      {/* MOBILE SIDEBAR  */}
      {openMenu && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setOpenMenu(false)}
            className="fixed inset-0 bg-black/30 z-40 xl:hidden"
          />

          {/* Drawer */}
          <div className="fixed left-5 top-0 z-50 h-screen w-[280px] p-4 space-y-6 xl:hidden overflow-y-auto overscroll-contain">
            <MessageOptions />
            <Labels />
          </div>
        </>
      )}

      {/*  DESKTOP SIDEBAR  */}
      <div className="hidden xl:block xl:col-span-2 space-y-6">
        <MessageOptions />
        <Labels />
      </div>

      {/*  RIGHT CONTENT  */}
      <div className="xl:col-span-10 bg-white rounded-2xl p-3 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* MESSAGE LIST */}
          <div className="lg:col-span-5">
            <DetailMessage onMenuClick={() => setOpenMenu(true)} />
          </div>

          {/* MESSAGE DETAILS */}
          <div className="lg:col-span-7">
            <DescriptionMsg />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Inbox;
