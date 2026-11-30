import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RESULTS = ROOT / "results"

RECOVERY_FILE = RESULTS / "recovered_reports.json"
OUTPUT_FILE = RESULTS / "final_merged_results.json"

# Load the 12 recovered reports
with open(RECOVERY_FILE, "r", encoding="utf-8") as f:
    recovered_reports = json.load(f)

# Index recovered reports by case and prompt strategy
recovered_lookup = {
    (item["test_case"], item["prompt_style"]): item["report"]
    for item in recovered_reports
}

merged_cases = []
success_count = 0
failure_count = 0

# Read all 50 original case files
for case_number in range(1, 51):
    case_file = RESULTS / f"test_case_{case_number:02d}.json"

    if not case_file.exists():
        print(f"Missing: {case_file.name}")
        continue

    with open(case_file, "r", encoding="utf-8") as f:
        case_data = json.load(f)

    reports = case_data.get("reports", {})

    # Replace failed reports with recovered reports
    for (recovered_case, strategy), report in recovered_lookup.items():
        if recovered_case == case_number:
            reports[strategy] = report

    # Count successful and failed reports
    for strategy in [
        "zero_shot",
        "few_shot",
        "chain_of_thought",
        "template_constrained",
        "safety_constrained"
    ]:
        report = reports.get(strategy)

        if isinstance(report, str) and report.strip():
            success_count += 1
        else:
            failure_count += 1

    merged_cases.append(case_data)

# Save as a separate final file
with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(merged_cases, f, indent=4, ensure_ascii=False)

print("\nFINAL MERGED EXPERIMENT")
print(f"Cases included: {len(merged_cases)}")
print(f"Successful reports: {success_count}")
print(f"Failed reports: {failure_count}")
print(f"Total expected reports: 250")
print(f"Saved to: {OUTPUT_FILE}")