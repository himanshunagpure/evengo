import Link from "next/link";
import { PiDotsThreeVertical } from "react-icons/pi";

const StatCard2 = ({ icon, title, value }) => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm flex items-start justify-between">
      <div className="flex items-center sm:items-start gap-4 sm:gap-0 sm:flex-col">
        <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#F06AF6] flex items-center justify-center text-white text-lg sm:text-xl">
          {icon}
        </div>
        <div className="sm:mt-4">
          <p className="text-gray-400 text-xs sm:text-sm">
            {title}
          </p>
          <h2 className="text-lg sm:text-xl text-[#37427C] font-semibold mt-1">
            {value}
          </h2>
        </div>
      </div>

      <Link
        href=""
        className="text-gray-400 hover:text-gray-600 transition"
      >
        <PiDotsThreeVertical size={22} />
      </Link>
    </div>
  );
};

export default StatCard2;
