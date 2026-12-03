import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import en from "@/i18n/en.json";
import si from "@/i18n/si.json";
import {
  FIELD_TRANSLATIONS,
  FINDING_NARRATIVES,
  QUESTION_HELP,
  fieldLabel,
  findingNarrative,
  localizedLimitations,
  localizedStoppingReason,
  questionHelp,
  questionText,
} from "@/i18n/bilingual.js";

function flattenKeys(obj, prefix = "") {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flattenKeys(v, next));
    } else {
      out[next] = String(v ?? "");
    }
  }
  return out;
}

describe("localization coverage audit", () => {
  it("keeps en.json and si.json keys in complete 1-to-1 parity", () => {
    const enFlat = flattenKeys(en);
    const siFlat = flattenKeys(si);
    expect(Object.keys(siFlat).sort()).toEqual(Object.keys(enFlat).sort());
    for (const [k, v] of Object.entries(siFlat)) {
      expect(v.trim().length, `Empty Sinhala translation for ${k}`).toBeGreaterThan(0);
    }
  });

  it("covers all 39 canonical task fields in both simplified English and Sinhala", () => {
    const tasksPath = path.resolve(process.cwd(), "../backend/expert_system/tasks.json");
    const tasks = JSON.parse(fs.readFileSync(tasksPath, "utf-8"));
    for (const key of Object.keys(tasks.fields)) {
      expect(FIELD_TRANSLATIONS[key], `Missing field translation: ${key}`).toBeTruthy();
      expect(fieldLabel(key, "", "en").length).toBeGreaterThan(5);
      expect(fieldLabel(key, "", "si").length).toBeGreaterThan(5);
      expect(questionText({ code: key, text: key }, "si")).not.toBe(key);
    }
  });

  it("provides complete bilingual contextual help and finding narratives", () => {
    for (const [code, entry] of Object.entries(QUESTION_HELP)) {
      for (const lang of ["en", "si"]) {
        expect(entry[lang].meaning.length, `${code}.${lang}.meaning`).toBeGreaterThan(5);
        expect(entry[lang].why.length, `${code}.${lang}.why`).toBeGreaterThan(5);
        expect(entry[lang].equipment.length, `${code}.${lang}.equipment`).toBeGreaterThan(5);
        expect(entry[lang].yesVsUnknown.length, `${code}.${lang}.yesVsUnknown`).toBeGreaterThan(5);
      }
      expect(questionHelp(code, "si")?.meaning).toBeTruthy();
    }
    for (const code of Object.keys(FINDING_NARRATIVES)) {
      expect(findingNarrative({ code, text: "" }, "en").length).toBeGreaterThan(10);
      expect(findingNarrative({ code, text: "" }, "si").length).toBeGreaterThan(10);
    }
    expect(localizedLimitations("English", "si")).not.toBe("English");
    expect(localizedStoppingReason({ questions: [{ code: "x" }] }, "si")).toContain("ප්‍රශ්න");
  });
});
