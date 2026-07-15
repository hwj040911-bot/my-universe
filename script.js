// 统一管理应用版本和 localStorage 键名，避免在代码里反复写字符串
const DATA_VERSION = 1;
const STORAGE_KEYS = {
  dataVersion: "lifeDashboardDataVersion",
  todos: "lifeDashboardTodos",
  note: "lifeDashboardNote",
  countdown: "lifeDashboardCountdown",
  theme: "lifeDashboardTheme",
  pomodoroRecords: "lifeDashboardPomodoroRecords",
  strictPomodoroSession: "lifeDashboardStrictPomodoroSession",
  notificationAsked: "lifeDashboardNotificationAsked",
  habits: "lifeDashboardHabits",
  weeklyStats: "lifeDashboardWeeklyStats",
  dailyHistory: "lifeDashboardDailyHistory",
  layoutSettings: "lifeDashboardLayoutSettings"
};

const MODULE_CONFIG = [
  { key: "todos", label: "今日待办", selector: ".todo-panel" },
  { key: "pomodoro", label: "番茄钟", selector: ".timer-panel" },
  { key: "notes", label: "快速便签", selector: ".notes-panel" },
  { key: "countdown", label: "日期倒计时", selector: ".countdown-panel" },
  { key: "habits", label: "习惯打卡", selector: ".habits-panel" },
  { key: "review", label: "今日复盘", selector: ".review-panel" },
  { key: "weekly", label: "本周概览", selector: ".weekly-panel" },
  { key: "calendar", label: "日历与历史记录", selector: ".calendar-panel" },
  { key: "monthly", label: "月度总结", selector: ".monthly-panel" },
  { key: "data", label: "数据管理", selector: ".data-panel" }
];
const DEFAULT_LAYOUT_SETTINGS = {
  order: MODULE_CONFIG.map((module) => module.key),
  hidden: [],
  collapsed: [],
  introSeen: false
};

// 获取页面上的元素，后面操作页面时会反复用到
const todayText = document.querySelector("#todayText");
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");
const themeLabel = document.querySelector("#themeLabel");
const installApp = document.querySelector("#installApp");
const iosInstallHint = document.querySelector("#iosInstallHint");
const updateNotice = document.querySelector("#updateNotice");
const applyUpdate = document.querySelector("#applyUpdate");
const firstUseNotice = document.querySelector("#firstUseNotice");
const closeFirstUseNotice = document.querySelector("#closeFirstUseNotice");
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const todoCount = document.querySelector("#todoCount");
const timerMode = document.querySelector("#timerMode");
const timerDisplay = document.querySelector("#timerDisplay");
const startTimer = document.querySelector("#startTimer");
const pauseTimer = document.querySelector("#pauseTimer");
const resetTimer = document.querySelector("#resetTimer");
const focusMode = document.querySelector("#focusMode");
const breakMode = document.querySelector("#breakMode");
const strictModeToggle = document.querySelector("#strictModeToggle");
const strictTaskInput = document.querySelector("#strictTaskInput");
const strictRuleSelect = document.querySelector("#strictRuleSelect");
const strictFocusOverlay = document.querySelector("#strictFocusOverlay");
const strictOverlayTime = document.querySelector("#strictOverlayTime");
const strictOverlayTask = document.querySelector("#strictOverlayTask");
const strictOverlayEnd = document.querySelector("#strictOverlayEnd");
const strictOverlayInterruptions = document.querySelector("#strictOverlayInterruptions");
const strictOverlayAway = document.querySelector("#strictOverlayAway");
const strictOverlayStatus = document.querySelector("#strictOverlayStatus");
const strictEndHoldButton = document.querySelector("#strictEndHoldButton");
const quickNote = document.querySelector("#quickNote");
const noteStatus = document.querySelector("#noteStatus");
const countdownForm = document.querySelector("#countdownForm");
const eventName = document.querySelector("#eventName");
const eventDate = document.querySelector("#eventDate");
const countdownName = document.querySelector("#countdownName");
const countdownDays = document.querySelector("#countdownDays");
const countdownHint = document.querySelector("#countdownHint");
const habitToday = document.querySelector("#habitToday");
const habitForm = document.querySelector("#habitForm");
const habitInput = document.querySelector("#habitInput");
const habitList = document.querySelector("#habitList");
const reviewToday = document.querySelector("#reviewToday");
const reviewForm = document.querySelector("#reviewForm");
const moodButtons = document.querySelector("#moodButtons");
const reviewBest = document.querySelector("#reviewBest");
const reviewProblem = document.querySelector("#reviewProblem");
const reviewSummary = document.querySelector("#reviewSummary");
const reviewTomorrow = document.querySelector("#reviewTomorrow");
const reviewStatus = document.querySelector("#reviewStatus");
const moodWeekList = document.querySelector("#moodWeekList");
const weeklyRange = document.querySelector("#weeklyRange");
const weeklyTodoTotal = document.querySelector("#weeklyTodoTotal");
const weeklyPomodoroTotal = document.querySelector("#weeklyPomodoroTotal");
const weeklyHabitTotal = document.querySelector("#weeklyHabitTotal");
const weeklyChart = document.querySelector("#weeklyChart");
const weeklyEmpty = document.querySelector("#weeklyEmpty");
const prevMonth = document.querySelector("#prevMonth");
const todayMonth = document.querySelector("#todayMonth");
const nextMonth = document.querySelector("#nextMonth");
const calendarTitle = document.querySelector("#calendarTitle");
const calendarGrid = document.querySelector("#calendarGrid");
const selectedDateTitle = document.querySelector("#selectedDateTitle");
const dayDetailContent = document.querySelector("#dayDetailContent");
const prevSummaryMonth = document.querySelector("#prevSummaryMonth");
const currentSummaryMonth = document.querySelector("#currentSummaryMonth");
const nextSummaryMonth = document.querySelector("#nextSummaryMonth");
const monthlyTitle = document.querySelector("#monthlyTitle");
const monthlyStats = document.querySelector("#monthlyStats");
const monthlyEmpty = document.querySelector("#monthlyEmpty");
const monthlyChart = document.querySelector("#monthlyChart");
const monthlySummaryText = document.querySelector("#monthlySummaryText");
const copyMonthlySummary = document.querySelector("#copyMonthlySummary");
const monthlyCopyStatus = document.querySelector("#monthlyCopyStatus");
const monthlyReviewList = document.querySelector("#monthlyReviewList");
const exportData = document.querySelector("#exportData");
const importData = document.querySelector("#importData");
const importFile = document.querySelector("#importFile");
const clearData = document.querySelector("#clearData");
const dataSummary = document.querySelector("#dataSummary");
const dashboardGrid = document.querySelector(".dashboard-grid");
const moduleNavList = document.querySelector("#moduleNavList");
const openWorkspaceSettings = document.querySelector("#openWorkspaceSettings");
const workspaceSettingsPanel = document.querySelector("#workspaceSettingsPanel");
const workspaceSettingsList = document.querySelector("#workspaceSettingsList");
const showFirstUseNotice = document.querySelector("#showFirstUseNotice");
const resetLayoutSettings = document.querySelector("#resetLayoutSettings");
const backToTop = document.querySelector("#backToTop");

let todos = [];
let pomodoroRecords = [];
let habits = [];
let weeklyStats = {};
let dailyHistory = {};
let layoutSettings = { ...DEFAULT_LAYOUT_SETTINGS };
let calendarMonth = new Date();
let selectedCalendarDate = getTodayKey();
let summaryMonth = new Date();
let selectedMood = 0;
let timerSeconds = 25 * 60;
let timerTotalSeconds = 25 * 60;
let timerInterval = null;
let currentTimerMode = "focus";
let noteSaveTimer = null;
let deferredInstallPrompt = null;
let waitingServiceWorker = null;
let hasReloadedForUpdate = false;
let strictSession = null;
let wakeLock = null;
let strictHoldTimer = null;
let strictHoldStartedAt = 0;
const STRICT_FAIL_AFTER_MS = 10000;
const STRICT_HOLD_MS = 3000;

// 页面加载完成后恢复保存的数据
initDashboard();

function initDashboard() {
  migrateStoredData();
  showToday();
  loadTheme();
  loadTodos();
  loadNote();
  loadCountdown();
  loadPomodoroRecords();
  loadHabits();
  loadDailyHistory();
  loadTodayReview();
  loadWeeklyStats();
  renderMonthlySummary();
  loadLayoutSettings();
  setupPwaFeatures();
  restoreStrictSession();
  updateTimerDisplay();
  bindEvents();
}

function bindEvents() {
  themeToggle.addEventListener("click", toggleTheme);
  installApp.addEventListener("click", installPwaApp);
  applyUpdate.addEventListener("click", applyServiceWorkerUpdate);
  todoForm.addEventListener("submit", addTodo);
  todoList.addEventListener("click", handleTodoClick);
  startTimer.addEventListener("click", startPomodoro);
  pauseTimer.addEventListener("click", pausePomodoro);
  resetTimer.addEventListener("click", resetPomodoro);
  focusMode.addEventListener("click", () => switchTimerMode("focus"));
  breakMode.addEventListener("click", () => switchTimerMode("break"));
  habitForm.addEventListener("submit", addHabit);
  habitList.addEventListener("click", handleHabitClick);
  reviewForm.addEventListener("submit", saveTodayReview);
  moodButtons.addEventListener("click", handleMoodClick);
  prevMonth.addEventListener("click", () => changeCalendarMonth(-1));
  todayMonth.addEventListener("click", showCurrentMonth);
  nextMonth.addEventListener("click", () => changeCalendarMonth(1));
  calendarGrid.addEventListener("click", handleCalendarClick);
  prevSummaryMonth.addEventListener("click", () => changeSummaryMonth(-1));
  currentSummaryMonth.addEventListener("click", showCurrentSummaryMonth);
  nextSummaryMonth.addEventListener("click", () => changeSummaryMonth(1));
  copyMonthlySummary.addEventListener("click", copyMonthlySummaryText);
  monthlyReviewList.addEventListener("click", handleMonthlyReviewClick);
  quickNote.addEventListener("input", saveNote);
  countdownForm.addEventListener("submit", saveCountdown);
  exportData.addEventListener("click", exportDashboardData);
  importData.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", importDashboardData);
  clearData.addEventListener("click", clearAllData);
  dashboardGrid.addEventListener("click", handleDashboardLayoutClick);
  moduleNavList.addEventListener("click", handleModuleNavClick);
  workspaceSettingsList.addEventListener("click", handleWorkspaceSettingsClick);
  workspaceSettingsList.addEventListener("change", handleWorkspaceSettingsChange);
  openWorkspaceSettings.addEventListener("click", scrollToWorkspaceSettings);
  showFirstUseNotice.addEventListener("click", () => openFirstUseNotice(false));
  closeFirstUseNotice.addEventListener("click", closeFirstUseNoticePanel);
  resetLayoutSettings.addEventListener("click", resetLayoutToDefault);
  backToTop.addEventListener("click", scrollToTop);
  window.addEventListener("scroll", handleWindowScroll);
  document.addEventListener("visibilitychange", handleStrictVisibilityChange);
  window.addEventListener("beforeunload", handleStrictBeforeUnload);
  strictEndHoldButton.addEventListener("pointerdown", startStrictEndHold);
  strictEndHoldButton.addEventListener("pointerup", cancelStrictEndHold);
  strictEndHoldButton.addEventListener("pointerleave", cancelStrictEndHold);
  strictEndHoldButton.addEventListener("pointercancel", cancelStrictEndHold);
}

