---
name: papercraft-web-app
description: Build or revise an interactive papercraft web app that matches A Bite’s Journey, One Heartbeat and One Breath in the Papercraft SPM gallery. Use for requests to make a papercraft web app, animation or lesson in that style.
---

# Papercraft web app

## Start from the shipped lessons

Open and run the three reference lessons before building. Start from their existing implementation, rather than designing a new shell. If a new topic needs a different illustration, swap the art, content, hotspots and voice cues; keep the viewing experience.

| Reference | What to carry over |
| --- | --- |
| [A Bite’s Journey](../../../biology-spm-digestion/index.html) | Full-height portrait stage with no dead space below, forest-green language controls, clear cutaway artwork and separate animated paths for different substances. |
| [One Heartbeat](../../../biology-spm-heart/index.html) | Opening sound-choice layout, chapter pacing and in-scene anatomy labels that appear as the animation reaches each structure and stay for that chapter. |
| [One Breath](../../../biology-spm-lungs/index.html) | Actions inside the scene that let students observe a change and continue the story. |

Live gallery: https://mersdev.github.io/papercraft-spm/

## Match the player

- Reuse the Heart opening: a centered sound-choice card over the blurred stage, a single full-width language button, then **Play with sound** and **Continue without sound** (localized). Nothing starts before the choice. Silent mode keeps captions.
- Support English and Bahasa Melayu throughout: interface, captions, narration, labels and tap-to-explore explanations. The opening and desktop navbar show **Tukar ke Bahasa Inggeris** in Malay and **Switch to Malay** in English. The phone navbar shows **EN** in Malay and **BM** in English. Keep the full translated accessible label. Match the forest-green language buttons from A Bite’s Journey, including focus states; keep topic-specific illustration colors.
- Use the Bite portrait layout: spend the available viewport height on the stage, keep captions and controls below it and use a responsive viewBox with label anchors. Don’t stretch the art or clip labels. Preserve usable touch targets of at least 44 px for controls and hotspots. Let very short screens scroll rather than covering the story.
- Match the simple playback controls: chapters, sound, pause/resume, replay and manual Next. Do not advance chapters automatically. Do not add quizzes, roaming avatars, or lesson dashboards unless asked.

## Animate the teaching point

1. Break the topic into short story chapters. For curriculum material, confirm the exact syllabus scope and credit the source.
2. Use layered, textured cut-paper artwork. Prefer SVG for elements that must move, respond to taps, or keep labels attached. Use image generation only if it helps the artwork, and use any generated asset as part of the interactive scene, not a static image behind unrelated text.
3. Show the actual process. Distinguish flows or states when mixing them would mislead students. Use short labels and a small legend only when needed.
4. Put the labels inside the scene and point them at the structure, not the moving token. Reveal each as the animation reaches the structure, keep revealed labels visible until the chapter ends, and clear them when the student changes chapter. Let students pause and tap relevant parts to see what they do. Build at least one meaningful interaction into the story.
5. Use one active, clean, echo-free narration track per selected language. Cue the animation and captions to that track. Pause or replace it when switching languages or exploring a part. Do not play overlapping voices or start audio before consent. Preserve the learner’s chapter and sound choice when changing language.

## Check before publishing

- Serve the project locally over HTTP and open the real lesson entry point. Check the opening, both languages, both sound choices, captions, manual Next, replay, and tap-to-explore in every chapter.
- Test portrait at 320 px and at a typical phone size (around 390 px), plus desktop and a short viewport. Check that controls stay reachable, the stage uses the available height, and labels remain readable and anchored after changes in screen size.
- Confirm there is no audio before consent and only one narration plays at a time. When publishing, open the actual Pages link and verify that it serves the tested version.
