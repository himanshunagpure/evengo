"use client";

import Image from "next/image";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import logo from "@/public/Images/logo.png";


const routeTitleMap = {
  "/admin/dashboard": "Dashboard",
  "/admin/booking": "Bookings",
  "/admin/events": "Events",
  "/admin/invoice": "Invoices",
  "/admin/calendar": "Calendar",
};

const MobileTopbar = ({ setOpen }) => {
  const pathname = usePathname();

  // current page title
  const title = routeTitleMap[pathname] || "Dashboard";

  return (
    <>
      
      {/* LEFT → LOGO */}
      <div className="flex items-center gap-2">
        <Image
          src={logo}
          alt="logo"
          width={40}
          height={40}
          className="w-12 h-12"
        />
      </div>

      {/* CENTER → PAGE TITLE (DYNAMIC) */}
      <h1 className="text-base font-semibold text-[#1E1E4F]">
        {title}
      </h1>

      {/* RIGHT → MENU BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="text-[#1E1E4F]"
      >
        <Menu size={25} />
      </button>
   </>
  );
};

export default MobileTopbar;
