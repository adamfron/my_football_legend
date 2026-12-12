import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import process from 'node:process';
import { GROUNDED_RECOVERY_BALANCE } from '../src/core/matchSimulation/dynamicBalanceState.ts';
import { distance } from '../src/core/matchSimulation/matchSpace.ts';
import { stepTacticalMatch } from '../src/core/matchSimulation/matchSimulation.ts';
import { tacticalMatchStateSchema } from '../src/core/matchSimulation/matchState.ts';
import {
  MOTOR_PRIMITIVES_EDITION,
  PERSISTENT_CONTACT_EDITION,
} from '../src/core/matchSimulation/physicalIntegrationEdition.ts';
import { deriveRestartLegalReadiness } from '../src/core/matchSimulation/restartLaws.ts';
import { prepareRestartMovement } from '../src/core/matchSimulation/restartLifecycle.ts';

const read = (path) => readFileSync(path);
const json = (path) => JSON.parse(read(path));
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
const load = ({ path, sha256 }) => {
  const bytes = read(path);
  assert.equal(digest(bytes), sha256);
  return tacticalMatchStateSchema.parse(JSON.parse(gunzipSync(bytes)));
};
const grounded = json('docs/performance/pr227-grounded-recovery.json');
const endline = json('docs/performance/pr227-native-a-endline-throw.json');
const caseNames = [
  'paired-kickoff',
  'native-a-throw-in',
  'independent-corner',
  'earlier-independent-corner',
];
const sources = [
  ...grounded.cases.map(({ source, current }, i) => ({
    name: caseNames[i],
    source,
    archived: current,
    limitSeconds: 60,
  })),
  {
    name: 'native-a-endline-throw',
    source: endline.source,
    archived: {
      executedAt: endline.current.releasedAt,
      placedAt: endline.current.placedAt,
      ballMovement: endline.current.moved,
      elapsed: endline.current.elapsed,
      legalReady: true,
    },
    limitSeconds: 30,
  },
];
const dt = 0.025;

const replay = (initial, edition, limitSeconds) => {
  const award = initial.restart;
  assert.ok(award?.spot);
  let state = tacticalMatchStateSchema.parse({
    ...initial,
    experimentalDynamicBalance: GROUNDED_RECOVERY_BALANCE,
    ...(edition === 'H'
      ? {
          experimentalPersistentContact: PERSISTENT_CONTACT_EDITION,
          experimentalMotorPrimitives: MOTOR_PRIMITIVES_EDITION,
        }
      : {}),
  });
  let placedAt;
  for (let tick = 0; tick < limitSeconds / dt && state.restart.phase !== 'release'; tick++) {
    const previous = state;
    state = stepTacticalMatch(state, dt);
    if (state.safetyHalt) break;
    assert.equal(state.restart.awardId, award.awardId);
    if (state.restart.retrieval?.stage === 'placed') placedAt ??= state.time;
    if (state.restart.phase === 'release') {
      assert.equal(state.restart.readiness?.legalReady, true);
      assert.ok(state.restart.executedAt >= previous.time);
      break;
    }
  }
  let after = state;
  for (
    let tick = 0;
    state.restart.phase === 'release' &&
    tick < 1 / dt &&
    !after.safetyHalt &&
    distance(state.ball, after.ball) < 0.3;
    tick++
  )
    after = stepTacticalMatch(after, dt);
  const released = state.restart?.phase === 'release';
  const opponents = state.players.filter(
    (p) => p.team !== award.restartTeam && !state.discipline?.[p.id]?.sentOff,
  );
  const nearest = opponents.reduce(
    (min, p) => Math.min(min, distance(p.position, award.spot)),
    Infinity,
  );
  if (released && initial.scenario === 'throw_in') {
    assert.equal(state.ball.travelKind, 'throw_in');
    assert.equal(state.throwInRestriction?.throwerId, state.restart.takerId);
    assert.equal(state.throwInRestriction?.releasedAt, state.restart.executedAt);
    assert.ok(nearest >= 2);
  }
  return {
    start: initial.time,
    scenario: initial.scenario,
    executedAt: state.restart?.executedAt ?? null,
    elapsed: released ? state.time - initial.time : null,
    placedAt: placedAt ?? null,
    legalReady: released
      ? state.restart.readiness.legalReady
      : deriveRestartLegalReadiness(state).ready,
    taker: state.restart?.takerId ?? null,
    action: state.restart?.selectedAction?.type ?? null,
    ballMovement: { metres: distance(state.ball, after.ball), at: after.time },
    nearestOpponentMetres: nearest,
    halt: state.safetyHalt?.reason ?? after.safetyHalt?.reason ?? null,
  };
};

const oldHalt = load(endline.previous.source);
const oldRetargeted = prepareRestartMovement(oldHalt);
assert.deepEqual(oldRetargeted.ball, oldHalt.ball);
assert.deepEqual(
  oldRetargeted.players.map((p) => p.position),
  oldHalt.players.map((p) => p.position),
);
assert.deepEqual(deriveRestartLegalReadiness(oldRetargeted).blockers, ['opponent_restriction']);

const report = [];
for (const { name, source, archived, limitSeconds } of sources) {
  const initial = load(source);
  const G = replay(initial, 'G', limitSeconds);
  const H = replay(initial, 'H', limitSeconds);
  assert.equal(G.halt, null);
  assert.equal(G.executedAt, archived.executedAt);
  assert.equal(G.elapsed, archived.elapsed);
  assert.equal(G.placedAt, archived.placedAt ?? null);
  assert.equal(G.legalReady, archived.legalReady);
  assert.equal(G.ballMovement.metres, archived.ballMovement.metres);
  assert.equal(G.ballMovement.at, archived.ballMovement.at);
  report.push({
    name,
    source,
    awardId: initial.restart.awardId,
    G,
    H,
    identicalRelease: JSON.stringify(G) === JSON.stringify(H),
  });
  if (!H.halt) assert.ok(H.ballMovement.metres >= 0.3);
}
const receipt = {
  oldEndlineRetargeting: { blockers: ['opponent_restriction'], positionsUnchanged: true },
  report,
};
if (process.argv.includes('--check')) {
  assert.deepEqual(receipt, json('docs/performance/pr228/restart-controls.json'));
  process.stdout.write('PR228 reproduced all five archived G and H restart releases.\n');
} else {
  process.stdout.write(JSON.stringify(receipt, null, 2) + '\n');
}
