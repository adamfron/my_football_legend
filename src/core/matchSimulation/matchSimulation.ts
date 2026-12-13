import { PASSIVE_OUTFIELD_BODY } from './ballFlight';
import { singleMatchPhysicalPresetSchema } from '../singleMatch';
import { usesLocalReception } from './situationalAwarenessState';
import { reconcilePendingStrike } from './pendingStrike';
import { advancePendingStrikeInterval } from './pendingStrikeInterval';
import { withHolisticDevelopment } from './holisticDevelopment';
import { ownsOrdinaryLowBallInterval } from './ordinaryContactInterval';
import { recordExecution, noteExecution, withExecutionObservation } from './executionWitness';
import { receptionTraceEnabled, traceReception, withoutReceptionTrace } from './receptionTrace';
import {
  multiBodyParticipants,
  ownsMultiBodyInterval,
  markRestartReentry,
  pruneRestartReentry,
} from './multiBodyContact';
import { retainPlayerBodyContacts, supportedUprightPair } from './playerBodyContact';
import { retainContinuousFootContacts } from './footContact';
import { attacksRight } from './matchSpace';
import { finishIncidentalGoal } from './incidentalGoals';
import { advanceExperimentalBodyReception } from './experimentalBodyReception';
import {
  advanceLowerBodyPose,
  constrainCompliantBodyStep,
  deriveLowerBodyGeometry,
} from './lowerBodyGeometry';
import { integrateCanonicalMovement } from './canonicalMovement';
import {
  advanceArticulatedStance,
  initializeArticulatedPlayer,
  reanchorArticulatedSpawn,
} from './articulatedGait';
import { motorPrimitivesFor } from './motorPrimitives';
import { advanceDynamicBalance } from './dynamicBalance';
import { GROUNDED_RECOVERY_BALANCE } from './dynamicBalanceState';
import { activeArticulatedFoot, type BodyPoint } from './articulatedBodyState';
import { planSynchronizedReception, receptionPlanFacing } from './receiverSynchronisation';
import {
  advanceLiveBallFlight,
  boundedKeeperCommand,
  boundedMovementTarget,
  observedFlight,
} from './liveBallFlight';
import { usesBoundedIntelligence } from './boundedIntelligenceState';
import {
  advanceTransitionRuns,
  transitionRunTarget,
  advanceTransitionDefence,
} from './transitionMovement';
import { observeBoundedScene } from './boundedPerception';
import { observeReceptionBall } from './ballOrientedMovement';
import { evaluateStrategicClearance, clearanceIntentionSchema } from './strategicClearance';
import {
  advanceBoundedOwnerDecision,
  advanceBoundedPatterns,
  boundedPatternTarget,
} from './boundedIntelligence';
import { canExecuteFirstTimePass } from './firstTimePassing';
import {
  retainContinuousBodyContacts,
  supportContinuousBodyContacts,
} from './ballContactResolution';
import { DEFAULT_DECISION_POLICY, usesStateValue } from './decisionPolicyConfig';
import { assignTacticalRoles, rolesForPlayer } from './tacticalRoles';
import {
  assessCoachTactics,
  initialiseCoachIntelligence,
  observeCoachOpposition,
} from './coachIntelligence';
import {
  canReconsiderDecision,
  canReleaseControlledAction,
  markDecisionEvaluated,
} from './decisionReadiness';
import { authoritativeMovementTarget } from './movementAuthority';
import { observeBallMotorState, planBallOrientedMovement } from './ballOrientedMovement';
import { advanceActivePerception } from './activePerception';
import { advancePreReceptionPlans, preparedContinuation } from './preReceptionPlanning';
import {
  adaptiveTouchOutlet,
  economicalReceptionMovement,
  observedReceptionPlan,
  locallyObservedReception,
  locallyPreparedFirstTimeAction,
  localReceptionMovementTarget,
  locallyObservedRecovery,
} from './localReception';
import { advanceReceivingPositions, receivingPositionTarget } from './receivingPositions';
import { advanceTeamTempo } from './teamTempo';
import { deriveCarryPursuit } from './carryPursuit';
import {
  isMatchGoalkeeper,
  ensureMatchGoalkeepers,
  MAX_KEEPER_FOOT_CONTACT_HEIGHT,
} from './matchGoalkeeper';
import { findMatchParticipant } from './matchParticipants';
import { isRestartSetup, isLiveRestartSetup, isRestartDecisionBoundary } from './restartPhase';
import { advanceMatchFitness, createMatchFitness, recoverHalftimeFitness } from './matchFitness';
import { advanceMatchInjuries, canParticipatePhysically } from './matchInjuries';
import {
  initialiseMatchSubstitutions,
  projectMatchVisiblePlayers,
  planCoachSubstitutions,
  substitutionBlocksRestart,
  stepSubstitutionInterval,
  substitutionEntryBodies,
  advanceMatchSubstitutions,
  completeHalftimeSubstitutions,
} from './substitutions';
import {
  observeDroppedBallContact,
  processInjuryAssessment,
  resolveDroppedBallGoalOutcome,
  stepInjuryAssessmentInterval,
} from './injuryStoppage';
import {
  preparePeriodEnd,
  periodCanEnd,
  clockPeriodThreshold,
  resetSecondHalfTimekeeping,
} from './matchTimekeeping';
import { observeRestartLiveness } from './restartLiveness';
import { observeLooseBallLiveness } from './looseBallLiveness';
import { haltEvidence } from './matchSafety';
import { physicalAcquisitionCause } from './possessionEvents';
import {
  prepareRestartMovement,
  advanceRestartPlacement,
  canExecutePreparedRestart,
  advanceRestartWallResponses,
} from './restartLifecycle';
import {
  beginPostGoalReaction,
  preparePostGoalMovement,
  advancePostGoalReaction,
} from './postGoalReactions';
import { endStoppage } from './stoppageLedger';
import { resolveRestartGoalOutcome, deriveRestartLegalReadiness } from './restartLaws';
import { deriveCanonicalCoachProfile } from '../coachProfiles';
import { deriveCoachTacticalPreferences } from '../coachTactics';
import { emitMatchEvents } from './matchEventFeed';
import { initialiseTeamThreatMemory, observeTeamThreats } from './teamThreatMemory';
import { reconcileCombination } from './combinationPlay';
import type { SingleMatchSession } from '../singleMatch';
import { RandomGenerator } from '../random/RandomGenerator';
import {
  chooseNpcRoutineAction,
  chooseIncomingShotAction,
  chooseRestartAction,
  enumerateRestartActions,
  evaluatePressure,
  resolveMatchAction,
} from './matchActions';
import { clampPitchPoint, distance, type TeamSide } from './matchSpace';
import type { MatchPlayerState, MatchPhase, TacticalMatchState } from './matchState';
import { deriveNeutralFormationAnchor, deriveTacticalTargets } from './tacticalPositioning';
import { awardNaturalRestart } from './restartScenarios';
import { requiresHumanRestart, isHumanControlled } from './actionAgency';
import { applyThrowInContact, canContactAfterThrowIn } from './throwIn';

/** Canonical safety net. Presentation normally resolves controlled choices long before this. */
export const RESTART_SETUP_WATCHDOG_SECONDS = 8;
import {
  goalkeeperIntervention,
  findAerialContactCandidates,
  activeAerialContactLocks,
  resolveAerialDuel,
  secondBallPriority,
} from './aerialPlay';
import {
  findPitchBoundaryCrossing,
  isBallWithinPlayingBoundary,
  type PitchBoundaryCrossing,
} from './pitchBoundary';
import {
  resolveContinuousGroundPassClaim,
  resolveGroundPassClaim,
  type ContinuousGroundPassClaim,
} from './passClaimResolver';
import {
  deterministicRebound,
  resolveBallRebound,
  deriveWallContactCandidate,
  BALL_RADIUS,
  findFirstBallContact,
  GOAL_HEIGHT,
  type BallContact,
  type ContactCandidate,
  type FlightPoint,
} from './ballFlight';
import { resolveFormationDuty } from '../footballerWorld';
import { deriveLooseBallAssignments } from './looseBallPhysics';
import { awardOffsideRestart, findOffsideContestant, isOffsideOffence } from './offside';
import {
  countSemanticPlayerChoices,
  incomingBallIntentKey,
  hasPendingPlayerDecision,
  projectPlayerDecisionOpportunity,
  projectIncomingPlayerInvolvement,
} from './playerDecision';
import { deriveMovementCapability, projectLocomotion, projectSprintEpisode } from './locomotion';
import { derivePressingPlan } from './defensiveChallenges';
import { deriveOrientationTarget, normalizeAngle, angleForVector } from './playerOrientation';
import { integrateBallFlight } from './ballPhysics';
import {
  advanceControlledBall,
  reconcileControlledBallContact,
  playerContactGeometry,
  motorContactReadyAt,
} from './ballContactGeometry';
import {
  GOALKEEPER_PHYSICS,
  projectGoalkeeperIntervention,
  resolveGoalkeeperContact,
} from './goalkeeperIntervention';
import { advanceOnBallPreparation, deriveOnBallPreparation } from './onBallPreparation';
import { toPitchPoint } from './matchSpace';
import { resolvePendingPlayerDecision } from './decisionOutcome';
import {
  resolveReceptionOutcome,
  projectLiveReceptionTarget,
  receptionMovementContactTarget,
} from './passReception';
import { prepareReceptionContinuation } from './receptionContinuation';
import { advanceBallAcquisition } from './ballAcquisition';
import { deriveCarryExecution, hasReachedCarryDecisionWaypoint } from './carryExecution';
import {
  advanceHumanIntentProgress,
  hasActiveHumanPossession,
  reconcileHumanPossession,
} from './possessionAgency';
import { canExecuteCanonicalShot } from './shootingOptions';
import { createMatchStatistics, observePlayerMatchStats } from './playerMatchStats';
import { startPerformanceSpan, endPerformanceSpan } from './performanceProfiling';
import {
  beginDefensiveChallenge,
  chooseNpcDefensiveChallengeAction,
  deriveCooperativePress,
  resolveDefensiveChallenge,
} from './defensiveChallenges';
import { advanceMatchRules, applyChallengeInfringement, enforceMinimumPlayers } from './matchRules';
import { emitCanonicalActionEvents } from './actionEvents';
import {
  isInaccuratePassCollection,
  recordPossessionLoss,
  restartAwardId,
} from './possessionEvents';

const transitionPhase = (owns: boolean): MatchPhase =>
  owns ? 'attacking_transition' : 'defensive_transition';
const settledPhase = (owns: boolean): MatchPhase =>
  owns ? 'positional_attack' : 'defensive_block';

const withoutOffsideSnapshot = (state: TacticalMatchState): TacticalMatchState => {
  const { offsideSnapshot: _offsideSnapshot, ...remaining } = state;
  void _offsideSnapshot;
  return remaining;
};

const applyBoundaryRestart = (
  state: TacticalMatchState,
  crossing: PitchBoundaryCrossing,
  previous: { x: number; y: number; z?: number },
  segmentSeconds = 0,
) => {
  if (crossing.boundary.startsWith('goal_line')) {
    const goal = finishIncidentalGoal(state, previous, segmentSeconds);
    if (goal) return goal;
  }
  // Crossing a line ends the active delivery even when no player has contacted it. Preserve
  // that failed result before the restart's next release replaces lastPassDiagnostic.
  const unresolvedPass =
    state.lastPassDiagnostic && !state.lastPassDiagnostic.finalResult
      ? { ...state.lastPassDiagnostic, resolvedAt: state.time, finalResult: 'out_of_play' as const }
      : undefined;
  let resolvedState = unresolvedPass
    ? { ...state, lastPassDiagnostic: unresolvedPass, lastResolvedPass: unresolvedPass }
    : state;
  // A shot can leave a touchline before reaching its target goal plane. Preserve its one
  // physical miss before restart setup clears the launched episode, including recovery paths.
  const activeShot = state.ball.shot;
  if (activeShot && !(state.lastShot?.shotId === activeShot.shotId && state.lastShot.outcome))
    resolvedState = {
      ...resolvedState,
      lastShotResult: 'miss',
      lastShot: {
        ...activeShot,
        outcome: 'miss',
        classification: (state.ball.height ?? 0) > GOAL_HEIGHT ? 'over' : 'wide',
      },
    };
  const last = state.players.find((p) => p.id === state.ball.lastTouchPlayerId);
  const defendingEnd: TeamSide =
    (crossing.boundary === 'goal_line_home') !== Boolean(state.endsSwitched) ? 'home' : 'away';
  const restartTeam: TeamSide = crossing.boundary.startsWith('touchline')
    ? (last?.team ?? state.possessionTeam) === 'home'
      ? 'away'
      : 'home'
    : last?.team === defendingEnd
      ? defendingEnd === 'home'
        ? 'away'
        : 'home'
      : defendingEnd;
  const scenario = crossing.boundary.startsWith('touchline')
    ? ('throw_in' as const)
    : last?.team === defendingEnd
      ? ('corner' as const)
      : ('goal_kick' as const);
  const pass = resolvedState.lastPassDiagnostic;
  const pending = resolvedState.pendingPossessionLoss;
  const untouchedPass = Boolean(
    pass &&
      state.ball.lastTouchPlayerId === pass.passerId &&
      (unresolvedPass || (pending?.cause === 'bad_pass' && pending.passId === pass.passId)),
  );
  resolvedState = recordPossessionLoss(resolvedState, {
    key: `boundary:${state.time.toFixed(6)}:${crossing.boundary}`,
    to: restartTeam,
    cause:
      pending?.cause === 'heavy_touch' || pending?.cause === 'failed_control'
        ? pending.cause
        : untouchedPass
          ? 'pass_out'
          : (pending?.cause ?? (state.ball.shot ? 'shot' : 'other')),
    loserId: pending?.actorId ?? (untouchedPass ? pass?.passerId : state.ball.lastTouchPlayerId),
    ...(pass && (untouchedPass || pending?.passId === pass.passId) ? { passId: pass.passId } : {}),
    restartId: restartAwardId(state, restartTeam, scenario),
  });
  return {
    ...awardNaturalRestart(resolvedState, scenario, {
      restartTeam,
      cause: 'boundary',
      restartPoint: crossing.point,
      incidentPoint: crossing.point,
      incidentId: `${state.seed}:boundary:${state.time}:${crossing.boundary}`,
      eventAt: state.time - segmentSeconds + crossing.segmentFraction * segmentSeconds,
    }),
    lastBoundaryRestart: scenario,
    lastBoundaryCrossing: {
      ...crossing,
      previous,
      ...(last ? { lastTouchPlayerId: last.id, lastTouchTeam: last.team } : {}),
      restartTeam,
    },
  };
};

export const FIXED_MATCH_DT = 0.025;

export const advanceTacticalMatch = (
  input: TacticalMatchState,
  simulatedSeconds: number,
): TacticalMatchState => {
  let state = enforceMinimumPlayers(input);
  const ticks = Math.floor((simulatedSeconds + 1e-9) / FIXED_MATCH_DT);
  for (let tick = 0; tick < ticks; tick += 1) {
    if (
      state.status === 'half_time' ||
      state.status === 'full_time' ||
      state.status === 'abandoned'
    )
      break;
    state = stepTacticalMatch(state, FIXED_MATCH_DT);
  }
  return state;
};

/** Normal matches always establish a lawful opening. */
export const createTacticalMatch = (session: SingleMatchSession): TacticalMatchState =>
  createInitialMatch(session, false);
/** Explicit historical apparatus for open-play/contact tests; never used by the match UI. */
export const createOpenPlayMatchFixture = (session: SingleMatchSession): TacticalMatchState =>
  createInitialMatch(session, true);
const createInitialMatch = (
  session: SingleMatchSession,
  openPlayFixture: boolean,
): TacticalMatchState => {
  const build = (side: TeamSide, team: SingleMatchSession['home']): MatchPlayerState[] =>
    team.players.map((player) => {
      const prototype = { slot: player.slot, team: side, profile: player.profile };
      const anchor = deriveNeutralFormationAnchor(prototype);
      return {
        id: player.footballerId,
        ...(player.playStyles ? { playStyles: player.playStyles } : {}),
        team: side,
        profile: player.profile,
        fitness: createMatchFitness(player.condition ?? 100),
        ...(player.injury ? { injury: player.injury } : {}),
        slotIndex: player.slotIndex,
        slot: player.slot,
        duty: resolveFormationDuty(player.slot),
        position: anchor,
        target: anchor,
        velocity: { x: 0, y: 0 },
        facingAngle: side === 'home' ? Math.PI / 2 : -Math.PI / 2,
        anchor,
        neutralAnchor: anchor,
        idealTarget: anchor,
        meanPosition: anchor,
        samples: 1,
      };
    });
  const players = [...build('home', session.home), ...build('away', session.away)];
  const fixtureOwner = players.find((p) => p.team === 'home' && !isMatchGoalkeeper(p))!;
  const state: TacticalMatchState = {
    seed: session.setup.seed,
    time: 0,
    decisionIndex: 0,
    status: 'first_half',
    teams: {
      home: {
        side: 'home',
        clubId: session.home.club.id,
        formation: session.home.formation,
        coach: deriveCanonicalCoachProfile(session.home.club.managerId ?? 'manager'),
        style: deriveCanonicalCoachProfile(session.home.club.managerId ?? 'manager').tacticalStyle,
        tacticalPreferences: deriveCoachTacticalPreferences(
          deriveCanonicalCoachProfile(session.home.club.managerId ?? 'manager'),
        ),
        phase: 'positional_attack',
        phaseElapsed: 0,
      },
      away: {
        side: 'away',
        clubId: session.away.club.id,
        formation: session.away.formation,
        coach: deriveCanonicalCoachProfile(session.away.club.managerId ?? 'manager'),
        style: deriveCanonicalCoachProfile(session.away.club.managerId ?? 'manager').tacticalStyle,
        tacticalPreferences: deriveCoachTacticalPreferences(
          deriveCanonicalCoachProfile(session.away.club.managerId ?? 'manager'),
        ),
        phase: 'defensive_block',
        phaseElapsed: 0,
      },
    },
    players,
    ball: openPlayFixture
      ? { ...fixtureOwner.position, ownerId: fixtureOwner.id }
      : { x: 52.5, y: 34, height: 0, velocity: { x: 0, y: 0, z: 0 } },
    possessionTeam: 'home',
    timeSincePossessionChanged: 0,
    decisionPolicy: session.setup.decisionPolicy ?? DEFAULT_DECISION_POLICY,
    ballEpisode: 0,
    actionCooldown: 0.4,
    ballOwnershipStartedAt: 0,
    score: { home: 0, away: 0 },
    currentPressure: 0,
    scenario: 'open_play',
    ...(session.setup.control.mode === 'player'
      ? { controlledFootballerId: session.setup.control.footballerId }
      : {}),
  };
  if (session.frozenTactics)
    for (const side of ['home', 'away'] as const)
      state.teams[side].tacticalPreferences = { ...session.frozenTactics.preferences[side] };
  const preset = singleMatchPhysicalPresetSchema.optional().parse(session.setup.physicalPreset);
  const configured = preset ? withHolisticDevelopment(state, state.decisionPolicy, preset) : state;
  const initialised = initialiseCoachIntelligence(initialiseTeamThreatMemory(configured));
  initialised.rolePlan = assignTacticalRoles(initialised);
  if (session.frozenTactics) {
    const assignments = { ...initialised.rolePlan.assignments };
    for (const [id, role] of Object.entries(session.frozenTactics.roles)) {
      const player = initialised.players.find((p) => p.id === id);
      if (!player || !rolesForPlayer(player).some((r) => r.id === role))
        throw new Error('Frozen role is incompatible with the starting lineup');
      assignments[id] = role;
    }
    initialised.rolePlan = { initial: { ...assignments }, assignments, changes: [] };
  }
  const positioned = { ...initialised, players: deriveTacticalTargets(initialised) };
  if (openPlayFixture)
    return initialiseMatchSubstitutions(
      { ...positioned, statistics: createMatchStatistics(positioned) },
      session,
    );
  const opening = awardNaturalRestart(
    initialiseMatchSubstitutions(
      { ...positioned, statistics: createMatchStatistics(positioned) },
      session,
    ),
    'kick_off',
    { restartTeam: 'home', restartPoint: { x: 52.5, y: 34 } },
  );
  // Time-zero establishment, before any body has a physical history. Later kick-offs
  // retain their real positions and travel through this same canonical lifecycle.
  return {
    ...opening,
    players: opening.players.map((p) => {
      const position = opening.restart!.targets[p.id] ?? p.position;
      return reanchorArticulatedSpawn({
        ...p,
        position: { ...position },
        target: { ...position },
        idealTarget: { ...position },
        velocity: { x: 0, y: 0 },
      });
    }),
    restart: {
      ...opening.restart!,
      retrieval: { playerId: opening.restart!.takerId, stage: 'placed' },
    },
  };
};

