export const COMPANY_NAME = "家和玻璃";

export const SERVICE_TYPES = [
  { value: "window-replacement", label: "窗户更换" },
  { value: "shower-glass", label: "淋浴房玻璃" },
  { value: "railing", label: "玻璃栏杆" },
  { value: "repairs", label: "玻璃维修" },
] as const;

export const LEAD_STAGES = [
  { value: "New", label: "新线索" },
  { value: "Contacted", label: "已联系" },
  { value: "Quoted", label: "已报价" },
  { value: "Won", label: "已成交" },
  { value: "Lost", label: "未成交" },
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number]["value"];
export type LeadStage = (typeof LEAD_STAGES)[number]["value"];

export const serviceTypeLabelMap = Object.fromEntries(
  SERVICE_TYPES.map((service) => [service.value, service.label]),
) as Record<ServiceType, string>;

export const leadStageLabelMap = Object.fromEntries(
  LEAD_STAGES.map((stage) => [stage.value, stage.label]),
) as Record<LeadStage, string>;
