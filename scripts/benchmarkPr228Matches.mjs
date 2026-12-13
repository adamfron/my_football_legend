import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import console from 'node:console';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { PerformanceObserver, performance } from 'node:perf_hooks';
import { resolve } from 'node:path';
import process from 'node:process';
import { setImmediate } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const [fixture, edition, ...args] = process.argv.slice(2);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const profile = args.includes('--profile');
const profileEvery = option('profile-every') && Number(option('profile-every'));
const traced = args.includes('--trace');
const half = args.includes('--half');
const seconds = option('seconds') === undefined ? Infinity : Number(option('seconds'));
const stepSeconds = 0.025;
assert.ok(['paired', 'native-a', 'independent', 'development'].includes(fixture));
assert.ok(['F', 'G', 'contact', 'H'].includes(edition));
assert.ok(seconds > 0);
assert.ok(!half || seconds === Infinity, 'Choose a duration or one half');
assert.ok(
  profileEvery === undefined || (profile && Number.isInteger(profileEvery) && profileEvery > 0),
  'Profile sampling requires --profile and a positive tick count',
);
const root = resolve(option('source-root') ?? '.');
const folder = resolve(option('output') ?? '.benchmark-artifacts/pr228');
const sourcePath = (path) => resolve(root, path);
const paths = (path) => pathToFileURL(sourcePath(path));
const simulation = (file) => import(paths(`src/core/matchSimulation/${file}.ts`));
const digest = (data) => createHash('sha256').update(data).digest('hex');
const stateHash = (value) => digest(JSON.stringify(value));
const sourceId = option('source-id') ?? null;
const contactOwnerSha256 = digest(
  readFileSync(sourcePath('src/core/matchSimulation/pendingStrikeInterval.ts')),
);

// The archived harness resolves its sources relative to the repository root.
process.chdir(root);
const [
  { matchInput },
  { editions },
  { selectPr224Body },
  { withArticulatedBody },
  { projectArticulatedBody },
  { withFullBodySkeleton, projectFullBodySkeleton, fullBodySkeletonSchema },
  { GROUNDED_RECOVERY_BALANCE },
  { stepTacticalMatch, startSecondHalf },
  { tacticalMatchStateSchema },
  { captureReplaySnapshot },
  { captureReceptionStep },
  { PerformanceProfiler, withPerformanceProfiler },
] = await Promise.all([
  import(paths('scripts/benchmarkPr222Reception.mjs')),
  import(paths('scripts/benchmarkPr221Reception.mjs')),
  import(paths('scripts/pr224Scenarios.ts')),
  simulation('articulatedGait'),
  simulation('articulatedBody'),
  simulation('fullBodySkeleton'),
  simulation('dynamicBalanceState'),
  simulation('matchSimulation'),
  simulation('matchState'),
  simulation('matchReplay'),
  simulation('receptionTrace'),
  simulation('performanceProfiling'),
]);

const seed = {
  paired: 'lab-mw3xhr6o',
  'native-a': 'pr222-native-a',
  development: option('seed') ?? 'pr228-development-untuned',
}[fixture];
const archiveName = {
  paired: 'pr224-full-match-paired.json',
  'native-a': 'pr224-full-match-pr222-native-a.json',
  independent: 'pr224-full-match-independent.json',
}[fixture];
const archive = archiveName && `docs/performance/${archiveName}`;
const read = (file) => readFileSync(sourcePath(file));
const independent =
  fixture === 'independent' &&
  JSON.parse(gunzipSync(read('docs/performance/pr214/holistic-input-ci-v1.json.gz'))).initial;
const native = (value) => tacticalMatchStateSchema.parse(JSON.parse(JSON.stringify(value)));
const initial = native(
  selectPr224Body(
    native({
      ...(independent ? withArticulatedBody(independent) : matchInput(seed)),
      playerAgencyEnabled: false,
      experimentalPostImpactStance: 'parked-stance-remainder-dev-v1',
      experimentalReceptionPreparation: editions.C,
    }),
  ),
);
const kickoffHash = stateHash(initial);
if (archive) {
  const history = JSON.parse(read(archive));
  assert.equal(
    kickoffHash,
    (history.comparison ?? history).E.initialHash,
    'Archived kickoff changed',
  );
}
const physical = {
  ...initial,
  experimentalComposedLegContact: 'composed-leg-impulse-dev-v2',
  ...(edition !== 'F' && { experimentalDynamicBalance: GROUNDED_RECOVERY_BALANCE }),
  ...(['contact', 'H'].includes(edition) && {
    experimentalPersistentContact: 'persistent-contact-dev-v1',
  }),
  ...(edition === 'H' && {
    experimentalMotorPrimitives: 'motor-primitives-dev-v1',
  }),
};
let state = withFullBodySkeleton(physical);
const selected = native(state);
for (const field of ['experimentalPersistentContact', 'experimentalMotorPrimitives']) {
  assert.equal(selected[field], physical[field], `${field} was not accepted by native state`);
}

