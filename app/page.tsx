import Link from "next/link";
import { QuoteForm } from "@/components/quote-form";
import { COMPANY_NAME } from "@/lib/constants";
import { getDashboardMetrics, getServiceMix } from "@/lib/db";

export const dynamic = "force-dynamic";

const serviceHighlights = [
  {
    title: "窗户更换",
    description: "更适合家庭保温、隔音和旧窗升级，支持上门测量与安装。",
  },
  {
    title: "淋浴房玻璃",
    description: "无框或半框方案，适合翻新项目和新浴室定制。",
  },
  {
    title: "玻璃栏杆",
    description: "楼梯、阳台和室内隔断，兼顾安全、通透和现代感。",
  },
  {
    title: "玻璃维修",
    description: "适合玻璃裂纹、破损、更换单片玻璃等紧急需求。",
  },
];

const workflowSteps = [
  "客户在线提交尺寸、地址和照片",
  "团队按优先级联系并安排上门测量",
  "后台记录已联系、已报价、已成交状态",
];

export default function Home() {
  const metrics = getDashboardMetrics();
  const serviceMix = getServiceMix();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-14 pt-5 sm:px-8 lg:px-10">
      <section className="glass-panel overflow-hidden rounded-[2rem]">
        <div className="grid gap-10 px-6 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-12">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="rounded-full border border-white/70 bg-white/70 px-3 py-1">
                家庭住宅玻璃生意演示
              </span>
              <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-teal-900">
                本地询盘收集 + 跟进后台
              </span>
            </div>

            <div className="space-y-5">
              <p className="font-serif text-sm uppercase tracking-[0.35em] text-teal-800">
                {COMPANY_NAME}
              </p>
              <h1 className="max-w-3xl font-serif text-4xl leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                帮住宅玻璃公司更快拿到询盘，
                <br />
                也更容易把报价跟进到成交。
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                这个 MVP 聚焦最直接的业务价值：客户能在线提交需求与照片，团队能在后台看到新线索、推进阶段，并快速判断哪些询盘最值得优先跟进。
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                href="#quote-form"
              >
                立即获取报价
              </a>
              <Link
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-950"
                href="/admin"
              >
                打开管理后台
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/75 p-5">
                <p className="text-sm text-slate-500">总线索数</p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">
                  {metrics.total}
                </p>
              </div>
              <div className="rounded-3xl bg-white/75 p-5">
                <p className="text-sm text-slate-500">待跟进管道</p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">
                  {metrics.activePipeline}
                </p>
              </div>
              <div className="rounded-3xl bg-white/75 p-5">
                <p className="text-sm text-slate-500">当前成交率</p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">
                  {metrics.wonRate}%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.3em] text-teal-300">
                为什么适合家庭玻璃生意
              </p>
              <div className="space-y-4">
                {workflowSteps.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-xs tracking-[0.25em] text-teal-300">
                      0{index + 1}
                    </p>
                    <p className="mt-2 text-base leading-7 text-slate-100">{step}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-amber-400/25 bg-amber-300/10 p-5">
                <p className="text-sm text-amber-100">
                  适合拿来测试一个问题：如果客户提交信息更完整、团队跟进更及时，是否能提升报价转化率。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 py-10 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-teal-700">
                  服务项目
                </p>
                <h2 className="mt-2 font-serif text-3xl text-slate-950">
                  为家庭客户准备的常见玻璃服务
                </h2>
              </div>
              <p className="hidden text-sm text-slate-500 sm:block">
                页面语言、表单和后台均为中文
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {serviceHighlights.map((service) => (
                <article
                  key={service.title}
                  className="rounded-3xl border border-slate-200 bg-white/85 p-5"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-teal-700">
              样例数据概览
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {serviceMix.map((service) => (
                <div
                  key={service.value}
                  className="rounded-3xl border border-slate-200 bg-white/85 p-5"
                >
                  <p className="text-sm text-slate-500">{service.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">
                    {service.count} 条
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section
          id="quote-form"
          className="glass-panel rounded-[2rem] p-6 sm:p-8"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-teal-700">
            在线报价表单
          </p>
          <h2 className="mt-2 font-serif text-3xl text-slate-950">
            客户可直接提交尺寸、地址与照片
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            这个表单偏向业务实用性。它收集销售最需要的基本信息，并把新线索写入本地数据库，方便你立刻在后台查看。
          </p>

          <div className="mt-8">
            <QuoteForm />
          </div>
        </section>
      </section>
    </main>
  );
}
