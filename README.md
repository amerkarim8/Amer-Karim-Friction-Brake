# Amer Karim — Friction Brake (الفرامل الاحتكاكية)

An Arabic machine-design page: the braking torque a shoe gives on a drum, the power that torque turns into heat, and how long a spinning mass takes to stop. Clutch Torque is the same friction pair used to transmit; a brake is the one used to stop, and that was the gap.

Live page: https://amerkarim8.github.io/Amer-Karim-Friction-Brake/

## What it does

**Card 1 — braking torque.** With friction coefficient μ, shoe force P and drum radius r,

    T = μ P r

0.35 on 800 N at a 200 mm radius gives 280 N of friction and 56 N·m of braking torque.

**Card 2 — the heat.** Everything that torque does at speed becomes heat in the lining,

    P = T ω = T (2πN/60)

56 N·m at 600 rpm is 62.83 rad/s and 3.5186 kW.

**Card 3 — stopping time.** With moment of inertia I = m k²,

    t = I ω / T

A 50 kg rotor with a 0.15 m radius of gyration stops in 1.2621 s over 6.311 turns, giving up 2.22 kJ.

## Refusals (all in Arabic)

- A friction coefficient of zero or less, or above 1.
- A shoe force, drum radius, braking torque, speed, mass or radius of gyration of zero or less.
- Anything that is not a number.

## Limits

- One shoe, constant coefficient. A real lining's μ falls as it heats, and the page does not model fade.
- The shoe force is an input. The page does not work out the force a lever or a cam applies, and it does not include the self-energising that a leading shoe gives.
- No pressure check on the lining: the page does not compare the contact pressure with what the lining can take, so it will report a torque that would destroy the brake.
- The stopping time assumes a constant torque and a single rotating mass. A vehicle also has to stop its own translation, and that needs the wheel radius and the road friction as well.
- No brake standard, no wear allowance and no thermal capacity: the page gives the heat rate, not whether the drum can absorb it.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.