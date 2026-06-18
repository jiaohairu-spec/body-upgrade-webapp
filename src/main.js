const STORE_KEYS = [
  "userData",
  "pushupHistory",
  "trainingHistory",
  "nutritionHistory",
  "nutritionSubmission",
  "stepHistory",
  "outdoorHistory",
  "recoveryHistory",
  "redlineHistory",
  "redlineSubmission",
  "focusHistory",
  "bodyMetricsHistory",
  "sleepHistory"
];

const redlines = [
  { name: "不熬夜", key: "noLateNight" },
  { name: "不喝奶茶", key: "noTeaDrink" },
  { name: "不喝含糖饮料", key: "noSugarDrink" },
  { name: "不吃甜品", key: "noSweets" },
  { name: "不吃零食", key: "noSnacks" },
  { name: "不吃油炸", key: "noFried" },
  { name: "不暴饮暴食", key: "noOvereating" },
  { name: "不吃夜宵", key: "noLateNightFood" }
];

const focusItems = [
  { id: "nofap", name: "今天不手淫" },
  { id: "nofap_content", name: "今天不观看色情内容" },
  { id: "nofap_av", name: "今天不看成人视频/AV" },
  { id: "nofap_search", name: "不主动搜索色情" },
  { id: "nofap_bed", name: "睡前不浏览刺激内容" },
  { id: "nofap_shortvideo", name: "今天不刷短视频/刺激内容" }
];

const trainings = [
  { id: "goblet", name: "高脚杯深蹲", exp: 10 },
  { id: "dumbbell-bench", name: "哑铃卧推", exp: 10 },
  { id: "single-row", name: "单臂哑铃划船", exp: 10 }
];

const recipes = {
  breakfast: ["鸡蛋 + 无糖酸奶 + 燕麦", "全麦吐司 + 鸡胸肉/金枪鱼 + 番茄", "豆浆 + 鸡蛋 + 一个水果"],
  lunch: ["米饭半碗 + 瘦肉/鱼 + 两份蔬菜", "牛肉蔬菜饭 + 紫菜汤", "鸡胸肉沙拉 + 玉米/红薯"],
  dinner: ["鱼/虾/豆腐 + 大量蔬菜 + 少量主食", "番茄鸡蛋 + 青菜 + 红薯", "清汤面 + 鸡蛋 + 绿叶菜"]
};

const state = {
  route: "home",
  toast: "",
  trainingInputs: {},
  nutritionInputs: {},
  jsonText: "",
  timers: {}
};

