/**
 * Date & Deadline Utilities — Smart Study Companion
 *
 * Pure helpers for safe deadline parsing and local calendar date formatting
 * (avoids UTC day-shift bugs near midnight in non-UTC timezones like Asia/Seoul).
 */

export function formatLocalDateInput(baseDate = new Date(), daysAhead = 0) {
  const d = baseDate instanceof Date ? new Date(baseDate.getTime()) : new Date(baseDate);
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Number(daysAhead || 0));
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatForDateTimeLocalInput(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${mins}`;
}

export function parseDeadlineInputToIso(rawValue) {
  const clean = String(rawValue || '').trim();
  if (!clean) {
    return { ok: false, iso: null, error: 'Please enter a valid deadline date and time.' };
  }
  const parsed = new Date(clean);
  if (Number.isNaN(parsed.getTime())) {
    return { ok: false, iso: null, error: 'Please enter a valid deadline date and time.' };
  }
  return { ok: true, iso: parsed.toISOString(), error: null };
}

/**
 * Parses a task deadline string or Date into a local Date instance.
 * Date-only values (YYYY-MM-DD) are interpreted as end-of-day in local time
 * so they do not shift backward into the previous day or become prematurely overdue.
 * @param {string|Date|null|undefined} rawDeadline
 * @returns {Date|null}
 */
export function parseTaskDeadlineDate(rawDeadline) {
  if (!rawDeadline) return null;
  if (rawDeadline instanceof Date) {
    return Number.isNaN(rawDeadline.getTime()) ? null : new Date(rawDeadline.getTime());
  }
  const text = String(rawDeadline).trim();
  if (!text) return null;

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]);
    const day = Number(dateOnly[3]);
    const probe = new Date(Date.UTC(year, month - 1, day));
    if (
      probe.getUTCFullYear() !== year ||
      probe.getUTCMonth() + 1 !== month ||
      probe.getUTCDate() !== day
    ) {
      return null;
    }
    return new Date(year, month - 1, day, 23, 59, 59, 999);
  }

  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Filters pending tasks to those due within the upcoming local day window
 * (excluding overdue, completed, out-of-range, and invalid-deadline tasks),
 * and optionally narrows them by a case-insensitive task/subject search query.
 * @param {Array<Record<string, any>>} taskList
 * @param {{ now?: Date|string|number, windowDays?: number, searchQuery?: string }} [options]
 * @returns {Array<Record<string, any>>}
 */
export function filterUpcomingDeadlines(
  taskList,
  { now = new Date(), windowDays = 7, searchQuery = '' } = {},
) {
  if (!Array.isArray(taskList) || taskList.length === 0) return [];
  const nowDate = now instanceof Date ? new Date(now.getTime()) : new Date(now);
  if (Number.isNaN(nowDate.getTime())) return [];

  const days = Math.max(0, Number(windowDays) || 0);
  const windowEnd = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate() + days,
    23,
    59,
    59,
    999,
  );
  const query = String(searchQuery || '').trim().toLowerCase();

  return taskList
    .map((task) => ({ task, deadlineDate: task ? parseTaskDeadlineDate(task.deadline) : null }))
    .filter(({ task, deadlineDate }) => {
      if (!task || task.completed || !deadlineDate) return false;
      const ms = deadlineDate.getTime();
      if (ms < nowDate.getTime() || ms > windowEnd.getTime()) return false;
      if (query) {
        const haystack = `${task.name || task.title || ''} ${task.subject || ''}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => a.deadlineDate.getTime() - b.deadlineDate.getTime())
    .map(({ task }) => task);
}
