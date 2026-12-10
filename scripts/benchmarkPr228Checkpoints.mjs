import assert from 'node:assert/strict';
import console from 'node:console';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const args = process.argv.slice(2);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const root = resolve(option('source-root') ?? '.');
const output = resolve(option('output') ?? '.benchmark-artifacts/pr228');
const frozen = option('frozen-halt');
const editions = (option('editions') ?? (frozen ? 'G,contact,H' : 'D,E,F,G,contact,H')).split(',');
const selectedCase = option('case');
const ticks = Number(option('ticks') ?? (frozen ? 1 : 26));
assert.ok(Number.isInteger(ticks) && ticks > 0, 'Choose a positive number of ticks');
assert.ok(!frozen || !selectedCase, 'Choose an archived case or a frozen halt input');
const rootImport = (path) => import(pathToFileURL(resolve(root, path)));
const simulation = (file) => rootImport(`src/core/matchSimulation/${file}.ts`);
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const digest = (value) => hash(JSON.stringify(value) ?? 'undefined');
const contactOwnerSha256 = hash(
  readFileSync(resolve(root, 'src/core/matchSimulation/pendingStrikeInterval.ts')),
);

const [
  { selectPr224Body },
  { projectArticulatedBody },
  { BALL_RADIUS },
  { composedLegGap },
  { GROUNDED_RECOVERY_BALANCE },
  { withFullBodySkeleton },
  { captureReplaySnapshot, replaySnapshotSchema },
  { stepTacticalMatch },
  { tacticalMatchStateSchema },
  { captureReceptionStep },
  { TEMPORAL_STRIKE },
] = await Promise.all([
  rootImport('scripts/pr224Scenarios.ts'),
  simulation('articulatedBody'),
  simulation('ballFlight'),
  simulation('composedLegContact'),
  simulation('dynamicBalanceState'),
  simulation('fullBodySkeleton'),
  simulation('matchReplay'),
  simulation('matchSimulation'),
  simulation('matchState'),
  simulation('receptionTrace'),
  simulation('temporalFootTrajectory'),
]);

const reload = (state) => tacticalMatchStateSchema.parse(JSON.parse(JSON.stringify(state)));
const dt = 0.025;
const cases = [
  ['52:57', 'pr226-knee-thigh-checkpoint', (data) => data, 'footballer_pro_1_23'],
  ['63:12.875', 'pr226-ground-graze-checkpoint', (data) => data],
  ['71:58.875', 'pr224-native-a-halt', (data) => data.before, 'footballer_pro_9_7'],
  ['89:51.125', 'pr226-late-shin-pinch-checkpoint', (data) => data, 'footballer_pro_9_18'],
  ['134.387s', 'pr227-grounded-recovery-independent-halt', (data) => data, 'geometry:anchor:9'],
  ['41:56', 'pr224-full-match-checkpoints', (data) => data.remaining.before, 'footballer_pro_1_4'],
];

const surfaceGaps = (state, player) => {
  const body = player && projectArticulatedBody(state, player);
  if (!body) return null;
  const ball = { x: state.ball.x, y: state.ball.y, z: state.ball.height ?? BALL_RADIUS };
  return Object.fromEntries(
    ['left', 'right'].flatMap((side) => {
      const boot = body.geometry[side].foot;
      return [
        [
          `${side}Boot`,
          Math.hypot(ball.x - boot.x, ball.y - boot.y, ball.z - boot.z) -
            BALL_RADIUS -
            TEMPORAL_STRIKE.footRadius,
        ],
        [`${side}Shin`, composedLegGap(body.geometry, `${side}_shin`, ball)],

        [`${side}Thigh`, composedLegGap(body.geometry, `${side}_thigh`, ball)],
      ];
    }),
  );
};

