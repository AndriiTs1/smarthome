interface Snapshot {
  imageBase64: string;
  timestamp: number;
}

let latest: Snapshot | null = null;

export function setSnapshot(imageBase64: string) {
  latest = { imageBase64, timestamp: Date.now() };
}

export function getSnapshot(): Snapshot | null {
  return latest;
}
