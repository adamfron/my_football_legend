import { z } from 'zod';
import { TEMPORAL_STRIKE } from './temporalFootTrajectory';

const surfaceSchema = z.enum(['left_shin', 'right_shin', 'left_thigh', 'right_thigh']);
export type PersistentLegSurface = z.infer<typeof surfaceSchema>;

const contactPatchSchema = z.object({
  actorId: z.string().min(1),
  surface: surfaceSchema,
  lastImpactAt: z.number().nonnegative(),
  normalImpulse: z.number().nonnegative(),
});

export const MAX_PERSISTENT_SURFACES = 4;
export const persistentBallContactSchema = z.object({
  encounterId: z.string().min(1),
  startedAt: z.number().nonnegative(),
  contacts: z.number().int().positive(),
  surfaces: z.array(contactPatchSchema).min(1).max(MAX_PERSISTENT_SURFACES),
});

export type PersistentBallContact = z.infer<typeof persistentBallContactSchema>;
type ContactPatch = z.infer<typeof contactPatchSchema>;
type Load = Omit<ContactPatch, 'lastImpactAt'>;

export const sameContactPatch = (
  a: Pick<ContactPatch, 'actorId' | 'surface'>,
  b: Pick<ContactPatch, 'actorId' | 'surface'>,
) => a.actorId === b.actorId && a.surface === b.surface;

/** Re-arm at measured clearance. Negative gaps remain visible to the rigid
 * collision owner; retention itself never licenses overlap as deformation. */
export const retainPersistentBallContact = (
  encounter: PersistentBallContact | undefined,
  gapAt: (patch: ContactPatch) => number | undefined,
): PersistentBallContact | undefined => {
  if (!encounter) return;
  const surfaces = encounter.surfaces.filter((patch) => {
    const gap = gapAt(patch);
    return gap !== undefined && gap <= TEMPORAL_STRIKE.distanceTolerance;
  });
  if (surfaces.length === encounter.surfaces.length) return encounter;
  return surfaces.length > 0 ? { ...encounter, surfaces } : undefined;
};

/** Record only impulses committed by the shared contact owner. This state
 * describes rigid loads and stores no elastic energy. */
export const recordPersistentBallContact = (
  encounter: PersistentBallContact | undefined,
  at: number,
  loads: readonly Load[],
): { encounter: PersistentBallContact | undefined; overflow: boolean } => {
  const first = loads.find((load) => load.normalImpulse > 0);
  if (!first) return { encounter, overflow: false };
  const surfaces = [...(encounter?.surfaces ?? [])];
  for (const load of loads) {
    if (load.normalImpulse <= 0) continue;
    const index = surfaces.findIndex((patch) => sameContactPatch(patch, load));
    if (index < 0 && surfaces.length === MAX_PERSISTENT_SURFACES)
      return { encounter, overflow: true };
    const patch = {
      ...load,
      lastImpactAt: at,
      normalImpulse: (surfaces[index]?.normalImpulse ?? 0) + load.normalImpulse,
    };
    if (index < 0) surfaces.push(patch);
    else surfaces[index] = patch;
  }
  return {
    encounter: {
      encounterId: encounter?.encounterId ?? `${at}:${first.actorId}:${first.surface}`,
      startedAt: encounter?.startedAt ?? at,
      contacts: (encounter?.contacts ?? 0) + 1,
      surfaces,
    },
    overflow: false,
  };
};
