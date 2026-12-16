// One Spreadsheet Formula That Saves an Hour: reconciliation formula that
// lists every ID missing from the ledger, deduplicated and sorted.
// 838 chars, under the 1000-char gate. Deterministic, no network.
// First submission build: entrypoint re-verified locally before bundling.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "FIND EVERY INVOICE MISSING FROM THE LEDGER \u2014 one paste, no eyeballing two lists.\nFORMULA (Google Sheets; IDs in A2:A, ledger IDs in C2:C):\n=SORT(UNIQUE(FILTER(A2:A,(A2:A<>\"\")*ISNA(MATCH(TRIM(A2:A),TRIM(C2:C),0)))))\nEXAMPLE: A: INV-101, INV-102, INV-103, INV-102, (blank) | C: INV-101, INV-103\nRETURNS, spilling down: INV-102 \u2014 once, sorted; add rows and it updates itself.\nUSE WHEN: reconciling invoices, orders, SKUs or attendees against a second list.\nERROR CHECKLIST: 1) IDs stored as text vs numbers never match \u2014 format both columns the same. 2) Hidden spaces: TRIM handles ends only, not double spaces inside. 3) #REF! means cells below are not empty \u2014 clear the spill zone. 4) Case differs (inv-102): MATCH ignores case, so it counts as present. 5) Nothing missing returns #N/A: wrap in IFNA(...,\"all matched\") if you prefer words.";
if (entry.length > 1000) throw new Error("over 1000-char gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
