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
  ,"baseModeHistory"
  ,"baseModeSubmission"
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

const baseTasks = [
  { id: "pushup", name: "完成1个俯卧撑", unit: "个", target: 1, exp: 5 },
  { id: "water", name: "喝水", unit: "ml", target: 250, exp: 3 },
  { id: "walk", name: "散步", unit: "分钟", target: 5, exp: 3 },
  { id: "breathing", name: "呼吸冥想", unit: "分钟", target: 1, exp: 3 },
  { id: "nutrition", name: "蛋白质+蔬菜", unit: "顿", target: 1, exp: 5 }
];

const bosses = [
  { id: 0, name: "奶茶怪", hp: 100, image: "🧋" },
  { id: 1, name: "熬夜兽", hp: 100, image: "🌙" },
  { id: 2, name: "夜宵魔王", hp: 100, image: "🍜" },
  { id: 3, name: "甜食怪", hp: 100, image: "🍰" },
  { id: 4, name: "加工食品怪", hp: 100, image: "🍟" },
  { id: 5, name: "暴食怪", hp: 100, image: "🍽️" }
];

const referencePlan = [
  { title: "早餐", detail: "燕麦 40g + 蛋白 2个 + 清炒青菜 150g + 半个苹果", macros: "35g 蛋白 / 55g 碳水 / 12g 脂肪" },
  { title: "午餐", detail: "白米饭 100g + 烤鸡胸 150g + 西兰花 200g + 番茄", macros: "40g 蛋白 / 70g 碳水 / 18g 脂肪" },
  { title: "晚餐", detail: "糙米饭 80g + 清蒸鱼 150g + 菠菜 200g + 黄瓜", macros: "35g 蛋白 / 50g 碳水 / 14g 脂肪" }
];

const FOOD_NUTR = {
  egg_whole: { protein: 13, carbs: 1.1, fat: 11 },
  egg_white: { protein: 11, carbs: 0.7, fat: 0.2 },
  chicken: { protein: 31, carbs: 0, fat: 3.6 },
  fish: { protein: 22, carbs: 0, fat: 5 },
  shrimp: { protein: 24, carbs: 0, fat: 0.3 },
  rice_cooked: { protein: 2.7, carbs: 28, fat: 0.3 },
  mantou: { protein: 6, carbs: 50, fat: 1.5 },
  veg: { protein: 2, carbs: 4, fat: 0.2 },
  fruit: { protein: 0.8, carbs: 12, fat: 0.2 },
  walnut: { protein: 15, carbs: 14, fat: 65 },
  milk: { protein: 3.4, carbs: 5, fat: 1 }
};

const defaultMealFields = {
  eggs: 3,
  eggWhites: 0,
  meatType: "chicken",
  meatGrams: 200,
  riceGrams: 200,
  mantouGrams: 0,
  vegGrams: 300,
  fruitGrams: 200,
  walnutGrams: 10,
  milkMl: 300,
  oilGrams: 10
};

const recipes = {
  breakfast: ["鸡蛋 + 无糖酸奶 + 燕麦", "全麦吐司 + 鸡胸肉/金枪鱼 + 番茄", "豆浆 + 鸡蛋 + 一个水果"],
  lunch: ["米饭半碗 + 瘦肉/鱼 + 两份蔬菜", "牛肉蔬菜饭 + 紫菜汤", "鸡胸肉沙拉 + 玉米/红薯"],
  dinner: ["鱼/虾/豆腐 + 大量蔬菜 + 少量主食", "番茄鸡蛋 + 青菜 + 红薯", "清汤面 + 鸡蛋 + 绿叶菜"]
};

