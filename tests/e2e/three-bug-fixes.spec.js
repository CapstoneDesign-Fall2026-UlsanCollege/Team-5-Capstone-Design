// @ts-check
import { test, expect } from '@playwright/test';
import { ensureThemeMode, navigateToView, setupMockedDashboardSession } from './helpers/auth.js';

function isoOffsetDays(days, hour = 18, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function localDateOnly(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const STUDENT_ID = '11111111-1111-4111-8111-111111111111';
const SUBJ_DSA = {
  id: '22222222-2222-4222-8222-222222222201',
  name: 'Data Structures & Algorithms',
  slug: 'data-structures',
};
const SUBJ_DBMS = {
  id: '22222222-2222-4222-8222-222222222202',
  name: 'Database Management Systems',
  slug: 'databases',
};

test.describe('Three Bug Fixes Regression — Issues #96, #97, and #101 (Mocked Non-Cloud)', () => {
  test('Issues #101 & #96: Upcoming Deadlines excludes overdue/out-of-range tasks and Dashboard search filters accurately', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(String(err)));

    await setupMockedDashboardSession(page);

    const mixedTasks = [
      {
        id: '44444444-4444-4444-8444-444444444101',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DSA.id,
        subject: SUBJ_DSA,
        title: 'Ancient Overdue Draft',
        deadline: isoOffsetDays(-60),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444102',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DBMS.id,
        subject: SUBJ_DBMS,
        title: 'Yesterday Overdue SQL Sheet',
        deadline: isoOffsetDays(-1),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444103',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DSA.id,
        subject: SUBJ_DSA,
        title: 'Today Date-Only Reading',
        deadline: localDateOnly(0),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444104',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DBMS.id,
        subject: SUBJ_DBMS,
        title: 'SQL Normalization Lab',
        deadline: isoOffsetDays(3),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444105',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DSA.id,
        subject: SUBJ_DSA,
        title: 'Day Seven Boundary Task',
        deadline: isoOffsetDays(7, 23, 59),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444106',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DSA.id,
        subject: SUBJ_DSA,
        title: 'Day Eight Out Of Range SQL',
        deadline: isoOffsetDays(8, 0, 5),
        completed: false,
      },
      {
        id: '44444444-4444-4444-8444-444444444107',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DBMS.id,
        subject: SUBJ_DBMS,
        title: 'Completed In Window Task',
        deadline: isoOffsetDays(2),
        completed: true,
      },
      {
        id: '44444444-4444-4444-8444-444444444108',
        student_id: STUDENT_ID,
        subject_id: SUBJ_DSA.id,
        subject: SUBJ_DSA,
        title: 'Invalid Deadline Task',
        deadline: 'not-a-valid-date',
        completed: false,
      },
    ];

    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/rpc/get_study_summary*', async (route) => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          today: localDateOnly(0),
          timezone: 'UTC',
          current_streak: 0,
          longest_streak: 0,
          daily_goal: 3,
          completed_today: 0,
          studied_today: false,
          days: [],
          achievements: [],
        }),
      });
    });

    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/tasks*', async (route) => {
      if (route.request().method() === 'GET') {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mixedTasks),
        });
      }
      return route.fallback();
    });

    await page.goto('/');
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });

    // Issue #101: only today, +3d, +7d appear; overdue, +8d, completed, invalid are excluded
    const items = page.locator('#dashboard-deadlines-container .deadline-item');
    await expect(items).toHaveCount(3);
    await expect(page.locator('#deadline-count-text')).toHaveText('3 deadlines ahead');
    await expect(page.locator('#dashboard-deadlines-container')).toContainText('Today Date-Only Reading');
    await expect(page.locator('#dashboard-deadlines-container')).toContainText('SQL Normalization Lab');
    await expect(page.locator('#dashboard-deadlines-container')).toContainText('Day Seven Boundary Task');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Ancient Overdue Draft');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Yesterday Overdue SQL Sheet');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Day Eight Out Of Range SQL');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Completed In Window Task');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Invalid Deadline Task');

    // Issue #96: search by partial task name (case-insensitive) — must NOT leak overdue/8d SQL tasks
    await page.locator('#search-input').fill('sql');
    await expect(items).toHaveCount(1);
    await expect(page.locator('#deadline-count-text')).toHaveText('1 matching deadline');
    await expect(page.locator('#dashboard-deadlines-container')).toContainText('SQL Normalization Lab');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Yesterday Overdue SQL Sheet');
    await expect(page.locator('#dashboard-deadlines-container')).not.toContainText('Day Eight Out Of Range SQL');

    // Search by subject name (uppercase)
    await page.locator('#search-input').fill('DATA STRUCTURES');
    await expect(items).toHaveCount(2);
    await expect(page.locator('#deadline-count-text')).toHaveText('2 matching deadlines');

    // Search for nonexistent term -> empty state
    await page.locator('#search-input').fill('NoSuchTaskXYZ');
    await expect(items).toHaveCount(0);
    await expect(page.locator('#deadline-count-text')).toHaveText('0 matching deadlines');
    await expect(page.locator('#dashboard-deadlines-empty')).toBeVisible();
    await expect(page.locator('#dashboard-deadlines-empty')).toContainText('No matching deadlines');

    // Clear search -> restores eligible upcoming deadlines
    await page.locator('#search-input').fill('');
    await expect(items).toHaveCount(3);
    await expect(page.locator('#deadline-count-text')).toHaveText('3 deadlines ahead');
    await expect(page.locator('#dashboard-deadlines-empty')).toBeHidden();

    // Task Tracker still shows overdue tasks and filters with search
    await navigateToView(page, 'tasks');
    await expect(page.locator('#task-container')).toContainText('Ancient Overdue Draft');
    await page.locator('#search-input').fill('Normalization');
    await expect(page.locator('#task-container')).toContainText('SQL Normalization Lab');
    await expect(page.locator('#task-container')).not.toContainText('Ancient Overdue Draft');
    await page.locator('#search-input').fill('');

    // Verify dark mode on Dashboard with search active
    await navigateToView(page, 'dashboard');
    await ensureThemeMode(page, 'dark');
    await page.locator('#search-input').fill('Boundary');
    await expect(items).toHaveCount(1);
    await ensureThemeMode(page, 'light');

    expect(consoleErrors).toEqual([]);
  });

  test('Issue #101: Dashboard shows empty state when only overdue tasks exist', async ({ page }) => {
    await setupMockedDashboardSession(page);
    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/rpc/get_study_summary*', async (route) => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          today: localDateOnly(0),
          timezone: 'UTC',
          current_streak: 0,
          longest_streak: 0,
          daily_goal: 3,
          completed_today: 0,
          studied_today: false,
          days: [],
          achievements: [],
        }),
      });
    });

    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/tasks*', async (route) => {
      if (route.request().method() === 'GET') {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([
            {
              id: '44444444-4444-4444-8444-444444444199',
              student_id: STUDENT_ID,
              subject_id: SUBJ_DSA.id,
              subject: SUBJ_DSA,
              title: 'Very Old Overdue Task',
              deadline: isoOffsetDays(-90),
              completed: false,
            },
          ]),
        });
      }
      return route.fallback();
    });

    await page.goto('/');
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('#dashboard-deadlines-container .deadline-item')).toHaveCount(0);
    await expect(page.locator('#deadline-count-text')).toHaveText('0 deadlines ahead');
    await expect(page.locator('#dashboard-deadlines-empty')).toBeVisible();
    await expect(page.locator('#dashboard-deadlines-empty')).toContainText('No upcoming deadlines');
  });

  test('Issue #97: Changing faculty or major preserves 1, 2, 3, and 4+ selected subjects and persists on Save', async ({ page }) => {
    const fourCatalogSubjects = [
      SUBJ_DSA,
      SUBJ_DBMS,
      {
        id: '22222222-2222-4222-8222-222222222203',
        name: 'Software Engineering',
        slug: 'software-engineering',
      },
      {
        id: '22222222-2222-4222-8222-222222222204',
        name: 'Web Technologies & Cloud',
        slug: 'web-cloud',
      },
    ];
    await setupMockedDashboardSession(page, { subjects: fourCatalogSubjects });
    // Start with 2 enrolled subjects (DSA + DBMS) while 4 catalog subjects exist in mocked DB
    const enrolled = [
      { id: '33333333-3333-4333-8333-222222222201', student_id: STUDENT_ID, subject_id: SUBJ_DSA.id, subject: SUBJ_DSA },
      { id: '33333333-3333-4333-8333-222222222202', student_id: STUDENT_ID, subject_id: SUBJ_DBMS.id, subject: SUBJ_DBMS },
    ];
    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/student_subjects*', async (route) => {
      const method = route.request().method();
      if (method === 'GET') {
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(enrolled) });
      }
      if (method === 'DELETE') {
        enrolled.length = 0;
        return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      }
      if (method === 'POST') {
        const body = route.request().postDataJSON();
        const rows = Array.isArray(body) ? body : [body];
        for (const r of rows) {
          const sub = fourCatalogSubjects.find((s) => s.id === r.subject_id);
          if (sub && !enrolled.some((e) => e.subject_id === sub.id)) {
            enrolled.push({ id: `33333333-3333-4333-8333-${sub.id.slice(-12)}`, student_id: STUDENT_ID, subject_id: sub.id, subject: sub });
          }
        }
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(enrolled) });
      }
      return route.fallback();
    });
    await page.goto('/');
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });

    await navigateToView(page, 'subjects');
    await expect(page.locator('#view-subjects')).toBeVisible();

    // Starts with 2 enrolled subjects (DSA + DBMS)
    await expect(page.locator('#selected-subjects-count')).toHaveText('2');

    // Change faculty with 2 selected subjects -> must preserve both
    await page.locator('#academic-faculty').selectOption('Faculty of Business & Management Studies');
    await expect(page.locator('#selected-subjects-count')).toHaveText('2');

    // Change major to a non-overlapping business major -> must still preserve both
    const businessMajor = await page.locator('#academic-major option').nth(1).getAttribute('value');
    expect(businessMajor).toBeTruthy();
    await page.locator('#academic-major').selectOption(businessMajor);
    await expect(page.locator('#selected-subjects-count')).toHaveText('2');

    // Select a 3rd subject (Software Engineering), then switch major -> all 3 preserved
    await page.locator('.scrollable-subject-card[data-subject-slug="software-engineering"]').click();
    await expect(page.locator('#selected-subjects-count')).toHaveText('3');

    const businessMajor2 = await page.locator('#academic-major option').nth(2).getAttribute('value');
    if (businessMajor2) {
      await page.locator('#academic-major').selectOption(businessMajor2);
      await expect(page.locator('#selected-subjects-count')).toHaveText('3');
    }

    // Switch back to MIS, select a 4th subject (Web Technologies & Cloud, >3), then switch faculty & major -> all 4 preserved
    await page.locator('#academic-major').selectOption(businessMajor);
    await expect(page.locator('#selected-subjects-count')).toHaveText('3');
    await page.locator('.scrollable-subject-card[data-subject-slug="web-cloud"]').click();
    await expect(page.locator('#selected-subjects-count')).toHaveText('4');

    await page.locator('#academic-faculty').selectOption('Faculty of Engineering & Technology');
    const engMajor = await page.locator('#academic-major option').nth(1).getAttribute('value');
    await page.locator('#academic-major').selectOption(engMajor);
    await expect(page.locator('#selected-subjects-count')).toHaveText('4');

    // Save and reload -> 4 selected subjects persist
    await page.locator('#save-subjects-btn').click();
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 5000 });
    await page.reload();
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });
    await navigateToView(page, 'subjects');
    await expect(page.locator('#selected-subjects-count')).toHaveText('4');
  });

  test('Issue #97: Single subject preservation, failed save handling, and empty-onboarding core auto-select', async ({ page }) => {
    await setupMockedDashboardSession(page, {
      subjects: [SUBJ_DSA],
      failStudentSubjectsSave: true,
    });
    await page.goto('/');
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });
    await navigateToView(page, 'subjects');

    // Starts with 1 subject -> changing faculty/major preserves that 1 subject
    await expect(page.locator('#selected-subjects-count')).toHaveText('1');
    await page.locator('#academic-faculty').selectOption('Faculty of Business & Management Studies');
    const businessMajor = await page.locator('#academic-major option').nth(1).getAttribute('value');
    await page.locator('#academic-major').selectOption(businessMajor);
    await expect(page.locator('#selected-subjects-count')).toHaveText('1');

    // Failed save keeps UI on Subjects page and shows error toast
    await page.locator('#save-subjects-btn').click();
    await expect(page.locator('.toast').first()).toContainText(/Could not save subjects/i);
    await expect(page.locator('#view-subjects')).toBeVisible();
    await expect(page.locator('#selected-subjects-count')).toHaveText('1');
  });

  test('Issue #97: Normal empty onboarding still auto-selects core subjects when choosing a major', async ({ page }) => {
    await setupMockedDashboardSession(page);
    await page.route('https://bcwwnjtmrcxggbaallon.supabase.co/rest/v1/student_subjects*', async (route) => {
      if (route.request().method() === 'GET') {
        return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      }
      return route.fallback();
    });
    await page.goto('/');
    await expect(page.locator('#view-dashboard')).toBeVisible({ timeout: 10000 });
    await navigateToView(page, 'subjects');
    await expect(page.locator('#selected-subjects-count')).toHaveText('0');

    await page.locator('#academic-faculty').selectOption('Faculty of Business & Management Studies');
    const businessMajor = await page.locator('#academic-major option').nth(1).getAttribute('value');
    await page.locator('#academic-major').selectOption(businessMajor);

    // Because selection was empty (0), initial onboarding auto-selects core subjects (> 0)
    const countText = await page.locator('#selected-subjects-count').textContent();
    expect(Number(countText)).toBeGreaterThan(0);
  });
});
