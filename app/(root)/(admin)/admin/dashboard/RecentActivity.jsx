"use client";

import {
  RefreshCcw,
  RotateCcw,
  XSquare,
  Plus,
  MoreHorizontal,
} from "lucide-react";

const activities = [
  {
    icon: RefreshCcw,
    text: (
      <>
        <span className="font-semibold">Admin Stefanus Weber</span>{" "}
        reviewed a refund request for Invoice ID:{" "}
        <span className="font-semibold">"INV1004"</span>
      </>
    ),
    time: "05:30 PM",
  },
  {
    icon: RotateCcw,
    text: (
      <>
        <span className="font-semibold">Wella McGrath</span>{" "}
        updated ticket prices for the event:{" "}
        <span className="font-semibold">
          "Runway Revolution 2024"
        </span>{" "}
        under the category{" "}
        <span className="font-semibold">"Fashion"</span>
      </>
    ),
    time: "02:00 PM",
  },
  {
    icon: XSquare,
    text: (
      <>
        <span className="font-semibold">Patrick Cooper</span>{" "}
        canceled a booking with Invoice ID:{" "}
        <span className="font-semibold">"INV10014"</span>
      </>
    ),
    time: "11:15 AM",
  },
  {
    icon: Plus,
    text: (
      <>
        <span className="font-semibold">Andrew Shaw</span>{" "}
        created a new event:{" "}
        <span className="font-semibold">
          "Symphony Under the Stars"
        </span>{" "}
        under the category{" "}
        <span className="font-semibold">"Music"</span>
      </>
    ),
    time: "09:30 AM",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm w-full md:w-full xl:max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Activity
        </h2>
        <MoreHorizontal className="text-gray-400" />
      </div>

      {/* Activity List */}
      <div className="space-y-6">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex gap-4">
              {/* Icon */}
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                <Icon className="w-5 h-5 text-indigo-600" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {activity.text}
                </p>
                <span className="text-xs text-gray-400 mt-1 block">
                  {activity.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
