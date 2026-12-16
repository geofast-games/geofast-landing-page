#!/usr/bin/env node
// Sets the "Last updated" date of legal pages in all 18 languages at once.
//
//   node scripts/set-last-updated.mjs 2027-01-15 datadeletion privacy terms
//
// Each language writes the date in its own way ("December 10, 2026",
// "10. Dezember 2026", "2026年12月10日", "10 grudnia 2026 r."). The date is
// made with Intl.DateTimeFormat in the language's locale, which gives exactly
// the form these files already use (checked on 2026-12-11 for every
// language), and only the date inside the line changes: the label around it
// ("Last updated: ", " r.") stays. For a change that waits on a branch until
// a release is live, the date is set on the day it is merged.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// File name -> the locale whose long date form the file uses. Arabic keeps
// Latin digits, as the pages do.
const LOCALES = {
  ar: "ar-u-nu-latn",
  de: "de",
  en: "en-US",
  es: "es",
  fi: "fi",
  fr: "fr",
  id: "id",
  it: "it",
  ja: "ja",
  ko: "ko",
  nl: "nl",
  pl: "pl",
  pt: "pt",
  ru: "ru",
  sv: "sv",
  tr: "tr",
  "zh-hans": "zh-Hans",
  "zh-hant": "zh-Hant",
};

const format = (locale, date) =>
  new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(date);

// The date a line holds now: every day from 2024 to 2030 formatted in the
// locale, the longest one found in the line ("10. Dezember" holds
// "1. Dezember" too).
const currentDate = (locale, line) => {
  let found = "";
  for (let t = Date.UTC(2024, 0, 1); t <= Date.UTC(2030, 11, 31); t += 86400000) {
    const text = format(locale, new Date(t));
    if (line.includes(text) && text.length > found.length) found = text;
  }
  return found;
};

const [day, ...docs] = process.argv.slice(2);
const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day ?? "");
if (!match || docs.length === 0) {
  console.error("usage: node scripts/set-last-updated.mjs YYYY-MM-DD <doc> [<doc> ...]   (docs: datadeletion privacy terms)");
  process.exit(1);
}
const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));

let failed = false;
for (const doc of docs) {
  for (const [lang, locale] of Object.entries(LOCALES)) {
    const path = join(ROOT, "src", "content", doc, `${lang}.ts`);
    const source = readFileSync(path, "utf8");
    const line = /lastUpdated: "([^"]+)"/.exec(source);
    const old = line && currentDate(locale, line[1]);
    if (!old) {
      console.error(`${doc}/${lang}.ts: no date found in the lastUpdated line`);
      failed = true;
      continue;
    }
    const updated = line[0].replace(old, format(locale, date));
    writeFileSync(path, source.replace(line[0], updated));
    console.log(`${doc}/${lang}.ts: ${updated}`);
  }
}
process.exit(failed ? 1 : 0);
