import os
import sys
from pathlib import Path
import yaml
from dotenv import load_dotenv
from pymongo import MongoClient, UpdateOne, ASCENDING

if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"

load_dotenv(BASE_DIR / ".env")

MONGODB_URI = os.getenv("MONGODB_URI")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "kltn_scheduler")

PROTECTED_COLLECTIONS = [
    "students",
    "curriculums",
    "course_equivalents",
    "opened_courses",
    "regulations",
]


def stringify_keys(obj):
    """BSON của MongoDB yêu cầu tất cả key của dictionary phải là kiểu chuỗi."""
    if isinstance(obj, dict):
        return {str(k): stringify_keys(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [stringify_keys(item) for item in obj]
    return obj


def validate_grade_record(record: dict, index: int) -> dict:
    """Kiểm tra và chuẩn hóa bản ghi điểm theo đúng đặc tả 01_CODEBASE_TRUTH.md."""
    required_keys = ["student_id", "course_code", "course_name", "class_code", "semester", "credits", "components"]
    for k in required_keys:
        if k not in record:
            raise ValueError(f"Bản ghi index {index} thiếu trường bắt buộc: '{k}'")

    s_id = str(record["student_id"]).strip()
    c_code = str(record["course_code"]).strip().upper()
    c_name = str(record["course_name"]).strip()
    class_code = str(record["class_code"]).strip()
    semester = int(record["semester"])
    credits = int(record["credits"])

    components = record.get("components", {})
    if not isinstance(components, dict):
        raise ValueError(f"Trường 'components' phải là dict tại index {index}")

    status = record.get("status", "in_progress")
    if status not in ("in_progress", "passed", "failed"):
        raise ValueError(f"Trạng thái không hợp lệ '{status}' tại index {index}")

    clean_doc = {
        "student_id": s_id,
        "course_code": c_code,
        "course_name": c_name,
        "class_code": class_code,
        "semester": semester,
        "academic_year": record.get("academic_year"),
        "credits": credits,
        "components": stringify_keys(components),
        "total_score_10": float(record["total_score_10"]) if record.get("total_score_10") is not None else None,
        "gpa_4": float(record["gpa_4"]) if record.get("gpa_4") is not None else None,
        "letter_grade": str(record["letter_grade"]) if record.get("letter_grade") is not None else None,
        "status": status,
    }
    return clean_doc


def main():
    print("=" * 70)
    print("SCRIPT NẠP DỮ LIỆU BẢNG ĐIỂM (GRADES) VÀO MONGODB ATLAS")
    print("=" * 70)

    if not MONGODB_URI:
        print("[ERROR] Không tìm thấy biến môi trường MONGODB_URI trong .env")
        sys.exit(1)

    print(f"[*] Đang kết nối tới MongoDB Atlas (Database: '{MONGODB_DB_NAME}')...")
    client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=10000)
    client.admin.command("ping")
    print(f"[+] Kết nối thành công tới MongoDB Atlas!")

    db = client[MONGODB_DB_NAME]

    # 1. Kiểm tra và bảo vệ nghiêm ngặt 5 collections hiện có
    print("\n--- 1. Kiểm tra 5 collections hiện có (BẢO VỆ TUYỆT ĐỐI) ---")
    initial_counts = {}
    for col_name in PROTECTED_COLLECTIONS:
        cnt = db[col_name].count_documents({})
        initial_counts[col_name] = cnt
        print(f"  [PROTECTED] Collection '{col_name:20s}': {cnt:>5d} documents")

    # 2. Đọc và kiểm tra dữ liệu từ data/grades.yaml
    yaml_file = DATA_DIR / "grades.yaml"
    print(f"\n--- 2. Đọc và kiểm tra tệp dữ liệu: {yaml_file} ---")
    if not yaml_file.exists():
        print(f"[ERROR] Không tìm thấy tệp {yaml_file}")
        sys.exit(1)

    with open(yaml_file, "r", encoding="utf-8") as f:
        raw_data = yaml.safe_load(f)

    raw_grades = raw_data.get("grades", [])
    print(f"[+] Đã đọc {len(raw_grades)} bản ghi điểm từ file YAML.")

    validated_docs = []
    for idx, raw_item in enumerate(raw_grades):
        clean_doc = validate_grade_record(raw_item, idx)
        validated_docs.append(clean_doc)

    print(f"[+] Toàn bộ {len(validated_docs)} bản ghi đều khớp chuẩn schema trong 01_CODEBASE_TRUTH.md.")

    # 3. Tạo Index cho collection 'grades'
    print("\n--- 3. Khởi tạo Indexes cho collection 'grades' ---")
    col_grades = db["grades"]
    
    # Compound Unique Index trên (student_id, course_code)
    idx1 = col_grades.create_index([("student_id", ASCENDING), ("course_code", ASCENDING)], unique=True)
    print(f"  [+] Đã tạo/xác nhận compound unique index: {idx1}")

    # Index trên class_code
    idx2 = col_grades.create_index([("class_code", ASCENDING)])
    print(f"  [+] Đã tạo/xác nhận index: {idx2}")

    # 4. Thực thi nạp dữ liệu vào collection 'grades'
    print("\n--- 4. Nạp dữ liệu vào collection 'grades' (Bulk Upsert) ---")
    ops = []
    for doc in validated_docs:
        ops.append(
            UpdateOne(
                {"student_id": doc["student_id"], "course_code": doc["course_code"]},
                {"$set": doc},
                upsert=True
            )
        )

    if ops:
        result = col_grades.bulk_write(ops)
        print(f"[+] Kết quả thực thi:")
        print(f"    - Bản ghi thêm mới (Upserted): {result.upserted_count}")
        print(f"    - Bản ghi cập nhật (Modified): {result.modified_count}")
        print(f"    - Bản ghi khớp (Matched):      {result.matched_count}")

    total_grades = col_grades.count_documents({})
    print(f"[+] Tổng số bản ghi trong collection 'grades': {total_grades}")

    # 5. Xác minh bảo vệ: Đảm bảo 5 collections còn lại KHÔNG bị thay đổi
    print("\n--- 5. Xác minh tính toàn vẹn của 5 collections được bảo vệ ---")
    all_ok = True
    for col_name in PROTECTED_COLLECTIONS:
        cnt = db[col_name].count_documents({})
        before = initial_counts[col_name]
        diff = cnt - before
        if diff != 0:
            print(f"[FAIL] Collection '{col_name}' bị thay đổi! (Trước: {before}, Sau: {cnt})")
            all_ok = False
        else:
            print(f"  [VERIFIED] Collection '{col_name:20s}': Nguyên vẹn ({cnt} documents)")

    if not all_ok:
        print("[ALERT] Có sự sai lệch về số lượng documents trong các collections được bảo vệ!")
        sys.exit(1)

    # 6. Kiểm tra truy vấn mẫu trên collection 'grades'
    print("\n--- 6. Thử nghiệm truy vấn thực tế trên 'grades' ---")
    sample_student = list(col_grades.find({"student_id": "671234"}, {"_id": 0}))
    print(f"[+] Sinh viên 671234 có {len(sample_student)} học phần trong CSDL:")
    for g in sample_student:
        print(f"    - {g['course_code']} ({g['course_name']}) | Lớp: {g['class_code']} | Điểm: {g['total_score_10']} | Chữ: {g['letter_grade']} | Trạng thái: {g['status']}")

    sample_class = list(col_grades.find({"class_code": "TH02001_01"}, {"_id": 0}))
    print(f"[+] Lớp học phần TH02001_01 có {len(sample_class)} sinh viên đăng ký:")
    for g in sample_class:
        print(f"    - SV: {g['student_id']} | Môn: {g['course_name']} | TP1: {g['components'].get('tp1', {}).get('score')} | TP2: {g['components'].get('tp2', {}).get('score')} | Status: {g['status']}")

    print("\n" + "=" * 70)
    print("HOÀN TẤT NẠP DỮ LIỆU BẢNG ĐIỂM 'grades' LÊN MONGODB ATLAS AN TOÀN 100%!")
    print("=" * 70)


if __name__ == "__main__":
    main()
