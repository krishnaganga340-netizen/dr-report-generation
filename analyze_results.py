
import json
from pathlib import Path

file_path = Path("results/all_experiment_results.json")

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

correct = 0
total = 0

for case in data:
    filename = case["image_name"]

    # Expected grade is included in the image filename.
    expected_grade = int(filename.split("grade_")[1].split(".")[0])

    predicted_grade = case["prediction"]["grade"]

    if expected_grade == predicted_grade:
        correct += 1

    total += 1

accuracy = (correct / total) * 100

print("CNN ACCURACY")
print("Correct predictions:", correct)
print("Total images:", total)
print(f"Accuracy: {accuracy:.2f}%")
