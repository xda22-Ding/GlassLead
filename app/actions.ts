"use server";

import { revalidatePath } from "next/cache";
import { LEAD_STAGES, type LeadStage } from "@/lib/constants";
import { updateLeadStage } from "@/lib/db";

export async function updateLeadStageAction(formData: FormData) {
  const leadId = Number(formData.get("leadId"));
  const stage = formData.get("stage");

  if (!Number.isInteger(leadId) || leadId <= 0) {
    return;
  }

  if (!LEAD_STAGES.some((item) => item.value === stage)) {
    return;
  }

  updateLeadStage(leadId, stage as LeadStage);
  revalidatePath("/admin");
  revalidatePath("/");
}
