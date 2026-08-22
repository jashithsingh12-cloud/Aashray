import {
  Beneficiary,
  Zone,
  Contribution,
  DisasterEvent,
  Transaction,
} from "../models/types";

const FIRST_NAMES = [
  "Aisha", "Ravi", "Meera", "Karim", "Fatima", "Sanjay", "Nadia", "Imran",
  "Priya", "Omar", "Lakshmi", "Tariq", "Anjali", "Bilal", "Sunita", "Yusuf",
  "Divya", "Hassan", "Kavya", "Zainab",
];
const LAST_NAMES = [
  "Khan", "Sharma", "Ali", "Patel", "Ahmed", "Reddy", "Sheikh", "Verma",
  "Hussain", "Nair",
];

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pad(n: number, width = 4) {
  return n.toString().padStart(width, "0");
}

export function generateZones(): Zone[] {
  return [
    {
      id: "ZONE-A",
      name: "Zone A - Riverside Settlement",
      beneficiaryCount: 0,
      poolContribution: 0,
      riskTypes: ["flood", "cyclone"],
      triggerStatus: "safe",
      district: "North District",
      isActive: true,
      poolBalanceINR: 0,
      riskLevel: "High",
      triggerThresholdMm: 250,
    },
    {
      id: "ZONE-B",
      name: "Zone B - Hillside Camp",
      beneficiaryCount: 0,
      poolContribution: 0,
      riskTypes: ["landslide", "flood"],
      triggerStatus: "safe",
      district: "East District",
      isActive: true,
      poolBalanceINR: 0,
      riskLevel: "Medium",
      triggerThresholdMm: 300,
    },
    {
      id: "ZONE-C",
      name: "Zone C - Coastal Transit Site",
      beneficiaryCount: 0,
      poolContribution: 0,
      riskTypes: ["cyclone", "flood"],
      triggerStatus: "safe",
      district: "South District",
      isActive: true,
      poolBalanceINR: 0,
      riskLevel: "Low",
      triggerThresholdMm: 400,
    },
  ];
}

export function generateBeneficiaries(
  zones: Zone[],
  count = 35
): Beneficiary[] {
  const list: Beneficiary[] = [];
  for (let i = 1; i <= count; i++) {
    const zone = zones[randInt(0, zones.length - 1)];
    const first = FIRST_NAMES[randInt(0, FIRST_NAMES.length - 1)];
    const last = LAST_NAMES[randInt(0, LAST_NAMES.length - 1)];
    const id = `BEN-${pad(i)}`;
    list.push({
      id,
      name: `${first} ${last}`,
      age: randInt(4, 78),
      phone: Math.random() > 0.4 ? `+91 9${randInt(100000000, 999999999)}` : undefined,
      nationalId: Math.random() > 0.6 ? `NID-${randInt(100000, 999999)}` : undefined,
      zoneId: zone.id,
      fingerprintHash: `FP-SEED${pad(i, 12)}`,
      qrCode: id,
      enrolled: true,
      createdAt: Date.now() - randInt(1, 60) * 86400000,
      syncStatus: "synced",
    });
  }
  return list;
}

export function generateContributions(
  beneficiaries: Beneficiary[]
): Contribution[] {
  return beneficiaries.map((b, idx) => ({
    id: `CONTRIB-${pad(idx + 1)}`,
    beneficiaryId: b.id,
    amount: [50, 100, 150, 200][randInt(0, 3)],
    date: b.createdAt + 3600000,
    zoneId: b.zoneId,
    syncStatus: "synced" as const,
  }));
}

export function applyZoneTotals(
  zones: Zone[],
  beneficiaries: Beneficiary[],
  contributions: Contribution[]
): Zone[] {
  return zones.map((z) => {
    const zoneBeneficiaries = beneficiaries.filter((b) => b.zoneId === z.id);
    const zoneContribAmount = contributions
      .filter((c) => c.zoneId === z.id)
      .reduce((sum, c) => sum + c.amount, 0);
    return {
      ...z,
      beneficiaryCount: zoneBeneficiaries.length,
      poolContribution: zoneContribAmount,
      poolBalanceINR: zoneContribAmount, // Syncs with new UI field
    };
  });
}

export function generateInactiveDisasterEvent(zones: Zone[]): DisasterEvent {
  const pastTime = Date.now() - 5 * 86400000;
  return {
    id: "EVENT-0000",
    zoneId: zones[0].id,
    type: "flood",
    rainfall: 62,
    floodDetected: false,
    threshold: 120,
    triggered: false,
    timestamp: pastTime,
    status: "Verified",
    rainfallMm: 62,
    triggeredAt: new Date(pastTime).toISOString(),
    totalPayoutINR: 0,
    affectedBeneficiariesCount: 0,
  };
}

export function generateSeedTransactions(
  beneficiaries: Beneficiary[],
  contributions: Contribution[]
): Transaction[] {
  const enrollTx: Transaction[] = beneficiaries.slice(0, 10).map((b, i) => ({
    id: `TX-ENR-${pad(i + 1)}`,
    type: "enrollment",
    beneficiaryId: b.id,
    zoneId: b.zoneId,
    status: "completed",
    timestamp: b.createdAt,
    note: `${b.name} enrolled in ${b.zoneId}`,
  }));
  const contribTx: Transaction[] = contributions.slice(0, 10).map((c, i) => ({
    id: `TX-CONTRIB-${pad(i + 1)}`,
    type: "contribution",
    amount: c.amount,
    beneficiaryId: c.beneficiaryId,
    zoneId: c.zoneId,
    status: "completed",
    timestamp: c.date,
  }));
  return [...enrollTx, ...contribTx].sort((a, b) => b.timestamp - a.timestamp);
}