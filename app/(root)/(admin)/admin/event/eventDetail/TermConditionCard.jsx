import { Maximize2 } from "lucide-react";

export default function TermsConditionsCard() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between py-2">
        <h2 className="text-xl font-semibold text-gray-800">
          Terms & Conditions
        </h2>
        <button className="text-gray-700 hover:text-gray-600">
          <Maximize2 size={20} />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="max-h-[300px] overflow-y-auto px-3 py-6 text-sm text-gray-600 space-y-5 custom-scrollbar">
        {/* Item 1 */}
        <div>
          <h3 className="font-medium text-gray-900 mb-2">
            1. Ticket Purchase and Entry
          </h3>
          <ul className="list-disc pl-7 space-y-1">
            <li>All attendees must possess a valid ticket for entry.</li>
            <li>
              Tickets are non-refundable and non-transferable unless specified
              by the event organizer.
            </li>
            <li>
              Attendees must present a valid government-issued ID along with
              their ticket at the gate.
            </li>
          </ul>
        </div>

        {/* Item 2 */}
        <div>
          <h3 className="font-medium text-gray-900 mb-2">
            2. Security and Safety
          </h3>
          <ul className="list-disc pl-7 space-y-1">
            <li>
              Attendees are subject to security checks, including bag
              inspections, upon entry.
            </li>
            <li>
              Prohibited items include weapons, drugs, alcohol, fireworks, and
              other hazardous materials.
            </li>
            <li>
              The event organizer reserves the right to deny entry to individuals
              deemed a security risk.
            </li>
          </ul>
        </div>

        {/* Item 3 */}
        <div>
          <h3 className="font-medium text-gray-900 mb-2">
            3. Code of Conduct
          </h3>
          <ul className="list-disc pl-7 space-y-1">
            <li>
              Attendees are expected to behave responsibly and respectfully
              toward others.
            </li>
            <li>
              Any disruptive behavior, harassment, or illegal activity will
              result in immediate removal from the event without refund.
            </li>
          </ul>
        </div>

        {/* Item 4 */}
        <div>
          <h3 className="font-medium text-gray-900 mb-2">
            4. Event Schedule and Changes
          </h3>
          <ul className="list-disc pl-7 space-y-1">
            <li>
              The event schedule is subject to change without prior notice.
            </li>
            <li>
              The event organizer is not responsible for delays or cancellations
              caused by weather or technical issues.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
