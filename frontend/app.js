const API_BASE_URL =
    (window.location.port === "5500" || window.location.protocol === "file:")
        ? "http://127.0.0.1:8000"
        : window.location.origin;

const mathRule = /^(?:\$\$([\s\S]+?)\$\$|\$([^\s$](?:[\s\S]*?[^\s$])?)\$)/;
const customKatexExtension = {
    name: 'math',
    level: 'inline',
    start(src) { return src.indexOf('$'); },
    tokenizer(src, tokens) {
        const match = src.match(mathRule);
        if (match) {
            const isBlock = !!match[1];
            const text = isBlock ? match[1] : match[2];
            return {
                type: 'math',
                raw: match[0],
                text: text,
                displayMode: isBlock
            };
        }
    },
    renderer(token) {
        if (window.katex) {
            try {
                return katex.renderToString(token.text, { displayMode: token.displayMode, throwOnError: false });
            } catch (e) {
                return token.raw;
            }
        }
        return token.raw;
    }
};

if (window.marked) {
    marked.use({ extensions: [customKatexExtension] });
}



const emptyState =
    document.getElementById(
        "empty-state"
    );

const scheduleContent =
    document.getElementById(
        "schedule-content"
    );

const scheduleList =
    document.getElementById(
        "schedule-list"
    );

const scheduleGrid =
    document.getElementById(
        "schedule-grid"
    );

const tabListView =
    document.getElementById(
        "tab-list-view"
    );

const tabGridView =
    document.getElementById(
        "tab-grid-view"
    );

const totalCredits =
    document.getElementById(
        "total-credits"
    );

const statusBox =
    document.getElementById(
        "status-box"
    );

const studentName =
    document.getElementById(
        "student-name"
    );

const studentMajor =
    document.getElementById(
        "student-major"
    );

const studentSemester =
    document.getElementById(
        "student-semester"
    );


let currentSchedule = null;


/* =========================
   STUDENT
========================= */

async function loadCurrentStudent() {

    try {

        const response = await fetch(
            `${API_BASE_URL}/me`
        );

        if (!response.ok) {
            throw new Error(
                "Không thể lấy thông tin sinh viên."
            );
        }

        const student =
            await response.json();

        cachedStudentProfile = student;

        if (currentRole === "student") {
            updateTopbarIdentity("student");
        }

    }
    catch (error) {

        console.error(error);

        studentName.textContent =
            "Không tải được thông tin";

        studentMajor.textContent = "";

        studentSemester.textContent = "";

        showStatus(
            "Không thể kết nối tới backend.",
            "error"
        );
    }
}


/* =========================
   SCHEDULE UI
========================= */

function getReasonText(reason) {

    if (reason === "retake") {
        return "Học lại";
    }

    if (reason === "early") {
        return "Học trước";
    }

    return "Đúng tiến độ";
}


function getReasonClass(reason) {

    if (reason === "retake") {
        return "reason-retake";
    }

    if (reason === "early") {
        return "reason-early";
    }

    return "reason-normal";
}


function parseTimeSlot(timeText) {
    const pattern = /^T(\d+)\((\d+)-(\d+)\)$/;
    const match = timeText.trim().match(pattern);

    if (!match) {
        return null;
    }

    return {
        day: parseInt(match[1], 10),
        startPeriod: parseInt(match[2], 10),
        endPeriod: parseInt(match[3], 10),
    };
}


let currentDayMobile = 2;

const DAYS_LIST = [
    { key: 2, label: "Thứ Hai", shortLabel: "T2" },
    { key: 3, label: "Thứ Ba", shortLabel: "T3" },
    { key: 4, label: "Thứ Tư", shortLabel: "T4" },
    { key: 5, label: "Thứ Năm", shortLabel: "T5" },
    { key: 6, label: "Thứ Sáu", shortLabel: "T6" },
    { key: 7, label: "Thứ Bảy", shortLabel: "T7" },
];


function getDaySummary(dayKey, schedule) {
    const dayClasses = [];
    schedule.forEach((item) => {
        if (item.times && Array.isArray(item.times)) {
            item.times.forEach((t) => {
                const slot = parseTimeSlot(t);
                if (slot && slot.day === dayKey) {
                    dayClasses.push({ ...item, slot });
                }
            });
        }
    });

    if (dayClasses.length === 0) {
        return { count: 0, text: "Hôm nay nghỉ học", hasClasses: false };
    }

    const minPeriod = Math.min(...dayClasses.map((c) => c.slot.startPeriod));
    const maxPeriod = Math.max(...dayClasses.map((c) => c.slot.endPeriod));
    return {
        count: dayClasses.length,
        text: `${dayClasses.length} môn học · Tiết ${minPeriod} - ${maxPeriod}`,
        hasClasses: true,
    };
}


function updateMobileDayView(dayNumber) {
    const grid = document.querySelector(".timetable-grid");
    if (!grid) {
        return;
    }

    grid.querySelectorAll(".active-day-col").forEach((el) => {
        el.classList.remove("active-day-col");
    });

    grid.querySelectorAll(`.day-${dayNumber}`).forEach((el) => {
        el.classList.add("active-day-col");
    });
}


function checkScreenSize() {
    const grid = document.querySelector(".timetable-grid");
    if (!grid) {
        return;
    }

    if (window.innerWidth <= 768) {
        grid.classList.add("single-day-mode");
        updateMobileDayView(currentDayMobile);
    } else {
        grid.classList.remove("single-day-mode");
        grid.querySelectorAll(".active-day-col").forEach((el) => {
            el.classList.remove("active-day-col");
        });
    }
}


function renderTimetableGrid(schedule) {
    scheduleGrid.innerHTML = "";

    // Tìm các ngày có môn học
    const daysWithClasses = new Set();
    schedule.forEach((item) => {
        if (item.times && Array.isArray(item.times)) {
            item.times.forEach((t) => {
                const slot = parseTimeSlot(t);
                if (slot) {
                    daysWithClasses.add(slot.day);
                }
            });
        }
    });

    // Nếu ngày hiện tại không có môn mà có ngày khác có môn, chọn ngày đầu tiên có môn
    if (!daysWithClasses.has(currentDayMobile) && daysWithClasses.size > 0) {
        currentDayMobile = Array.from(daysWithClasses).sort()[0];
    }

    // 1. Tạo thanh điều hướng Day Stepper trên Mobile
    const stepperWrapper = document.createElement("div");
    stepperWrapper.className = "mobile-day-stepper-wrapper";

    const stepper = document.createElement("div");
    stepper.className = "mobile-day-stepper";

    const prevBtn = document.createElement("button");
    prevBtn.className = "stepper-btn";
    prevBtn.type = "button";
    prevBtn.innerHTML = "‹";
    prevBtn.setAttribute("aria-label", "Ngày trước");

    const stepperInfo = document.createElement("div");
    stepperInfo.className = "stepper-info";

    const dayTitle = document.createElement("div");
    dayTitle.className = "stepper-day-title";

    const dayMeta = document.createElement("div");
    dayMeta.className = "stepper-day-meta";

    stepperInfo.appendChild(dayTitle);
    stepperInfo.appendChild(dayMeta);

    const nextBtn = document.createElement("button");
    nextBtn.className = "stepper-btn";
    nextBtn.type = "button";
    nextBtn.innerHTML = "›";
    nextBtn.setAttribute("aria-label", "Ngày sau");

    stepper.appendChild(prevBtn);
    stepper.appendChild(stepperInfo);
    stepper.appendChild(nextBtn);
    stepperWrapper.appendChild(stepper);

    // Dải 6 nút capsule nhanh bên dưới Stepper
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "stepper-dots";

    const dotButtons = [];
    DAYS_LIST.forEach((d) => {
        const dot = document.createElement("button");
        dot.type = "button";
        const hasClasses = daysWithClasses.has(d.key);
        dot.className = `stepper-dot ${d.key === currentDayMobile ? "active" : ""}`;
        dot.innerHTML = `
            <span>${d.shortLabel}</span>
            ${hasClasses ? '<span class="stepper-dot-indicator"></span>' : ""}
        `;

        dot.addEventListener("click", () => {
            currentDayMobile = d.key;
            refreshStepperUI(d.key);
        });

        dotsContainer.appendChild(dot);
        dotButtons.push({ key: d.key, element: dot });
    });

    stepperWrapper.appendChild(dotsContainer);
    scheduleGrid.appendChild(stepperWrapper);

    function refreshStepperUI(dayKey) {
        const dayObj = DAYS_LIST.find((d) => d.key === dayKey);
        const summary = getDaySummary(dayKey, schedule);

        dayTitle.textContent = dayObj ? dayObj.label : `Thứ ${dayKey}`;
        dayMeta.textContent = summary.text;

        if (summary.hasClasses) {
            dayMeta.className = "stepper-day-meta has-classes";
        } else {
            dayMeta.className = "stepper-day-meta";
        }

        prevBtn.disabled = dayKey <= 2;
        nextBtn.disabled = dayKey >= 7;

        dotButtons.forEach((item) => {
            if (item.key === dayKey) {
                item.element.classList.add("active");
            } else {
                item.element.classList.remove("active");
            }
        });

        updateMobileDayView(dayKey);
    }

    prevBtn.addEventListener("click", () => {
        if (currentDayMobile > 2) {
            currentDayMobile--;
            refreshStepperUI(currentDayMobile);
        }
    });

    nextBtn.addEventListener("click", () => {
        if (currentDayMobile < 7) {
            currentDayMobile++;
            refreshStepperUI(currentDayMobile);
        }
    });

    // 2. Tạo Lưới Grid
    const container = document.createElement("div");
    container.className = "schedule-grid-container";

    const grid = document.createElement("div");
    grid.className = "timetable-grid";

    // Header góc trên bên trái
    const corner = document.createElement("div");
    corner.className = "timetable-header period-col";
    corner.textContent = "Tiết";
    grid.appendChild(corner);

    // Header Thứ 2 đến Thứ 7
    DAYS_LIST.forEach((d) => {
        const dayHeader = document.createElement("div");
        dayHeader.className = `timetable-header day-${d.key}`;
        dayHeader.textContent = d.label;
        grid.appendChild(dayHeader);
    });

    // 12 Tiết học và các ô nền
    for (let p = 1; p <= 12; p++) {
        const periodHeader = document.createElement("div");
        periodHeader.className = "timetable-period period-col";
        periodHeader.innerHTML = `<span>Tiết ${p}</span>`;
        grid.appendChild(periodHeader);

        for (let d = 2; d <= 7; d++) {
            const cell = document.createElement("div");
            cell.className = `timetable-cell day-${d}`;
            if (p === 5 || p === 10) {
                cell.classList.add("session-border");
            }
            cell.style.gridColumn = `${d}`;
            cell.style.gridRow = `${p + 1}`;
            grid.appendChild(cell);
        }
    }

    // 3. Đổ các môn học vào ô tương ứng
    schedule.forEach((item) => {
        if (!item.times || !Array.isArray(item.times)) {
            return;
        }

        item.times.forEach((timeStr) => {
            const slot = parseTimeSlot(timeStr);
            if (!slot || slot.day < 2 || slot.day > 7) {
                return;
            }

            const eventBlock = document.createElement("div");
            const reasonType = item.reason || "normal";
            eventBlock.className = `timetable-event day-${slot.day} ${reasonType}`;

            // Cột theo Thứ (2 -> 7)
            eventBlock.style.gridColumn = `${slot.day}`;
            // Hàng theo Tiết
            eventBlock.style.gridRow = `${slot.startPeriod + 1} / ${slot.endPeriod + 2}`;

            eventBlock.title = `${item.course_code} - ${item.course_name}\nLớp: ${item.class_id} (${item.credits} TC)\nThời gian: ${timeStr}\nTrạng thái: ${getReasonText(item.reason)}`;

            eventBlock.innerHTML = `
                <div class="timetable-event-code">${item.course_code}</div>
                <div class="timetable-event-name" title="${item.course_name}">${item.course_name}</div>
                <div class="timetable-event-meta">Lớp ${item.class_id} · T${slot.startPeriod}-${slot.endPeriod}</div>
            `;

            grid.appendChild(eventBlock);
        });
    });

    container.appendChild(grid);
    scheduleGrid.appendChild(container);

    // Cập nhật trạng thái hiển thị ban đầu của Stepper và Grid
    refreshStepperUI(currentDayMobile);
    checkScreenSize();
}