function setupPwaFeatures() {
  // file:// 下不能使用 Service Worker；这里静默跳过，保证双击打开仍然能正常使用。
  if (!window.isSecureContext || window.location.protocol === "file:") {
    showIosInstallHintIfNeeded();
    return;
  }

  setupInstallPrompt();
  registerServiceWorker();
  showIosInstallHintIfNeeded();
}

function setupInstallPrompt() {
  if (isStandaloneDisplay()) {
    return;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installApp.classList.add("visible");
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installApp.classList.remove("visible");
  });
}

async function installPwaApp() {
  if (!deferredInstallPrompt) {
    return;
  }

  installApp.classList.remove("visible");
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
}

function showIosInstallHintIfNeeded() {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos && !isStandaloneDisplay()) {
    iosInstallHint.classList.add("visible");
  }
}

function isStandaloneDisplay() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  navigator.serviceWorker.register("./sw.js").then((registration) => {
    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateNotice(registration.waiting);
    }

    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing;
      if (!newWorker) {
        return;
      }

      // 新 Service Worker 安装完成后，不自动刷新，先让用户确认。
      newWorker.addEventListener("statechange", () => {
        if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
          showUpdateNotice(newWorker);
        }
      });
    });
  }).catch((error) => {
    console.info("Service Worker 注册失败，离线缓存暂不可用：", error);
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hasReloadedForUpdate) {
      return;
    }

    hasReloadedForUpdate = true;
    window.location.reload();
  });
}

function showUpdateNotice(worker) {
  waitingServiceWorker = worker;
  updateNotice.classList.add("visible");
}

function applyServiceWorkerUpdate() {
  if (!waitingServiceWorker) {
    return;
  }

  // 只在用户点击“立即更新”后激活新版本，不触碰 localStorage 数据。
  waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
  updateNotice.classList.remove("visible");
}

function handleDashboardLayoutClick(event) {
  const button = event.target.closest(".collapse-button");
  if (!button) {
    return;
  }

  toggleModuleCollapsed(button.dataset.module);
}

function migrateStoredData() {
  // 旧版本没有 dataVersion；这里统一补齐默认字段，并把周统计从日历历史重新生成。
  const savedTodos = getJsonFromStorage(STORAGE_KEYS.todos, []).map(normalizeTodo);
  const savedPomodoros = normalizePomodoroRecords(getJsonFromStorage(STORAGE_KEYS.pomodoroRecords, []));
  const savedHabits = getJsonFromStorage(STORAGE_KEYS.habits, []).map(normalizeHabit);
  const savedCountdown = normalizeCountdown(getJsonFromStorage(STORAGE_KEYS.countdown, null));
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) === "dark" ? "dark" : "light";
  const savedDailyHistory = normalizeDailyHistory(getJsonFromStorage(STORAGE_KEYS.dailyHistory, {}));
  const rebuiltHistory = buildDailyHistoryFromData(savedTodos, savedPomodoros, savedHabits);
  const legacyWeeklyStats = normalizeWeeklyStats(getJsonFromStorage(STORAGE_KEYS.weeklyStats, {}));
  const nextDailyHistory = hasAnyHistory(savedDailyHistory)
    ? savedDailyHistory
    : hasAnyHistory(rebuiltHistory)
    ? rebuiltHistory
    : buildDailyHistoryFromWeeklyStats(legacyWeeklyStats);
  const nextWeeklyStats = buildWeeklyStatsFromDailyHistory(nextDailyHistory);

  localStorage.setItem(STORAGE_KEYS.dataVersion, String(DATA_VERSION));
  localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(savedTodos));
  localStorage.setItem(STORAGE_KEYS.theme, savedTheme);
  localStorage.setItem(STORAGE_KEYS.pomodoroRecords, JSON.stringify(savedPomodoros));
  localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(savedHabits));
  localStorage.setItem(STORAGE_KEYS.dailyHistory, JSON.stringify(nextDailyHistory));
  localStorage.setItem(STORAGE_KEYS.weeklyStats, JSON.stringify(nextWeeklyStats));
  if (savedCountdown) {
    localStorage.setItem(STORAGE_KEYS.countdown, JSON.stringify(savedCountdown));
  } else {
    localStorage.removeItem(STORAGE_KEYS.countdown);
  }
}

function loadLayoutSettings() {
  layoutSettings = normalizeLayoutSettings(getJsonFromStorage(STORAGE_KEYS.layoutSettings, DEFAULT_LAYOUT_SETTINGS));
  prepareModulePanels();
  applyLayoutSettings();
  if (!layoutSettings.introSeen) {
    openFirstUseNotice(true);
  }
}

function normalizeLayoutSettings(settings) {
  const source = settings && typeof settings === "object" ? settings : {};
  const validKeys = MODULE_CONFIG.map((module) => module.key);
  const order = Array.isArray(source.order) ? source.order.filter((key) => validKeys.includes(key)) : [];
  const hidden = Array.isArray(source.hidden) ? source.hidden.filter((key) => validKeys.includes(key)) : [];
  const collapsed = Array.isArray(source.collapsed) ? source.collapsed.filter((key) => validKeys.includes(key)) : [];

  return {
    order: [...order, ...validKeys.filter((key) => !order.includes(key))],
    hidden: [...new Set(hidden)],
    collapsed: [...new Set(collapsed)],
    introSeen: Boolean(source.introSeen)
  };
}

function saveLayoutSettings() {
  localStorage.setItem(STORAGE_KEYS.layoutSettings, JSON.stringify(layoutSettings));
}

function prepareModulePanels() {
  MODULE_CONFIG.forEach((module) => {
    const panel = getModulePanel(module.key);
    if (!panel) {
      return;
    }

    panel.id = `module-${module.key}`;
    panel.dataset.module = module.key;
    ensurePanelTitleRow(panel, module);
    ensureCollapseButton(panel, module);
  });
}

function ensurePanelTitleRow(panel, module) {
  if (panel.querySelector(":scope > .panel-title-row")) {
    return;
  }

  const kicker = panel.querySelector(":scope > .section-kicker");
  const heading = panel.querySelector(":scope > h2");
  if (!kicker || !heading) {
    return;
  }

  const titleRow = document.createElement("div");
  titleRow.className = "panel-title-row";
  const titleBox = document.createElement("div");
  titleBox.append(kicker, heading);
  titleRow.appendChild(titleBox);
  panel.prepend(titleRow);
}

function ensureCollapseButton(panel, module) {
  const titleRow = panel.querySelector(":scope > .panel-title-row");
  if (!titleRow || titleRow.querySelector(".collapse-button")) {
    return;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button collapse-button";
  button.dataset.action = "toggle-collapse";
  button.dataset.module = module.key;
  titleRow.appendChild(button);
}

function applyLayoutSettings() {
  layoutSettings = normalizeLayoutSettings(layoutSettings);
  layoutSettings.order.forEach((key) => {
    const panel = getModulePanel(key);
    if (panel) {
      dashboardGrid.appendChild(panel);
    }
  });

  MODULE_CONFIG.forEach((module) => {
    const panel = getModulePanel(module.key);
    if (!panel) {
      return;
    }

    const isHidden = layoutSettings.hidden.includes(module.key);
    const isCollapsed = layoutSettings.collapsed.includes(module.key);
    panel.classList.toggle("module-hidden", isHidden);
    panel.classList.toggle("collapsed", isCollapsed);
    const collapseButton = panel.querySelector(".collapse-button");
    if (collapseButton) {
      collapseButton.textContent = isCollapsed ? "展开" : "折叠";
      collapseButton.setAttribute("aria-label", `${isCollapsed ? "展开" : "折叠"}${module.label}`);
    }
  });

  saveLayoutSettings();
  renderModuleNavigation();
  renderWorkspaceSettings();
  updateActiveNavItem();
}

function renderModuleNavigation() {
  moduleNavList.innerHTML = "";
  getOrderedVisibleModules().forEach((module) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary-button";
    button.dataset.module = module.key;
    button.textContent = module.label;
    moduleNavList.appendChild(button);

    if (module.key === "review") {
      const moodButton = document.createElement("button");
      moodButton.type = "button";
      moodButton.className = "secondary-button";
      moodButton.dataset.module = module.key;
      moodButton.dataset.target = "moodWeekList";
      moodButton.textContent = "最近 7 天心情";
      moduleNavList.appendChild(moodButton);
    }
  });
}

function renderWorkspaceSettings() {
  workspaceSettingsList.innerHTML = "";
  layoutSettings.order.forEach((key, index) => {
    const module = MODULE_CONFIG.find((item) => item.key === key);
    if (!module) {
      return;
    }

    const row = document.createElement("div");
    row.className = "layout-row";
    row.dataset.module = module.key;
    row.innerHTML = `
      <label>
        <input type="checkbox" data-action="toggle-visible" data-module="${module.key}" ${layoutSettings.hidden.includes(module.key) ? "" : "checked"}>
        ${module.label}
      </label>
      <button type="button" class="secondary-button" data-action="move-up" data-module="${module.key}" ${index === 0 ? "disabled" : ""}>上移</button>
      <button type="button" class="secondary-button" data-action="move-down" data-module="${module.key}" ${index === layoutSettings.order.length - 1 ? "disabled" : ""}>下移</button>
      <button type="button" class="secondary-button" data-action="toggle-collapse" data-module="${module.key}">
        ${layoutSettings.collapsed.includes(module.key) ? "展开" : "折叠"}
      </button>
    `;
    workspaceSettingsList.appendChild(row);
  });
}

function handleModuleNavClick(event) {
  const button = event.target.closest("button[data-module]");
  if (!button) {
    return;
  }

  const target = button.dataset.target ? document.querySelector(`#${button.dataset.target}`) : getModulePanel(button.dataset.module);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function handleWorkspaceSettingsClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const key = button.dataset.module;
  const action = button.dataset.action;
  if (action === "move-up" || action === "move-down") {
    moveModule(key, action === "move-up" ? -1 : 1);
  }

  if (action === "toggle-collapse") {
    toggleModuleCollapsed(key);
  }
}

function handleWorkspaceSettingsChange(event) {
  if (event.target.dataset.action !== "toggle-visible") {
    return;
  }

  const key = event.target.dataset.module;
  layoutSettings.hidden = event.target.checked
    ? layoutSettings.hidden.filter((item) => item !== key)
    : [...new Set([...layoutSettings.hidden, key])];
  applyLayoutSettings();
}

