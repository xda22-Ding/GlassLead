import Image from "next/image";
import Link from "next/link";
import { updateLeadStageAction } from "@/app/actions";
import { StageBadge } from "@/components/stage-badge";
import {
  COMPANY_NAME,
  LEAD_STAGES,
  leadStageLabelMap,
  serviceTypeLabelMap,
} from "@/lib/constants";
import { getDashboardMetrics, getLeadAgeLabel, listLeads } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export default function AdminPage() {
  const leads = listLeads();
  const metrics = getDashboardMetrics();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
      <section className="glass-panel rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-teal-700">
              {COMPANY_NAME}
            </p>
            <h1 className="mt-2 font-serif text-4xl text-slate-950">
              线索管理后台
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              查看新询盘、更新跟进阶段，并快速判断哪些客户已经联系、已报价或已成交。这个页面使用本地 SQLite 数据库，适合小团队先验证流程。
            </p>
          </div>

          <Link
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-950"
            href="/"
          >
            返回官网首页
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {LEAD_STAGES.map((stage) => (
            <div
              key={stage.value}
              className="rounded-3xl border border-slate-200 bg-white/85 p-5"
            >
              <p className="text-sm text-slate-500">{stage.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">
                {metrics.counts[stage.value]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-teal-700">
              全部线索
            </p>
            <h2 className="mt-2 font-serif text-3xl text-slate-950">
              询盘列表
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            当前共 {leads.length} 条，优先显示新线索与处理中线索
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {leads.map((lead) => (
            <article
              key={lead.id}
              className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-5 sm:p-6"
            >
              <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <StageBadge stage={lead.stage} />
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                      {serviceTypeLabelMap[lead.service_type]}
                    </span>
                    <span className="text-sm text-slate-500">
                      录入于 {formatDate(lead.created_at)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-slate-950">
                      {lead.customer_name || "未填写称呼"}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      最近更新时间：{formatDate(lead.updated_at)} ·{" "}
                      {getLeadAgeLabel(lead.created_at)}
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        尺寸 / 数量
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {lead.measurements}
                      </p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        地址
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {lead.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                    <a className="hover:text-teal-700" href={`tel:${lead.phone}`}>
                      电话：{lead.phone}
                    </a>
                    <a className="hover:text-teal-700" href={`mailto:${lead.email}`}>
                      邮箱：{lead.email}
                    </a>
                  </div>

                  {lead.notes ? (
                    <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-teal-700">
                        补充说明
                      </p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {lead.notes}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="flex w-full max-w-sm flex-col gap-4 xl:items-end">
                  <form
                    action={updateLeadStageAction}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <input name="leadId" type="hidden" value={lead.id} />
                    <label className="block text-sm font-medium text-slate-700">
                      更新阶段
                    </label>
                    <select
                      className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
                      defaultValue={lead.stage}
                      name="stage"
                    >
                      {LEAD_STAGES.map((stage) => (
                        <option key={stage.value} value={stage.value}>
                          {leadStageLabelMap[stage.value]}
                        </option>
                      ))}
                    </select>
                    <button
                      className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                      type="submit"
                    >
                      保存阶段
                    </button>
                  </form>

                  {lead.photo_path ? (
                    <div className="w-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                      <Image
                        alt={`${lead.customer_name || "客户"}上传的现场照片`}
                        className="h-56 w-full object-cover"
                        height={448}
                        src={lead.photo_path}
                        width={640}
                      />
                    </div>
                  ) : (
                    <div className="flex h-56 w-full items-center justify-center rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-400">
                      暂无上传照片
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
