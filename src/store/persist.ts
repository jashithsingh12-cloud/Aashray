import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "climate-insurance-mvp-state-v1";

export async function loadPersisted<T>(): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    // Best-effort persistence: if this fails, app still works from
    // in-memory state for the demo.
    return null;
  }
}

export async function savePersisted<T>(state: T): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Non-blocking. Demo continues from memory even if disk write fails.
  }
}

export async function clearPersisted(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
