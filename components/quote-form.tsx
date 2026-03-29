"use client";

import { useState } from "react";
import { SERVICE_TYPES } from "@/lib/constants";

type FormState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: FormState = {
  status: "idle",
  message: "",
};

export function QuoteForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setFormState(initialState);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        throw new Error(payload.error || "提交失败，请稍后再试。");
      }

      form.reset();
      setSelectedFileName("");
      setFormState({
        status: "success",
        message: payload.message || "询盘已提交，我们会尽快联系您。",
      });
    } catch (error) {
      setFormState({
        status: "error",
        message:
          error instanceof Error ? error.message : "提交失败，请稍后再试。",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">客户称呼</span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            name="customerName"
            placeholder="例如：李先生"
            type="text"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            服务类型 <span className="text-rose-500">*</span>
          </span>
          <select
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            defaultValue=""
            name="serviceType"
            required
          >
            <option disabled value="">
              请选择服务
            </option>
            {SERVICE_TYPES.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">
          尺寸/数量 <span className="text-rose-500">*</span>
        </span>
        <textarea
          className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
          name="measurements"
          placeholder="例如：主卧两扇窗，约 120 x 150 cm；浴室隔断 140 x 200 cm"
          required
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">
          安装地址 <span className="text-rose-500">*</span>
        </span>
        <input
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
          name="address"
          placeholder="请输入街道、城市或区域"
          required
          type="text"
        />
      </label>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            联系电话 <span className="text-rose-500">*</span>
          </span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            name="phone"
            placeholder="例如：647-555-0123"
            required
            type="tel"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            电子邮箱 <span className="text-rose-500">*</span>
          </span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
            name="email"
            placeholder="例如：home@example.com"
            required
            type="email"
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-slate-700">现场照片</span>
        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600 transition hover:border-teal-400 hover:bg-teal-50">
          <span>
            {selectedFileName || "上传现场照片，可帮助更快估价"}
          </span>
          <span className="rounded-full bg-white px-3 py-1 font-medium text-slate-900">
            选择文件
          </span>
          <input
            className="sr-only"
            name="photo"
            accept="image/*"
            onChange={(event) =>
              setSelectedFileName(event.target.files?.[0]?.name || "")
            }
            type="file"
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">补充说明</span>
        <textarea
          className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
          name="notes"
          placeholder="例如：希望预约时间、是否急修、玻璃风格偏好"
        />
      </label>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          提交后将自动进入后台线索列表，方便团队跟进。
        </p>
        <button
          className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "提交中..." : "提交报价请求"}
        </button>
      </div>

      {formState.message ? (
        <div
          className={`rounded-2xl px-4 py-3 text-sm ${
            formState.status === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          {formState.message}
        </div>
      ) : null}
    </form>
  );
}
