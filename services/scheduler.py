import re

# Ham hieu thoi gian
def parse_time(time_text: str):
    pattern = r"^T(\d+)\((\d+)-(\d+)\)$"

    match = re.match(
        pattern,
        time_text
    )

    if match is None:
        raise ValueError(
            f"Thời gian không hợp lệ: {time_text}"
        )

    day = int(match.group(1))
    start_period = int(match.group(2))
    end_period = int(match.group(3))

    return day, start_period, end_period

#Kiem tra buoi trung
def times_conflict(
    time_a: str,
    time_b: str
) -> bool:

    day_a, start_a, end_a = parse_time(time_a)
    day_b, start_b, end_b = parse_time(time_b)

    # Khác ngày thì chắc chắn không trùng
    if day_a != day_b:
        return False

    # Cùng ngày -> kiểm tra khoảng tiết giao nhau
    return (
        start_a <= end_b
        and start_b <= end_a
    )

#Mot lop co the co nhieu buoi
def classes_conflict(
    class_a: dict,
    class_b: dict
) -> bool:

    for time_a in class_a["times"]:
        for time_b in class_b["times"]:

            if times_conflict(
                time_a,
                time_b
            ):
                return True

    return False

#Kiem tra mot lop moi voi lich dang co
def can_add_class(
    schedule: list,
    new_item: dict
) -> bool:

    for existing_item in schedule:

        if classes_conflict(
            existing_item,
            new_item
        ):
            return False

    return True

# Thuật toán Backtracking tìm thời khóa biểu
def create_schedule(
    candidates: list,
    target_credits: int = 18,
    min_credits: int = 15,
    max_credits: int = 25,
):
    best_schedule = None
    best_diff = float("inf")

    def backtrack(
        index: int,
        current_schedule: list,
        current_credits: int,
    ) -> bool:
        nonlocal best_schedule, best_diff

        # CẮT TỈA: Nếu vượt quá số tín chỉ tối đa -> dừng nhánh
        if current_credits > max_credits:
            return False

        # ĐIỀU KIỆN DỪNG HOÀN HẢO: Đạt đúng số tín chỉ mục tiêu -> Dừng ngay
        if current_credits == target_credits:
            best_schedule = current_schedule.copy()
            best_diff = 0
            return True

        # Lưu lại phương án dự phòng hợp lệ nếu nằm trong khoảng [min_credits, max_credits]
        if min_credits <= current_credits <= max_credits:
            diff = abs(target_credits - current_credits)
            if diff < best_diff:
                best_diff = diff
                best_schedule = current_schedule.copy()

        # Đã duyệt hết danh sách môn học
        if index >= len(candidates):
            return False

        course = candidates[index]

        # PHƯƠNG ÁN 1: Thử chọn một lớp của môn này
        for class_info in course["classes"]:
            item = {
                "course_code": course["code"],
                "course_name": course["name"],
                "credits": course["credits"],
                "reason": course["reason"],
                "class_id": class_info["id"],
                "times": class_info["times"],
            }

            # Kiểm tra ràng buộc cứng: Không trùng lịch
            if can_add_class(current_schedule, item):
                current_schedule.append(item)  # Thử chọn

                # Đệ quy sang môn tiếp theo
                if backtrack(
                    index + 1,
                    current_schedule,
                    current_credits + course["credits"],
                ):
                    return True  # Tìm thấy phương án tối ưu -> thoát luôn

                current_schedule.pop()  # Quay lui: Bỏ lớp này ra để thử phương án khác

        # PHƯƠNG ÁN 2: Bỏ qua môn này, xét môn tiếp theo
        if backtrack(
            index + 1,
            current_schedule,
            current_credits,
        ):
            return True

        return False

    # Bắt đầu duyệt từ môn đầu tiên (index = 0)
    backtrack(
        index=0,
        current_schedule=[],
        current_credits=0,
    )

    if best_schedule is None:
        return {
            "success": False,
            "schedule": [],
            "total_credits": 0,
            "message": "Không tìm được lịch đáp ứng điều kiện.",
        }

    total_credits = sum(
        item["credits"]
        for item in best_schedule
    )

    return {
        "success": True,
        "schedule": best_schedule,
        "total_credits": total_credits,
    }