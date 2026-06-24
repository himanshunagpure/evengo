"use client";

import {
  Mail,
  Star,
  Send,
  FileText,
  AlertCircle,
  Trash2,
} from "lucide-react";

const menuItems = [
  { name: "Inbox", icon: Mail, active: true },
  { name: "Starred", icon: Star },
  { name: "Sent", icon: Send },
  { name: "Drafts", icon: FileText },
  { name: "Spam", icon: AlertCircle },
  { name: "Trash", icon: Trash2 },
];

const MessageOptions = () => {
  return (
    <div className=" rounded-2xl p-3 bg-white shadow-sm ">
        <ul className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.name}
              className="flex items-center gap-3 rounded-2xl p-4 cursor-pointer transition hover:bg-[#F06AF6] hover:text-gray-100 text-gray-800">
              <Icon size={22}/>
              <span className=" font-medium">{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  )
};

export default MessageOptions;
