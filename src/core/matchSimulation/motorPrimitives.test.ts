// @vitest-environment node
import { expect, it } from 'vitest';
import { createPr211Scene } from '../../../scripts/pr211Scenarios';
import { createPr224LimbScene, selectPr224Body } from '../../../scripts/pr224Scenarios';
import { advanceArticulatedStance, initializeArticulatedPlayer } from './articulatedGait';
import { bodyMorphologySchema, defaultBodyMorphology } from './bodyMorphology';
import { advanceDynamicBalance, loadDynamicBalance } from './dynamicBalance';
import { GROUNDED_RECOVERY_BALANCE } from './dynamicBalanceState';
import { withFullBodySkeleton } from './fullBodySkeleton';
import { withHolisticDevelopment } from './holisticDevelopment';
import { advanceLiveBallFlight } from './liveBallFlight';
import { deriveLowerBodyGeometry } from './lowerBodyGeometry';
import { resolveMatchAction } from './matchActions';
import { stepTacticalMatch } from './matchSimulation';
import { tacticalMatchStateSchema, type TacticalMatchState } from './matchState';
import { motorPrimitivesFor } from './motorPrimitives';
import { PerformanceProfiler, withPerformanceProfiler } from './performanceProfiling';
import { MOTOR_PRIMITIVES_EDITION, MOTOR_PRIMITIVES_PRESET } from './physicalIntegrationEdition';

const dt = 0.025;
const native = (state: TacticalMatchState) =>
  tacticalMatchStateSchema.parse(
    JSON.parse(JSON.stringify(state)),
  ) as unknown as TacticalMatchState;

const profile = <T>(run: () => T) => {
  const profiler = new PerformanceProfiler({ enabled: true, sampleEveryTicks: 1 });
  profiler.beginTick(0);
  const result = withPerformanceProfiler(profiler, run);
  return { result, spans: profiler.snapshot().categories.map(({ category }) => category) };
};

it('samples the same locomotion reference under live morphology, contact reach and support', () => {
  const input = withFullBodySkeleton(selectPr224Body(createPr224LimbScene('right')));
  const player = input.players.find((p) => p.id === input.playerMovementIntent!.actorId)!;
  const standard = defaultBodyMorphology();
  const asymmetric = bodyMorphologySchema.parse({
    ...standard,
    left: { ...standard.left, thigh: 0.269, shank: 0.232, kneeAlignment: 0.1 },
    right: { ...standard.right, thigh: 0.231, shank: 0.257 },
  });
  const stress = bodyMorphologySchema.parse({
    ...standard,
    range: 'stress',
    left: { ...standard.left, thigh: 0.19, shank: 0.21, kneeAlignment: 0.1 },
    right: { ...standard.right, thigh: 0.2, shank: 0.21 },
  });
  const primitive = motorPrimitivesFor({
    experimentalMotorPrimitives: MOTOR_PRIMITIVES_EDITION,
  })!.locomotion;
  const velocity = { x: 0, y: -6 };
  const height = player.profile.heightCm / 100;
  const distance = (
    a: { x: number; y: number; z: number },
    b: { x: number; y: number; z: number },
  ) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const swings = [standard, asymmetric, stress].map((bodyMorphology) => {
    const before = initializeArticulatedPlayer({
      ...player,
      bodyMorphology,
      articulatedStance: undefined,
      velocity,
    });
    const after = {
      ...before,
      position: { ...before.position, y: before.position.y + velocity.y * dt },
    };
    const { result, spans } = profile(() =>
      advanceArticulatedStance(before, after, dt, undefined, undefined, primitive),
    );
    expect(spans).toContain('motor_locomotion_primitive');
    expect(result).toEqual(advanceArticulatedStance(before, after, dt));
    const support = before.articulatedStance!.support!;
    expect(result.support).toBe(support);
    expect(result[support]).toEqual(before.articulatedStance![support]);
    const swing = support === 'left' ? 'right' : 'left';
    const { hip, knee, ankle } = deriveLowerBodyGeometry({
      ...after,
      articulatedStance: result,
    })[swing];
    expect(distance(hip, knee)).toBeCloseTo(height * bodyMorphology[swing].thigh, 10);
    expect(distance(knee, ankle)).toBeCloseTo(height * bodyMorphology[swing].shank, 10);
    return { foot: result[swing], knee };
  });
  expect(swings[0]!.foot.z).not.toBeCloseTo(swings[1]!.foot.z, 3);
  expect(swings[0]!.knee.z).not.toBeCloseTo(swings[2]!.knee.z, 3);
});

it('uses an observed low-pass primitive with established attributes and replayable execution', () => {
  const fixture = createPr211Scene('ordinary');
  const input = withHolisticDevelopment(fixture.initial, 'state-value-v1', MOTOR_PRIMITIVES_PRESET);
  const actor = input.players.find((p) => p.id === fixture.actor.id)!;
  actor.target = { ...actor.position };
  input.players = input.players.filter((p) => p.id !== fixture.opponent.id);
  const observed = advanceLiveBallFlight({
    ...input,
    ball: { ...input.ball, velocity: { x: 0, y: 0, z: 0 } },
  });
  const commit = (technique: number) => {
    const state = {
      ...observed,
      players: observed.players.map((p) =>
        p.id === actor.id
          ? { ...p, profile: { ...p.profile, attributes: { ...p.profile.attributes, technique } } }
          : p,
      ),
    };
    return profile(() => resolveMatchAction(state, fixture.action, 'human_selected'));
  };
  const low = commit(10);
  const high = commit(90);
  expect(low.spans).toContain('motor_ground_pass_primitive');
  expect(high.spans).toContain('motor_ground_pass_primitive');
  expect(high.result.pendingStrike!.plan.maximumFootSpeed).toBeGreaterThan(
    low.result.pendingStrike!.plan.maximumFootSpeed,
  );
  expect(high.result.ball).toEqual(observed.ball);
  expect(native(stepTacticalMatch(native(high.result), dt))).toEqual(
    native(stepTacticalMatch(high.result, dt)),
  );
});

it('adapts a corrective step to real perturbation through the canonical balance owner', () => {
  const scene = withFullBodySkeleton(selectPr224Body(createPr224LimbScene('right')));
  const state: TacticalMatchState = {
    ...scene,
    experimentalDynamicBalance: GROUNDED_RECOVERY_BALANCE,
    experimentalMotorPrimitives: MOTOR_PRIMITIVES_EDITION,
    experimentalComposedLegContact: 'composed-leg-impulse-dev-v2',
  };
  const actor = state.players[0]!;
  const stable = advanceDynamicBalance(state, actor, actor, dt);
  const point = { ...actor.position, z: 0.13 };
  const disturbed = loadDynamicBalance(state, stable, point, { x: 44, y: 0, z: 0 }, 'ball');
  const { result, spans } = profile(() => advanceDynamicBalance(state, disturbed, disturbed, dt));
  expect(spans).toContain('motor_recovery_primitive');
  const planned = result.articulatedStance!.dynamicBalance!.recovery!;
  expect(planned.foot).not.toBe(result.articulatedStance!.support);
  expect(result.velocity).toEqual(disturbed.velocity);
  expect(
    advanceDynamicBalance(state, stable, stable, dt).articulatedStance!.dynamicBalance!.recovery,
  ).toBeUndefined();
});
