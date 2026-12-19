const STORAGE_KEY = "tribal-matrix-grievances";

export function loadGrievances() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function createGrievance(message) {
  const grievance = {
    id: `TM-${Date.now().toString(36).toUpperCase()}`,
    message: message.trim(),
    status: "Submitted",
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([grievance, ...loadGrievances()])
  );
  return grievance;
}

export function findGrievance(id) {
  const searchId = id.trim().toUpperCase();
  return loadGrievances().find((item) => item.id === searchId) || null;
}