const state = {
  route: "home",
  subRoute: "habits",
  toast: "",
  editingMeal: null,
  jsonText: "",
  recoveryTimers: {},
  recoveryRuntime: {
    breathing: { status: "stopped", phase: "吸气", secondsLeft: 4, rounds: 0, totalSeconds: 0, targetSeconds: 300, circleScale: 120, statusText: "准备开始 4-6慢呼吸" },
    pelvic: { status: "stopped", phase: "轻轻收紧", secondsLeft: 3, cycle: 0, totalCycles: 10, statusText: "准备开始 盆底肌收放控制" },
    scan: { status: "stopped", partIndex: 0, secondsLeft: 20, parts: ["下巴", "肩膀", "腹部", "臀部", "大腿", "盆底肌"], statusText: "准备开始 身体放松扫描" }
  }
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
    <section class="section">
      <div class="section-title"><h2>快速入口</h2></div>
      <div class="grid two">
        <button class="ghost" data-nav="map">90天地图</button>
        <button class="ghost" data-nav="boss">本周Boss</button>
        <button class="ghost" data-nav="base">今天状态不好</button>
        <button class="ghost" data-nav="profile">个人资料</button>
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
  if (state.editingMeal) return mealEstimatorView(state.editingMeal);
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
      <div class="section-title"><h2>今天吃什么</h2><small>参考减脂食谱</small></div>
      ${referencePlan
        .map((item) => `<div class="recipe"><strong>${item.title}</strong><p>${item.detail}</p><p class="muted">${item.macros}</p></div>`)
        .join("")}
      <div class="grid two">
        <button class="btn accent" data-action="complete-reference">保存参考食谱</button>
        <button class="ghost" data-action="not-reference">今天不按这个吃</button>
      </div>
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
    <div class="grid two">
      <button class="ghost" data-action="save-meal" data-id="${id}">保存${name}</button>
      <button class="ghost" data-action="edit-meal" data-id="${id}" data-name="${name}">食物估算</button>
    </div>
  </div>`;
}

function mealEstimatorView(meal) {
  const hist = get("nutritionHistory", {});
  const saved = hist[today()]?.meals?.[meal.id]?.details || defaultMealFields;
  const options = [
    ["chicken", "鸡胸肉"],
    ["fish", "鱼肉"],
    ["shrimp", "虾"]
  ];
  return `
    <section class="section">
      <div class="section-title"><h2>${meal.name}食物估算</h2><button class="ghost" data-action="close-meal-editor">返回饮食</button></div>
      <div class="grid two">
        <div class="field"><label>全蛋 个</label>${inputNumber("meal-eggs", saved.eggs)}</div>
        <div class="field"><label>蛋白 个</label>${inputNumber("meal-eggWhites", saved.eggWhites)}</div>
      </div>
      <div class="field"><label>肉类</label><select id="meal-meatType" class="input">${options.map(([v, t]) => `<option value="${v}" ${saved.meatType === v ? "selected" : ""}>${t}</option>`).join("")}</select></div>
      <div class="grid two">
        <div class="field"><label>肉类 g</label>${inputNumber("meal-meatGrams", saved.meatGrams)}</div>
        <div class="field"><label>米饭 g</label>${inputNumber("meal-riceGrams", saved.riceGrams)}</div>
        <div class="field"><label>馒头 g</label>${inputNumber("meal-mantouGrams", saved.mantouGrams)}</div>
        <div class="field"><label>蔬菜 g</label>${inputNumber("meal-vegGrams", saved.vegGrams)}</div>
        <div class="field"><label>水果 g</label>${inputNumber("meal-fruitGrams", saved.fruitGrams)}</div>
        <div class="field"><label>核桃 g</label>${inputNumber("meal-walnutGrams", saved.walnutGrams)}</div>
        <div class="field"><label>牛奶 ml</label>${inputNumber("meal-milkMl", saved.milkMl)}</div>
        <div class="field"><label>油 g</label>${inputNumber("meal-oilGrams", saved.oilGrams)}</div>
      </div>
      <button class="btn accent" data-action="save-meal-estimate">计算并保存</button>
      <p class="muted">保存后会写入今天${meal.name}的蛋白质、碳水、脂肪和明细。</p>
    </section>
  `;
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

function baseModeView() {
  const hist = get("baseModeHistory", {});
  const submission = get("baseModeSubmission", {});
  const todayData = hist[today()] || {};
  const rows = baseTasks.map((task) => {
    const d = todayData[task.id] || { current: 0, completed: false };
    return { ...task, current: d.current || 0, completed: !!d.completed };
  });
  const completed = rows.filter((task) => task.completed).length;
  return `
    <section class="section">
      <div class="section-title"><h2>今天状态不好</h2><span class="pill">${completed}/${rows.length}</span></div>
      <p class="muted">保底模式不是放弃，而是保护连续性。完成一点点，今天就没有归零。</p>
      <div class="progress"><i style="--value:${pct(completed, rows.length)}"></i></div>
      <div class="stack">
        ${rows
          .map((task) => `<div class="card">
            <div class="row"><h3>${task.name}</h3><span class="pill">${task.exp}经验</span></div>
            <div class="grid two">
              <div class="field"><label>当前 ${task.unit}</label>${inputNumber(`base-${task.id}`, task.current)}</div>
              <div class="field"><label>目标</label><input class="input" value="${task.target}${task.unit}" disabled></div>
            </div>
            <button class="${task.completed ? "btn accent" : "ghost"}" data-action="toggle-base" data-id="${task.id}">${task.completed ? "已完成" : "一键完成"}</button>
          </div>`)
          .join("")}
      </div>
      <button class="btn accent" data-action="submit-base" ${submission[today()] ? "disabled" : ""}>提交保底任务</button>
    </section>
  `;
}

function mapView() {
  const pushups = get("pushupHistory", {});
  const entries = Object.entries(pushups).sort((a, b) => a[0].localeCompare(b[0])).slice(0, 90);
  const days = Array.from({ length: 90 }, (_, index) => {
    const entry = entries[index];
    const level = entry?.[1]?.level || "empty";
    const mark = level === "challenge" ? "★" : level === "standard" ? "◆" : level === "micro" ? "●" : "";
    return `<button class="map-cell ${level}" data-action="map-day" data-day="${index + 1}" ${entry ? `data-date="${entry[0]}"` : ""}>${mark || index + 1}</button>`;
  });
  return `
    <section class="section">
      <div class="section-title"><h2>90天地图</h2><span>${entries.length}/90</span></div>
      <div class="progress"><i style="--value:${pct(entries.length, 90)}"></i></div>
      <div class="map-grid">${days.join("")}</div>
      <p class="muted">● 微行动，◆ 标准行动，★ 挑战行动。</p>
    </section>
  `;
}

function bossView() {
  const userData = initUserData();
  const current = userData.currentBoss || 0;
  return `
    <section class="section">
      <div class="section-title"><h2>本周Boss</h2><span class="pill">${userData.bossProgress || 0}%伤害</span></div>
      <div class="card">
        <div class="row"><h3>${bosses[current].image} ${bosses[current].name}</h3><strong>${bosses[current].hp - (userData.bossProgress || 0)} HP</strong></div>
        <div class="progress"><i style="--value:${userData.bossProgress || 0}%"></i></div>
        <p class="muted">红线、恢复训练、走路、训练和专注守护都会推进Boss进度。</p>
      </div>
      <div class="stack">
        ${bosses
          .map((boss) => `<div class="card row"><span>${boss.image} ${boss.name}</span><span class="pill">${boss.id < current ? "已击败" : boss.id === current ? "当前" : "未解锁"}</span></div>`)
          .join("")}
      </div>
    </section>
  `;
}

function profileView() {
  const userData = initUserData();
  const pushups = get("pushupHistory", {});
  const training = get("trainingHistory", {});
  const redlineSubmission = get("redlineSubmission", {});
  const nutritionSubmission = get("nutritionSubmission", {});
  const metrics = get("bodyMetricsHistory", {});
  const totalPushups = Object.values(pushups).reduce((sum, item) => sum + (item.count || 0), 0);
  const todayMetrics = metrics[today()] || {};
  const recentMetrics = Object.entries(metrics).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7);
  return `
    <section class="section">
      <div class="section-title"><h2>个人资料</h2><span class="pill">Lv.${userData.level}</span></div>
      <div class="dashboard">
        <div class="metric"><strong>${userData.totalExp || 0}</strong><span>总经验</span></div>
        <div class="metric"><strong>${userData.consecutiveDays || 0}</strong><span>连续天数</span></div>
        <div class="metric"><strong>${Object.keys(pushups).length}</strong><span>总完成天数</span></div>
      </div>
      <div class="grid two">
        <div class="field"><label>今日体重 kg</label><input class="input" id="profile-weight" type="number" inputmode="decimal" value="${todayMetrics.weight || ""}"></div>
        <div class="field"><label>今日体脂 %</label><input class="input" id="profile-bodyfat" type="number" inputmode="decimal" value="${todayMetrics.bodyFat || ""}"></div>
      </div>
      <button class="btn" data-action="save-profile-metrics">保存数据</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>成就统计</h2></div>
      <div class="history-item row"><span>完成俯卧撑总数</span><strong>${totalPushups} 个</strong></div>
      <div class="history-item row"><span>完成力量训练</span><strong>${Object.keys(training).length} 次</strong></div>
      <div class="history-item row"><span>红线守护提交</span><strong>${Object.keys(redlineSubmission).length} 次</strong></div>
      <div class="history-item row"><span>饮食记录提交</span><strong>${Object.keys(nutritionSubmission).length} 次</strong></div>
    </section>
    <section class="section">
      <div class="section-title"><h2>最近7天记录</h2></div>
      ${recentMetrics.length ? recentMetrics.map(([date, value]) => `<div class="history-item row"><span>${date}</span><strong>${value.weight || "-"}kg / ${value.bodyFat || "-"}%</strong></div>`).join("") : `<p class="muted">暂无体重体脂记录</p>`}
      <p class="muted">每一个俯卧撑都在累积改变，每一天的坚守都在修复身体。</p>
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
  const data = recoveryTodayData();
  const stats = recoveryStats(hist);
  const b = state.recoveryRuntime.breathing;
  const p = state.recoveryRuntime.pelvic;
  const scan = state.recoveryRuntime.scan;
  return `
    <section class="section">
      <div class="section-title"><h2>恢复训练</h2><span class="pill">${data.fullRewarded ? "完整完成" : data.microDone ? "今天没有归零" : "未完成"}</span></div>
      <p class="muted">训练身体放松、呼吸节奏和盆底肌收放能力。目标不是一直夹紧，而是能收紧，也能彻底放松。</p>
      <div class="dashboard">
        <div class="metric"><strong>${stats.streak}</strong><span>连续训练天数</span></div>
        <div class="metric"><strong>${stats.totalDays}</strong><span>累计训练天数</span></div>
        <div class="metric"><strong>${stats.last7Rate}</strong><span>最近7天完成率</span></div>
      </div>
      <div class="dashboard">
        <div class="metric"><strong>${stats.totalBreathingMinutes}</strong><span>慢呼吸分钟</span></div>
        <div class="metric"><strong>${stats.totalPelvicCount}</strong><span>盆底训练次数</span></div>
        <div class="metric"><strong>${stats.longest}</strong><span>最长连续</span></div>
      </div>
    </section>
    <section class="section">
      <div class="section-title"><h2>训练一：放松呼吸</h2><span>${b.statusText}</span></div>
      <div class="breath-circle" style="width:${b.circleScale}px;height:${b.circleScale}px">${b.phase}</div>
      <p class="muted">吸气4秒，呼气6秒。完成5分钟标准训练。</p>
      <div class="row"><span>剩余时间：${Math.max(0, b.targetSeconds - b.totalSeconds)} 秒</span><span>已完成轮数：${b.rounds}</span></div>
      <div class="grid two">
        <button class="btn" data-action="start-breathing">开始</button>
        <button class="ghost" data-action="pause-breathing">暂停</button>
        <button class="ghost" data-action="continue-breathing">继续</button>
        <button class="ghost" data-action="restart-breathing">重新开始</button>
      </div>
      <button class="btn accent" data-action="quick-minute">今天先练1分钟</button>
    </section>
    <section class="section">
      <div class="section-title"><h2>训练二：收紧与放松</h2><span>${p.statusText}</span></div>
      <p class="muted">轻轻收紧3秒，完全放松6秒。重复10次。</p>
      <div class="row"><span>当前进度：第 ${p.cycle} / ${p.totalCycles} 次</span></div>
      <div class="grid two">
        <button class="btn" data-action="start-pelvic">开始</button>
        <button class="ghost" data-action="pause-pelvic">暂停</button>
        <button class="ghost" data-action="continue-pelvic">继续</button>
        <button class="ghost" data-action="restart-pelvic">重新开始</button>
      </div>
      <div class="recipe"><strong>注意事项</strong><p>不要憋气；不要夹紧臀部；不要过度收腹；只使用轻到中等力度；放松时间要比收紧时间长；不要在排尿过程中反复练习；出现疼痛或排尿不适时停止。</p></div>
    </section>
    <section class="section">
      <div class="section-title"><h2>训练三：身体放松</h2><span>${scan.statusText}</span></div>
      <p class="muted">每个部位约15-20秒，顺序放松。呼气时，让身体自然松开。</p>
      <div class="row"><span>提示部位：${scan.parts[scan.partIndex] || "完成"}</span><span>总时长：2分钟</span></div>
      <div class="grid two">
        <button class="btn" data-action="start-scan">开始</button>
        <button class="ghost" data-action="pause-scan">暂停</button>
        <button class="ghost" data-action="continue-scan">继续</button>
        <button class="ghost" data-action="restart-scan">重新开始</button>
      </div>
    </section>
  `;
}

