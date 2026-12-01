import {test, expect} from "@playwright/test";

const projectCount = 19;

const evidenceLinks = {
  "offline-work-orders": [
    ["Offline and workspace recovery tests ↗", "https://github.com/s7a7ic-37/offline-work-orders/blob/a6e8216/tests/flow.spec.js"],
    ["Service worker upgrade tests ↗", "https://github.com/s7a7ic-37/offline-work-orders/blob/a6e8216/tests/upgrade.spec.js"],
    ["Workspace clear tests ↗", "https://github.com/s7a7ic-37/offline-work-orders/blob/a6e8216/tests/retire.spec.js"],
    ["CI run ↗", "https://github.com/s7a7ic-37/offline-work-orders/actions/runs/46544158912"],
  ],
  "data-quality-gate": [
    ["Validation, comparison and CLI tests ↗", "https://github.com/s7a7ic-37/data-quality-gate/blob/500c81d/test/gate.test.js"],
    ["CI run ↗", "https://github.com/s7a7ic-37/data-quality-gate/actions/runs/46467104808"],
  ],
  "dispatch-planner": [
    ["Scheduling tests ↗", "https://github.com/s7a7ic-37/dispatch-planner/blob/85bb2a4/tests/planner.test.js"],
    ["Plan link validation tests ↗", "https://github.com/s7a7ic-37/dispatch-planner/blob/85bb2a4/tests/plan-link.test.js"],
    ["Sample browser tests ↗", "https://github.com/s7a7ic-37/dispatch-planner/blob/85bb2a4/tests/flow.spec.js"],
    ["Scenario file browser tests ↗", "https://github.com/s7a7ic-37/dispatch-planner/blob/85bb2a4/tests/scenario.spec.js"],
    ["CI run ↗", "https://github.com/s7a7ic-37/dispatch-planner/actions/runs/46479473529"],
  ],
  "schema-rollout-lab": [
    ["Rollout tests ↗", "https://github.com/s7a7ic-37/schema-rollout-lab/blob/986f60c/tests/rollout.test.mjs"],
    ["PostgreSQL CI run ↗", "https://github.com/s7a7ic-37/schema-rollout-lab/actions/runs/46097680505"],
  ],
  "access-review-lab": [
    ["Policy tests ↗", "https://github.com/s7a7ic-37/access-review-lab/blob/e5c30ae/tests/policy.test.js"],
    ["Browser tests ↗", "https://github.com/s7a7ic-37/access-review-lab/blob/e5c30ae/tests/review.spec.js"],
    ["CI run ↗", "https://github.com/s7a7ic-37/access-review-lab/actions/runs/46094804379"],
  ],
  "query-plan-lab": [
    ["Plan and result tests ↗", "https://github.com/s7a7ic-37/query-plan-lab/blob/0461e6d/plan.test.mjs"],
    ["PostgreSQL CI run ↗", "https://github.com/s7a7ic-37/query-plan-lab/actions/runs/46096719510"],
  ],
  "trace-timeline": [
    ["Parser and SDK export tests ↗", "https://github.com/s7a7ic-37/trace-timeline/blob/3469a86/tests/trace.test.mjs"],
    ["SDK-generated sample ↗", "https://github.com/s7a7ic-37/trace-timeline/blob/3469a86/tests/fixtures/sdk-export.json"],
    ["CI run ↗", "https://github.com/s7a7ic-37/trace-timeline/actions/runs/46096045854"],
  ],
  "depot-booking": [
    ["PostgreSQL API tests ↗", "https://github.com/s7a7ic-37/depot-booking/blob/19c585c/tests/booking.test.mjs"],
    ["Mobile booking tests ↗", "https://github.com/s7a7ic-37/depot-booking/blob/19c585c/web/tests/booking.spec.js"],
    ["PostgreSQL browser check ↗", "https://github.com/s7a7ic-37/depot-booking/blob/19c585c/web/tests/live-booking.mjs"],
    ["Conflict and startup recovery tests ↗", "https://github.com/s7a7ic-37/depot-booking/blob/19c585c/web/tests/conflict-recovery.mjs"],
    ["Docker CI run ↗", "https://github.com/s7a7ic-37/depot-booking/actions/runs/46336100560"],
  ],
  "river-data-monitor": [
    ["Import tests ↗", "https://github.com/s7a7ic-37/river-data-monitor/blob/2e5006d/tests/test_monitor.py"],
    ["Report route tests ↗", "https://github.com/s7a7ic-37/river-data-monitor/blob/2e5006d/tests/worker.test.mjs"],
    ["Scheduled refresh run ↗", "https://github.com/s7a7ic-37/river-data-monitor/actions/runs/46078872348"],
  ],
  "webhook-delivery-lab": [
    ["Queue tests ↗", "https://github.com/s7a7ic-37/webhook-delivery-lab/blob/a59d666/tests/queue.test.mjs"],
    ["Storage tests ↗", "https://github.com/s7a7ic-37/webhook-delivery-lab/blob/a59d666/tests/session.test.mjs"],
  ],
  "document-search-lab": [
    ["Python evaluation tests ↗", "https://github.com/s7a7ic-37/document-search-lab/blob/59852d5/tests/test_evaluation.py"],
    ["Browser and Python parity tests ↗", "https://github.com/s7a7ic-37/document-search-lab/blob/59852d5/tests/search.test.mjs"],
  ],
  "release-check": [
    ["Release verdict tests ↗", "https://github.com/s7a7ic-37/release-check/blob/b4d34c3/tests/report.test.mjs"],
    ["Evidence file checks ↗", "https://github.com/s7a7ic-37/release-check/blob/b4d34c3/tests/evidence.mjs"],
    ["CI gate verification ↗", "https://github.com/s7a7ic-37/release-check/actions/runs/46098816571"],
  ],
  "runbook-desk": [
    ["Database retry tests ↗", "https://github.com/s7a7ic-37/runbook-desk/blob/7c85ab6/tests/test_creation_retries.py"],
    ["Review and deletion tests ↗", "https://github.com/s7a7ic-37/runbook-desk/blob/7c85ab6/tests/test_workflow.py"],
    ["Handoff snapshot tests ↗", "https://github.com/s7a7ic-37/runbook-desk/blob/7c85ab6/frontend/tests/report.test.ts"],
    ["Startup and save recovery tests ↗", "https://github.com/s7a7ic-37/runbook-desk/blob/7c85ab6/frontend/tests/browser/workspace.spec.js"],
    ["CI run with Docker build ↗", "https://github.com/s7a7ic-37/runbook-desk/actions/runs/46458169330"],
    ["API routes ↗", "https://github.com/s7a7ic-37/runbook-desk/blob/7c85ab6/server/main.py"],
  ],
  "pure-news": [
    ["Browser search and browsing tests ↗", "https://github.com/s7a7ic-37/pure-news/blob/d6538ca/tests/browser/browsing.spec.js"],
    ["Saved-story recovery tests ↗", "https://github.com/s7a7ic-37/pure-news/blob/d6538ca/tests/browser/reading-list.spec.js"],
    ["API search and validation tests ↗", "https://github.com/s7a7ic-37/pure-news-api/blob/e6c5273/__tests__/app.test.js"],
    ["API race regression test ↗", "https://github.com/s7a7ic-37/pure-news-api/blob/e3dc588/__tests__/comments.models.test.js"],
    ["Frontend CI run ↗", "https://github.com/s7a7ic-37/pure-news/actions/runs/44930298551"],
    ["API CI run ↗", "https://github.com/s7a7ic-37/pure-news-api/actions/runs/42480464240"],
  ],
  "grid-demand-lab": [
    ["Forecast and time-split tests ↗", "https://github.com/s7a7ic-37/grid-demand-lab/blob/9dae547/tests/test_forecast.py"],
    ["Chart interaction tests ↗", "https://github.com/s7a7ic-37/grid-demand-lab/blob/9dae547/tests/test_plotting.py"],
    ["Refresh recovery tests ↗", "https://github.com/s7a7ic-37/grid-demand-lab/blob/9dae547/tests/test_refresh.py"],
    ["Green CI run ↗", "https://github.com/s7a7ic-37/grid-demand-lab/actions/runs/44928444802"],
  ],
  "travel-planner": [
    ["Plan and transfer tests ↗", "https://github.com/s7a7ic-37/travel-planner/blob/d982b6c/travel-planner-fe/tests/demo.test.mjs"],
    ["Shared itinerary link tests ↗", "https://github.com/s7a7ic-37/travel-planner/blob/d982b6c/travel-planner-fe/tests/itinerary.test.mjs"],
    ["Planner browser regressions ↗", "https://github.com/s7a7ic-37/travel-planner/blob/d982b6c/travel-planner-fe/tests/browser/planner.spec.mjs"],
    ["Green CI run ↗", "https://github.com/s7a7ic-37/travel-planner/actions/runs/44925081929"],
  ],
  opslens: [
    ["Forecast validation tests ↗", "https://github.com/s7a7ic-37/ops-lens/blob/32a3610/tests/test_pipeline.py"],
    ["Dashboard helper tests ↗", "https://github.com/s7a7ic-37/ops-lens/blob/32a3610/web/helpers.test.mjs"],
    ["Green CI run ↗", "https://github.com/s7a7ic-37/ops-lens/actions/runs/42487304219"],
  ],
  "stockroom-reconcile": [
    ["Parser and export tests ↗", "https://github.com/s7a7ic-37/portfolio/blob/92eeef0/public/tools/stockroom-reconciliation/reconcile.test.js"],
    ["Browser workflow tests ↗", "https://github.com/s7a7ic-37/portfolio/blob/92eeef0/tests/browser/tool-flows.spec.js"],
    ["Green CI run ↗", "https://github.com/s7a7ic-37/portfolio/actions/runs/42486555076"],
  ],
  "contract-check": [
    ["Contract parser and limit tests ↗", "https://github.com/s7a7ic-37/portfolio/blob/847f216/public/tools/api-contract-checker/checker.test.js"],
    ["Browser workflow tests ↗", "https://github.com/s7a7ic-37/portfolio/blob/847f216/tests/browser/tool-flows.spec.js"],
  ],
};

