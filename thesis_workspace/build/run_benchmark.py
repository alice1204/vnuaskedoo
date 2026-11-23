import os
import sys
import time
import json
from pathlib import Path

# Add project root to sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from services.academic_rules import get_candidate_courses
from services.scheduler import create_schedule
from services.regulation_service import search_regulations, load_regulations

def benchmark_candidate_filtering():
    print("=== BENCHMARK 1: LỌC MÔN HỌC ỨNG VIÊN ===")
    trials = 100
    
    # 1. allow_early = True
    start = time.perf_counter()
    for _ in range(trials):
        cands_early = get_candidate_courses("671234", allow_early=True)
    dur_early = (time.perf_counter() - start) / trials * 1000
    
    # 2. allow_early = False
    start = time.perf_counter()
    for _ in range(trials):
        cands_normal = get_candidate_courses("671234", allow_early=False)
    dur_normal = (time.perf_counter() - start) / trials * 1000
    
    print(f"allow_early=True: {dur_early:.3f} ms | Số môn ứng viên: {len(cands_early)}")
    print(f"allow_early=False: {dur_normal:.3f} ms | Số môn ứng viên: {len(cands_normal)}")
    return {
        "early": {"duration_ms": dur_early, "count": len(cands_early), "candidates": cands_early},
        "normal": {"duration_ms": dur_normal, "count": len(cands_normal), "candidates": cands_normal}
    }

def benchmark_backtracking():
    print("\n=== BENCHMARK 2: THUẬT TOÁN QUAY LUI XẾP THỜI KHÓA BIỂU ===")
    cands = get_candidate_courses("671234", allow_early=True)
    target_credits_list = [15, 18, 20, 22, 25]
    trials = 50
    results = []
    
    for tc in target_credits_list:
        times = []
        sched_res = None
        for _ in range(trials):
            t0 = time.perf_counter()
            sched_res = create_schedule(candidates=cands, target_credits=tc)
            t1 = time.perf_counter()
            times.append((t1 - t0) * 1000)
            
        avg_time = sum(times) / len(times)
        min_time = min(times)
        max_time = max(times)
        success = sched_res.get("success", False)
        tot_cr = sched_res.get("total_credits", 0)
        num_classes = len(sched_res.get("schedule", []))
        
        print(f"Target: {tc:2d} TC | Avg: {avg_time:6.3f} ms (Min: {min_time:5.3f}, Max: {max_time:5.3f}) | Achieved: {tot_cr:2d} TC ({num_classes} môn) | Success: {success}")
        results.append({
            "target_credits": tc,
            "avg_ms": avg_time,
            "min_ms": min_time,
            "max_ms": max_time,
            "achieved_credits": tot_cr,
            "num_classes": num_classes,
            "success": success
        })
    return results

def benchmark_regulation_retrieval():
    print("\n=== BENCHMARK 3: TRUY XUẤT QUY CHẾ TF-IDF + MMR ===")
    test_queries = [
        "cảnh báo học tập mức 1 và điều kiện buộc thôi học",
        "điều kiện cấm thi kết thúc học phần do nghỉ nhiều",
        "thang điểm 10 quy đổi sang điểm chữ và thang điểm 4 Điều 21",
        "học bổng khuyến khích học tập cho sinh viên",
        "quy định làm khóa luận tốt nghiệp và học phần thay thế Điều 25",
        "chuẩn đầu ra ngoại ngữ tiếng Anh và quy đổi chứng chỉ",
        "thủ tục xin rút học phần trong học kỳ chính",
        "quy định nghỉ học tạm thời và bảo lưu kết quả",
        "quy chế tính điểm rèn luyện sinh viên",
        "học lại học cải thiện điểm D để nâng GPA"
    ]
    
    # Warm up loader
    load_regulations()
    results = []
    
    for q in test_queries:
        times = []
        res = None
        for _ in range(30):
            t0 = time.perf_counter()
            res = search_regulations(query=q, top_k=4)
            t1 = time.perf_counter()
            times.append((t1 - t0) * 1000)
            
        avg_t = sum(times) / len(times)
        # Check articles count
        articles = [r.get("article_number") for r in res if "article_number" in r]
        unique_articles = set(articles)
        print(f"Query: '{q[:35]}...' | Avg: {avg_t:5.3f} ms | Chunks: {len(res)} | Unique Articles: {len(unique_articles)}/4")
        results.append({
            "query": q,
            "avg_ms": avg_t,
            "retrieved_chunks": len(res),
            "unique_articles": len(unique_articles),
            "sample_articles": articles
        })
    return results

