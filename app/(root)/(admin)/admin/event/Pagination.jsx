import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({
  totalItems = 48,
  itemsPerPage = 8,
  currentPage = 1,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10">

      {/* Left Info */}
      <div className="hidden md:flex 
      items-center gap-2 text-sm text-gray-500">
        <span>Showing</span>
        <select className="border border-gray-300 rounded-full p-2 outline-none">
          <option>{itemsPerPage}</option>
        </select>
        <span>out of {totalItems}</span>
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-2">
        {/* Prev */}
        <button
          className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-200"
          disabled={currentPage === 1}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Pages */}
        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-8 w-8 rounded-full  text-xs font-semibold 
                ${
                  currentPage === page
                    ? "bg-[#F06AF6] text-white"
                    : "bg-indigo-50 text-[#37427C]"
                }`}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          className="h-8 w-8 flex items-center justify-center rounded-full bg-[#37427C] text-white"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
