import assert from "node:assert/strict";
import { firstHighlight, isRecent, limaDay, selectHighlights, type Highlight } from "../lib/home-highlights.ts";

const today = "2027-01-04";
assert.equal(limaDay(new Date("2027-01-04T04:59:59Z")), "2027-01-03");
assert.equal(limaDay(new Date("2027-01-04T05:00:00Z")), today);
assert.equal(isRecent(today, today), true);
assert.equal(isRecent("2026-12-22", today), true);
assert.equal(isRecent("2026-12-21", today), false);
assert.equal(isRecent("2027-01-05", today), false);

const entry = (href: string, date?: string): Highlight => ({
  href, date, art: "publication", title: "Título", description: "Descripción"
});
const collection = [
  entry("/a"), entry("/b"), entry("/a"), entry("/c", "2026-12-21"), entry("/d", "2026-12-01"),
  entry("/e", "2026-11-30"), entry("/invalid", "2026-02-30"), entry("/future", "2027-01-05")
];
const week = selectHighlights(collection, today);
assert.deepEqual(week.map(item => item.href), ["/c", "/d", "/a", "/b"]);
assert.equal(firstHighlight(week, today), firstHighlight(week, "2027-01-10"));
assert.equal(firstHighlight(week, "2027-01-11"), (firstHighlight(week, today) + 1) % week.length);
const launch = selectHighlights([...collection, entry("/f", "2026-12-28"), { ...entry("/a", today), updated: true }], today);
assert.equal(firstHighlight(launch, today), 0);
assert.equal(launch[0].updated, true);
assert.deepEqual(launch.map(item => item.href), ["/a", "/f", "/c", "/d", "/b"]);
assert.deepEqual(selectHighlights(launch, "2027-01-18").map(item => item.href), ["/a", "/f", "/b"]);
assert.equal(firstHighlight(launch, "2027-01-17"), 0);
assert.equal(firstHighlight([], today), 0);
assert.deepEqual(selectHighlights([entry("/x", "2027-01-05"), entry("/y", "")], today), []);
console.log("Selección semanal, publicaciones y fechas de Lima verificadas.");