function moveModule(key, direction) {
  const index = layoutSettings.order.indexOf(key);
  const nextIndex = index + direction;
  if (index < 0 || nextIndex < 0 || nextIndex >= layoutSettings.order.length) {
    return;
  }

  const nextOrder = [...layoutSettings.order];
  [nextOrder[index], nextOrder[nextIndex]] = [nextOrder[nextIndex], nextOrder[index]];
  layoutSettings.order = nextOrder;
  applyLayoutSettings();
}

function toggleModuleCollapsed(key) {
  layoutSettings.collapsed = layoutSettings.collapsed.includes(key)
    ? layoutSettings.collapsed.filter((item) => item !== key)
    : [...new Set([...layoutSettings.collapsed, key])];
  applyLayoutSettings();
}

function resetLayoutToDefault() {
  layoutSettings = {
    order: [...DEFAULT_LAYOUT_SETTINGS.order],
    hidden: [],
    collapsed: [],
    introSeen: layoutSettings.introSeen
  };
  applyLayoutSettings();
}

function openFirstUseNotice(isAutomatic) {
  firstUseNotice.classList.add("visible");
  if (!isAutomatic) {
    closeFirstUseNotice.focus();
  }
}

function closeFirstUseNoticePanel() {
  firstUseNotice.classList.remove("visible");
  layoutSettings.introSeen = true;
  saveLayoutSettings();
}

function scrollToWorkspaceSettings() {
  workspaceSettingsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleWindowScroll() {
  backToTop.classList.toggle("visible", window.scrollY > 420);
  updateActiveNavItem();
}

function updateActiveNavItem() {
  const visibleModules = getOrderedVisibleModules();
  let activeKey = visibleModules[0]?.key || "";

  visibleModules.forEach((module) => {
    const panel = getModulePanel(module.key);
    if (panel && panel.getBoundingClientRect().top < 160) {
      activeKey = module.key;
    }
  });

  moduleNavList.querySelectorAll("button[data-module]").forEach((button) => {
    button.classList.toggle("active", button.dataset.module === activeKey);
  });
}

function getOrderedVisibleModules() {
  return layoutSettings.order
    .map((key) => MODULE_CONFIG.find((module) => module.key === key))
    .filter((module) => module && !layoutSettings.hidden.includes(module.key));
}

function getModulePanel(key) {
  const module = MODULE_CONFIG.find((item) => item.key === key);
  return module ? document.querySelector(module.selector) : null;
}

function showToday() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "full"
  });

  todayText.textContent = `${formatter.format(new Date())}，安排好节奏再出发。`;
}

function loadTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.body.classList.toggle("dark", savedTheme === "dark");
  updateThemeButton(savedTheme);
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  const theme = isDark ? "dark" : "light";
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  updateThemeButton(theme);
}

function updateThemeButton(theme) {
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  themeLabel.textContent = theme === "dark" ? "浅色" : "深色";
}

function loadTodos() {
  // 如果没有保存过待办，就使用空数组作为默认值
  todos = getJsonFromStorage(STORAGE_KEYS.todos, []).map(normalizeTodo);
  renderTodos();
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
}

function addTodo(event) {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  todos.push({
    id: Date.now(),
    text,
    completed: false,
    completedDate: null
  });

  todoInput.value = "";
  saveTodos();
  renderTodos();
}

function handleTodoClick(event) {
  const todoId = Number(event.target.dataset.id);
  if (!todoId) {
    return;
  }

  if (event.target.matches(".todo-checkbox")) {
    const clickedTodo = todos.find((todo) => todo.id === todoId);
    if (!clickedTodo || clickedTodo.completed === event.target.checked) {
      return;
    }

    todos = todos.map((todo) => {
      if (todo.id === todoId) {
        const nextCompleted = event.target.checked;
        const completedDate = todo.completedDate || getTodayKey();

        if (nextCompleted && !todo.completed) {
          addTodoToHistory(completedDate, todo);
        }

        if (!nextCompleted && todo.completed) {
          removeTodoFromHistory(completedDate, todo.id);
        }

        return {
          ...todo,
          completed: nextCompleted,
          completedDate: nextCompleted ? completedDate : null
        };
      }
      return todo;
    });
  }

  if (event.target.matches(".delete-button")) {
    todos = todos.filter((todo) => todo.id !== todoId);
  }

  saveTodos();
  renderTodos();
}

function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = '<li class="todo-item"><span></span><span>今天还没有待办。</span><span></span></li>';
  } else {
    todos.forEach((todo) => {
      const item = document.createElement("li");
      item.className = `todo-item ${todo.completed ? "completed" : ""}`;
      item.innerHTML = `
        <input class="todo-checkbox" type="checkbox" data-id="${todo.id}" ${todo.completed ? "checked" : ""}>
        <span>${escapeHtml(todo.text)}</span>
        <button class="delete-button" type="button" data-id="${todo.id}" title="删除待办">删除</button>
      `;
      todoList.appendChild(item);
    });
  }

  const unfinishedCount = todos.filter((todo) => !todo.completed).length;
  todoCount.textContent = `${unfinishedCount} 项未完成`;
}

function startPomodoro() {
  if (strictModeToggle.checked && currentTimerMode === "focus") {
    startStrictPomodoro();
    return;
  }

  if (timerInterval) {
    return;
  }

  timerInterval = setInterval(() => {
    timerSeconds -= 1;
    updateTimerDisplay();

    if (timerSeconds <= 0) {
      pausePomodoro();
      addPomodoroRecord(currentTimerMode);
      alert(currentTimerMode === "focus" ? "专注时间结束，休息一下吧。" : "休息结束，准备继续。");
      switchTimerMode(currentTimerMode === "focus" ? "break" : "focus");
    }
  }, 1000);
}

function pausePomodoro() {
  if (strictSession) {
    return;
  }

  clearInterval(timerInterval);
  timerInterval = null;
}

function resetPomodoro() {
  if (strictSession) {
    return;
  }

  pausePomodoro();
  timerSeconds = timerTotalSeconds;
  updateTimerDisplay();
}

function switchTimerMode(mode) {
  if (strictSession) {
    return;
  }

  pausePomodoro();
  currentTimerMode = mode;
  timerTotalSeconds = mode === "focus" ? 25 * 60 : 5 * 60;
  timerSeconds = timerTotalSeconds;

  timerMode.textContent = mode === "focus" ? "专注中" : "休息中";
  focusMode.classList.toggle("active", mode === "focus");
  breakMode.classList.toggle("active", mode === "break");
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, "0");
  const seconds = (timerSeconds % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
  if (strictSession) {
    strictOverlayTime.textContent = timerDisplay.textContent;
  }
}

function startStrictPomodoro() {
  if (timerInterval || strictSession) {
    return;
  }

  const confirmed = confirm("严格专注期间将锁定应用内操作，但你仍可以通过系统操作退出应用。");
  if (!confirmed) {
    return;
  }

  const startedAt = Date.now();
  const endAt = startedAt + timerTotalSeconds * 1000;

  strictSession = {
    id: Date.now(),
    mode: currentTimerMode,
    task: limitText(strictTaskInput.value, 40) || "专注",
    rule: strictRuleSelect.value === "fail" ? "fail" : "record",
    startedAt,
    endAt,
    totalSeconds: timerTotalSeconds,
    interruptionCount: 0,
    interruptionDuration: 0,
    hiddenAt: null,
    failed: false,
    recorded: false
  };

  saveStrictSession();
  showStrictOverlay();
  requestStrictFullscreen();
  requestWakeLock();
  requestNotificationPermissionOnce();
  updateStrictTimerFromEndAt();
  timerInterval = setInterval(updateStrictTimerFromEndAt, 1000);
}

function restoreStrictSession() {
  const savedSession = getJsonFromStorage(STORAGE_KEYS.strictPomodoroSession, null);
  if (!savedSession || typeof savedSession !== "object" || savedSession.recorded) {
    localStorage.removeItem(STORAGE_KEYS.strictPomodoroSession);
    return;
  }

  const endAt = Number(savedSession.endAt);
  const startedAt = Number(savedSession.startedAt);
  if (!Number.isFinite(endAt) || !Number.isFinite(startedAt) || endAt <= startedAt) {
    localStorage.removeItem(STORAGE_KEYS.strictPomodoroSession);
    return;
  }

  strictSession = {
    id: Number(savedSession.id) || Date.now(),
    mode: savedSession.mode === "break" ? "break" : "focus",
    task: limitText(savedSession.task, 40) || "专注",
    rule: savedSession.rule === "fail" ? "fail" : "record",
    startedAt,
    endAt,
    totalSeconds: Number(savedSession.totalSeconds) || timerTotalSeconds,
    interruptionCount: getSafeCount(savedSession.interruptionCount),
    interruptionDuration: Math.max(0, Number(savedSession.interruptionDuration) || 0),
    hiddenAt: Number(savedSession.hiddenAt) || null,
    failed: Boolean(savedSession.failed),
    recorded: false
  };

  if (strictSession.hiddenAt && Date.now() > strictSession.hiddenAt) {
    const awayMs = Math.max(0, Date.now() - strictSession.hiddenAt);
    strictSession.hiddenAt = null;
    strictSession.interruptionCount += 1;
    strictSession.interruptionDuration += awayMs;
    if (strictSession.rule === "fail" && awayMs > STRICT_FAIL_AFTER_MS) {
      strictSession.failed = true;
    }
    saveStrictSession();
  }

  currentTimerMode = strictSession.mode;
  timerTotalSeconds = strictSession.totalSeconds;
  showStrictOverlay();
  requestWakeLock();
  updateStrictTimerFromEndAt();
  timerInterval = setInterval(updateStrictTimerFromEndAt, 1000);
}

function updateStrictTimerFromEndAt() {
  if (!strictSession || strictSession.recorded) {
    return;
  }

  const remainingMs = strictSession.endAt - Date.now();
  timerSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  updateTimerDisplay();
  renderStrictOverlay();

  if (remainingMs <= 0) {
    finishStrictPomodoro(strictSession.failed ? "failed" : "completed");
  }
}

function finishStrictPomodoro(result) {
  if (!strictSession || strictSession.recorded) {
    return;
  }

  strictSession.recorded = true;
  const completed = result === "completed" && !strictSession.failed;
  const finishedAt = completed ? strictSession.endAt : Date.now();
  const record = addPomodoroRecord(strictSession.mode, {
    id: strictSession.id,
    finishedAt: new Date(finishedAt).toISOString(),
    startedAt: new Date(strictSession.startedAt).toISOString(),
    strictMode: true,
    task: strictSession.task,
    interruptionCount: strictSession.interruptionCount,
    interruptionDuration: Math.round(strictSession.interruptionDuration / 1000),
    result: completed ? "completed" : "failed"
  });

  clearInterval(timerInterval);
  timerInterval = null;
  localStorage.removeItem(STORAGE_KEYS.strictPomodoroSession);
  releaseWakeLock();
  exitStrictFullscreen();
  hideStrictOverlay();
  playPomodoroReminder(completed);
  strictSession = null;
  switchTimerMode("focus");

  if (record?.result === "completed") {
    alert("严格专注完成，已经记录本轮专注。");
  } else {
    alert("本轮严格专注已结束，记录为失败，不计入完成统计。");
  }
}

