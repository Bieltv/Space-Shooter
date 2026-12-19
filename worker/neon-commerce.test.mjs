import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const [workerSource, store] = await Promise.all([
  readFile(new URL("./index.js", import.meta.url), "utf8"),
  readFile(new URL("../data/store.json", import.meta.url), "utf8").then(JSON.parse)
]);

function functionSource(name) {
  const start = workerSource.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `Missing Worker function: ${name}`);
  const nextFunction = workerSource.indexOf("\nfunction ", start + 1);
  const nextAsyncFunction = workerSource.indexOf("\nasync function ", start + 1);
  const ends = [nextFunction, nextAsyncFunction].filter((index) => index >= 0);
  return workerSource.slice(start, ends.length ? Math.min(...ends) : workerSource.length);
}

const context = {
  structuredClone,
  boundedInteger: (value, maximum) =>
    Number.isSafeInteger(value) && value >= 0 ? Math.min(value, maximum) : 0,
  MAX_CURRENCY_BALANCE: 10_000_000_000,
  MAX_MONEY_VOID_CENTS: 1_000_000_000_000,
  MONEY_VOID_SCHEMA: 2,
  MONEY_VOID_SCALE: 100,
  BANK_MONTHLY_SALARY_CENTS: 85_000,
  BANK_MONTHLY_WORK_DAYS: 25,
  BANK_DAILY_ATTEMPT_LIMIT: 10,
  BANK_ERROR_PENALTY_CENTS: 500,
  NEON_STORE_MONTHLY_DIAMOND_TARGET: 80_000
};
runInNewContext([
  functionSource("moneyVoidBalanceCents"),
  functionSource("saoPauloDateParts"),
  functionSource("currentNeonMonth"),
  functionSource("currentNeonDay"),
  functionSource("normalizeBankData"),
  functionSource("monthlyStoreProgress"),
  "globalThis.helpers = { moneyVoidBalanceCents, normalizeBankData, monthlyStoreProgress };"
].join("\n"), context);

test("Money-Void migration preserves legacy whole-unit balances", () => {
  assert.equal(context.helpers.moneyVoidBalanceCents({ moneyVoid: 799 }), 79900);
  assert.equal(context.helpers.moneyVoidBalanceCents({ moneyVoid: 799, moneyVoidSchema: 2 }), 799);
});

test("monthly salary is paid once only after 25 successful workdays", () => {
  const workDays = Array.from({ length: 25 }, (_, index) =>
    `2027-01-${String(index + 1).padStart(2, "0")}`);
  const rollover = Date.parse("2027-02-01T04:00:00.000Z");
  const eligible = context.helpers.normalizeBankData({
    monthId: "2027-01",
    workedDays: workDays,
    errors: 3
  }, rollover);
  assert.equal(eligible.salary, 83500);
  assert.equal(eligible.bank.lastPayoutMonth, "2027-01");
  assert.equal(eligible.bank.monthId, "2027-02");

  const underTarget = context.helpers.normalizeBankData({
    monthId: "2027-01",
    workedDays: workDays.slice(0, 24),
    errors: 0
  }, rollover);
  assert.equal(underTarget.salary, 0);

  const alreadyPaid = context.helpers.normalizeBankData({
    monthId: "2027-01",
    workedDays: workDays,
    errors: 0,
    lastPayoutMonth: "2027-01"
  }, rollover);
  assert.equal(alreadyPaid.salary, 0);
});

test("daily task attempts reset in Sao Paulo time and remain capped at ten", () => {
  const normalized = context.helpers.normalizeBankData({
    monthId: "2027-02",
    attempts: { "2027-02-01": { dots: 10, numbers: 8 } },
    workedDays: []
  }, Date.parse("2027-02-02T12:00:00.000Z"));
  assert.equal(normalized.dayId, "2027-02-02");
  assert.equal(normalized.bank.attempts["2027-02-02"].dots, 0);
  assert.equal(normalized.bank.attempts["2027-02-02"].numbers, 0);
});

test("the six diamond packages use the requested virtual prices", () => {
  assert.deepEqual(store.diamondPackages.map(({ diamonds, priceMoneyVoid }) =>
    [diamonds, priceMoneyVoid]), [
    [100, 799], [500, 2199], [1000, 4899],
    [2500, 9599], [4500, 25099], [7800, 54099]
  ]);
});

test("monthly progress resets by month and excludes values beyond the goal", () => {
  assert.equal(context.helpers.monthlyStoreProgress({ monthId: "2027-01", progress: 700 }, "2027-02"), 0);
  assert.equal(context.helpers.monthlyStoreProgress({ monthId: "2027-02", progress: 700 }, "2027-02"), 700);
  assert.equal(context.helpers.monthlyStoreProgress({ monthId: "2027-02", progress: 90000 }, "2027-02"), 79999);
});