const run = (saved, actorId, edition) => {
  assert.ok(['D', 'E', 'F', 'G', 'contact', 'H'].includes(edition));
  const selection = selectPr224Body(saved);
  delete selection.experimentalDynamicBalance;
  delete selection.experimentalPersistentContact;
  delete selection.experimentalMotorPrimitives;
  if (!['contact', 'H'].includes(edition)) delete selection.persistentBallContact;
  if (edition === 'D') delete selection.experimentalComposedLegContact;
  if (!['D', 'E'].includes(edition))
    selection.experimentalComposedLegContact = 'composed-leg-impulse-dev-v2';
  if (!['D', 'E', 'F'].includes(edition))
    selection.experimentalDynamicBalance = GROUNDED_RECOVERY_BALANCE;
  if (['contact', 'H'].includes(edition))
    selection.experimentalPersistentContact = 'persistent-contact-dev-v1';
  if (edition === 'H') selection.experimentalMotorPrimitives = 'motor-primitives-dev-v1';
  let state = reload(withFullBodySkeleton(selection));
  for (const field of ['experimentalPersistentContact', 'experimentalMotorPrimitives']) {
    assert.equal(state[field], selection[field], `${field} was not accepted by native state`);
  }
  const start = digest(state);
  const rows = [];
  let failureInput;
  for (let tick = 0; tick < ticks && !state.safetyHalt; tick++) {
    const before = state;
    const observed = captureReceptionStep(() => stepTacticalMatch(before, dt), {
      mechanics: true,
      contactWork: true,
    });
    state = observed.state;
    if (state.safetyHalt) failureInput = before;
    assert.equal(
      digest(reload(state)),
      digest(reload(stepTacticalMatch(reload(before), dt))),
      'native reload or observer parity',
    );
    const replay = replaySnapshotSchema.parse(
      JSON.parse(JSON.stringify(captureReplaySnapshot(state, 0, before, true))),
    );
    assert.deepEqual(
      replay.limbContacts ?? [],
      state.lastLimbContacts?.filter((contact) => contact.at > before.time) ?? [],
    );
    const player = state.players.find((p) => p.id === actorId);
    const record = (suffix) => observed.events.filter((event) => event.source.endsWith(suffix));
    const searches = record('composedLegSearch');
    rows.push({
      tick,
      at: state.time,
      owner: state.ball.ownerId ?? null,
      ball: state.ball,
      halt: state.safetyHalt ?? null,
      gapsM: surfaceGaps(state, player),
      refereeChanged: digest(before.discipline) !== digest(state.discipline),
      actor: player && {
        position: player.position,
        velocity: player.velocity,
        stance: player.articulatedStance,
        movementMode: player.movementMode,
      },
      executedGroundContact:
        state.lastGroundContact?.at > before.time && state.lastGroundContact.executed
          ? state.lastGroundContact
          : null,
      race: record('intervalRace').map(({ detail }) => ({
        elapsed: detail.elapsed,
        event: detail.event ?? null,
      })),
      supportChanges: record('committedSupport'),
      bodyRebases: record('rebasePlayer').filter(({ actorId: id }) => id === actorId),
      work: record('composedLimbWork'),
      persistent: observed.events.filter(({ source }) => /persistent/i.test(source)),
      search: {
        calls: searches.length,
        samples: searches.reduce((sum, { detail }) => sum + detail.geometrySamples, 0),
        peakSamples: Math.max(0, ...searches.map(({ detail }) => detail.geometrySamples)),
      },
    });
  }
  return { start, terminal: digest(reload(state)), rows, ...(failureInput && { failureInput }) };
};

mkdirSync(output, { recursive: true });
const sources = frozen
  ? [[basename(frozen, '.json.gz'), frozen, (state) => state]]
  : cases.map(([name, file, select, actor]) => [
      name,
      `docs/performance/${file}.json.gz`,
      select,
      actor,
    ]);
for (const [name, path, select, actor] of sources) {
  if (selectedCase && selectedCase !== name) continue;
  const bytes = readFileSync(resolve(root, path));
  const source = { path, sha256: hash(bytes) };
  const saved = select(JSON.parse(gunzipSync(bytes)));
  // The PR227 independent snapshot already contains a loaded G balance state.
  // Older editions use their original archives instead of stripping that load.
  const compatible = editions.filter(
    (edition) => !saved.experimentalDynamicBalance || !['D', 'E', 'F'].includes(edition),
  );
  if (!compatible.length) continue;
  const result = Object.fromEntries(
    compatible.map((edition) => [edition, run(saved, actor, edition)]),
  );
  writeFileSync(
    resolve(output, `checkpoint-${name.replace(/[.:]/g, '-')}-${compatible.join('')}.json.gz`),
    gzipSync(JSON.stringify({ name, source, contactOwnerSha256, actor, result })),
  );
  console.log(
    JSON.stringify({
      name,
      source,
      contactOwnerSha256,
      actor,
      result: Object.fromEntries(
        Object.entries(result).map(([edition, { rows }]) => [
          edition,
          {
            firstTick: { at: rows[0].at, gapsM: rows[0].gapsM, search: rows[0].search },
            secondTick: rows[1] && { at: rows[1].at, gapsM: rows[1].gapsM },
            contacts: rows.flatMap(({ executedGroundContact: contact }) =>
              contact
                ? [
                    {
                      at: contact.at,
                      actor: contact.actorId,
                      retained: contact.retained,
                    },
                  ]
                : [],
            ),
            final: { at: rows.at(-1).at, owner: rows.at(-1).owner, halt: rows.at(-1).halt },
          },
        ]),
      ),
    }),
  );
}
