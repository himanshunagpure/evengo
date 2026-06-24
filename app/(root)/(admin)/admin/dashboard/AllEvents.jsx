import Image from "next/image";
import img1 from "@/public/Images/01.png"
import img2 from "@/public/Images/02.png"
import img3 from "@/public/Images/03.png"

const events = [
  {
    category: "Sport",
    title: "Champions League Screening Night",
    location: "SkyDome Stadium, Toronto, ON",
    date: "Apr 20, 2029",
    price: "$30",
    image: img1,
  },
  {
    category: "Food & Culinary",
    title: "Culinary Delights Festival",
    location: "Gourmet Plaza, San Francisco, CA",
    date: "Mar 3, 2029",
    price: "$40",
    image: img2,
  },
  {
    category: "Fashion",
    title: "Artistry Unveiled: Modern Art Expo",
    location: "Vogue Hall, Los Angeles, CA",
    date: "Mar 10, 2029",
    price: "$110",
    image: img3,
  },
];

export default function AllEvents() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          All Events
        </h2>

        <button className="px-4 py-2 text-xs font-semibold rounded-full bg-indigo-50 text-[#37427C] font-medium">
          View All Event
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3  gap-6">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-[190px]">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
              />

              {/* Category Badge */}
              <span className="absolute top-4 left-4 bg-white px-3 py-1 text-sm rounded-full font-medium text-gray-800 shadow">
                {event.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-semibold text-gray-900 text-lg leading-snug">
                {event.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {event.location}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>📅</span>
                  {event.date}
                </div>

                <span className="text-lg font-semibold text-[#F06AF6]">
                  {event.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
