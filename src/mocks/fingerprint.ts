import * as Crypto from "expo-crypto";

/**
 * SIMULATED BIOMETRIC SYSTEM
 * No real fingerprint hardware is used. This generates a fake
 * deterministic-looking hash to stand in for a fingerprint template,
 * so the rest of the app (duplicate check, verification) has something
 * real to compare against.
 */
export async function mockCaptureFingerprint(seed: string): Promise<string> {
  // Simulate scan latency
  await new Promise((res) => setTimeout(res, 600));
  const raw = `${seed}-${Date.now()}-${Math.random()}`;
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    raw
  );
  return `FP-${hash.slice(0, 16)}`;
}

export function mockDuplicateCheck(
  newHash: string,
  existingHashes: string[]
): boolean {
  // In the real system this would compare minutiae, not raw hash equality.
  return existingHashes.includes(newHash);
}
