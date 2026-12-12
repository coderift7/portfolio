const CONFIRMATION = "website-check-confirmed-at";
const ATTRIBUTION = "website-check-attributed-at";
const VALID_FOR_MS = 15 * 60 * 1000;

let confirmedAt = 0;
let attributedAt = 0;

export function clearCheckConfirmation() {
  confirmedAt = 0;
  try {
    sessionStorage.removeItem(CONFIRMATION);
  } catch {
    // The current navigation can use the in-memory state when storage is disabled.
  }
}

export function confirmCheck() {
  confirmedAt = Date.now();
  try {
    sessionStorage.setItem(CONFIRMATION, String(confirmedAt));
  } catch {
    // Preserve the confirmation for client-side navigation without storage.
  }
}

function readCheckConfirmation(): number {
  try {
    return Number(sessionStorage.getItem(CONFIRMATION)) || confirmedAt;
  } catch {
    return confirmedAt;
  }
}

export function hasCheckConfirmation(): boolean {
  const age = Date.now() - readCheckConfirmation();
  return age >= 0 && age < VALID_FOR_MS;
}

export function trackCheckLead(track: () => void) {
  if (!hasCheckConfirmation()) return;
  const confirmation = readCheckConfirmation();
  let lastAttributed = attributedAt;
  try {
    lastAttributed = Number(sessionStorage.getItem(ATTRIBUTION)) || attributedAt;
  } catch {
    // At most one event per confirmation in the current document.
  }
  if (lastAttributed === confirmation) return;

  track();
  attributedAt = confirmation;
  try {
    sessionStorage.setItem(ATTRIBUTION, String(confirmation));
  } catch {
    // At most one event per confirmation in the current document.
  }
}
