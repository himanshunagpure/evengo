import { CalendarPlus2 } from 'lucide-react';

const StatCard = ({ name, value }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-2xl">
        <div className="flex flex-col justify-between gap-2">
            <h2 className="text-sm font-medium text-gray-600">{name}</h2>
            <div className="flex justify-between items-center">
                <div className="flex items-end gap-1">
                    <span className="font-semibold text-3xl text-[#37456C]">{value}</span>
                    <span className="text-sm font-medium text-gray-600">Agenda</span>
                </div>
                <button className="bg-[#F06AF6] rounded-full p-2 text-white">
                    <CalendarPlus2 size={16}/>
                </button>
            </div>
        </div>
    </div>
  )
};

export default StatCard;
