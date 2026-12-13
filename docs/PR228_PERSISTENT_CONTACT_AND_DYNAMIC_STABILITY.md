# PR228 — Persistent contact, motor primitives and dynamic stability

**Integration decision — RETAIN_EXPERIMENTAL.** PR228 introduces H in Single
Match Lab and a contact-only recipe for comparison. PR201/B remains the
maintained profile at 40 Hz.

## Plan and edition mapping

1. Reproduce the final G v2 windows and rerun the source-bound D/E/F/G controls.
2. Keep persistent rigid response in the existing chronological owner and
   audit the next ticks at 71:58. Use the resulting gaps and work accounts to
   define the dependency for compliant loading.
3. Extract the stance, low pass and corrective step references from live
   controllers. Compare contact-only with integrated H and test physical
   interruption, body variation and native reload.
4. Run 180 s, 600 s, half and full-match development comparisons. Preserve the
   first physical halt and its input. Evaluate one unused development seed
   after the three archives. Reserve the sealed confirmation set.

| Selection    | Executing profile                                                              |
| ------------ | ------------------------------------------------------------------------------ |
| PR201/B      | Maintained realism candidate and bounded policy                                |
| D/E/F        | Historical stance, composed-leg geometry and coupled limb impulse respectively |
| G            | `holistic-dynamic-balance-dev-v1` with `dynamic-balance-dev-v2` on new matches |
| Contact-only | G v2 and `persistent-contact-dev-v1`                                           |
| H            | Contact-only and `motor-primitives-dev-v1`                                     |

Baseline `1eac69eba467996a0996f2524d303203286a5817` points to tree
`6f216868d3403d598ce00e80910bb2fcafb68ce0`. The control scripts preserve each
archive's source hash. The existing G v1 replay checks remain useful for
historical continuity. The G v2 controls explicitly select grounded recovery.

## Paired match continuation

The [source state at 51:09.950](performance/pr228/h-paired-after-21-53-halt-input.json.gz)
reproduces the sequence of opposing shin impacts at the pitch. The coupled
response now includes the pitch normal in the same solve when an observed
limb load presses a supported ball against the turf. Only a recorded pitch
impulse carries that response forward to the next tick. A blocked knee landing
ends at the measured ankle. Its thigh and shin stay in the race across the
ground-impact boundary. A stationary ball that has cleared a previously
touching boot can also meet a new swing through the ordinary swept strike.
The limits remain 16 events per tick, 192 samples per composed-leg search,
and 2560 foot evaluations.

A traced continuation through native snapshots reached `full_time` at
5760 s (96:00), with a 1–0 home win and no terminal halt. The
[receipt](performance/pr228/continuation-full-time.json) includes the
unchanged match seed, intermediate source hashes, and the states before
the observed interruptions. The kickoff variant that encountered a keeper
acquisition at 10:44.100 also retains its input. In the persistent-contact
edition, an attempted ground acquisition by the keeper must be inside the
same foot-contact height range used by the possession resolver.
The [source state before 33:51.870](performance/pr228/h-paired-33-51-shin-input.json.gz)
captures the separate case of a shin pressing a grounded ball beside its
swing boot. The coupled impulse uses the shin and the pitch there.
At [54:28.150](performance/pr228/h-paired-54-28-recovery-step-input.json.gz),
a boot in a corrective step meets a ball owned by another player. The
recovery step transfers its swept normal impulse and ends its forward
ankle motion at the measured contact.

A second run began at the archived kickoff and used four native replays
to continue through later interruptions. It reached `full_time` at
5933.433678 s (98:53.434) at 2–2. The grounded swing keeps the interrupted
ankle through the next transport segment when the same foot still supports
the player. Composed-leg CCD uses the certified acceleration of a curved
boot stroke when free flight and both boot trajectories supply that bound.
The last traced segment still observed 22.52 mm of unmodeled overlap.

The integration decision remains **RETAIN_EXPERIMENTAL**. Compliant loading
and keeper limb geometry beyond the current foot-contact range remain
dependencies for promotion.

## Paired follow-up at 21:53.275

