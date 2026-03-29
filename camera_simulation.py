import os
import cv2
import time
import random
import requests
from ultralytics import YOLO
from collections import Counter

model  = YOLO("best.pt")
folder = "test1"

CLASS_SEVERITY = {
    0: ("longitudinal_crack", "LOW"),
    1: ("transverse_crack",   "LOW"),
    2: ("alligator_crack",    "MEDIUM"),
    3: ("pothole",            "HIGH"),
}

def compute_severity(results, frame):
    img_area        = frame.shape[0] * frame.shape[1]
    count           = 0
    detections      = []
    severity_levels = []

    for box in results[0].boxes:
        conf = float(box.conf)
        if conf < 0.35:
            continue

        cls_id             = int(box.cls)
        cls_name, severity = CLASS_SEVERITY.get(cls_id, ("unknown", "LOW"))

        x1, y1, x2, y2 = map(int, box.xyxy[0])
        area_ratio = ((x2-x1)*(y2-y1)) / img_area

        # Pothole only — refine by size
        if cls_id == 3:
            if area_ratio > 0.05:
                severity = "HIGH"
            else:
                severity = "MEDIUM"

        count += 1
        severity_levels.append(severity)
        detections.append((cls_name, severity, round(conf, 2), round(area_ratio*100, 1)))

    if count == 0:
        return None, {}

    severity_counts   = Counter(severity_levels)
    order             = {"HIGH": 3, "MEDIUM": 2, "LOW": 1}
    most_common_count = severity_counts.most_common(1)[0][1]
    candidates        = [s for s, c in severity_counts.items() if c == most_common_count]
    final_severity    = max(candidates, key=lambda s: order[s])

    meta = {
        "count"         : count,
        "final_severity": final_severity,
        "detections"    : detections
    }

    return final_severity, meta


print("Starting detection...\n")

for img_name in os.listdir(folder):
    img_path = os.path.join(folder, img_name)
    frame    = cv2.imread(img_path)

    if frame is None:
        print(f"Skipping {img_name}")
        continue

    results        = model(frame)
    severity, meta = compute_severity(results, frame)

    print(f"\nImage : {img_name}")

    if severity is None:
        print("  No significant damage detected")
        continue

    print(f"  Severity   : {severity}")
    print(f"  Detections : {meta['count']}")
    print(f"  Breakdown  :")
    for cls_name, sev, conf, area in meta["detections"]:
        print(f"    -> {cls_name} | {sev} | conf: {conf} | area: {area}%")

    lat = 17.385 + random.uniform(-0.01, 0.01)
    lon = 78.486 + random.uniform(-0.01, 0.01)

    temp_path = "temp.jpg"
    cv2.imwrite(temp_path, frame)

    data = {
        "latitude"    : lat,
        "longitude"   : lon,
        "severity"    : severity,
        "confidence"  : max([conf for _, _, conf, _ in meta["detections"]]),
        "damage_count": meta["count"]
    }

    with open(temp_path, "rb") as img_file:
        try:
            response = requests.post(
                "http://127.0.0.1:5000/report",
                data=data,
                files={"image": img_file}
            )
            print(f"  Sent to backend -> Status {response.status_code}")
        except Exception as e:
            print(f"  Failed : {e}")

    time.sleep(2)

print("\nDetection completed.")