const basename = `${fixture}-${edition}-${half ? 'half' : seconds === Infinity ? 'full' : `${seconds}s`}${traced ? '-traced' : ''}${profile ? '-profiled' : ''}`;
const output = (suffix) => resolve(folder, `${basename}-${suffix}`);
const write = (suffix, data) => writeFileSync(output(suffix), data);
mkdirSync(folder, { recursive: true });
const profiler = profile
  ? new PerformanceProfiler({ enabled: true, sampleEveryTicks: profileEvery })
  : undefined;
const gc = { count: 0, milliseconds: 0 };
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    gc.count++;
    gc.milliseconds += entry.duration;
  }
});
observer.observe({ entryTypes: ['gc'] });
const select = new Set();
const counters = {
  passReleases: 0,
  receptions: 0,
  retainedBootContacts: 0,
  observedSecondTouches: 0,
  bodyImpactTimes: 0,
  composedLimbContacts: 0,
  ownerChanges: 0,
  defenderWins: 0,
  shots: 0,
  restarts: 0,
};
const count = (metric, key) => {
  if (key === undefined) return;
  const id = `${metric}:${key}`;
  if (!select.has(id)) {
    select.add(id);
    counters[metric]++;
  }
};
const currentLoss = new Map(),
  currentSlip = new Set(),
  currentStep = new Set();
const recentReception = new Map();
const episodes = [];
const support = {
  playerTicks: 0,
  lostPlayerTicks: 0,
  loadedPlayerTicks: 0,
  slipOnsets: 0,
  stepOnsets: 0,
};
const goals = [],
  periods = [],
  tickMs = [];
const geometry = { checked: 0, invalid: 0, projectionAndValidationMs: 0 };
const search = { calls: 0, samples: 0, peakSamples: 0, budgetExits: 0, milliseconds: 0 };
const work = { committedResponses: 0, surfaceJ: 0, contactFrameJ: 0, maximumResidualJ: 0 };
const encounterIds = new Set();
const persistent = { responses: 0, continuations: 0, maximumUnmodeledOverlapM: 0 };
const milestones = [];
let peakHeapMiB = 0,
  ticks = 0,
  before = state;