/** A direct restart exemption and its delivery context end at another player's real contact. */
const applyIncomingContact = (state: TacticalMatchState, actorId: string): TacticalMatchState => {
  state = observeDroppedBallContact(state, actorId);
  state = applyThrowInContact(state, actorId);
  if (state.restartTouchRestriction && state.restartTouchRestriction.takerId !== actorId)
    state = {
      ...state,
      restartTouchRestriction: { ...state.restartTouchRestriction, touchedByOther: true },
    };
  if (state.restart?.phase !== 'release' || state.restart.takerId === actorId) return state;
  const { restart: _completed, ...openPlay } = markRestartReentry(state);
  void _completed;
  return { ...openPlay, scenario: 'open_play', players: clearWallResponses(openPlay.players) };
};

const clearWallResponses = (players: MatchPlayerState[]) =>
  players.map((player) => {
    if (!player.restartWallResponse) return player;
    const { restartWallResponse: _response, ...normal } = player;
    void _response;
    return normal;
  });

/** Executes only an actual incoming contact, before the reception resolver can settle it. */
const tryIncomingFinish = (
  state: TacticalMatchState,
  actorId: string,
): TacticalMatchState | undefined => {
  if (!canContactAfterThrowIn(state, actorId)) return;
  if (isOffsideOffence(state.offsideSnapshot, actorId))
    return awardOffsideRestart(state, actorId, { x: state.ball.x, y: state.ball.y });
  const pending =
    state.pendingReceptionIntent?.actorId === actorId ? state.pendingReceptionIntent : undefined;
  const selected = pending?.action;
  const localActor = usesLocalReception(state)
    ? state.players.find((p) => p.id === actorId)
    : undefined;
  const action = selected
    ? selected.type === 'shot' ||
      selected.type === 'header' ||
      (selected.type === 'pass' && selected.firstTime)
      ? selected
      : undefined
    : localActor && !isHumanControlled(state, actorId)
      ? locallyPreparedFirstTimeAction(state, localActor)
      : !usesLocalReception(state) && !hasPendingPlayerDecision(state, actorId)
        ? chooseIncomingShotAction(state, actorId)
        : undefined;
  if (!pending && (action?.type === 'hold' || action?.type === 'carry')) {
    return changePossession(
      {
        ...state,
        pendingReceptionIntent: {
          actorId,
          action,
          actionSource: 'autonomous_npc',
          createdAt: state.time,
          expiresAt: state.time + 1,
          ballEpisode: incomingBallIntentKey(state),
        },
      },
      actorId,
    );
  }
  if (
    !action ||
    (action.type === 'pass'
      ? !canExecuteFirstTimePass(state, action, true)
      : (action.type !== 'shot' && action.type !== 'header') ||
        !canExecuteCanonicalShot(state, action))
  )
    return;
  let ready = { ...withoutOffsideSnapshot(applyIncomingContact(state, actorId)) };
  delete ready.pendingReceptionIntent;
  delete ready.receptionPreparation;
  const contactActor = state.players.find((player) => player.id === actorId);
  const contactPasser = state.players.find(
    (player) => player.id === ready.lastPassDiagnostic?.passerId,
  );
  const teammateContact = contactActor && contactPasser?.team === contactActor.team;
  if (ready.lastPassDiagnostic && !ready.lastPassDiagnostic.finalResult)
    ready.lastPassDiagnostic = {
      ...ready.lastPassDiagnostic,
      actualContactPoint: { x: state.ball.x, y: state.ball.y },
      resolvedAt: state.time,
      ...(teammateContact ? { actualReceiverId: actorId } : {}),
      finalResult: teammateContact
        ? 'completed'
        : isInaccuratePassCollection(ready)
          ? 'inaccurate'
          : 'intercepted',
    };
  if (ready.lastPassDiagnostic?.finalResult) ready.lastResolvedPass = ready.lastPassDiagnostic;
  if (contactActor && contactActor.team !== ready.possessionTeam) {
    // A first-time interception is a real team turnover even though no settled owner survives
    // the tick. Keep the incoming flight geometry for the physical strike after recording it.
    const incomingBall = ready.ball;
    ready = { ...changePossession(ready, actorId, 'interception'), ball: incomingBall };
  }
  const resolved = resolveMatchAction(
    ready,
    action,
    pending?.actionSource ?? (pending ? 'human_selected' : 'autonomous_npc'),
  );
  return resolved !== ready ? resolved : undefined;
};

/** Shared reception/acquisition completion. The caller must supply a real foot contact.
 * Laboratory apparatus cannot award possession from a predicted interception point. */
export const applyCanonicalBallControl = (
  state: TacticalMatchState,
  ownerId: string,
): TacticalMatchState => {
  const actor = state.players.find((p) => p.id === ownerId);
  if (!actor || (state.ball.height ?? 0) > 0.65) return state;
  const feet = playerContactGeometry(actor);
  if (
    Math.min(distance(feet.leftFoot, state.ball), distance(feet.rightFoot, state.ball)) >
    feet.footReach
  )
    return state;
  return changePossession(state, ownerId, 'claim', true);
};

/** Shared low-ball executor for the new revision. Historical event labels never
 * choose a different first-time opportunity or remove the incoming momentum. */
const resolveFiniteGroundClaim = (
  state: TacticalMatchState,
  contact: ContinuousGroundPassClaim,
  height: number,
  integrated: ReturnType<typeof integrateBallFlight>,
) => {
  const atContact: TacticalMatchState = {
    ...state,
    ball: {
      ...state.ball,
      ...contact.landingPosition,
      height,
      velocity: integrated.velocity,
      ...(integrated.spin ? { spin: integrated.spin } : {}),
    },
  };
  if (contact.cause !== 'interception') {
    const finish = tryIncomingFinish(atContact, contact.playerId!);
    if (finish) return finish;
  }
  return changePossession(atContact, contact.playerId!, contact.cause, true);
};

const changePossession = (
  state: TacticalMatchState,
  ownerId: string,
  cause: 'tackle' | 'interception' | 'claim' = 'claim',
  finiteGroundContact = false,
  receptionContact?: {
    collision: { foot: 'left' | 'right'; normal: BodyPoint };
    evidence: Pick<TacticalMatchState, 'liveBallFlightRuntime' | 'activePerceptionRuntime'>;
  },
) => {
  if (!canContactAfterThrowIn(state, ownerId)) return state;
  const receivingActor = state.players.find((p) => p.id === ownerId);
  const keeperFootContact =
    state.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1' &&
    receivingActor &&
    isMatchGoalkeeper(receivingActor) &&
    !state.ball.heldByKeeperId &&
    !state.ball.shot &&
    (state.ball.height ?? BALL_RADIUS) <= MAX_KEEPER_FOOT_CONTACT_HEIGHT;
  if (
    state.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1' &&
    receivingActor &&
    (!isMatchGoalkeeper(receivingActor) || keeperFootContact)
  ) {
    const geometry = deriveLowerBodyGeometry(receivingActor);
    const gap = Math.min(
      ...[geometry.left.foot, geometry.right.foot].map((f) =>
        Math.hypot(
          f.x - state.ball.x,
          f.y - state.ball.y,
          f.z - Math.max(BALL_RADIUS, state.ball.height ?? BALL_RADIUS),
        ),
      ),
    );
    // Historical consumers may nominate a recipient. Shared low foot control,
    // including a keeper playing with feet, needs its actual 3D surface.
    if (gap > 0.145 + 1e-6) return state;
  }
  if (
    state.experimentalPlayerBodyImpulse &&
    receivingActor &&
    (!isMatchGoalkeeper(receivingActor) || keeperFootContact) &&
    state.ball.ownerId &&
    state.ball.ownerId !== ownerId
  )
    return state;
  const finiteRecovery =
    (finiteGroundContact || Boolean(state.experimentalPlayerBodyImpulse)) &&
    (state.prospectiveMovement === 'observed-ball-contact-dev-v1' ||
      state.experimentalPendingStrike === 'low-pass-dev-v1') &&
    receivingActor &&
    (!isMatchGoalkeeper(receivingActor) || keeperFootContact) &&
    !state.ball.ownerId;
  if (
    finiteRecovery &&
    (!canParticipatePhysically(receivingActor) || state.discipline?.[ownerId]?.sentOff)
  )
    return state;
  if (finiteRecovery && state.time + 1e-8 < motorContactReadyAt(state, ownerId)) return state;
  if (
    receivingActor &&
    (finiteRecovery ||
      receivingActor.team === state.possessionTeam ||
      state.experimentalDefensiveReception) &&
    (!isMatchGoalkeeper(receivingActor) || keeperFootContact) &&
    (finiteRecovery || state.ball.travelKind)
  ) {
    const feet = playerContactGeometry(receivingActor);
    // Body proximity above the foot envelope is an anticipated reception, not a touch.
    // Continue the physical delivery until the selected surface can actually meet it.
    if (
      (state.ball.height ?? 0) > 0.65 ||
      Math.min(distance(feet.leftFoot, state.ball), distance(feet.rightFoot, state.ball)) >
        feet.footReach
    )
      return state;
  }
  if (isOffsideOffence(state.offsideSnapshot, ownerId))
    return awardOffsideRestart(state, ownerId, { x: state.ball.x, y: state.ball.y });
  state = applyIncomingContact(state, ownerId);
  if (state.ballAcquisition) {
    state = { ...state };
    delete state.ballAcquisition;
  }
  const owner = state.players.find((p) => p.id === ownerId)!;
  if (
    cause === 'claim' &&
    !state.ball.ownerId &&
    (state.ball.looseSince !== undefined || !state.ball.travelKind || state.ball.shot)
  )
    state = {
      ...state,
      lastBallRecovery: {
        id: `${state.seed}:recovery:${state.time.toFixed(6)}:${ownerId}`,
        at: state.time,
        playerId: ownerId,
      },
    };
  // Pressure at release belongs to the passer. Reception and preparation use the receiver's
  // current canonical opponents, including a marker that arrived during the flight.
  state = { ...state, currentPressure: evaluatePressure(state, owner).value };
  const contactPoint = { x: state.ball.x, y: state.ball.y };
  // A collision within the interval can precede the clock attached to the moved state's
  // optical update. Use already-committed observations at this subframe event.
  const observedState = receptionContact ? { ...state, ...receptionContact.evidence } : state;
  const plan =
    receptionContact?.evidence.activePerceptionRuntime &&
    receptionContact.evidence.liveBallFlightRuntime
      ? observedReceptionPlan(observedState, owner)
      : undefined;
  const outlet =
    plan && state.experimentalReceptionPreparation === 'adaptive-reception-dev-v1'
      ? adaptiveTouchOutlet(observedState, owner, contactPoint, plan.plan)
      : undefined;
  if (receptionTraceEnabled() && receptionContact)
    traceReception('matchSimulation.changePossession', state.time, owner.id, {
      point: contactPoint,
      collision: receptionContact.collision,
      committedPlan: observedState.activePerceptionRuntime?.plans[owner.id],
      usedPlan: plan?.plan,
      ballOwner: state.ball.ownerId,
      support: owner.articulatedStance?.support,
      outlet,
    });
  const controlledBall = {
    x: state.ball.x,
    y: state.ball.y,
    ...(state.experimentalPlayerBodyImpulse && state.ball.continuousBodyContacts
      ? { continuousBodyContacts: state.ball.continuousBodyContacts }
      : {}),
    ownerId,
    lastTouchPlayerId: ownerId,
    ...(state.ball.heldByKeeperId === ownerId ? { heldByKeeperId: ownerId } : {}),
  };
  const reception = (
    usesLocalReception(state) || finiteRecovery
      ? isMatchGoalkeeper(owner) && !keeperFootContact
        ? state.ball.travelKind === 'pass' && owner.team === state.possessionTeam
        : !state.ball.ownerId &&
          (owner.team === state.possessionTeam || finiteRecovery) &&
          (state.ball.height ?? 0) <= 0.65 &&
          Math.min(
            distance(playerContactGeometry(owner).leftFoot, state.ball),
            distance(playerContactGeometry(owner).rightFoot, state.ball),
          ) <= playerContactGeometry(owner).footReach
      : state.receptionPreparation?.actorId === ownerId ||
        (state.ball.travelKind === 'pass' && owner.team === state.possessionTeam)
  )
    ? resolveReceptionOutcome(
        state,
        owner,
        contactPoint,
        receptionContact && plan
          ? {
              ...receptionContact.collision,
              preparationSeconds: plan.preparationSeconds,
              ...(outlet && { outlet }),
            }
          : undefined,
      )
    : undefined;
  if (reception) {
    state = recordExecution(
      state,
      'controlled-reception',
      'matchSimulation.resolveReceptionOutcome',
      reception.surfaceContact?.available ? 1 : 0,
    );
    if (owner.team !== state.possessionTeam && state.experimentalDefensiveReception)
      state = recordExecution(
        state,
        'defensive-reception',
        'matchSimulation.resolveReceptionOutcome:defensive',
        reception.surfaceContact?.available ? 1 : 0,
      );
  }
  const receptionPoint = reception?.resultingPoint ?? { x: state.ball.x, y: state.ball.y };
  if (
    state.experimentalPlayerBodyImpulse &&
    (!isMatchGoalkeeper(owner) || keeperFootContact) &&
    state.ball.ownerId !== ownerId &&
    !reception?.surfaceContact?.available
  )
    return state;
  if (reception?.retainedVelocity) {
    state = {
      ...state,
      players: state.players.map((player) =>
        player.id === ownerId
          ? { ...player, velocity: { ...reception.retainedVelocity! } }
          : player,
      ),
    };
  }
  const preparedOwner = state.players.find((player) => player.id === ownerId)!;
  if (owner.team === state.possessionTeam || finiteRecovery) {
    let next: TacticalMatchState = {
      ...state,
      ball: { ...controlledBall, ...receptionPoint },
      actionCooldown: Math.max(
        state.actionCooldown,
        reception?.kind === 'directional_control'
          ? 0.55
          : reception?.kind === 'heavy_touch'
            ? 1.65
            : reception?.kind === 'failed_control'
              ? 1.9
              : 0.95,
      ),
      ...(reception ? { lastReceptionOutcome: reception } : {}),
      onBallPreparation: deriveOnBallPreparation(
        state,
        preparedOwner,
        reception?.kind === 'failed_control' ? 'heavy_touch' : reception?.kind,
      ),
      ...(owner.team === state.possessionTeam &&
      state.lastPassDiagnostic &&
      !state.lastPassDiagnostic.finalResult
        ? {
            lastPassDiagnostic: {
              ...state.lastPassDiagnostic,
              actualContactPoint: { x: state.ball.x, y: state.ball.y },
              ...(reception ? { receptionOutcome: reception.kind } : {}),
              ...(reception?.kind === 'heavy_touch' || reception?.kind === 'failed_control'
                ? {}
                : { actualReceiverId: ownerId }),
              resolvedAt: state.time,
              finalResult:
                reception?.kind === 'failed_control' || reception?.kind === 'heavy_touch'
                  ? 'technical_error'
                  : 'completed',
            },
          }
        : {}),
      ...(state.ball.ownerId !== ownerId ? { ballOwnershipStartedAt: state.time } : {}),
    };
    if (reception?.surfaceContact) {
      const surfaceContact = reception.surfaceContact;
      next.ball = {
        ...controlledBall,
        spin: surfaceContact.outgoingSpin,
        height: state.ball.height ?? 0.11,
        velocity: surfaceContact.outgoingVelocity,
      };
      next.lastGroundContact = {
        actorId: ownerId,
        at: state.time,
        region: `${surfaceContact.foot}_foot`,
        point: { ...reception.contactPoint },
        incomingVelocity: surfaceContact.incomingVelocity,
        outgoingVelocity: surfaceContact.outgoingVelocity,
        quality: surfaceContact.quality,
        retained: surfaceContact.retained && reception.kind !== 'failed_control',
        executed: surfaceContact.available && reception.contact?.feasible !== false,
        physicalCount: 1,
        surfaceContact,
        ...(plan &&
          owner.articulatedStance && {
            preparedReception: {
              expectedAt: plan.plan.expectedContactAt,
              observedAt: plan.observation.at,
              createdAt: plan.plan.createdAt,
              support: owner.articulatedStance.support,
            },
          }),
      };
    }
    if (
      next.onBallPreparation?.plannedCarry &&
      reception &&
      reception.kind !== 'heavy_touch' &&
      reception.kind !== 'failed_control'
    ) {
      // The passer's cooldown is not the receiver's readiness. An anticipated continuation
      // waits for the actual control/turn preparation, then competes in the ordinary ranking.
      next.actionCooldown = Math.max(0.12, next.onBallPreparation.readyAt - state.time);
    }
    // A teammate reclaim restores the same team's attack. A heavy contact is not counted as
    // a loss unless an opponent actually acquires the ball or it exits for their restart.
    if (owner.team === state.possessionTeam) delete next.pendingPossessionLoss;
    if (next.lastPassDiagnostic?.finalResult && next.lastPassDiagnostic.resolvedAt === state.time)
      next.lastResolvedPass = next.lastPassDiagnostic;
    if (
      !reception &&
      state.onBallPreparation?.actorId === owner.id &&
      state.onBallPreparation.readyAt > state.time &&
      state.onBallPreparation.receptionKind === 'heavy_touch'
    ) {
      // The original recovery clock survives a reclaim. The local footwork origin belongs to
      // the new control point, so do not pull the receiver back after chasing their poor touch.
      const { micro: _reclaimed, ...recoveryReadiness } = state.onBallPreparation;
      void _reclaimed;
      next.onBallPreparation = recoveryReadiness;
    }
    if (reception?.kind === 'heavy_touch' || reception?.kind === 'failed_control') {
      if (owner.team === state.possessionTeam)
        next.pendingPossessionLoss = {
          id: `${state.seed}:control-error:${state.time.toFixed(6)}:${ownerId}`,
          at: state.time,
          team: owner.team,
          actorId: ownerId,
          cause: reception.kind,
          ...(state.lastPassDiagnostic ? { passId: state.lastPassDiagnostic.passId } : {}),
        };
      else next = recordPassDeflection(next, ownerId, reception.contactPoint);
      // Heavy means unstable control, not an immediate award to either team. The ordinary loose-
      // ball arrival race now decides whether the receiver, a teammate, or an opponent claims it.
      const { receptionPreparation: _resolvedReception, ...heavyTouchState } = next;
      void _resolvedReception;
      delete heavyTouchState.pendingReceptionIntent;
      const loose = makeLoose(
        {
          ...heavyTouchState,
          // resultingPoint is an intended escape waypoint, not a new position at this
          // instant. The finite loose-ball impulse and actual boundary crossing own it.
          ball: {
            ...next.ball,
            x: reception.contactPoint.x,
            y: reception.contactPoint.y,
            height: state.ball.height ?? 0.11,
            secondBallPriorityIds: [ownerId],
          },
        },
        reception.surfaceContact?.outgoingVelocity ?? state.ball.velocity ?? { x: 0, y: 0 },
      );
      return {
        ...loose,
        ball: {
          ...loose.ball,
          height: state.ball.height ?? 0.11,
          spin: reception.surfaceContact?.outgoingSpin ?? state.ball.spin ?? { x: 0, y: 0, z: 0 },
        },
      };
    }
    // A deflection is not a turnover. Only a retained finite control enters the
    // existing possession transition bookkeeping, after the real impulse.
    if (owner.team !== state.possessionTeam)
      next = completePossessionTurnover(state, ownerId, cause, next);
    if (state.pendingReceptionIntent?.actorId === ownerId) {
      const { pendingReceptionIntent, ...ready } = next;
      void pendingReceptionIntent;
      delete ready.receptionPreparation;
      const requested = state.pendingReceptionIntent.action;
      // A first-time delivery that could not be struck in the physical contact envelope has
      // already required control. Keep the chosen release objective, with honest execution identity.
      const receptionAction =
        requested.type === 'pass' && requested.firstTime
          ? { ...requested, firstTime: false }
          : requested;
      const selected = resolveMatchAction(
        withoutOffsideSnapshot(ready),
        receptionAction,
        state.pendingReceptionIntent.actionSource ?? 'human_selected',
      );
      // The incoming choice already owns this first touch. Routine clean control is not another
      // football choice, so it must not fabricate an immediate handoff checkpoint.
      return receptionAction.type === 'hold' && selected.humanPossessionEpisode
        ? {
            ...selected,
            humanPossessionEpisode: {
              ...selected.humanPossessionEpisode,
              intent: 'control' as const,
            },
          }
        : selected;
    }
    if (state.pendingReceptionIntent) delete next.pendingReceptionIntent;
    delete next.receptionPreparation;
    return withoutOffsideSnapshot(next);
  }
  const next = completePossessionTurnover(state, ownerId, cause);
  if (state.pendingReceptionIntent?.actorId === ownerId) {
    delete next.pendingReceptionIntent;
    return resolveMatchAction(
      next,
      state.pendingReceptionIntent.action,
      state.pendingReceptionIntent.actionSource ?? 'human_selected',
    );
  }
  delete next.pendingReceptionIntent;
  delete next.receptionPreparation;
  return next;
};