function showStrictOverlay() {
  strictFocusOverlay.hidden = false;
  document.body.classList.add("strict-focus-active");
  startTimer.hidden = true;
  pauseTimer.hidden = true;
  resetTimer.hidden = true;
  focusMode.hidden = true;
  breakMode.hidden = true;
  renderStrictOverlay();
}

function hideStrictOverlay() {
  strictFocusOverlay.hidden = true;
  document.body.classList.remove("strict-focus-active");
  startTimer.hidden = false;
  pauseTimer.hidden = false;
  resetTimer.hidden = false;
  focusMode.hidden = false;
  breakMode.hidden = false;
}

function renderStrictOverlay() {
  if (!strictSession) {
    return;
  }

  strictOverlayTask.textContent = strictSession.task;
  strictOverlayEnd.textContent = formatLocalTime(new Date(strictSession.endAt));
  strictOverlayInterruptions.textContent = strictSession.interruptionCount;
  strictOverlayAway.textContent = formatDuration(Math.round(strictSession.interruptionDuration / 1000));
  strictOverlayStatus.textContent = strictSession.failed
    ? "本轮已标记为失败，计时会继续到结束，但不会计入完成统计。"
    : "请留在当前页面直到本轮结束。";
}

function saveStrictSession() {
  if (!strictSession) {
    return;
  }

  localStorage.setItem(STORAGE_KEYS.strictPomodoroSession, JSON.stringify(strictSession));
}

async function requestStrictFullscreen() {
  const target = document.documentElement;
  if (!target.requestFullscreen) {
    return;
  }

  try {
    await target.requestFullscreen();
  } catch (error) {
    console.info("严格专注全屏请求未成功，继续使用页面覆盖层。");
  }
}

async function exitStrictFullscreen() {
  if (!document.fullscreenElement || !document.exitFullscreen) {
    return;
  }

  try {
    await document.exitFullscreen();
  } catch (error) {
    console.info("退出全屏未成功，浏览器可能已自行退出。");
  }
}

async function requestWakeLock() {
  if (!("wakeLock" in navigator) || wakeLock || !strictSession) {
    return;
  }

  try {
    wakeLock = await navigator.wakeLock.request("screen");
    wakeLock.addEventListener("release", () => {
      wakeLock = null;
    });
  } catch (error) {
    console.info("当前浏览器未授予屏幕常亮，计时仍会继续。");
  }
}

async function releaseWakeLock() {
  if (!wakeLock) {
    return;
  }

  try {
    await wakeLock.release();
  } catch (error) {
    console.info("屏幕常亮释放失败，浏览器会自行清理。");
  } finally {
    wakeLock = null;
  }
}

function handleStrictVisibilityChange() {
  if (!strictSession || strictSession.recorded) {
    return;
  }

  if (document.hidden) {
    strictSession.hiddenAt = Date.now();
    saveStrictSession();
    return;
  }

  requestWakeLock();
  if (!strictSession.hiddenAt) {
    updateStrictTimerFromEndAt();
    return;
  }

  const awayMs = Math.max(0, Date.now() - strictSession.hiddenAt);
  strictSession.hiddenAt = null;
  strictSession.interruptionCount += 1;
  strictSession.interruptionDuration += awayMs;

  if (strictSession.rule === "fail" && awayMs > STRICT_FAIL_AFTER_MS) {
    strictSession.failed = true;
  }

  saveStrictSession();
  renderStrictOverlay();
  updateStrictTimerFromEndAt();
}

function handleStrictBeforeUnload(event) {
  if (!strictSession || strictSession.recorded) {
    return;
  }

  // beforeunload 在手机端并不可靠；这里只给电脑浏览器一个退出确认，不尝试阻止系统主页键、应用切换或强制关闭。
  event.preventDefault();
  event.returnValue = "";
}

function startStrictEndHold() {
  if (!strictSession) {
    return;
  }

  strictHoldStartedAt = Date.now();
  strictOverlayStatus.textContent = "继续按住，满 3 秒后将提前结束并记为失败。";
  clearTimeout(strictHoldTimer);
  strictHoldTimer = setTimeout(() => {
    finishStrictPomodoro("failed");
  }, STRICT_HOLD_MS);
}

function cancelStrictEndHold() {
  clearTimeout(strictHoldTimer);
  strictHoldTimer = null;
  strictHoldStartedAt = 0;
  if (strictSession) {
    renderStrictOverlay();
  }
}

function playPomodoroReminder(completed) {
  playLocalBeep();

  if ("vibrate" in navigator) {
    navigator.vibrate(completed ? [180, 80, 180] : [280]);
  }

  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(completed ? "严格专注完成" : "严格专注结束", {
      body: completed ? "本轮专注已完成。" : "本轮记录为失败，未计入统计。"
    });
  }
}

function requestNotificationPermissionOnce() {
  if (!("Notification" in window) || Notification.permission !== "default") {
    return;
  }

  if (localStorage.getItem(STORAGE_KEYS.notificationAsked) === "yes") {
    return;
  }

  localStorage.setItem(STORAGE_KEYS.notificationAsked, "yes");
  Notification.requestPermission().catch(() => {
    console.info("通知权限请求未完成，番茄钟计时不受影响。");
  });
}

function playLocalBeep() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    return;
  }

  try {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gainNode.gain.setValueAtTime(0.001, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.2, audioContext.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.45);
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    console.info("提示音播放失败，可能被浏览器限制。");
  }
}

