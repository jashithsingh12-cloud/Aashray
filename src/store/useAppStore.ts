import { create } from "zustand";
import {
  Beneficiary,
  Zone,
  Contribution,
  DisasterEvent,
  Payout,
  Transaction,
  Role,
} from "../models/types";
import {
  generateZones,
  generateBeneficiaries,
  generateContributions,
  applyZoneTotals,
  generateInactiveDisasterEvent,
  generateSeedTransactions,
} from "../data/seed";
import { loadPersisted, savePersisted, clearPersisted } from "./persist";

interface PersistedShape {
  zones: Zone[];
  beneficiaries: Beneficiary[];
  contributions: Contribution[];
  disasterEvents: DisasterEvent[];
  payouts: Payout[];
  transactions: Transaction[];
  pendingSyncCount: number;
}

interface AppState extends PersistedShape {
  role: Role | null;
  hydrated: boolean;

  // actions
  setRole: (role: Role) => void;
  hydrate: () => Promise<void>;
  resetDemo: () => Promise<void>;
  persist: () => Promise<void>;

  addTransaction: (tx: Omit<Transaction, "id" | "timestamp">) => Transaction;
  addBeneficiary: (b: Beneficiary) => void;
  addContribution: (c: Contribution) => void;
  addDisasterEvent: (e: DisasterEvent) => void;
  addPayouts: (p: Payout[]) => void;
  markSynced: () => void;
  
  // NEW: Parametric Engine
  triggerParametricPayout: (zoneId: string, rainfallMm: number) => void;

  totalPool: () => number;
}