def try_generate_charts(bt_results, reg_results):
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        
        # Set font support for Vietnamese if available
        plt.rcParams["font.sans-serif"] = ["Segoe UI", "DejaVu Sans", "Arial"]
        plt.rcParams["axes.unicode_minus"] = False
        
        charts_dir = PROJECT_ROOT / "thesis_workspace" / "assets" / "charts"
        charts_dir.mkdir(parents=True, exist_ok=True)
        
        # Chart 1: Backtracking Execution Time
        fig, ax1 = plt.subplots(figsize=(8, 4.5), dpi=300)
        targets = [r["target_credits"] for r in bt_results]
        times = [r["avg_ms"] for r in bt_results]
        credits_got = [r["achieved_credits"] for r in bt_results]
        
        color = "tab:blue"
        ax1.set_xlabel("Số tín chỉ mục tiêu (Target Credits)", fontsize=11, fontweight="bold")
        ax1.set_ylabel("Thời gian thực thi trung bình (ms)", color=color, fontsize=11, fontweight="bold")
        bars = ax1.bar([str(t) + " TC" for t in targets], times, color="#1e40af", alpha=0.85, width=0.45)
        ax1.tick_params(axis="y", labelcolor=color)
        ax1.grid(axis="y", linestyle="--", alpha=0.5)
        
        # Label bars
        for bar in bars:
            height = bar.get_height()
            ax1.annotate(f"{height:.2f} ms",
                        xy=(bar.get_x() + bar.get_width() / 2, height),
                        xytext=(0, 4),  # 4 points vertical offset
                        textcoords="offset points",
                        ha="center", va="bottom", fontsize=10, fontweight="bold")
                        
        plt.title("Biểu đồ thời gian thực thi của thuật toán Backtracking theo tín chỉ mục tiêu", fontsize=12, fontweight="bold", pad=15)
        chart1_path = charts_dir / "chart_backtracking_benchmark.png"
        fig.tight_layout()
        fig.savefig(chart1_path)
        plt.close(fig)
        print(f"[+] Đã tạo biểu đồ: {chart1_path}")
        
        # Chart 2: Regulation Search Time
        fig, ax = plt.subplots(figsize=(9, 4.8), dpi=300)
        q_labels = [f"Q{i+1}" for i in range(len(reg_results))]
        q_times = [r["avg_ms"] for r in reg_results]
        
        bars2 = ax.bar(q_labels, q_times, color="#059669", alpha=0.85, width=0.55)
        ax.set_xlabel("Bộ câu hỏi thử nghiệm quy chế (Q1 - Q10)", fontsize=11, fontweight="bold")
        ax.set_ylabel("Thời gian truy xuất TF-IDF/MMR (ms)", fontsize=11, fontweight="bold")
        ax.set_title("Thời gian truy xuất quy chế đào tạo kết hợp MMR trên 380 chunks", fontsize=12, fontweight="bold", pad=15)
        ax.grid(axis="y", linestyle="--", alpha=0.5)
        
        for bar in bars2:
            h = bar.get_height()
            ax.annotate(f"{h:.2f} ms",
                        xy=(bar.get_x() + bar.get_width() / 2, h),
                        xytext=(0, 3),
                        textcoords="offset points",
                        ha="center", va="bottom", fontsize=9, fontweight="bold")
                        
        chart2_path = charts_dir / "chart_mmr_retrieval_benchmark.png"
        fig.tight_layout()
        fig.savefig(chart2_path)
        plt.close(fig)
        print(f"[+] Đã tạo biểu đồ: {chart2_path}")
        return True
    except Exception as e:
        print(f"[-] Không thể tạo biểu đồ bằng matplotlib: {e}")
        return False

if __name__ == "__main__":
    c_res = benchmark_candidate_filtering()
    b_res = benchmark_backtracking()
    r_res = benchmark_regulation_retrieval()
    chart_ok = try_generate_charts(b_res, r_res)
    
    out_json = PROJECT_ROOT / "thesis_workspace" / "build" / "benchmark_results.json"
    out_json.parent.mkdir(parents=True, exist_ok=True)
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"candidates": {"early_ms": c_res["early"]["duration_ms"], "normal_ms": c_res["normal"]["duration_ms"]},
                   "backtracking": b_res,
                   "regulations": r_res,
                   "charts_generated": chart_ok}, f, indent=2, ensure_ascii=False)
    print(f"\n[+] Đã lưu toàn bộ số liệu đo đạc vào: {out_json}")
