import { recoveryFile, type SaveRecords } from "./bootSave";

export function downloadRecoveryRecords(records: SaveRecords) {
  const url = URL.createObjectURL(new Blob([recoveryFile(records)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "codigdex-original-save-recovery.json";
  document.body.append(link);
  try { link.click(); }
  finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
}
