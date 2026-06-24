import { Ellipsis, CircleCheck } from "lucide-react";

export const packagesData = [
  {
    id: 1,
    title: "General Admission Package",
    price: 50,
    type: "Standing",
    benefits: "Access to Festival Grounds",
  },
  {
    id: 2,
    title: "Silver Package",
    price: 70,
    type: "Seating",
    benefits: "Mid-tier View",
  },
  {
    id: 3,
    title: "Gold Package",
    price: 85,
    type: "Seating",
    benefits: "Prime View",
  },
  {
    id: 4,
    title: "Platinum Package",
    price: 100,
    type: "Seating",
    benefits: "Near Stage",
  },
  {
    id: 5,
    title: "Diamond Package",
    price: 120,
    type: "Seating",
    benefits: "Front-Row View",
  },
  {
    id: 6,
    title: "VIP Lounge Package",
    price: 150,
    type: "Seating",
    benefits: "Exclusive Lounge",
  },
  {
    id: 7,
    title: "Artist Meet-and-Greet Package",
    price: 180,
    type: "Standing",
    benefits: "Backstage Access",
  },
  {
    id: 8,
    title: "Ultimate Access Package",
    price: 200,
    type: "Standing",
    benefits: "All-Inclusive Benefits",
  },
];


const Pakages = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Pakages
        </h2>
        <Ellipsis className="text-gray-400" />
      </div>

        {/* Packages List */}
        <div className="space-y-6">
            {packagesData.map((pkg) => (
                <div key={pkg.id} className="bg-gray-100 rounded-2xl p-4 flex justify-between items-center">
                    <div className="flex flex-col justify-between gap-1">
                        <h3 className="font-semibold text-gray-800">{pkg.title}</h3>
                        <div className="flex items-center gap-4">
                          <p className="text-sm text-gray-500">
                           <CircleCheck size={14} className="inline mr-1 -mt-0.5"/>
                           {pkg.type}
                          </p>
                          <p className="text-sm text-gray-500">
                           <CircleCheck size={14} className="inline mr-1 -mt-0.5"/>
                           {pkg.benefits}
                          </p>
                        </div>  
                    </div>
                    <span className="font-semibold text-[#F06AF6]">${pkg.price}</span>  
                </div>
            ))}
        </div>
    </div>
  )
};

export default Pakages;