function formatLocalTime(date) {
  return `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
}

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes <= 0) {
    return `${seconds} 秒`;
  }
  return `${minutes} 分 ${seconds} 秒`;
}

function loadNote() {
  quickNote.value = localStorage.getItem(STORAGE_KEYS.note) || "";
}

function saveNote() {
  localStorage.setItem(STORAGE_KEYS.note, quickNote.value);
  noteStatus.textContent = "正在保存...";

  clearTimeout(noteSaveTimer);
  noteSaveTimer = setTimeout(() => {
    noteStatus.textContent = "已自动保存";
  }, 500);
}

function loadCountdown() {
  const savedCountdown = normalizeCountdown(getJsonFromStorage(STORAGE_KEYS.countdown, null));
  if (!savedCountdown) {
    updateCountdownView(null);
    return;
  }

  eventName.value = savedCountdown.name;
  eventDate.value = savedCountdown.date;
  updateCountdownView(savedCountdown);
}

function saveCountdown(event) {
  event.preventDefault();

  const countdown = {
    name: eventName.value.trim() || "我的目标",
    date: eventDate.value
  };

  if (!isDateKey(countdown.date)) {
    alert("请先选择一个目标日期。");
    return;
  }

  localStorage.setItem(STORAGE_KEYS.countdown, JSON.stringify(countdown));
  updateCountdownView(countdown);
}

function updateCountdownView(countdown) {
  if (!countdown) {
    countdownName.textContent = "还没有设置目标";
    countdownDays.textContent = "--";
    countdownHint.textContent = "选择一个未来日期开始倒计时";
    return;
  }

  const today = new Date();
  const targetDate = parseDateKey(countdown.date);
  if (!targetDate) {
    updateCountdownView(null);
    return;
  }
  today.setHours(0, 0, 0, 0);
  const difference = targetDate - today;
  const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

  countdownName.textContent = countdown.name;
  countdownDays.textContent = Math.abs(days);

  if (days > 0) {
    countdownHint.textContent = `距离 ${countdown.date} 还有 ${days} 天`;
  } else if (days === 0) {
    countdownHint.textContent = "就是今天！";
  } else {
    countdownHint.textContent = `这个日期已经过去 ${Math.abs(days)} 天`;
  }
}

function loadHabits() {
  // 习惯使用数组保存，每个习惯里再保存它打卡过的日期
  habits = getJsonFromStorage(STORAGE_KEYS.habits, []).map(normalizeHabit);
  habitToday.textContent = `今日 ${getTodayKey()}`;
  renderHabits();
}

function saveHabits() {
  localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(habits));
}

function addHabit(event) {
  event.preventDefault();

  const name = habitInput.value.trim();
  if (!name) {
    return;
  }

  habits.push({
    id: Date.now(),
    name,
    checkDates: []
  });

  habitInput.value = "";
  saveHabits();
  renderHabits();
}

function handleHabitClick(event) {
  const habitId = Number(event.target.dataset.id);
  if (!habitId) {
    return;
  }

  if (event.target.matches(".habit-check-button")) {
    toggleHabitToday(habitId);
  }

  if (event.target.matches(".habit-delete-button")) {
    deleteHabit(habitId);
  }
}

function toggleHabitToday(habitId) {
  const today = getTodayKey();

  habits = habits.map((habit) => {
    if (habit.id !== habitId) {
      return habit;
    }

    const checkDates = Array.isArray(habit.checkDates) ? habit.checkDates : [];
    const hasCheckedToday = checkDates.includes(today);

    if (hasCheckedToday) {
      removeHabitFromHistory(today, habit.id);
    } else {
      addHabitToHistory(today, habit);
    }

    return {
      ...habit,
      // 如果今天已经打过卡，再点一次就是取消今天的打卡
      checkDates: hasCheckedToday
        ? checkDates.filter((date) => date !== today)
        : [...checkDates, today]
    };
  });

  saveHabits();
  renderHabits();
}

function deleteHabit(habitId) {
  const shouldDelete = confirm("确定要删除这个习惯和它的打卡记录吗？");
  if (!shouldDelete) {
    return;
  }

  habits = habits.filter((habit) => habit.id !== habitId);
  saveHabits();
  renderHabits();
}

function renderHabits() {
  habitList.innerHTML = "";

  if (habits.length === 0) {
    habitList.innerHTML = '<li class="habit-item"><div><span class="habit-name">还没有习惯。</span><span class="subtle-text">先添加一个每天想坚持的小动作。</span></div></li>';
    renderDataSummary();
    return;
  }

  habits.forEach((habit) => {
    const checkDates = Array.isArray(habit.checkDates) ? habit.checkDates : [];
    const hasCheckedToday = checkDates.includes(getTodayKey());
    const streak = getHabitStreak(checkDates);
    const total = getUniqueDates(checkDates).length;
    const item = document.createElement("li");

    item.className = "habit-item";
    item.innerHTML = `
      <div>
        <span class="habit-name">${escapeHtml(habit.name)}</span>
        <div class="habit-stats">
          <span>连续 ${streak} 天</span>
          <span>累计 ${total} 次</span>
          <span>${hasCheckedToday ? "今天已打卡" : "今天未打卡"}</span>
        </div>
      </div>
      <div class="habit-actions">
        <button class="habit-check-button ${hasCheckedToday ? "done" : ""}" type="button" data-id="${habit.id}">
          ${hasCheckedToday ? "取消今日打卡" : "今日打卡"}
        </button>
        <button class="habit-delete-button secondary-button" type="button" data-id="${habit.id}">删除</button>
      </div>
    `;
    habitList.appendChild(item);
  });

  renderDataSummary();
}

function loadTodayReview() {
  const today = getTodayKey();
  const review = normalizeReview(getHistoryForDate(today).review);

  reviewToday.textContent = `今日 ${today}`;
  selectedMood = review?.mood || 0;
  reviewBest.value = review?.best || "";
  reviewProblem.value = review?.problem || "";
  reviewSummary.value = review?.summary || "";
  reviewTomorrow.value = review?.tomorrow || "";
  reviewStatus.textContent = review ? "已加载今天的复盘，可继续修改。" : "每天只保存一条复盘，可随时修改。";
  updateMoodButtons();
  renderMoodWeek();
}

function handleMoodClick(event) {
  const button = event.target.closest(".mood-button");
  if (!button) {
    return;
  }

  selectedMood = Number(button.dataset.mood);
  updateMoodButtons();
}

function updateMoodButtons() {
  moodButtons.querySelectorAll(".mood-button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.mood) === selectedMood);
  });
}

function saveTodayReview(event) {
  event.preventDefault();

  const today = getTodayKey();
  if (!isDateKey(today)) {
    alert("当前日期无效，无法保存复盘。");
    return;
  }

  if (!selectedMood) {
    alert("请先选择今日心情。");
    return;
  }

  const review = {
    mood: selectedMood,
    best: limitText(reviewBest.value, 80),
    problem: limitText(reviewProblem.value, 160),
    summary: limitText(reviewSummary.value, 100),
    tomorrow: limitText(reviewTomorrow.value, 80),
    updatedAt: new Date().toISOString()
  };

  ensureHistoryDate(today);
  dailyHistory[today].review = review;
  afterHistoryChanged();
  loadTodayReview();
  reviewStatus.textContent = "今日复盘已保存。";
}

function renderMoodWeek() {
  const moodIcons = ["", "😞", "😐", "🙂", "😊", "😄"];

  moodWeekList.innerHTML = "";
  getRecentSevenDates().forEach((date) => {
    const review = normalizeReview(getHistoryForDate(date).review);
    const item = document.createElement("div");
    item.className = "mood-day";
    item.innerHTML = `
      <strong>${review ? moodIcons[review.mood] : "--"}</strong>
      <span>${date.slice(5)}</span>
    `;
    moodWeekList.appendChild(item);
  });
}

function getHabitStreak(checkDates) {
  const dateSet = new Set(getUniqueDates(checkDates));
  let streak = 0;
  let currentDate = parseDateKey(getTodayKey());

  // 从今天开始往前数，只要某一天没有打卡，连续天数就结束
  while (dateSet.has(formatDateKey(currentDate))) {
    streak += 1;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  return streak;
}

function getUniqueDates(checkDates) {
  // 用 Set 去掉重复日期，避免同一天被重复计数
  return [...new Set(checkDates)]
    .filter(isDateKey)
    .sort();
}

function getTodayKey() {
  return formatDateKey(new Date());
}

function getRecentSevenDates() {
  const dates = [];
  const today = parseDateKey(getTodayKey());

  for (let index = 6; index >= 0; index -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - index);
    dates.push(formatDateKey(date));
  }

  return dates;
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function loadDailyHistory() {
  // dailyHistory 保存每天发生过的明细，weeklyStats 会从它自动汇总出来
  const savedHistory = normalizeDailyHistory(getJsonFromStorage(STORAGE_KEYS.dailyHistory, {}));
  const rebuiltHistory = buildDailyHistoryFromData(todos, pomodoroRecords, habits);
  const legacyWeeklyStats = normalizeWeeklyStats(getJsonFromStorage(STORAGE_KEYS.weeklyStats, {}));
  dailyHistory = hasAnyHistory(savedHistory)
    ? savedHistory
    : hasAnyHistory(rebuiltHistory)
    ? rebuiltHistory
    : buildDailyHistoryFromWeeklyStats(legacyWeeklyStats);
  saveDailyHistory();
  renderCalendar();
  renderSelectedDayDetail();
}

function saveDailyHistory() {
  localStorage.setItem(STORAGE_KEYS.dailyHistory, JSON.stringify(dailyHistory));
}

function normalizeDailyHistory(history) {
  const normalizedHistory = {};

  if (!history || typeof history !== "object" || Array.isArray(history)) {
    return normalizedHistory;
  }

  Object.keys(history).forEach((date) => {
    if (!isDateKey(date)) {
      return;
    }

    normalizedHistory[date] = dedupeHistoryDay({
      todos: Array.isArray(history[date]?.todos) ? history[date].todos.map(normalizeHistoryTodo) : [],
      pomodoros: Array.isArray(history[date]?.pomodoros) ? history[date].pomodoros.map(normalizeHistoryPomodoro) : [],
      habits: Array.isArray(history[date]?.habits) ? history[date].habits.map(normalizeHistoryHabit) : [],
      review: normalizeReview(history[date]?.review)
    });
  });

  return normalizedHistory;
}

function dedupeHistoryDay(day) {
  // 同一天里按业务 ID 去重，防止导入异常文件或快速点击导致重复统计。
  return {
    todos: dedupeById(day.todos || [], "id"),
    pomodoros: dedupeById(day.pomodoros || [], "id"),
    habits: dedupeById(day.habits || [], "habitId"),
    review: day.review || null
  };
}

function dedupeById(items, idKey) {
  const seenIds = new Set();

  return items.filter((item) => {
    const id = item[idKey];
    if (seenIds.has(id)) {
      return false;
    }
    seenIds.add(id);
    return true;
  });
}

function normalizeHistoryTodo(todo) {
  const safeTodo = todo && typeof todo === "object" ? todo : {};

  return {
    id: Number(safeTodo.id) || Date.now() + Math.random(),
    text: typeof safeTodo.text === "string" ? safeTodo.text : "未命名待办",
    completedAt: typeof safeTodo.completedAt === "string" ? safeTodo.completedAt : new Date().toISOString()
  };
}

function normalizeHistoryPomodoro(record) {
  const safeRecord = record && typeof record === "object" ? record : {};
  const result = safeRecord.result === "failed" ? "failed" : "completed";

  return {
    id: Number(safeRecord.id) || Date.now() + Math.random(),
    mode: safeRecord.mode === "break" ? "break" : "focus",
    minutes: Number(safeRecord.minutes) || 25,
    finishedAt: typeof safeRecord.finishedAt === "string" ? safeRecord.finishedAt : new Date().toISOString(),
    startedAt: typeof safeRecord.startedAt === "string" ? safeRecord.startedAt : "",
    strictMode: Boolean(safeRecord.strictMode),
    task: limitText(safeRecord.task, 40),
    interruptionCount: getSafeCount(safeRecord.interruptionCount),
    interruptionDuration: Math.max(0, Number(safeRecord.interruptionDuration) || 0),
    result
  };
}

function normalizeHistoryHabit(record) {
  const safeRecord = record && typeof record === "object" ? record : {};

  return {
    habitId: Number(safeRecord.habitId) || Date.now() + Math.random(),
    name: typeof safeRecord.name === "string" ? safeRecord.name : "未命名习惯",
    checkedAt: typeof safeRecord.checkedAt === "string" ? safeRecord.checkedAt : new Date().toISOString()
  };
}

function normalizeReview(review) {
  if (!review || typeof review !== "object") {
    return null;
  }

  const mood = Number(review.mood);
  if (!Number.isInteger(mood) || mood < 1 || mood > 5) {
    return null;
  }

  return {
    mood,
    best: limitText(review.best, 80),
    problem: limitText(review.problem, 160),
    summary: limitText(review.summary, 100),
    tomorrow: limitText(review.tomorrow, 80),
    updatedAt: typeof review.updatedAt === "string" ? review.updatedAt : new Date().toISOString()
  };
}

function buildDailyHistoryFromData(sourceTodos, sourcePomodoroRecords, sourceHabits) {
  const rebuiltHistory = {};

  sourceTodos.forEach((todo) => {
    if (todo.completed && todo.completedDate) {
      addTodoToHistoryObject(rebuiltHistory, todo.completedDate, todo);
    }
  });

  sourcePomodoroRecords.forEach((record) => {
    if (record.mode === "focus" && record.result === "completed") {
      const date = getDateKeyFromIso(record.finishedAt);
      if (date) {
        addPomodoroToHistoryObject(rebuiltHistory, date, record);
      }
    }
  });

  sourceHabits.forEach((habit) => {
    getUniqueDates(habit.checkDates || []).forEach((date) => {
      addHabitToHistoryObject(rebuiltHistory, date, habit);
    });
  });

  return rebuiltHistory;
}

function getHistoryForDate(date) {
  return dailyHistory[date] || { todos: [], pomodoros: [], habits: [], review: null };
}

function ensureHistoryDate(date) {
  dailyHistory[date] = dailyHistory[date] || { todos: [], pomodoros: [], habits: [], review: null };
  dailyHistory[date].todos = dailyHistory[date].todos || [];
  dailyHistory[date].pomodoros = dailyHistory[date].pomodoros || [];
  dailyHistory[date].habits = dailyHistory[date].habits || [];
  dailyHistory[date].review = normalizeReview(dailyHistory[date].review);
}

function addTodoToHistory(date, todo) {
  addTodoToHistoryObject(dailyHistory, date, todo);
  afterHistoryChanged();
}

function addTodoToHistoryObject(history, date, todo) {
  if (!isDateKey(date)) {
    return;
  }

  history[date] = history[date] || { todos: [], pomodoros: [], habits: [], review: null };
  history[date].todos = (history[date].todos || []).filter((item) => item.id !== todo.id);
  history[date].todos.push({
    id: todo.id,
    text: todo.text,
    completedAt: new Date().toISOString()
  });
  history[date].pomodoros = history[date].pomodoros || [];
  history[date].habits = history[date].habits || [];
  history[date].review = history[date].review || null;
}

function removeTodoFromHistory(date, todoId) {
  if (!isDateKey(date) || !dailyHistory[date]) {
    return;
  }

  dailyHistory[date].todos = (dailyHistory[date].todos || []).filter((todo) => todo.id !== todoId);
  cleanEmptyHistoryDate(date);
  afterHistoryChanged();
}

function addPomodoroToHistory(date, record) {
  addPomodoroToHistoryObject(dailyHistory, date, record);
  afterHistoryChanged();
}

function addPomodoroToHistoryObject(history, date, record) {
  if (!isDateKey(date)) {
    return;
  }

  if (record.result && record.result !== "completed") {
    return;
  }

  history[date] = history[date] || { todos: [], pomodoros: [], habits: [], review: null };
  history[date].pomodoros = (history[date].pomodoros || []).filter((item) => item.id !== record.id);
  history[date].pomodoros.push({
    id: record.id,
    mode: record.mode,
    minutes: record.minutes,
    finishedAt: record.finishedAt,
    startedAt: record.startedAt || "",
    strictMode: Boolean(record.strictMode),
    task: record.task || "",
    interruptionCount: getSafeCount(record.interruptionCount),
    interruptionDuration: Math.max(0, Number(record.interruptionDuration) || 0),
    result: record.result || "completed"
  });
  history[date].todos = history[date].todos || [];
  history[date].habits = history[date].habits || [];
  history[date].review = history[date].review || null;
}

function addHabitToHistory(date, habit) {
  addHabitToHistoryObject(dailyHistory, date, habit);
  afterHistoryChanged();
}

function addHabitToHistoryObject(history, date, habit) {
  if (!isDateKey(date)) {
    return;
  }

  history[date] = history[date] || { todos: [], pomodoros: [], habits: [], review: null };
  history[date].habits = (history[date].habits || []).filter((item) => item.habitId !== habit.id);
  history[date].habits.push({
    habitId: habit.id,
    name: habit.name,
    checkedAt: new Date().toISOString()
  });
  history[date].todos = history[date].todos || [];
  history[date].pomodoros = history[date].pomodoros || [];
  history[date].review = history[date].review || null;
}

function removeHabitFromHistory(date, habitId) {
  if (!isDateKey(date) || !dailyHistory[date]) {
    return;
  }

  dailyHistory[date].habits = (dailyHistory[date].habits || []).filter((habit) => habit.habitId !== habitId);
  cleanEmptyHistoryDate(date);
  afterHistoryChanged();
}

function cleanEmptyHistoryDate(date) {
  const history = dailyHistory[date];
  if (!history) {
    return;
  }

  if ((history.todos || []).length === 0 && (history.pomodoros || []).length === 0 && (history.habits || []).length === 0 && !history.review) {
    delete dailyHistory[date];
  }
}

function afterHistoryChanged() {
  saveDailyHistory();
  syncWeeklyStatsFromHistory();
  renderCalendar();
  renderSelectedDayDetail();
  renderMoodWeek();
  renderMonthlySummary();
}

function syncWeeklyStatsFromHistory() {
  weeklyStats = buildWeeklyStatsFromDailyHistory(dailyHistory);
  saveWeeklyStats();
  renderWeeklyOverview();
}

function buildWeeklyStatsFromDailyHistory(history) {
  const stats = {};

  Object.keys(history).forEach((date) => {
    if (!isDateKey(date)) {
      return;
    }

    const day = history[date] || {};
    stats[date] = {
      todos: (day.todos || []).length,
      pomodoros: (day.pomodoros || []).filter((record) => record.mode === "focus" && record.result !== "failed").length,
      habits: (day.habits || []).length
    };
  });

  return stats;
}

function hasAnyHistory(history) {
  return Object.values(history).some((day) =>
    (day.todos || []).length > 0 || (day.pomodoros || []).length > 0 || (day.habits || []).length > 0 || Boolean(day.review)
  );
}

function hasHistoryForDate(date) {
  const history = getHistoryForDate(date);
  return history.todos.length > 0 || history.pomodoros.length > 0 || history.habits.length > 0 || Boolean(history.review);
}

function renderCalendar() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - firstWeekday);
  const titleFormatter = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long" });

  calendarTitle.textContent = titleFormatter.format(firstDay);
  calendarGrid.innerHTML = "";

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);

    const dateKey = formatDateKey(date);
    const button = document.createElement("button");
    button.className = [
      "calendar-day",
      date.getMonth() === month ? "" : "other-month",
      dateKey === getTodayKey() ? "today" : "",
      dateKey === selectedCalendarDate ? "selected" : ""
    ].filter(Boolean).join(" ");
    button.type = "button";
    button.dataset.date = dateKey;
    button.innerHTML = `
      <span>${date.getDate()}</span>
      ${hasHistoryForDate(dateKey) ? '<i class="record-dot"></i>' : ""}
    `;
    calendarGrid.appendChild(button);
  }
}

function renderSelectedDayDetail() {
  const history = getHistoryForDate(selectedCalendarDate);
  const todosDone = history.todos || [];
  const pomodorosDone = (history.pomodoros || []).filter((record) => record.mode === "focus" && record.result !== "failed");
  const habitsDone = history.habits || [];
  const review = normalizeReview(history.review);

  selectedDateTitle.textContent = `${selectedCalendarDate} 的记录`;

  if (todosDone.length === 0 && pomodorosDone.length === 0 && habitsDone.length === 0 && !review) {
    dayDetailContent.innerHTML = '<p class="history-empty">这一天还没有记录。完成待办、结束专注番茄钟或打卡习惯后，这里会出现详情。</p>';
    return;
  }

  dayDetailContent.innerHTML = `
    <div class="history-group">
      <h4>每日复盘</h4>
      ${renderReviewDetail(review)}
    </div>
    <div class="history-group">
      <h4>完成待办：${todosDone.length} 项</h4>
      ${renderHistoryList(todosDone.map((todo) => todo.text))}
    </div>
    <div class="history-group">
      <h4>完成番茄钟：${pomodorosDone.length} 个</h4>
      ${renderHistoryList(pomodorosDone.map((record) => `${record.minutes} 分钟专注`))}
    </div>
    <div class="history-group">
      <h4>习惯打卡：${habitsDone.length} 次</h4>
      ${renderHistoryList(habitsDone.map((habit) => habit.name))}
    </div>
  `;
}

function renderReviewDetail(review) {
  const moodIcons = ["", "😞", "😐", "🙂", "😊", "😄"];

  if (!review) {
    return '<p class="history-empty">这一天还没有复盘。</p>';
  }

  return `
    <ul>
      <li>心情：${moodIcons[review.mood]}（${review.mood}/5）</li>
      <li>做得最好：${escapeHtml(review.best || "未填写")}</li>
      <li>遇到的问题：${escapeHtml(review.problem || "未填写")}</li>
      <li>一句话总结：${escapeHtml(review.summary || "未填写")}</li>
      <li>明天最重要：${escapeHtml(review.tomorrow || "未填写")}</li>
    </ul>
  `;
}

function renderHistoryList(items) {
  if (items.length === 0) {
    return '<p class="history-empty">暂无记录</p>';
  }

  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function changeCalendarMonth(offset) {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + offset, 1);
  renderCalendar();
}

function showCurrentMonth() {
  calendarMonth = new Date();
  selectedCalendarDate = getTodayKey();
  renderCalendar();
  renderSelectedDayDetail();
}

function handleCalendarClick(event) {
  const dayButton = event.target.closest(".calendar-day");
  if (!dayButton || !isDateKey(dayButton.dataset.date)) {
    return;
  }

  selectedCalendarDate = dayButton.dataset.date;
  calendarMonth = parseDateKey(selectedCalendarDate);
  renderCalendar();
  renderSelectedDayDetail();
}

function renderMonthlySummary() {
  const monthData = getMonthData(summaryMonth);
  const stats = calculateMonthlyStats(monthData.days);
  const titleFormatter = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long" });

  monthlyTitle.textContent = titleFormatter.format(monthData.firstDay);
  monthlyEmpty.hidden = stats.hasData;
  renderMonthlyStats(stats);
  renderMonthlyChart(monthData.days, stats.maxDailyValue);
  renderMonthlySummaryText(stats, monthData.firstDay);
  renderMonthlyReviewList(monthData.days);
}

function getMonthData(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days = [];

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    const date = new Date(year, month, day);
    const dateKey = formatDateKey(date);
    const history = getHistoryForDate(dateKey);
    days.push({
      date,
      dateKey,
      todos: history.todos || [],
      pomodoros: (history.pomodoros || []).filter((record) => record.mode === "focus" && record.result !== "failed"),
      habits: history.habits || [],
      review: normalizeReview(history.review)
    });
  }

  return { firstDay, lastDay, days };
}

function calculateMonthlyStats(days) {
  const habitCounts = {};
  let totalTodos = 0;
  let totalPomodoros = 0;
  let totalHabits = 0;
  let recordDays = 0;
  let reviewDays = 0;
  let moodTotal = 0;
  let bestMoodDay = null;
  let bestProductiveDay = null;
  let longestReviewStreak = 0;
  let currentReviewStreak = 0;
  let maxDailyValue = 1;

  days.forEach((day) => {
    const todoCount = day.todos.length;
    const pomodoroCount = day.pomodoros.length;
    const habitCount = day.habits.length;
    const dailyTotal = todoCount + pomodoroCount + habitCount;

    totalTodos += todoCount;
    totalPomodoros += pomodoroCount;
    totalHabits += habitCount;
    maxDailyValue = Math.max(maxDailyValue, todoCount, pomodoroCount, habitCount);

    if (dailyTotal > 0 || day.review) {
      recordDays += 1;
    }

    if (day.review) {
      reviewDays += 1;
      moodTotal += day.review.mood;
      currentReviewStreak += 1;
      longestReviewStreak = Math.max(longestReviewStreak, currentReviewStreak);

      if (!bestMoodDay || day.review.mood > bestMoodDay.mood) {
        bestMoodDay = { dateKey: day.dateKey, mood: day.review.mood };
      }
    } else {
      currentReviewStreak = 0;
    }

    day.habits.forEach((habit) => {
      habitCounts[habit.name] = (habitCounts[habit.name] || 0) + 1;
    });

    // 效率分规则：完成待办每项 2 分，专注番茄钟每个 3 分，习惯打卡每次 1 分。
    const productivityScore = todoCount * 2 + pomodoroCount * 3 + habitCount;
    if (productivityScore > 0 && (!bestProductiveDay || productivityScore > bestProductiveDay.score)) {
      bestProductiveDay = { dateKey: day.dateKey, score: productivityScore };
    }
  });

  const topHabit = Object.entries(habitCounts).sort((a, b) => b[1] - a[1])[0] || null;

  return {
    totalTodos,
    totalPomodoros,
    totalHabits,
    recordDays,
    reviewDays,
    averageMood: reviewDays ? Number((moodTotal / reviewDays).toFixed(1)) : null,
    bestMoodDay,
    bestProductiveDay,
    topHabit,
    longestReviewStreak,
    maxDailyValue,
    hasData: totalTodos + totalPomodoros + totalHabits + reviewDays > 0
  };
}

function renderMonthlyStats(stats) {
  const statItems = [
    ["完成待办", stats.totalTodos],
    ["番茄钟", stats.totalPomodoros],
    ["习惯打卡", stats.totalHabits],
    ["有记录天数", stats.recordDays],
    ["复盘天数", stats.reviewDays],
    ["平均心情", stats.averageMood ?? "--"],
    ["心情最好", stats.bestMoodDay ? formatReadableDate(stats.bestMoodDay.dateKey) : "--"],
    ["效率最高", stats.bestProductiveDay ? formatReadableDate(stats.bestProductiveDay.dateKey) : "--"],
    ["最常打卡", stats.topHabit ? `${stats.topHabit[0]} ${stats.topHabit[1]} 次` : "--"],
    ["最长连续复盘", `${stats.longestReviewStreak} 天`]
  ];

  monthlyStats.innerHTML = statItems.map(([label, value]) => `
    <div class="monthly-stat">
      <span>${label}</span>
      <strong>${escapeHtml(String(value))}</strong>
    </div>
  `).join("");
}

function renderMonthlyChart(days, maxValue) {
  const moodIcons = ["", "😞", "😐", "🙂", "😊", "😄"];

  monthlyChart.innerHTML = "";
  days.forEach((day) => {
    const item = document.createElement("div");
    item.className = "month-day";
    item.innerHTML = `
      <div class="month-bar-stack" title="${day.dateKey}">
        <span class="bar todo-bar" style="height: ${getBarHeight(day.todos.length, maxValue)}%;" title="待办 ${day.todos.length}"></span>
        <span class="bar pomodoro-bar" style="height: ${getBarHeight(day.pomodoros.length, maxValue)}%;" title="番茄钟 ${day.pomodoros.length}"></span>
        <span class="bar habit-bar" style="height: ${getBarHeight(day.habits.length, maxValue)}%;" title="打卡 ${day.habits.length}"></span>
      </div>
      <span class="month-date">${day.date.getDate()}日</span>
      <span class="month-mood">${day.review ? moodIcons[day.review.mood] : "--"}</span>
    `;
    monthlyChart.appendChild(item);
  });
}

function renderMonthlySummaryText(stats, firstDay) {
  const monthLabel = `${firstDay.getMonth() + 1} 月`;
  const moodText = stats.averageMood ? `平均心情为 ${stats.averageMood}，` : "";
  const productiveText = stats.bestProductiveDay ? `效率最高的一天是 ${formatReadableDate(stats.bestProductiveDay.dateKey)}。` : "还没有明显的效率峰值。";

  monthlySummaryText.textContent = `${monthLabel}共完成 ${stats.totalTodos} 项待办，完成 ${stats.totalPomodoros} 个番茄钟，坚持习惯打卡 ${stats.totalHabits} 次，记录复盘 ${stats.reviewDays} 天。${moodText}${productiveText}`;
}

function renderMonthlyReviewList(days) {
  const reviewDays = days.filter((day) => day.review?.summary);

  if (reviewDays.length === 0) {
    monthlyReviewList.innerHTML = '<p class="history-empty">本月还没有填写“一句话总结”。</p>';
    return;
  }

  monthlyReviewList.innerHTML = reviewDays.map((day) => `
    <button class="summary-row" type="button" data-date="${day.dateKey}">
      <strong>${formatReadableDate(day.dateKey)}</strong>
      <span>${escapeHtml(day.review.summary)}</span>
    </button>
  `).join("");
}

function changeSummaryMonth(offset) {
  summaryMonth = new Date(summaryMonth.getFullYear(), summaryMonth.getMonth() + offset, 1);
  renderMonthlySummary();
}

function showCurrentSummaryMonth() {
  summaryMonth = new Date();
  renderMonthlySummary();
}

function handleMonthlyReviewClick(event) {
  const button = event.target.closest(".summary-row");
  if (!button || !isDateKey(button.dataset.date)) {
    return;
  }

  selectedCalendarDate = button.dataset.date;
  calendarMonth = parseDateKey(selectedCalendarDate);
  renderCalendar();
  renderSelectedDayDetail();
  document.querySelector(".calendar-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function copyMonthlySummaryText() {
  const text = monthlySummaryText.textContent.trim();
  if (!text) {
    monthlyCopyStatus.textContent = "暂无可复制的总结。";
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    monthlyCopyStatus.textContent = "月度总结已复制。";
  }).catch(() => {
    monthlyCopyStatus.textContent = "复制失败，请手动选择文字复制。";
  });
}

function formatReadableDate(dateKey) {
  const date = parseDateKey(dateKey);
  if (!date) {
    return "--";
  }

  return `${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

function isDateKey(date) {
  return Boolean(parseDateKey(date));
}

function parseDateKey(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return null;
  }

  const [year, month, day] = date.split("-").map(Number);
  const parsedDate = new Date(year, month - 1, day);
  const isSameDate = parsedDate.getFullYear() === year
    && parsedDate.getMonth() === month - 1
    && parsedDate.getDate() === day;

  return isSameDate ? parsedDate : null;
}

function getDateKeyFromIso(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return formatDateKey(date);
}

function loadWeeklyStats() {
  // weeklyStats 的格式是：{ "2026-07-14": { todos: 1, pomodoros: 2, habits: 3 } }
  weeklyStats = hasAnyHistory(dailyHistory)
    ? buildWeeklyStatsFromDailyHistory(dailyHistory)
    : normalizeWeeklyStats(getJsonFromStorage(STORAGE_KEYS.weeklyStats, {}));
  saveWeeklyStats();
  renderWeeklyOverview();
}

function saveWeeklyStats() {
  localStorage.setItem(STORAGE_KEYS.weeklyStats, JSON.stringify(weeklyStats));
}

function normalizeWeeklyStats(stats) {
  const normalizedStats = {};

  if (!stats || typeof stats !== "object" || Array.isArray(stats)) {
    return normalizedStats;
  }

  Object.keys(stats).forEach((date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return;
    }

    normalizedStats[date] = {
      todos: getSafeCount(stats[date]?.todos),
      pomodoros: getSafeCount(stats[date]?.pomodoros),
      habits: getSafeCount(stats[date]?.habits)
    };
  });

  return normalizedStats;
}

