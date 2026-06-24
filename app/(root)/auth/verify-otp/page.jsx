import { Suspense } from "react";
import OtpVerificationClient from "./OtpVerificationClient";

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
      <OtpVerificationClient />
    </Suspense>
  );
}
