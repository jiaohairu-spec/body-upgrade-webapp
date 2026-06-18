import fs from "node:fs";
import vm from "node:vm";

const store = new Map();
const appNode = { innerHTML: "" };
const fields = new Map();

function field(id, value = "") {
  if (!fields.has(id)) fields.set(id, { value });
  return fields.get(id);
}

const context = {
  console,
  Blob,
  URL,
  Date,
  Math,
  Number,
  String,
  Object,
  CSS: { escape: (value) => String(value).replace(/"/g, '\\"') },
  localStorage: {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key)
  },
  window: {
    clearTimeout: () => {},
    setTimeout: () => 0,
    addEventListener: (_name, cb) => cb(),
    scrollTo: () => {}
  },
  navigator: {},
  confirm: () => true,
  document: {
    addEventListener: () => {},
    createElement: () => ({ click: () => {} }),
    querySelector: (selector) => {
      if (selector === "#app") return appNode;
      if (selector.startsWith("#")) return field(selector.slice(1));
      return null;
    }
  }
};
context.globalThis = context;

const code = fs.readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
vm.runInNewContext(code, context, { filename: "src/main.js" });

["home", "habits", "walk", "training", "nutrition", "health", "base", "focus", "recovery", "map", "boss", "profile", "history", "settings"].forEach((route) => {
  context.nav(route);
  if (!appNode.innerHTML.includes("<main")) throw new Error(`render failed: ${route}`);
});

context.nav("habits");
field("pushup-count").value = "1";
field("pushup-type").value = "standard";
context.savePushup();
if (!JSON.parse(store.get("pushupHistory")).hasOwnProperty(context.today())) throw new Error("pushup save failed");

context.nav("walk");
field("steps-count").value = "21";
context.claimWalk();
if (!JSON.parse(store.get("stepHistory"))[context.today()].steps) throw new Error("steps save failed");

context.nav("settings");
const exportedKeys = JSON.parse(store.get("userData"));
if (!exportedKeys.settings || exportedKeys.level < 1) throw new Error("userData invalid");

context.completeReferencePlan();
if (!JSON.parse(store.get("nutritionHistory"))[context.today()].meals.breakfast.healthy) throw new Error("reference plan failed");

context.toggleBaseTask("pushup");
if (!JSON.parse(store.get("baseModeHistory"))[context.today()].pushup.completed) throw new Error("base mode failed");

console.log("smoke ok");
