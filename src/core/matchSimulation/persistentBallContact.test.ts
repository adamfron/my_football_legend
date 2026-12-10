import { describe, expect, it } from 'vitest';
import { measureBallContactWork, resolveOpposingBallContactImpulse } from './ballContactResolution';
import {
  persistentBallContactSchema,
  recordPersistentBallContact,
  retainPersistentBallContact,
} from './persistentBallContact';

const left = { actorId: 'player', surface: 'left_shin', normalImpulse: 0.4 } as const;
const right = { actorId: 'player', surface: 'right_shin', normalImpulse: 0.3 } as const;
const vector = (x = 0, y = 0, z = 0) => ({ x, y, z });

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
});
