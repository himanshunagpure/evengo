"use client";

import { useState } from "react";
import {
  CheckCircle,
  User,
  Building2,
  FileText,
  Eye,
  Upload,
  Camera,
  SquarePen,
} from "lucide-react";

export default function OrganizerKYCSection() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("pending");

  const [basicData, setBasicData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    businessName: "",
    businessType: "",
    gst: "",
    businessEmail: "",
    businessAddress: "",
    businessCity: "",
    businessState: "",
    businessCountry: "",
    businessPincode: "",
  });

  const [docData, setDocData] = useState({
    panNumber: "",
    aadhaarNumber: "",
  });


  const statusStyle =
    status === "verified"
      ? "bg-green-100 text-green-700"
      : status === "rejected"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Organizer KYC Verification
        </h1>

        {/* STATUS */}
        <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-[#F06AF6]" />
            <div>
              <p className="font-semibold">KYC Status</p>
              <p className="text-sm text-gray-500">
                Required for paid events
              </p>
            </div>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm ${statusStyle}`}>
            {status.toUpperCase()}
          </span>
        </div>

        {/* STEPPER */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {["Info", "Business", "Documents", "Preview"].map((s, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl text-center font-medium border ${
                step === i + 1
                  ? "border-[#F06AF6] bg-pink-50 text-[#F06AF6]"
                  : "border-gray-200 bg-white text-gray-500"
              }`}
            >
              STEP {i + 1}
              <div className="text-xs mt-1">{s}</div>
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="bg-white rounded-2xl shadow p-8">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <Section icon={<User />} title="Organizer Information" />
              <Grid>
                <Input label="First Name" name="firstName" />
                <Input label="Last Name" name="lastName" />
                <Select label="Gender" name="gender" />
                <Input type="date" label="DOB" name="dob"  />
                <Input label="City" name="city" />
                <Input label="State" name="state" />
                <Input label="Country" name="country" />
                <Input label="Pincode" name="pincode" />
              </Grid>
              <Primary onClick={() => setStep(2)}>Continue</Primary>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <Section icon={<Building2 />} title="Business Details" />
              <Grid>
                <Input label="Business Name" name="businessName" />
                <Input label="Business Type" name="businessType" />
                <Input label="GST Number" name="gst" />
                <Input label="Business Email" name="businessEmail" />
                <Input label="Address" name="businessAddress" />
                <Input label="City" name="businessCity" />
                <Input label="State" name="businessState" />
                <Input label="Country" name="businessCountry" />
                <Input label="Pincode" name="businessPincode" />
              </Grid>
              <Nav back={() => setStep(1)} next={() => setStep(3)} step={step} />
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <Section icon={<FileText />} title="Documents" />
              <Grid cols="md:grid-cols-2">
                <Input label="PAN Number" name="panNumber"  />
                <Input label="Aadhaar Number" name="aadhaarNumber"  />
              </Grid>

              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <UploadBox label="Upload PAN" />
                <UploadBox label="Upload Aadhaar" />
                <label className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer bg-blue-50 hover:bg-blue-100">
                  <Camera className="mx-auto text-blue-600 mb-2" />
                  <p className="font-medium">Photo Selfie</p>
                  <input type="file" accept="image/*" capture="user" hidden />
                </label>
              </div>

              <Nav back={() => setStep(2)} next={() => setStep(4)} />
            </>
          )}

          {/* STEP 4 */}
          {step === 4 && (
          <>
            <Section icon={<Eye />} title="Review Your Details" />

            {/* Organizer Info */}
            <div className="border border-gray-300 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-lg mb-4 text-[#37456C]">
                 Organizer Information
                </h4>
                <button className="py-1 px-5 bg-[#EEF0FF] text-[#37456C] mb-4 rounded-full text-sm font-medium">
                 <SquarePen size={15} className="inline-block mr-2" />
                 Edit
                </button>
              </div>

              <PreviewGrid>
                <Preview label="First Name" value={basicData.firstName} />
                <Preview label="Last Name" value={basicData.lastName} />
                <Preview label="Gender" value={basicData.gender} />
                <Preview label="DOB" value={basicData.dob} />
                <Preview label="City" value={basicData.city} />
                <Preview label="State" value={basicData.state} />
                <Preview label="Country" value={basicData.country} />
                <Preview label="Pincode" value={basicData.pincode} />
              </PreviewGrid>
            </div>

            {/* Business Info */}
            <div className="border border-gray-300 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-lg mb-4 text-[#37456C]">
                 Business Details
                </h4>
                <button className="py-1 px-5 bg-[#EEF0FF] text-[#37456C] mb-4 rounded-full text-sm font-medium">
                 <SquarePen size={15} className="inline-block mr-2" />
                 Edit
                </button>
              </div>

              <PreviewGrid>
                <Preview label="Business Name" value={basicData.businessName} />
                <Preview label="Business Type" value={basicData.businessType} />
                <Preview label="GST Number" value={basicData.gst} />
                <Preview label="Business Email" value={basicData.businessEmail} />
                <Preview label="Address" value={basicData.businessAddress} />
                <Preview label="City" value={basicData.businessCity} />
                <Preview label="State" value={basicData.businessState} />
                <Preview label="Country" value={basicData.businessCountry} />
                <Preview label="Pincode" value={basicData.businessPincode} />
              </PreviewGrid>
            </div>

            {/* Documents */}
            <div className="border border-gray-300 rounded-xl p-7 mb-6">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-lg mb-4 text-[#37456C]">
                 Document Details
                </h4>
                <button className="py-1 px-5 bg-[#EEF0FF] text-[#37456C] mb-4 rounded-full text-sm font-medium">
                 <SquarePen size={15} className="inline-block mr-2" />
                 Edit
                </button>
              </div>
              
              <PreviewGrid cols="md:grid-cols-2">
                <Preview label="PAN Number" value={docData.panNumber} />
                <Preview label="Aadhaar Number" value={docData.aadhaarNumber} />
                <Preview label="PAN Document" value="Uploaded" />
                <Preview label="Aadhaar Document" value="Uploaded" />
                <Preview label="Selfie" value="Captured" />
              </PreviewGrid>
            </div>

            {/* Confirm */}
            <div className="flex items-center gap-2 mb-6">
              <input type="checkbox" className="accent-blue-600" />
              <p className="text-sm text-gray-600">
                I confirm that the above details are correct and belong to me
              </p>
            </div>

            <button
             onClick={() => setStatus("under_review")}
             className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
             >
             Submit KYC for Verification
            </button>
          </>
          )}

        </div>
      </div>
    </div>
  );
}

