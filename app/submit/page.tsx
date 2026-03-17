import type { Metadata } from "next";
import SubmitForm from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit a Tool",
  description:
    "Submit your prediction market tool, app, or resource for listing in the Prediction Market Ecosystem directory.",
};

/**
 * Submit page — renders the client-side validated tool submission form.
 */
export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
          Free listing
        </div>
        <h1 className="text-3xl font-bold text-white">Submit a Tool</h1>
        <p className="mt-3 text-gray-400">
          Built something for the prediction market community? Get it listed in our directory for free.
        </p>
      </div>

      {/* Form card */}
      <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-6 sm:p-8">
        <SubmitForm />
      </div>
    </div>
  );
}
