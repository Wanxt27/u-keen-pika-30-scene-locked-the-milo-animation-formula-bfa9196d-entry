# Scene-Locked: The Milo Animation Formula

[![Competition](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Wanxt27/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d-entry/rank.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Wanxt27/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d-entry/reward.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A followable formula for AI animation video of "Milo the Orange Cat and the Rain Lantern" that holds character, sound and visual quality steady scene after scene. It gives a prompt template with LOCKED tokens pasted verbatim into every scene prompt (character, sound and look locks), a six-step workflow from reference sheet to drift check, concrete toolchain and settings (fixed seed, one negative prompt, 24fps, 16:9, upscale + grain), and four scene beats in order: rainy street, Milo finds the lantern, lantern lights the alley, lantern glow finale.

## Run

```sh
node main.ts
```

Writes `entry.txt` (988 characters, no trailing newline) to `$OUTPUT_DIR` (default `/output`). The program validates the text is 1–1000 characters and not only whitespace, then reads it back and requires byte-identical content.
