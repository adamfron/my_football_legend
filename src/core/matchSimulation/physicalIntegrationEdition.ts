import { z } from 'zod';

export const PERSISTENT_CONTACT_EDITION = 'persistent-contact-dev-v1';
export const MOTOR_PRIMITIVES_EDITION = 'motor-primitives-dev-v1';

export const persistentContactEditionSchema = z.literal(PERSISTENT_CONTACT_EDITION);
export const motorPrimitivesEditionSchema = z.literal(MOTOR_PRIMITIVES_EDITION);

export const PERSISTENT_CONTACT_PRESET = 'holistic-persistent-contact-dev-v1';
export const MOTOR_PRIMITIVES_PRESET = 'holistic-motor-primitives-dev-v1';
