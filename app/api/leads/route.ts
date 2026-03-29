import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { SERVICE_TYPES, type ServiceType } from "@/lib/constants";
import { createLead, getUploadsDirectory } from "@/lib/db";

export const runtime = "nodejs";

function getStringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const customerName = getStringValue(formData, "customerName");
  const serviceType = getStringValue(formData, "serviceType");
  const measurements = getStringValue(formData, "measurements");
  const address = getStringValue(formData, "address");
  const phone = getStringValue(formData, "phone");
  const email = getStringValue(formData, "email");
  const notes = getStringValue(formData, "notes");
  const photo = formData.get("photo");

  if (!SERVICE_TYPES.some((service) => service.value === serviceType)) {
    return NextResponse.json({ error: "请选择有效的服务类型。" }, { status: 400 });
  }

  if (!measurements || !address || !phone || !email) {
    return NextResponse.json(
      { error: "请完整填写尺寸、地址、电话和邮箱。" },
      { status: 400 },
    );
  }

  let photoPath: string | undefined;

  if (photo instanceof File && photo.size > 0) {
    if (!photo.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "上传文件必须是图片格式。" },
        { status: 400 },
      );
    }

    const uploadsDirectory = getUploadsDirectory();
    const safeExtension = path.extname(photo.name).slice(0, 10) || ".jpg";
    const fileName = `${Date.now()}-${crypto.randomUUID()}${safeExtension}`;
    const filePath = path.join(uploadsDirectory, fileName);
    const buffer = Buffer.from(await photo.arrayBuffer());

    await fs.writeFile(filePath, buffer);
    photoPath = `/uploads/${fileName}`;
  }

  const leadId = createLead({
    customerName,
    serviceType: serviceType as ServiceType,
    measurements,
    address,
    phone,
    email,
    notes,
    photoPath,
  });

  return NextResponse.json({
    leadId,
    message: "询盘已提交，我们会尽快联系您。",
  });
}