const completePossessionTurnover = (
  state: TacticalMatchState,
  ownerId: string,
  cause: 'tackle' | 'interception' | 'claim',
  controlled?: TacticalMatchState,
): TacticalMatchState => {
  const owner = state.players.find((p) => p.id === ownerId)!;
  const teams = { ...state.teams };
  for (const side of ['home', 'away'] as const)
    teams[side] = { ...teams[side], phase: transitionPhase(side === owner.team), phaseElapsed: 0 };
  const pending = state.pendingPossessionLoss;
  const incomingPass = state.lastPassDiagnostic;
  const livePass = Boolean(
    incomingPass &&
      (state.ball.travelKind ||
        !incomingPass.finalResult ||
        incomingPass.resolvedAt === state.time) &&
      (!incomingPass.finalResult ||
        incomingPass.finalResult === 'intercepted' ||
        incomingPass.finalResult === 'inaccurate'),
  );
  const lossCause =
    cause === 'tackle'
      ? 'tackle'
      : (pending?.cause ??
        (state.ball.shot ||
        (state.lastShot?.outcome === 'save' && state.lastBallContact?.at === state.time)
          ? 'shot'
          : livePass
            ? isInaccuratePassCollection(state)
              ? 'bad_pass'
              : 'interception'
            : cause === 'interception'
              ? 'interception'
              : 'loose_ball_claim'));
  state = recordPossessionLoss(state, {
    key: `acquisition:${state.time.toFixed(6)}:${ownerId}`,
    to: owner.team,
    cause: lossCause,
    winnerId: ownerId,
    loserId:
      pending?.actorId ??
      state.ball.ownerId ??
      (livePass
        ? incomingPass?.passerId
        : lossCause === 'shot'
          ? (state.ball.shot?.shooterId ?? state.lastShot?.shooterId)
          : state.ball.lastTouchPlayerId),
    ...(incomingPass && (livePass || pending?.passId === incomingPass.passId)
      ? { passId: incomingPass.passId }
      : {}),
  });
  const next: TacticalMatchState = {
    ...withoutOffsideSnapshot(state),
    ...(controlled?.lastGroundContact ? { lastGroundContact: controlled.lastGroundContact } : {}),
    ...(controlled?.lastReceptionOutcome
      ? { lastReceptionOutcome: controlled.lastReceptionOutcome }
      : {}),
    teams,
    possessionTeam: owner.team,
    timeSincePossessionChanged: 0,
    ballEpisode: (state.ballEpisode ?? 0) + 1,
    actionCooldown: Math.max(state.actionCooldown, controlled?.actionCooldown ?? 0, 0.85),
    ball: controlled?.ball ?? {
      x: state.ball.x,
      y: state.ball.y,
      ...(state.experimentalPlayerBodyImpulse && state.ball.continuousBodyContacts
        ? { continuousBodyContacts: state.ball.continuousBodyContacts }
        : {}),
      ownerId,
      lastTouchPlayerId: ownerId,
      ...(state.ball.heldByKeeperId === ownerId ? { heldByKeeperId: ownerId } : {}),
    },
    ballOwnershipStartedAt: state.time,
    onBallPreparation: controlled?.onBallPreparation ?? deriveOnBallPreparation(state, owner),
    lastPossessionChange: {
      at: state.time,
      from: state.possessionTeam,
      to: owner.team,
      cause,
      winnerId: ownerId,
      ...(state.lastPossessionLoss?.loserId ? { loserId: state.lastPossessionLoss.loserId } : {}),
      ...(cause === 'tackle' && state.lastChallenge?.actorId === ownerId
        ? { challengeId: state.lastChallenge.id }
        : {}),
    },
    ...(state.lastPassDiagnostic && !state.lastPassDiagnostic.finalResult
      ? {
          lastPassDiagnostic: {
            ...state.lastPassDiagnostic,
            actualContactPoint: { x: state.ball.x, y: state.ball.y },
            resolvedAt: state.time,
            finalResult:
              lossCause === 'bad_pass' ? ('inaccurate' as const) : ('intercepted' as const),
          },
        }
      : {}),
  };
  if (next.lastPassDiagnostic?.finalResult && next.lastPassDiagnostic.resolvedAt === state.time)
    next.lastResolvedPass = next.lastPassDiagnostic;
  if (controlled) delete next.pendingPossessionLoss;
  return next;
};

const makeLoose = (state: TacticalMatchState, velocity = { x: 0, y: 0 }): TacticalMatchState => ({
  ...state,
  ballEpisode: (state.ballEpisode ?? 0) + 1,
  ball: {
    x: state.ball.x,
    y: state.ball.y,
    ...(state.experimentalPlayerBodyImpulse && state.ball.continuousBodyContacts
      ? { continuousBodyContacts: state.ball.continuousBodyContacts }
      : {}),
    velocity,
    // The planar challenge/loose-ball consumer does not ground an airborne ball.
    // Dropping height at this handoff can place a separated ball inside a real
    // boot after the shared interval has already certified its trajectory.
    ...(state.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1'
      ? {
          height: state.ball.height ?? BALL_RADIUS,
          velocity: { ...velocity, z: state.ball.velocity?.z ?? 0 },
          ...(state.ball.spin ? { spin: state.ball.spin } : {}),
          airborne: state.ball.airborne ?? false,
          bounceCount: state.ball.bounceCount ?? 0,
        }
      : {}),
    looseSince: state.time,
    ...(state.ball.lastTouchPlayerId ? { lastTouchPlayerId: state.ball.lastTouchPlayerId } : {}),
    ...(state.ball.secondBallPriorityIds
      ? { secondBallPriorityIds: state.ball.secondBallPriorityIds }
      : {}),
    ...(state.ball.shot ? { shot: state.ball.shot } : {}),
  },
});

/** An uncontrolled opponent deflection already makes the delivery incomplete. Possession is
 * awarded only if/when the rebound is controlled; a teammate's recovery cannot complete it. */
const recordPassDeflection = (
  state: TacticalMatchState,
  actorId: string,
  point: { x: number; y: number },
): TacticalMatchState => {
  const actor = state.players.find((player) => player.id === actorId);
  const pass = state.lastPassDiagnostic;
  if (!actor || actor.team === state.possessionTeam || !pass || pass.finalResult) return state;
  const inaccurate = isInaccuratePassCollection({ ...state, ball: { ...point } });
  const resolved = {
    ...pass,
    actualContactPoint: point,
    resolvedAt: state.time,
    finalResult: inaccurate ? ('inaccurate' as const) : ('intercepted' as const),
  };
  return {
    ...state,
    lastPassDiagnostic: resolved,
    lastResolvedPass: resolved,
    pendingPossessionLoss: {
      id: `${state.seed}:pass-deflection:${pass.passId}`,
      at: state.time,
      team: state.possessionTeam,
      actorId: pass.passerId,
      cause: inaccurate ? 'bad_pass' : 'interception',
      passId: pass.passId,
    },
  };
};

/** An aerial redirect is a contact, not secure control. Canonical possession waits for acquisition. */
const prepareIncomingHeaderDelivery = (state: TacticalMatchState, actorId: string) => {
  const actor = state.players.find((player) => player.id === actorId)!;
  let ready = applyIncomingContact(state, actorId);
  const pass = ready.lastPassDiagnostic;
  if (pass && !pass.finalResult) {
    const teammate = actor.team === state.possessionTeam;
    const resolved = {
      ...pass,
      actualContactPoint: { x: state.ball.x, y: state.ball.y },
      resolvedAt: state.time,
      finalResult: teammate
        ? ('completed' as const)
        : isInaccuratePassCollection(state)
          ? ('inaccurate' as const)
          : ('intercepted' as const),
      ...(teammate ? { actualReceiverId: actorId } : {}),
    };
    ready = { ...ready, lastPassDiagnostic: resolved, lastResolvedPass: resolved };
  }
  if (actor.team !== ready.possessionTeam)
    ready = {
      ...ready,
      pendingPossessionLoss: {
        id: `${state.seed}:header-contest:${state.ballEpisode ?? 0}`,
        at: state.time,
        team: ready.possessionTeam,
        actorId: pass?.passerId ?? state.ball.lastTouchPlayerId ?? actorId,
        cause: 'interception',
        ...(pass ? { passId: pass.passId } : {}),
      },
    };
  return ready;
};

/** Rank once at a real foot window, before the routine dribble impulse consumes it. */
const resolveRoutineOwnerDecision = (state: TacticalMatchState): TacticalMatchState => {
  if (state.pendingStrike) return state;
  const ownerId = state.ball.ownerId;
  if (!ownerId) return state;
  const owner = state.players.find((p) => p.id === ownerId)!;
  const hybrid = usesStateValue(state) && state.decisionAblation !== 'readiness';
  if (hybrid && !canReconsiderDecision(state, owner)) return state;
  const awaitsPlayer = Boolean(projectPlayerDecisionOpportunity(state));
  // The agency evaluator owns the pause. A forced action uses the same autonomous resolver,
  // including high-impact actions when no genuinely playable alternative exists.
  let action;
  if (
    usesBoundedIntelligence(state) &&
    !awaitsPlayer &&
    !hasActiveHumanPossession(state) &&
    !isRestartSetup(state)
  ) {
    const bounded = advanceBoundedOwnerDecision(state, owner);
    state = bounded.state;
    action = bounded.action;
  } else
    action =
      awaitsPlayer || hasActiveHumanPossession(state)
        ? undefined
        : chooseNpcRoutineAction(state, ownerId);
  if (hybrid && !awaitsPlayer && !hasActiveHumanPossession(state))
    state = {
      ...(state.decisionPolicy === 'state-value-v1'
        ? recordExecution(state, 'policy-b', 'matchSimulation.chooseNpcRoutineAction')
        : state),
      decisionReadiness: markDecisionEvaluated(state, owner),
    };
  if (action) {
    const carry = state.ballCarrierIntent;
    if (
      action.type === 'carry' &&
      carry?.actorId === action.actorId &&
      state.time < carry.expiresAt &&
      distance(carry.target, action.target) < 0.1 &&
      (carry.movementMode ?? 'carry') === (action.movementMode ?? 'carry')
    )
      // Re-evaluation keeps this existing intention. Explicit executions still count.
      state = { ...state, actionCooldown: 0.25 };
    else {
      const before = state;
      state = resolveMatchAction(state, action, 'autonomous_npc');
      const plan =
        state.experimentalActivePerception || state.situationalAwareness
          ? state.activePerceptionRuntime?.plans[action.actorId]
          : undefined;
      const physicallyReleased =
        action.type === 'pass'
          ? state.lastPassDiagnostic?.passId !== before.lastPassDiagnostic?.passId
          : action.type === 'shot' && state.lastShot?.shotId !== before.lastShot?.shotId;
      const used = plan?.options.find(
        (option) =>
          option.kind === action.type &&
          (action.type !== 'pass' || option.receiverId === action.receiverId) &&
          !plan.invalidated.some((p) => p.id === option.id),
      );
      if (plan && used && physicallyReleased && state.activePerceptionRuntime)
        state = {
          ...state,
          activePerceptionRuntime: {
            ...state.activePerceptionRuntime,
            plans: {
              ...state.activePerceptionRuntime.plans,
              [action.actorId]: { ...plan, usedId: used.id },
            },
          },
        };
    }
  }
  return state;
};

/** The reachable aerial contact lifecycle also applies after a deflection loses its delivery target. */
const resolveReachableAerialAction = (
  state: TacticalMatchState,
  dt: number,
): TacticalMatchState | undefined => {
  if (!state.ball.airborne || state.ball.shot) return undefined;

  const physical = findAerialContactCandidates(state, dt);
  if (physical.length) {
    const duel = resolveAerialDuel(
      state,
      physical.map(({ player }) => player),
    );
    const winner = duel.winner;
    const contactPoint = { x: state.ball.x, y: state.ball.y };
    const base = {
      ...state,
      ...(winner
        ? {
            aerialContactLocks: [
              ...activeAerialContactLocks(state),
              ...physical.map(({ player }) => ({
                playerId: player.id,
                point: { x: state.ball.x, y: state.ball.y },
                at: state.time,
              })),
            ].slice(-22),
          }
        : {}),
      aerialContestantIds: duel.contestants.map((p) => p.id),
      lastAerialResult: duel.outcome,
      lastAerialContact: {
        id: `${state.seed}:aerial:${state.ballEpisode ?? 0}:${state.time.toFixed(6)}`,
        point: contactPoint,
        ballHeight: state.ball.height ?? 0,
        candidates: physical.map(({ contact }) => contact),
        contestantIds: duel.contestants.map((p) => p.id),
        challengerIds: duel.challengerIds,
        contactEvidence: duel.contactEvidence,
        ...(winner ? { winnerId: winner.id } : {}),
      },
    };
    const offsideContestant = findOffsideContestant(
      base,
      duel.contestants.map((player) => player.id),
    );
    if (offsideContestant)
      return awardOffsideRestart(base, offsideContestant, contactPoint, 'challenged_opponent');
    if (duel.outcome === 'keeper_claim' && winner)
      return changePossession({ ...base, ball: { ...contactPoint } }, winner.id, 'claim');
    // A missed contest does not itself touch or flatten the ball.
    if (!winner) return base;
    if (duel.outcome === 'keeper_punch')
      return makeLoose(
        {
          ...(winner
            ? recordPassDeflection(applyIncomingContact(base, winner.id), winner.id, contactPoint)
            : base),
          ball: { ...contactPoint, ...(winner ? { lastTouchPlayerId: winner.id } : {}) },
        },
        { x: attacksRight(state.possessionTeam, state) ? -7 : 7, y: 2 },
      );
    const finish = tryIncomingFinish(base, winner.id);
    if (finish) return finish;
    const selectedReception =
      state.pendingReceptionIntent?.actorId === winner.id &&
      (state.pendingReceptionIntent.action.type === 'hold' ||
        state.pendingReceptionIntent.action.type === 'carry');
    if (
      selectedReception ||
      (state.ball.height ?? 0) < 1.45 ||
      duel.outcome === 'attacking_header'
    ) {
      // A selected receive waits for reachable foot control. A duel recommendation never
      // overrides human intent or manufactures a shooting action outside shared AI ranking.
      // Waiting for lower control is not a touch. Do not install contact locks
      // or a fabricated aerial contact: they would block the subsequent real receive.
      if ((state.ball.height ?? 0) > 1.45) return state;
      return changePossession(base, winner.id, 'claim');
    }
    const target =
      duel.outcome === 'clearance_header'
        ? clampPitchPoint({
            x: contactPoint.x + (attacksRight(winner) ? 20 : -20),
            y: contactPoint.y + (contactPoint.y < 34 ? 8 : -8),
          })
        : clampPitchPoint({
            x: contactPoint.x + (attacksRight(winner) ? 9 : -9),
            y: contactPoint.y,
          });
    return resolveMatchAction(
      {
        ...prepareIncomingHeaderDelivery(base, winner.id),
        ball: {
          ...state.ball,
          ...contactPoint,
          ownerId: winner.id,
          lastTouchPlayerId: winner.id,
        },
      },
      {
        type: 'header',
        actorId: winner.id,
        target,
        intent:
          duel.outcome === 'clearance_header'
            ? 'header_clearance'
            : duel.outcome === 'flick_on'
              ? 'flick'
              : 'header_pass',
      },
    );
  }

  return undefined;
};

/** An unclaimed delivery ends at physical rest, without an invented touch or energy loss. */
const finishUnclaimedDelivery = (state: TacticalMatchState): TacticalMatchState => {
  const next = makeLoose(
    {
      ...state,
      ...(state.lastPassDiagnostic && !state.lastPassDiagnostic.finalResult
        ? {
            pendingPossessionLoss: {
              id: `${state.seed}:unclaimed:${state.lastPassDiagnostic.passId}`,
              at: state.time,
              team: state.possessionTeam,
              actorId: state.lastPassDiagnostic.passerId,
              cause: 'bad_pass' as const,
              passId: state.lastPassDiagnostic.passId,
            },
          }
        : {}),
      ...(state.lastPassDiagnostic && !state.lastPassDiagnostic.finalResult
        ? {
            lastPassDiagnostic: {
              ...state.lastPassDiagnostic,
              resolvedAt: state.time,
              finalResult: 'unclaimed' as const,
            },
          }
        : {}),
    },
    { x: state.ball.velocity?.x ?? 0, y: state.ball.velocity?.y ?? 0 },
  );
  // Expiring a historical event label is not a physical collision. Preserve
  // the low ball's canonical height, residual momentum and spin at handoff.
  if (
    state.prospectiveMovement !== 'observed-ball-contact-dev-v1' ||
    (state.ball.height ?? 0.11) > 0.65
  )
    return next;
  return {
    ...next,
    ball: {
      ...next.ball,
      height: state.ball.height ?? 0.11,
      velocity: state.ball.velocity ?? { x: 0, y: 0, z: 0 },
      ...(state.ball.spin ? { spin: state.ball.spin } : {}),
      ...(state.ball.airborne !== undefined ? { airborne: state.ball.airborne } : {}),
      ...(state.ball.bounceCount !== undefined ? { bounceCount: state.ball.bounceCount } : {}),
    },
  };
};

