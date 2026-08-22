export interface Beneficiary {
  id: string;
  name: string;
  age: number;
  phone?: string;
  nationalId?: string;
  zoneId: string;
  fingerprintHash: string;
  qrCode: string;
  enrolled: boolean;
  createdAt: number;
  syncStatus: "synced" | "pending";
}

export interface Zone {
  id: string;
  name: string;
  beneficiaryCount: number;
  poolContribution: number;
  riskTypes: string[];
  triggerStatus: string;
  // --- New fields for Hours 3-4 UI ---
  district: string;
  isActive: boolean;
  poolBalanceINR: number;
  riskLevel: "High" | "Medium" | "Low";
  triggerThresholdMm: number;
}

export interface Contribution {
  id: string;
  beneficiaryId: string;
  amount: number;
  date: number;
  zoneId: string;
  syncStatus: "synced" | "pending";
}

export interface DisasterEvent {
  id: string;
  zoneId: string;
  type: string;
  rainfall: number;
  floodDetected: boolean;
  threshold: number;
  triggered: boolean;
  timestamp: number;
  // --- New fields for Hours 3-4 UI ---
  status: "Triggered" | "Pending Sync" | "Verified" | "Rejected";
  rainfallMm: number;
  triggeredAt: string;
  totalPayoutINR?: number;
  affectedBeneficiariesCount?: number;
}

export interface Transaction {
  id: string;
  type: "enrollment" | "contribution" | "payout";
  beneficiaryId?: string;
  zoneId: string;
  status: "completed" | "pending";
  timestamp: number;
  amount?: number;
  note?: string;
}