The [source state at 21:53.250](performance/pr228/h-paired-after-17-01-halt-input.json.gz)
reproduces the halt on `3fa8007`. The first right-shin impulse occurs at
1313.252650 s. The ball hits the pitch 14.17 µs later and the continuing
right-shin path produces 26.935 mm of sampled overlap. Later in the same
step, an opposing-shin solve leaves two nearly tangent patches. Each of the
next searches uses all 192 geometry samples for about 29 ns of progress.
The step reaches the 16-event limit. Rechecking the first shin with its
original swing keeps the sampled gaps clear and exhausts the event budget
at an earlier search frontier in the same tick.

The contact owner now interrupts an unplanted shin's remaining swing at the
measured ankle when the coupled impulse sends the ball into an imminent
pitch impact. The gate uses the existing near-pitch height band and the
shared flight law's exact first ground-impact time. The same ankle remains
parked through later body rebases for the rest of the tick. The other
foot's active recovery and the actual ball and body impulses continue.

From the frozen input, H and contact-only advance 26 ticks to 1313.900 s.
The G v2 control reproduces the original halt. H uses four events in the
critical step and peaks at 165 of the existing 192 geometry samples. At
the former halt the minimum clearance across the four observed players is
36.316 mm. A separate audit sampled 65 instants in each of 58 chronological
segments and observed no negative reference gaps on their boots, shins or
thighs.

The traced paired H run from kickoff reproduces the 180 s and 600 s
milestone hashes. It reaches halftime at 2820.000 s (47:00) at 0–0 and
continues into the second half. The next event-budget halt occurs at
3069.975 s (51:09.975). The [follow-up receipt](performance/pr228/continuation-2153.json)
contains the replay checks and the [new halt input](performance/pr228/h-paired-after-21-53-halt-input.json.gz).
All six archived checkpoint windows reproduce their prior hashes in G v2,
contact-only and H. The 17:01.875 regression and five archived restart
controls also pass. H remains experimental.

## Paired follow-up at 17:01.875

The [source state at 17:01.850](performance/pr228/h-paired-17-01-850-input.json.gz)
reproduces the preceding 25 ms on `044a685`. In that step the boot of
`footballer_pro_1_21` advances into the ball with 21.63 m/s of normal speed
relative to the player's root. The ordinary reception outcome initially
moves the ball at about 1.20 m/s. The remembered boot then projects the ball
toward the two shins. After the first shin rebound, the second boot's support
projection returns the ball into the first shin. The next tick stops with
55.255 mm and 18.335 mm of unsupported left-shin overlap.

The follow-up uses the swept boot and the existing coupled impact response
when a body impulse in the same tick has displaced an unprepared swing from
a lost stance. The boot's measured normal advance must exceed the player's
unprepared strike capability, with the opposite foot remaining the support.
The response applies the opposite impulse to the player and interrupts the
remaining swing at the measured ankle. The ordinary contact owner keeps the
boot patch and its next clearance check. The solver still allows 16 events per
tick and 192 geometry samples per search.

The 26-tick native replay reaches 1022.500 s. The first step uses 13 events
and peaks at 119 samples per composed-leg search. The smallest measured gap
at the former halt is 2.567 mm across the four involved players. A separate
audit sampled 65 instants in each of 20 chronological segments and found no
negative gaps on their boots, shins or thighs. The boot response's ball-work
residual was below 3 × 10⁻¹⁴ J. The replay retained legal boundary handling.

The traced H run from kickoff reproduces the 180 s and 600 s milestone hashes
and clears 17:01.875. It stops at 1313.275 s (21:53.275) when the chronological
event budget runs out. The match is still 0–0 in the first half. All six
archived checkpoint hashes match the preceding candidate in G v2,
contact-only and H, and all five restart controls pass in G v2 and H.
The [follow-up receipt](performance/pr228/continuation-1701.json) records the
checkpoint, work account and exact [next halt input](performance/pr228/h-paired-after-17-01-halt-input.json.gz).

## Follow-up at 71:58.875

The first measured shin overlap in the previous H sequence is about 0.315 mm
at 4318.918304 s. It precedes the first boot touch by about 0.12 ms. The two
boot support projections occur after the overlap has begun.

The chronological solver now lets a loaded swing yield in a confirmed
two-player shin encounter near the pitch. It rebases the remaining swing from
the ankle at contact and uses the existing recoil limit and measured
contact-frame work. It also covers a shin striking a ball on the pitch
when the previous tick recorded a nearby shin touch from another player.
The existing opposing-pressure geometry still governs the damped response.
A positive gap supplies no impulse.