const finishShotContact = (
  state: TacticalMatchState,
  contact: BallContact,
  incoming: { x: number; y: number; z?: number },
  goalkeeperProjection = projectGoalkeeperIntervention(state),
): TacticalMatchState => {
  if (contact.playerId) state = applyIncomingContact(state, contact.playerId);
  let shot = state.ball.shot!;
  const shooter = findMatchParticipant(state, shot.shooterId)!;
  const base = {
    ...state,
    pendingPossessionLoss: {
      id: `${state.seed}:shot-outcome:${shot.shotId}`,
      at: state.time,
      team: shooter.team,
      actorId: shot.shooterId,
      cause: 'shot' as const,
    },
    lastBallContact: contact,
    lastShot: shot,
    ball: { x: contact.point.x, y: contact.point.y, height: contact.point.z },
  };
  if (contact.kind === 'goal_plane') {
    const restriction = state.restartTouchRestriction;
    const droppedOutcome = resolveDroppedBallGoalOutcome(state, shooter.team);
    const lawOutcome =
      droppedOutcome !== 'goal'
        ? droppedOutcome
        : restriction
          ? resolveRestartGoalOutcome(
              restriction.scenario,
              restriction.team,
              shooter.team,
              restriction.indirect,
              restriction.touchedByOther,
            )
          : 'goal';
    if (lawOutcome !== 'goal')
      return awardNaturalRestart(
        { ...base, lastShot: { ...shot, outcome: 'miss' as const }, lastShotResult: 'miss' },
        lawOutcome === 'corner' ? 'corner' : 'goal_kick',
        {
          restartTeam: shooter.team === 'home' ? 'away' : 'home',
          cause: 'shot',
          incidentId: shot.shotId + ':direct-goal-disallowed',
          incidentPoint: contact.point,
        },
      );
    const score = { ...state.score, [shooter.team]: state.score[shooter.team] + 1 };
    return beginPostGoalReaction(
      {
        ...base,
        lastShot: { ...shot, outcome: 'goal', classification: 'on_target' },
        score,
        lastShotResult: 'goal',

        pendingKickoffTeam: shooter.team === 'home' ? 'away' : 'home',
        ball: {
          ...base.ball,
          velocity: { x: incoming.x, y: incoming.y, z: incoming.z ?? 0 },
          airborne: state.ball.airborne ?? false,
          ...(state.ball.spin ? { spin: state.ball.spin } : {}),
          looseSince: state.time,
        },
      },
      shooter.team,
      shooter.id,
      shot.shotId,
    );
  }
  if (contact.kind === 'out')
    return awardNaturalRestart(
      {
        ...base,
        lastShotResult: 'miss',
        lastShot: {
          ...shot,
          outcome: 'miss',
          classification: contact.point.z > GOAL_HEIGHT ? 'over' : 'wide',
        },
      },
      'goal_kick',
      {
        restartTeam: shooter.team === 'home' ? 'away' : 'home',
        cause: 'shot',
        incidentId: shot.shotId + ':out',
        incidentPoint: contact.point,
        loserId: shooter.id,
      },
    );
  if (contact.kind === 'goalkeeper') {
    const projection = goalkeeperProjection;
    const keeper = state.players.find((player) => player.id === contact.playerId)!;
    const goalkeeperAction = projection
      ? resolveGoalkeeperContact(state, projection, contact.preContactSpeed)
      : 'failed_save';
    if (goalkeeperAction === 'catch')
      return changePossession(
        {
          ...base,
          lastBallContact: { ...contact, postContactSpeed: 0 },
          lastShotResult: 'save',
          lastShot: {
            ...shot,
            keeperId: keeper.id,
            goalkeeperAction,
            outcome: 'save',
            classification: 'on_target',
          },
          ball: { ...keeper.position, height: 0, heldByKeeperId: keeper.id },
        },
        keeper.id,
        'claim',
      );
    shot = { ...shot, keeperId: keeper.id, goalkeeperAction };
  }
  const frameResult =
    contact.kind === 'crossbar'
      ? 'crossbar'
      : contact.kind === 'left_post' || contact.kind === 'right_post'
        ? 'post'
        : contact.kind === 'defender' || shot.goalkeeperAction === 'failed_save'
          ? 'block'
          : 'save';
  const local = state.players
    .filter((player) => distance(player.position, contact.point) < 18)
    .slice(0, 6);
  const rebound = resolveBallRebound(
    contact.kind,
    { ...incoming, z: incoming.z ?? 0 },
    shooter,
    state.ball.spin,
    {
      surfaceNormal: contact.surfaceNormal,
      surfaceVelocity: contact.surfaceVelocity,
      point: contact.point,
      ...(shot.goalkeeperAction && shot.goalkeeperAction !== 'catch'
        ? { goalkeeperAction: shot.goalkeeperAction }
        : {}),
    },
  );
  const loose = makeLoose(
    {
      ...base,
      lastBallContact: {
        ...contact,
        postContactSpeed: Math.hypot(rebound.velocity.x, rebound.velocity.y, rebound.velocity.z),
      },
      pendingPossessionLoss: {
        id: `${state.seed}:shot-rebound:${shot.shotId}`,
        at: state.time,
        team: shooter.team,
        actorId: shot.shooterId,
        cause: 'shot',
      },
      lastShotResult: frameResult,
      lastShot: {
        ...shot,
        outcome: frameResult,
        classification:
          frameResult === 'post' || frameResult === 'crossbar' ? frameResult : shot.classification,
      },
      ball: {
        ...base.ball,
        ...(contact.playerId ? { lastTouchPlayerId: contact.playerId } : {}),
        secondBallPriorityIds: secondBallPriority(state, local),
      },
    },
    rebound.velocity,
  );
  const touched = contact.playerId ? applyIncomingContact(loose, contact.playerId) : loose;
  return {
    ...touched,
    ball: {
      ...touched.ball,
      height: contact.point.z,
      airborne: contact.point.z > 0.15 || Math.abs(rebound.velocity.z) > 1.15,
      velocity: rebound.velocity,
      ...(rebound.spin ? { spin: rebound.spin } : {}),
      bounceCount: state.ball.bounceCount ?? 0,
      continuousBodyContacts: contact.playerId
        ? [...new Set([...(state.ball.continuousBodyContacts ?? []), contact.playerId])]
        : (state.ball.continuousBodyContacts ?? []),
    },
  };
};

const tacticalSemanticKey = (state: TacticalMatchState) =>
  [
    state.possessionTeam,
    state.ball.ownerId ?? 'loose',
    state.ballEpisode ?? 0,
    state.ball.travelKind ?? 'settled',
    state.scenario,
    state.teams.home.phase,
    state.teams.away.phase,
    state.restart?.phase ?? 'none',
  ].join('|');

const withoutPreviousSprintEpisode = (player: MatchPlayerState) => {
  // Most bodies have no sprint episode to remove. The caller always constructs a
  // fresh result, so avoid an otherwise redundant full player copy in that case.
  if (
    !('sprintStartedAt' in player) &&
    !('sprintRecoveryStartedAt' in player) &&
    !('sprintBurstCounted' in player)
  )
    return player;
  const {
    sprintStartedAt: _oldSprint,
    sprintRecoveryStartedAt: _oldRecovery,
    sprintBurstCounted: _oldBurst,
    ...movingPlayer
  } = player;
  void [_oldSprint, _oldRecovery, _oldBurst];
  return movingPlayer;
};

/** Referee-held intervals spend their own single actuator update, but their
 * transport must keep the same body authority as ordinary play. */
const advanceHeldBodyContacts = (
  input: TacticalMatchState,
  moved: TacticalMatchState,
  dt: number,
): TacticalMatchState => {
  if (!ownsMultiBodyInterval(input, dt)) return moved;
  const players = moved.players.map((p) => {
    const before = input.players.find((a) => a.id === p.id);
    if (!before) return p;
    const samples = before.samples + 1;
    return {
      ...p,
      samples,
      meanPosition: {
        x: (before.meanPosition.x * before.samples + p.position.x) / samples,
        y: (before.meanPosition.y * before.samples + p.position.y) / samples,
      },
    };
  });
  return advancePendingStrikeInterval(input, { ...moved, players }, dt, {
    ordinary: false,
    bodyOnly: true,
    boundary: (s) => s,
    control: (s) => s,
    body: (s) => s,
  });
};

