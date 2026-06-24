import { Ellipsis } from "lucide-react";
import Image from "next/image";
import Sponsor1 from "@/public/Images/Sponsor1.png";
import Sponsor2 from "@/public/Images/Sponsor2.png";
import Sponsor3 from "@/public/Images/Sponsor3.png";
import Sponsor4 from "@/public/Images/Sponsor4.png";
import Sponsor5 from "@/public/Images/Sponsor5.png";
import Sponsor6 from "@/public/Images/Sponsor6.png";
import Sponsor7 from "@/public/Images/Sponsor7.png";
import Sponsor8 from "@/public/Images/Sponsor8.png";

const imageurl = [
  Sponsor1,
  Sponsor2,
  Sponsor3,
  Sponsor4,
  Sponsor5,
  Sponsor6,
  Sponsor7,
  Sponsor8,
];

const Patners = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Our Partners
        </h2>
        <Ellipsis className="text-gray-400" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {imageurl.map((img, index) => (
           <div
            key={index}
            className="relative  h-24 md:h-28  flex items-center justify-center"
          >
            <Image
              src={img}
              alt={`Partner ${index + 1}`}
              width={300}
              height={300}
              className="object-contain p-3"
            />
          </div>
        ))}
      </div>
    </div>
  )
};

export default Patners;