During this encounter the free-flight search can split at the pitch impacts
reported by the shared integrator. Each smooth section uses a bound on the
ball's acceleration and an endpoint separating-plane bound. This applies to
affine boot motion with the symmetric reduced leg geometry and no active ball
support. All sections share the existing cap of 192 geometry samples per
search and the interval keeps its cap of 16 events per tick. The numerical
distance tolerance stays at 0.1 µm. The replay used at most 13 events in a tick
and 192 samples in a search.

The 26-tick native replay advances from 4318.875 s to 4319.525 s and ends with
the ball loose. At the second tick boundary the original player's right shin
has 4.717 mm clearance. The regression test checks both boots, shins and
thighs of both players at each tick boundary. An additional audit sampled
65 instants in each of 71 chronological segments. Its smallest signed gap
was −0.100 µm (rounded), within the existing tolerance. The smallest sampled
gap is an observation over this replay. General multi-surface support and
calibrated elastic work remain open.

The other five checkpoint windows reproduce their previous terminal hashes
in G v2, contact-only and H. G v2 also reproduces its 71:58 terminal hash.
The restart runner reproduces all five archived releases in G v2 and H.

## Chronological owner, overlap and material assumptions

The existing shared interval consumes the actual swept leg and ball geometry,
the chronological event time and the existing search and event budgets. It
records a bounded encounter for up to four canonical thigh or shin proxy
identities. The state retains a start, patch identity, most recent impulse
time and accumulated normal impulse per active patch. A positive signed gap
beyond the existing contact tolerance re-arms a patch. Loss of legal play
clears the encounter. Native load preserves the active data and replay exposes
it alongside the canonical pose.

An isolated strike uses the existing coupled impact. A carried opposing pair
can apply the already-owned rigid zero-restitution solve when both measured
patches admit positive normal impulses. The ball's impulses and the opposite
body reactions are applied through the same interval. Finite swing recoil
can use the dissipated pair work. A supported boot or torso keeps its existing
owner. A general boot, shin and pitch manifold remains a dependency.

The support gate tests remembered boot and torso surfaces at the selected
limb event. It uses both the free-flight and supported samples with the
existing signed-gap tolerance. A positively clear remembered surface leaves
the two limb constraints eligible for the existing pair solve. The original
contact consumer still evaluates support at subsequent chronological events.

Reference gaps measure the undeformed geometry. This edition models zero
elastic storage and reports negative gaps as unresolved overlap evidence.
Measured normal impulse and ball linear/rotational energy remain meaningful.
The contact account separates work by moving surfaces and contact-frame work.
A whole-human energy account, peak force and live elastic recovery require
additional dynamics and a certified interval.

