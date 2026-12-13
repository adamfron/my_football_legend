import { z } from 'zod';
import type { TacticalMatchState } from './matchState';
import { MOTOR_PRIMITIVES_EDITION } from './physicalIntegrationEdition';
import { TEMPORAL_STRIKE } from './temporalFootTrajectory';

const positive = z.number().finite().positive();
const repertoireSchema = z
  .object({
    version: z.literal(MOTOR_PRIMITIVES_EDITION),
    locomotion: z
      .object({
        id: z.literal('support-step-v1'),
        swingLiftMetres: positive,
        rootLeadSeconds: positive,
      })
      .readonly(),
    groundPass: z
      .object({
        id: z.literal('inside-low-pass-v1'),
        nominalOnset: positive,
        swingDurations: z.tuple([positive, positive, positive]).readonly(),
      })
      .readonly(),
    recovery: z
      .object({
        id: z.literal('corrective-support-step-v1'),
        maximumCorrectionMetres: positive,
        landingHeightMetres: positive,
        minimumSwingSeconds: positive,
      })
      .readonly(),
  })
  .readonly();
type MotorRepertoire = z.infer<typeof repertoireSchema>;
export type LocomotionPrimitive = MotorRepertoire['locomotion'];

// Analytic references from the canonical stance, temporal strike and grounded recovery
// controllers. Selection needs no learned weights or independent animation state. The live
// owners still constrain these references against morphology, support, traction and contact.
const repertoire = repertoireSchema.parse({
  version: MOTOR_PRIMITIVES_EDITION,
  locomotion: {
    id: 'support-step-v1',
    swingLiftMetres: 0.08,
    rootLeadSeconds: 0.05,
  },
  groundPass: {
    id: 'inside-low-pass-v1',
    nominalOnset: TEMPORAL_STRIKE.nominalOnset,
    // The existing observed-pass controller tries one and two extra canonical ticks.
    swingDurations: [
      TEMPORAL_STRIKE.swingSeconds,
      TEMPORAL_STRIKE.swingSeconds + 0.025,
      TEMPORAL_STRIKE.swingSeconds + 2 * 0.025,
    ],
  },
  recovery: {
    id: 'corrective-support-step-v1',
    maximumCorrectionMetres: 0.23,
    landingHeightMetres: 0.04,
    minimumSwingSeconds: 0.05,
  },
});

export const motorPrimitivesFor = (
  state: Pick<TacticalMatchState, 'experimentalMotorPrimitives'>,
) => (state.experimentalMotorPrimitives === repertoire.version ? repertoire : undefined);
