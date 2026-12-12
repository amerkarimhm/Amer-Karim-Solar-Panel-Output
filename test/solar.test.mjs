import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const S = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the power a panel gives", () => {
  close(S.power(2, 1000, 0.2), 400);
  close(S.power(1, 1000, 0.15), 150);
  close(S.power(2, 1000, 0.2), S.power(4, 1000, 0.1));
});

test("a day of energy from the hours of full sunshine", () => {
  close(S.dailyEnergy(2, 1000, 0.2, 5), 2000);
  close(S.dailyEnergy(2, 1000, 0.2, 0.5), 200);
});

test("a month of energy", () => {
  close(S.monthlyEnergy(2, 1000, 0.2, 5, 30), 60000);
  close(S.monthlyEnergy(2, 1000, 0.2, 5, 30) / 1000, 60);
});

test("how much panel a target needs", () => {
  close(S.areaForTarget(10000, 1000, 0.2, 5), 10);
  close(S.areaForTarget(2000, 1000, 0.2, 5), 2);
});

test("everything about one panel", () => {
  const s = S.summary(2, 1000, 0.2, 5, 30);
  close(s.power, 400);
  close(s.dailyWh, 2000);
  close(s.dailyKwh, 2);
  close(s.monthlyKwh, 60);
});

test("two panels side by side", () => {
  const c = S.compare(
    { area: 2, irradiance: 1000, efficiency: 0.2, peakHours: 5, days: 30 },
    { area: 3, irradiance: 1000, efficiency: 0.15, peakHours: 5, days: 30 }
  );
  close(c.first.monthlyWh, 60000);
  close(c.second.monthlyWh, 67500);
  assert.equal(c.better, 'second');
  close(c.difference, -7500);
});

test("what is refused", () => {
  assert.throws(() => S.power(0, 1000, 0.2), /المساحة/);
  assert.throws(() => S.power(2, 0, 0.2), /شدة الشمس/);
  assert.throws(() => S.power(2, 1000, 0), /بين صفر وواحد/);
  assert.throws(() => S.power(2, 1000, 1.2), /بين صفر وواحد/);
  assert.throws(() => S.dailyEnergy(2, 1000, 0.2, 0), /ساعات الشمس/);
  assert.throws(() => S.areaForTarget(0, 1000, 0.2, 5), /الطاقة المطلوبة/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.SolarPanelOutput, "object");
  assert.equal(context.SolarPanelOutput.power(2, 1000, 0.2), 400);
});