const stepTacticalMatchCore = (
  input: TacticalMatchState,
  rawDelta = 0.1,
  decisionAlreadyProjected = false,
): TacticalMatchState => {
  input = reconcilePendingStrike(reconcileHumanPossession(resolvePendingPlayerDecision(input)));
  if (
    !input.periodEndPending &&
    isRestartDecisionBoundary(input) &&
    input.restart &&
    requiresHumanRestart(input, input.restart.takerId) &&
    !input.restart.selectedAction
  )
    return input;
  if (input.shotAgencyRequest && !input.periodEndPending && projectPlayerDecisionOpportunity(input))
    return input;
  // Recover snapshots whose setup clock was already allowed to overrun (for example by a future
  // presentation/UI regression) before the normal human-opportunity freeze can hold them forever.
  if (
    input.restart?.phase === 'setup' &&
    input.restart.takerId === input.controlledFootballerId &&
    input.playerAgencyEnabled !== false &&
    input.time - input.restart.startedAt >= RESTART_SETUP_WATCHDOG_SECONDS
  ) {
    const legalActions = enumerateRestartActions(input);
    const action = legalActions[0] ?? chooseRestartAction(input);
    if (action) {
      const recovered = resolveMatchAction(input, action, 'restart_liveness_watchdog');
      input = {
        ...recovered,
        lastRestartLivenessRecovery: {
          at: input.time,
          scenario: input.scenario,
          takerId: input.restart.takerId,
          controlled: true,
          legalActionCount: legalActions.length,
          setupSeconds: input.time - input.restart.startedAt,
          recovery: 'canonical_restart_fallback',
        },
      };
    }
  }
  // A human agency episode survives a transient loose/contact phase. It is consumed by the next
  // canonical action (including an opponent action), a restart, or the human's next choice; mere
  // ownerId discontinuity is not evidence that play genuinely moved on.
  // A surfaced human decision owns the snapshot: no clock, movement or RNG may advance.
  if (
    !decisionAlreadyProjected &&
    !input.periodEndPending &&
    projectPlayerDecisionOpportunity(input)
  )
    return input;
  const dt = Math.min(0.25, Math.max(0.01, rawDelta));
  // A real human decision freezes the complete snapshot, including contact latches.
  if (input.experimentalPlayerBodyImpulse) {
    const contact = input.lastGroundContact;
    const feet = (input.continuousFootContacts ?? []).map((c) => {
      // A completed stroke returns through recoveringFeet. Its old displacement
      // must never reappear when that return expires while contact remains latched.
      if (input.recoveringFeet?.some((f) => f.actorId === c.actorId && f.foot === c.foot))
        return { actorId: c.actorId, foot: c.foot };
      return c;
    });
    if (
      contact?.executed &&
      contact.at > input.time - 0.025 - 1e-9 &&
      contact.surfaceContact?.available &&
      !feet.some((c) => c.actorId === contact.actorId && c.foot === contact.surfaceContact!.foot)
    )
      feet.push({ actorId: contact.actorId, foot: contact.surfaceContact.foot });
    input = {
      ...input,
      continuousPlayerContacts: retainPlayerBodyContacts(
        input.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1'
          ? { ...input, players: [...input.players, ...substitutionEntryBodies(input)] }
          : input,
      ),
      recoveringFeet: (input.recoveringFeet ?? []).filter(
        (f) => input.time < f.beganAt + f.seconds,
      ),
      playerBodyContacts: [],
      ...(input.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1'
        ? { multiBodyResolutions: [] }
        : {}),
      continuousFootContacts: retainContinuousFootContacts({
        ...input,
        continuousFootContacts: feet,
      }).slice(-44),
    };
  }
  input = planCoachSubstitutions(processInjuryAssessment(input));
  if (input.injuryAssessment)
    return advanceHeldBodyContacts(input, stepInjuryAssessmentInterval(input, dt), dt);
  if (substitutionBlocksRestart(input))
    return stepSubstitutionInterval(
      input,
      dt,
      ownsMultiBodyInterval(input, dt) ? advanceHeldBodyContacts : undefined,
    );
  let state = {
    ...input,
    time: input.time + dt,
    timeSincePossessionChanged: input.timeSincePossessionChanged + dt,
    actionCooldown: Math.max(0, input.actionCooldown - dt),
    teams: { ...input.teams },
  };
  state = preparePostGoalMovement(prepareRestartMovement(state));
  if (state.aerialContactLocks)
    state = { ...state, aerialContactLocks: activeAerialContactLocks(state) };
  if (state.restart) state.restartStalledSeconds = state.time - state.restart.startedAt;
  else delete state.restartStalledSeconds;
  if (
    state.scenario === 'open_play' &&
    !state.ball.ownerId &&
    !state.postGoal &&
    !isBallWithinPlayingBoundary(state.ball)
  ) {
    const outside = { x: state.ball.x, y: state.ball.y };
    const boundary =
      state.ball.y < -BALL_RADIUS
        ? ('touchline_top' as const)
        : state.ball.y > 68 + BALL_RADIUS
          ? ('touchline_bottom' as const)
          : state.ball.x < 0
            ? ('goal_line_home' as const)
            : ('goal_line_away' as const);
    // A recovered wholly-out snapshot has no preceding segment to reconstruct. Use
    // the actually crossed whole-ball plane and project evidence onto its painted line.
    const point = {
      x: Math.max(0, Math.min(105, state.ball.x)),
      y: Math.max(0, Math.min(68, state.ball.y)),
    };
    return applyBoundaryRestart(
      {
        ...state,
        lastInvariantRecovery: { at: state.time, kind: 'outside_pitch', point: outside },
      },
      { boundary, point, segmentFraction: 0 },
      point,
    );
  }
  if (state.playerMovementIntent && state.time >= state.playerMovementIntent.expiresAt) {
    const { playerMovementIntent: _expired, ...withoutIntent } = state;
    void _expired;
    state = withoutIntent;
  }
  // Missing source is the legacy representation of a human-selected action.
  // An explicitly autonomous pre-contact intent has no lawful provenance here.
  if (
    usesLocalReception(state) &&
    state.pendingReceptionIntent &&
    (state.pendingReceptionIntent.actionSource ?? 'human_selected') !== 'human_selected'
  ) {
    const { pendingReceptionIntent: _unverified, ...withoutIntent } = state;
    void _unverified;
    state = withoutIntent;
  }
  if (
    state.pendingReceptionIntent &&
    (state.time >= state.pendingReceptionIntent.expiresAt ||
      (state.pendingReceptionIntent.ballEpisode.startsWith('flight:') &&
        state.pendingReceptionIntent.ballEpisode !== incomingBallIntentKey(state)) ||
      (state.scenario !== 'open_play' && state.restart?.phase !== 'release') ||
      (state.ball.ownerId && state.ball.ownerId !== state.pendingReceptionIntent.actorId))
  ) {
    const { pendingReceptionIntent: _cancelled, ...withoutIntent } = state;
    void _cancelled;
    state = withoutIntent;
  }
  if (
    state.receptionPreparation &&
    (!state.ball.intendedReceiverId ||
      state.ball.intendedReceiverId !== state.receptionPreparation.actorId ||
      state.ball.ownerId !== undefined ||
      state.scenario !== input.scenario)
  ) {
    const { receptionPreparation: _stale, ...withoutPreparation } = state;
    void _stale;
    state = withoutPreparation;
  }
  if (state.ballCarrierIntent) {
    const carrier = state.players.find((player) => player.id === state.ballCarrierIntent!.actorId);
    const intent = state.ballCarrierIntent;
    if (
      carrier &&
      distance(carrier.position, intent.target) <
        distance(intent.closestPointReached, intent.target)
    )
      state = {
        ...state,
        ballCarrierIntent: { ...intent, closestPointReached: { ...carrier.position } },
      };
    if (
      !carrier ||
      (state.ball.ownerId !== carrier.id && !deriveCarryPursuit(state, carrier)) ||
      (intent.movementMode !== 'retain' && state.time >= intent.expiresAt) ||
      (intent.movementMode === 'retain' && state.periodEndPending) ||
      (intent.movementMode !== 'retain' &&
        (intent.humanSelected
          ? hasReachedCarryDecisionWaypoint(carrier, intent) && !deriveCarryPursuit(state, carrier)
          : distance(carrier.position, intent.target) <= 0.75))
    ) {
      const reason =
        !carrier || state.ball.ownerId !== carrier.id
          ? state.recentDuel?.resolvedAt === state.time
            ? ('contact' as const)
            : ('ball_lost' as const)
          : intent.movementMode !== 'retain' &&
              intent.humanSelected &&
              hasReachedCarryDecisionWaypoint(carrier, intent)
            ? ('decision_waypoint' as const)
            : distance(carrier.position, intent.target) <= 0.75
              ? ('target_reached' as const)
              : ('safety_timeout' as const);
      const { ballCarrierIntent: _ended, ...withoutIntent } = state;
      void _ended;
      state = {
        ...withoutIntent,
        ...(intent.humanSelected
          ? {
              lastCarryDiagnostic: {
                actorId: intent.actorId,
                requestedTarget: intent.target,
                startPosition: intent.startPosition,
                estimatedArrival: intent.estimatedArrival,
                closestPointReached: intent.closestPointReached,
                distanceRemaining: carrier
                  ? distance(carrier.position, intent.target)
                  : distance(intent.closestPointReached, intent.target),
                terminationReason: reason,
                actualDuration: state.time - intent.startedAt,
              },
            }
          : {}),
        ...(intent.humanSelected &&
        carrier &&
        carrier.id === state.controlledFootballerId &&
        state.ball.ownerId === carrier.id
          ? {
              postActionAgencyCheckpoint: {
                actorId: carrier.id,
                completedAction: 'carry' as const,
                at: state.time,
              },
            }
          : {}),
      };
    }
  }
  if (state.goalCompletionUntil !== undefined && state.time >= state.goalCompletionUntil) {
    const kickoffTeam = state.pendingKickoffTeam!;
    const { goalCompletionUntil: _freeze, pendingKickoffTeam: _team, ...completed } = state;
    void _freeze;
    void _team;
    return awardNaturalRestart(completed, 'kick_off', {
      restartTeam: kickoffTeam,
      cause: 'goal',
      ...(state.lastShot ? { loserId: state.lastShot.shooterId } : {}),
    });
  }
  if (
    !state.periodEndPending &&
    state.restart?.phase === 'setup' &&
    state.time - state.restart.startedAt >= 2.1
  ) {
    const awaitsRestartDecision = hasPendingPlayerDecision(state, state.restart.takerId);
    const restartActions = enumerateRestartActions(state);
    const restartOptions = restartActions.map((action, index) => ({
      id: `restart-${index}`,
      kind: 'action' as const,
      labelKey: action.type,
      action,
    }));
    const meaningfulChoices = countSemanticPlayerChoices(restartOptions, 'restart');
    // A controlled taker only waits for a genuine choice. One mandatory action, and the
    // deterministic zero-option fallback, preserve restart liveness without confirmation UI.
    const watchdogTriggered =
      awaitsRestartDecision &&
      meaningfulChoices > 1 &&
      state.time - state.restart.startedAt >= RESTART_SETUP_WATCHDOG_SECONDS;
    const action =
      awaitsRestartDecision && meaningfulChoices > 1 && !watchdogTriggered
        ? undefined
        : (restartActions[0] ?? chooseRestartAction(state));
    if (action) {
      state = resolveMatchAction(
        state,
        action,
        watchdogTriggered ? 'restart_liveness_watchdog' : 'autonomous_npc',
      );
      if (watchdogTriggered)
        state = {
          ...state,
          lastRestartLivenessRecovery: {
            at: state.time,
            scenario: state.scenario,
            takerId: action.actorId,
            controlled: true,
            legalActionCount: restartActions.length,
            setupSeconds: state.time - (state.restart?.startedAt ?? state.time),
            recovery: 'canonical_restart_fallback',
          },
        };
    }
  }
  if (
    state.restart?.phase === 'release' &&
    state.time - (state.restart.executedAt ?? state.time) >= 4
  ) {
    const { restart: _restart, ...openPlay } = markRestartReentry(state);
    void _restart;
    state = { ...openPlay, scenario: 'open_play', players: clearWallResponses(openPlay.players) };
  }
  for (const side of ['home', 'away'] as const) {
    const team = state.teams[side],
      elapsed = team.phaseElapsed + dt;
    state.teams[side] = {
      ...team,
      phaseElapsed: elapsed,
      phase:
        elapsed > 2.8 &&
        (team.phase === 'attacking_transition' || team.phase === 'defensive_transition')
          ? settledPhase(side === state.possessionTeam)
          : team.phase,
    };
  }
  state = advanceLiveBallFlight(state);
  if (state.experimentalBoundedBallFlightBelief) {
    delete state.keeperIntervention;
  } else if (state.ball.shot) {
    const projection = projectGoalkeeperIntervention(state);
    if (projection) {
      state.keeperIntervention = {
        keeperId: projection.keeper.id,
        intention: projection.reachable ? 'attempt_interception' : 'stay',
        target: toPitchPoint(projection.contactPoint),
        distanceToContact: projection.requiredDisplacement,
      };
      if (projection.reachable && (state.ball.flightTime ?? 0) >= projection.reactionDelay) {
        state.players = state.players.map((player) =>
          player.id === projection.keeper.id
            ? { ...player, target: toPitchPoint(projection.contactPoint) }
            : player,
        );
      }
    }
  } else if (state.ball.travelKind && state.ball.airborne && !state.ball.shot) {
    const interceptionPoint = state.ball.target ?? state.ball;
    const choice = goalkeeperIntervention(state, interceptionPoint);
    if (choice.keeper) {
      state.keeperIntervention = {
        keeperId: choice.keeper.id,
        intention: choice.decision,
        target: toPitchPoint(interceptionPoint),
        distanceToContact: distance(choice.keeper.position, interceptionPoint),
      };
      if (choice.decision !== 'stay')
        state.players = state.players.map((player) =>
          player.id === choice.keeper!.id
            ? { ...player, target: toPitchPoint(interceptionPoint) }
            : player,
        );
    }
  } else if (state.keeperIntervention) {
    // Intervention targets belong to one live flight only. Tactical positioning can now recover
    // a sweeper or diving keeper toward the canonical base position.
    delete state.keeperIntervention;
  }
  const planningSpan = startPerformanceSpan('tactical_planning');
  state = advanceActivePerception(state);
  if (state.activePerceptionRuntime?.lastUpdateAt === state.time) {
    state = advancePreReceptionPlans(state);
    state = advanceReceivingPositions(state);
    state = advanceTeamTempo(state);
  }
  state = advanceBoundedPatterns(state);
  state = advanceTransitionRuns(state);
  const attentionSpan = startPerformanceSpan('defensive_attention');
  state = advanceTransitionDefence(state);
  endPerformanceSpan('defensive_attention', attentionSpan);
  state = reconcileCombination(advanceOnBallPreparation(state));
  const semanticKey = tacticalSemanticKey(state);
  const tacticalPlanDue =
    !state.planningSchedule ||
    state.planningSchedule.semanticKey !== semanticKey ||
    state.time - state.planningSchedule.lastTacticalPlanAt >= 0.1 - FIXED_MATCH_DT / 2;
  if (tacticalPlanDue) state.planningSchedule = { lastTacticalPlanAt: state.time, semanticKey };
  const localReceptionMode = usesLocalReception(state);
  if (tacticalPlanDue && state.receptionPreparation && !localReceptionMode) {
    let receiver = state.players.find((p) => p.id === state.receptionPreparation!.actorId);
    if (receiver && state.experimentalReceiverAnticipation) {
      state = recordExecution(
        state,
        'receiver-anticipation',
        'matchSimulation.observeReceptionBall',
      );
      receiver = { ...receiver, ballMotorObservation: observeReceptionBall(state, receiver) };
      const observedReceiver = receiver;
      state.players = state.players.map((p) =>
        p.id === observedReceiver.id ? observedReceiver : p,
      );
    }
    const synchronized =
      state.experimentalReceiverAnticipation && state.experimentalReceiverSynchronisation;
    const meetingPlan =
      receiver && synchronized
        ? planSynchronizedReception(
            receiver,
            receiver.ballMotorObservation,
            state.time,
            Math.max(
              state.receptionPreparation!.awarenessAt,
              motorContactReadyAt(state, receiver.id),
            ),
            state.receptionPreparation!.meetingPlan,
          )
        : undefined;
    const point = synchronized
      ? (meetingPlan?.contactPoint ?? undefined)
      : receiver && projectLiveReceptionTarget(state, receiver);
    if (receiver && state.experimentalReceiverAnticipation) {
      state.receptionPreparation = {
        ...preparedContinuation(state, receiver)!,
        observedContactPoint: point,
        ...(synchronized ? { meetingPlan } : {}),
      };
    }
    if (point && receiver) {
      // Routine hidden reception uses the same physical anticipation as an NPC.
      // Important incoming choices and an explicit human intention retain agency.
      const routineHuman =
        state.playerAgencyEnabled !== false &&
        state.controlledFootballerId === receiver.id &&
        !projectIncomingPlayerInvolvement(state, receiver.id).important;
      state.receptionPreparation = state.experimentalReceiverAnticipation
        ? preparedContinuation(state, receiver)!
        : prepareReceptionContinuation(state, receiver, point, routineHuman)!;
      state.receptionPreparation = { ...state.receptionPreparation!, expectedContactPoint: point };
    }
  }
  // Formation/pressure plans are stable intentions. Integrate bodies at 40 Hz, but only answer
  // the expensive tactical question at 10 Hz or immediately after a semantic football event.
  const plannedPlayers =
    isLiveRestartSetup(state) || state.postGoal
      ? state.players
      : tacticalPlanDue
        ? deriveTacticalTargets(state)
        : state.players;
  endPerformanceSpan('tactical_planning', planningSpan);
  const movementSpan = startPerformanceSpan('movement_physics');
  const ordinaryContactInterval = ownsOrdinaryLowBallInterval(state, dt);
  const gaitPrimitive = motorPrimitivesFor(state)?.locomotion;
  const clusterParticipants = multiBodyParticipants(state, dt);
  const cooperativePress =
    state.ball.ownerId && !isRestartSetup(state) && !state.postGoal
      ? deriveCooperativePress(state, state.possessionTeam === 'home' ? 'away' : 'home')
      : null;
  state.players = plannedPlayers.map((player) => {
    if (!canParticipatePhysically(player)) return { ...player, velocity: { x: 0, y: 0 } };
    const earlyReception =
      ordinaryContactInterval && !state.ball.ownerId
        ? economicalReceptionMovement(state, player)
        : undefined;
    const localReception = localReceptionMode ? locallyObservedReception(state, player) : undefined;
    const localRecovery =
      !localReception &&
      state.defensiveChallenge?.actorId !== player.id &&
      state.ballCarrierIntent?.actorId !== player.id &&
      state.playerMovementIntent?.actorId !== player.id &&
      !isHumanControlled(state, player.id) &&
      state.ball.ownerId !== player.id
        ? locallyObservedRecovery(state, player)
        : undefined;
    const movementState: TacticalMatchState =
      localReceptionMode || earlyReception ? { ...state } : state;
    if (localReceptionMode || earlyReception) delete movementState.receptionPreparation;
    const recoveringOwnTouch =
      state.experimentalBallRecovery === true &&
      !isRestartSetup(state) &&
      !state.postGoal &&
      !state.ball.travelKind &&
      !state.ball.shot &&
      (!state.ball.ownerId || state.ball.ownerId === player.id) &&
      state.ball.lastTouchPlayerId === player.id &&
      (state.ballCarrierIntent?.actorId === player.id ||
        state.pendingPossessionLoss?.actorId === player.id) &&
      state.playerMovementIntent?.actorId !== player.id &&
      (!isHumanControlled(state, player.id) || state.ballCarrierIntent?.humanSelected === true);
    if (recoveringOwnTouch)
      player = { ...player, ballMotorObservation: observeBallMotorState(state, player) };
    else if (earlyReception)
      player = { ...player, ballMotorObservation: earlyReception.observation };
    else if (localReceptionMode && (localReception || localRecovery)) {
      player = { ...player, ballMotorObservation: (localReception ?? localRecovery)!.observation };
    } else if (
      player.ballMotorObservation &&
      (localReceptionMode ||
        !(
          state.experimentalReceiverAnticipation &&
          state.receptionPreparation?.actorId === player.id
        ))
    ) {
      const { ballMotorObservation: _oldObservation, ...withoutObservation } = player;
      void _oldObservation;
      player = withoutObservation;
    }
    let movementTarget = player.target;
    if (state.ballCarrierIntent?.actorId === player.id) {
      const execution = deriveCarryExecution(state, player, state.ballCarrierIntent);
      const changed = execution.mode !== state.ballCarrierIntent.executionMode;
      state.ballCarrierIntent = {
        ...state.ballCarrierIntent,
        executionMode: execution.mode,
        modeSince: changed ? state.time : state.ballCarrierIntent.modeSince,
        localTarget: execution.localTarget,
        touchDistance: execution.touchDistance,
        pursuingBall: execution.pursuingBall,
      };
      movementTarget = execution.localTarget;
      // The exposed target remains the committed human destination. Only locomotion consumes the
      // short-lived bypass waypoint.
      player = { ...player, target: state.ballCarrierIntent.target };
    }
    if (state.playerMovementIntent?.actorId === player.id) {
      player = { ...player, target: state.playerMovementIntent.target };
      movementTarget = player.target;
    }
    if (state.defensiveChallenge?.actorId === player.id) {
      player = { ...player, target: state.defensiveChallenge.target };
      movementTarget = player.target;
    }
    const receptionContactTarget = localReceptionMode
      ? localReception
        ? localReceptionMovementTarget(state, player, localReception)
        : undefined
      : receptionMovementContactTarget(state, player);
    if (
      !localReceptionMode &&
      state.receptionPreparation?.actorId === player.id &&
      receptionContactTarget &&
      player.spatialMovement?.kind !== 'aerial_challenge' &&
      state.time >= state.receptionPreparation!.awarenessAt
    ) {
      const preparation = state.receptionPreparation;
      const contactTarget = receptionContactTarget;
      // Meet the forecast ball, then preserve momentum at actual reception. Advancing a runner's
      // target three metres past the meeting point each tick made reachable lead balls miss him.
      // A prepared directional contact can overlap acceleration. The meeting remains on
      // the flight; a small continuation target prevents braking at the earliest contact.
      const continuation = preparation.continuation;
      const remaining = distance(player.position, contactTarget);
      const target =
        preparation.meetingPlan && state.experimentalReceiverSynchronisation
          ? receptionContactTarget
          : !preparation.runOn &&
              continuation &&
              remaining < 2.5 &&
              state.time < continuation.expiresAt &&
              (state.ball.height ?? 0) <= 0.65 &&
              preparation.expectedArrivalTime - state.time <= 0.35
            ? clampPitchPoint({
                x:
                  contactTarget.x +
                  ((continuation.target.x - contactTarget.x) /
                    Math.max(1, distance(contactTarget, continuation.target))) *
                    2,
                y:
                  contactTarget.y +
                  ((continuation.target.y - contactTarget.y) /
                    Math.max(1, distance(contactTarget, continuation.target))) *
                    2,
              })
            : contactTarget;
      player = { ...player, target };
    }
    if (!localReceptionMode && state.receptionPreparation?.actorId === player.id)
      movementTarget = player.target;
    if (state.restart?.phase === 'setup') return { ...player, velocity: { x: 0, y: 0 } };
    if (
      state.keeperIntervention?.keeperId === player.id &&
      state.keeperIntervention.intention !== 'stay'
    )
      player = { ...player, target: { ...state.keeperIntervention.target } };
    if (state.keeperIntervention?.keeperId === player.id) movementTarget = player.target;
    if (
      !isRestartSetup(state) &&
      !state.postGoal &&
      state.ball.ownerId === player.id &&
      state.ballCarrierIntent?.actorId !== player.id &&
      state.playerMovementIntent?.actorId !== player.id
    ) {
      // Preparation has bounded canonical footwork; a moving tactical block must still never
      // walk possession across the pitch without a committed carry or movement intention.
      movementTarget =
        state.onBallPreparation?.actorId === player.id
          ? (state.onBallPreparation.micro?.localTarget ?? player.position)
          : player.position;
      // Scanning around an old reception origin can strand a stationary ball just
      // outside both feet while it remains inside the control envelope. Recover
      // contact by ordinary local body movement before any kick can be eligible.
      const feet = playerContactGeometry(player);
      if (
        Math.min(distance(feet.leftFoot, state.ball), distance(feet.rightFoot, state.ball)) >
          feet.footReach &&
        distance(player.position, state.ball) <= 2.05 &&
        (state.ball.height ?? 0) <= 0.65
      ) {
        const metres = distance(player.position, state.ball);
        const step = Math.max(0, metres - 0.45) / Math.max(0.01, metres);
        movementTarget = clampPitchPoint({
          x: player.position.x + (state.ball.x - player.position.x) * step,
          y: player.position.y + (state.ball.y - player.position.y) * step,
        });
      }
    } else if (
      !isRestartSetup(state) &&
      !state.postGoal &&
      (state.nearestChallengerId === player.id || cooperativePress?.primaryId === player.id) &&
      state.ball.ownerId &&
      distance(player.position, state.ball) <= 18 &&
      state.defensiveChallenge?.actorId !== player.id &&
      state.playerMovementIntent?.actorId !== player.id &&
      !(
        player.spatialMovement?.kind === 'track_depth' && player.spatialMovement.until >= state.time
      )
    ) {
      const pressureSpan = startPerformanceSpan('pressure_decision');
      movementTarget =
        derivePressingPlan(state, player.id, cooperativePress ?? null)?.target ?? movementTarget;
      endPerformanceSpan('pressure_decision', pressureSpan);
    }
    if (usesStateValue(state) && state.decisionAblation !== 'movement')
      movementTarget = authoritativeMovementTarget(movementState, player, movementTarget);
    if (
      recoveringOwnTouch &&
      (distance(player.position, state.ball) > 0.8 || !state.ball.ownerId)
    ) {
      const recovery = planBallOrientedMovement(
        player,
        player.ballMotorObservation,
        state.time,
        state.ballCarrierIntent?.actorId === player.id
          ? state.ballCarrierIntent.target
          : player.target,
        'retain',
        motorContactReadyAt(state, player.id),
      );
      if (recovery.nextContact) movementTarget = recovery.movementTarget;
    }
    const patternTarget =
      transitionRunTarget(state, player) ??
      boundedPatternTarget(state, player) ??
      receivingPositionTarget(state, player);
    if (
      state.experimentalTransitionIntelligence &&
      player.transitionMark &&
      !state.restart &&
      !state.postGoal &&
      !recoveringOwnTouch &&
      state.defensiveChallenge?.actorId !== player.id &&
      state.playerMovementIntent?.actorId !== player.id &&
      (localReceptionMode ? !localReception : state.receptionPreparation?.actorId !== player.id) &&
      state.ball.ownerId !== player.id &&
      !(state.playerAgencyEnabled !== false && state.controlledFootballerId === player.id)
    )
      movementTarget = player.transitionMark.target;
    if (
      patternTarget &&
      state.playerMovementIntent?.actorId !== player.id &&
      (localReceptionMode ? !localReception : state.receptionPreparation?.actorId !== player.id) &&
      !recoveringOwnTouch &&
      state.defensiveChallenge?.actorId !== player.id &&
      !(state.playerAgencyEnabled !== false && player.id === state.controlledFootballerId)
    ) {
      movementTarget = patternTarget;
      player = { ...player, target: patternTarget };
    }
    // Final acting boundary: tactical/role/aerial/authority proposals cannot reintroduce
    // hidden ball geometry after the bounded sensory interface has withheld it.
    const boundedMotor =
      state.experimentalBoundedBallFlightBelief &&
      !state.restart &&
      !state.postGoal &&
      state.playerMovementIntent?.actorId !== player.id &&
      !(state.playerAgencyEnabled !== false && state.controlledFootballerId === player.id) &&
      ((isMatchGoalkeeper(player) && state.ball.ownerId !== player.id) ||
        ((localReceptionMode
          ? Boolean(localReception || localRecovery)
          : state.receptionPreparation?.actorId === player.id) &&
          state.ball.ownerId !== player.id));
    const keeperCommand =
      boundedMotor && isMatchGoalkeeper(player) ? boundedKeeperCommand(state, player) : undefined;
    if (boundedMotor) {
      movementTarget = boundedMovementTarget(
        movementState,
        player,
        receptionContactTarget ?? localRecovery?.movement.movementTarget,
        keeperCommand?.target,
      );
      if (
        state.boundedReceiverRecovery === 'hold-local-v1' &&
        state.receptionPreparation?.actorId === player.id &&
        !state.ball.ownerId &&
        !(receptionContactTarget ?? localRecovery?.movement.movementTarget)
      )
        noteExecution(
          state,
          'receiver-recovery',
          'matchSimulation.boundedMovementTarget:hold-local',
        );
      player = { ...player, target: movementTarget };
    }
    const prospectiveMotor = Boolean(
      state.prospectiveMovement &&
        patternTarget &&
        movementTarget === patternTarget &&
        state.activePerceptionRuntime?.positions[player.id]?.prospective,
    );
    const locomotion = prospectiveMotor
      ? {
          intensity: 'run' as const,
          reason: 'support_run' as const,
          targetSpeed: deriveMovementCapability(player).runSpeed,
        }
      : boundedMotor && localRecovery
        ? projectLocomotion(
            movementState,
            player,
            movementTarget,
            cooperativePress ?? null,
            localRecovery.movement,
          )
        : boundedMotor
          ? {
              intensity: 'run' as const,
              reason: 'receive_pass' as const,
              targetSpeed: keeperCommand
                ? 3.6 + player.profile.attributes.agility * 0.035
                : deriveMovementCapability(player).runSpeed,
            }
          : projectLocomotion(
              movementState,
              player,
              movementTarget,
              cooperativePress ?? null,
              localRecovery?.movement,
            );
    const preparing =
      state.onBallPreparation?.actorId === player.id &&
      state.ball.ownerId === player.id &&
      state.ballCarrierIntent?.actorId !== player.id &&
      state.playerMovementIntent?.actorId !== player.id;
    const observedIncoming =
      state.experimentalReceiverAnticipation &&
      !earlyReception &&
      (localReceptionMode
        ? Boolean(localReception || localRecovery)
        : state.receptionPreparation?.actorId === player.id)
        ? player.ballMotorObservation?.ball
        : undefined;
    const meeting =
      !localReceptionMode &&
      state.experimentalReceiverSynchronisation &&
      state.experimentalReceiverAnticipation &&
      state.receptionPreparation?.actorId === player.id &&
      receptionContactTarget
        ? state.receptionPreparation!.meetingPlan
        : undefined;
    const boundedFlight = boundedMotor ? observedFlight(state, player) : undefined;
    if (earlyReception) {
      movementTarget = authoritativeMovementTarget(
        movementState,
        player,
        movementTarget,
        earlyReception.target,
      );
      player = { ...player, target: movementTarget };
    }
    const preparingEarly = earlyReception && movementTarget === earlyReception.target;
    const desiredFacingAngle = preparingEarly
      ? earlyReception.speed === 0
        ? player.facingAngle
        : angleForVector({
            x: movementTarget.x - player.position.x,
            y: movementTarget.y - player.position.y,
          })
      : prospectiveMotor
        ? angleForVector({
            x: movementTarget.x - player.position.x,
            y: movementTarget.y - player.position.y,
          })
        : keeperCommand
          ? keeperCommand.facing
          : boundedMotor && !observedIncoming
            ? boundedFlight
              ? angleForVector({
                  x: boundedFlight.position.x - player.position.x,
                  y: boundedFlight.position.y - player.position.y,
                })
              : player.facingAngle
            : meeting?.incomingVelocity && meeting.contactAt !== null
              ? receptionPlanFacing(
                  player,
                  movementTarget,
                  meeting.incomingVelocity,
                  meeting.contactAt - state.time,
                )
              : observedIncoming
                ? angleForVector({
                    x: -observedIncoming.velocity.x,
                    y: -observedIncoming.velocity.y,
                  })
                : preparing
                  ? (state.onBallPreparation?.micro?.orientationTarget ??
                    deriveOrientationTarget(movementState, player))
                  : deriveOrientationTarget(movementState, player);
    const recovery = player.challengeRecovery;
    const balance =
      recovery && state.time < recovery.until
        ? 1 -
          recovery.load *
            Math.max(
              0,
              (recovery.until - state.time) / Math.max(0.025, recovery.until - recovery.startedAt),
            )
        : 1;
    const receivingMomentum = Boolean(
      state.onBallPreparation?.actorId === player.id &&
        state.onBallPreparation.continuation &&
        state.time < state.onBallPreparation.continuation.until,
    );
    const structural =
      !preparing &&
      ['structural_adjustment', 'maintain_shape', 'support_run'].includes(locomotion.reason);
    if (receptionTraceEnabled())
      traceReception('matchSimulation.integrateCanonicalMovement', state.time, player.id, {
        target: movementTarget,
        targetSpeed: preparingEarly ? earlyReception.speed : locomotion.targetSpeed,
        reason: locomotion.reason,
        earlyTarget: earlyReception?.target,
        earlyTargetSelected: Boolean(preparingEarly),
        desiredFacingAngle,
      });
    const {
      facingAngle,
      movementMode,
      capability,
      previousSpeed,
      velocity,
      plantBalance,
      verticalJump,
      articulatedMotor,
    } = integrateCanonicalMovement(player, {
      target: movementTarget,
      targetSpeed: preparingEarly ? earlyReception.speed : locomotion.targetSpeed,
      desiredFacingAngle,
      dt,
      balance,
      structural,
      receivingMomentum,
      groundedRecovery: state.experimentalDynamicBalance === GROUNDED_RECOVERY_BALANCE,
    });
    const stopped = isLiveRestartSetup(state) || Boolean(state.postGoal);
    const movementBounds = (point: { x: number; y: number }) =>
      stopped
        ? { x: Math.max(-8, Math.min(113, point.x)), y: Math.max(-8, Math.min(76, point.y)) }
        : clampPitchPoint(point);
    const integratedPosition = movementBounds({
      x: player.position.x + velocity.x * dt,
      y: player.position.y + velocity.y * dt,
    });
    if (clusterParticipants.has(player.id) && supportedUprightPair(player, player, true)) {
      integratedPosition.x = player.position.x + velocity.x * dt;
      integratedPosition.y = player.position.y + velocity.y * dt;
    }
    // A legally positioned penalty keeper starts on the goal line. Preserve that boundary
    // through integration instead of snapping the body 0.4 m inward on the first live tick.
    const retrievingStoppedBall =
      isLiveRestartSetup(state) &&
      state.restart?.retrieval?.playerId === player.id &&
      (state.restart.retrieval.stage === 'approach' ||
        state.restart.retrieval.stage === 'transport');
    if (
      isMatchGoalkeeper(player) &&
      !retrievingStoppedBall &&
      !clusterParticipants.has(player.id)
    ) {
      // A keeper who fetched a scored ball behind the line must hand it over and return
      // through ordinary locomotion. Changing retrieval roles must never snap that body.
      const minimumX = stopped ? Math.min(0, player.position.x) : 0;
      const maximumX = stopped ? Math.max(105, player.position.x) : 105;
      integratedPosition.x = Math.max(
        minimumX,
        Math.min(maximumX, player.position.x + velocity.x * dt),
      );
    }
    let next = integratedPosition;
    const close = state.players.filter(
      // Reject distant bodies before the exact circular contact check. Keep candidate
      // order and the original distance predicate for every possible separation.
      (p) =>
        p.id !== player.id &&
        Math.abs(p.position.x - next.x) < (player.lowerBodyPose && p.lowerBodyPose ? 1.4 : 1.15) &&
        Math.abs(p.position.y - next.y) < (player.lowerBodyPose && p.lowerBodyPose ? 1.4 : 1.15) &&
        distance(p.position, next) < (player.lowerBodyPose && p.lowerBodyPose ? 1.4 : 1.15),
    );
    for (const other of close) {
      if (clusterParticipants.has(player.id) && supportedUprightPair(player, player, true))
        // The shared upright motor chord must survive every post-motor personal-
        // space write, including avoidance of an unsupported keeper/aerial body.
        continue;
      // The selected pair's solid torso contact belongs to the shared event interval.
      // Do not geometrically stop one body before the two-body impulse can be found.
      if (
        state.experimentalPlayerBodyImpulse &&
        state.defensiveChallenge?.physicalAttempt &&
        [player.id, other.id].every((id) =>
          [state.defensiveChallenge!.actorId, state.defensiveChallenge!.opponentId].includes(id),
        ) &&
        supportedUprightPair(
          player,
          other,
          state.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1',
        ) &&
        (Math.hypot(player.position.x - other.position.x, player.position.y - other.position.y) >=
          0.68 - 1e-8 ||
          state.continuousPlayerContacts?.some(
            (c) => c.participants.includes(player.id) && c.participants.includes(other.id),
          ))
      )
        continue;
      if (player.lowerBodyPose && other.lowerBodyPose) {
        next = movementBounds(
          constrainCompliantBodyStep({ ...player, facingAngle }, next, other, dt),
        );
        continue;
      }
      const ox = next.x - other.position.x,
        oy = next.y - other.position.y,
        od = Math.max(0.1, Math.hypot(ox, oy));
      // Body separation is a small constraint correction, not an extra 4.8 m/s motor whose
      // artificial velocity feeds the following tick or whose jitter earns running distance.
      const separation = Math.min(Math.max(0, 1.15 - od), 0.65 * dt);
      next = movementBounds({
        x: next.x + (ox / od) * separation,
        y: next.y + (oy / od) * separation,
      });
    }
    const samples = player.samples + 1;
    const travelled = distance(player.position, integratedPosition);
    const actualVelocity = {
      x: (integratedPosition.x - player.position.x) / dt,
      y: (integratedPosition.y - player.position.y) / dt,
    };
    const speed = Math.hypot(actualVelocity.x, actualVelocity.y);
    const actualSpeed = travelled / dt;
    const turnRadians =
      previousSpeed > 0.1 && actualSpeed > 0.1
        ? Math.acos(
            Math.max(
              -1,
              Math.min(
                1,
                (player.velocity.x * actualVelocity.x + player.velocity.y * actualVelocity.y) /
                  Math.max(0.001, previousSpeed * speed),
              ),
            ),
          )
        : 0;
    const previousTelemetry = player.locomotionTelemetry ?? {
      distanceTotal: 0,
      distanceWalk: 0,
      distanceJog: 0,
      distanceRun: 0,
      distanceSprint: 0,
      sprintSeconds: 0,
      sprintBursts: 0,
      maxSpeed: 0,
    };
    const athleteMaximumSpeed = capability.maximumSprintSpeed;
    const speedRatio = speed / athleteMaximumSpeed;
    const sprint = projectSprintEpisode(player, speedRatio, state.time, dt);
    const actualSprinting = sprint.actualSprinting;
    const distanceKey = (
      {
        walk: 'distanceWalk',
        jog: 'distanceJog',
        run: 'distanceRun',
        sprint: 'distanceSprint',
      } as const
    )[actualSprinting ? 'sprint' : speed < 2.2 ? 'walk' : speed < 4.2 ? 'jog' : 'run'];
    const movingPlayer = withoutPreviousSprintEpisode(player);
    const reachFrozen =
      state.pendingStrike?.actorId === player.id ||
      state.defensiveChallenge?.actorId === player.id ||
      state.recoveringFeet?.some((f) => f.actorId === player.id);
    const reachTarget =
      state.experimentalPlayerBodyImpulse === 'upright-cluster-dev-v1'
        ? reachFrozen
          ? undefined
          : ordinaryContactInterval &&
              (!state.ball.ownerId || state.ball.ownerId === player.id) &&
              distance(player.position, state.ball) < 0.82 &&
              state.time >= motorContactReadyAt(state, player.id)
            ? { x: state.ball.x, y: state.ball.y }
            : null
        : undefined;
    const lowerBodyPose = advanceLowerBodyPose(player, dt, reachTarget);
    const movedPlayer: MatchPlayerState = {
      ...movingPlayer,
      ...(player.articulatedStance
        ? {
            articulatedStance: advanceArticulatedStance(
              player,
              {
                ...player,
                position: next,
                velocity: actualVelocity,
                facingAngle,
                ...(lowerBodyPose ? { lowerBodyPose } : {}),
                ...(verticalJump ? { verticalJump } : {}),
              },
              dt,
              activeArticulatedFoot(state, player.id),
              articulatedMotor?.angularVelocity,
              gaitPrimitive,
            ),
          }
        : {}),
      ...(lowerBodyPose ? { lowerBodyPose } : {}),
      plantBalance,
      ...(verticalJump ? { verticalJump } : {}),
      fitness: advanceMatchFitness(player, {
        dt,
        distance: travelled,
        speed: actualSpeed,
        previousSpeed,
        turnRadians,
        sprinting: actualSprinting && actualSpeed > 0.1,
        sprintBurst: sprint.countBurst,
        pressing: locomotion.reason === 'press_commit',
      }),
      position: next,
      velocity: actualVelocity,
      facingAngle,
      desiredFacingAngle,
      movementMode,
      turnRate: Math.abs(normalizeAngle(facingAngle - player.facingAngle)) / dt,
      locomotionIntensity: locomotion.intensity,
      locomotionReason: locomotion.reason,
      targetSpeed: locomotion.targetSpeed,
      locomotionTelemetry: {
        ...previousTelemetry,
        distanceTotal: previousTelemetry.distanceTotal + travelled,
        [distanceKey]: (previousTelemetry[distanceKey] ?? 0) + (actualSprinting ? 0 : travelled),
        distanceSprint: previousTelemetry.distanceSprint + (actualSprinting ? travelled : 0),
        sprintSeconds: previousTelemetry.sprintSeconds + (actualSprinting ? dt : 0),
        sprintBursts: previousTelemetry.sprintBursts + (sprint.countBurst ? 1 : 0),
        maxSpeed: Math.max(previousTelemetry.maxSpeed, speed),
      },
      ...(sprint.sprintStartedAt !== undefined ? { sprintStartedAt: sprint.sprintStartedAt } : {}),
      ...(sprint.sprintRecoveryStartedAt !== undefined
        ? { sprintRecoveryStartedAt: sprint.sprintRecoveryStartedAt }
        : {}),
      sprintBurstCounted: sprint.sprintBurstCounted,
      samples,
      meanPosition: {
        x: (player.meanPosition.x * player.samples + next.x) / samples,
        y: (player.meanPosition.y * player.samples + next.y) / samples,
      },
    };
    return state.experimentalDynamicBalance
      ? advanceDynamicBalance(state, player, movedPlayer, dt)
      : movedPlayer;
  });
  endPerformanceSpan('movement_physics', movementSpan);
  if (state.experimentalArticulatedBody) {
    for (const player of state.players) {
      try {
        deriveLowerBodyGeometry(player);
      } catch {
        return {
          ...input,
          safetyHalt: {
            ...haltEvidence(
              state,
              'physical_contact',
              'unreachable_articulated_stance',
              input.time,
            ),
            actorIds: [player.id],
          },
        };
      }
    }
  }
  if (
    ownsMultiBodyInterval(input, dt) &&
    !ordinaryContactInterval &&
    !state.pendingStrike &&
    !state.defensiveChallenge?.physicalAttempt
  ) {
    state = advancePendingStrikeInterval(input, state, dt, {
      ordinary: false,
      bodyOnly: true,
      boundary: (s) => s,
      control: (s) => s,
      body: (s) => s,
    });
  }
  if (!(state.experimentalPlayerBodyImpulse && state.defensiveChallenge?.physicalAttempt))
    state = advanceMatchInjuries(input, state);
  state = processInjuryAssessment(state);
  if (state.injuryAssessment) return state;
  const ballSpan = startPerformanceSpan('ball_physics');
  try {
    if (state.postGoal) return advancePostGoalReaction(state, dt);
    if (isLiveRestartSetup(state)) {
      state = advanceRestartPlacement(state, dt);
      const restart = state.restart!;
      if (
        !restart.selectedAction &&
        restart.readiness?.legalReady &&
        !requiresHumanRestart(state, restart.takerId)
      ) {
        const choice = chooseRestartAction(state);
        if (choice) state = resolveMatchAction(state, choice, 'autonomous_npc');
      }
      if (canExecutePreparedRestart(state)) {
        const ready = state.restart!;
        const prepared = {
          ...state,
          ball: { ...state.ball, ownerId: ready.takerId },
          restart: { ...ready, executing: true },
        };
        const executed = resolveMatchAction(prepared, ready.selectedAction!, ready.selectedSource);
        if (executed.decisionIndex > state.decisionIndex)
          return advanceRestartWallResponses(executed);
      }
      return state;
    }
    state = advanceRestartWallResponses(state);
    if (state.goalCompletionUntil !== undefined) {
      const velocity = state.ball.velocity ?? { x: 0, y: 0 };
      state.ball = {
        ...state.ball,
        x: state.ball.x + velocity.x * dt,
        y: state.ball.y + velocity.y * dt,
        velocity: { x: velocity.x * 0.94, y: velocity.y * 0.94 },
      };
    } else if (
      ordinaryContactInterval ||
      state.pendingStrike ||
      (state.experimentalContactTimeline === 'standing-contact-dev-v1' &&
        state.defensiveChallenge?.physicalAttempt)
    ) {
      state = advancePendingStrikeInterval(input, state, dt, {
        ordinary: ordinaryContactInterval,
        boundary: applyBoundaryRestart,
        challenge: (contact, diagnostic) =>
          diagnostic.outcome === 'foul' ? applyChallengeInfringement(contact, diagnostic) : contact,
        control: (contact, actorId, collision) =>
          changePossession(
            contact,
            actorId,
            contact.players.find((p) => p.id === actorId)?.team === contact.possessionTeam
              ? 'claim'
              : physicalAcquisitionCause(contact),
            true,
            contact.experimentalReceptionPreparation
              ? {
                  collision,
                  evidence: {
                    ...(input.liveBallFlightRuntime && {
                      liveBallFlightRuntime: input.liveBallFlightRuntime,
                    }),
                    ...(input.activePerceptionRuntime && {
                      activePerceptionRuntime: input.activePerceptionRuntime,
                    }),
                  },
                }
              : undefined,
          ),
        body: (contact, actorId) =>
          isOffsideOffence(contact.offsideSnapshot, actorId)
            ? awardOffsideRestart(contact, actorId, contact.ball)
            : contact.ball.travelKind
              ? recordPassDeflection(applyIncomingContact(contact, actorId), actorId, {
                  x: contact.ball.x,
                  y: contact.ball.y,
                })
              : applyIncomingContact(contact, actorId),
      });
      // The shared consumer also owns the historical delivery's terminal state.
      // A ball at physical rest is recoverable ground play, not an eternal
      // incoming throw/pass aimed at its obsolete receiving point.
      if (
        ordinaryContactInterval &&
        !state.safetyHalt &&
        state.ball.travelKind &&
        !state.ball.ownerId &&
        !state.ball.airborne &&
        (state.ball.height ?? BALL_RADIUS) <= BALL_RADIUS + 1e-8 &&
        Math.hypot(
          state.ball.velocity?.x ?? 0,
          state.ball.velocity?.y ?? 0,
          state.ball.velocity?.z ?? 0,
        ) === 0
      )
        state = finishUnclaimedDelivery(state);
    } else if (
      state.ball.travelKind &&
      state.ball.from &&
      state.ball.target &&
      state.ball.velocity
    ) {
      // Project from the start of this integration segment. After integration the ball may already
      state = recordExecution(
        state,
        'fallback-delivery',
        'matchSimulation.historical-labelled-delivery',
      );
      // be beyond the keeper plane, which used to remove the keeper from the CCD candidate set and
      // let the later goal-plane event win.
      const goalkeeperProjectionAtSegmentStart = state.ball.shot
        ? projectGoalkeeperIntervention(state)
        : undefined;
      const previous: FlightPoint = {
        x: state.ball.x,
        y: state.ball.y,
        z: state.ball.height ?? 0,
      };
      const elapsed = (state.ball.flightTime ?? 0) + dt,
        previousDistance = state.ball.distanceTravelled ?? 0;
      const integrated = integrateBallFlight(
        {
          position: previous,
          velocity: {
            x: state.ball.velocity?.x ?? 0,
            y: state.ball.velocity?.y ?? 0,
            z: state.ball.velocity?.z ?? 0,
          },
          airborne: state.ball.airborne ?? false,
          bounceCount: state.ball.bounceCount ?? 0,
          ...(state.ball.spin ? { spin: state.ball.spin } : {}),
        },
        dt,
        state.ballEnvironment,
      );
      const next: FlightPoint = integrated.position;
      const nextHeight = next.z;
      if (
        state.experimentalBodyContacts &&
        !state.ball.shot &&
        Math.max(previous.z, next.z) > 0.65
      ) {
        const body = advanceExperimentalBodyReception(
          state,
          input.players,
          {
            position: previous,
            velocity: {
              x: state.ball.velocity!.x,
              y: state.ball.velocity!.y,
              z: state.ball.velocity!.z ?? 0,
            },
            spin: state.ball.spin ?? { x: 0, y: 0, z: 0 },
            airborne: state.ball.airborne ?? false,
            bounceCount: state.ball.bounceCount ?? 0,
          },
          dt,
        );
        if (body && !body.contact) state = body.state;
        if (body?.contact) {
          const crossing = findPitchBoundaryCrossing(previous, next);
          const fraction = (body.contact.at - (state.time - dt)) / dt;
          if (!crossing || fraction < crossing.segmentFraction) {
            if (isOffsideOffence(state.offsideSnapshot, body.contact.playerId))
              return awardOffsideRestart(state, body.contact.playerId, body.contact.point);
            const afterContactCrossing = findPitchBoundaryCrossing(
              body.contact.point,
              body.state.ball,
            );
            if (afterContactCrossing)
              return applyBoundaryRestart(
                body.state,
                afterContactCrossing,
                body.contact.point,
                dt * (1 - fraction),
              );
            return body.state;
          }
        }
      }
      if (!state.ball.shot && integrated.bounceCount > (state.ball.bounceCount ?? 0))
        // A delivery which reaches grass unclaimed has an aerial outcome, but no player touch.
        state = { ...state, lastAerialResult: 'loose_ball', aerialContestantIds: [] };
      if (!state.ball.shot) {
        const crossing = findPitchBoundaryCrossing(previous, next);
        const contact =
          Math.min(previous.z, nextHeight) <= 0.65
            ? resolveContinuousGroundPassClaim(state, previous, next)
            : undefined;
        if (contact && (!crossing || contact.segmentFraction < crossing.segmentFraction)) {
          const contactingPlayer = state.players.find((player) => player.id === contact.playerId)!;
          if (
            state.prospectiveMovement === 'observed-ball-contact-dev-v1' &&
            !isMatchGoalkeeper(contactingPlayer)
          )
            return resolveFiniteGroundClaim(
              state,
              contact,
              previous.z + (next.z - previous.z) * contact.segmentFraction,
              integrated,
            );
          state = applyIncomingContact(state, contact.playerId!);
          if (contact.cause !== 'interception') {
            const finish = tryIncomingFinish(
              {
                ...state,
                ball: {
                  ...state.ball,
                  ...contact.landingPosition,
                  height: previous.z + (next.z - previous.z) * contact.segmentFraction,
                },
              },
              contact.playerId!,
            );
            if (finish) return finish;
          }
          if (contact.cause !== 'interception')
            return changePossession(
              {
                ...state,
                ball: {
                  ...state.ball,
                  ...contact.landingPosition,
                  height: previous.z + (next.z - previous.z) * contact.segmentFraction,
                  velocity: { ...integrated.velocity },
                  lastTouchPlayerId: contact.playerId!,
                },
              },
              contact.playerId!,
              contact.cause,
            );
          // Geometry grants a contact, not ownership. Technique and composure decide whether that
          // contact is controlled; an unsuccessful control creates one new loose-ball episode.
          const attributes = contactingPlayer.profile.attributes;
          const controlQuality =
            (attributes.positioning +
              attributes.gameReading +
              attributes.technique +
              attributes.composure) /
            400;
          const rng = RandomGenerator.fromSeed(
            `${state.seed}:interception-contact:${state.ballEpisode ?? 0}:${contactingPlayer.id}`,
          );
          // A stretching edge contact should usually alter the pass, not magically secure it.
          // Early, square access through the centre of the envelope still rewards anticipation.
          const cleanControlChance = 0.12 + controlQuality * 0.4 + contact.contactMargin * 0.25;
          if (rng.float() < cleanControlChance)
            return changePossession(
              {
                ...state,
                ball: { ...contact.landingPosition, lastTouchPlayerId: contact.playerId! },
              },
              contact.playerId!,
              'interception',
            );
          const incoming = state.ball.velocity ?? { x: 0, y: 0 };
          return makeLoose(
            {
              ...recordPassDeflection(state, contact.playerId!, contact.landingPosition),
              ball: { ...contact.landingPosition, lastTouchPlayerId: contact.playerId! },
            },
            { x: -incoming.x * 0.22, y: incoming.y * 0.35 + (rng.float() - 0.5) * 3 },
          );
        }
        // Low airborne cut-backs/half-volleys sit above the ground-claim envelope but below the
        // aerial duel. Use the same real ball segment, rather than moving the ball to its target.
        if (state.ball.airborne) {
          const dx = next.x - previous.x,
            dy = next.y - previous.y;
          const segmentLengthSquared = dx * dx + dy * dy;
          const contacts = state.players
            // The outgoing launch still overlaps its kicker's reach volume. As with
            // ground CCD, that overlap is not an incoming reception by the same foot.
            // A later loose-ball recovery remains available through acquisition.
            .filter(
              (player) =>
                player.id !== state.currentActorId && canContactAfterThrowIn(state, player.id),
            )
            .map((player) => {
              const fraction =
                segmentLengthSquared > 0
                  ? Math.max(
                      0,
                      Math.min(
                        1,
                        ((player.position.x - previous.x) * dx +
                          (player.position.y - previous.y) * dy) /
                          segmentLengthSquared,
                      ),
                    )
                  : 0;
              const point = { x: previous.x + dx * fraction, y: previous.y + dy * fraction };
              const height = previous.z + (next.z - previous.z) * fraction;
              return { player, fraction, point, height, metres: distance(player.position, point) };
            })
            .filter(
              (candidate) =>
                candidate.height > 0.2 &&
                candidate.height < 0.65 &&
                candidate.metres <= 1.05 &&
                (!crossing || candidate.fraction < crossing.segmentFraction),
            )
            .sort(
              (a, b) =>
                a.fraction - b.fraction ||
                a.metres - b.metres ||
                a.player.id.localeCompare(b.player.id),
            );
          for (const candidate of contacts) {
            const finish = tryIncomingFinish(
              { ...state, ball: { ...state.ball, ...candidate.point, height: candidate.height } },
              candidate.player.id,
            );
            if (finish) return finish;
          }
        }
        if (crossing)
          return applyBoundaryRestart(
            {
              ...state,
              ball: {
                ...state.ball,
                x: next.x,
                y: next.y,
                height: next.z,
                velocity: integrated.velocity,
                airborne: integrated.airborne,
                bounceCount: integrated.bounceCount,
                ...(integrated.spin ? { spin: integrated.spin } : {}),
              },
            },
            crossing,
            previous,
            dt,
          );
      }
      state.ball = {
        ...state.ball,
        x: next.x,
        y: next.y,
        flightTime: elapsed,
        distanceTravelled:
          previousDistance +
          Math.hypot(next.x - previous.x, next.y - previous.y, next.z - previous.z),
        height: nextHeight,
        velocity: integrated.velocity,
        airborne: integrated.airborne,
        bounceCount: integrated.bounceCount,
        ...(integrated.spin ? { spin: integrated.spin } : {}),
      };
      if (state.ball.shot) {
        const shot = state.ball.shot;
        const shooter = findMatchParticipant(state, shot.shooterId)!;
        const candidates: ContactCandidate[] = state.players
          .filter((player) => player.team !== shooter.team && !isMatchGoalkeeper(player))
          .map((defender) =>
            state.restart?.roles[defender.id]?.key.includes('wall')
              ? deriveWallContactCandidate(
                  defender.id,
                  defender.position,
                  defender.profile.heightCm / 100,
                  defender.restartWallResponse?.jumpHeight ?? 0,
                  {
                    x: defender.position.x - defender.velocity.x * dt,
                    y: defender.position.y - defender.velocity.y * dt,
                  },
                  defender.restartWallResponse?.previousJumpHeight ?? 0,
                )
              : {
                  kind: 'defender' as const,
                  playerId: defender.id,
                  centre: { ...defender.position, z: PASSIVE_OUTFIELD_BODY.centreHeight },
                  radius: PASSIVE_OUTFIELD_BODY.radius,
                },
          );
        const keeperProjection = goalkeeperProjectionAtSegmentStart;
        const defendingKeeper = state.players.find(
          (player) => player.team !== shooter.team && isMatchGoalkeeper(player),
        );
        // Reaction controls an active save, never whether a standing body physically exists.
        if (defendingKeeper)
          candidates.push({
            kind: 'goalkeeper',
            playerId: defendingKeeper.id,
            centre: { ...defendingKeeper.position, z: GOALKEEPER_PHYSICS.contactCentreHeight },
            radius: GOALKEEPER_PHYSICS.passiveBodyRadiusMetres,
          });
        if (
          keeperProjection?.reachable &&
          keeperProjection.reactionRemaining === 0 &&
          (!state.experimentalBoundedBallFlightBelief ||
            boundedKeeperCommand(state, keeperProjection.keeper).reactive)
        ) {
          candidates.push({
            kind: 'goalkeeper' as const,
            playerId: keeperProjection.keeper.id,
            centre: {
              ...keeperProjection.keeper.position,
              z: GOALKEEPER_PHYSICS.contactCentreHeight,
            },
            // Locomotion moves the body; this bounded envelope represents body, arms and dive only.
            // Using the movement budget here as well would count the same reach twice.
            radius: GOALKEEPER_PHYSICS.contactReachMetres,
          });
        }
        const found = findFirstBallContact({
          previous,
          next,
          attackingTeam: shooter,
          candidates,
        });
        const crossing = findPitchBoundaryCrossing(previous, next);
        if (crossing && (!found || crossing.segmentFraction < found.segmentFraction))
          return applyBoundaryRestart(
            {
              ...state,
              ball: {
                ...state.ball,
                x: next.x,
                y: next.y,
                height: next.z,
              },
            },
            crossing,
            previous,
            dt,
          );
        if (found) {
          const incoming = {
            x: integrated.velocity.x,
            y: integrated.velocity.y,
            z: integrated.velocity.z,
          };
          const rebound = deterministicRebound(found.kind, incoming, shooter);
          const contact: BallContact = {
            ...found,
            at: state.time - dt + found.segmentFraction * dt,
            preContactSpeed: Math.hypot(incoming.x, incoming.y),
            postContactSpeed:
              found.kind === 'goal_plane' || found.kind === 'out'
                ? Math.hypot(incoming.x, incoming.y)
                : Math.hypot(rebound.x, rebound.y),
          };
          return finishShotContact(state, contact, incoming, keeperProjection);
        }
      }
      const aerialAction = resolveReachableAerialAction(state, dt);
      if (aerialAction) return aerialAction;
      // Ground interceptions are resolved once, by the continuous physical segment above. The old
      // proximity lottery sampled the same defender every 100 ms and caused repeated, non-physical
      // turnover opportunities during a single pass episode.
      if (!state.ball.shot && Math.hypot(integrated.velocity.x, integrated.velocity.y) < 0.25) {
        if (state.ball.airborne || (state.ball.bounceCount ?? 0) > 0) {
          const physical = findAerialContactCandidates(state, dt);
          if (!physical.length) {
            if (state.ball.airborne) return state;
            return finishUnclaimedDelivery({
              ...state,
              lastAerialResult: 'loose_ball',
              aerialContestantIds: [],
            });
          }
          const duel = resolveAerialDuel(state);
          const base = {
            ...state,
            ...(duel.winner
              ? {
                  aerialContactLocks: [
                    ...activeAerialContactLocks(state),
                    ...physical.map(({ player }) => ({
                      playerId: player.id,
                      point: { x: state.ball.x, y: state.ball.y },
                      at: state.time,
                    })),
                  ].slice(-22),
                }
              : {}),
            aerialContestantIds: duel.contestants.map((p) => p.id),
            lastAerialResult: duel.outcome,
            lastAerialContact: {
              id: `${state.seed}:aerial:${state.ballEpisode ?? 0}:${state.time.toFixed(6)}`,
              point: { x: state.ball.x, y: state.ball.y },
              ballHeight: state.ball.height ?? 0,
              candidates: physical.map(({ contact }) => contact),
              contestantIds: duel.contestants.map((p) => p.id),
              challengerIds: duel.challengerIds,
              contactEvidence: duel.contactEvidence,
              ...(duel.winner ? { winnerId: duel.winner.id } : {}),
            },
            ...(state.keeperIntervention
              ? {
                  keeperIntervention: {
                    ...state.keeperIntervention,
                    ...(duel.outcome.startsWith('keeper_')
                      ? {
                          finalOutcome: duel.outcome as
                            | 'keeper_claim'
                            | 'keeper_punch'
                            | 'keeper_miss',
                        }
                      : {}),
                  },
                }
              : {}),
          };
          const offsideContestant = findOffsideContestant(
            base,
            duel.contestants.map((player) => player.id),
          );
          if (offsideContestant)
            return awardOffsideRestart(
              base,
              offsideContestant,
              { x: state.ball.x, y: state.ball.y },
              'challenged_opponent',
            );
          if (duel.outcome === 'keeper_claim' && duel.winner)
            return changePossession(
              { ...base, ball: { ...duel.winner.position } },
              duel.winner.id,
              'claim',
            );
          const priority = secondBallPriority(state, duel.contestants);
          if (duel.outcome === 'keeper_punch')
            return makeLoose(
              {
                ...(duel.winner
                  ? recordPassDeflection(
                      applyIncomingContact(base, duel.winner.id),
                      duel.winner.id,
                      state.ball,
                    )
                  : base),
                ball: {
                  ...state.ball,
                  secondBallPriorityIds: priority,
                  ...(duel.winner ? { lastTouchPlayerId: duel.winner.id } : {}),
                },
              },
              { x: attacksRight(state.possessionTeam, state) ? -7 : 7, y: 2 },
            );
          if (!duel.winner)
            return state.ball.airborne
              ? base
              : finishUnclaimedDelivery({
                  ...base,
                  ball: { ...state.ball, secondBallPriorityIds: priority },
                });
          const winner = duel.winner;
          const finish = tryIncomingFinish(base, winner.id);
          if (finish) return finish;
          const selectedReception =
            state.pendingReceptionIntent?.actorId === winner.id &&
            (state.pendingReceptionIntent.action.type === 'hold' ||
              state.pendingReceptionIntent.action.type === 'carry');
          if (
            selectedReception ||
            (state.ball.height ?? 0) < 1.45 ||
            duel.outcome === 'attacking_header'
          ) {
            if ((state.ball.height ?? 0) > 1.45) return base;
            return changePossession(base, winner.id, 'claim');
          }
          const target =
            duel.outcome === 'clearance_header'
              ? clampPitchPoint({
                  x: winner.position.x + (attacksRight(winner) ? 20 : -20),
                  y: winner.position.y + (winner.position.y < 34 ? 8 : -8),
                })
              : clampPitchPoint({
                  x: winner.position.x + (attacksRight(winner) ? 9 : -9),
                  y: winner.position.y,
                });
          return resolveMatchAction(
            {
              ...prepareIncomingHeaderDelivery(base, winner.id),
              ball: { ...state.ball, ownerId: winner.id, lastTouchPlayerId: winner.id },
            },
            {
              type: 'header',
              actorId: winner.id,
              target,
              intent:
                duel.outcome === 'clearance_header'
                  ? 'header_clearance'
                  : duel.outcome === 'flick_on'
                    ? 'flick'
                    : 'header_pass',
            },
          );
        }
        const landing = { x: state.ball.x, y: state.ball.y };
        const claim = resolveGroundPassClaim(state, landing);
        if (claim.playerId) {
          state = changePossession(
            { ...state, ball: { ...state.ball, ...landing } },
            claim.playerId,
            claim.cause,
            true,
          );
        } else {
          state = finishUnclaimedDelivery(state);
        }
      }
    } else if (!state.ball.ownerId && state.ball.looseSince !== undefined) {
      state = recordExecution(
        state,
        'fallback-keeper-aerial',
        'matchSimulation.historical-loose-ball',
      );
      const velocity = state.ball.velocity ?? { x: 0, y: 0 },
        looseSince = state.ball.looseSince!;
      const previous: FlightPoint = {
        x: state.ball.x,
        y: state.ball.y,
        z: state.ball.height ?? BALL_RADIUS,
      };
      const flightStart = {
        position: previous,
        velocity: { x: velocity.x, y: velocity.y, z: velocity.z ?? 0 },
        airborne: state.ball.airborne ?? false,
        bounceCount: state.ball.bounceCount ?? 0,
        ...(state.ball.spin ? { spin: state.ball.spin } : {}),
      };
      const integrated = integrateBallFlight(flightStart, dt, state.ballEnvironment);
      // The same low segment has the same finite-foot access whether its last
      // event was named pass/cross or a deflection. High-body/keeper routes keep
      // their own resolvers. Physical truth is appropriate at this boundary.
      if (
        state.prospectiveMovement === 'observed-ball-contact-dev-v1' &&
        !state.ball.shot &&
        !state.ball.continuousBodyContacts?.length &&
        Math.max(previous.z, integrated.position.z) <= 0.65
      ) {
        const contact = resolveContinuousGroundPassClaim(state, previous, integrated.position);
        const actor = state.players.find((p) => p.id === contact?.playerId);
        const crossing = findPitchBoundaryCrossing(previous, integrated.position);
        if (
          contact &&
          actor &&
          !isMatchGoalkeeper(actor) &&
          (!crossing || contact.segmentFraction < crossing.segmentFraction)
        )
          return resolveFiniteGroundClaim(
            state,
            contact,
            previous.z + (integrated.position.z - previous.z) * contact.segmentFraction,
            integrated,
          );
      }
      let next = integrated.position;
      const continuation =
        state.lastShot &&
        state.pendingPossessionLoss?.id === `${state.seed}:shot-rebound:${state.lastShot.shotId}`
          ? state.lastShot
          : undefined;
      const shootingPlayer = continuation
        ? findMatchParticipant(state, continuation.shooterId)
        : undefined;
      const attackingTeam = {
        team:
          shootingPlayer?.team ??
          (state.experimentalIncidentalGoals
            ? velocity.x >= 0 !== Boolean(state.endsSwitched)
              ? ('home' as const)
              : ('away' as const)
            : state.possessionTeam),
        endsSwitched: state.endsSwitched,
      };
      const goalkeeperProjection = continuation
        ? projectGoalkeeperIntervention({
            ...state,
            ball: {
              ...state.ball,
              shot: continuation,
              flightTime: Math.max(0, state.time - dt - (continuation.releasedAt ?? looseSince)),
            },
          })
        : undefined;
      const lastContact = state.lastBallContact;
      const sameBounce = integrated.bounceCount === (state.ball.bounceCount ?? 0);
      const candidates: ContactCandidate[] = [];
      if (
        (Math.hypot(velocity.x, velocity.y, velocity.z ?? 0) > 0.5 &&
          (state.ball.airborne || previous.z > 0.5 || continuation)) ||
        state.ball.continuousBodyContacts?.length
      ) {
        const previousPositions = new Map(
          input.players.map((player) => [player.id, player.position]),
        );
        for (const player of state.players) {
          if (state.discipline?.[player.id]?.sentOff || !canContactAfterThrowIn(state, player.id))
            continue;
          const previousPosition = previousPositions.get(player.id) ?? player.position;
          if (player.restartWallResponse || state.restart?.roles[player.id]?.key.includes('wall')) {
            candidates.push(
              deriveWallContactCandidate(
                player.id,
                player.position,
                player.profile.heightCm / 100,
                player.restartWallResponse?.jumpHeight ?? 0,
                previousPosition,
                player.restartWallResponse?.previousJumpHeight ?? 0,
              ),
            );
          } else {
            const keeper = isMatchGoalkeeper(player);
            const height = keeper
              ? GOALKEEPER_PHYSICS.contactCentreHeight
              : PASSIVE_OUTFIELD_BODY.centreHeight;
            candidates.push({
              kind: keeper ? 'goalkeeper' : 'defender',
              playerId: player.id,
              centre: { ...player.position, z: height },
              previousCentre: { ...previousPosition, z: height },
              radius: keeper
                ? GOALKEEPER_PHYSICS.passiveBodyRadiusMetres
                : PASSIVE_OUTFIELD_BODY.radius,
            });
          }
        }
      }
      const continuous = retainContinuousBodyContacts(
        previous,
        candidates,
        state.ball.continuousBodyContacts,
      );
      const supportingBodies = candidates.filter((body) => continuous.includes(body.playerId));
      const supported = supportContinuousBodyContacts(
        next,
        integrated.velocity,
        supportingBodies,
        dt,
      );
      next = supported.position;
      integrated.position = next;
      integrated.velocity = supported.velocity;
      state.ball = { ...state.ball, continuousBodyContacts: continuous };
      let found = findFirstBallContact({
        previous,
        next,
        attackingTeam,
        candidates: candidates.filter((body) => !continuous.includes(body.playerId)),
      });
      if (
        found &&
        found.kind === lastContact?.kind &&
        !found.playerId &&
        found.segmentFraction < 1e-7 &&
        sameBounce &&
        state.time - lastContact.at < 0.15
      )
        found = undefined;
      const crossing = findPitchBoundaryCrossing(previous, next);
      if (
        crossing &&
        (!found ||
          crossing.segmentFraction < found.segmentFraction ||
          found.kind === 'out' ||
          (found.kind === 'goal_plane' && !continuation))
      )
        return applyBoundaryRestart(
          {
            ...state,
            ball: {
              ...state.ball,
              x: next.x,
              y: next.y,
              height: next.z,
              velocity: integrated.velocity,
              airborne: integrated.airborne,
              bounceCount: integrated.bounceCount,
              ...(integrated.spin ? { spin: integrated.spin } : {}),
            },
          },
          crossing,
          previous,
          dt,
        );
      state.ball = {
        ...state.ball,
        x: next.x,
        y: next.y,
        height: next.z,
        airborne: integrated.airborne,
        velocity: integrated.velocity,
        bounceCount: integrated.bounceCount,
        ...(integrated.spin ? { spin: integrated.spin } : {}),
      };
      if (found && found.kind !== 'out') {
        // CCD predicts the full segment, but the impact has only consumed its own
        // fraction. Do not apply a full step of gravity/drag/spin decay or a future
        // ground bounce before then integrating the remaining physical time.
        const flightAtContact =
          found.segmentFraction > 0
            ? integrateBallFlight(flightStart, dt * found.segmentFraction, state.ballEnvironment)
            : flightStart;
        const incoming = supportContinuousBodyContacts(
          found.point,
          flightAtContact.velocity,
          supportingBodies,
          dt,
        ).velocity;
        const body = candidates.find((candidate) => candidate.playerId === found.playerId);
        const surfaceVelocity = body?.previousCentre
          ? {
              x: (body.centre.x - body.previousCentre.x) / dt,
              y: (body.centre.y - body.previousCentre.y) / dt,
              z: (body.centre.z - body.previousCentre.z) / dt,
            }
          : undefined;
        const rebound = resolveBallRebound(
          found.kind,
          incoming,
          attackingTeam,
          flightAtContact.spin,
          {
            surfaceNormal: found.surfaceNormal,
            surfaceVelocity,
            point: found.point,
          },
        );
        const contact: BallContact = {
          ...found,
          ...(surfaceVelocity ? { surfaceVelocity } : {}),
          at: state.time - dt + found.segmentFraction * dt,
          preContactSpeed: Math.hypot(incoming.x, incoming.y, incoming.z),
          postContactSpeed:
            found.kind === 'goal_plane'
              ? Math.hypot(incoming.x, incoming.y, incoming.z)
              : Math.hypot(rebound.velocity.x, rebound.velocity.y, rebound.velocity.z),
        };
        const atContact = {
          ...state,
          ball: {
            ...state.ball,
            x: found.point.x,
            y: found.point.y,
            height: found.point.z,
            velocity: incoming,
            bounceCount: flightAtContact.bounceCount,
            ...(flightAtContact.spin ? { spin: flightAtContact.spin } : {}),
          },
        };
        let touched: TacticalMatchState = atContact;
        let outgoing = rebound.velocity;
        let outgoingSpin = rebound.spin;
        if (continuation) {
          const physical = {
            ...atContact,
            ball: {
              ...atContact.ball,
              shot: continuation,
              flightTime: Math.max(0, contact.at - (continuation.releasedAt ?? looseSince)),
            },
          };
          const resolved = finishShotContact(physical, contact, incoming, goalkeeperProjection);
          if (resolved.ball.looseSince === undefined || resolved.postGoal || resolved.restart)
            return resolved;
          touched = resolved;
          outgoing = { ...resolved.ball.velocity!, z: resolved.ball.velocity?.z ?? 0 };
          outgoingSpin = resolved.ball.spin;
        } else if (found.playerId) touched = applyIncomingContact(atContact, found.playerId);
        const contactBodies = body ? [...supportingBodies, body] : supportingBodies;
        const separated = supportContinuousBodyContacts(found.point, outgoing, contactBodies, dt);
        const remaining = dt * (1 - found.segmentFraction);
        const afterImpact = {
          position: separated.position,
          velocity: separated.velocity,
          airborne: separated.position.z > BALL_RADIUS || outgoing.z !== 0,
          bounceCount: flightAtContact.bounceCount,
          ...(outgoingSpin ? { spin: outgoingSpin } : {}),
        };
        const advanced =
          remaining > 0
            ? integrateBallFlight(afterImpact, remaining, state.ballEnvironment)
            : afterImpact;
        // Do not tunnel through a second body during the remainder. Its impulse and
        // identity are resolved by the next canonical step, at the same contact site.
        const following = findFirstBallContact({
          previous: separated.position,
          next: advanced.position,
          attackingTeam,
          candidates: candidates.filter(
            (candidate) =>
              candidate.playerId !== found.playerId && !continuous.includes(candidate.playerId),
          ),
        });
        const position = following?.point ?? advanced.position;
        state = {
          ...touched,
          lastBallContact: continuation ? touched.lastBallContact! : contact,
          ballEpisode: (state.ballEpisode ?? 0) + 1,
          ball: {
            ...touched.ball,
            x: position.x,
            y: position.y,
            height: position.z,
            velocity: advanced.velocity,
            looseSince,
            continuousBodyContacts: body ? [...continuous, body.playerId] : continuous,
            airborne: advanced.airborne,
            bounceCount: advanced.bounceCount,
            ...(found.playerId ? { lastTouchPlayerId: found.playerId } : {}),
            ...(advanced.spin ? { spin: advanced.spin } : {}),
          },
        };
        const afterContactCrossing = findPitchBoundaryCrossing(found.point, state.ball);
        if (afterContactCrossing)
          return applyBoundaryRestart(state, afterContactCrossing, found.point, dt);
      }
      // A shot rebound remains physically playable, including by a new aerial action.
      const aerialAction = resolveReachableAerialAction(state, dt);
      if (aerialAction) return aerialAction;
      // Each player has finite perception/acquisition preparation and motor recovery.
      // A global 350ms ban made even an independently prepared defender unable to
      // contact a real loose ball, while firm deflections travelled beyond reach.
      {
        const assignments = deriveLooseBallAssignments(state);
        const assignedIds = new Set(assignments.map((assignment) => assignment.playerId));
        const claimant = state.players
          .filter((p) => assignedIds.has(p.id))
          .map((p) => ({
            p,
            score:
              distance(p.position, state.ball) -
              (p.profile.attributes.pace +
                p.profile.attributes.agility +
                p.profile.attributes.gameReading) /
                90 -
              (state.ball.secondBallPriorityIds?.includes(p.id) ? 2.4 : 0),
          }))
          .sort((a, b) => a.score - b.score || a.p.id.localeCompare(b.p.id))[0];
        const controlRadius = Math.max(
          1.15,
          2.1 - Math.hypot(integrated.velocity.x, integrated.velocity.y) * 0.04,
        );
        const acquisition = advanceBallAcquisition(state, claimant?.p, controlRadius);
        state = acquisition.state;
        if (acquisition.securedPlayerId)
          state = changePossession(state, acquisition.securedPlayerId, 'claim', true);
        else if (acquisition.failedVelocity) state = makeLoose(state, acquisition.failedVelocity);
      }
    } else if (state.ball.ownerId && !isRestartSetup(state)) {
      state = recordExecution(
        state,
        'fallback-carry',
        'matchSimulation.advanceControlledBall:owned',
      );
      const owner = state.players.find((p) => p.id === state.ball.ownerId)!;
      const beforeContact = { x: state.ball.x, y: state.ball.y };
      const contactSpan = startPerformanceSpan('ball_contact_control');
      if (
        (usesBoundedIntelligence(state) ||
          (usesStateValue(state) && state.decisionAblation !== 'readiness')) &&
        !state.periodEndPending &&
        !state.defensiveChallenge &&
        canReleaseControlledAction(state, owner) &&
        (usesBoundedIntelligence(state) || canReconsiderDecision(state, owner))
      )
        state = resolveRoutineOwnerDecision(state);
      const controlled =
        state.ball.ownerId === owner.id && !state.pendingStrike
          ? advanceControlledBall(
              state,
              owner,
              dt,
              undefined,
              input.players.find((p) => p.id === owner.id)?.position,
            )
          : { state };
      endPerformanceSpan('ball_contact_control', contactSpan);
      state = controlled.state;
      const crossing = findPitchBoundaryCrossing(beforeContact, state.ball);
      if (crossing) return applyBoundaryRestart(state, crossing, beforeContact, dt);
      if (controlled.looseVelocity) state = makeLoose(state, controlled.looseVelocity);
    }
  } finally {
    endPerformanceSpan('ball_physics', ballSpan);
  }
  const actionSpan = startPerformanceSpan('action_resolution');
  try {
    if (state.ball.ownerId && !state.ball.travelKind && !isRestartSetup(state)) {
      const owner = state.players.find((p) => p.id === state.ball.ownerId)!;
      const evaluated = evaluatePressure(state, owner);
      state.currentPressure = evaluated.value;
      if (evaluated.nearestChallengerId) state.nearestChallengerId = evaluated.nearestChallengerId;
      else delete state.nearestChallengerId;
      const defendingSide = owner.team === 'home' ? 'away' : 'home';
      let challengerId = evaluated.nearestChallengerId;
      let contactPress = cooperativePress ?? null;
      for (let candidateIndex = 0; candidateIndex < 2; candidateIndex++) {
        if (candidateIndex === 1) {
          // Recheck coverage only when the nearest body could not engage and a partner
          // actually had a pressing intention. The ordinary resolver still decides contact.
          if (!cooperativePress || state.defensiveChallenge) break;
          contactPress = deriveCooperativePress(state, defendingSide) ?? null;
          challengerId = contactPress?.secondaryId;
          if (!challengerId || challengerId === evaluated.nearestChallengerId) break;
        }
        const challenger = state.players.find((p) => p.id === challengerId);
        const duelDistance = challenger ? distance(challenger.position, owner.position) : Infinity;
        const ballDistance = challenger ? distance(challenger.position, state.ball) : Infinity;
        const challengerFacingError = challenger
          ? Math.abs(
              normalizeAngle(
                angleForVector({
                  x: state.ball.x - challenger.position.x,
                  y: state.ball.y - challenger.position.y,
                }) - challenger.facingAngle,
              ),
            )
          : Math.PI;
        const relativeSpeed = challenger
          ? Math.hypot(
              challenger.velocity.x - owner.velocity.x,
              challenger.velocity.y - owner.velocity.y,
            )
          : Infinity;
        const shielding =
          state.ballCarrierIntent?.actorId === owner.id &&
          state.ballCarrierIntent.executionMode === 'shield';
        const hasChallengeAccess =
          ballDistance <= 0.95 &&
          challengerFacingError <= (shielding ? Math.PI * 0.3 : Math.PI * 0.42) &&
          relativeSpeed <= 8.5;
        const sameDuel = Boolean(
          challenger &&
            state.recentDuel &&
            state.recentDuel.ballEpisode === (state.ballEpisode ?? 0) &&
            state.recentDuel.expiresAt > state.time &&
            state.recentDuel.participants.includes(owner.id) &&
            state.recentDuel.participants.includes(challenger.id),
        );
        if (
          !state.periodEndPending &&
          !state.defensiveChallenge &&
          challenger &&
          !sameDuel &&
          duelDistance < 3.2 &&
          !hasPendingPlayerDecision(state, challenger.id)
        ) {
          let selected = chooseNpcDefensiveChallengeAction(state, challenger.id, contactPress);
          if (
            selected &&
            selected.technique !== 'tactical' &&
            state.experimentalStrategicClearances
          ) {
            const choice = evaluateStrategicClearance(
              observeBoundedScene(state, challenger),
            )?.selected;
            if (choice?.kind === 'delay') selected = undefined;
            else if (choice && choice.kind !== 'control')
              selected = {
                ...selected,
                clearance: clearanceIntentionSchema.parse({
                  kind: choice.kind,
                  target: choice.target,
                }),
              };
          }
          // Routine contacts use the same physical envelope for every footballer. The exact
          // agency boundary above reserves any currently pending human choice.
          if (
            selected &&
            (selected.technique !== 'standing' || (duelDistance < 1.65 && hasChallengeAccess))
          )
            state = beginDefensiveChallenge(state, selected, 'autonomous_npc');
        }
        if (state.defensiveChallenge) break;
      }
    } else {
      state.currentPressure = 0;
      delete state.nearestChallengerId;
    }
    if (state.defensiveChallenge) {
      const resolution = resolveDefensiveChallenge(state);
      state = resolution.state;
      if (resolution.diagnostic?.outcome === 'clean_win')
        state = changePossession(state, resolution.diagnostic.actorId, 'tackle');
      else if (resolution.diagnostic?.outcome === 'loose_ball' && !resolution.physicalClearance)
        state = makeLoose(state, resolution.looseVelocity);
      else if (resolution.diagnostic?.outcome === 'foul')
        state = applyChallengeInfringement(state, resolution.diagnostic);
    }
    state = processInjuryAssessment(advanceMatchInjuries(input, state));
    if (state.injuryAssessment) return state;
    if (state.status === 'abandoned') return state;
    if (
      !state.periodEndPending &&
      (state.actionCooldown <= 0 ||
        (usesStateValue(state) && state.decisionAblation !== 'readiness')) &&
      state.ball.ownerId &&
      !isRestartSetup(state)
    ) {
      state = resolveRoutineOwnerDecision(state);
    }
    return state;
  } finally {
    endPerformanceSpan('action_resolution', actionSpan);
  }
};