const started = performance.now();
const cpuStarted = process.cpuUsage();
while (
  ticks < 400000 &&
  ticks < Math.round(seconds / stepSeconds) &&
  !state.safetyHalt &&
  !['full_time', 'abandoned'].includes(state.status)
) {
  if (state.status === 'half_time') {
    periods.push({ status: state.status, at: state.time, score: state.score });
    if (half) break;
    state = startSecondHalf(state);
  }
  before = state;
  const step = () => stepTacticalMatch(before, stepSeconds);
  profiler?.beginTick(ticks);
  const run = profiler ? () => withPerformanceProfiler(profiler, step) : step;
  const start = performance.now();
  const observed = traced
    ? captureReceptionStep(run, { mechanics: true, contactWork: true })
    : { state: run(), events: [] };
  tickMs.push(performance.now() - start);
  state = observed.state;
  if (state.safetyHalt) {
    const bytes = gzipSync(JSON.stringify(before));
    write('halt.json.gz', bytes);
    write('halt-trace.json.gz', gzipSync(JSON.stringify(observed.events)));
    break;
  }
  assert.ok(state.time > before.time, 'Canonical clock did not advance');
  ticks++;

  const pass = state.lastPassDiagnostic;
  count('passReleases', pass?.releasedAt);
  for (const settled of [pass, state.lastResolvedPass]) {
    if (settled?.finalResult !== 'completed' || !settled.actualReceiverId) continue;
    const key = `receptions:${settled.passId}`;
    if (select.has(key)) continue;
    count('receptions', settled.passId);
    recentReception.set(settled.actualReceiverId, {
      passId: settled.passId,
      at: settled.resolvedAt,
    });
  }
  const contact = state.lastGroundContact;
  if (contact?.executed && contact.retained) count('retainedBootContacts', contact.at);
  if (contact?.executed && contact.at > before.time) {
    const reception = recentReception.get(contact.actorId);
    if (
      reception &&
      contact.at > reception.at + 1e-8 &&
      contact.at <= reception.at + 0.6 &&
      [before.ball.ownerId, state.ball.ownerId].includes(contact.actorId)
    ) {
      count('observedSecondTouches', reception.passId);
    }
  }
  if (state.ball.ownerId !== before.ball.ownerId) {
    counters.ownerChanges++;
    if (before.ball.ownerId) recentReception.delete(before.ball.ownerId);
  }
  for (const impact of state.playerBodyContacts ?? []) {
    if (impact.kind === 'impact' && impact.at > before.time) count('bodyImpactTimes', impact.at);
  }
  for (const hit of state.lastLimbContacts ?? []) {
    if (hit.at > before.time) counters.composedLimbContacts++;
  }
  if (state.lastChallenge?.outcome === 'clean_win') count('defenderWins', state.lastChallenge.id);
  count('shots', state.lastShot?.shotId);
  count('restarts', state.restart?.awardId);
  if (state.score.home !== before.score.home || state.score.away !== before.score.away) {
    goals.push({ at: state.time, score: state.score });
  }

  for (const event of observed.events) {
    if (event.source === 'pendingStrikeInterval.composedLegSearch') {
      search.calls++;
      search.samples += event.detail.geometrySamples;
      search.peakSamples = Math.max(search.peakSamples, event.detail.geometrySamples);
      search.budgetExits += Number(event.detail.reason === 'budget');
      search.milliseconds += event.detail.milliseconds;
    } else if (event.source === 'pendingStrikeInterval.composedLimbWork') {
      work.committedResponses++;
      work.surfaceJ += event.detail.account.surfaceWork;
      work.contactFrameJ += event.detail.account.contactFrameWork;
      work.maximumResidualJ = Math.max(
        work.maximumResidualJ,
        Math.abs(event.detail.account.residual),
      );
    } else if (event.source === 'pendingStrikeInterval.persistentBallContact') {
      if (event.detail.encounterId) encounterIds.add(event.detail.encounterId);
      persistent.responses++;
      persistent.continuations += Number(event.detail.continuing);
    } else if (
      event.source === 'pendingStrikeInterval.persistentLegGap' &&
      event.detail.referenceGapMetres < 0 &&
      event.detail.modeledCompressionMetres === 0
    ) {
      persistent.maximumUnmodeledOverlapM = Math.max(
        persistent.maximumUnmodeledOverlapM,
        -event.detail.referenceGapMetres,
      );
    }
  }

  for (const player of state.players) {
    const body = player.articulatedStance?.dynamicBalance;
    const previousLoss = currentLoss.get(player.id);
    if (body) {
      support.playerTicks++;
      support.loadedPlayerTicks += Number(Boolean(body.support));
      if (body.support?.slip) {
        if (!currentSlip.has(player.id)) support.slipOnsets++;
        currentSlip.add(player.id);
      } else currentSlip.delete(player.id);
      if (body.phase === 'stepping') {
        if (!currentStep.has(player.id)) support.stepOnsets++;
        currentStep.add(player.id);
      } else currentStep.delete(player.id);
    }
    if (body?.phase === 'lost') {
      support.lostPlayerTicks++;
      if (!previousLoss) {
        const load = body.lastLoad;
        const arm = load && {
          x: load.point.x - body.centre.x,
          y: load.point.y - body.centre.y,
          z: load.point.z - body.centre.z,
        };
        currentLoss.set(player.id, {
          playerId: player.id,
          at: state.time,
          ticks: 1,
          tilt: body.tilt,
          angularVelocity: body.angularVelocity,
          support: body.support ?? null,
          recovery: body.recovery ?? null,
          lastObservedLoad: load ?? null,
          loadAgeSeconds: load ? state.time - load.at : null,
          approximateMomentArmM: arm ?? null,
          heldBall: before.ball.ownerId === player.id,
        });
      } else previousLoss.ticks++;
    } else if (previousLoss) {
      episodes.push({ ...previousLoss, end: state.time, recovered: Boolean(body) });
      currentLoss.delete(player.id);
    }
    if (ticks % 40 !== 0) continue;
    const start = performance.now();
    const articulated = projectArticulatedBody(state, player);
    const pose = articulated && projectFullBodySkeleton(state, player, articulated);
    geometry.checked++;
    if (!pose || !fullBodySkeletonSchema.safeParse(pose).success) geometry.invalid++;
    geometry.projectionAndValidationMs += performance.now() - start;
  }
  for (const [id, episode] of currentLoss) {
    if (state.players.some((player) => player.id === id)) continue;
    currentLoss.delete(id);
    episodes.push({ ...episode, end: state.time, recovered: false });
  }
  if (ticks % 40 === 0)
    peakHeapMiB = Math.max(peakHeapMiB, process.memoryUsage().heapUsed / 2 ** 20);
  if (ticks === 7200 || ticks === 24000 || state.status === 'half_time') {
    milestones.push({
      at: state.time,
      status: state.status,
      ticks,
      score: state.score,
      nativeHash: stateHash(state),
    });
    write(
      'milestones.json',
      JSON.stringify({ fixture, edition, sourceId, contactOwnerSha256, milestones }, null, 2) +
        '\n',
    );
  }
  if (ticks % 2400 === 0) {
    console.log(JSON.stringify({ fixture, edition, ticks, at: state.time, status: state.status }));
  }
}

