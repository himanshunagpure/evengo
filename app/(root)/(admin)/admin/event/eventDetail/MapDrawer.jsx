import { X } from "lucide-react";


export default function MapDrawer({ open, onClose }) {
  return (
    <>
      {/* SIDEBAR / BACKGROUND CONTENT */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300
        ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
    
      </div>

      {/* BLACK OVERLAY (SIDEBAR KE UPAR) */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* CENTER MAP MODAL (SABSE UPAR) */}
      <div
        className={`fixed inset-0 z-60 flex items-center justify-center transition-all duration-300
        ${open ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}`}
      >
        <div className="bg-white rounded-2xl w-[95%] sm:w-175 h-[70vh] shadow-xl overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between p-4">
            <h3 className="text-lg font-semibold">Location Details</h3>
            <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
              <X/>
            </button>
          </div>

          {/* Map */}
          <div className="h-[calc(100%-64px)]">
            <iframe
              src="https://www.google.com/maps?q=Sunset%20Park,%20Los%20Angeles&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
}