const clearTransientPeriodState = (state: TacticalMatchState): TacticalMatchState => {
  const {
    currentAction: _action,
    currentActorId: _actor,
    currentActionSource: _source,
    pendingReceptionIntent: _reception,
    receptionPreparation: _preparation,
    ballCarrierIntent: _carry,
    playerMovementIntent: _movement,
    defensiveChallenge: _challenge,
    pendingPlayerDecision: _decision,
    shotAgencyRequest: _shotRequest,
    postActionAgencyCheckpoint: _checkpoint,
    humanPossessionEpisode: _humanPossession,
    restart: _restart,
    periodEndPending: _pending,
    ...stable
  } = state;
  void [
    _action,
    _actor,
    _source,
    _reception,
    _preparation,
    _carry,
    _movement,
    _challenge,
    _decision,
    _shotRequest,
    _checkpoint,
    _humanPossession,
    _restart,
    _pending,
  ];
  const next = endStoppage(stable, state.status === 'abandoned' ? 'abandoned' : 'period_end');
  delete next.persistentBallContact;
  delete next.postGoal;
  delete next.restartReentry;
  delete next.restartTouchRestriction;
  delete next.droppedBallTouchRestriction;
  next.players = clearWallResponses(next.players);
  return next;
};

/** Switch physical ends during the interval. Bodies walk to the new kickoff targets;
 * their positions and accumulated work are never mirrored/teleported. */