for (const [slug, title] of [
  ["offline-work-orders", "Offline Work Orders"],
  ["data-quality-gate", "Data Quality Gate"],
  ["dispatch-planner", "Dispatch Planner"],
  ["runbook-desk", "Runbook Desk"],
  ["pure-news", "Pure News"],
  ["depot-booking", "Depot Booking"],
  ["river-data-monitor", "River Data Monitor"],
  ["access-review-lab", "Access Review Lab"],
  ["webhook-delivery-lab", "Webhook Delivery Lab"],
  ["trace-timeline", "Trace Timeline"],
  ["query-plan-lab", "Query Plan Lab"],
  ["schema-rollout-lab", "Schema Rollout Lab"],
  ["document-search-lab", "Document Search Lab"],
  ["release-check", "Release Check"],
  ["grid-demand-lab", "Grid Demand Lab"],
  ["travel-planner", "Ready, Jet Set, Go!"],
  ["opslens", "OpsLens"],
  ["stockroom-reconcile", "Stockroom Reconcile"],
  ["contract-check", "Contract Check"],
]) {
  test(`${title} case study opens directly and returns to the project list`, async ({page}) => {
    const response = await page.goto(`/case-studies/${slug}/`);
    expect(response.status()).toBe(200);
    await expect(page.getByRole("heading", {name: title, exact: true})).toBeVisible();
    await expect(page).toHaveTitle(`${title} — project case study`);
    if (slug === "runbook-desk") {
      await expect(page.getByRole("link", {name: "Read worked example ↗", exact: true}))
        .toHaveAttribute("href", "https://runbook.artemislab.co.uk/?example=webhook-retries");
    }
    if (slug === "depot-booking") {
      await expect(page.getByRole("link", {name: "Open browser-only demo ↗", exact: true}))
        .toHaveAttribute("href", "https://depot.artemislab.co.uk/");
    }
    await expect(page.getByRole("heading", {name: "Limits and my contribution", exact: true})).toBeVisible();
    const implementations = page.getByRole("link", {name: "View code", exact: false});
    await expect(implementations).toHaveCount(["offline-work-orders", "pure-news", "runbook-desk"].includes(slug) ? 4 : 3);
    for (const link of await implementations.all()) expect(await link.getAttribute("href")).toMatch(/^https:\/\/github\.com\/s7a7ic-37\//);
    for (const [name, href] of evidenceLinks[slug]) await expect(page.getByRole("link", {name, exact: true})).toHaveAttribute("href", href);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({width, height: 900});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.getByRole("link", {name: "All projects", exact: false}).first().click();
    await expect(page.locator("#projects .project-card")).toHaveCount(projectCount);
    await expect(page.locator(`a[href="/case-studies/${slug}/"]`)).toBeVisible();
  });
  test(`${title} skip link reaches the main content with a keyboard`, async ({page, browserName}) => {
    test.skip(browserName === "webkit" && process.platform === "win32", "Windows headless WebKit remains unfocused and ignores Tab even in a plain HTML control.");
    await page.goto(`/case-studies/${slug}/`);
    await expect(page.getByRole("heading", {name: title, exact: true})).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", {name: "Skip to case study", exact: true})).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#case-content")).toBeFocused();
  });
}

