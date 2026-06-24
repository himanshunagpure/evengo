import { Ellipsis } from "lucide-react";
import Image from "next/image";
import cap from "@/public/Images/cap.png";
import tshirt from "@/public/Images/tshirt.png";
import ring from "@/public/Images/ring.png";

const data = [
  {
    id: 1,
    img: cap,
    name: "Echo Beats Cap",
    price: "USD $20",
  },
  {
    id: 2,
    img: tshirt,
    name: "Festival T-Shirt",
    price: "USD $25",
  },
  {
    id: 3,
    img: ring,
    name: "Light-Up Wristband",
    price: "USD $15",
  },
];

const Merchandise = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-gray-800">
          Official Merchandise
        </h2>
        <Ellipsis className="text-gray-400" />
      </div>

      {/* Cards */}
      <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
        {data.map((item) => (
          <div
            key={item.id}
            className="min-w-[160px] h-[210px] bg-[#EEF0FF] rounded-2xl p-4 flex flex-col items-center">
            {/* Image */}
            <div className="flex-1 flex items-center justify-center">
              <Image
                src={item.img}
                alt={item.name}
                width={110}
                height={110}
                className="object-contain"
              />
            </div>

            {/* Text */}
            <div className="text-center mt-2">
              <p className="text-sm font-medium text-gray-800">
                {item.name}
              </p>
              <p className="text-sm font-semibold text-[#F06AF6]">
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Merchandise;