function getSafeCount(value) {
  const count = Number(value);
  return Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
}

function renderWeeklyOverview() {
  if (!weeklyChart) {
    return;
  }

  const dates = getRecentSevenDates();
  const weeklyData = dates.map((date) => ({
    date,
    ...getStatsForDate(date)
  }));
  const totals = weeklyData.reduce((result, day) => ({
    todos: result.todos + day.todos,
    pomodoros: result.pomodoros + day.pomodoros,
    habits: result.habits + day.habits
  }), { todos: 0, pomodoros: 0, habits: 0 });
  const maxValue = Math.max(1, ...weeklyData.flatMap((day) => [day.todos, day.pomodoros, day.habits]));

  weeklyRange.textContent = `${dates[0].slice(5)} 至 ${dates[6].slice(5)}`;
  weeklyTodoTotal.textContent = totals.todos;
  weeklyPomodoroTotal.textContent = totals.pomodoros;
  weeklyHabitTotal.textContent = totals.habits;
  weeklyEmpty.hidden = totals.todos + totals.pomodoros + totals.habits > 0;
  weeklyChart.innerHTML = "";

  weeklyData.forEach((day) => {
    const item = document.createElement("div");
    item.className = "chart-day";
    item.innerHTML = `
      <div class="bar-stack" title="${day.date}">
        <span class="bar todo-bar" style="height: ${getBarHeight(day.todos, maxValue)}%;" title="待办 ${day.todos}"></span>
        <span class="bar pomodoro-bar" style="height: ${getBarHeight(day.pomodoros, maxValue)}%;" title="番茄钟 ${day.pomodoros}"></span>
        <span class="bar habit-bar" style="height: ${getBarHeight(day.habits, maxValue)}%;" title="打卡 ${day.habits}"></span>
      </div>
      <span class="chart-date">${day.date.slice(5)}</span>
      <span class="chart-values">待${day.todos} 番${day.pomodoros} 卡${day.habits}</span>
    `;
    weeklyChart.appendChild(item);
  });

  const legend = document.createElement("div");
  legend.className = "weekly-legend";
  legend.innerHTML = `
    <span><i class="legend-dot todo-bar"></i>待办</span>
    <span><i class="legend-dot pomodoro-bar"></i>番茄钟</span>
    <span><i class="legend-dot habit-bar"></i>打卡</span>
  `;
  weeklyChart.appendChild(legend);
}