function today(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function get(key, fallback = {}) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function set(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initUserData() {
  let userData = get("userData", null);
  if (!userData) {
    userData = {
      level: 1,
      totalExp: 0,
      consecutiveDays: 0,
      lastCheckDate: "",
      habits: [],
      todayHabits: [],
      trainingRecords: [],
      redlineRecords: [],
      bossProgress: 0,
      bossHP: 100,
      currentBoss: 0,
      settings: {
        bedtime: "23:00",
        pushupGoal: 20,
        vibrationEnabled: true,
        animationEnabled: true,
        enabledRedlines: [true, true, true, true, true, true, true, true],
        walkStart: 20,
        hideFocusGuard: false
      }
    };
  }
  userData.settings = {
    bedtime: "23:00",
    pushupGoal: 20,
    vibrationEnabled: true,
    animationEnabled: true,
    enabledRedlines: [true, true, true, true, true, true, true, true],
    walkStart: 20,
    hideFocusGuard: false,
    ...(userData.settings || {})
  };
  if (userData.lastCheckDate !== today()) {
    userData.lastCheckDate = today();
    userData.todayHabits = [];
    userData.redlineRecords = redlines.map((item) => ({ name: item.name, checked: false }));
  }
  set("userData", userData);
  return userData;
}

function addExperience(exp, bossDamage = 0) {
  const userData = initUserData();
  userData.totalExp = (userData.totalExp || 0) + exp;
  let required = 100;
  while (userData.totalExp >= required && userData.level < 90) {
    userData.totalExp -= required;
    userData.level += 1;
    required = 100 + (userData.level - 1) * 50;
  }
  userData.bossProgress = Math.min(100, (userData.bossProgress || 0) + bossDamage);
  if (userData.bossProgress >= 100) {
    userData.currentBoss = Math.min(5, (userData.currentBoss || 0) + 1);
    userData.bossProgress = userData.currentBoss >= 5 ? 100 : 0;
  }
  set("userData", userData);
}

function toast(message) {
  state.toast = message;
  render();
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 1800);
}

function nav(route) {
  state.route = route;
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
}

function pct(value, max) {
  return `${Math.max(0, Math.min(100, Math.round((value / max) * 100)))}%`;
}

function levelLabel(level) {
  return { micro: "微行动", standard: "标准行动", challenge: "挑战行动" }[level] || "未完成";
}

function inputNumber(id, value = 0, attrs = "") {
  return `<input class="input" id="${id}" type="number" inputmode="numeric" min="0" value="${value}" ${attrs}>`;
}

function switchButton(on, action, label = "") {
  return `<button class="switch ${on ? "on" : ""}" data-action="${action}" aria-label="${label}"><span></span></button>`;
}

function summary() {
  const userData = initUserData();
  const pushups = get("pushupHistory", {});
  const stepHistory = get("stepHistory", {});
  const t = today();
  const dayIndex = Math.min(90, Math.max(1, Object.keys(pushups).length || 1));
  return {
    userData,
    dayIndex,
    pushup: pushups[t],
    steps: stepHistory[t]?.steps || 0,
    bossProgress: userData.bossProgress || 0
  };
}

function homeView() {
  const s = summary();
  const focusHistory = get("focusHistory", {});
  const recoveryHistory = get("recoveryHistory", {});
  const focusDone = focusHistory[today()]?.rewarded;
  const recoveryDone = recoveryHistory[today()]?.fullRewarded || recoveryHistory[today()]?.microDone;
  return `
    <div class="dashboard">
      <div class="metric"><strong>${s.dayIndex}/90</strong><span>闯关进度</span></div>
      <div class="metric"><strong>Lv.${s.userData.level}</strong><span>${s.userData.totalExp} 经验</span></div>
      <div class="metric"><strong>${s.bossProgress}%</strong><span>周Boss</span></div>
    </div>
    <section class="section">
      <div class="section-title"><h2>今日核心</h2><small>${today()}</small></div>
      <div class="grid two">
        <button class="card" data-nav="focus">
          <h3>专注守护</h3>
          <p class="muted">${focusDone ? "已完成" : "待确认"}</p>
        </button>
        <button class="card" data-nav="recovery">
          <h3>恢复训练</h3>
          <p class="muted">${recoveryDone ? "已完成" : "今天可做 1 分钟"}</p>
        </button>
      </div>
    </section>
    <section class="section">
      <div class="section-title"><h2>今日总览</h2><span class="pill">当前Boss</span></div>
      <div class="stack">
        <div><div class="row"><strong>周Boss</strong><span>${s.bossProgress}%</span></div><div class="progress"><i style="--value:${s.bossProgress}%"></i></div></div>
        <div class="row"><span>每天1个俯卧撑</span><strong>${s.pushup ? `${s.pushup.count} 个` : "未记录"}</strong></div>
        <div class="row"><span>今日走路</span><strong>${s.steps} 步</strong></div>
      </div>
    </section>
  `;
}

function habitsView() {
  const hist = get("pushupHistory", {});
  const item = hist[today()];
  return `
    <section class="section">
      <div class="section-title"><h2>每天1个俯卧撑</h2><span class="pill">${item ? levelLabel(item.level) : "未完成"}</span></div>
      <div class="field"><label>今天完成次数</label>${inputNumber("pushup-count", item?.count || 1)}</div>
      <div class="field"><label>动作类型</label>
        <select id="pushup-type" class="input">
          <option value="standard">标准俯卧撑</option>
          <option value="wall">墙壁俯卧撑</option>
          <option value="bench">扶凳俯卧撑</option>
          <option value="knee">跪姿俯卧撑</option>
        </select>
      </div>
      <button class="btn accent" data-action="save-pushup" ${item ? "disabled" : ""}>记录俯卧撑</button>
      <p class="muted">1个也算启动。10个为标准行动，20个为挑战行动。</p>
    </section>
  `;
}

function walkView() {
  const userData = initUserData();
  const hist = get("stepHistory", {});
  const t = today();
  const y = today(-1);
  const yesterdaySteps = hist[y]?.steps || 0;
  const maxStable = 12000;
  const base = userData.settings.walkStart || 20;
  const target = Math.min(maxStable, Math.max(base, yesterdaySteps + 1));
  const steps = hist[t]?.steps || 0;
  const level = hist[t]?.awardedLevel || "none";
  return `
    <section class="section">
      <div class="section-title"><h2>每日走路</h2><span class="pill">${levelLabel(level)}</span></div>
      <div class="dashboard">
        <div class="metric"><strong>${base}</strong><span>基础步数</span></div>
        <div class="metric"><strong>${target}</strong><span>今日目标</span></div>
        <div class="metric"><strong>${maxStable}</strong><span>稳定上限</span></div>
      </div>
      <div class="field"><label>今日步数</label>${inputNumber("steps-count", steps)}</div>
      <div class="grid two">
        <button class="ghost" data-action="add-steps" data-add="20">+20</button>
        <button class="ghost" data-action="add-steps" data-add="100">+100</button>
      </div>
      <button class="btn" data-action="claim-walk">领取走路经验</button>
      <p class="muted">${steps >= target ? `比昨天多 ${steps - yesterdaySteps} 步，成长目标完成。` : `先完成 ${base} 步，再尽量比昨天多 1 步。`}</p>
    </section>
  `;
}

function trainingView() {
  const hist = get("trainingHistory", {});
  const todayData = hist[today()] || {};
  return `
    <section class="section">
      <div class="section-title"><h2>力量训练</h2><small>每项 10 经验</small></div>
      <div class="stack">
        ${trainings
          .map((item) => {
            const saved = todayData[item.id] || {};
            return `<div class="card">
              <h3>${item.name}</h3>
              <div class="grid two">
                <div class="field"><label>次数</label>${inputNumber(`reps-${item.id}`, saved.reps || "")}</div>
                <div class="field"><label>组数</label>${inputNumber(`sets-${item.id}`, saved.sets || "")}</div>
              </div>
              <button class="btn" data-action="save-training" data-id="${item.id}">保存记录</button>
            </div>`;
          })
          .join("")}
      </div>
    </section>
  `;
}

function nutritionView() {
  const hist = get("nutritionHistory", {});
  const data = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  const mealIds = [
    ["breakfast", "早餐"],
    ["lunch", "午餐"],
    ["dinner", "晚餐"]
  ];
  const totals = nutritionTotals(data);
  return `
    <section class="section">
      <div class="section-title"><h2>饮食与营养</h2><span class="pill">${totals.calories} kcal</span></div>
      <div class="row"><strong>饮水</strong><span>${data.waterIntake || 0}/2000 ml</span></div>
      <div class="progress"><i style="--value:${pct(data.waterIntake || 0, 2000)}"></i></div>
      <div class="grid two"><button class="ghost" data-action="add-water">+250ml</button><button class="ghost" data-action="clear-water">清零</button></div>
      <div class="dashboard">
        <div class="metric"><strong>${totals.protein}</strong><span>蛋白质 g</span></div>
        <div class="metric"><strong>${totals.carbs}</strong><span>碳水 g</span></div>
        <div class="metric"><strong>${totals.fat}</strong><span>脂肪 g</span></div>
      </div>
      <div class="stack">
        ${mealIds.map(([id, name]) => mealEditor(id, name, data.meals?.[id] || {})).join("")}
      </div>
      <button class="btn accent" data-action="submit-nutrition">提交饮食经验</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>参考食谱</h2></div>
      ${Object.entries(recipes)
        .map(([key, list]) => `<div class="recipe"><strong>${{ breakfast: "早餐", lunch: "午餐", dinner: "晚餐" }[key]}</strong><p>${list.join("；")}</p></div>`)
        .join("")}
    </section>
  `;
}

function mealEditor(id, name, meal) {
  return `<div class="card">
    <div class="row"><h3>${name}</h3>${switchButton(!!meal.eaten, `toggle-meal:${id}`, "已吃")}</div>
    <div class="row"><span class="muted">健康选择</span>${switchButton(!!meal.healthy, `toggle-healthy:${id}`, "健康选择")}</div>
    <div class="grid two">
      <div class="field"><label>蛋白质</label>${inputNumber(`protein-${id}`, meal.protein || "")}</div>
      <div class="field"><label>碳水</label>${inputNumber(`carbs-${id}`, meal.carbs || "")}</div>
    </div>
    <div class="field"><label>脂肪</label>${inputNumber(`fat-${id}`, meal.fat || "")}</div>
    <div class="field"><label>备注</label><textarea class="input" id="notes-${id}">${meal.notes || ""}</textarea></div>
    <button class="ghost" data-action="save-meal" data-id="${id}">保存${name}</button>
  </div>`;
}

function nutritionTotals(data) {
  const meals = Object.values(data.meals || {});
  const snacks = Object.values(data.snacks || {});
  const all = meals.concat(snacks);
  const protein = all.reduce((s, m) => s + Number(m.protein || 0), 0);
  const carbs = all.reduce((s, m) => s + Number(m.carbs || 0), 0);
  const fat = all.reduce((s, m) => s + Number(m.fat || 0), 0);
  return { protein, carbs, fat, calories: Math.round(protein * 4 + carbs * 4 + fat * 9) };
}

function healthView() {
  const sleep = get("sleepHistory", {});
  const outdoor = get("outdoorHistory", {});
  const metrics = get("bodyMetricsHistory", {});
  const sleepData = sleep[today()] || {};
  const outdoorData = outdoor[today()] || { minutes: 0, rewarded: false };
  const metric = metrics[today()] || {};
  return `
    <section class="section">
      <div class="section-title"><h2>睡眠</h2><span class="pill">${sleepData.rewarded ? "已领取" : "未领取"}</span></div>
      <div class="grid two">
        <div class="field"><label>入睡时间</label><input class="input" id="sleep-bed" type="time" value="${sleepData.bedtime || ""}"></div>
        <div class="field"><label>起床时间</label><input class="input" id="sleep-wake" type="time" value="${sleepData.wakeTime || ""}"></div>
      </div>
      <button class="btn" data-action="save-sleep">保存睡眠</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>户外自然光</h2><span>${outdoorData.minutes || 0}/15 分钟</span></div>
      <div class="progress"><i style="--value:${pct(outdoorData.minutes || 0, 15)}"></i></div>
      <div class="grid two">
        <button class="ghost" data-action="add-outdoor" data-add="5">+5分钟</button>
        <button class="ghost" data-action="add-outdoor" data-add="15">+15分钟</button>
      </div>
      <button class="btn" data-action="claim-outdoor">领取自然光经验</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>健康红线</h2></div>
      ${redlineList()}
      <div class="grid two">
        <button class="ghost" data-action="guard-all">全部守住</button>
        <button class="btn accent" data-action="submit-redlines">提交红线</button>
      </div>
    </section>
    <section class="section">
      <div class="section-title"><h2>身体指标</h2></div>
      <div class="grid two">
        <div class="field"><label>体重 kg</label><input class="input" id="weight" type="number" inputmode="decimal" value="${metric.weight || ""}"></div>
        <div class="field"><label>体脂 %</label><input class="input" id="bodyfat" type="number" inputmode="decimal" value="${metric.bodyFat || ""}"></div>
      </div>
      <button class="btn" data-action="save-metrics">保存指标</button>
    </section>
  `;
}

function redlineList() {
  const hist = get("redlineHistory", {});
  const todayData = hist[today()] || {};
  return redlines
    .map((item) => `<div class="check-row"><strong>${item.name}</strong>${switchButton(!!todayData[item.key], `toggle-redline:${item.key}`, item.name)}</div>`)
    .join("");
}

function focusView() {
  const hist = get("focusHistory", {});
  const data = hist[today()] || { items: {}, rewarded: false };
  return `
    <section class="section">
      <div class="section-title"><h2>专注守护</h2><span class="pill">${data.rewarded ? "已完成" : "待确认"}</span></div>
      ${focusItems
        .map((item) => `<div class="check-row"><strong>${item.name}</strong>${switchButton(!!data.items?.[item.id]?.checked, `toggle-focus:${item.id}`, item.name)}</div>`)
        .join("")}
      <button class="btn accent" data-action="focus-all">全部完成</button>
    </section>
  `;
}

function recoveryView() {
  const hist = get("recoveryHistory", {});
  const data = hist[today()] || {};
  return `
    <section class="section">
      <div class="section-title"><h2>恢复训练</h2><span class="pill">${data.fullRewarded ? "完整完成" : data.microDone ? "微习惯完成" : "未完成"}</span></div>
      <div class="stack">
        <button class="btn accent" data-action="recovery-micro">完成 1 分钟恢复</button>
        <button class="ghost" data-action="add-breathing">记录 5 分钟慢呼吸</button>
        <button class="ghost" data-action="add-pelvic">记录 10 次控制训练</button>
        <button class="ghost" data-action="scan-done">完成身体扫描</button>
      </div>
      <div class="dashboard">
        <div class="metric"><strong>${data.breathingMinutes || 0}</strong><span>呼吸分钟</span></div>
        <div class="metric"><strong>${data.pelvicCount || 0}</strong><span>控制次数</span></div>
        <div class="metric"><strong>${data.scanDone ? "是" : "否"}</strong><span>扫描</span></div>
      </div>
    </section>
  `;
}

function historyView() {
  const sections = [
    ["俯卧撑", "pushupHistory", (x) => `${x.count || 0} 个，${levelLabel(x.level)}`],
    ["走路", "stepHistory", (x) => `${x.steps || 0} 步，${levelLabel(x.awardedLevel)}`],
    ["训练", "trainingHistory", (x) => Object.keys(x).join("、") || "已记录"],
    ["饮食", "nutritionSubmission", (x) => `${x.totalCalories || 0} kcal，${x.exp || 0} 经验`],
    ["自然光", "outdoorHistory", (x) => `${x.minutes || 0} 分钟`],
    ["恢复", "recoveryHistory", (x) => `${x.breathingMinutes || 0} 分钟呼吸`],
    ["红线", "redlineSubmission", (x) => `守住 ${x.guardedCount || 0} 项`]
  ];
  return `
    <section class="section">
      <div class="section-title"><h2>历史记录</h2><small>最近 10 天</small></div>
      ${sections
        .map(([title, key, fmt]) => {
          const rows = Object.entries(get(key, {})).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 10);
          return `<div class="card"><h3>${title}</h3>${rows.length ? rows.map(([date, value]) => `<div class="history-item"><strong>${date}</strong><p class="muted">${fmt(value)}</p></div>`).join("") : `<p class="muted">暂无记录</p>`}</div>`;
        })
        .join("")}
    </section>
  `;
}

function settingsView() {
  const userData = initUserData();
  return `
    <section class="section">
      <div class="section-title"><h2>设置</h2></div>
      <div class="grid two">
        <div class="field"><label>睡觉目标</label><input class="input" id="setting-bedtime" type="time" value="${userData.settings.bedtime}"></div>
        <div class="field"><label>走路起点</label>${inputNumber("setting-walk-start", userData.settings.walkStart)}</div>
      </div>
      <button class="btn" data-action="save-settings">保存设置</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>JSON 数据</h2><small>只导出本机数据</small></div>
      <div class="grid two">
        <button class="ghost" data-action="export-json">导出 JSON</button>
        <button class="ghost" data-action="pick-json">导入 JSON</button>
      </div>
      <input id="json-file" class="hidden-file" type="file" accept="application/json">
      <textarea class="input" id="json-text" placeholder="也可以粘贴 JSON 后导入">${state.jsonText}</textarea>
      <button class="btn" data-action="import-json-text">导入文本</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>本地数据</h2></div>
      <button class="danger-btn" data-action="reset-data">清空本机记录</button>
    </section>
  `;
}

function toolsView() {
  return `
    <div class="tabs">
      ${[
        ["habits", "微习惯"],
        ["walk", "走路"],
        ["training", "训练"],
        ["nutrition", "饮食"],
        ["health", "健康"]
      ]
        .map(([id, label]) => `<button class="tab ${state.route === id ? "active" : ""}" data-nav="${id}">${label}</button>`)
        .join("")}
    </div>
    ${{
      habits: habitsView,
      walk: walkView,
      training: trainingView,
      nutrition: nutritionView,
      health: healthView
    }[state.route]()}
  `;
}

function render() {
  initUserData();
  const titles = {
    home: ["身体升级计划", "90天闯关，今天只要继续。"],
    habits: ["今日行动", "微习惯、走路、训练和饮食记录。"],
    walk: ["今日行动", "微习惯、走路、训练和饮食记录。"],
    training: ["今日行动", "微习惯、走路、训练和饮食记录。"],
    nutrition: ["今日行动", "微习惯、走路、训练和饮食记录。"],
    health: ["今日行动", "健康红线、睡眠、自然光和指标。"],
    focus: ["专注守护", "此页内容只在进入后显示。"],
    recovery: ["恢复训练", "保底模式也算完成今天。"],
    history: ["历史记录", "查看最近记录和完成趋势。"],
    settings: ["设置与数据", "导入导出 JSON，数据只在本机。"]
  };
  const [title, sub] = titles[state.route] || titles.home;
  const content =
    state.route === "home"
      ? homeView()
      : ["habits", "walk", "training", "nutrition", "health"].includes(state.route)
        ? toolsView()
        : state.route === "focus"
          ? focusView()
          : state.route === "recovery"
            ? recoveryView()
            : state.route === "history"
              ? historyView()
              : settingsView();

  document.querySelector("#app").innerHTML = `
    <main class="app-shell">
      <header class="topbar"><h1>${title}</h1><p>${sub}</p></header>
      ${content}
      ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
    </main>
    <nav class="bottom-nav">
      ${[
        ["home", "⌂", "首页"],
        ["habits", "+", "今日"],
        ["focus", "◉", "守护"],
        ["history", "≡", "历史"],
        ["settings", "⚙", "设置"]
      ]
        .map(([id, icon, label]) => `<button class="nav-btn ${state.route === id ? "active" : ""}" data-nav="${id}"><strong>${icon}</strong>${label}</button>`)
        .join("")}
    </nav>
  `;
}

function savePushup() {
  const hist = get("pushupHistory", {});
  const t = today();
  if (hist[t]) return toast("今天已经记录过了");
  const count = Math.max(1, Number(document.querySelector("#pushup-count").value || 1));
  const type = document.querySelector("#pushup-type").value;
  const level = count >= 20 ? "challenge" : count >= 10 ? "standard" : "micro";
  const exp = level === "challenge" ? 15 : level === "standard" ? 10 : 3;
  hist[t] = { count, level, type, time: Date.now() };
  set("pushupHistory", hist);
  const userData = initUserData();
  userData.consecutiveDays = (userData.consecutiveDays || 0) + 1;
  set("userData", userData);
  addExperience(exp, 1);
  toast(`完成，获得 ${exp} 经验`);
}

function saveTraining(id) {
  const reps = Number(document.querySelector(`#reps-${CSS.escape(id)}`).value || 0);
  const sets = Number(document.querySelector(`#sets-${CSS.escape(id)}`).value || 0);
  if (reps <= 0 || sets <= 0) return toast("请输入有效次数和组数");
  const hist = get("trainingHistory", {});
  hist[today()] = hist[today()] || {};
  hist[today()][id] = { reps, sets, timestamp: Date.now() };
  set("trainingHistory", hist);
  addExperience(10, 1);
  toast("训练已保存，获得 10 经验");
}

function saveMeal(id) {
  const hist = get("nutritionHistory", {});
  hist[today()] = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  hist[today()].meals[id] = {
    ...(hist[today()].meals[id] || {}),
    protein: Number(document.querySelector(`#protein-${id}`).value || 0),
    carbs: Number(document.querySelector(`#carbs-${id}`).value || 0),
    fat: Number(document.querySelector(`#fat-${id}`).value || 0),
    notes: document.querySelector(`#notes-${id}`).value || ""
  };
  set("nutritionHistory", hist);
  toast("餐食已保存");
}

function toggleMeal(id, field) {
  const hist = get("nutritionHistory", {});
  hist[today()] = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  hist[today()].meals[id] = hist[today()].meals[id] || { eaten: false, healthy: false };
  hist[today()].meals[id][field] = !hist[today()].meals[id][field];
  set("nutritionHistory", hist);
}

function addWater(delta) {
  const hist = get("nutritionHistory", {});
  hist[today()] = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  hist[today()].waterIntake = Math.max(0, Math.min(4000, (hist[today()].waterIntake || 0) + delta));
  set("nutritionHistory", hist);
}

function submitNutrition() {
  const submission = get("nutritionSubmission", {});
  if (submission[today()]) return toast("今天的饮食已提交过了");
  const hist = get("nutritionHistory", {});
  const data = hist[today()] || { waterIntake: 0, meals: {} };
  const totals = nutritionTotals(data);
  const meals = Object.values(data.meals || {});
  const healthyMeals = meals.filter((m) => m.eaten && m.healthy).length;
  const completedMeals = meals.filter((m) => m.eaten).length;
  let exp = 0;
  if ((data.waterIntake || 0) >= 2000) exp += 5;
  if (completedMeals >= 2) exp += 5;
  if (healthyMeals >= 2) exp += 5;
  if (!exp) return toast("请先完成饮食记录");
  submission[today()] = { ...totals, totalProtein: totals.protein, totalCarbs: totals.carbs, totalFat: totals.fat, totalCalories: totals.calories, completedMeals, healthyMeals, waterIntake: data.waterIntake || 0, exp, timestamp: Date.now() };
  set("nutritionSubmission", submission);
  addExperience(exp, 1);
  toast(`饮食已提交，获得 ${exp} 经验`);
}

function claimWalk() {
  const userData = initUserData();
  const hist = get("stepHistory", {});
  const t = today();
  const ySteps = hist[today(-1)]?.steps || 0;
  const steps = Number(document.querySelector("#steps-count")?.value || hist[t]?.steps || 0);
  const base = userData.settings.walkStart || 20;
  const target = Math.min(12000, Math.max(base, ySteps + 1));
  const level = steps >= 12000 ? "challenge" : steps >= target ? "standard" : steps >= base ? "micro" : "none";
  const exp = level === "challenge" ? 30 : level === "standard" ? 20 : level === "micro" ? 5 : 0;
  hist[t] = { ...(hist[t] || {}), steps, awardedLevel: hist[t]?.awardedLevel || "none" };
  const order = { none: 0, micro: 1, standard: 2, challenge: 3 };
  if (order[level] <= order[hist[t].awardedLevel]) {
    set("stepHistory", hist);
    return toast("已领取或当前未达更高档次");
  }
  hist[t].awardedLevel = level;
  set("stepHistory", hist);
  addExperience(exp, 1);
  toast(`走路获得 ${exp} 经验`);
}

function updateSteps(delta = 0) {
  const hist = get("stepHistory", {});
  const t = today();
  const input = document.querySelector("#steps-count");
  const value = Math.max(0, Number(input?.value || hist[t]?.steps || 0) + delta);
  hist[t] = { ...(hist[t] || {}), steps: value, awardedLevel: hist[t]?.awardedLevel || "none" };
  set("stepHistory", hist);
}

function saveSleep() {
  const hist = get("sleepHistory", {});
  const bedtime = document.querySelector("#sleep-bed").value;
  const wakeTime = document.querySelector("#sleep-wake").value;
  hist[today()] = { bedtime, wakeTime, rewarded: true, timestamp: Date.now() };
  set("sleepHistory", hist);
  addExperience(5);
  toast("睡眠已保存，获得 5 经验");
}

function addOutdoor(add) {
  const hist = get("outdoorHistory", {});
  hist[today()] = hist[today()] || { minutes: 0, rewarded: false };
  hist[today()].minutes = Math.max(0, (hist[today()].minutes || 0) + add);
  set("outdoorHistory", hist);
}

function claimOutdoor() {
  const hist = get("outdoorHistory", {});
  const data = hist[today()] || { minutes: 0, rewarded: false };
  if (data.minutes < 15) return toast("自然光不足，先补够 15 分钟");
  if (data.rewarded) return toast("今天已经领取过奖励");
  data.rewarded = true;
  hist[today()] = data;
  set("outdoorHistory", hist);
  addExperience(10);
  toast("自然光获得 10 经验");
}

function toggleRedline(key) {
  const hist = get("redlineHistory", {});
  hist[today()] = hist[today()] || {};
  hist[today()][key] = !hist[today()][key];
  set("redlineHistory", hist);
}

function submitRedlines() {
  const hist = get("redlineHistory", {});
  const data = hist[today()] || {};
  const guardedCount = redlines.filter((item) => data[item.key]).length;
  const exp = guardedCount === 8 ? 20 : guardedCount * 3;
  const submission = get("redlineSubmission", {});
  submission[today()] = { guardedCount, allGuarded: guardedCount === 8, exp, damageBonus: guardedCount === 8 ? 5 : guardedCount, timestamp: Date.now() };
  set("redlineSubmission", submission);
  if (exp) addExperience(exp, guardedCount === 8 ? 5 : guardedCount);
  toast(`红线已提交，获得 ${exp} 经验`);
}

function toggleFocus(id) {
  const hist = get("focusHistory", {});
  hist[today()] = hist[today()] || { items: {}, rewarded: false };
  hist[today()].items[id] = { checked: !hist[today()].items[id]?.checked };
  const all = focusItems.every((item) => hist[today()].items[item.id]?.checked);
  if (all && !hist[today()].rewarded) {
    hist[today()].rewarded = true;
    addExperience(15, 2);
    toast("专注守护完成，获得 15 经验");
  }
  set("focusHistory", hist);
}

function markFocusAll() {
  const hist = get("focusHistory", {});
  hist[today()] = hist[today()] || { items: {}, rewarded: false };
  focusItems.forEach((item) => {
    hist[today()].items[item.id] = { checked: true };
  });
  if (!hist[today()].rewarded) {
    hist[today()].rewarded = true;
    addExperience(15, 2);
    toast("专注守护完成，获得 15 经验");
  }
  set("focusHistory", hist);
}

function recoveryUpdate(kind) {
  const hist = get("recoveryHistory", {});
  const data = hist[today()] || { breathingMinutes: 0, pelvicCount: 0, scanDone: false, microDone: false, fullRewarded: false };
  if (kind === "micro") {
    if (!data.microDone) addExperience(3);
    data.microDone = true;
  }
  if (kind === "breathing") data.breathingMinutes = Math.max(data.breathingMinutes || 0, 5);
  if (kind === "pelvic") data.pelvicCount = Math.max(data.pelvicCount || 0, 10);
  if (kind === "scan") data.scanDone = true;
  if (!data.fullRewarded && (data.breathingMinutes || 0) >= 5 && (data.pelvicCount || 0) >= 10 && data.scanDone) {
    data.fullRewarded = true;
    addExperience(5, 10);
    toast("恢复训练完整完成，获得 5 经验");
  }
  hist[today()] = data;
  set("recoveryHistory", hist);
}

function saveMetrics() {
  const hist = get("bodyMetricsHistory", {});
  hist[today()] = {
    weight: Number(document.querySelector("#weight").value || 0) || "",
    bodyFat: Number(document.querySelector("#bodyfat").value || 0) || "",
    time: Date.now()
  };
  set("bodyMetricsHistory", hist);
  toast("身体指标已保存");
}

function saveSettings() {
  const userData = initUserData();
  userData.settings.bedtime = document.querySelector("#setting-bedtime").value || "23:00";
  userData.settings.walkStart = Number(document.querySelector("#setting-walk-start").value || 20);
  set("userData", userData);
  toast("设置已保存");
}

function exportJson() {
  const payload = {
    app: "身体升级计划-WebApp",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: Object.fromEntries(STORE_KEYS.map((key) => [key, get(key, key === "userData" ? initUserData() : {})]))
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `body-upgrade-${today()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJsonText(text) {
  try {
    const parsed = JSON.parse(text);
    const data = parsed.data || parsed;
    STORE_KEYS.forEach((key) => {
      if (data[key]) set(key, data[key]);
    });
    initUserData();
    toast("JSON 已导入");
  } catch {
    toast("JSON 格式无效");
  }
}

document.addEventListener("click", (event) => {
  const navTarget = event.target.closest("[data-nav]")?.dataset.nav;
  if (navTarget) return nav(navTarget);
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const [name, arg] = action.split(":");
  if (name === "save-pushup") savePushup();
  if (name === "save-training") saveTraining(el.dataset.id);
  if (name === "save-meal") saveMeal(el.dataset.id);
  if (name === "toggle-meal") toggleMeal(arg, "eaten");
  if (name === "toggle-healthy") toggleMeal(arg, "healthy");
  if (name === "add-water") addWater(250);
  if (name === "clear-water") addWater(-9999);
  if (name === "submit-nutrition") submitNutrition();
  if (name === "add-steps") updateSteps(Number(el.dataset.add || 0));
  if (name === "claim-walk") claimWalk();
  if (name === "save-sleep") saveSleep();
  if (name === "add-outdoor") addOutdoor(Number(el.dataset.add || 0));
  if (name === "claim-outdoor") claimOutdoor();
  if (name === "toggle-redline") toggleRedline(arg);
  if (name === "guard-all") {
    const hist = get("redlineHistory", {});
    hist[today()] = Object.fromEntries(redlines.map((item) => [item.key, true]));
    set("redlineHistory", hist);
  }
  if (name === "submit-redlines") submitRedlines();
  if (name === "toggle-focus") toggleFocus(arg);
  if (name === "focus-all") markFocusAll();
  if (name === "recovery-micro") recoveryUpdate("micro");
  if (name === "add-breathing") recoveryUpdate("breathing");
  if (name === "add-pelvic") recoveryUpdate("pelvic");
  if (name === "scan-done") recoveryUpdate("scan");
  if (name === "save-metrics") saveMetrics();
  if (name === "save-settings") saveSettings();
  if (name === "export-json") exportJson();
  if (name === "pick-json") document.querySelector("#json-file")?.click();
  if (name === "import-json-text") importJsonText(document.querySelector("#json-text").value);
  if (name === "reset-data" && confirm("确认清空本机所有记录？")) {
    STORE_KEYS.forEach((key) => localStorage.removeItem(key));
    initUserData();
    toast("本机记录已清空");
  }
  render();
});

document.addEventListener("change", (event) => {
  if (event.target.id === "steps-count") updateSteps(0);
  if (event.target.id === "json-file") {
    const file = event.target.files?.[0];
    if (!file) return;
    file.text().then(importJsonText).then(render);
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

initUserData();
render();
