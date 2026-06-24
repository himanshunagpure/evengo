"use client";

import { AlertCircle } from "lucide-react";

export default function DetailCard() {
  return (
    <div className="bg-gray-100 min-h-screen rounded-2xl mt-5 p-5">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-6 border-t-6 border-[#F06AF6]">

        {/* Header */}
        <div className="flex justify-between flex-wrap gap-4 mb-8">
          <div>
            <p className="text-gray-400 text-lg font-medium">
              # <span className="text-[#37427C] font-semibold">INV10012</span>
            </p>

            <span className="inline-flex items-center gap-2 bg-indigo-100 text-[#37427C] px-3 py-1 rounded-full text-sm mt-3">
              <AlertCircle size={16} />
              Unpaid
            </span>
          </div>

          <div className="text-sm text-gray-500 space-y-1">
            <p>
              Issued Date{" "}
              <span className="text-gray-900 font-medium">
                2029/02/16, 03:45 PM
              </span>
            </p>
            <p>
              Due Date{" "}
              <span className="text-gray-900 font-medium">
                2029/02/20, 11:59 PM
              </span>
            </p>
          </div>
        </div>

        {/* Billing Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
        
          <div>
            <p className="text-gray-400 text-sm mb-2">Bill From</p>
            <h3 className="font-semibold text-lg text-gray-900">
              Event Management Co.
            </h3>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              123 Sunset Avenue,<br />
              Los Angeles, CA,<br />
              90001
            </p>
            <p className="text-gray-500 text-sm mt-3">
              billing@eventmgmt.com
            </p>
            <p className="text-gray-500 text-sm">
              +1-800-555-1234
            </p>
          </div>

          {/* Bill To */}
          <div className="md:text-right">
            <p className="text-gray-400 text-sm mb-2">Bill To</p>
            <h3 className="font-semibold text-lg text-gray-900">
              Alicia Smithson
            </h3>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">
              789 Main Street,<br />
              Beverly Hills, CA,<br />
              90210
            </p>
            <p className="text-gray-500 text-sm mt-3">
              alicia.smithson@email.com
            </p>
            <p className="text-gray-500 text-sm">
              +1-310-555-6789
            </p>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="outline outline-gray-300 rounded-2xl p-6 mt-8">
          <h3 className="font-semibold text-lg mb-5 text-gray-900">
            Ticket Details
          </h3>

         <div className="overflow-x-auto">
          <table className="w-full text-sm">
           {/* Table Head */}
            <thead>
           <tr className="bg-gray-100 text-gray-400">
          <th className="text-left px-4 py-3 font-medium rounded-l-lg">
            Ticket Category
          </th>
          <th className="text-center px-4 py-3 font-medium">
            Price
          </th>
          <th className="text-center px-4 py-3 font-medium">
            Qty
          </th>
          <th className="text-right px-4 py-3 font-medium rounded-r-lg">
            Amount
          </th>
        </tr>
      </thead>

      {/* Table Body */}
      <tbody className="divide-y">
        <tr>
          <td className="px-4 py-4 text-gray-700">
            Platinum
          </td>
          <td className="px-4 py-4 text-center text-gray-700">
            $120
          </td>
          <td className="px-4 py-4 text-center text-gray-700">
            1
          </td>
          <td className="px-4 py-4 text-right text-gray-700">
            $120
          </td>
        </tr>

        <tr>
          <td className="px-4 py-4 text-gray-700">
            Silver
          </td>
          <td className="px-4 py-4 text-center text-gray-700">
            $50
          </td>
          <td className="px-4 py-4 text-center text-gray-700">
            2
          </td>
          <td className="px-4 py-4 text-right text-gray-700">
            $100
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* Totals */}
  <div className="mt-6 space-y-3 text-sm">
    <div className="flex justify-between">
      <span className="text-gray-500">Sub Total</span>
      <span className="text-gray-900 font-medium">$220</span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-500">Tax (10%)</span>
      <span className="text-gray-900 font-medium">$22</span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-500">Fee</span>
      <span className="text-gray-900 font-medium">$5</span>
    </div>

    <div className="flex justify-between pt-4 border-t text-base font-semibold">
      <span>Total</span>
      <span>$247</span>
    </div>
  </div>
</div>

       <div className="mt-4">
        <span className="text-gray-400 text-sm">Note</span>
        <p className="text-gray-800  text-[13px] mt-1 ">Please make payment before the due date to avoid any penalties or cancellation of your ticket. For any questions or concerns, contact our support team at support@eventmgmt.com or call +1-800-555-1234.</p>
       </div>

      </div>
    </div>
  );
}