export const startSecondHalf = (state: TacticalMatchState): TacticalMatchState => {
  state = enforceMinimumPlayers(state);
  if (state.status !== 'half_time') return state;
  state = assessCoachTactics(state, true);
  state = completeHalftimeSubstitutions({
    ...state,
    players: state.players.map(recoverHalftimeFitness),
  });
  if (state.substitutionState?.pending.length) return state;
  const ready = resetSecondHalfTimekeeping({
    ...state,
    endsSwitched: true,
    teams: {
      home: { ...state.teams.home, endsSwitched: true },
      away: { ...state.teams.away, endsSwitched: true },
    },
    players: state.players.map((player) => {
      const switched = { ...player, endsSwitched: true };
      const anchor = deriveNeutralFormationAnchor(switched);
      return { ...switched, anchor, neutralAnchor: anchor, idealTarget: anchor, target: anchor };
    }),
    status: 'second_half' as const,
    actionCooldown: 0.4,
  });
  for (const side of ['home', 'away'] as const) {
    const coaching = ready.teams[side].coaching;
    if (coaching?.channel !== undefined)
      ready.teams[side].coaching = { ...coaching, channel: 2 - coaching.channel };
  }
  delete ready.teams.home.threatMemory;
  delete ready.teams.away.threatMemory;
  delete ready.offsideSnapshot;
  delete ready.onBallPreparation;
  delete ready.playerMovementIntent;
  delete ready.ballCarrierIntent;
  return awardNaturalRestart(ready, 'kick_off', { restartTeam: 'away' });
};

