// @vitest-environment node
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { selectPr224Body } from '../../../scripts/pr224Scenarios';
import { projectArticulatedBody } from './articulatedBody';
import { measureBallContactWork, resolveOpposingBallContactImpulse } from './ballContactResolution';
import { BALL_RADIUS } from './ballFlight';
import { composedLegGap } from './composedLegContact';
import { GROUNDED_RECOVERY_BALANCE } from './dynamicBalanceState';
import { withFullBodySkeleton } from './fullBodySkeleton';
import { stepTacticalMatch } from './matchSimulation';
import { tacticalMatchStateSchema, type TacticalMatchState } from './matchState';
import { MULTI_BODY } from './multiBodyContact';
import { captureReceptionStep } from './receptionTrace';
import {
  persistentBallContactSchema,
  recordPersistentBallContact,
  retainPersistentBallContact,
} from './persistentBallContact';
import { MOTOR_PRIMITIVES_EDITION, PERSISTENT_CONTACT_EDITION } from './physicalIntegrationEdition';
import { TEMPORAL_STRIKE } from './temporalFootTrajectory';

const left = { actorId: 'player', surface: 'left_shin', normalImpulse: 0.4 } as const;
const right = { actorId: 'player', surface: 'right_shin', normalImpulse: 0.3 } as const;
const vector = (x = 0, y = 0, z = 0) => ({ x, y, z });

const expectLegClearance = (state: TacticalMatchState, ids: string[]) => {
  const ball = vector(state.ball.x, state.ball.y, state.ball.height ?? BALL_RADIUS);
  for (const id of ids) {
    const player = state.players.find((p) => p.id === id)!;
    const body = projectArticulatedBody(state, player)!;
    for (const capsule of body.geometry.capsules)
      expect(
        composedLegGap(body.geometry, capsule.region, ball),
        `${state.time} ${id} ${capsule.region}`,
      ).toBeGreaterThanOrEqual(-TEMPORAL_STRIKE.distanceTolerance);
    for (const side of ['left', 'right'] as const) {
      const boot = body.geometry[side].foot;
      const gap =
        Math.hypot(ball.x - boot.x, ball.y - boot.y, ball.z - boot.z) -
        BALL_RADIUS -
        TEMPORAL_STRIKE.footRadius;
      expect(gap, `${state.time} ${id} ${side}_boot`).toBeGreaterThanOrEqual(
        -TEMPORAL_STRIKE.distanceTolerance,
      );
    }
  }
};

