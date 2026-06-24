"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  CheckSquare,
  FileText,
  Mail,
  Calendar,
  Ticket,
  DollarSign,
  Folders,
  Star,
  X,
} from "lucide-react";
import {
  BOOKING_API,
  CALENDER_API,
  DASHBOARD_API,
  EVENT_API,
  FEEDBACK_API,
  FINANCIAL_API,
  GALLERY_API,
  INBOX_API,
  INVOICE_API,
} from "@/routes/adminRoutes";
import logo from "@/public/Images/logo.png";
import { PiSignOut } from "react-icons/pi";



const menu = [
  { name: "Dashboard", href: DASHBOARD_API, icon: LayoutGrid },
  { name: "Bookings", href: BOOKING_API, icon: CheckSquare },
  { name: "Create Event", href: CALENDER_API, icon: Calendar },
  { name: "My Events", href: EVENT_API, icon: Ticket },
  { name: "Volunteers", href: GALLERY_API, icon: Folders },
  { name: "Token Wallet", href: FEEDBACK_API, icon: Star },
  { name: "KYC", href: INBOX_API, icon: Mail },
  { name: "Invoices", href: INVOICE_API, icon: FileText },
  { name: "Financials", href: FINANCIAL_API, icon: DollarSign },
];

const Sidebar = ({ collapsed, setCollapsed }) => {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay (mobile only) */}
      {collapsed && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setCollapsed(false)}
        />
      )}

      <aside
        className={`fixed md:static z-50 min-h-screen bg-[#EEF0FF] px-4 py-6 rounded-2xl mr-4 transition-all duration-300 w-64 md:w-20 xl:w-64 ${collapsed ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        {/* Logo */}
        <div className="flex items-center gap-1 px-2 mb-6">
          <Image
            src={logo}
            width={48}
            height={48}
            alt="Logo"
            className="w-12 h-12"
          />
          <h1 className="text-2xl font-semibold text-[#1E1E4F] block md:hidden xl:block">
            Ventixe
          </h1>

          {/* close btn (mobile) */}
          <button
            onClick={() => setCollapsed(false)}
            className="ml-auto md:hidden"
          >
            <X />
          </button>
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {menu.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setCollapsed(false)}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-lg transition
                  ${
                    active
                      ? "text-[#F06AF6] font-medium"
                      : "text-[#37427C] hover:text-[#F06AF6]"
                  }
                `}
              >
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-md bg-[#F06AF6]" />
                )}

                <Icon className="w-6 h-6 md:w-7 md:h-7 xl:w-5 xl:h-5"  />

                {/* TEXT: desktop only */}
               <span className="block md:hidden xl:block font-medium">{item.name}</span>

              </Link>
            );
          })}
        </nav>

        {/* Sign in Btn  */}
        <Link href="" className="absolute bottom-5 left-4 right-4">
          <div className="bg-gray-200 rounded-2xl px-4 py-3 transition hover:bg-gray-300">
           <div className="flex items-center justify-center  gap-4 text-[#37427C]">
            <PiSignOut className="w-6 h-6 md:w-7 md:h-7 xl:w-5 xl:h-5" /> 
            <span className="block md:hidden xl:block font-medium">Sign out</span>
           </div>
          </div>
        </Link>
      </aside>
    </>
  );
};

export default Sidebar;
