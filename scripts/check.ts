// Checks the course data for mistakes
import { courses } from "../src/data/courses.ts";
import { lines } from "../src/data/lines.ts";
import { terms } from "../src/data/terms.ts";

const errors: string[] = [];
const ids = new Set<string>();
const spots = new Map<string, string>();
const pairs = new Set<string>();

const termStart = new Map<string, number>();
let slotCount = 0;
for (const term of terms) {
  termStart.set(term.id, slotCount);
  slotCount += term.slots;
}

for (const { id } of courses) {
  if (ids.has(id)) errors.push(`${id}: this id is used more than once`);
  ids.add(id);
}

for (const course of courses) {
  const { id, position } = course;
  const spot = `${position.slot},${position.row}`;
  if (spots.has(spot))
    errors.push(`${id}: same position as ${spots.get(spot)}`);
  spots.set(spot, id);

  if (course.lines.length < 1 || course.lines.length > 2)
    errors.push(`${id}: needs one or two lines`);
  if (new Set(course.lines).size !== course.lines.length)
    errors.push(`${id}: lists the same line twice`);

  if (course.terms.length === 0) errors.push(`${id}: needs a semester`);
  for (const term of course.terms)
    if (!termStart.has(term)) errors.push(`${id}: unknown semester "${term}"`);
  const first = terms.find((term) => term.id === course.terms[0]);
  if (first) {
    const start = termStart.get(first.id)!;
    if (position.slot < start || position.slot >= start + first.slots)
      errors.push(`${id}: slot ${position.slot} is outside ${first.label}`);
  }

  for (const other of course.related ?? []) {
    if (!ids.has(other)) errors.push(`${id}: unknown related id "${other}"`);
    if (other === id) errors.push(`${id}: is related to itself`);
    const pair = [id, other].sort().join(" + ");
    if (pairs.has(pair)) errors.push(`${pair}: related pair is listed twice`);
    pairs.add(pair);
  }

  // Each station should be on its own lines only
  for (const line of lines) {
    const passes = line.rows[position.slot - line.start] === position.row;
    const listed = course.lines.includes(line.id);
    if (listed && !passes)
      errors.push(`${id}: the ${line.name} line misses this station`);
    if (!listed && passes)
      errors.push(`${id}: the ${line.name} line passes through but isn't listed`);
  }
}

for (const line of lines) {
  const slots = courses
    .filter((course) => course.lines.includes(line.id))
    .map((course) => course.position.slot);
  if (Math.min(...slots) !== line.start)
    errors.push(`${line.name}: doesn't begin at its first station`);
  if (Math.max(...slots) !== line.start + line.rows.length - 1)
    errors.push(`${line.name}: doesn't end at its last station`);
}

if (errors.length > 0) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}

const missing = courses.filter((course) => !course.description);
console.log(`✓ ${courses.length} courses on ${lines.length} lines`);
if (missing.length > 0)
  console.log(
    `  No description yet: ${missing.map((course) => course.code).join(", ")}`,
  );
