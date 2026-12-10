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

At 71:58.875 the first shared tick ends with 6.810 mm left-shin and 8.888 mm
right-shin clearance in G v2 and both new selections. One tick later the
original player's right boot has +0.010 mm reference gap and the right shin
has −16.902 mm. A second player takes a retained boot touch at
4318.920141 s and shows −33.985 mm right-shin gap at the tick boundary.
The scoped H recheck exposes an unresolved composed-leg geometry event at
4318.925 s on the second player. G v2 advances the 650 ms window. The
boot and shin sequence localizes the failure to the contact continuation.
Neither overlap has a supported compression, work and unloading account.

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

The gait shares the sinusoidal lift term within a stance advance. The pass
sampler skips deriving the unused stroke-acceleration bound for intervals
entirely before or after an active swing. Both reuse existing dynamics and
foot geometry. Existing football attributes continue to enter through their
current movement and strike capabilities. H adds no rating. A dedicated
cause-and-effect study across attribute values and ordinary pressured
receptions remains open.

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

## Evidence and gate status

The five PR227 checks preserve archived contact, support, grounded recovery,
independent contact and endline throw evidence. The two PR228 benchmarks
provide exact timings, compact receipts and frozen inputs at physical halts.

```sh
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Checkpoints.mjs --editions=D,E,F,G,contact,H
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --seconds=180 --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --seconds=600 --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --half --trace
node --experimental-transform-types --import ./scripts/registerTypescriptLoader.mjs scripts/benchmarkPr228Matches.mjs paired H --trace
```

Use the `native-a` and `independent` fixture names for the remaining archived
starts. The independent 134.387 s checkpoint is a loaded G native fixture and
supports G, contact and H. Runner wall-clock failures and recorded
`physical_contact` halts have separate reporting.

| Gate                       | Decision                                                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Persistent contact         | Experimental rigid pair and native carry. Adjacent supported geometry remains open.                                           |
| Compliance                 | Open. Calibrated elastic work, load duration and unloading remain dependencies.                                               |
| Balance and support        | G v2 episodes quantified. H exercises corrective support. The loss frequency and recovery physiology need validation.         |
| Learned motor architecture | Three versioned references in live owners. Broader adaptation and interruption evidence remains open.                         |
| Football action continuity | Archived second touch at 41:56 still regresses relative to F.                                                                 |
| Computational performance  | Reuse implemented. Overall benefit and separate CPU/memory effects remain unproven.                                           |
| Full-match stability       | Requires the staged results and four complete development matches before promotion.                                           |
| Overall                    | RETAIN_EXPERIMENTAL. Prioritize a certified boot/shin/pitch contact interval, then repeat continuation and matched long runs. |