// Replace your old txCounter & nextTxId with this:
function nextTxId() {
  return `TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export const useAppStore = create<AppState>((set, get) => ({
  role: null,
  hydrated: false,
  zones: [],
  beneficiaries: [],
  contributions: [],
  disasterEvents: [],
  payouts: [],
  transactions: [],
  pendingSyncCount: 0,

  setRole: (role) => set({ role }),

  hydrate: async () => {
    const persisted = await loadPersisted<PersistedShape>();
    if (persisted && persisted.beneficiaries?.length) {
      set({ ...persisted, hydrated: true });
      return;
    }
    // No saved state -> seed fresh demo data
    const zones = generateZones();
    const beneficiaries = generateBeneficiaries(zones, 35);
    const contributions = generateContributions(beneficiaries);
    const zonesWithTotals = applyZoneTotals(zones, beneficiaries, contributions);
    const disasterEvents = [generateInactiveDisasterEvent(zonesWithTotals)];
    const transactions = generateSeedTransactions(beneficiaries, contributions);

    const fresh: PersistedShape = {
      zones: zonesWithTotals,
      beneficiaries,
      contributions,
      disasterEvents,
      payouts: [],
      transactions,
      pendingSyncCount: 0,
    };
    set({ ...fresh, hydrated: true });
    await savePersisted(fresh);
  },

  persist: async () => {
    const { zones, beneficiaries, contributions, disasterEvents, payouts, transactions, pendingSyncCount } = get();
    await savePersisted({
      zones,
      beneficiaries,
      contributions,
      disasterEvents,
      payouts,
      transactions,
      pendingSyncCount,
    });
  },

  resetDemo: async () => {
    await clearPersisted();
    set({ hydrated: false });
    await get().hydrate();
  },

  addTransaction: (tx) => {
    const full: Transaction = {
      ...tx,
      id: nextTxId(),
      timestamp: Date.now(),
    };
    set((state) => ({ transactions: [full, ...state.transactions] }));
    get().persist();
    return full;
  },

  addBeneficiary: (b) => {
    set((state) => {
      const beneficiaries = [b, ...state.beneficiaries];
      const zones = applyZoneTotals(state.zones, beneficiaries, state.contributions);
      return {
        beneficiaries,
        zones,
        pendingSyncCount: b.syncStatus === "pending" ? state.pendingSyncCount + 1 : state.pendingSyncCount,
      };
    });
    get().persist();
  },

  addContribution: (c) => {
    set((state) => {
      const contributions = [c, ...state.contributions];
      const zones = applyZoneTotals(state.zones, state.beneficiaries, contributions);
      return { contributions, zones };
    });
    get().persist();
  },

  addDisasterEvent: (e) => {
    set((state) => ({
      disasterEvents: [e, ...state.disasterEvents],
      zones: state.zones.map((z) =>
        z.id === e.zoneId ? { ...z, triggerStatus: e.triggered ? "triggered" : "safe" } : z
      ),
    }));
    get().persist();
  },

  addPayouts: (p) => {
    set((state) => ({ payouts: [...p, ...state.payouts] }));
    get().persist();
  },

  markSynced: () => {
    set((state) => ({
      pendingSyncCount: 0,
      beneficiaries: state.beneficiaries.map((b) => ({ ...b, syncStatus: "synced" as const })),
      contributions: state.contributions.map((c) => ({ ...c, syncStatus: "synced" as const })),
    }));
    get().persist();
  },

  // NEW: Parametric Engine Implementation
  triggerParametricPayout: (zoneId, rainfallMm) => {
    const state = get();
    const zone = state.zones.find((z) => z.id === zoneId);
    if (!zone) return;

    const zoneBeneficiaries = state.beneficiaries.filter((b) => b.zoneId === zoneId);
    const numBeneficiaries = zoneBeneficiaries.length;
    const totalPool = zone.poolContribution;

    // 1. Log the disaster event
    const newEvent: DisasterEvent = {
      id: `EVT-${Date.now()}`,
      zoneId,
      type: "flood",
      rainfall: rainfallMm,
      floodDetected: true,
      threshold: 120, // fixed threshold from your seed
      triggered: true,
      timestamp: Date.now(),
    };

    // Edge Case: No beneficiaries or empty pool
    if (numBeneficiaries === 0 || totalPool <= 0) {
      set({ disasterEvents: [newEvent, ...state.disasterEvents] });
      get().persist();
      return;
    }

    // 2. THE MATH: Equal division of the pool
    const payoutPerPerson = Math.floor(totalPool / numBeneficiaries);

    // 3. Generate Transactions (for the UI audit trail)
    const newTransactions: Transaction[] = zoneBeneficiaries.map((b, i) => ({
      id: `TX-PAY-EVT-${Date.now()}-${i}`,
      type: "payout" as any, // casting to avoid strict literal issues
      amount: payoutPerPerson,
      beneficiaryId: b.id,
      zoneId: zoneId,
      status: "completed",
      timestamp: Date.now(),
      note: `Parametric flood payout: ${rainfallMm}mm`,
    }));

    // 4. Generate Payouts (so totalPool calculation updates correctly)
    const newPayouts: Payout[] = zoneBeneficiaries.map((b, i) => ({
      id: `PAY-${Date.now()}-${i}`,
      amount: payoutPerPerson,
      beneficiaryId: b.id,
      zoneId: zoneId,
      status: "completed",
      timestamp: Date.now(),
    } as Payout));

    // 5. Update the Zone status & empty its pool
    const updatedZones = state.zones.map((z) =>
      z.id === zoneId ? { ...z, poolContribution: 0, triggerStatus: "triggered" as const } : z
    );

    // 6. Commit to global state
    set({
      disasterEvents: [newEvent, ...state.disasterEvents],
      transactions: [...newTransactions, ...state.transactions],
      payouts: [...newPayouts, ...state.payouts],
      zones: updatedZones,
    });
    
    get().persist();
  },

  totalPool: () => {
    const { contributions, payouts } = get();
    const collected = contributions.reduce((sum, c) => sum + c.amount, 0);
    const paidOut = payouts
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + p.amount, 0);
    return collected - paidOut;
  },
}));