function recoveryTodayData() {
  const hist = get("recoveryHistory", {});
  const data = hist[today()] || {};
  return {
    breathingMinutes: data.breathingMinutes || 0,
    pelvicCount: data.pelvicCount || 0,
    scanDone: !!data.scanDone,
    breathingRewardLevel: data.breathingRewardLevel || "none",
    pelvicRewarded: !!data.pelvicRewarded,
    scanRewarded: !!data.scanRewarded,
    fullRewarded: !!data.fullRewarded,
    microDone: !!data.microDone
  };
}

function recoveryStats(hist) {
  const dates = Object.keys(hist).sort();
  let totalBreathingMinutes = 0;
  let totalPelvicCount = 0;
  let streak = 0;
  let longest = 0;
  let prev = null;
  dates.forEach((date) => {
    const item = hist[date];
    totalBreathingMinutes += item.breathingMinutes || 0;
    totalPelvicCount += item.pelvicCount || 0;
    if (!prev || (new Date(date) - new Date(prev)) / 86400000 === 1) streak += 1;
    else {
      longest = Math.max(longest, streak);
      streak = 1;
    }
    prev = date;
  });
  longest = Math.max(longest, streak);
  const recent7 = dates.slice(-7);
  const full = recent7.filter((date) => hist[date]?.fullRewarded).length;
  return {
    totalDays: dates.length,
    totalBreathingMinutes,
    totalPelvicCount,
    streak,
    longest,
    last7Rate: recent7.length ? `${Math.round((full / recent7.length) * 100)}%` : "0%"
  };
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
        <div class="field"><label>俯卧撑目标</label>${inputNumber("setting-pushup-goal", userData.settings.pushupGoal || 20)}</div>
      </div>
      <div class="check-row"><strong>震动反馈</strong>${switchButton(!!userData.settings.vibrationEnabled, "toggle-setting:vibrationEnabled", "震动反馈")}</div>
      <div class="check-row"><strong>动画效果</strong>${switchButton(!!userData.settings.animationEnabled, "toggle-setting:animationEnabled", "动画效果")}</div>
      <div class="check-row"><strong>隐藏专注守护入口</strong>${switchButton(!!userData.settings.hideFocusGuard, "toggle-setting:hideFocusGuard", "隐藏专注守护入口")}</div>
      <div class="section-title"><h3>红线开关</h3></div>
      ${redlines.map((item, index) => `<div class="check-row"><strong>${item.name}</strong>${switchButton(userData.settings.enabledRedlines?.[index] !== false, `toggle-redline-setting:${index}`, item.name)}</div>`).join("")}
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
        ["health", "健康"],
        ["base", "保底"]
      ]
        .map(([id, label]) => `<button class="tab ${state.route === id ? "active" : ""}" data-nav="${id}">${label}</button>`)
        .join("")}
    </div>
    ${{
      habits: habitsView,
      walk: walkView,
      training: trainingView,
      nutrition: nutritionView,
      health: healthView,
      base: baseModeView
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
    base: ["保底模式", "今天状态不好，也可以守住底线。"],
    map: ["90天地图", "每一天都有标记。"],
    boss: ["本周Boss", "把日常动作转换成伤害。"],
    profile: ["个人资料", "体重体脂和成就统计。"],
    history: ["历史记录", "查看最近记录和完成趋势。"],
    settings: ["设置与数据", "导入导出 JSON，数据只在本机。"]
  };
  const [title, sub] = titles[state.route] || titles.home;
  const content =
    state.route === "home"
      ? homeView()
      : ["habits", "walk", "training", "nutrition", "health", "base"].includes(state.route)
        ? toolsView()
        : state.route === "focus"
          ? focusView()
          : state.route === "recovery"
            ? recoveryView()
            : state.route === "map"
              ? mapView()
              : state.route === "boss"
                ? bossView()
                : state.route === "profile"
                  ? profileView()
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

function completeReferencePlan() {
  const hist = get("nutritionHistory", {});
  hist[today()] = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  hist[today()].meals.breakfast = { eaten: true, healthy: true, notes: "参考减脂早餐", protein: 35, carbs: 55, fat: 12 };
  hist[today()].meals.lunch = { eaten: true, healthy: true, notes: "参考减脂午餐", protein: 40, carbs: 70, fat: 18 };
  hist[today()].meals.dinner = { eaten: true, healthy: true, notes: "参考减脂晚餐", protein: 35, carbs: 50, fat: 14 };
  set("nutritionHistory", hist);
  toast("已保存参考食谱，记得按量完成");
}

function readMealFields() {
  return {
    eggs: Number(document.querySelector("#meal-eggs").value || 0),
    eggWhites: Number(document.querySelector("#meal-eggWhites").value || 0),
    meatType: document.querySelector("#meal-meatType").value || "chicken",
    meatGrams: Number(document.querySelector("#meal-meatGrams").value || 0),
    riceGrams: Number(document.querySelector("#meal-riceGrams").value || 0),
    mantouGrams: Number(document.querySelector("#meal-mantouGrams").value || 0),
    vegGrams: Number(document.querySelector("#meal-vegGrams").value || 0),
    fruitGrams: Number(document.querySelector("#meal-fruitGrams").value || 0),
    walnutGrams: Number(document.querySelector("#meal-walnutGrams").value || 0),
    milkMl: Number(document.querySelector("#meal-milkMl").value || 0),
    oilGrams: Number(document.querySelector("#meal-oilGrams").value || 0)
  };
}

function computeMealMacros(f) {
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  protein += f.eggs * (FOOD_NUTR.egg_whole.protein * 50 / 100);
  fat += f.eggs * (FOOD_NUTR.egg_whole.fat * 50 / 100);
  carbs += f.eggs * (FOOD_NUTR.egg_whole.carbs * 50 / 100);
  protein += f.eggWhites * (FOOD_NUTR.egg_white.protein * 30 / 100);
  const meat = FOOD_NUTR[f.meatType] || FOOD_NUTR.chicken;
  protein += (f.meatGrams / 100) * meat.protein;
  fat += (f.meatGrams / 100) * meat.fat;
  protein += (f.riceGrams / 100) * FOOD_NUTR.rice_cooked.protein;
  carbs += (f.riceGrams / 100) * FOOD_NUTR.rice_cooked.carbs;
  protein += (f.mantouGrams / 100) * FOOD_NUTR.mantou.protein;
  carbs += (f.mantouGrams / 100) * FOOD_NUTR.mantou.carbs;
  protein += (f.vegGrams / 100) * FOOD_NUTR.veg.protein;
  carbs += (f.vegGrams / 100) * FOOD_NUTR.veg.carbs;
  protein += (f.fruitGrams / 100) * FOOD_NUTR.fruit.protein;
  carbs += (f.fruitGrams / 100) * FOOD_NUTR.fruit.carbs;
  protein += (f.walnutGrams / 100) * FOOD_NUTR.walnut.protein;
  carbs += (f.walnutGrams / 100) * FOOD_NUTR.walnut.carbs;
  fat += (f.walnutGrams / 100) * FOOD_NUTR.walnut.fat;
  protein += (f.milkMl / 100) * FOOD_NUTR.milk.protein;
  carbs += (f.milkMl / 100) * FOOD_NUTR.milk.carbs;
  fat += f.oilGrams;
  return { protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat) };
}

