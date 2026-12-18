import Template from "@/app/(data)/Template";
import { db } from "@/utils/db";
import { AIOutput } from "@/utils/schema";
import { getCurrentUserEmail } from "@/lib/usage";
import { desc, eq } from "drizzle-orm";
import Image from "next/image";
import React from "react";
import CopyButton from "./_components/CopyButton";

export interface HISTORY {
  id: number;
  formData: string;
  aiResponse: string;
  templateSlug: string;
  createdBy: string;
  createdAt: string;
}

// Look up the template's name and icon by its slug
function getTemplateData(slug: string) {
  const template = Template.find((item) => item.slug === slug);
  return {
    name: template?.name || "Unknown Template",
    icon: template?.icon || "/logo.svg",
  };
}

async function History() {
  const email = await getCurrentUserEmail();

  // Only the signed-in user's history, newest first
  const HistoryList: HISTORY[] = email
    ? (
        await db
          .select({
            id: AIOutput.id,
            formData: AIOutput.formData,
            aiResponse: AIOutput.aiResponse,
            createdAt: AIOutput.createdAt,
            templateSlug: AIOutput.templateSlug,
            createdBy: AIOutput.createdBy,
          })
          .from(AIOutput)
          .where(eq(AIOutput.createdBy, email))
          .orderBy(desc(AIOutput.id))
      ).map((item) => ({
        ...item,
        aiResponse: item.aiResponse ?? "",
        createdAt: item.createdAt ?? "",
      }))
    : [];

  return (
    <div className="m-5 p-5 border rounded-lg bg-white">
      <h2 className="font-bold text-3xl">History</h2>
      <p className="text-gray-500">Search your previously generated AI content history</p>
      <div className="grid grid-cols-7 font-bold bg-secondary mt-5 py-3">
        <h2 className="col-span-2">TEMPLATE</h2>
        <h2 className="col-span-2">AI RESPONSE</h2>
        <h2>DATE</h2>
        <h2>WORDS</h2>
        <h2>COPY</h2>
      </div>

      {HistoryList.length > 0 ? (
        HistoryList.map((item) => {
          const { name, icon } = getTemplateData(item.templateSlug);
          return (
            <div key={item.id} className="grid grid-cols-7 my-5 py-3 px-3 border-b">
              <h2 className="col-span-2 flex gap-2 items-center">
                <Image src={icon} width={25} height={25} alt={name} />
                {name}
              </h2>
              <h2 className="col-span-2 line-clamp-3">{item.aiResponse}</h2>
              {/* createdAt is stored as DD/MM/YYYY text */}
              <h2>{item.createdAt}</h2>
              <h2>{item.aiResponse.split(/\s+/).filter(Boolean).length}</h2>
              <h2>
                <CopyButton text={item.aiResponse} />
              </h2>
            </div>
          );
        })
      ) : (
        <p className="text-center mt-5">No history found for your account.</p>
      )}
    </div>
  );
}

export default History;