/** Both entries share the referee, physical substitutions and canonical observers. */
const stepCanonicalMatch = (
  original: TacticalMatchState,
  rawDelta: number,
  decisionAlreadyProjected: boolean,
): TacticalMatchState => {
  if (original.safetyHalt) return original;
  if (original.experimentalArticulatedBody && original.players.some((p) => !p.articulatedStance))
    original = {
      ...original,
      players: original.players.map((p) => initializeArticulatedPlayer(p)),
    };
  // A batched caller still gives a pending strike ordinary bounded canonical intervals.
  // Re-enter this SAME executor so laws, bodies and observers participate in every interval.
  if (
    (original.experimentalArticulatedBody ||
      original.pendingStrike ||
      original.defensiveChallenge?.physicalAttempt ||
      ownsOrdinaryLowBallInterval(original, FIXED_MATCH_DT)) &&
    rawDelta > FIXED_MATCH_DT + 1e-12
  ) {
    const duration = Math.min(0.25, rawDelta);
    const count = Math.ceil(duration / FIXED_MATCH_DT);
    let state = original;
    for (let i = 0; i < count; i++) {
      const next = stepCanonicalMatch(state, duration / count, decisionAlreadyProjected);
      if (next === state) break;
      state = next;
    }
    return state;
  }
  let input = reconcilePendingStrike(
    enforceMinimumPlayers(ensureMatchGoalkeepers(processInjuryAssessment(original))),
  );
  const status = input.status ?? (input.time >= 2700 ? 'second_half' : 'first_half');
  if (status === 'full_time' || status === 'half_time' || status === 'abandoned') return input;
  const dt = Math.min(0.25, Math.max(0.01, rawDelta));
  // A terminal penalty stays human-owned; an ordinary unplayed restart cannot delay the whistle.
  if (
    input.restart &&
    (isRestartDecisionBoundary(input) ||
      (deriveRestartLegalReadiness(input).ready &&
        input.restart.readiness?.tacticalReady !== false)) &&
    requiresHumanRestart(input, input.restart.takerId) &&
    !input.restart.selectedAction
  ) {
    const clock = preparePeriodEnd(input, dt);
    if (input.scenario === 'penalty' || !periodCanEnd(clock))
      return isRestartDecisionBoundary(input) ? input : advanceRestartPlacement(input, 0);
    input = clock;
  }
  if (!input.periodEndPending) input = planCoachSubstitutions(input);
  if (!input.periodEndPending) input = assessCoachTactics(input);
  input = preparePeriodEnd(input, dt);
  const prepared = input;
  let next = stepTacticalMatchCore(prepared, rawDelta, decisionAlreadyProjected);
  if (
    next.safetyHalt ||
    (next.executionWitnesses?.unresolved?.invoked ?? 0) >
      (original.executionWitnesses?.unresolved?.invoked ?? 0)
  )
    return {
      ...original,
      ...(next.executionWitnesses?.unresolved
        ? {
            executionWitnesses: {
              ...original.executionWitnesses,
              unresolved: next.executionWitnesses.unresolved,
            },
          }
        : {}),
      safetyHalt:
        next.safetyHalt ??
        haltEvidence(
          next,
          'physical_contact',
          next.executionWitnesses!.unresolved!.source,
          original.time,
        ),
    };
  if (next === prepared) return original;
  next = pruneRestartReentry(next);
  next = advanceHumanIntentProgress(next);
  if (!next.status) next = { ...next, status };
  // Blocking intervals already advance their own pending bodies; ordinary football ticks
  // still service delayed entrants during the first eligible later stoppage.
  if (!prepared.injuryAssessment && !substitutionBlocksRestart(prepared) && !next.injuryAssessment)
    next = advanceMatchSubstitutions(prepared, next, dt);
  next = preparePeriodEnd(next);
  if (
    periodCanEnd(next) &&
    !original.ball.travelKind &&
    !original.ball.shot &&
    !original.defensiveChallenge &&
    !next.timekeeping?.terminalPenalty &&
    original.time < clockPeriodThreshold(next)
  )
    next = { ...next, time: clockPeriodThreshold(next) };
  next = advanceMatchRules(original, next);
  next = processInjuryAssessment(advanceMatchInjuries(original, next));
  next = ensureMatchGoalkeepers(next);
  next = preparePeriodEnd(next);
  if (periodCanEnd(next)) {
    const threshold = clockPeriodThreshold(next);
    const endedAt = Math.max(threshold, next.time);
    next = {
      ...clearTransientPeriodState({ ...next, time: endedAt }),
      time: endedAt,
      status: status === 'first_half' ? 'half_time' : 'full_time',
      actionCooldown: 0,
      ...(next.timekeeping ? { timekeeping: { ...next.timekeeping, endedAt } } : {}),
      ball: {
        x: next.ball.x,
        y: next.ball.y,
        ...(next.ball.lastTouchPlayerId ? { lastTouchPlayerId: next.ball.lastTouchPlayerId } : {}),
      },
    };
    next = advanceMatchRules(original, next);
  }
  next = reconcilePendingStrike(reconcileControlledBallContact(next));
  next = observeRestartLiveness(next);
  next = observeLooseBallLiveness(next);
  next = emitCanonicalActionEvents(original, next);
  next = emitMatchEvents(original, next);
  next = observeCoachOpposition(reconcileCombination(observeTeamThreats(original, next)));
  if (
    next.discipline !== original.discipline &&
    !['half_time', 'full_time', 'abandoned'].includes(next.status ?? '')
  )
    next = assessCoachTactics(next, false, true);
  return {
    ...next,
    statistics: observePlayerMatchStats(
      original.statistics ?? createMatchStatistics(original),
      original,
      next,
    ),
  };
};

export const stepTacticalMatch = (input: TacticalMatchState, rawDelta = 0.1): TacticalMatchState =>
  withExecutionObservation(input, () => stepCanonicalMatch(input, rawDelta, false));

/** Skips only the duplicate pure human-decision projection after an exact negative probe. */
export const stepTacticalMatchAfterDecisionProbe = (
  input: TacticalMatchState,
  rawDelta = FIXED_MATCH_DT,
): TacticalMatchState =>
  withoutReceptionTrace(() =>
    withExecutionObservation(input, () => stepCanonicalMatch(input, rawDelta, true)),
  );

export const matchStateToFrame = (
  state: TacticalMatchState,
  options: { includeAiCarryTarget?: boolean } = {},
) => ({
  timestampMs: state.time * 1000,
  players: projectMatchVisiblePlayers(state).map((p) => {
    return {
      id: p.id,
      team: p.team,
      ...(p.endsSwitched ? { endsSwitched: true } : {}),
      x: p.position.x,
      y: p.position.y,
      goalkeeper: isMatchGoalkeeper(p),
      protagonist: p.id === state.controlledFootballerId,
      // Match Lab fallback. A registered career/club squad number should override this here later.
      displayNumber: p.slotIndex + 1,
      target: p.target,
      anchor: p.neutralAnchor,
      idealTarget: p.idealTarget,
      facing: p.facingAngle,
    };
  }),
  ball: {
    x: state.ball.x,
    y: state.ball.y,
    height: state.ball.height ?? 0,
    ownerId: state.ball.ownerId,
  },
  ...(state.ballCarrierIntent &&
  (state.ballCarrierIntent.humanSelected || options.includeAiCarryTarget)
    ? {
        carryTarget: state.ballCarrierIntent.target,
        carryMode: state.ballCarrierIntent.executionMode,
      }
    : {}),
});
