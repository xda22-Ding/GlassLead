import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import {
  LEAD_STAGES,
  SERVICE_TYPES,
  type LeadStage,
  type ServiceType,
} from "@/lib/constants";

export type LeadRecord = {
  id: number;
  customer_name: string | null;
  service_type: ServiceType;
  measurements: string;
  address: string;
  phone: string;
  email: string;
  notes: string | null;
  photo_path: string | null;
  stage: LeadStage;
  created_at: string;
  updated_at: string;
};

type LeadInsertInput = {
  customerName?: string;
  serviceType: ServiceType;
  measurements: string;
  address: string;
  phone: string;
  email: string;
  notes?: string;
  photoPath?: string;
};

type StageCountRow = {
  stage: LeadStage;
  count: number;
};

type DatabaseInstance = InstanceType<typeof Database>;

const DATA_DIRECTORY = path.join(process.cwd(), "storage");
const DATABASE_PATH = path.join(DATA_DIRECTORY, "glasslead.db");
const UPLOADS_DIRECTORY = path.join(process.cwd(), "public", "uploads");

const STAGE_RANK: Record<LeadStage, number> = {
  New: 1,
  Contacted: 2,
  Quoted: 3,
  Won: 4,
  Lost: 5,
};

declare global {
  var glassLeadDb: DatabaseInstance | undefined;
}

function ensureDirectories() {
  fs.mkdirSync(DATA_DIRECTORY, { recursive: true });
  fs.mkdirSync(UPLOADS_DIRECTORY, { recursive: true });
}

function createSchema(db: DatabaseInstance) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT,
      service_type TEXT NOT NULL,
      measurements TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      notes TEXT,
      photo_path TEXT,
      stage TEXT NOT NULL DEFAULT 'New',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}

function seedLeadsIfNeeded(db: DatabaseInstance) {
  const total = db
    .prepare("SELECT COUNT(*) as count FROM leads")
    .get() as { count: number };

  if (total.count > 0) {
    return;
  }

  const seededLeads: Omit<LeadRecord, "id">[] = [
    {
      customer_name: "刘女士",
      service_type: "window-replacement",
      measurements: "客厅三扇窗，约 182 x 138 cm / 180 x 135 cm / 95 x 135 cm",
      address: "多伦多北约克 Finch Ave W 188 号",
      phone: "647-555-0188",
      email: "liu.family@example.com",
      notes: "希望提高保温效果，最好下周一下午可上门测量。",
      photo_path: null,
      stage: "New",
      created_at: "2026-03-28T09:20:00.000Z",
      updated_at: "2026-03-28T09:20:00.000Z",
    },
    {
      customer_name: "张先生",
      service_type: "shower-glass",
      measurements: "步入式淋浴间，开口约 140 x 200 cm",
      address: "万锦市 Bur Oak Ave 22 号",
      phone: "416-555-0143",
      email: "zhang.home@example.com",
      notes: "想做无框玻璃并了解防爆膜选项。",
      photo_path: null,
      stage: "Contacted",
      created_at: "2026-03-27T16:10:00.000Z",
      updated_at: "2026-03-28T12:05:00.000Z",
    },
    {
      customer_name: "陈太太",
      service_type: "railing",
      measurements: "室内楼梯扶手总长约 4.8 米，转角 1 个",
      address: "列治文山市 Bayview Ave 510 号",
      phone: "905-555-0177",
      email: "chen.reno@example.com",
      notes: "装修中，希望报价里包含安装和五金颜色选项。",
      photo_path: null,
      stage: "Quoted",
      created_at: "2026-03-25T14:45:00.000Z",
      updated_at: "2026-03-27T18:30:00.000Z",
    },
    {
      customer_name: "王先生",
      service_type: "repairs",
      measurements: "地下室小窗玻璃裂纹，约 60 x 45 cm",
      address: "士嘉堡 Midland Ave 301 号",
      phone: "437-555-0132",
      email: "wang.repairs@example.com",
      notes: "希望尽快处理，家里有小孩。",
      photo_path: null,
      stage: "Won",
      created_at: "2026-03-23T11:30:00.000Z",
      updated_at: "2026-03-26T15:10:00.000Z",
    },
    {
      customer_name: "赵女士",
      service_type: "window-replacement",
      measurements: "两层前窗共 6 扇，尺寸待复核",
      address: "怡陶碧谷 Kipling Ave 740 号",
      phone: "647-555-0191",
      email: "zhao.quote@example.com",
      notes: "预算有限，先比较几家。",
      photo_path: null,
      stage: "Lost",
      created_at: "2026-03-21T10:05:00.000Z",
      updated_at: "2026-03-24T17:20:00.000Z",
    },
  ];

  const insert = db.prepare(`
    INSERT INTO leads (
      customer_name,
      service_type,
      measurements,
      address,
      phone,
      email,
      notes,
      photo_path,
      stage,
      created_at,
      updated_at
    ) VALUES (
      @customer_name,
      @service_type,
      @measurements,
      @address,
      @phone,
      @email,
      @notes,
      @photo_path,
      @stage,
      @created_at,
      @updated_at
    )
  `);

  const transaction = db.transaction((records: Omit<LeadRecord, "id">[]) => {
    for (const record of records) {
      insert.run(record);
    }
  });

  transaction(seededLeads);
}