function renderSchedule(result) {

    scheduleList.innerHTML = "";

    totalCredits.textContent =
        result.total_credits;

    for (const item of result.schedule) {

        const element =
            document.createElement(
                "div"
            );

        element.className =
            "schedule-item";

        element.innerHTML = `
            <div class="course-code">
                ${item.course_code}
            </div>

            <div>

                <div class="course-name">
                    ${item.course_name}
                </div>

                <div class="course-detail">
                    ${item.credits} tín chỉ
                    · Lớp ${item.class_id}
                </div>

            </div>

            <div class="course-time">
                ${item.times.join(", ")}
            </div>

            <div>

                <span
                    class="
                        reason-badge
                        ${getReasonClass(
                            item.reason
                        )}
                    "
                >
                    ${getReasonText(
                        item.reason
                    )}
                </span>

            </div>
        `;

        scheduleList.appendChild(
            element
        );
    }

    // Render phiên bản Lưới trực quan
    renderTimetableGrid(result.schedule);

    emptyState.classList.add(
        "hidden"
    );

    scheduleContent.classList.remove(
        "hidden"
    );
}


/* =========================
   STATUS
========================= */

function showStatus(message, type) {
    if (!statusBox) return;
    statusBox.textContent = message;
    statusBox.className = "status-box";
    if (type === "error") {
        statusBox.classList.add("status-error");
    } else {
        statusBox.classList.add("status-success");
    }
}

function hideStatus() {
    if (!statusBox) return;
    statusBox.className = "status-box hidden";
}

/* =========================
   CREATE SCHEDULE
========================= */

async function generateSchedule(options = {}) {
    const targetCredits = Number(options.targetCredits ?? 18);
    const allowEarly = options.allowEarly !== undefined ? Boolean(options.allowEarly) : true;

    if (targetCredits < 15 || targetCredits > 25) {
        showStatus("Số tín chỉ phải từ 15 đến 25.", "error");
        return;
    }

    hideStatus();
    currentSchedule = null;

    showStatus(`Đang xếp thời khóa biểu ${targetCredits} tín chỉ...`, "success");

    try {
        const response = await fetch(`${API_BASE_URL}/schedule`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                target_credits: targetCredits,
                allow_early: allowEarly
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            throw new Error("Yêu cầu tạo lịch không hợp lệ.");
        }

        if (!data.success) {
            showStatus(
                data.message ?? "Không tìm được thời khóa biểu phù hợp.",
                "error"
            );
            return;
        }

        currentSchedule = data;
        renderSchedule(data);
        hideStatus();
    } catch (error) {
        console.error(error);
        showStatus("Không thể tạo thời khóa biểu. Hãy kiểm tra backend.", "error");
    }
}


/* =========================
   EVENTS & TAB SWITCHING
========================= */

tabListView.addEventListener("click", () => {
    tabListView.classList.add("active");
    tabGridView.classList.remove("active");
    scheduleList.classList.remove("hidden");
    scheduleGrid.classList.add("hidden");
});

tabGridView.addEventListener("click", () => {
    tabGridView.classList.add("active");
    tabListView.classList.remove("active");
    scheduleGrid.classList.remove("hidden");
    scheduleList.classList.add("hidden");
});

// =========================================================================
// AGENTIC WORKSPACE & ROLE-BASED CANVAS CONTROLLER (NO MANUAL NAV TABS)
// =========================================================================

const viewOverview = document.getElementById("view-overview");
const viewScheduler = document.getElementById("view-scheduler");
const viewTeacherOverview = document.getElementById("view-teacher-overview");
const viewTeacher = document.getElementById("view-teacher");

const allViews = [viewOverview, viewScheduler, viewTeacherOverview, viewTeacher].filter(Boolean);

const roleBtnStudent = document.getElementById("role-btn-student");
const roleBtnTeacher = document.getElementById("role-btn-teacher");
const btnBackFromScheduler = document.getElementById("btn-back-from-scheduler");
const btnBackFromTeacher = document.getElementById("btn-back-from-teacher");

const chatRoleTitle = document.getElementById("chat-role-title");
const chatRoleSubtitle = document.getElementById("chat-role-subtitle");
const quickPromptsList = document.getElementById("quick-prompts-list");

let currentRole = localStorage.getItem("agent_role") === "teacher" ? "teacher" : "student";
let cachedStudentProfile = null;
const roleChatHistoryHtml = {
    student: null,
    teacher: null,
};

const ROLE_CONFIG = {
    student: {
        title: "Agent Cố vấn Học vụ AI",
        subtitle: "Hỏi để tự động sinh lịch học, tra điểm & quy chế",
        placeholder: "Ví dụ: 'Xếp giúp mình lịch học 18 tín chỉ'...",
        prompts: [
            { label: "Xếp lịch 18 TC", query: "Xếp giúp mình lịch học 18 tín chỉ kỳ này" },
            { label: "Điểm kỳ này", query: "Điểm các môn kỳ này của mình thế nào?" },
            { label: "Nguy cơ cấm thi", query: "Kỳ này mình có môn nào có nguy cơ bị cấm thi hay rớt môn không?" },
            { label: "Điểm thi CSDL đạt A", query: "Môn Cơ sở dữ liệu mình muốn được điểm A thì cuối kỳ cần thi mấy điểm?" },
            { label: "Môn tương đương K68", query: "Môn Xác suất thống kê K68 tương đương môn nào của K67?" },
        ],
        greetingHtml: `
            <div class="message-row bot-row">
                <div class="avatar"></div>
                <div class="message-bubble bot-bubble">
                    <p>Xin chào! Mình là <strong>Agent Cố vấn Học vụ AI</strong>.</p>
                    <p>Mình có thể hỗ trợ bạn tự động xếp thời khóa biểu (15–25 tín chỉ), tính điểm thi cần đạt hoặc tra cứu quy chế và tiến trình học tập.</p>
                    <p>Hãy chọn nhanh gợi ý bên dưới hoặc nhập câu hỏi của bạn nhé!</p>
                </div>
            </div>
        `,
    },
    teacher: {
        title: "Agent Trợ lý Giảng viên AI",
        subtitle: "Hỏi để mở tình hình lớp học phần, phổ điểm & SV nguy cơ",
        placeholder: "Ví dụ: 'Xem tình hình lớp học phần Cơ sở dữ liệu'...",
        prompts: [
            { label: "Tình hình các lớp", query: "Cho mình xem tình hình các lớp học phần đang giảng dạy" },
            { label: "Lớp Cơ sở dữ liệu", query: "Kiểm tra tình hình lớp học phần Cơ sở dữ liệu (TH02001_01)" },
            { label: "SV nguy cơ cấm thi", query: "Lớp Nguyên lý hệ điều hành (TH02015_301) có sinh viên nào nguy cơ cấm thi không?" },
            { label: "Phổ điểm XSTK", query: "Phân tích phổ điểm lớp Xác suất thống kê (TH01007_03)" },
            { label: "Phân tích SV đang chọn", query: "__ANALYZE_SELECTED_STUDENT__" },
        ],
        greetingHtml: `
            <div class="message-row bot-row">
                <div class="avatar"></div>
                <div class="message-bubble bot-bubble">
                    <p>Xin chào Thầy/Cô! Mình là <strong>Agent Trợ lý Quản lý Lớp học phần AI</strong>.</p>
                    <p>Hãy hỏi về bất kỳ lớp học phần nào để xem sổ điểm, phổ điểm và danh sách sinh viên cần lưu ý ở khung bên trái.</p>
                </div>
            </div>
        `,
    },
};

