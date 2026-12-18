"use client";

import React, { useContext, useState } from "react";
import FromSection from "./_components/FromSection";
import OutputSection from "./_components/OutputSection";
import { TEMPLATE } from "../../_components/TemplateListSection";
import Template from "@/app/(data)/Template";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { generateContent } from "@/app/actions/aiActions";
import type { OriginalityResult } from "@/utils/originality";
import { TotalUsageContext } from "@/app/(context)/TotalUsageContext";
import { useRouter, useParams } from "next/navigation";

const ERROR_MESSAGES: Record<string, string> = {
  unauthenticated: "Please sign in again to generate content.",
  unknown_template: "This template does not exist.",
  invalid_input: "Please fill in the required fields.",
  generation_failed: "The AI could not generate a response. Please try again.",
};

function CreateNewContent() {
  const params = useParams();
  const templateSlug = String(params["template-slug"] ?? "");

  const selectedTemplate: TEMPLATE | undefined = Template?.find(
    (items) => items.slug === templateSlug
  );

  const [loading, setLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<string>("");
  const [originalityResult, setOriginalityResult] =
    useState<OriginalityResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const { setTotalUsage } = useContext(TotalUsageContext);

  /**
   * Generates content on the server. The prompt, the credit limit check,
   * the Gemini call and the database write all happen in the server action.
   */
  const GenerateAIContent = async (formData: Record<string, string>) => {
    setLoading(true);
    setOriginalityResult(null);
    setErrorMessage(null);

    try {
      const result = await generateContent(templateSlug, formData);

      if (!result.ok) {
        if (typeof result.totalUsage === "number") setTotalUsage?.(result.totalUsage);
        if (result.error === "limit_reached") {
          router.push("/dashboard/billing");
          return;
        }
        setErrorMessage(ERROR_MESSAGES[result.error] ?? "Something went wrong.");
        return;
      }

      setAiOutput(result.output);
      setOriginalityResult(result.originality);
      setTotalUsage?.(result.totalUsage);
    } catch (error) {
      console.error("Error generating AI content:", error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10">
      {/* Link back to the dashboard */}
      <Link href="/dashboard">
        <Button className="flex items-center gap-2 py-5">
          <ArrowLeft /> Back
        </Button>
      </Link>

      {errorMessage && (
        <p role="alert" className="mt-5 rounded-md border border-red-300 bg-red-50 p-3 text-red-700">
          {errorMessage}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5">
        {/* Form Section */}
        <FromSection
          selectedTemplate={selectedTemplate}
          userFormInput={(v: any) => GenerateAIContent(v)}
          loading={loading}
        />

        {/* Output Section */}
        <div className="col-span-2">
          <OutputSection aiOutput={aiOutput} originalityResult={originalityResult} />
        </div>
      </div>
    </div>
  );
}

export default CreateNewContent;