function saveMealEstimate() {
  if (!state.editingMeal) return;
  const fields = readMealFields();
  const macros = computeMealMacros(fields);
  const hist = get("nutritionHistory", {});
  hist[today()] = hist[today()] || { waterIntake: 0, meals: {}, snacks: {} };
  hist[today()].meals[state.editingMeal.id] = {
    ...(hist[today()].meals[state.editingMeal.id] || {}),
    eaten: true,
    healthy: hist[today()].meals[state.editingMeal.id]?.healthy || false,
    details: fields,
    ...macros
  };
  set("nutritionHistory", hist);
  toast(`保存成功：蛋白 ${macros.protein}g，碳水 ${macros.carbs}g，脂肪 ${macros.fat}g`);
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

function toggleBaseTask(id) {
  const hist = get("baseModeHistory", {});
  hist[today()] = hist[today()] || {};
  const task = baseTasks.find((item) => item.id === id);
  const current = hist[today()][id] || { current: 0, completed: false };
  hist[today()][id] = current.current < task.target ? { current: task.target, completed: true } : { current: 0, completed: false };
  set("baseModeHistory", hist);
}

function syncBaseInputs() {
  const hist = get("baseModeHistory", {});
  hist[today()] = hist[today()] || {};
  baseTasks.forEach((task) => {
    const input = document.querySelector(`#base-${task.id}`);
    if (!input) return;
    const current = Math.max(0, Number(input.value || 0));
    hist[today()][task.id] = { current, completed: current >= task.target };
  });
  set("baseModeHistory", hist);
}

function submitBaseMode() {
  syncBaseInputs();
  const hist = get("baseModeHistory", {});
  const submission = get("baseModeSubmission", {});
  if (submission[today()]) return toast("今天的保底模式已提交过了");
  const todayData = hist[today()] || {};
  const completed = baseTasks.filter((task) => todayData[task.id]?.completed);
  if (!completed.length) return toast("还没有完成任何保底任务");
  const totalExp = completed.reduce((sum, task) => sum + task.exp, 0);
  submission[today()] = { completedCount: completed.length, totalExp, timestamp: Date.now() };
  set("baseModeSubmission", submission);
  addExperience(totalExp);
  toast(`保底任务已完成，获得 ${totalExp} 经验`);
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

function saveRecoveryData(data) {
  const hist = get("recoveryHistory", {});
  hist[today()] = data;
  set("recoveryHistory", hist);
}

function awardRecovery(exp, bossDamage) {
  addExperience(exp, bossDamage);
}

function handleRecoveryFull(data) {
  if (!data.fullRewarded && (data.breathingMinutes || 0) >= 5 && (data.pelvicCount || 0) >= 10 && data.scanDone) {
    data.fullRewarded = true;
    awardRecovery(5, 10);
    toast("今日恢复训练完成，获得 5 经验");
  }
  return data;
}

function updateBreathingRecord(seconds) {
  const minutes = Math.floor(seconds / 60);
  let data = recoveryTodayData();
  if (minutes > data.breathingMinutes) data.breathingMinutes = minutes;
  if (minutes >= 5) {
    if (data.breathingRewardLevel === "none") awardRecovery(10, 15);
    else if (data.breathingRewardLevel === "micro") awardRecovery(7, 10);
    data.breathingRewardLevel = "standard";
  } else if (minutes >= 1 && data.breathingRewardLevel === "none") {
    awardRecovery(3, 5);
    data.breathingRewardLevel = "micro";
  }
  data.microDone = data.microDone || minutes >= 1;
  data = handleRecoveryFull(data);
  saveRecoveryData(data);
}

function startBreathing(targetSeconds = 300) {
  const b = state.recoveryRuntime.breathing;
  if (b.status === "running") return;
  if (b.status === "paused") {
    b.status = "running";
    b.statusText = `${b.phase} ${b.secondsLeft}秒`;
    return runBreathingTick();
  }
  Object.assign(b, { status: "running", phase: "吸气", secondsLeft: 4, rounds: 0, totalSeconds: 0, targetSeconds, circleScale: 120, statusText: "吸气 4秒" });
  runBreathingTick();
}

function runBreathingTick() {
  clearTimeout(state.recoveryTimers.breathing);
  const b = state.recoveryRuntime.breathing;
  if (b.status !== "running") return;
  state.recoveryTimers.breathing = setTimeout(() => {
    b.secondsLeft -= 1;
    b.totalSeconds += 1;
    b.circleScale = b.phase === "吸气" ? 120 + Math.round((4 - b.secondsLeft) * 8) : 160 - Math.round((6 - b.secondsLeft) * 6);
    b.circleScale = Math.max(100, Math.min(170, b.circleScale));
    if (b.secondsLeft <= 0) {
      if (b.phase === "吸气") {
        b.phase = "呼气";
        b.secondsLeft = 6;
      } else {
        b.phase = "吸气";
        b.secondsLeft = 4;
        b.rounds += 1;
      }
    }
    b.statusText = `${b.phase} ${b.secondsLeft}秒`;
    if (b.totalSeconds >= b.targetSeconds) {
      b.status = "stopped";
      b.statusText = "呼吸训练完成";
      updateBreathingRecord(b.totalSeconds);
      render();
      return;
    }
    render();
    runBreathingTick();
  }, 1000);
}

function pauseBreathing() {
  const b = state.recoveryRuntime.breathing;
  if (b.status !== "running") return;
  clearTimeout(state.recoveryTimers.breathing);
  b.status = "paused";
  b.statusText = "已暂停";
}

function restartBreathing() {
  clearTimeout(state.recoveryTimers.breathing);
  Object.assign(state.recoveryRuntime.breathing, { status: "stopped", phase: "吸气", secondsLeft: 4, rounds: 0, totalSeconds: 0, targetSeconds: 300, circleScale: 120, statusText: "准备开始 4-6慢呼吸" });
}

function startPelvic() {
  const p = state.recoveryRuntime.pelvic;
  if (p.status === "running") return;
  if (p.status === "paused") {
    p.status = "running";
    p.statusText = `${p.phase} ${p.secondsLeft}秒`;
    return runPelvicTick();
  }
  Object.assign(p, { status: "running", phase: "轻轻收紧", secondsLeft: 3, cycle: 0, statusText: "轻轻收紧 3秒" });
  runPelvicTick();
}

function runPelvicTick() {
  clearTimeout(state.recoveryTimers.pelvic);
  const p = state.recoveryRuntime.pelvic;
  if (p.status !== "running") return;
  state.recoveryTimers.pelvic = setTimeout(() => {
    p.secondsLeft -= 1;
    if (p.secondsLeft <= 0) {
      if (p.phase === "轻轻收紧") {
        p.phase = "完全放松";
        p.secondsLeft = 6;
      } else {
        p.phase = "轻轻收紧";
        p.secondsLeft = 3;
        p.cycle += 1;
      }
    }
    p.statusText = `${p.phase} ${p.secondsLeft}秒`;
    if (p.cycle >= p.totalCycles && p.phase === "轻轻收紧" && p.secondsLeft === 3) {
      p.status = "stopped";
      p.statusText = "盆底训练完成";
      let data = recoveryTodayData();
      data.pelvicCount = Math.max(data.pelvicCount, p.totalCycles);
      if (!data.pelvicRewarded) {
        awardRecovery(10, 15);
        data.pelvicRewarded = true;
      }
      saveRecoveryData(handleRecoveryFull(data));
      render();
      return;
    }
    render();
    runPelvicTick();
  }, 1000);
}

function pausePelvic() {
  const p = state.recoveryRuntime.pelvic;
  if (p.status !== "running") return;
  clearTimeout(state.recoveryTimers.pelvic);
  p.status = "paused";
  p.statusText = "已暂停";
}

function restartPelvic() {
  clearTimeout(state.recoveryTimers.pelvic);
  Object.assign(state.recoveryRuntime.pelvic, { status: "stopped", phase: "轻轻收紧", secondsLeft: 3, cycle: 0, totalCycles: 10, statusText: "准备开始 盆底肌收放控制" });
}

function startScan() {
  const scan = state.recoveryRuntime.scan;
  if (scan.status === "running") return;
  if (scan.status === "paused") {
    scan.status = "running";
    scan.statusText = `${scan.parts[scan.partIndex]} ${scan.secondsLeft}秒`;
    return runScanTick();
  }
  Object.assign(scan, { status: "running", partIndex: 0, secondsLeft: 20, statusText: "下巴 20秒" });
  runScanTick();
}

function runScanTick() {
  clearTimeout(state.recoveryTimers.scan);
  const scan = state.recoveryRuntime.scan;
  if (scan.status !== "running") return;
  state.recoveryTimers.scan = setTimeout(() => {
    scan.secondsLeft -= 1;
    if (scan.secondsLeft <= 0) {
      scan.partIndex += 1;
      if (scan.partIndex >= scan.parts.length) {
        scan.status = "stopped";
        scan.statusText = "身体放松完成";
        let data = recoveryTodayData();
        data.scanDone = true;
        if (!data.scanRewarded) {
          awardRecovery(5, 5);
          data.scanRewarded = true;
        }
        saveRecoveryData(handleRecoveryFull(data));
        render();
        return;
      }
      scan.secondsLeft = 20;
    }
    scan.statusText = `${scan.parts[scan.partIndex]} ${scan.secondsLeft}秒`;
    render();
    runScanTick();
  }, 1000);
}

function pauseScan() {
  const scan = state.recoveryRuntime.scan;
  if (scan.status !== "running") return;
  clearTimeout(state.recoveryTimers.scan);
  scan.status = "paused";
  scan.statusText = "已暂停";
}

function restartScan() {
  clearTimeout(state.recoveryTimers.scan);
  Object.assign(state.recoveryRuntime.scan, { status: "stopped", partIndex: 0, secondsLeft: 20, statusText: "准备开始 身体放松扫描" });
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
  userData.settings.pushupGoal = Number(document.querySelector("#setting-pushup-goal").value || 20);
  set("userData", userData);
  toast("设置已保存");
}

function toggleSetting(key) {
  const userData = initUserData();
  userData.settings[key] = !userData.settings[key];
  set("userData", userData);
}

function toggleRedlineSetting(index) {
  const userData = initUserData();
  userData.settings.enabledRedlines = userData.settings.enabledRedlines || [true, true, true, true, true, true, true, true];
  userData.settings.enabledRedlines[index] = !userData.settings.enabledRedlines[index];
  set("userData", userData);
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
  if (name === "edit-meal") state.editingMeal = { id: el.dataset.id, name: el.dataset.name || "餐" };
  if (name === "close-meal-editor") state.editingMeal = null;
  if (name === "save-meal-estimate") saveMealEstimate();
  if (name === "complete-reference") completeReferencePlan();
  if (name === "not-reference") toast("记录已保存，明天继续努力");
  if (name === "toggle-meal") toggleMeal(arg, "eaten");
  if (name === "toggle-healthy") toggleMeal(arg, "healthy");
  if (name === "add-water") addWater(250);
  if (name === "clear-water") addWater(-9999);
  if (name === "submit-nutrition") submitNutrition();
  if (name === "add-steps") updateSteps(Number(el.dataset.add || 0));
  if (name === "claim-walk") claimWalk();
  if (name === "toggle-base") toggleBaseTask(el.dataset.id);
  if (name === "submit-base") submitBaseMode();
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
  if (name === "start-breathing") startBreathing(300);
  if (name === "pause-breathing") pauseBreathing();
  if (name === "continue-breathing") startBreathing();
  if (name === "restart-breathing") restartBreathing();
  if (name === "quick-minute") startBreathing(60);
  if (name === "start-pelvic") startPelvic();
  if (name === "pause-pelvic") pausePelvic();
  if (name === "continue-pelvic") startPelvic();
  if (name === "restart-pelvic") restartPelvic();
  if (name === "start-scan") startScan();
  if (name === "pause-scan") pauseScan();
  if (name === "continue-scan") startScan();
  if (name === "restart-scan") restartScan();
  if (name === "save-metrics") saveMetrics();
  if (name === "save-profile-metrics") {
    const hist = get("bodyMetricsHistory", {});
    hist[today()] = {
      weight: Number(document.querySelector("#profile-weight").value || 0) || "",
      bodyFat: Number(document.querySelector("#profile-bodyfat").value || 0) || "",
      time: Date.now()
    };
    set("bodyMetricsHistory", hist);
    toast("已保存体重与体脂");
  }
  if (name === "save-settings") saveSettings();
  if (name === "toggle-setting") toggleSetting(arg);
  if (name === "toggle-redline-setting") toggleRedlineSetting(Number(arg));
  if (name === "map-day") toast(el.dataset.date ? `第${el.dataset.day}天：已完成 ${el.dataset.date}` : `第${el.dataset.day}天：未完成`);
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
  if (event.target.id?.startsWith("base-")) syncBaseInputs();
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
