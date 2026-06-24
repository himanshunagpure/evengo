import { Ellipsis, CircleCheck } from "lucide-react";
import Image from "next/image";
import seat from "@/public/Images/seat.png"

const seatLegend = [
  { label: "Diamond", price: "$120", color: "bg-pink-300", position: "(Seating)" },
  { label: "Platinum", price: "$100", color: "bg-pink-200", position: "(Seating)" },
  { label: "Gold", price: "$85", color: "bg-indigo-500", position: "(Seating)" },
  { label: "Silver", price: "$70", color: "bg-indigo-300", position: "(Seating)" },
  { label: "Bronze", price: "$60", color: "bg-gray-400", position: "(Seating)" },
  { label: "General Admission", price: "$50", color: "bg-yellow-200", position: "(Standing)" },
  { label: "Backstage Access", price: "$200", color: "bg-yellow-500", position: "(Standing)" },
  { label: "VIP Lounge", price: "$150", color: "bg-pink-500", position: "(Seating)" },
];

const SeatPlan = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Seat Plan
        </h2>
        <Ellipsis className="text-gray-400" />
      </div>

        {/* Seats Image */}
        <div className="flex items-start gap-6">
            <div className="flex items-center">
                <Image
                    src={seat.src}
                    alt="Seat Plan"
                    width={300}
                    height={300}
                    className="object-cover"
                />
            </div>
            <div>
             <ul className="space-y-4">
              {seatLegend.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className={`w-3.5 h-4 rounded  ${item.color}`}></span>
                  <div className="flex  flex-col items-start gap-0.5">
                    <span className="text-sm">
                    {item.label}{" "}
                    <span className="text-[#C156C6] font-medium">
                      {item.price}
                    </span>
                  </span>
                  <span className="text-sm text-gray-500">{item.position}</span>
                  </div> 
                </li>
              ))}
             </ul>
            </div>
        </div>

        {/* Divider */}
        <div className="my-4  border-t border-gray-200"/>

        {/* Notes */}
        <div className="mt-6">
          <h4 className="font-semibold mb-2 text-sm text-[#37456C]">Notes</h4>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 pl-7">
            <li>
              Seating categories include reserved seating with an unobstructed
              stage view.
            </li>
            <li>
              Standing categories include access to open floor areas near the
              stage.
            </li>
          </ul>
        </div>

         {/* Benefits */}
         
        <h4 className="font-semibold mb-2 text-sm text-[#37456C] mt-6">Ticket Category Benifits</h4>
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-100 rounded-xl p-4">
            <h4 className="font-semibold mb-2 text-gray-600">VIP Lounge</h4>
            <ul className="text-sm text-gray-500 space-y-1 pl-4 ">
              <li><CircleCheck className="inline mr-1" size={14}/> Premium seating</li>
              <li><CircleCheck className="inline mr-1" size={14}/> Complimentary drinks</li>
              <li><CircleCheck className="inline mr-1" size={14}/> Fast-track entry</li>
            </ul>
            <p className="text-[#F06AF6] font-semibold mt-3">$150</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-4">
            <h4 className="font-semibold mb-2 text-gray-600">Backstage Access</h4>
            <ul className="text-sm text-gray-500 space-y-1 pl-4 ">
              <li><CircleCheck className="inline mr-1" size={14}/> Standing access to backstage area</li>
              <li><CircleCheck className="inline mr-1" size={14}/> Artist meet-and-greet</li>
              <li><CircleCheck className="inline mr-1" size={14}/> Exclusive merchandise</li>
            </ul>
            <p className="text-[#F06AF6] font-semibold mt-3">$200</p>
          </div>
        </div>
    </div>
  )
};

export default SeatPlan;
