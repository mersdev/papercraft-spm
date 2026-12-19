# Papercraft SPM

Three illustrated KSSM Form 4 Biology lessons with English and Bahasa Melayu captions, optional narration, tappable diagrams and manual chapter navigation.

| Lesson | Folder | Coverage |
| --- | --- | --- |
| Satu Nafas / One Breath | `biology-spm-lungs/` | Chapter 8: respiratory structures, breathing mechanics, gas exchange and a comparison of selected animal systems |
| Jejak Satu Suapan / A Bite’s Journey | `biology-spm-digestion/` | Chapter 9, sections 9.1–9.5: from digestion to absorption, assimilation and defaecation |
| Jejak Satu Denyut / One Heartbeat | `biology-spm-heart/` | Chapter 10, sections 10.2–10.3: human circulation and the heart’s electrical signal |

Illustrations are simplified and not to scale. The digestion and heart stories are lesson selections, not substitutes for the complete chapters. Curriculum reference: [KPM Form 4 Biology textbook (DLP)](https://fliphtml5.com/ffzny/oipi/TEXTBOOK_KSSM_Biology_Form_4_%28DLP%29/).

## Open the lessons

Serve this folder locally (no accounts or API keys):

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

To publish on GitHub, configure [Settings → Pages](https://github.com/mersdev/papercraft-spm/settings/pages): choose **Deploy from a branch**, **main**, **/ (root)**. The published gallery is at `https://mersdev.github.io/papercraft-spm/` once the deployment succeeds.

## Build another papercraft lesson

Use the [Papercraft Web App skill](.agents/skills/papercraft-web-app/SKILL.md) to match the opening, animation, language controls and phone layout of these three reference lessons.