/* -- SMALL JSX HELPERS -- */

function Section({ icon, title }) {
  return (
    <h3 className="flex items-center gap-2 text-lg font-semibold mb-6">
      <span className="text-[#F06AF6]">{icon}</span> {title}
    </h3>
  );
}

function Grid({ children, cols = "md:grid-cols-2" }) {
  return <div className={`grid ${cols} gap-5 mb-6`}>{children}</div>;
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-500 mb-1 block">{label}</label>
      <input
        {...props}
        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-[#FBDDFD] outline-none focus:border-none"
      />
    </div>
  );
}

function Select({ label, ...props }) {
  return (
    <div>
      <label className="text-sm font-medium mb-1 block">{label}</label>
      <select
        {...props}
        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option value="">Select</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
    </div>
  );
}

function UploadBox({ label }) {
  return (
    <label className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50">
      <Upload className="mx-auto mb-2 text-gray-600" />
      <p className="font-medium">{label}</p>
      <input type="file" accept="image/*,application/pdf" hidden />
    </label>
  );
}

function Primary({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#F06AF6] hover:bg-[#E05AE5] text-white px-6 py-3 rounded-xl font-semibold"
    >
      {children}
    </button>
  );
}

function Nav({ back, next, step }) {
  return (
    <div className="flex justify-between mt-6">
      <button onClick={back} className="border border-[#F06AF6] px-6 py-3 rounded-xl font-medium">
        Back
      </button>
      <button
        onClick={next}
        className="bg-[#F06AF6] hover:bg-[#E05AE5] text-white px-6 py-3 rounded-xl font-semibold"
      >
        {step === 2 ? "Save & Continue" : "Continue"}
      </button>
    </div>
  );
}

function PreviewGrid({ children, cols = "md:grid-cols-3" }) {
  return <div className={`grid ${cols} gap-5`}>{children}</div>;
}

function Preview({ label, value }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="font-medium text-gray-800">
        {value || "-"}
      </p>
    </div>
  );
}

