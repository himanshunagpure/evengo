import React from "react";
import {
  Download,
  ChevronLeft,
  ChevronRight,
  SquarePen,
  SendHorizontal,
  OctagonAlert,
} from "lucide-react";
import DetailCard from "./DetailCard";

const InvoiceDetails = () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <span className="text-gray-800 text-lg font-semibold">
          Invoice Details
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-xs border border-gray-300 rounded-full">
            <Download className="w-4 h-4" />
            Download
          </button>

          <button className="p-2 border border-gray-300 rounded-full">
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button className="p-2 border border-gray-300 rounded-full">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Invoice Detail Card */}
      <section>
        <DetailCard />
      </section>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row  items-center sm:justify-end gap-3  ">
        <button className="flex items-center justify-center gap-2 px-4 py-2 text-xs border border-gray-300 rounded-full">
          <SquarePen className="w-4 h-4" />
          Edit Invoice
        </button>

        <button className="flex items-center justify-center gap-2 px-4 py-2 text-xs border border-gray-300 rounded-full">
          <SendHorizontal className="w-4 h-4" />
          Send Invoice
        </button>

        <button className="flex items-center justify-center gap-2 px-4 py-2 text-xs border border-gray-300 rounded-full">
          <OctagonAlert className="w-4 h-4" />
          Hold Invoice
        </button>
      </div>
    </div>
  );
};

export default InvoiceDetails;
