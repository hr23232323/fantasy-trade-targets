import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const [pushWorkflow, deployWorkflow, dataWorkflow, dockerignore] =
  await Promise.all([
    read("../../.github/workflows/deploy.yml"),
    read("../../.github/workflows/_deploy.yml"),
    read("../../.github/workflows/data-refresh.yml"),
    read("../.dockerignore"),
  ]);

test("push deploys never wait for upstream data refreshes", () => {
  assert.match(pushWorkflow, /Fast production deploy/);
  assert.doesNotMatch(pushWorkflow, /data:refresh|data:teams|schedule:/);
  assert.doesNotMatch(deployWorkflow, /data:refresh|data:teams/);
});

test("scheduled data publication owns refreshes and deploys changed releases", () => {
  assert.match(dataWorkflow, /schedule:/);
  assert.match(dataWorkflow, /npm run data:refresh/);
  assert.match(dataWorkflow, /npm run data:teams/);
  assert.match(dataWorkflow, /npm run data:nflverse/);
  assert.match(dataWorkflow, /npm run data:start-sit/);
  assert.match(dataWorkflow, /npm run data:ros-comparisons/);
  assert.match(dataWorkflow, /npm run data:trade-decisions/);
  assert.match(dataWorkflow, /npm run data:playoff-players/);
  assert.match(dataWorkflow, /Validate the complete generated release/);
  assert.match(dataWorkflow, /run: npm test/);
  assert.doesNotMatch(dataWorkflow, /name: Commit validated data changes\n\s+if: always\(\)/);
  assert.match(dataWorkflow, /steps\.market_refresh\.outcome == 'success'/);
  assert.match(dataWorkflow, /steps\.team_refresh\.outcome == 'success'/);
  assert.match(dataWorkflow, /steps\.nflverse_refresh\.outcome == 'success'/);
  assert.match(dataWorkflow, /frontend\/data\/start-sit-comparisons\.json/);
  assert.match(dataWorkflow, /frontend\/data\/rest-of-season-comparisons\.json/);
  assert.match(dataWorkflow, /frontend\/data\/trade-decision-comparisons\.json/);
  assert.match(dataWorkflow, /frontend\/data\/playoff-player-pages\.json/);
  assert.match(dataWorkflow, /git diff --name-only --diff-filter=U/);
  assert.match(dataWorkflow, /git checkout --ours/);
  assert.match(dataWorkflow, /git rebase --skip/);
  assert.match(dataWorkflow, /Unexpected publication conflict/);
  assert.match(dataWorkflow, /concurrent product release changed a generated artifact/);
  assert.match(dataWorkflow, /needs\.refresh\.outputs\.changed == 'true'/);
  assert.match(dataWorkflow, /uses: \.\/\.github\/workflows\/_deploy\.yml/);
  assert.match(dataWorkflow, /Fail visibly on preserved upstream feeds/);
  assert.match(dataWorkflow, /::error::One or more upstream feeds were unavailable/);
  assert.match(dataWorkflow, /this refresh is degraded/);
  assert.match(dataWorkflow, /exit 1/);
});

test("a failed market refresh preserves prior markets without blocking the weekly lineup", () => {
  const step = (name) => dataWorkflow.split("    - id: " + name + "\n")[1].split("\n    - ")[0];
  assert.match(step("market_refresh"), /npm run data:refresh[\s\S]*node --test tests\/player-comparisons-seo\.test\.mjs/);
  assert.match(dataWorkflow, /if: steps\.market_refresh\.outcome == 'failure'[\s\S]+?git restore --source=HEAD -- frontend\/data\/public-release\.json/);
  for (const name of ["injury_refresh", "start_sit_refresh"]) {
    assert.doesNotMatch(step(name), /steps\.market_refresh\.outcome/);
    assert.match(step(name), /steps\.team_refresh\.outcome == 'success'/);
    assert.match(step(name), /steps\.nflverse_refresh\.outcome == 'success'/);
  }
  assert.match(step("start_sit_refresh"), /steps\.injury_refresh\.outcome == 'success'/);
  for (const name of ["ros_comparisons_refresh", "trade_decisions_refresh", "playoff_players_refresh"]) {
    assert.match(step(name), /steps\.market_refresh\.outcome == 'success'/);
  }
  assert.match(dataWorkflow, /needs\.refresh\.outputs\.market_outcome != 'success'/);
});

test("production builds use remote layers and a bounded Docker context", () => {
  assert.match(deployWorkflow, /docker\/build-push-action@v7/);
  assert.match(deployWorkflow, /cache-from: type=gha/);
  assert.match(deployWorkflow, /cache-to: type=gha,mode=max/);
  assert.match(dockerignore, /^\.next$/m);
  assert.match(dockerignore, /^node_modules$/m);
  assert.match(dockerignore, /^tests$/m);
});