function getStatsForDate(date) {
  const stats = weeklyStats[date] || {};

  return {
    todos: getSafeCount(stats.todos),
    pomodoros: getSafeCount(stats.pomodoros),
    habits: getSafeCount(stats.habits)
  };
}

function getBarHeight(value, maxValue) {
  if (value <= 0) {
    return 3;
  }

  return Math.max(10, Math.round((value / maxValue) * 100));
}

function legacyLoadPomodoroRecords() {
  // 番茄钟记录只在倒计时自然结束时新增，导出时也会一起备份
  pomodoroRecords = normalizePomodoroRecords(getJsonFromStorage(STORAGE_KEYS.pomodoroRecords, []));
  renderDataSummary();
}

function legacyAddPomodoroRecord(mode) {
  const finishedAt = new Date().toISOString();
  const record = {
    id: Date.now(),
    mode,
    minutes: timerTotalSeconds / 60,
    finishedAt
  };

  pomodoroRecords.unshift(record);
  localStorage.setItem(STORAGE_KEYS.pomodoroRecords, JSON.stringify(pomodoroRecords));
  if (mode === "focus") {
    addPomodoroToHistory(getTodayKey(), record);
  }
  renderDataSummary();
}

function legacyRenderDataSummary() {
  const focusCount = pomodoroRecords.filter((record) => record.mode === "focus").length;
  const breakCount = pomodoroRecords.filter((record) => record.mode === "break").length;

  dataSummary.textContent = pomodoroRecords.length
    ? `已记录 ${focusCount} 次专注、${breakCount} 次休息；当前有 ${habits.length} 个习惯。`
    : `暂无番茄钟记录；当前有 ${habits.length} 个习惯。`;
}

// 这里重新声明番茄钟记录相关函数，集中补上严格模式字段和完成去重逻辑。
function loadPomodoroRecords() {
  // 番茄钟记录会在倒计时自然结束或严格模式结束时写入，导出时也会一起备份。
  pomodoroRecords = normalizePomodoroRecords(getJsonFromStorage(STORAGE_KEYS.pomodoroRecords, []));
  renderDataSummary();
}

function addPomodoroRecord(mode, details = {}) {
  const finishedAt = details.finishedAt || new Date().toISOString();
  const record = {
    id: Number(details.id) || Date.now(),
    mode,
    minutes: timerTotalSeconds / 60,
    finishedAt,
    startedAt: details.startedAt || "",
    strictMode: Boolean(details.strictMode),
    task: limitText(details.task, 40),
    interruptionCount: getSafeCount(details.interruptionCount),
    interruptionDuration: Math.max(0, Number(details.interruptionDuration) || 0),
    result: details.result === "failed" ? "failed" : "completed"
  };

  // 使用固定 id 去重，避免刷新、Service Worker 更新或快速触发导致同一轮被重复写入。
  const existingRecord = pomodoroRecords.find((item) => item.id === record.id);
  if (existingRecord) {
    return existingRecord;
  }

  pomodoroRecords.unshift(record);
  localStorage.setItem(STORAGE_KEYS.pomodoroRecords, JSON.stringify(pomodoroRecords));
  if (mode === "focus" && record.result === "completed") {
    const historyDate = getDateKeyFromIso(record.finishedAt) || getTodayKey();
    addPomodoroToHistory(historyDate, record);
  }
  renderDataSummary();
  return record;
}

function renderDataSummary() {
  const focusCount = pomodoroRecords.filter((record) => record.mode === "focus" && record.result !== "failed").length;
  const breakCount = pomodoroRecords.filter((record) => record.mode === "break" && record.result !== "failed").length;
  const failedCount = pomodoroRecords.filter((record) => record.result === "failed").length;

  dataSummary.textContent = pomodoroRecords.length
    ? `已记录 ${focusCount} 次专注、${breakCount} 次休息、${failedCount} 次失败；当前有 ${habits.length} 个习惯。`
    : `暂无番茄钟记录；当前有 ${habits.length} 个习惯。`;
}