function createDatabase() {
  ensureDirectories();

  const db = new Database(DATABASE_PATH);
  db.pragma("journal_mode = WAL");

  createSchema(db);
  seedLeadsIfNeeded(db);

  return db;
}

export function getDb() {
  if (!globalThis.glassLeadDb) {
    globalThis.glassLeadDb = createDatabase();
  }

  return globalThis.glassLeadDb;
}

export function getUploadsDirectory() {
  ensureDirectories();
  return UPLOADS_DIRECTORY;
}

export function createLead(input: LeadInsertInput) {
  const db = getDb();
  const now = new Date().toISOString();

  const result = db
    .prepare(
      `
        INSERT INTO leads (
          customer_name,
          service_type,
          measurements,
          address,
          phone,
          email,
          notes,
          photo_path,
          stage,
          created_at,
          updated_at
        ) VALUES (
          @customer_name,
          @service_type,
          @measurements,
          @address,
          @phone,
          @email,
          @notes,
          @photo_path,
          'New',
          @created_at,
          @updated_at
        )
      `,
    )
    .run({
      customer_name: input.customerName?.trim() || null,
      service_type: input.serviceType,
      measurements: input.measurements.trim(),
      address: input.address.trim(),
      phone: input.phone.trim(),
      email: input.email.trim().toLowerCase(),
      notes: input.notes?.trim() || null,
      photo_path: input.photoPath || null,
      created_at: now,
      updated_at: now,
    });

  return Number(result.lastInsertRowid);
}

export function listLeads() {
  const rows = getDb()
    .prepare(
      `
        SELECT *
        FROM leads
        ORDER BY
          CASE stage
            WHEN 'New' THEN 1
            WHEN 'Contacted' THEN 2
            WHEN 'Quoted' THEN 3
            WHEN 'Won' THEN 4
            WHEN 'Lost' THEN 5
            ELSE 6
          END ASC,
          datetime(created_at) DESC
      `,
    )
    .all() as LeadRecord[];

  return rows;
}

export function updateLeadStage(leadId: number, stage: LeadStage) {
  getDb()
    .prepare(
      `
        UPDATE leads
        SET stage = ?,
            updated_at = ?
        WHERE id = ?
      `,
    )
    .run(stage, new Date().toISOString(), leadId);
}

export function getStageCounts() {
  const rows = getDb()
    .prepare(
      `
        SELECT stage, COUNT(*) as count
        FROM leads
        GROUP BY stage
      `,
    )
    .all() as StageCountRow[];

  const counts = LEAD_STAGES.reduce<Record<LeadStage, number>>((accumulator, stage) => {
    accumulator[stage.value] = 0;
    return accumulator;
  }, {} as Record<LeadStage, number>);

  for (const row of rows) {
    counts[row.stage] = Number(row.count);
  }

  return counts;
}

export function getDashboardMetrics() {
  const counts = getStageCounts();
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  const activePipeline = counts.New + counts.Contacted + counts.Quoted;
  const wonRate = total === 0 ? 0 : Math.round((counts.Won / total) * 100);

  return {
    counts,
    total,
    activePipeline,
    wonRate,
  };
}

export function getServiceMix() {
  const rows = getDb()
    .prepare(
      `
        SELECT service_type, COUNT(*) as count
        FROM leads
        GROUP BY service_type
      `,
    )
    .all() as Array<{ service_type: ServiceType; count: number }>;

  return SERVICE_TYPES.map((service) => {
    const match = rows.find((row) => row.service_type === service.value);

    return {
      ...service,
      count: match ? Number(match.count) : 0,
    };
  });
}

export function getLeadAgeLabel(createdAt: string) {
  const created = new Date(createdAt).getTime();
  const differenceInHours = Math.max(
    1,
    Math.round((Date.now() - created) / (1000 * 60 * 60)),
  );

  if (differenceInHours < 24) {
    return `${differenceInHours} 小时前`;
  }

  const differenceInDays = Math.round(differenceInHours / 24);
  return `${differenceInDays} 天前`;
}

export function getStageRank(stage: LeadStage) {
  return STAGE_RANK[stage];
}