The PR227 offline sensitivity trials at 10, 20 and 40 kN/m remain the starting
range for the effective model. Mills measured roughly 7.7–9.0 ms of contact in
force-platform tests across nominal speeds of 6 and 20 m/s. Mean peak
shortening was 17.6 and 49.0 mm at those speeds. That measurement supports a
sub-tick time scale and represents ball shortening on a rigid platform.
Temperature also affects measured ball restitution. Shank indentation depends
on the anatomical region and muscle activation. The force, damping and load
range for a guarded, moving shin remain uncalibrated. [Mills, ch. 5](https://shura.shu.ac.uk/35661/1/Mills_2024_PhD_UnderstandingTheMechanisms.pdf#page=110)
· [Wiart et al.](https://doi.org/10.1177/1754337111411644)
· [Bosnic et al.](https://doi.org/10.1016/j.jbiomech.2022.111032).

## Archived contact and football continuity

Before the follow-up, at 71:58.875 the first shared tick ends with 6.810 mm left-shin and 8.888 mm
right-shin clearance in G v2 and both new selections. One tick later the
original player's right boot has +0.010 mm reference gap and the right shin
has −16.902 mm. A second player takes a retained boot touch at
4318.920141 s and shows −33.985 mm right-shin gap at the tick boundary.
The scoped H recheck exposes an unresolved composed-leg geometry event at
4318.925 s on the second player. G v2 advances the 650 ms window. The
boot and shin sequence localizes the failure to the contact continuation.
In the final 4.859 ms of the second tick, the two boot support projections
move the sampled ball endpoint 32.516 mm from the free-flight endpoint.
Using the same final anatomy, the free-flight endpoint already intersects
both shins. The projection reduces the first player's overlap from
32.432 to 16.902 mm and deepens the second player's from 17.238 to
33.985 mm.
Neither overlap has a supported compression, work and unloading account.
The [frozen H load input](performance/pr228/h-71-58-failure-input.json.gz)
preserves the state that triggers the geometry halt. The
[compact receipt](performance/pr228/receipts.json) also retains the two
independent prototype event-budget halts at 3.819 s and 134.387 s. The first
reapplied a zero-restitution law to an isolated shin and the second changed
an in-tick pair during grounded-leg yielding. The candidate scopes its new
law to patches carried from before the canonical tick and passes the
independent 134.387 s frozen control.

In the first native-a full attempt, the event budget expired at 1370.975 s.
A remembered left-boot patch was still listed after it stopped applying
support. The subsequent opposed shin responses treated the shins separately.
From the [same frozen tick](performance/pr228/h-native-a-halt-input.json.gz),
the geometric support gate allows two damped pressure responses and one
non-restituting pair. The largest ball-work residual is 3.11 × 10⁻¹⁵ J.
The tick and 650 ms continuation finish with at least 6.152 mm clearance at
the sampled endpoints of the involved boots and shins. G v2 still reproduces
the frozen event-budget halt.

The final paired attempt reaches 1021.875 s, after the earlier 984.100 s
geometry halt. Its new frozen interval begins with two carried left-shin
overlaps of 55.255 mm and 18.335 mm while their boots are clear. A G v2
replay of that same H input commits the tick and increases the planted shin
overlap to 81.432 mm. The failure requires a multi-player limb manifold and
finite body yielding even when boot support is absent.

At 41:56, F registers a retained boot touch by `footballer_pro_1_4` at
2516.024958 s and retains another at 2516.246894 s. At the end of the first
tick the root velocity is approximately (+0.446, +0.152) m/s. G v2, contact
and H take a different limb/cluster event path with five rebases, a perturbed
body and final root velocity (+0.868, −0.084) m/s. Right support persists.
The first retained boot touch occurs in the next tick at 2516.045371 s, and
the ball is loose by that tick's end and at +650 ms. This identifies the
contact and balance-conditioned delay. The lost second touch is unresolved.

## Reusable motor knowledge and physical authority

H consumes `support-step-v1` in moving stance, `inside-low-pass-v1` in low-pass
preparation and `corrective-support-step-v1` in recovery. Their immutable
parameters come from existing analytic controllers. For example, a chosen
pass evaluates a reusable list of swing times against available observations.
Its pending swing still uses the selected foot, support, current orientation,
joint reach and the established technical/strike capability. A pass cannot
commit without the existing perceived planning inputs and can miss or be
interrupted at a real contact. Recovery uses its reference bounds with the
available support, stance phase and physical reach. Asymmetric and stress
morphology controls exercise different leg paths with the same reference.
In an instrumented 40 s paired H window these owners called the locomotion,
ground-pass and recovery references 27,648, 2 and 362 times respectively.
That window recorded one pass release, one reception and one observed second
touch.

The stance path comes from PR218. Pass-time forecasts use the bounded
observational path established by PR219–PR221. The unsuccessful late body
placement from PR220 remains historical evidence. Joint and boot transforms
use the PR225 hierarchy, and PR226 supplies the coupled impact accounting.
[PR218](PR218_CANONICAL_ARTICULATED_BODY_AND_GAIT.md)
· [PR219](PR219_BALL_ANTICIPATION_AND_TECHNICAL_PREPARATION.md)
· [PR220](PR220_LEARNED_MOTOR_PREPARATION.md)
· [PR221](PR221_ANTICIPATORY_RECEPTION.md)
· [PR225](PR225_UNIFIED_FULL_BODY_SKELETON.md)
· [PR226](PR226_PHYSICAL_CONTACT_AND_FOOTBALL_CONTINUITY.md).

The gait shares the sinusoidal lift term within a stance advance. The pass
sampler skips deriving the unused stroke-acceleration bound for intervals
entirely before or after an active swing. Both reuse existing dynamics and
foot geometry. Existing football attributes continue to enter through their
current movement and strike capabilities. A controlled technique change
from 10 to 90 increases the pending pass plan's maximum foot speed with
the same input ball. The planned movement leaves the ball untouched until
physical execution. Population-wide attribute and pressured-reception
validation remains open.

## G v2 baseline balance and performance

All three traced G v2 ordinary windows reproduce the archived terminal hash.
An episode starts on transition into the loss state; a window may censor its
end. Duration is measured on the 40 Hz native timeline. Sampled poses were
valid in these windows. Tick timings include the trace observer.

| Start             | Duration | Loss episodes / ended by recovery | Median recovery | Lost player-ticks / total |       Mean / P95 / P99 |
| ----------------- | -------: | --------------------------------: | --------------: | ------------------------: | ---------------------: |
| lab-mw3xhr6o      |    180 s |                         224 / 222 |         1.825 s |          19,160 / 158,400 | 5.04 / 9.30 / 14.09 ms |
| pr222-native-a    |    420 s |                         450 / 448 |         1.900 s |          41,139 / 369,600 | 5.46 / 9.73 / 13.95 ms |
| Independent PR214 |    180 s |                         228 / 226 |         1.875 s |          20,906 / 158,400 | 5.25 / 9.73 / 14.67 ms |

The sampled 20 s G v2 paired profile observed 26 loss episodes, 21 recoveries
and a 1.825 s median recovery. Movement and dynamic balance were substantial
inclusive spans. Native/replay generation and geometry checks have separately
timed scopes. CPU, heap and GC allocation observations are workload-specific.
The gait and pass work removed by source inspection has no established
end-to-end speedup. Run cost ablations serially, at the same tick count,
fixture and observer mode.

Two paired 800-tick profiled runs in reversed order yielded mean tick times
of 7.93/7.18 ms for G, 7.50/7.43 ms for contact-only and 7.40/7.58 ms for H.
Peak sampled heap was 172.3/172.1, 172.4/175.9 and 161.1/159.9 MiB respectively.
Other corpus processes shared the machine and ordering reversed the CPU
ranking. These runs give instrumented observations of the three variants.

The final support-gate source was profiled on the same 800 ticks.
Concurrent match runs also shared the machine during this comparison.

| Selection    |        Mean / P95 / P99 | Process CPU | Peak sampled heap |
| ------------ | ----------------------: | ----------: | ----------------: |
| G v2         | 6.84 / 11.68 / 17.78 ms |    7,922 ms |         172.5 MiB |
| Contact-only | 6.47 / 11.34 / 17.79 ms |    7,594 ms |         179.2 MiB |
| H            | 6.41 / 10.98 / 16.70 ms |    7,141 ms |         159.5 MiB |

Peak process RSS was about 369,000 KiB in all three selections. These readings
describe the instrumented workload. An isolated repeat is needed to
attribute a stable performance difference to a mechanism.

## Evidence and gate status

The five PR227 checks preserve archived contact, support, grounded recovery,
independent contact and endline throw evidence. Together with 71:58, the
new checkpoint runner covers 52:57, 63:12.875, 89:51.125, independent
134.387 s and 41:56. The PR228 checkpoint and match runners provide exact
timings, compact receipts and frozen inputs at physical halts.

The five source-bound restart fixtures give the same placement, legal release
and first ball movement in G v2 and H. Paired kickoff restarts at 140.600 s,
native-a throw-in at 151.125 s, independent corner at 155.425 s, its earlier
variant at 124.275 s and the native-a endline throw at 316.625 s. Both throws
preserve the two-metre opponent requirement and the thrower's second-touch
restriction. [Restart receipt](performance/pr228/restart-controls.json).

The H renderer control checks canonical world positions, rotations and boot
patches through 32 ticks of the ordinary pass fixture. Each tick also
compares the replay frame after native JSON round trip and exercises the
frame used on seek.

```sh
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Checkpoints.mjs --editions=D,E,F,G,contact,H
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Restarts.mjs --check
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --seconds=180 --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --seconds=600 --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --half --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --trace
```

Use the `native-a` and `independent` fixture names for the remaining archived
starts. The independent 134.387 s checkpoint is a loaded G native fixture and
supports G, contact and H. Runner wall-clock failures and recorded
`physical_contact` halts have separate reporting.

## Ordinary development matches before the 71:58 follow-up

The three archived kickoffs and the untuned `pr228-development-untuned` seed
all clear the 180 s and 600 s stages. At both stages their native hashes match
the first H draft. The later terminal receipts retain the onset of a halt,
the score, football events, support episodes, pauses and performance counters.
Pose checks sampled the canonical skeleton throughout the runs.

| Start               | First H attempt            | H with geometric support gate        |
| ------------------- | -------------------------- | ------------------------------------ |
| lab-mw3xhr6o        | Geometry at 984.100 s      | Geometry at 1021.875 s, 0–0          |
| pr222-native-a      | Event budget at 1370.975 s | Geometry at 1651.208 s, 0–0          |
| Independent PR214   | Event budget at 1691.590 s | Same event budget at 1691.590 s, 0–0 |
| Untuned development | Geometry at 1253.507 s     | Same geometry at 1253.507 s, 1–0     |

On the independent start the final unresolved tick spends its event budget
on 17 bounded search frontiers without a limb impact. The untuned seed
executes two observed defender wins and a goal before the rigid overlap
failure. Actual second touches occur in ordinary play, while the
source-bound 41:56 regression remains.

The four final traces record 437 committed composed-limb responses and
425 encounter identifiers summed across fixtures. They record zero
responses using the carried-contact law across canonical ticks. The
supported same-tick native-a pair and the explicit detection of unsupported
carried geometry are the demonstrated effects of this candidate.

The final native-a run passes its old halt from kickoff. A later left-shin
impulse is followed by 4.247 mm of unsupported right-shin overlap in the
same encounter. All four attempts stopped before halftime. The current
candidate at that point completed **0 of 4 halves and 0 of 4 full matches**. The sealed
confirmation starts were reserved.

| Start               | Loss episodes / ended by recovery | Median recovery | Invalid / sampled poses |        Mean / P95 / P99 |
| ------------------- | --------------------------------: | --------------: | ----------------------: | ----------------------: |
| lab-mw3xhr6o        |                     1,318 / 1,312 |         1.875 s |              0 / 22,462 | 5.94 / 10.09 / 15.07 ms |
| pr222-native-a      |                     1,957 / 1,955 |         1.875 s |              0 / 36,322 |  5.62 / 9.82 / 14.15 ms |
| Independent PR214   |                     1,935 / 1,930 |         1.850 s |              0 / 37,202 |  5.38 / 9.16 / 13.97 ms |
| Untuned development |                     1,663 / 1,660 |         1.900 s |              0 / 27,566 | 6.03 / 10.43 / 15.30 ms |

These are traced tick timings. A majority of loss onsets had an opponent
load recorded in the preceding tick in the first H attempts. That temporal
association and the observed episode duration need further calibration.
The [source-bound receipts](performance/pr228/receipts.json) also record
the slips, corrective steps, touches, opponent wins, shots, goals, restarts,
ball-work residuals and the exact native halt inputs.

## Full-match H reruns after the 71:58 follow-up

The four full-match attempts restarted at kickoff. All four passed 180 s and
600 s with the same native milestone hashes. Each stopped before halftime at
the same contact and with the same native input bytes as the previous attempt.

| Start               | Halt time   | Solver result                    |
| ------------------- | ----------: | -------------------------------- |
| lab-mw3xhr6o         |  1021.875 s | Unresolved leg-contact geometry  |
| pr222-native-a      |  1651.208 s | Unresolved leg-contact geometry  |
| Independent PR214   |  1691.590 s | Interval event budget            |
| Untuned development |  1253.507 s | Unresolved leg-contact geometry  |

H completed **0 of 4 halves and 0 of 4 full matches**. The sealed confirmation
starts remain reserved. The [follow-up receipt](performance/pr228/continuation-7158.json)
records the replay gap audit, exact hash comparisons and links to the frozen inputs.

## Integration verdicts

| Gate                       | Decision                                                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Persistent contact         | Experimental rigid pair and native carry. Adjacent supported geometry remains open.                                           |
| Compliance                 | Open. Calibrated elastic work, load duration and unloading remain dependencies.                                               |
| Balance and support        | G v2 episodes quantified. H exercises corrective support. The loss frequency and recovery physiology need validation.         |
| Learned motor architecture | Three versioned references in live owners. Broader adaptation and interruption evidence remains open.                         |
| Football action continuity | Archived second touch at 41:56 still regresses relative to F.                                                                 |
| Computational performance  | Reuse implemented. Overall benefit and separate CPU/memory effects remain unproven.                                           |
| Full-match stability       | Requires the staged results and four complete development matches before promotion.                                           |
| Overall                    | RETAIN_EXPERIMENTAL. Investigate the frozen full-match halts and certify the wider boot/shin/pitch contact interval.          |