function exportDashboardData() {
  const dashboardData = {
    appName: "个人生活仪表盘",
    dataVersion: DATA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      dataVersion: DATA_VERSION,
      todos,
      note: localStorage.getItem(STORAGE_KEYS.note) || "",
      countdown: normalizeCountdown(getJsonFromStorage(STORAGE_KEYS.countdown, null)),
      theme: localStorage.getItem(STORAGE_KEYS.theme) || "light",
      pomodoroRecords,
      habits,
      weeklyStats,
      dailyHistory,
      layoutSettings
    }
  };

  const jsonText = JSON.stringify(dashboardData, null, 2);
  const blob = new Blob([jsonText], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dateText = new Date().toISOString().slice(0, 10);

  // 用临时链接触发浏览器下载，下载完成后马上释放地址
  link.href = downloadUrl;
  link.download = `life-dashboard-${dateText}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(downloadUrl);
}

function importDashboardData(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();

  reader.addEventListener("load", () => {
    try {
      const parsedData = parseJsonText(reader.result);
      const importedData = normalizeImportedData(parsedData);
      const shouldImport = confirm("导入会覆盖当前的待办、便签、倒计时、主题、番茄钟记录、习惯打卡记录、周统计、日历历史记录和工作台布局。确定继续吗？");

      if (!shouldImport) {
        return;
      }

      saveImportedData(importedData);
      refreshDashboardFromStorage();
      alert("数据导入成功。");
    } catch (error) {
      alert(`导入失败：${error.message || "请选择由本仪表盘导出的 JSON 文件。"}`);
    } finally {
      importFile.value = "";
    }
  });

  reader.readAsText(file);
}

function normalizeImportedData(parsedData) {
  // 兼容导出的完整结构，也兼容用户只保留 data 内容的情况
  const source = parsedData.data || parsedData;

  if (!source || typeof source !== "object") {
    throw new Error("数据格式不正确");
  }

  if (!hasKnownDashboardField(source)) {
    throw new Error("没有找到可识别的仪表盘数据。");
  }

  const importedTodos = Array.isArray(source.todos) ? source.todos.map(normalizeTodo) : [];
  const importedPomodoroRecords = normalizePomodoroRecords(source.pomodoroRecords);
  const importedHabits = Array.isArray(source.habits) ? source.habits.map(normalizeHabit) : [];
  let importedDailyHistory = source.dailyHistory
    ? normalizeDailyHistory(source.dailyHistory)
    : buildDailyHistoryFromImportedData(importedTodos, importedPomodoroRecords, importedHabits);
  if (!hasAnyHistory(importedDailyHistory) && source.weeklyStats) {
    importedDailyHistory = buildDailyHistoryFromWeeklyStats(normalizeWeeklyStats(source.weeklyStats));
  }
  const importedWeeklyStats = hasAnyHistory(importedDailyHistory)
    ? buildWeeklyStatsFromDailyHistory(importedDailyHistory)
    : source.weeklyStats
    ? normalizeWeeklyStats(source.weeklyStats)
    : buildStatsFromImportedData(importedTodos, importedPomodoroRecords, importedHabits);

  return {
    todos: importedTodos,
    note: typeof source.note === "string" ? source.note : "",
    countdown: source.countdown && typeof source.countdown === "object" ? source.countdown : null,
    theme: source.theme === "dark" ? "dark" : "light",
    pomodoroRecords: importedPomodoroRecords,
    habits: importedHabits,
    weeklyStats: importedWeeklyStats,
    dailyHistory: importedDailyHistory,
    layoutSettings: normalizeLayoutSettings(source.layoutSettings)
  };
}

function parseJsonText(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("JSON 文件格式不正确。");
  }
}

function hasKnownDashboardField(source) {
  return [
    "todos",
    "note",
    "countdown",
    "theme",
    "pomodoroRecords",
    "habits",
    "weeklyStats",
    "dailyHistory",
    "layoutSettings"
  ].some((key) => Object.prototype.hasOwnProperty.call(source, key));
}

function normalizePomodoroRecords(records) {
  if (!Array.isArray(records)) {
    return [];
  }

  return records
    .map(normalizeHistoryPomodoro)
    .filter((record) => getDateKeyFromIso(record.finishedAt));
}

function normalizeCountdown(countdown) {
  if (!countdown || typeof countdown !== "object" || !isDateKey(countdown.date)) {
    return null;
  }

  return {
    name: typeof countdown.name === "string" && countdown.name.trim() ? countdown.name.trim() : "我的目标",
    date: countdown.date
  };
}

function limitText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function normalizeTodo(todo) {
  // 新版本会保存 completedDate，用来在取消完成时扣回正确日期的统计
  const safeTodo = todo && typeof todo === "object" ? todo : {};
  const completed = Boolean(safeTodo.completed);
  const completedDate = isDateKey(safeTodo.completedDate) ? safeTodo.completedDate : completed ? getTodayKey() : null;

  return {
    id: Number(safeTodo.id) || Date.now() + Math.random(),
    text: typeof safeTodo.text === "string" ? safeTodo.text : "未命名待办",
    completed,
    completedDate
  };
}

function normalizeHabit(habit) {
  // 导入时做一次整理，避免缺少字段的数据影响页面显示
  const safeHabit = habit && typeof habit === "object" ? habit : {};

  return {
    id: Number(safeHabit.id) || Date.now() + Math.random(),
    name: typeof safeHabit.name === "string" && safeHabit.name.trim() ? safeHabit.name.trim() : "未命名习惯",
    checkDates: Array.isArray(safeHabit.checkDates) ? getUniqueDates(safeHabit.checkDates) : []
  };
}

function buildStatsFromImportedData(importedTodos, importedPomodoroRecords, importedHabits) {
  const rebuiltStats = {};

  importedTodos.forEach((todo) => {
    if (todo.completed && todo.completedDate) {
      addToStatsObject(rebuiltStats, todo.completedDate, "todos", 1);
    }
  });

  importedPomodoroRecords.forEach((record) => {
    if (record.mode === "focus" && record.result === "completed" && record.finishedAt) {
      const date = getDateKeyFromIso(record.finishedAt);
      if (date) {
        addToStatsObject(rebuiltStats, date, "pomodoros", 1);
      }
    }
  });

  importedHabits.forEach((habit) => {
    getUniqueDates(habit.checkDates).forEach((date) => {
      addToStatsObject(rebuiltStats, date, "habits", 1);
    });
  });

  return rebuiltStats;
}

function buildDailyHistoryFromImportedData(importedTodos, importedPomodoroRecords, importedHabits) {
  const rebuiltHistory = {};

  importedTodos.forEach((todo) => {
    if (todo.completed && todo.completedDate) {
      addTodoToHistoryObject(rebuiltHistory, todo.completedDate, todo);
    }
  });

  importedPomodoroRecords.forEach((record) => {
    if (record.mode === "focus" && record.result === "completed") {
      const date = getDateKeyFromIso(record.finishedAt);
      if (date) {
        addPomodoroToHistoryObject(rebuiltHistory, date, record);
      }
    }
  });

  importedHabits.forEach((habit) => {
    getUniqueDates(habit.checkDates).forEach((date) => {
      addHabitToHistoryObject(rebuiltHistory, date, habit);
    });
  });

  return rebuiltHistory;
}

function buildDailyHistoryFromWeeklyStats(stats) {
  const rebuiltHistory = {};

  Object.keys(stats).forEach((date) => {
    if (!isDateKey(date)) {
      return;
    }

    rebuiltHistory[date] = { todos: [], pomodoros: [], habits: [], review: null };

    for (let index = 0; index < stats[date].todos; index += 1) {
      rebuiltHistory[date].todos.push({
        id: Date.now() + Math.random(),
        text: "旧版导入待办记录",
        completedAt: `${date}T00:00:00`
      });
    }

    for (let index = 0; index < stats[date].pomodoros; index += 1) {
      rebuiltHistory[date].pomodoros.push({
        id: Date.now() + Math.random(),
        mode: "focus",
        minutes: 25,
        finishedAt: `${date}T00:00:00`,
        result: "completed"
      });
    }

    for (let index = 0; index < stats[date].habits; index += 1) {
      rebuiltHistory[date].habits.push({
        habitId: Date.now() + Math.random(),
        name: "旧版导入习惯记录",
        checkedAt: `${date}T00:00:00`
      });
    }
  });

  return rebuiltHistory;
}

function addToStatsObject(stats, date, type, change) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return;
  }

  stats[date] = stats[date] || { todos: 0, pomodoros: 0, habits: 0 };
  stats[date][type] = Math.max(0, getSafeCount(stats[date][type]) + change);
}

function saveImportedData(importedData) {
  localStorage.setItem(STORAGE_KEYS.dataVersion, String(DATA_VERSION));
  localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(importedData.todos));
  localStorage.setItem(STORAGE_KEYS.note, importedData.note);
  localStorage.setItem(STORAGE_KEYS.theme, importedData.theme);
  localStorage.setItem(STORAGE_KEYS.pomodoroRecords, JSON.stringify(importedData.pomodoroRecords));
  localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(importedData.habits));
  localStorage.setItem(STORAGE_KEYS.weeklyStats, JSON.stringify(importedData.weeklyStats));
  localStorage.setItem(STORAGE_KEYS.dailyHistory, JSON.stringify(importedData.dailyHistory));
  localStorage.setItem(STORAGE_KEYS.layoutSettings, JSON.stringify(importedData.layoutSettings));
  localStorage.removeItem(STORAGE_KEYS.strictPomodoroSession);

  if (importedData.countdown) {
    localStorage.setItem(STORAGE_KEYS.countdown, JSON.stringify(importedData.countdown));
  } else {
    localStorage.removeItem(STORAGE_KEYS.countdown);
  }
}

function clearAllData() {
  const firstConfirm = confirm("确定要清空全部数据吗？这会删除待办、便签、倒计时、主题、番茄钟记录、习惯打卡记录、周统计和日历历史记录，并恢复默认布局。");
  if (!firstConfirm) {
    return;
  }

  const secondConfirm = confirm("请再次确认：清空后无法从浏览器中恢复，是否继续？");
  if (!secondConfirm) {
    return;
  }

  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  refreshDashboardFromStorage();
  alert("全部数据已清空。");
}

function refreshDashboardFromStorage() {
  pausePomodoro();
  loadTheme();
  loadTodos();
  loadNote();
  loadCountdown();
  loadPomodoroRecords();
  loadHabits();
  loadDailyHistory();
  loadTodayReview();
  loadWeeklyStats();
  renderMonthlySummary();
  loadLayoutSettings();
  switchTimerMode("focus");
  noteStatus.textContent = "便签会自动保存";
}

function getJsonFromStorage(key, fallbackValue) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallbackValue;
  } catch (error) {
    return fallbackValue;
  }
}

function escapeHtml(text) {
  // 把用户输入转成安全文本，避免输入内容被当成 HTML 执行
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