function showCanvasView(targetView) {
    allViews.forEach(v => {
        if (!v) return;
        v.classList.add("hidden");
        v.classList.remove("view-enter");
    });
    if (targetView) {
        targetView.classList.remove("hidden");
        void targetView.offsetWidth;
        targetView.classList.add("view-enter");
    }
    const contentPane = document.querySelector(".content-pane");
    if (contentPane) contentPane.scrollTop = 0;
}

function showDefaultOverview() {
    if (currentRole === "teacher") {
        showCanvasView(viewTeacherOverview);
    } else {
        showCanvasView(viewOverview);
    }
}

function renderRoleChatUI(role) {
    const cfg = ROLE_CONFIG[role] || ROLE_CONFIG.student;
    if (chatRoleTitle) chatRoleTitle.textContent = cfg.title;
    if (chatInput) chatInput.placeholder = cfg.placeholder;

    if (quickPromptsList) {
        quickPromptsList.innerHTML = cfg.prompts.map(p => `
            <button class="chip" type="button" data-query="${escapeHtml(p.query)}">${escapeHtml(p.label)}</button>
        `).join("");
    }

    if (chatMessages) {
        chatMessages.innerHTML = roleChatHistoryHtml[role] || cfg.greetingHtml;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    const chatEmpty = document.getElementById("chatEmpty");
    if (chatEmpty) {
        const hasUserMessages = chatMessages && chatMessages.querySelector(".user-message, .msg--user");
        chatEmpty.style.display = hasUserMessages ? "none" : "";
    }
}

function getInitials(name) {
    if (!name || typeof name !== "string") return "--";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "--";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function updateTopbarIdentity(role) {
    const userAvatar = document.getElementById("user-avatar");
    if (role === "teacher") {
        const displayName = "ThS. Nguyễn Giảng Viên";
        studentName.textContent = displayName;
        studentMajor.textContent = "GV001 | Khoa CNTT";
        studentSemester.textContent = "";
        if (userAvatar) userAvatar.textContent = "GV";
    } else if (cachedStudentProfile) {
        const displayName = cachedStudentProfile.name ?? "Sinh viên";
        const studentId = cachedStudentProfile.student_id ?? "";
        const major = cachedStudentProfile.major ?? "";
        studentName.textContent = displayName;
        studentMajor.textContent = [studentId, major].filter(Boolean).join(" | ");
        studentSemester.textContent = "";
        if (userAvatar) userAvatar.textContent = getInitials(displayName);
    }
}

function setRole(role, savePref = true) {
    if (chatMessages && roleChatHistoryHtml[currentRole] !== undefined) {
        roleChatHistoryHtml[currentRole] = chatMessages.innerHTML;
    }

    currentRole = role === "teacher" ? "teacher" : "student";
    if (savePref) {
        localStorage.setItem("agent_role", currentRole);
    }

    if (roleBtnStudent) roleBtnStudent.classList.toggle("active", currentRole === "student");
    if (roleBtnTeacher) roleBtnTeacher.classList.toggle("active", currentRole === "teacher");

    updateTopbarIdentity(currentRole);
    renderRoleChatUI(currentRole);
    showDefaultOverview();

    if (currentRole === "teacher") {
        loadTeacherOverview();
    } else {
        loadStudentOverview();
    }
}

if (roleBtnStudent) {
    roleBtnStudent.addEventListener("click", () => setRole("student"));
}
if (roleBtnTeacher) {
    roleBtnTeacher.addEventListener("click", () => setRole("teacher"));
}
if (btnBackFromScheduler) {
    btnBackFromScheduler.addEventListener("click", () => showCanvasView(viewOverview));
}
if (btnBackFromTeacher) {
    btnBackFromTeacher.addEventListener("click", () => showCanvasView(viewTeacherOverview));
}

// PERSISTENT RIGHT CHATBOT PANE EXPAND
const workspaceShell = document.getElementById("workspace-shell");
const expandChatPaneBtn = document.getElementById("expand-chat-pane-btn");

function setChatbotCollapsed(collapsed) {
    if (!workspaceShell) return;
    workspaceShell.classList.toggle("chat-collapsed", collapsed);
}

function ensureChatbotVisible() {
    if (workspaceShell && workspaceShell.classList.contains("chat-collapsed")) {
        setChatbotCollapsed(false);
    }
}

if (expandChatPaneBtn) {
    expandChatPaneBtn.addEventListener("click", () => {
        if (!workspaceShell) return;
        const isExpanded = workspaceShell.classList.toggle("chat-expanded");
        const label = isExpanded ? "Thu nhỏ" : "Mở rộng";
        expandChatPaneBtn.setAttribute("title", label);
        expandChatPaneBtn.setAttribute("aria-label", label);
    });
}

// =========================================================================
// AI INTENT -> DYNAMIC LEFT CANVAS ORCHESTRATOR
// =========================================================================

async function handleAgentCanvasAction(message) {
    const q = (message || "").trim();
    const qLower = q.toLowerCase();

    // 1. Intent quay lại Overview
    if (/(quay\s*lại|về)\s*(trang\s*)?(tổng\s*quan|overview|trang\s*chủ)/i.test(qLower)) {
        showDefaultOverview();
        return;
    }

    if (currentRole === "student") {
        // 2. Intent Xếp lịch / Thời khóa biểu
        const isScheduleIntent = /(xếp|lập|tạo|đề\s*xuất|gợi\s*ý).*(lịch|thời\s*khóa\s*biểu|tkb)|thời\s*khóa\s*biểu.*\d{2}\s*(tín|tc)/i.test(qLower);
        if (isScheduleIntent) {
            const creditMatch = qLower.match(/(\d{2})\s*(?:tín\s*chỉ|tín|tc)/i);
            let credits = creditMatch ? parseInt(creditMatch[1], 10) : 18;
            if (Number.isNaN(credits) || credits < 15) credits = 15;
            if (credits > 25) credits = 25;

            const allowEarly = !/(không\s*(cho\s*phép\s*)?học\s*trước|chỉ\s*đúng\s*tiến\s*độ)/i.test(qLower);

            showCanvasView(viewScheduler);
            await generateSchedule({ targetCredits: credits, allowEarly });
        }
        return;
    }

    if (currentRole === "teacher") {
        // 3. Intent Xem tình hình lớp học phần / Phổ điểm / Sổ điểm / Nguy cơ SV
        const isClassIntent = /(lớp\s*học\s*phần|tình\s*hình\s*(các\s*)?lớp|sổ\s*điểm|phổ\s*điểm|bảng\s*điểm|cấm\s*thi|sinh\s*viên\s*(nguy\s*cơ|lưu\s*ý)|th\d{5}|cơ\s*sở\s*dữ\s*liệu|hệ\s*điều\s*hành|xác\s*suất)/i.test(qLower);
        if (isClassIntent) {
            if (!cachedTeacherClasses || cachedTeacherClasses.length === 0) {
                await fetchTeacherClassesList();
            }

            let matched = cachedTeacherClasses.find(c =>
                qLower.includes(c.class_code.toLowerCase()) ||
                qLower.includes(c.course_code.toLowerCase()) ||
                qLower.includes(c.course_name.toLowerCase())
            );

            if (!matched && cachedTeacherClasses.length > 0) {
                matched = cachedTeacherClasses[0];
            }

            if (matched) {
                await openTeacherClassDetail(matched.class_code, true);
            }
        }
    }
}



/* =========================================================
   CHATBOT CONTROLLER (STEP 4 AGENT HARNESS)
========================================================= */

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatSendBtn = document.getElementById("chat-send-btn");
const chatMessages = document.getElementById("chat-messages");

let chatSessionId = sessionStorage.getItem("chat_session_id");
if (!chatSessionId) {
    chatSessionId = "session_" + Math.random().toString(36).substring(2, 10);
    sessionStorage.setItem("chat_session_id", chatSessionId);
}

function appendUserMessage(text) {
    const row = document.createElement("div");
    row.className = "message-row user-row";
    row.innerHTML = `
        <div class="avatar">Bạn</div>
        <div class="message-bubble user-bubble">${escapeHtml(text)}</div>
    `;
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendBotPlaceholder() {
    const row = document.createElement("div");
    row.className = "message-row bot-row";
    row.innerHTML = `
        <div class="avatar"></div>
        <div class="message-bubble bot-bubble">
            <span class="typing-indicator" aria-label="Đang tra cứu dữ liệu">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-text">Đang tra cứu dữ liệu...</span>
            </span>
        </div>
    `;
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return row.querySelector(".message-bubble");
}

async function sendChatMessage(message, options = {}) {
    if (!message || !message.trim()) return;

    const { displayMessage = null, skipCanvasAction = false } = options;

    ensureChatbotVisible();
    appendUserMessage(displayMessage || message);
    chatInput.value = "";
    chatInput.disabled = true;
    chatSendBtn.disabled = true;

    const chatWrapper = document.querySelector(".chat-wrapper");
    if (chatWrapper) chatWrapper.classList.add("is-streaming");

    // Kích hoạt điều phối giao diện bên trái song song với luồng hội thoại Agent
    if (!skipCanvasAction) {
        handleAgentCanvasAction(message);
    }

    const botBubble = appendBotPlaceholder();
    let accumulatedText = "";

    try {
        const response = await fetch(`${API_BASE_URL}/chat/stream`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                session_id: chatSessionId,
                role: currentRole
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: Lỗi máy chủ`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");

        botBubble.innerHTML = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            accumulatedText += chunk;
            if (window.marked) {
                botBubble.innerHTML = marked.parse(accumulatedText);
                botBubble.querySelectorAll("table").forEach(tbl => {
                    if (!tbl.parentElement.classList.contains("chat-table-wrap")) {
                        const wrap = document.createElement("div");
                        wrap.className = "chat-table-wrap";
                        tbl.parentNode.insertBefore(wrap, tbl);
                        wrap.appendChild(tbl);
                    }
                });
            } else {
                botBubble.innerText = accumulatedText;
            }
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

    } catch (err) {
        console.error("Chat error:", err);
        botBubble.innerHTML = `<p style="color: #ef4444;">Không thể kết nối tới Trợ lý AI: ${escapeHtml(err.message)}. Vui lòng thử lại.</p>`;
    } finally {
        if (chatWrapper) chatWrapper.classList.remove("is-streaming");
        chatInput.disabled = false;
        chatSendBtn.disabled = false;
        chatInput.focus();
        chatMessages.scrollTop = chatMessages.scrollHeight;
        roleChatHistoryHtml[currentRole] = chatMessages.innerHTML;
    }
}

chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (query) {
        sendChatMessage(query);
    }
});

// Delegated click handler for dynamic Quick Prompt chips
if (quickPromptsList) {
    quickPromptsList.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip, .chip-btn");
        if (!btn) return;
        const query = btn.getAttribute("data-query");
        if (query === "__ANALYZE_SELECTED_STUDENT__") {
            const chatEmpty = document.getElementById("chatEmpty");
            if (chatEmpty) chatEmpty.style.display = "none";
            const targetId = activeDetailStudentId || lastSelectedStudentId;
            if (targetId) {
                triggerStudentAiAnalysis(targetId);
            } else {
                appendUserMessage("Phân tích sinh viên đang chọn");
                const hintBubble = appendBotPlaceholder();
                hintBubble.innerHTML = `<p>Thầy/Cô vui lòng bấm chọn một sinh viên trong <strong>Danh sách điểm lớp học phần</strong> trước, sau đó bấm <strong>Phân tích AI</strong> hoặc chọn lại gợi ý này nhé.</p>`;
                roleChatHistoryHtml[currentRole] = chatMessages.innerHTML;
            }
            return;
        }
        if (query) {
            const chatEmpty = document.getElementById("chatEmpty");
            if (chatEmpty) chatEmpty.style.display = "none";
            sendChatMessage(query);
        }
    });
}

// ==========================================
// DARK / LIGHT MODE CONTROLLER
// ==========================================
function initThemeToggle() {
    const themeBtnLight = document.getElementById("theme-btn-light");
    const themeBtnDark = document.getElementById("theme-btn-dark");
    if (!themeBtnLight && !themeBtnDark) return;

    function applyTheme(isDark) {
        if (isDark) {
            document.documentElement.classList.add("dark-mode");
            document.body.classList.add("dark-mode");
        } else {
            document.documentElement.classList.remove("dark-mode");
            document.body.classList.remove("dark-mode");
        }
        if (themeBtnLight) themeBtnLight.classList.toggle("active", !isDark);
        if (themeBtnDark) themeBtnDark.classList.toggle("active", isDark);
    }

    // 1. Initial State check
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
    applyTheme(isDark);

    // 2. Click Handlers
    if (themeBtnLight) {
        themeBtnLight.addEventListener("click", () => {
            applyTheme(false);
            localStorage.setItem("theme", "light");
        });
    }
    if (themeBtnDark) {
        themeBtnDark.addEventListener("click", () => {
            applyTheme(true);
            localStorage.setItem("theme", "dark");
        });
    }

    // 3. Listen for OS theme changes if user hasn't explicitly set a preference
    if (window.matchMedia) {
        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
            if (!localStorage.getItem("theme")) {
                applyTheme(e.matches);
            }
        });
    }
}

document.addEventListener(
    "DOMContentLoaded",
    () => {
        initThemeToggle();
        loadCurrentStudent().then(() => {
            if (currentRole === "student") {
                updateTopbarIdentity("student");
            }
        });
        initOverviewEventListeners();
        initTeacherEventListeners();
        setRole(currentRole, false);
    }
);

/* ==========================================================================
   HELPER & TEACHER GRADEBOOK CONTROLLER
   ========================================================================== */

function getGradeBadgeHtml(letter) {
    if (!letter) return '<span class="text-muted">--</span>';
    const clean = letter.toLowerCase().replace("+", "-plus");
    return `<span class="grade-badge ${clean}">${letter}</span>`;
}


let cachedTeacherClasses = [];
let currentGradebookClassCode = "";
let currentGradebookRecords = [];
let activeDetailStudentId = null;
let lastSelectedStudentId = null;

const DEFAULT_TP1_ITEMS = [
    { id: "tp1_attendance", name: "Điểm danh" },
    { id: "tp1_participation", name: "Phát biểu trên lớp" },
    { id: "tp1_homework", name: "Bài tập trên lớp" }
];

function getTp1ConfigStorageKey(classCode) {
    return `kltn_tp1_config_${classCode}`;
}

function getTp1ScoresStorageKey(classCode) {
    return `kltn_tp1_scores_${classCode}`;
}

function getTp1Config(classCode) {
    if (!classCode) return [...DEFAULT_TP1_ITEMS];
    try {
        const raw = localStorage.getItem(getTp1ConfigStorageKey(classCode));
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (e) {
        console.warn("Không thể đọc cấu hình TP1 từ localStorage:", e);
    }
    return DEFAULT_TP1_ITEMS.map(item => ({ ...item }));
}

function saveTp1Config(classCode, config) {
    if (!classCode) return;
    localStorage.setItem(getTp1ConfigStorageKey(classCode), JSON.stringify(config));
}

function getTp1StudentScoresMap(classCode) {
    if (!classCode) return {};
    try {
        const raw = localStorage.getItem(getTp1ScoresStorageKey(classCode));
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") return parsed;
        }
    } catch (e) {
        console.warn("Không thể đọc điểm thành phần TP1 từ localStorage:", e);
    }
    return {};
}

function saveTp1StudentScoresMap(classCode, map) {
    if (!classCode) return;
    localStorage.setItem(getTp1ScoresStorageKey(classCode), JSON.stringify(map));
}

function computeTp1Average(classCode, studentId, fallbackScore = null) {
    const config = getTp1Config(classCode);
    const scoresMap = getTp1StudentScoresMap(classCode);
    const hasLocalEntry = Object.prototype.hasOwnProperty.call(scoresMap, studentId);
    const studentScores = scoresMap[studentId] || {};

    const validValues = config
        .map(item => studentScores[item.id])
        .filter(v => v !== null && v !== undefined && v !== "" && !Number.isNaN(Number(v)))
        .map(Number);

    if (validValues.length === 0) {
        return hasLocalEntry ? null : fallbackScore;
    }

    const sum = validValues.reduce((acc, val) => acc + val, 0);
    return Math.round((sum / validValues.length) * 10) / 10;
}

function computeLetterGrade(score10) {
    if (score10 === null || score10 === undefined || Number.isNaN(Number(score10))) return null;
    const s = Number(score10);
    if (s >= 8.5) return "A";
    if (s >= 8.0) return "B+";
    if (s >= 7.0) return "B";
    if (s >= 6.5) return "C+";
    if (s >= 5.5) return "C";
    if (s >= 5.0) return "D+";
    if (s >= 4.0) return "D";
    return "F";
}

function syncRecordWithTp1(record, classCode) {
    const comps = record.components || {};
    const baseTp1 = record._baseTp1 !== undefined
        ? record._baseTp1
        : (comps.tp1?.score !== null && comps.tp1?.score !== undefined ? comps.tp1.score : null);
    record._baseTp1 = baseTp1;

    const newTp1 = computeTp1Average(classCode, record.student_id, baseTp1);
    if (!record.components) record.components = {};
    if (!record.components.tp1) record.components.tp1 = {};
    record.components.tp1.score = newTp1;

    const tp2 = comps.tp2?.score !== null && comps.tp2?.score !== undefined ? Number(comps.tp2.score) : null;
    const tp3 = comps.tp3?.score !== null && comps.tp3?.score !== undefined ? Number(comps.tp3.score) : null;

    if (newTp1 !== null && tp2 !== null && tp3 !== null) {
        const total = Math.round((0.1 * Number(newTp1) + 0.3 * tp2 + 0.6 * tp3) * 10) / 10;
        record.total_score_10 = total;
        record.letter_grade = computeLetterGrade(total);
    } else {
        record.total_score_10 = null;
        record.letter_grade = null;
    }
}

function renderGradebookTable() {
    const tbody = document.getElementById("gradebook-tbody");
    if (!tbody) return;

    if (!currentGradebookRecords || currentGradebookRecords.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">Lớp học phần hiện chưa có sinh viên đăng ký.</td></tr>`;
        return;
    }

    tbody.innerHTML = currentGradebookRecords.map((r, index) => {
        syncRecordWithTp1(r, currentGradebookClassCode);
        const comps = r.components || {};
        const tp1Score = comps.tp1?.score !== null && comps.tp1?.score !== undefined ? comps.tp1.score : null;
        const tp2Score = comps.tp2?.score !== null && comps.tp2?.score !== undefined ? comps.tp2.score : null;
        const tp3Score = comps.tp3?.score !== null && comps.tp3?.score !== undefined ? comps.tp3.score : null;

        return `
            <tr class="gradebook-row-clickable" data-student-id="${r.student_id}" title="Bấm để xem và nhập chi tiết đầu điểm TP1">
                <td class="text-center">${index + 1}</td>
                <td><strong>${r.student_id}</strong></td>
                <td>${r.student_name || '--'}</td>
                <td><small>${r.cohort || ''} ${r.major || ''}</small></td>
                <td class="text-center"><strong>${tp1Score !== null ? tp1Score : '<span class="text-muted">--</span>'}</strong></td>
                <td class="text-center"><strong>${tp2Score !== null ? tp2Score : '<span class="text-muted">--</span>'}</strong></td>
                <td class="text-center"><strong>${tp3Score !== null ? tp3Score : '<span class="text-muted">--</span>'}</strong></td>
                <td class="text-center"><strong>${r.total_score_10 !== null ? r.total_score_10 : '--'}</strong></td>
                <td class="text-center">${getGradeBadgeHtml(r.letter_grade)}</td>
            </tr>
        `;
    }).join("");
}

async function loadTeacherClasses() {
    const classSelect = document.getElementById("teacher-class-select");
    try {
        const response = await fetch(`${API_BASE_URL}/api/teacher/classes`);
        if (!response.ok) throw new Error("Không thể tải danh sách lớp học phần của giảng viên.");

        const data = await response.json();
        cachedTeacherClasses = data.classes || [];

        if (cachedTeacherClasses.length === 0) {
            classSelect.innerHTML = `<option value="">Giảng viên chưa được phân công lớp nào.</option>`;
            return;
        }

        classSelect.innerHTML = cachedTeacherClasses.map(c => `
            <option value="${c.class_code}">${c.class_code} - ${c.course_name} (Học kỳ: ${c.semester})</option>
        `).join("");

        // Tự động nạp lớp đầu tiên
        const firstClass = cachedTeacherClasses[0];
        loadClassGradebook(firstClass.class_code);

    } catch (error) {
        console.error("Lỗi khi tải lớp giảng viên:", error);
        classSelect.innerHTML = `<option value="">Lỗi: ${error.message}</option>`;
    }
}

async function loadClassGradebook(classCode) {
    if (!classCode) return;

    const classMeta = document.getElementById("teacher-class-meta");
    const statsGrid = document.getElementById("teacher-stats-grid");
    const distChart = document.getElementById("teacher-distribution-chart");
    const riskList = document.getElementById("teacher-risk-list");
    const tbody = document.getElementById("gradebook-tbody");

    // Tìm thông tin lớp trong cache
    const currentCls = cachedTeacherClasses.find(c => c.class_code === classCode);
    if (currentCls) {
        classMeta.innerHTML = `
            <span>Phòng: <strong>${currentCls.room || 'ND201'}</strong></span>
            <span>Lịch: <strong>${currentCls.schedule || 'T2(1-3)'}</strong></span>
            <span>Số TC: <strong>${currentCls.credits} TC</strong></span>
        `;
    }

    try {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center">Đang tải danh sách điểm lớp ${classCode}...</td></tr>`;

        const [gradesRes, statsRes] = await Promise.all([
            fetch(`${API_BASE_URL}/api/teacher/classes/${classCode}/grades`),
            fetch(`${API_BASE_URL}/api/teacher/classes/${classCode}/stats`)
        ]);

        if (!gradesRes.ok) throw new Error("Không thể tải danh sách điểm của lớp.");

        const gradesData = await gradesRes.json();
        const statsData = statsRes.ok ? await statsRes.json() : null;

        // 1. Cập nhật thống kê nhanh
        statsGrid.classList.remove("hidden");
        document.getElementById("t-stat-total").textContent = statsData?.total_students ?? gradesData.total_students;
        document.getElementById("t-stat-avg").textContent = statsData?.average_score_10 ? `${statsData.average_score_10}/10` : 'Đang học';
        document.getElementById("t-stat-pass-rate").textContent = statsData?.pass_rate_percentage !== undefined ? `${statsData.pass_rate_percentage}%` : '--';
        document.getElementById("t-stat-risk").textContent = statsData?.at_risk_students ? statsData.at_risk_students.length : 0;

        // 2. Render Biểu đồ phổ điểm chữ
        if (statsData && statsData.letter_distribution) {
            distChart.innerHTML = statsData.letter_distribution.map(item => {
                let barClass = 'bar-c';
                if (item.letter === 'A') barClass = 'bar-a';
                else if (item.letter === 'B+' || item.letter === 'B') barClass = 'bar-b';
                else if (item.letter === 'F') barClass = 'bar-f';

                return `
                    <div class="chart-bar-row">
                        <span class="chart-bar-label">${item.letter}</span>
                        <div class="chart-bar-track">
                            <div class="chart-bar-fill ${barClass}" style="width: ${item.percentage}%;"></div>
                        </div>
                        <span class="chart-bar-count">${item.count} SV (${item.percentage}%)</span>
                    </div>
                `;
            }).join("");
        } else {
            distChart.innerHTML = `<p class="text-muted">Chưa có dữ liệu phổ điểm.</p>`;
        }

        // 3. Render Danh sách sinh viên nguy cơ
        if (statsData && statsData.at_risk_students && statsData.at_risk_students.length > 0) {
            riskList.innerHTML = statsData.at_risk_students.map(r => `
                <div class="risk-item">
                    <div>
                        <strong>${r.student_name} (${r.student_id})</strong>
                        <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px;">
                            ${r.reason}
                        </div>
                    </div>
                    <span class="grade-badge f">Cảnh báo</span>
                </div>
            `).join("");
        } else {
            riskList.innerHTML = `<p class="text-muted" style="color: #10b981;">Toàn bộ sinh viên trong lớp đều có điểm thành phần an toàn!</p>`;
        }

        // 4. Render Bảng danh sách điểm (hỗ trợ chi tiết TP1)
        currentGradebookClassCode = classCode;
        currentGradebookRecords = gradesData.grades || [];
        renderGradebookTable();

        const configModal = document.getElementById("tp1-config-modal");
        if (configModal && !configModal.classList.contains("hidden")) {
            renderTp1ConfigPanel();
        }

    } catch (error) {
        console.error("Lỗi khi tải danh sách điểm:", error);
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted" style="color: #ef4444;">Không thể nạp dữ liệu: ${error.message}</td></tr>`;
    }
}

function renderTp1ConfigPanel() {
    const listEl = document.getElementById("tp1-config-list");
    if (!listEl) return;

    const config = getTp1Config(currentGradebookClassCode);
    if (config.length === 0) {
        listEl.innerHTML = `<p class="text-muted" style="margin: 0;">Chưa có đầu điểm nào. Hãy thêm đầu điểm mới bên dưới.</p>`;
        return;
    }

    listEl.innerHTML = config.map(item => `
        <div class="tp1-config-item" data-item-id="${item.id}">
            <input type="text" class="tp1-rename-input" value="${item.name.replace(/"/g, "&quot;")}" data-item-id="${item.id}" maxlength="60" />
            <button type="button" class="tp1-config-remove-btn" data-item-id="${item.id}">Xóa</button>
        </div>
    `).join("");
}

function openStudentDetailModal(studentId) {
    const modal = document.getElementById("student-detail-modal");
    if (!modal) return;

    const record = currentGradebookRecords.find(r => String(r.student_id) === String(studentId));
    if (!record) return;

    activeDetailStudentId = record.student_id;
    lastSelectedStudentId = record.student_id;
    syncRecordWithTp1(record, currentGradebookClassCode);

    document.getElementById("sd-modal-title").textContent = `${record.student_name || "Sinh viên"} (${record.student_id})`;
    document.getElementById("sd-modal-subtitle").textContent =
        `Lớp: ${currentGradebookClassCode} • ${record.cohort || ""} ${record.major || ""}`.trim();

    updateModalSummaryScores(record);

    const config = getTp1Config(currentGradebookClassCode);
    const scoresMap = getTp1StudentScoresMap(currentGradebookClassCode);
    const studentScores = scoresMap[record.student_id] || {};
    const itemsListEl = document.getElementById("sd-tp1-items-list");

    if (config.length === 0) {
        itemsListEl.innerHTML = `<p class="text-muted" style="margin: 0;">Chưa thiết lập đầu điểm thành phần TP1 cho lớp này.</p>`;
    } else {
        itemsListEl.innerHTML = config.map(item => {
            const val = studentScores[item.id] !== undefined && studentScores[item.id] !== null ? studentScores[item.id] : "";
            return `
                <div class="sd-tp1-item-row">
                    <label for="sd-input-${item.id}">${item.name}</label>
                    <div class="sd-input-clear-wrap">
                        <input id="sd-input-${item.id}" type="number" min="0" max="10" step="0.1"
                               class="sd-tp1-score-input" data-item-id="${item.id}" value="${val}" placeholder="--" />
                        <button type="button" class="sd-clear-btn" data-clear-item="${item.id}" title="Xóa điểm">&times;</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    modal.classList.remove("hidden");
}

function updateModalSummaryScores(record) {
    const comps = record.components || {};
    const tp1 = comps.tp1?.score ?? null;
    const tp2 = comps.tp2?.score ?? null;
    const tp3 = comps.tp3?.score ?? null;

    document.getElementById("sd-tp1-score").textContent = tp1 !== null ? tp1 : "--";
    const tp2Input = document.getElementById("sd-tp2-input");
    const tp3Input = document.getElementById("sd-tp3-input");
    if (tp2Input && document.activeElement !== tp2Input) {
        tp2Input.value = tp2 !== null ? tp2 : "";
    }
    if (tp3Input && document.activeElement !== tp3Input) {
        tp3Input.value = tp3 !== null ? tp3 : "";
    }
    const totalText = record.total_score_10 !== null && record.total_score_10 !== undefined
        ? `${record.total_score_10}${record.letter_grade ? ` (${record.letter_grade})` : ""}`
        : "--";
    document.getElementById("sd-total-score").textContent = totalText;
}

function setSaveStatus(message, type = "info") {
    const statusEl = document.getElementById("sd-save-status");
    if (!statusEl) return;
    if (!message) {
        statusEl.textContent = "";
        statusEl.className = "sd-save-status hidden";
        return;
    }
    statusEl.textContent = message;
    statusEl.className = `sd-save-status ${type}`;
}

function buildStudentAnalysisPrompt(record, classCode) {
    const cls = cachedTeacherClasses.find(c => c.class_code === classCode);
    const courseLabel = cls ? `${cls.course_name} (${classCode})` : classCode;
    const comps = record.components || {};
    const tp1 = comps.tp1?.score ?? "Chưa có";
    const tp2 = comps.tp2?.score ?? "Chưa có";
    const tp3 = comps.tp3?.score ?? "Chưa có";
    const total10 = record.total_score_10 ?? "Chưa có";
    const letter = record.letter_grade ?? "Chưa có";

    const tp1Config = getTp1Config(classCode);
    const scoresMap = getTp1StudentScoresMap(classCode);
    const studentTp1Scores = scoresMap[record.student_id] || {};
    const tp1Details = tp1Config.length > 0
        ? tp1Config.map(item => {
            const val = studentTp1Scores[item.id];
            const scoreStr = (val !== undefined && val !== null && val !== "") ? `${val}/10` : "Chưa nhập";
            return `- ${item.name}: ${scoreStr}`;
        }).join("\n")
        : "- Chưa chia đầu điểm nhỏ";

    const statusNote = (typeof tp1 === "number" && tp1 < 5.0)
        ? "Nguy cơ cấm thi (TP1 < 5.0)"
        : (record.status || "Đang theo học");

    return `Hãy đóng vai Cố vấn học vụ hỗ trợ giảng viên, phân tích chi tiết tình hình học tập của sinh viên dưới đây và xuất báo cáo ngắn gọn, thực tế bằng tiếng Việt:

Thông tin sinh viên:
- Họ và tên: ${record.student_name || "--"} (MSSV: ${record.student_id})
- Lớp học phần: ${courseLabel}
- Khóa/Ngành: ${record.cohort || ""} ${record.major || ""}
- Trạng thái: ${statusNote}

Bảng điểm chi tiết:
- Điểm chuyên cần (TP1 - 10%): ${tp1}
  Các đầu điểm thành phần trong TP1:
${tp1Details}
- Điểm giữa kỳ (TP2 - 30%): ${tp2}
- Điểm cuối kỳ (TP3 - 60%): ${tp3}
- Điểm tổng kết hệ 10: ${total10} | Điểm chữ: ${letter}

Yêu cầu trình bày báo cáo theo đúng 3 mục rõ ràng:
1. **Đánh giá điểm mạnh / điểm yếu:** Đối chiếu sự chênh lệch giữa các hoạt động trong TP1 và điểm thi (TP2, TP3).
2. **Nhận định nguyên nhân khả dĩ:** Chỉ ra lỗ hổng kỹ năng hoặc thói quen học tập tương ứng.
3. **Gợi ý hướng khắc phục cụ thể:** Đề xuất hành động thiết thực cho cả giảng viên và sinh viên ở giai đoạn tiếp theo.`;
}

function triggerStudentAiAnalysis(studentId) {
    const record = currentGradebookRecords.find(r => String(r.student_id) === String(studentId));
    if (!record) return;

    syncRecordWithTp1(record, currentGradebookClassCode);
    const prompt = buildStudentAnalysisPrompt(record, currentGradebookClassCode);
    const displayMessage = `Phân tích điểm mạnh/yếu & đề xuất khắc phục cho SV ${record.student_name || ""} (${record.student_id}) - lớp ${currentGradebookClassCode}`;

    closeStudentDetailModal();

    const chatEmpty = document.getElementById("chatEmpty");
    if (chatEmpty) chatEmpty.style.display = "none";

    sendChatMessage(prompt, { displayMessage, skipCanvasAction: true });
}

function closeStudentDetailModal() {
    const modal = document.getElementById("student-detail-modal");
    if (modal) modal.classList.add("hidden");
    setSaveStatus("");
    activeDetailStudentId = null;
}

function initTeacherEventListeners() {
    // Chọn lớp học phần giảng viên
    const classSelect = document.getElementById("teacher-class-select");
    if (classSelect) {
        classSelect.addEventListener("change", (e) => {
            loadClassGradebook(e.target.value);
        });
    }

    // Nút làm mới sổ điểm
    const refreshBtn = document.getElementById("refresh-gradebook-btn");
    if (refreshBtn) {
        refreshBtn.addEventListener("click", () => {
            const classCode = document.getElementById("teacher-class-select").value;
            if (classCode) loadClassGradebook(classCode);
        });
    }

    // Mở / đóng modal thiết lập đầu điểm TP1
    const tp1ConfigBtn = document.getElementById("tp1-config-btn");
    const tp1ConfigModal = document.getElementById("tp1-config-modal");
    const tp1ConfigCloseBtn = document.getElementById("tp1-config-close-btn");
    const tp1ConfigDoneBtn = document.getElementById("tp1-config-done-btn");

    const closeTp1ConfigModal = () => {
        if (tp1ConfigModal) tp1ConfigModal.classList.add("hidden");
    };

    if (tp1ConfigBtn && tp1ConfigModal) {
        tp1ConfigBtn.addEventListener("click", () => {
            renderTp1ConfigPanel();
            tp1ConfigModal.classList.remove("hidden");
        });
    }
    if (tp1ConfigCloseBtn) tp1ConfigCloseBtn.addEventListener("click", closeTp1ConfigModal);
    if (tp1ConfigDoneBtn) tp1ConfigDoneBtn.addEventListener("click", closeTp1ConfigModal);
    if (tp1ConfigModal) {
        tp1ConfigModal.addEventListener("click", (e) => {
            if (e.target === tp1ConfigModal) closeTp1ConfigModal();
        });
    }

    // Thêm đầu điểm TP1 mới
    const addItemBtn = document.getElementById("tp1-add-item-btn");
    const newItemInput = document.getElementById("tp1-new-item-input");
    const handleAddTp1Item = () => {
        if (!newItemInput || !currentGradebookClassCode) return;
        const name = newItemInput.value.trim();
        if (!name) return;
        const config = getTp1Config(currentGradebookClassCode);
        config.push({ id: `tp1_${Date.now()}`, name });
        saveTp1Config(currentGradebookClassCode, config);
        newItemInput.value = "";
        renderTp1ConfigPanel();
        renderGradebookTable();
    };
    if (addItemBtn) addItemBtn.addEventListener("click", handleAddTp1Item);
    if (newItemInput) {
        newItemInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                handleAddTp1Item();
            }
        });
    }

    // Đổi tên / xóa đầu điểm TP1 (event delegation)
    const tp1ConfigList = document.getElementById("tp1-config-list");
    if (tp1ConfigList) {
        tp1ConfigList.addEventListener("input", (e) => {
            if (!e.target.classList.contains("tp1-rename-input")) return;
            const itemId = e.target.dataset.itemId;
            const config = getTp1Config(currentGradebookClassCode);
            const target = config.find(c => c.id === itemId);
            if (target) {
                target.name = e.target.value.trim() || target.name;
                saveTp1Config(currentGradebookClassCode, config);
            }
        });

        tp1ConfigList.addEventListener("click", (e) => {
            if (!e.target.classList.contains("tp1-config-remove-btn")) return;
            const itemId = e.target.dataset.itemId;
            const config = getTp1Config(currentGradebookClassCode).filter(c => c.id !== itemId);
            saveTp1Config(currentGradebookClassCode, config);
            renderTp1ConfigPanel();
            renderGradebookTable();
        });
    }

    // Bấm vào dòng sinh viên để mở chi tiết TP1
    const gradebookTbody = document.getElementById("gradebook-tbody");
    if (gradebookTbody) {
        gradebookTbody.addEventListener("click", (e) => {
            const row = e.target.closest("tr[data-student-id]");
            if (!row) return;
            openStudentDetailModal(row.dataset.studentId);
        });
    }

    // Nhập điểm thành phần TP1 trong modal -> tự động tính lại TP1 và đồng bộ bảng
    const sdItemsList = document.getElementById("sd-tp1-items-list");
    if (sdItemsList) {
        sdItemsList.addEventListener("input", (e) => {
            if (!e.target.classList.contains("sd-tp1-score-input") || !activeDetailStudentId) return;
            const itemId = e.target.dataset.itemId;
            let rawVal = e.target.value;

            const scoresMap = getTp1StudentScoresMap(currentGradebookClassCode);
            if (!scoresMap[activeDetailStudentId]) scoresMap[activeDetailStudentId] = {};

            if (rawVal === "") {
                delete scoresMap[activeDetailStudentId][itemId];
            } else {
                let num = Number(rawVal);
                if (Number.isNaN(num)) return;
                if (num < 0) num = 0;
                if (num > 10) num = 10;
                scoresMap[activeDetailStudentId][itemId] = num;
            }

            saveTp1StudentScoresMap(currentGradebookClassCode, scoresMap);
            renderGradebookTable();

            const record = currentGradebookRecords.find(r => String(r.student_id) === String(activeDetailStudentId));
            if (record) updateModalSummaryScores(record);
        });
    }

    // Nhập điểm TP2 / TP3 trong modal
    const bindComponentInput = (inputId, compKey) => {
        const el = document.getElementById(inputId);
        if (!el) return;
        el.addEventListener("input", () => {
            if (!activeDetailStudentId) return;
            const record = currentGradebookRecords.find(r => String(r.student_id) === String(activeDetailStudentId));
            if (!record) return;
            if (!record.components) record.components = {};
            if (!record.components[compKey]) record.components[compKey] = {};

            if (el.value === "") {
                record.components[compKey].score = null;
            } else {
                let num = Number(el.value);
                if (Number.isNaN(num)) return;
                if (num < 0) num = 0;
                if (num > 10) num = 10;
                record.components[compKey].score = num;
            }
            renderGradebookTable();
            updateModalSummaryScores(record);
        });
    };
    bindComponentInput("sd-tp2-input", "tp2");
    bindComponentInput("sd-tp3-input", "tp3");

    // Nút xóa nhanh điểm thành phần TP1 (×)
    if (sdItemsList) {
        sdItemsList.addEventListener("click", (e) => {
            const clearBtn = e.target.closest(".sd-clear-btn[data-clear-item]");
            if (!clearBtn || !activeDetailStudentId) return;
            const itemId = clearBtn.dataset.clearItem;
            const inputEl = sdItemsList.querySelector(`.sd-tp1-score-input[data-item-id="${itemId}"]`);
            if (inputEl) {
                inputEl.value = "";
                inputEl.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }

    // Nút xóa nhanh điểm TP2 / TP3 (×)
    const sdModalEl = document.getElementById("student-detail-modal");
    if (sdModalEl) {
        sdModalEl.addEventListener("click", (e) => {
            const clearBtn = e.target.closest(".sd-clear-btn[data-clear-target]");
            if (!clearBtn) return;
            const targetInput = document.getElementById(clearBtn.dataset.clearTarget);
            if (targetInput) {
                targetInput.value = "";
                targetInput.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }

    // Lưu điểm lên backend qua POST /api/teacher/grades/update
    const saveGradesBtn = document.getElementById("sd-save-grades-btn");
    if (saveGradesBtn) {
        saveGradesBtn.addEventListener("click", async () => {
            if (!activeDetailStudentId || !currentGradebookClassCode) return;
            const record = currentGradebookRecords.find(r => String(r.student_id) === String(activeDetailStudentId));
            if (!record) return;

            const currentCls = cachedTeacherClasses.find(c => c.class_code === currentGradebookClassCode);
            const courseCode = record.course_code || currentCls?.course_code || "";
            const comps = record.components || {};
            const keysToUpdate = ["tp1", "tp2", "tp3"];

            saveGradesBtn.disabled = true;
            saveGradesBtn.textContent = "Đang lưu...";
            setSaveStatus("Đang đồng bộ điểm với hệ thống...", "info");

            try {
                for (const key of keysToUpdate) {
                    const rawScore = comps[key]?.score;
                    const scoreVal = (rawScore !== null && rawScore !== undefined && !Number.isNaN(Number(rawScore)))
                        ? Number(rawScore)
                        : null;
                    const res = await fetch(`${API_BASE_URL}/api/teacher/grades/update`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            student_id: String(record.student_id),
                            course_code: courseCode,
                            component_key: key,
                            score: scoreVal,
                            class_code: currentGradebookClassCode
                        })
                    });
                    if (!res.ok) {
                        const errData = await res.json().catch(() => ({}));
                        throw new Error(errData.detail || `Lỗi HTTP ${res.status}`);
                    }
                }

                await loadClassGradebook(currentGradebookClassCode);
                const refreshed = currentGradebookRecords.find(r => String(r.student_id) === String(activeDetailStudentId));
                if (refreshed) updateModalSummaryScores(refreshed);
                setSaveStatus("Đã lưu điểm và đồng bộ bảng điểm thành công.", "success");
            } catch (error) {
                console.error("Lỗi khi lưu điểm:", error);
                setSaveStatus(`Không thể đồng bộ lên server (${error.message}). Điểm vẫn được giữ tạm trên trình duyệt.`, "error");
            } finally {
                saveGradesBtn.disabled = false;
                saveGradesBtn.textContent = "Lưu điểm";
            }
        });
    }

    // Phân tích AI cho sinh viên đang mở trong modal
    const analyzeAiBtn = document.getElementById("sd-analyze-ai-btn");
    if (analyzeAiBtn) {
        analyzeAiBtn.addEventListener("click", () => {
            if (!activeDetailStudentId) return;
            triggerStudentAiAnalysis(activeDetailStudentId);
        });
    }

    // Đóng modal chi tiết sinh viên
    const sdModal = document.getElementById("student-detail-modal");
    const sdCloseBtn = document.getElementById("sd-modal-close-btn");
    const sdDoneBtn = document.getElementById("sd-modal-done-btn");
    if (sdCloseBtn) sdCloseBtn.addEventListener("click", closeStudentDetailModal);
    if (sdDoneBtn) sdDoneBtn.addEventListener("click", closeStudentDetailModal);
    if (sdModal) {
        sdModal.addEventListener("click", (e) => {
            if (e.target === sdModal) closeStudentDetailModal();
        });
    }
}



/* ==========================================================================
   STUDENT OVERVIEW CONTROLLER
   ========================================================================== */

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text ?? "";
    return div.innerHTML;
}

function getStudentInitials(name) {
    if (!name) return "SV";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatComponentScore(score) {
    return score !== null && score !== undefined ? score : "--";
}

function renderOverviewInProgressCourses(courses) {
    const container = document.getElementById("ov-inprogress-list");
    if (!container) return;

    if (!courses || courses.length === 0) {
        container.innerHTML = `<p class="text-muted">Hiện chưa có học phần nào đang theo học trong kỳ này.</p>`;
        return;
    }

    container.innerHTML = courses.map(course => {
        const comps = course.components || {};
        const tp1 = comps.tp1?.score;
        const tp2 = comps.tp2?.score;
        const tp1Warn = tp1 !== null && tp1 !== undefined && tp1 < 5.0;
        const tp2Warn = tp2 !== null && tp2 !== undefined && tp2 < 4.0;
        const code = escapeHtml(course.course_code);
        const name = escapeHtml(course.course_name);
        const prompt = `Môn ${course.course_name} (${course.course_code}) mình cần thi cuối kỳ bao nhiêu điểm để đạt A và B+?`;

        return `
            <div class="ov-course-item">
                <div class="ov-course-top">
                    <div class="ov-course-title">
                        <span class="ov-course-code">${code}</span>
                        <span>${name}</span>
                    </div>
                    <span class="ov-course-credits">${course.credits || 0} TC</span>
                </div>
                <div class="ov-course-bottom">
                    <div class="ov-scores-pills">
                        <span class="ov-score-pill ${tp1Warn ? "warn" : ""}">
                            Chuyên cần: <strong>${formatComponentScore(tp1)}</strong>
                        </span>
                        <span class="ov-score-pill ${tp2Warn ? "warn" : ""}">
                            Giữa kỳ: <strong>${formatComponentScore(tp2)}</strong>
                        </span>
                    </div>
                    <button class="ov-ask-course-btn" type="button" data-ai-prompt="${escapeHtml(prompt)}">
                        Hỏi AI điểm thi
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function renderOverviewWarnings(warningData) {
    const container = document.getElementById("ov-warnings-list");
    const badgeEl = document.getElementById("ov-academic-badge");
    if (!container) return;

    const warnings = warningData?.warnings || [];

    if (badgeEl) {
        if (warnings.length === 0) {
            badgeEl.className = "status-badge normal";
            badgeEl.textContent = "Học lực ổn định";
        } else {
            badgeEl.className = "status-badge danger";
            badgeEl.textContent = `${warnings.length} cảnh báo cần lưu ý`;
        }
    }

    if (warnings.length === 0) {
        container.innerHTML = `
            <div class="ov-safe-banner">
                <strong>An toàn học vụ:</strong> Điểm chuyên cần, điểm giữa kỳ và GPA hiện tại đều đang ở ngưỡng tốt. Chưa phát hiện nguy cơ cấm thi hay cảnh báo học tập.
            </div>
        `;
        return;
    }

    container.innerHTML = warnings.map(w => {
        const prompt = w.course_code
            ? `Mình đang bị cảnh báo ở môn ${w.course_name} (${w.course_code}): "${w.message}". Tư vấn giúp mình cách xử lý theo quy chế.`
            : `Tư vấn giúp mình cách cải thiện GPA khi đang có cảnh báo: "${w.message}".`;

        return `
            <div class="alert-box ${w.severity === "danger" ? "danger" : "warning"}">
                <div style="flex: 1;">
                    <strong>${w.course_code ? `[${escapeHtml(w.course_code)}] ${escapeHtml(w.course_name)}` : "Cảnh báo GPA tích lũy"}</strong>
                    <div style="margin-top: 4px;">${escapeHtml(w.message)}</div>
                    <button class="ov-ask-course-btn" style="margin-top: 8px;" type="button" data-ai-prompt="${escapeHtml(prompt)}">
                        Hỏi AI hướng xử lý
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function renderOverviewHistory(failedCourses, completedCourses) {
    const container = document.getElementById("ov-history-list");
    if (!container) return;

    const failed = failedCourses || [];
    const completed = completedCourses || [];

    if (failed.length === 0 && completed.length === 0) {
        container.innerHTML = `<p class="text-muted">Chưa có dữ liệu môn học đã kết thúc.</p>`;
        return;
    }

    const failedHtml = failed.map(c => `
        <div class="ov-history-row is-failed">
            <div class="ov-history-info">
                <strong>${escapeHtml(c.course_code)} · ${escapeHtml(c.course_name)}</strong>
                <small>Kỳ ${c.semester || "--"} · ${c.credits || 0} TC · Cần đăng ký học lại</small>
            </div>
            <div class="ov-history-score">
                <span>${c.total_score_10 ?? "--"}</span>
                ${getGradeBadgeHtml(c.letter_grade || "F")}
            </div>
        </div>
    `).join("");

    const completedHtml = completed.slice(0, 6).map(c => `
        <div class="ov-history-row">
            <div class="ov-history-info">
                <strong>${escapeHtml(c.course_code)} · ${escapeHtml(c.course_name)}</strong>
                <small>Kỳ ${c.semester || "--"} · ${c.credits || 0} TC</small>
            </div>
            <div class="ov-history-score">
                <span>${c.total_score_10 ?? "--"}</span>
                ${getGradeBadgeHtml(c.letter_grade)}
            </div>
        </div>
    `).join("");

    container.innerHTML = failedHtml + completedHtml;
}

async function loadStudentOverview() {
    const nameEl = document.getElementById("ov-student-name");
    const subEl = document.getElementById("ov-student-sub");
    const avatarEl = document.getElementById("ov-avatar");

    try {
        const [meRes, gradesRes, warningRes] = await Promise.all([
            fetch(`${API_BASE_URL}/me`),
            fetch(`${API_BASE_URL}/api/student/grades`),
            fetch(`${API_BASE_URL}/api/student/academic-warning`),
        ]);

        const me = meRes.ok ? await meRes.json() : null;
        const grades = gradesRes.ok ? await gradesRes.json() : null;
        const warnings = warningRes.ok ? await warningRes.json() : null;

        if (me) {
            if (nameEl) nameEl.textContent = me.name || "Sinh viên";
            if (avatarEl) avatarEl.textContent = getStudentInitials(me.name);
            if (subEl) {
                subEl.textContent = `MSSV: ${me.student_id || "--"} · Ngành: ${me.major || "--"} · Học kỳ ${me.current_semester || "--"}`;
            }
        }

        if (grades) {
            const gpa4El = document.getElementById("ov-gpa-4");
            const gpa10El = document.getElementById("ov-gpa-10");
            const passedCreditsEl = document.getElementById("ov-passed-credits");
            const creditsSubEl = document.getElementById("ov-credits-sub");
            const inProgressCountEl = document.getElementById("ov-inprogress-count");
            const inProgressSubEl = document.getElementById("ov-inprogress-sub");

            const inProgress = grades.in_progress_courses || [];
            const completed = grades.completed_courses || [];
            const failed = grades.failed_courses || [];
            const currentCredits = inProgress.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);

            if (gpa4El) gpa4El.textContent = Number(grades.cumulative_gpa_4 || 0).toFixed(2);
            if (gpa10El) gpa10El.textContent = `Hệ 10: ${Number(grades.cumulative_gpa_10 || 0).toFixed(2)}`;
            if (passedCreditsEl) passedCreditsEl.textContent = grades.passed_credits ?? 0;
            if (creditsSubEl) {
                creditsSubEl.textContent = `${completed.length} môn đã đạt · ${failed.length} môn cần học lại`;
            }
            if (inProgressCountEl) inProgressCountEl.textContent = inProgress.length;
            if (inProgressSubEl) {
                inProgressSubEl.textContent = `Tổng ${currentCredits} TC đang theo học`;
            }

            renderOverviewInProgressCourses(inProgress);
            renderOverviewHistory(failed, completed);
        }

        if (warnings) {
            renderOverviewWarnings(warnings);
        }
    } catch (error) {
        console.error("Lỗi khi tải trang Overview:", error);
        if (nameEl) nameEl.textContent = "Không tải được hồ sơ sinh viên";
    }
}

function initOverviewEventListeners() {
    const askSummaryBtn = document.getElementById("ov-ask-summary-btn");
    if (askSummaryBtn) {
        askSummaryBtn.addEventListener("click", () => {
            sendChatMessage("Hãy đánh giá tổng quan tình hình học tập hiện tại, các môn đang học kỳ này và tư vấn kế hoạch cho mình.");
        });
    }

    const refreshBtn = document.getElementById("ov-refresh-btn");
    if (refreshBtn) {
        refreshBtn.addEventListener("click", () => {
            loadStudentOverview();
        });
    }

    const overviewView = document.getElementById("view-overview");
    if (overviewView) {
        overviewView.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ai-prompt]");
            if (!btn) return;
            const prompt = btn.getAttribute("data-ai-prompt");
            if (prompt) {
                sendChatMessage(prompt);
            }
        });
    }

    // Teacher Overview buttons
    const tAskSummaryBtn = document.getElementById("t-ov-ask-summary-btn");
    if (tAskSummaryBtn) {
        tAskSummaryBtn.addEventListener("click", () => {
            sendChatMessage("Cho mình xem tổng hợp tình hình các lớp học phần đang giảng dạy và danh sách sinh viên cần lưu ý.");
        });
    }

    const tRefreshBtn = document.getElementById("t-ov-refresh-btn");
    if (tRefreshBtn) {
        tRefreshBtn.addEventListener("click", () => {
            loadTeacherOverview();
        });
    }

    const teacherOverviewView = document.getElementById("view-teacher-overview");
    if (teacherOverviewView) {
        teacherOverviewView.addEventListener("click", (e) => {
            const aiBtn = e.target.closest("[data-teacher-ai-prompt]");
            if (aiBtn) {
                const prompt = aiBtn.getAttribute("data-teacher-ai-prompt");
                if (prompt) sendChatMessage(prompt);
                return;
            }

            const detailBtn = e.target.closest("[data-open-class]");
            if (detailBtn) {
                const classCode = detailBtn.getAttribute("data-open-class");
                if (classCode) openTeacherClassDetail(classCode, false);
            }
        });
    }
}

/* ==========================================================================
   TEACHER OVERVIEW & DETAIL HELPERS
   ========================================================================== */

async function fetchTeacherClassesList() {
    const response = await fetch(`${API_BASE_URL}/api/teacher/classes`);
    if (!response.ok) throw new Error("Không thể tải danh sách lớp học phần của giảng viên.");
    const data = await response.json();
    cachedTeacherClasses = data.classes || [];

    const classSelect = document.getElementById("teacher-class-select");
    if (classSelect) {
        if (cachedTeacherClasses.length === 0) {
            classSelect.innerHTML = `<option value="">Giảng viên chưa được phân công lớp nào.</option>`;
        } else {
            classSelect.innerHTML = cachedTeacherClasses.map(c => `
                <option value="${escapeHtml(c.class_code)}">${escapeHtml(c.class_code)} - ${escapeHtml(c.course_name)} (Học kỳ: ${escapeHtml(c.semester)})</option>
            `).join("");
        }
    }
    return cachedTeacherClasses;
}

async function openTeacherClassDetail(classCode, fromAgent = true) {
    if (!cachedTeacherClasses || cachedTeacherClasses.length === 0) {
        await fetchTeacherClassesList();
    }

    const classSelect = document.getElementById("teacher-class-select");
    if (classSelect) {
        classSelect.value = classCode;
    }

    const cls = cachedTeacherClasses.find(c => c.class_code === classCode);
    const badge = document.getElementById("teacher-agent-badge");
    if (badge) {
        badge.textContent = fromAgent
            ? `Agent AI hiển thị chi tiết lớp ${cls ? `${cls.class_code} - ${cls.course_name}` : classCode}`
            : `Chi tiết lớp ${cls ? `${cls.class_code} - ${cls.course_name}` : classCode}`;
    }

    showCanvasView(viewTeacher);
    await loadClassGradebook(classCode);
}

async function loadTeacherOverview() {
    const classesContainer = document.getElementById("t-ov-classes-list");
    const risksContainer = document.getElementById("t-ov-risks-list");
    const badgeEl = document.getElementById("t-ov-badge");

    try {
        const classes = await fetchTeacherClassesList();
        const statsList = await Promise.all(
            classes.map(async (c) => {
                try {
                    const res = await fetch(`${API_BASE_URL}/api/teacher/classes/${c.class_code}/stats`);
                    return res.ok ? await res.json() : null;
                } catch {
                    return null;
                }
            })
        );

        let totalStudents = 0;
        const aggregatedRisks = [];

        classes.forEach((c, idx) => {
            totalStudents += Number(c.total_students || 0);
            const st = statsList[idx];
            if (st && Array.isArray(st.at_risk_students)) {
                st.at_risk_students.forEach(r => {
                    aggregatedRisks.push({
                        ...r,
                        class_code: c.class_code,
                        course_name: c.course_name,
                    });
                });
            }
        });

        const classCountEl = document.getElementById("t-ov-class-count");
        const studentCountEl = document.getElementById("t-ov-student-count");
        const riskCountEl = document.getElementById("t-ov-risk-count");

        if (classCountEl) classCountEl.textContent = classes.length;
        if (studentCountEl) studentCountEl.textContent = totalStudents;
        if (riskCountEl) riskCountEl.textContent = aggregatedRisks.length;

        if (badgeEl) {
            if (aggregatedRisks.length > 0) {
                badgeEl.className = "status-badge danger";
                badgeEl.textContent = `${aggregatedRisks.length} SV cần lưu ý`;
            } else {
                badgeEl.className = "status-badge normal";
                badgeEl.textContent = "Tình hình lớp ổn định";
            }
        }

        if (classesContainer) {
            if (classes.length === 0) {
                classesContainer.innerHTML = `<p class="text-muted">Chưa có lớp học phần được phân công.</p>`;
            } else {
                classesContainer.innerHTML = classes.map((c, idx) => {
                    const st = statsList[idx];
                    const riskCnt = st?.at_risk_students ? st.at_risk_students.length : 0;
                    const avgText = st?.average_score_10 ? `TB: ${st.average_score_10}/10` : "Đang học";
                    const aiPrompt = `Xem tình hình chi tiết, phổ điểm và sinh viên cần lưu ý của lớp ${c.course_name} (${c.class_code})`;

                    return `
                        <div class="ov-course-item">
                            <div class="ov-course-top">
                                <div class="ov-course-title">
                                    <span class="ov-course-code">${escapeHtml(c.class_code)}</span>
                                    <span>${escapeHtml(c.course_name)}</span>
                                </div>
                                <span class="ov-course-credits">${c.total_students} SV · ${c.credits} TC</span>
                            </div>
                            <div class="ov-course-bottom">
                                <div class="ov-scores-pills">
                                    <span class="ov-score-pill">Lịch: <strong>${escapeHtml(c.schedule)}</strong> · ${escapeHtml(c.room)}</span>
                                    <span class="ov-score-pill">${escapeHtml(avgText)}</span>
                                    ${riskCnt > 0 ? `<span class="ov-score-pill warn">Nguy cơ: <strong>${riskCnt} SV</strong></span>` : ""}
                                </div>
                                <div class="ov-class-actions">
                                    <button class="ov-open-detail-btn" type="button" data-open-class="${escapeHtml(c.class_code)}">
                                        Xem sổ điểm
                                    </button>
                                    <button class="ov-ask-course-btn" type="button" data-teacher-ai-prompt="${escapeHtml(aiPrompt)}">
                                        Hỏi AI
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join("");
            }
        }

        if (risksContainer) {
            if (aggregatedRisks.length === 0) {
                risksContainer.innerHTML = `
                    <div class="ov-safe-banner">
                        Tất cả các lớp học phần hiện tại không có sinh viên vi phạm ngưỡng chuyên cần hay điểm giữa kỳ báo động.
                    </div>
                `;
            } else {
                risksContainer.innerHTML = aggregatedRisks.map(r => {
                    const prompt = `Sinh viên ${r.student_name} (${r.student_id}) ở lớp ${r.class_code} đang có vấn đề: ${r.reason}. Cho mình chi tiết tình hình lớp ${r.class_code} và gợi ý nhắc nhở.`;
                    return `
                        <div class="risk-item">
                            <div>
                                <strong>${escapeHtml(r.student_name)} (${escapeHtml(r.student_id)})</strong>
                                <div style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 2px;">
                                    Lớp ${escapeHtml(r.class_code)} · ${escapeHtml(r.reason)}
                                </div>
                            </div>
                            <button class="ov-ask-course-btn" type="button" data-teacher-ai-prompt="${escapeHtml(prompt)}">
                                Chi tiết
                            </button>
                        </div>
                    `;
                }).join("");
            }
        }
    } catch (error) {
        console.error("Lỗi khi tải Tổng quan Giảng viên:", error);
        if (classesContainer) {
            classesContainer.innerHTML = `<p class="text-muted" style="color: #ef4444;">Không thể tải dữ liệu giảng viên: ${escapeHtml(error.message)}</p>`;
        }
    }
}
