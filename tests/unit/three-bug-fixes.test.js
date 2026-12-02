import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseTaskDeadlineDate,
  filterUpcomingDeadlines,
} from '../../src/lib/date-utils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

function localIso(baseNow, deltaDays, hour = 18, minute = 0) {
  const d = new Date(
    baseNow.getFullYear(),
    baseNow.getMonth(),
    baseNow.getDate() + deltaDays,
    hour,
    minute,
    0,
    0,
  );
  return d.toISOString();
}

function localDateOnly(baseNow, deltaDays) {
  const d = new Date(
    baseNow.getFullYear(),
    baseNow.getMonth(),
    baseNow.getDate() + deltaDays,
    12,
    0,
    0,
    0,
  );
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

describe('Issue #101 — Upcoming Deadlines (Next 7 Days) date-window filtering', () => {
  const now = new Date(2026, 11, 2, 12, 0, 0, 0); // 2026-12-02 12:00 local

  it('parses date-only deadlines as local end-of-day and rejects invalid values', () => {
    const todayEnd = parseTaskDeadlineDate('2026-12-02');
    expect(todayEnd).toBeInstanceOf(Date);
    expect(todayEnd.getFullYear()).toBe(2026);
    expect(todayEnd.getMonth()).toBe(11);
    expect(todayEnd.getDate()).toBe(2);
    expect(todayEnd.getHours()).toBe(23);
    expect(todayEnd.getMinutes()).toBe(59);

    expect(parseTaskDeadlineDate(null)).toBeNull();
    expect(parseTaskDeadlineDate('')).toBeNull();
    expect(parseTaskDeadlineDate('not-a-date')).toBeNull();
    expect(parseTaskDeadlineDate('2026-02-31')).toBeNull();
  });

  it('excludes overdue, >7 days, completed, and invalid-deadline tasks while including today through day 7', () => {
    const tasks = [
      { id: 'months-overdue', name: 'Old Essay', subject: 'English', deadline: localIso(now, -65), completed: false },
      { id: 'one-day-overdue', name: 'Yesterday Quiz Prep', subject: 'Math', deadline: localIso(now, -1), completed: false },
      { id: 'earlier-today-overdue', name: 'Morning Standup', subject: 'SE', deadline: localIso(now, 0, 9, 0), completed: false },
      { id: 'due-today-time', name: 'Evening Lab', subject: 'Data Structures', deadline: localIso(now, 0, 20, 0), completed: false },
      { id: 'due-today-dateonly', name: 'Today Reading', subject: 'Databases', deadline: localDateOnly(now, 0), completed: false },
      { id: 'due-tomorrow', name: 'Tomorrow Homework', subject: 'Algorithms', deadline: localIso(now, 1), completed: false },
      { id: 'due-in-3d', name: 'Three-Day Milestone', subject: 'OS', deadline: localIso(now, 3), completed: false },
      { id: 'due-in-7d', name: 'Seven-Day Report', subject: 'Networks', deadline: localIso(now, 7, 23, 59), completed: false },
      { id: 'due-in-8d', name: 'Eight-Day Paper', subject: 'AI', deadline: localIso(now, 8, 0, 5), completed: false },
      { id: 'completed-in-window', name: 'Already Done', subject: 'Math', deadline: localIso(now, 2), completed: true },
      { id: 'invalid-deadline', name: 'Broken Date', subject: 'Math', deadline: 'invalid', completed: false },
      { id: 'missing-deadline', name: 'No Date', subject: 'Math', deadline: null, completed: false },
    ];

    const result = filterUpcomingDeadlines(tasks, { now, windowDays: 7 });
    expect(result.map((t) => t.id)).toEqual([
      'due-today-time',
      'due-today-dateonly',
      'due-tomorrow',
      'due-in-3d',
      'due-in-7d',
    ]);
  });
});

describe('Issue #96 — Dashboard search filters eligible upcoming deadlines only', () => {
  const now = new Date(2026, 11, 2, 12, 0, 0, 0);
  const tasks = [
    { id: 'overdue-sql', name: 'Old SQL Overdue Task', subject: 'Database Management Systems', deadline: localIso(now, -10), completed: false },
    { id: 'future-sql', name: 'Future SQL Paper', subject: 'Database Management Systems', deadline: localIso(now, 10), completed: false },
    { id: 'upcoming-bst', name: 'Binary Search Tree Lab', subject: 'Data Structures & Algorithms', deadline: localIso(now, 2), completed: false },
    { id: 'upcoming-sql', name: 'SQL Normalization Sheet', subject: 'Database Management Systems', deadline: localIso(now, 4), completed: false },
  ];

  it('matches complete task name, partial task name, subject name, and mixed case', () => {
    expect(filterUpcomingDeadlines(tasks, { now, searchQuery: 'SQL Normalization Sheet' }).map((t) => t.id))
      .toEqual(['upcoming-sql']);
    expect(filterUpcomingDeadlines(tasks, { now, searchQuery: 'binary search' }).map((t) => t.id))
      .toEqual(['upcoming-bst']);
    expect(filterUpcomingDeadlines(tasks, { now, searchQuery: 'DATABASE MANAGEMENT' }).map((t) => t.id))
      .toEqual(['upcoming-sql']);
    expect(filterUpcomingDeadlines(tasks, { now, searchQuery: 'nonexistent-xyz' }))
      .toEqual([]);
    expect(filterUpcomingDeadlines(tasks, { now, searchQuery: '   ' }).map((t) => t.id))
      .toEqual(['upcoming-bst', 'upcoming-sql']);
  });

  it('never leaks overdue or >7-day tasks when their title matches the search query', () => {
    const matched = filterUpcomingDeadlines(tasks, { now, searchQuery: 'SQL' });
    expect(matched.map((t) => t.id)).toEqual(['upcoming-sql']);
  });
});

describe('Issue #97 & mirror integrity — Faculty/Major change preserves selected subjects', () => {
  it('keeps src/lib/date-utils.js, public/src/lib/date-utils.js, and Backend/lib/date-utils.js synchronized', () => {
    const a = fs.readFileSync(path.join(REPO_ROOT, 'src/lib/date-utils.js'), 'utf8');
    const b = fs.readFileSync(path.join(REPO_ROOT, 'public/src/lib/date-utils.js'), 'utf8');
    const c = fs.readFileSync(path.join(REPO_ROOT, 'Backend/lib/date-utils.js'), 'utf8');
    expect(b).toBe(a);
    expect(c).toBe(a);
  });

  it('does not clear selectedEnrolledSlugs on faculty change or replace 1-3 selected subjects on major change', () => {
    const appJs = fs.readFileSync(path.join(REPO_ROOT, 'public/app.js'), 'utf8');
    const facSection = appJs.slice(appJs.indexOf('if (facEl) {'), appJs.indexOf('if (majorEl) {'));
    expect(facSection).not.toContain('selectedEnrolledSlugs.clear()');

    const hierFnStart = appJs.indexOf('function onAcademicHierarchyChange');
    const hierFnEnd = appJs.indexOf('function renderSubjectCategoryChips');
    const hierFn = appJs.slice(hierFnStart, hierFnEnd);
    expect(hierFn).not.toContain('selectedEnrolledSlugs.clear()');
    expect(hierFn).toContain('selectedEnrolledSlugs.size === 0');
  });
});
