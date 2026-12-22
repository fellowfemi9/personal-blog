// Femi9 pose library, generated from the owner's yoga-app pose_library.py and yoga-data photos.
export interface Pose { id: string; name: string; sanskrit: string; level: "beginner" | "intermediate" | "advanced"; difficulty: number; hold: number; cue: string; breath: string; avoid: string[]; note: string; image: string | null }

export const POSES: Pose[] = [
 {
  "id": "cat-pose",
  "name": "Cat Pose",
  "sanskrit": "Marjaryasana",
  "level": "beginner",
  "difficulty": 1,
  "hold": 20,
  "cue": "Round your spine toward the ceiling. Drop your head gently.",
  "breath": "Exhale fully as you round.",
  "avoid": [
   "neck"
  ],
  "note": "Pairs with Cow Pose — alternate 4–6 rounds.",
  "image": "/yoga/poses/cat-pose.jpg"
 },
 {
  "id": "cow-pose",
  "name": "Cow Pose",
  "sanskrit": "Bitilasana",
  "level": "beginner",
  "difficulty": 1,
  "hold": 20,
  "cue": "Lift your tailbone and chest. Let your belly drop.",
  "breath": "Inhale as you open the chest.",
  "avoid": [
   "neck"
  ],
  "note": "Pairs with Cat Pose — alternate 4–6 rounds.",
  "image": null
 },
 {
  "id": "standing-side-bend",
  "name": "Standing Side Bend",
  "sanskrit": "Parsva Urdhva Hastasana",
  "level": "beginner",
  "difficulty": 1,
  "hold": 20,
  "cue": "Reach one arm overhead and arc to the side. Keep both feet grounded.",
  "breath": "Inhale to lengthen; exhale to deepen the bend.",
  "avoid": [],
  "note": "Good opener for lateral body before twists.",
  "image": "/yoga/poses/standing-side-bend.jpg"
 },
 {
  "id": "legs-up-the-wall-pose",
  "name": "Legs Up the Wall",
  "sanskrit": "Viparita Karani",
  "level": "beginner",
  "difficulty": 1,
  "hold": 120,
  "cue": "Scoot hips close to the wall. Relax completely. Close your eyes.",
  "breath": "Natural breathing. Let the nervous system settle.",
  "avoid": [
   "back"
  ],
  "note": "Hold 2–5 minutes. Ideal final pose before Savasana.",
  "image": "/yoga/poses/legs-up-the-wall-pose.jpg"
 },
 {
  "id": "downward-facing-dog",
  "name": "Downward Facing Dog",
  "sanskrit": "Adho Mukha Svanasana",
  "level": "beginner",
  "difficulty": 2,
  "hold": 30,
  "cue": "Press the floor away. Lift your hips high. Soften your knees if hamstrings are tight.",
  "breath": "Breathe steadily. Lengthen on each exhale.",
  "avoid": [
   "wrist",
   "shoulder"
  ],
  "note": "Natural transition point between standing and floor work.",
  "image": "/yoga/poses/downward-facing-dog.jpg"
 },
 {
  "id": "goddess-fold-with-thinker-arms-or-modified-utkata-konasana",
  "name": "Goddess Fold",
  "sanskrit": "Utkata Konasana Forward Fold",
  "level": "beginner",
  "difficulty": 2,
  "hold": 30,
  "cue": "Fold from the hips, not the waist. Let your head hang heavy.",
  "breath": "Exhale to soften deeper into the fold.",
  "avoid": [
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/goddess-fold-with-thinker-arms-or-modified-utkata-konasana.jpg"
 },
 {
  "id": "wide-legged-forward-fold",
  "name": "Wide-Legged Forward Fold",
  "sanskrit": "Prasarita Padottanasana",
  "level": "beginner",
  "difficulty": 2,
  "hold": 40,
  "cue": "Hinge at the hips. Walk hands back between feet. Let gravity do the work.",
  "breath": "Exhale to release deeper. Inhale to lengthen the spine.",
  "avoid": [
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/wide-legged-forward-fold.jpg"
 },
 {
  "id": "wide-legged-forward-fold",
  "name": "Wide-Legged Forward Fold (Cooldown)",
  "sanskrit": "Prasarita Padottanasana",
  "level": "beginner",
  "difficulty": 2,
  "hold": 45,
  "cue": "Let the crown of the head drop. Relax the neck completely.",
  "breath": "Natural slow breaths. Soften on every exhale.",
  "avoid": [
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/wide-legged-forward-fold.jpg"
 },
 {
  "id": "goddess-fold-with-thinker-arms-or-modified-utkata-konasana",
  "name": "Goddess Fold (Cooldown)",
  "sanskrit": "Utkata Konasana Fold",
  "level": "beginner",
  "difficulty": 2,
  "hold": 40,
  "cue": "Walk hands forward. Let the hips sink and the back release.",
  "breath": "Exhale to soften. No effort — pure release.",
  "avoid": [],
  "note": "",
  "image": "/yoga/poses/goddess-fold-with-thinker-arms-or-modified-utkata-konasana.jpg"
 },
 {
  "id": "three-legged-downward-facing-dog",
  "name": "Three-Legged Downward Dog",
  "sanskrit": "Tri Pada Adho Mukha Svanasana",
  "level": "beginner",
  "difficulty": 3,
  "hold": 25,
  "cue": "Stack the lifted hip over the grounded hip. Keep hips square.",
  "breath": "Inhale to lift the leg; breathe evenly while held.",
  "avoid": [
   "wrist",
   "shoulder"
  ],
  "note": "Flows naturally from Downward Dog into Low Lunge.",
  "image": "/yoga/poses/three-legged-downward-facing-dog.jpg"
 },
 {
  "id": "low-lunge-with-chest-opener-or-modified-anjaneyasana",
  "name": "Low Lunge with Chest Opener",
  "sanskrit": "Anjaneyasana Variation",
  "level": "beginner",
  "difficulty": 3,
  "hold": 30,
  "cue": "Lower your back knee. Lift your chest and draw your shoulders back.",
  "breath": "Inhale to open the chest; hold the breath at the top.",
  "avoid": [
   "knee"
  ],
  "note": "Step front foot back to Downward Dog to transition sides.",
  "image": "/yoga/poses/low-lunge-with-chest-opener-or-modified-anjaneyasana.jpg"
 },
 {
  "id": "warrior-1-pose-prenatal",
  "name": "Warrior I",
  "sanskrit": "Virabhadrasana I",
  "level": "beginner",
  "difficulty": 3,
  "hold": 30,
  "cue": "Square your hips forward. Bend the front knee over the ankle.",
  "breath": "Inhale arms up; breathe deeply in the pose.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "Open to Warrior II by rotating the back foot out.",
  "image": null
 },
 {
  "id": "warrior-2-pose-prenatal",
  "name": "Warrior II",
  "sanskrit": "Virabhadrasana II",
  "level": "beginner",
  "difficulty": 3,
  "hold": 30,
  "cue": "Extend arms parallel to the floor. Gaze over your front fingertips.",
  "breath": "Long steady breaths. Sink deeper on each exhale.",
  "avoid": [
   "knee"
  ],
  "note": "Straighten front leg to move into Pyramid Pose.",
  "image": null
 },
 {
  "id": "wide-legged-goddess-pose",
  "name": "Wide-Legged Goddess Pose",
  "sanskrit": "Utkata Konasana",
  "level": "beginner",
  "difficulty": 3,
  "hold": 30,
  "cue": "Toes point out 45°. Knees track over toes. Sink the hips to knee height.",
  "breath": "Breathe into the belly. Hold strong.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/wide-legged-goddess-pose.jpg"
 },
 {
  "id": "single-leg-balance",
  "name": "Single Leg Balance",
  "sanskrit": "Eka Pada Pranamasana",
  "level": "beginner",
  "difficulty": 3,
  "hold": 25,
  "cue": "Fix your gaze on a still point. Engage your standing leg fully.",
  "breath": "Slow even breaths calm the nervous system for balance.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/single-leg-balance.jpg"
 },
 {
  "id": "low-lunge-with-chest-opener-or-modified-anjaneyasana",
  "name": "Low Lunge Chest Opener",
  "sanskrit": "Anjaneyasana",
  "level": "beginner",
  "difficulty": 3,
  "hold": 30,
  "cue": "Draw shoulders back and down. Lift the sternum.",
  "breath": "Inhale to open; hold with even breaths.",
  "avoid": [
   "knee"
  ],
  "note": "",
  "image": "/yoga/poses/low-lunge-with-chest-opener-or-modified-anjaneyasana.jpg"
 },
 {
  "id": "cobra-pose-variation",
  "name": "Cobra Variation",
  "sanskrit": "Bhujangasana Variation",
  "level": "beginner",
  "difficulty": 3,
  "hold": 25,
  "cue": "Press the tops of your feet down. Lift only as high as your back allows.",
  "breath": "Inhale to rise; hold briefly at top.",
  "avoid": [
   "back",
   "wrist"
  ],
  "note": "",
  "image": "/yoga/poses/cobra-pose-variation.jpg"
 },
 {
  "id": "anjaneyasana-or-back-bend-variation",
  "name": "Low Lunge Backbend",
  "sanskrit": "Anjaneyasana Backbend",
  "level": "beginner",
  "difficulty": 4,
  "hold": 30,
  "cue": "Tuck your pelvis before bending back. Avoid crunching the lower back.",
  "breath": "Inhale to rise; exhale gently as you deepen.",
  "avoid": [
   "knee",
   "back"
  ],
  "note": "Transition: bring hands down, step back to Downward Dog.",
  "image": "/yoga/poses/anjaneyasana-or-back-bend-variation.jpg"
 },
 {
  "id": "pyramid-pose",
  "name": "Pyramid Pose",
  "sanskrit": "Parsvottanasana",
  "level": "intermediate",
  "difficulty": 4,
  "hold": 35,
  "cue": "Square hips to the front. Fold with a flat back before rounding.",
  "breath": "Inhale to lengthen; exhale to fold deeper.",
  "avoid": [
   "back",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/pyramid-pose.jpg"
 },
 {
  "id": "forward-bend-with-knee-touching-the-head",
  "name": "Head-to-Knee Forward Bend",
  "sanskrit": "Janu Sirsasana",
  "level": "intermediate",
  "difficulty": 4,
  "hold": 45,
  "cue": "Rotate the torso toward the extended leg. Fold from the hip, not the waist.",
  "breath": "Exhale to lengthen forward. Soften on each breath.",
  "avoid": [
   "knee",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/forward-bend-with-knee-touching-the-head.jpg"
 },
 {
  "id": "forward-bend-with-knee-touching-the-head",
  "name": "Head-to-Knee Pose (Cooldown)",
  "sanskrit": "Janu Sirsasana",
  "level": "intermediate",
  "difficulty": 4,
  "hold": 60,
  "cue": "Soften the jaw. Release the shoulders. Fold without forcing.",
  "breath": "Long exhales into the hamstrings.",
  "avoid": [
   "knee",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/forward-bend-with-knee-touching-the-head.jpg"
 },
 {
  "id": "pigeon-pose",
  "name": "Pigeon Pose",
  "sanskrit": "Eka Pada Rajakapotasana",
  "level": "intermediate",
  "difficulty": 5,
  "hold": 60,
  "cue": "Square your hips toward the mat. Flex the front foot to protect the knee.",
  "breath": "Long slow exhales. Let the hip release with each breath.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "Hold 60–90 s per side. Best placed after peak pose.",
  "image": "/yoga/poses/pigeon-pose.jpg"
 },
 {
  "id": "skandasana",
  "name": "Skandasana (Side Lunge)",
  "sanskrit": "Skandasana",
  "level": "intermediate",
  "difficulty": 5,
  "hold": 30,
  "cue": "Bend one knee deeply while extending the other leg. Keep the heel grounded.",
  "breath": "Breathe steadily into the inner thighs.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/skandasana.jpg"
 },
 {
  "id": "pigeon-pose",
  "name": "Pigeon Pose (Cooldown)",
  "sanskrit": "Eka Pada Rajakapotasana",
  "level": "intermediate",
  "difficulty": 5,
  "hold": 90,
  "cue": "Prop with a blanket under the hip if needed. Surrender the weight.",
  "breath": "Long slow exhales. Release tension with each breath.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/pigeon-pose.jpg"
 },
 {
  "id": "warrior-3-pose",
  "name": "Warrior III",
  "sanskrit": "Virabhadrasana III",
  "level": "intermediate",
  "difficulty": 6,
  "hold": 30,
  "cue": "Hinge forward from one hip. Flex the lifted foot. Keep the body in one line.",
  "breath": "Inhale to prepare; exhale to tip forward.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": null
 },
 {
  "id": "standing-big-toe-hold-variation-pose",
  "name": "Standing Big-Toe Hold",
  "sanskrit": "Utthita Hasta Padangusthasana",
  "level": "intermediate",
  "difficulty": 6,
  "hold": 30,
  "cue": "Ground through the standing foot. Extend the lifted leg slowly.",
  "breath": "Inhale to lift; long exhales maintain balance.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/standing-big-toe-hold-variation-pose.jpg"
 },
 {
  "id": "extended-hand-to-big-toe-pose",
  "name": "Extended Hand-to-Big-Toe Pose",
  "sanskrit": "Utthita Hasta Padangusthasana",
  "level": "intermediate",
  "difficulty": 6,
  "hold": 30,
  "cue": "Flex the extended foot. Keep the spine long — don't collapse.",
  "breath": "Steady breath prevents wobbling.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": null
 },
 {
  "id": "half-lotus-variation-eagle-pose",
  "name": "Half-Lotus Eagle Variation",
  "sanskrit": "Ardha Padmasana Garudasana",
  "level": "intermediate",
  "difficulty": 6,
  "hold": 30,
  "cue": "Wrap arms eagle-style while seated in half lotus. Keep the spine tall.",
  "breath": "Breathe into the upper back and shoulders.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/half-lotus-variation-eagle-pose.jpg"
 },
 {
  "id": "halasana-180-degree",
  "name": "Plow Pose",
  "sanskrit": "Halasana",
  "level": "intermediate",
  "difficulty": 6,
  "hold": 45,
  "cue": "Support your lower back with your hands. Toes touch the floor behind you.",
  "breath": "Slow deep breaths. Exit slowly — never roll out quickly.",
  "avoid": [
   "neck",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/halasana-180-degree.jpg"
 },
 {
  "id": "dancer-pose-or-natarajasana",
  "name": "Dancer Pose",
  "sanskrit": "Natarajasana",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 30,
  "cue": "Kick your foot into your hand to open the chest. Lean forward with control.",
  "breath": "Inhale as you open; hold the breath at peak.",
  "avoid": [
   "knee",
   "shoulder",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/dancer-pose-or-natarajasana.jpg"
 },
 {
  "id": "modified-chakarasana",
  "name": "Modified Wheel Pose",
  "sanskrit": "Modified Chakrasana",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 25,
  "cue": "Elbows stay bent. Focus on lifting the chest, not the full bridge.",
  "breath": "Inhale to lift; breathe slowly.",
  "avoid": [
   "back",
   "wrist",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/modified-chakarasana.jpg"
 },
 {
  "id": "modified-crow-pose-or-bakasana",
  "name": "Modified Crow Pose",
  "sanskrit": "Bakasana (Modified)",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 20,
  "cue": "Place knees on the backs of upper arms. Lean forward slowly until toes lift.",
  "breath": "Inhale before lifting; hold breath briefly at peak.",
  "avoid": [
   "wrist",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/modified-crow-pose-or-bakasana.jpg"
 },
 {
  "id": "wall-supported-headstand-variation",
  "name": "Wall Headstand Variation",
  "sanskrit": "Salamba Sirsasana (Wall)",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 30,
  "cue": "Use the wall for confidence. Aim to take weight off the wall progressively.",
  "breath": "Steady breaths. Exit if you feel pressure in the neck.",
  "avoid": [
   "neck",
   "back",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/wall-supported-headstand-variation.jpg"
 },
 {
  "id": "modified-forearm-stand-or-pincha-mayurasana",
  "name": "Modified Forearm Stand",
  "sanskrit": "Modified Pincha Mayurasana",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 20,
  "cue": "Dolphin prep — lift one leg at a time without fully inverting.",
  "breath": "Exhale to lift; steady breath throughout.",
  "avoid": [
   "shoulder",
   "neck"
  ],
  "note": "",
  "image": "/yoga/poses/modified-forearm-stand-or-pincha-mayurasana.jpg"
 },
 {
  "id": "unsupported-cobra-pose-or-sarvangasana",
  "name": "Shoulder Stand",
  "sanskrit": "Sarvangasana",
  "level": "intermediate",
  "difficulty": 7,
  "hold": 45,
  "cue": "Support the lower back with hands. Keep the neck long — do not turn the head.",
  "breath": "Breathe naturally. Focus on the throat.",
  "avoid": [
   "neck",
   "back",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/unsupported-cobra-pose-or-sarvangasana.jpg"
 },
 {
  "id": "supported-forearm-stand-or-pincha-mayurasana",
  "name": "Supported Forearm Stand",
  "sanskrit": "Pincha Mayurasana (Supported)",
  "level": "intermediate",
  "difficulty": 8,
  "hold": 20,
  "cue": "Use a block between hands to keep elbows stable. Kick up gently.",
  "breath": "Breathe steadily; exit slowly.",
  "avoid": [
   "shoulder",
   "neck",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/supported-forearm-stand-or-pincha-mayurasana.jpg"
 },
 {
  "id": "knee-to-ear-pose-or-karnapidasana",
  "name": "Knee-to-Ear Pose",
  "sanskrit": "Karnapidasana",
  "level": "advanced",
  "difficulty": 7,
  "hold": 30,
  "cue": "From Plow, bend knees to ears. Keep the neck long.",
  "breath": "Soft slow breaths. Feel the spine release.",
  "avoid": [
   "neck",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/knee-to-ear-pose-or-karnapidasana.jpg"
 },
 {
  "id": "advanced-skandasana",
  "name": "Advanced Skandasana",
  "sanskrit": "Advanced Skandasana",
  "level": "advanced",
  "difficulty": 8,
  "hold": 25,
  "cue": "Sink the hips low. Keep the extended leg fully active.",
  "breath": "Breathe into the inner groin and hips.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/advanced-skandasana.jpg"
 },
 {
  "id": "observer-balance-or-eka-pada-chakorasana-variation",
  "name": "Observer Balance",
  "sanskrit": "Eka Pada Chakorasana Variation",
  "level": "advanced",
  "difficulty": 8,
  "hold": 20,
  "cue": "Keep the standing leg micro-bent. Engage your core before extending.",
  "breath": "Long slow breaths to maintain balance.",
  "avoid": [
   "knee",
   "hip",
   "wrist"
  ],
  "note": "",
  "image": "/yoga/poses/observer-balance-or-eka-pada-chakorasana-variation.jpg"
 },
 {
  "id": "modified-one-legged-sky-lark-pose",
  "name": "Modified One-Legged Skylark",
  "sanskrit": "Eka Pada Variation",
  "level": "advanced",
  "difficulty": 8,
  "hold": 25,
  "cue": "Ground the sitting bones. Extend the leg from a stable base.",
  "breath": "Inhale to lengthen; exhale to deepen.",
  "avoid": [
   "knee",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/modified-one-legged-sky-lark-pose.jpg"
 },
 {
  "id": "chakarasana-or-wheel-pose",
  "name": "Wheel Pose",
  "sanskrit": "Chakrasana / Urdhva Dhanurasana",
  "level": "advanced",
  "difficulty": 9,
  "hold": 30,
  "cue": "Press evenly through hands and feet. Straighten the arms fully before lifting.",
  "breath": "Inhale to lift; breathe steadily at the top.",
  "avoid": [
   "back",
   "shoulder",
   "wrist",
   "neck"
  ],
  "note": "Always precede with thorough backbend warmup.",
  "image": "/yoga/poses/chakarasana-or-wheel-pose.jpg"
 },
 {
  "id": "chakrasana-or-wheel-pose-variation",
  "name": "Wheel Pose Variation",
  "sanskrit": "Chakrasana Variation",
  "level": "advanced",
  "difficulty": 9,
  "hold": 25,
  "cue": "From Wheel, extend one leg. Keep hips level.",
  "breath": "Inhale to stabilise; exhale to release.",
  "avoid": [
   "back",
   "shoulder",
   "wrist",
   "neck"
  ],
  "note": "",
  "image": "/yoga/poses/chakrasana-or-wheel-pose-variation.jpg"
 },
 {
  "id": "flying-crow-variation",
  "name": "Flying Crow Variation",
  "sanskrit": "Eka Pada Galavasana",
  "level": "advanced",
  "difficulty": 9,
  "hold": 20,
  "cue": "Hook the ankle high on the upper arm. Lean forward until you float.",
  "breath": "Steady controlled breath. Avoid holding the breath too long.",
  "avoid": [
   "wrist",
   "shoulder",
   "hip"
  ],
  "note": "",
  "image": "/yoga/poses/flying-crow-variation.jpg"
 },
 {
  "id": "advanced-standing-balance-or-pendant-pose",
  "name": "Pendant Pose",
  "sanskrit": "Lolasana / Utthita Hasta",
  "level": "advanced",
  "difficulty": 9,
  "hold": 15,
  "cue": "Compress the core. Press down through the hands to lift.",
  "breath": "Exhale and hold briefly while suspended.",
  "avoid": [
   "wrist",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/advanced-standing-balance-or-pendant-pose.jpg"
 },
 {
  "id": "supported-headstand",
  "name": "Supported Headstand",
  "sanskrit": "Salamba Sirsasana",
  "level": "advanced",
  "difficulty": 9,
  "hold": 30,
  "cue": "Weight is on the forearms, not the head. Engage core before lifting legs.",
  "breath": "Breathe normally. Slow breaths prevent panic.",
  "avoid": [
   "neck",
   "back",
   "shoulder"
  ],
  "note": "",
  "image": "/yoga/poses/supported-headstand.jpg"
 },
 {
  "id": "modified-handstand-pose",
  "name": "Modified Handstand",
  "sanskrit": "Adho Mukha Vrksasana (Modified)",
  "level": "advanced",
  "difficulty": 9,
  "hold": 20,
  "cue": "Start at the wall. Stack shoulders over wrists. Kick up one foot at a time.",
  "breath": "Breathe steadily. Exit if wrists ache.",
  "avoid": [
   "wrist",
   "shoulder",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/modified-handstand-pose.jpg"
 },
 {
  "id": "mayurasana-or-peacock-pose",
  "name": "Peacock Pose",
  "sanskrit": "Mayurasana",
  "level": "advanced",
  "difficulty": 10,
  "hold": 15,
  "cue": "Elbows press into the navel. Shift weight forward slowly before lifting feet.",
  "breath": "Hold the breath briefly while balancing.",
  "avoid": [
   "wrist",
   "shoulder",
   "back"
  ],
  "note": "",
  "image": "/yoga/poses/mayurasana-or-peacock-pose.jpg"
 },
 {
  "id": "forearm-stand",
  "name": "Forearm Stand",
  "sanskrit": "Pincha Mayurasana",
  "level": "advanced",
  "difficulty": 10,
  "hold": 20,
  "cue": "Press forearms firmly down. Kick up one leg at a time, then squeeze together.",
  "breath": "Hold breath briefly at inversion; breathe once stable.",
  "avoid": [
   "shoulder",
   "neck",
   "back",
   "wrist"
  ],
  "note": "",
  "image": "/yoga/poses/forearm-stand.jpg"
 }
];