test("published project cards link to their demos and source", async ({page}) => {
  await page.goto("/#projects");
  await expect(page.locator(".project-card h3").first()).toHaveText("Offline Work Orders");
  const titles = await page.locator(".project-card h3").allTextContents();
  expect(titles).toHaveLength(projectCount);
  for (const name of titles) {
    for (const action of [name === "Runbook Desk" ? "Read example" : "Open project", "Source", "Case study"]) {
      await expect(page.getByRole("link", {name: `${action} for ${name}`, exact: true})).toHaveCount(1);
    }
  }
  await expect(page.getByRole("link", {name: "Read example for Runbook Desk", exact: true}))
    .toHaveAttribute("href", "https://runbook.artemislab.co.uk/?example=webhook-retries");
  for (const [name, host, repo] of [
    ["Offline Work Orders", "work-orders", "offline-work-orders"],
    ["Data Quality Gate", "data-quality", "data-quality-gate"],
    ["Dispatch Planner", "dispatch", "dispatch-planner"],
    ["River Data Monitor", "river", "river-data-monitor"],
    ["Access Review Lab", "access-review", "access-review-lab"],
    ["Depot Booking", "depot-live", "depot-booking"],
    ["Webhook Delivery Lab", "webhooks", "webhook-delivery-lab"],
    ["Trace Timeline", "traces", "trace-timeline"],
    ["Query Plan Lab", "plans", "query-plan-lab"],
    ["Schema Rollout Lab", "migrations", "schema-rollout-lab"],
    ["Grid Demand Lab", "grid", "grid-demand-lab"],
    ["Document Search Lab", "search-lab", "document-search-lab"],
    ["Release Check", "release", "release-check"],
  ]) {
    const card = page.locator(".project-card").filter({has: page.getByRole("heading", {name, exact: true})});
    const image = card.getByRole("img", {name: name + " interface"});
    await expect(image).toBeVisible();
    await image.scrollIntoViewIfNeeded();
    expect(await image.evaluate(async (preview) => { await preview.decode(); return preview.naturalWidth; })).toBeGreaterThan(0);
    await expect(card.getByRole("link", {name: `Open project for ${name}`, exact: true})).toHaveAttribute("href", "https://" + host + ".artemislab.co.uk/");
    await expect(card.getByRole("link", {name: `Source for ${name}`, exact: true})).toHaveAttribute("href", "https://github.com/s7a7ic-37/" + repo);
  }
});