describe('persistent composed ball contact', () => {
  it('carries a measured two-surface load through ticks and re-arms only on clearance', () => {
    const first = recordPersistentBallContact(undefined, 20, [left, right]).encounter!;
    const loaded = recordPersistentBallContact(first, 22.5, [left]).encounter!;
    expect(loaded.encounterId).toBe(first.encounterId);
    expect(loaded.contacts).toBe(2);
    expect(loaded.surfaces[0]).toMatchObject({ normalImpulse: 0.8, lastImpactAt: 22.5 });
    expect(persistentBallContactSchema.parse(JSON.parse(JSON.stringify(loaded)))).toEqual(loaded);
    expect(retainPersistentBallContact(loaded, () => 0)).toBe(loaded);
    expect(
      retainPersistentBallContact(loaded, (patch) => (patch.surface === left.surface ? 0.002 : 0))
        ?.surfaces,
    ).toEqual([loaded.surfaces[1]]);
    expect(retainPersistentBallContact(loaded, () => 0.002)).toBeUndefined();
    expect(recordPersistentBallContact(undefined, 23, [left]).encounter?.encounterId).not.toBe(
      first.encounterId,
    );
  });

  it('keeps negative reference gaps visible and rejects capacity overflow explicitly', () => {
    const { encounter } = recordPersistentBallContact(undefined, 20, [left, right]);
    expect(retainPersistentBallContact(encounter, () => -0.0169)).toBe(encounter);
    const more = ['b', 'c', 'd'].map((actorId) => ({ ...left, actorId }));
    expect(recordPersistentBallContact(encounter, 21, more)).toEqual({ encounter, overflow: true });
  });

  it('accounts for work at an opposing rigid pair without an elastic rebound', () => {
    const a = { normal: vector(1), velocity: vector(1) };
    const b = { normal: vector(-0.6, 0.8), velocity: vector(-0.6, 0.8) };
    const result = resolveOpposingBallContactImpulse(vector(), a, b)!;
    const account = measureBallContactWork(
      { velocity: vector(), spin: vector() },
      { velocity: result.velocity, spin: vector() },
      [
        { ...a, impulse: result.impulses[0] },
        { ...b, impulse: result.impulses[1] },
      ],
    );
    expect(account.residual).toBeCloseTo(0, 12);
    expect(account.surfaces.map(({ outgoingNormal }) => Math.abs(outgoingNormal))).toEqual([
      expect.closeTo(0, 10),
      expect.closeTo(0, 10),
    ]);
    expect(account.surfaceWork).toBeGreaterThan(0);
    expect(account.contactFrameWork).toBeLessThan(0);
  });

  it('resolves an opposing shin pair after remembered boot support has physically cleared', () => {
    const input = tacticalMatchStateSchema.parse(
      JSON.parse(
        gunzipSync(readFileSync('docs/performance/pr228/h-native-a-halt-input.json.gz')).toString(),
      ),
    ) as unknown as TacticalMatchState;
    const legacy = { ...input };
    delete legacy.experimentalMotorPrimitives;
    delete legacy.experimentalPersistentContact;
    delete legacy.persistentBallContact;
    expect(stepTacticalMatch(legacy, 0.025).safetyHalt?.reason).toBe(
      'pendingStrikeInterval.event_budget',
    );

    const { state, events } = captureReceptionStep(() => stepTacticalMatch(input, 0.025), {
      mechanics: true,
      contactWork: true,
    });
    const pair = events.filter(({ source }) => source.endsWith('opposingShinContacts'));
    expect(pair).toHaveLength(1);
    expect(state.safetyHalt).toBeUndefined();
    expect(state.time).toBeCloseTo(input.time + 0.025, 9);
    let continuation = state;
    for (let tick = 1; tick < 26; tick++) continuation = stepTacticalMatch(continuation, 0.025);
    expect(continuation.safetyHalt).toBeUndefined();
    expect(continuation.time).toBeCloseTo(input.time + 0.65, 9);
  });

  it('clears both players’ leg geometry through the archived 71:58.875 pressure sequence', () => {
    const archive = JSON.parse(
      gunzipSync(readFileSync('docs/performance/pr224-native-a-halt.json.gz')).toString(),
    ) as { before: TacticalMatchState };
    const input = {
      ...withFullBodySkeleton(selectPr224Body(archive.before)),
      experimentalComposedLegContact: 'composed-leg-impulse-dev-v2',
      experimentalDynamicBalance: GROUNDED_RECOVERY_BALANCE,
      experimentalPersistentContact: PERSISTENT_CONTACT_EDITION,
      experimentalMotorPrimitives: MOTOR_PRIMITIVES_EDITION,
    };
    let state = tacticalMatchStateSchema.parse(input) as unknown as TacticalMatchState;
    for (let tick = 1; tick <= 26; tick++) {
      state = stepTacticalMatch(state, 0.025);
      expect(state.safetyHalt, `tick ${tick}`).toBeUndefined();
      expectLegClearance(state, ['footballer_pro_9_7', 'footballer_pro_1_19']);
    }
    expect(state.time).toBeCloseTo(archive.before.time + 0.65, 9);
    expect(state.ball.ownerId ?? null).toBeNull();
  });

  it('resolves the displaced boot swing before the archived paired halt at 17:01.875', () => {
    const input = tacticalMatchStateSchema.parse(
      JSON.parse(
        gunzipSync(
          readFileSync('docs/performance/pr228/h-paired-17-01-850-input.json.gz'),
        ).toString(),
      ),
    ) as unknown as TacticalMatchState;
    const first = captureReceptionStep(() => stepTacticalMatch(input, 0.025), {
      mechanics: true,
      contactWork: true,
    });
    expect(first.events.filter(({ source }) => source.endsWith('unpreparedSwingContact'))).toEqual([
      expect.objectContaining({
        actorId: 'footballer_pro_1_21',
        detail: expect.objectContaining({
          foot: 'left',
          account: expect.objectContaining({ residual: expect.closeTo(0, 10) }),
        }),
      }),
    ]);
    expect(
      first.events.filter(
        ({ source, detail }) =>
          source.endsWith('intervalRace') && 'event' in detail && detail.event,
      ).length,
    ).toBeLessThanOrEqual(MULTI_BODY.events);
    expect(stepTacticalMatch(input, 0.025)).toEqual(first.state);

    let state = first.state;
    const actors = [
      'footballer_pro_1_12',
      'footballer_pro_1_21',
      'footballer_pro_9_12',
      'footballer_pro_9_17',
    ];
    for (let tick = 1; tick <= 26; tick++) {
      expect(state.safetyHalt, `tick ${tick}`).toBeUndefined();
      expectLegClearance(state, actors);
      if (tick < 26) state = stepTacticalMatch(state, 0.025);
    }
    expect(state.time).toBeCloseTo(input.time + 0.65, 9);
  });

  it('keeps the struck shin parked through a body rebase at the paired halt at 21:53.275', () => {
    const input = tacticalMatchStateSchema.parse(
      JSON.parse(
        gunzipSync(
          readFileSync('docs/performance/pr228/h-paired-after-17-01-halt-input.json.gz'),
        ).toString(),
      ),
    ) as unknown as TacticalMatchState;
    const first = captureReceptionStep(() => stepTacticalMatch(input, 0.025), {
      mechanics: true,
      contactWork: true,
    });
    const actorId = 'footballer_pro_9_14';
    const interrupts = first.events.filter(({ source }) =>
      source.endsWith('interruptShinSwingAtPitch'),
    );
    expect(interrupts).toEqual([
      expect.objectContaining({ actorId, detail: expect.objectContaining({ foot: 'right' }) }),
    ]);
    const rebases = first.events.filter(
      (event) => event.actorId === actorId && event.source.endsWith('rebasePlayer'),
    );
    expect(rebases).toHaveLength(2);
    type Player = TacticalMatchState['players'][number];
    for (const { detail } of rebases) {
      const { before, after, end } = detail as { before: Player; after: Player; end: Player };
      expect(end.articulatedStance?.right).toEqual(before.articulatedStance?.right);
      expect(after.velocity).not.toEqual(before.velocity);
    }
    expect(
      first.events.filter(
        ({ source, detail }) =>
          source.endsWith('intervalRace') && 'event' in detail && detail.event,
      ),
    ).toHaveLength(4);
    expect(stepTacticalMatch(input, 0.025)).toEqual(first.state);

    let state = first.state;
    for (let tick = 1; tick <= 26; tick++) {
      expect(state.safetyHalt, `tick ${tick}`).toBeUndefined();
      expectLegClearance(state, [
        'footballer_pro_1_12',
        'footballer_pro_1_14',
        'footballer_pro_9_14',
        'footballer_pro_9_22',
      ]);
      if (tick < 26) state = stepTacticalMatch(state, 0.025);
    }
    expect(state.time).toBeCloseTo(input.time + 0.65, 9);
  });
});
