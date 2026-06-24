import { Plus} from "lucide-react";
import { PiTagSimpleFill } from "react-icons/pi";


const labels = [
  { name: "Costumer", color: "text-[#EEF0FF]" },
  { name: "Sponsor", color: "text-[#F06AF6]" },
  { name: "Partner", color: "text-[#E4E4E4]" },
];

const Labels = () => {
  return (
    <div className=" rounded-2xl p-5 bg-white shadow-sm ">
        <div className="flex justify-between items-center mb-5">
            <span className="text-sm font-medium text-gray-600">Labels</span>
            <button className="border border-gray-300 p-1 rounded-full text-gray-600">
             <Plus size={15}/>
            </button>
        </div>
         {/* Labels */}
      <ul className="space-y-3">
        {labels.map((label) => (
          <li
            key={label.name}
            className="flex items-center gap-3 cursor-pointer"
          >
            <PiTagSimpleFill size={25} className={label.color} />
            <span className="text-sm font-medium text-gray-800">
              {label.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
};

export default Labels;