const simulationWallSeconds = (performance.now() - started) / 1000;
const cpu = process.cpuUsage(cpuStarted);
await setImmediate();
await setImmediate();
observer.disconnect();
const balanceEpisodes = [
  ...episodes,
  ...[...currentLoss.values()].map((e) => ({ ...e, end: state.time, recovered: false })),
];
const quantile = (values, p) =>
  values.length ? values[Math.floor((values.length - 1) * p)] : null;
const ascending = (a, b) => a - b;
const sortedTickMs = tickMs.toSorted(ascending);
const durations = balanceEpisodes
  .filter((e) => e.recovered)
  .map((e) => e.ticks * stepSeconds)
  .sort(ascending);
const { experimentalFullBodySkeleton: _skeleton, ...legacyState } = state;
void _skeleton;
const historicalHash = stateHash(legacyState);
const expected =
  archive &&
  edition === 'G' &&
  JSON.parse(read('docs/performance/pr227-native-a-endline-throw-windows.json')).cases.find(
    (row) => row.fixture === fixture && row.seconds === seconds,
  );
const serialStart = performance.now();
const nativeBytes = Buffer.byteLength(JSON.stringify(state));
const nativeSerializationMs = performance.now() - serialStart;
const replayStart = performance.now();
const replayBytes = Buffer.byteLength(
  JSON.stringify(captureReplaySnapshot(state, 0, undefined, true)),
);
const replayProjectionAndSerializationMs = performance.now() - replayStart;
const receipt = {
  fixture,
  edition,
  sourceId,
  contactOwnerSha256,
  seed: state.seed,
  archive: archive ? { path: archive, sha256: digest(read(archive)), kickoffHash } : null,
  outcome: {
    at: state.time,
    status: state.status,
    ticks,
    score: state.score,
    periods,
    milestones,
    goals,
    halt: state.safetyHalt ?? null,
  },
  terminal: {
    nativeHash: stateHash(state),
    historicalHash,
    matchesHistorical: expected ? historicalHash === expected.terminalHash : null,
  },
  football: counters,
  balance: {
    ...support,
    lostEpisodes: balanceEpisodes.length,
    endedByRecovery: durations.length,
    medianRecoverySeconds: quantile(durations, 0.5),
    p95RecoverySeconds: quantile(durations, 0.95),
    maxRecoverySeconds: durations.at(-1) ?? null,
  },
  geometry,
  search: traced ? search : null,
  work: traced ? work : null,
  persistent: traced ? { ...persistent, encountersObserved: encounterIds.size } : null,
  cost: {
    node: process.version,
    os: `${os.platform()} ${os.arch()}`,
    processor: os.cpus()[0]?.model,
    profiled: profile,
    traced,
    simulationWallSeconds,
    meanTickMs: tickMs.length
      ? tickMs.reduce((sum, value) => sum + value, 0) / tickMs.length
      : null,
    p95TickMs: quantile(sortedTickMs, 0.95),
    p99TickMs: quantile(sortedTickMs, 0.99),
    meanEngineScopeIncludesTracing: traced,
    cpuUserMs: cpu.user / 1000,
    cpuSystemMs: cpu.system / 1000,
    peakSampledHeapMiB: peakHeapMiB,
    peakRssKiB: process.resourceUsage().maxRSS,
    gc,
    nativeBytes,
    nativeSerializationMs,
    replayBytes,
    replayProjectionAndSerializationMs,
    engineProfile: profiler?.snapshot() ?? null,
  },
};
write('balance-episodes.json.gz', gzipSync(JSON.stringify(balanceEpisodes)));
write('receipt.json', JSON.stringify(receipt, null, 2) + '\n');
console.log(JSON.stringify(receipt));
if (expected)
  assert.ok(receipt.terminal.matchesHistorical, 'G v2 terminal hash differs from archived run');