test("project filters keep short lists accessible on a phone", async ({page}) => {
  await page.setViewportSize({width: 320, height: 850});
  await page.goto("/#projects");
  const filters = page.getByRole("group", {name: "Filter projects"});
  const cards = page.locator(".project-card");
  await expect(cards).toHaveCount(projectCount);
  for (const [filter, count, example] of [
    ["Data", 5, "Data Quality Gate"],
    ["Applications", 7, "Dispatch Planner"],
    ["Developer tools", 7, "Schema Rollout Lab"],
    ["All", projectCount, "Pure News"],
  ]) {
    const button = filters.getByRole("button", {name: filter, exact: true});
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(filters.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(cards).toHaveCount(count);
    await expect(cards.getByRole("heading", {name: example, exact: true})).toBeVisible();
    expect(await page.evaluate(() => innerWidth === document.documentElement.scrollWidth)).toBe(true);
    expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
});

test("a chosen project filter survives refresh and opening a case study", async ({page}) => {
  await page.goto("/#projects");
  const filters = page.getByRole("group", {name: "Filter projects"});
  const tools = filters.getByRole("button", {name: "Developer tools", exact: true});
  const cards = page.locator(".project-card");
  await tools.click();
  await expect(cards).toHaveCount(7);
  expect(new URL(page.url()).searchParams.get("projects")).toBe("Developer tools");
  await page.reload();
  await expect(tools).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(7);

  await page.getByRole("link", {name: "Case study for Trace Timeline", exact: true}).click();
  await expect(page.getByRole("heading", {name: "Trace Timeline", exact: true})).toBeVisible();
  await page.goBack();
  await expect(tools).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(7);

  await filters.getByRole("button", {name: "All", exact: true}).click();
  expect(new URL(page.url()).searchParams.has("projects")).toBe(false);
  await expect(cards).toHaveCount(projectCount);
  await page.goto("/?projects=unknown#projects");
  await expect(cards).toHaveCount(projectCount);
});
