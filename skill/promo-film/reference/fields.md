# Spec fields

Everything is optional. Missing copy falls back to the defaults of `appType` in `lang`.
Arrays merge by index: `"words": [{ "word": "FIND" }]` changes only the first word.

## Top level

| field | values | notes |
|---|---|---|
| `lang` | `"zh"` \| `"en"` | Traditional Chinese or English defaults |
| `theme` | `"dark"` \| `"light"` | |
| `accent` | `"#RRGGBB"` \| `"auto"` | `auto` picks the logo's main colour |
| `accent2` | `"#RRGGBB"` \| `null` | second colour → gradient accent |
| `appName` | string, ≤ 16 | shown on the HUD, end card and placeholder logo |
| `appType` | `habit` `productivity` `commerce` `finance` `ai` `education` `social` `travel` | picks the dashboard cards and default copy |
| `logo` | image path | transparent PNG best; omitted → a badge with the app's initial |
| `logoMono` | boolean | recolour the logo to the text colour |
| `shots` | 3 image paths | portrait phone screenshots |
| `hud` | boolean | the small corner labels and timecode |
| `tpl` | `{ intro, words, features, data, line, end }` | template index per segment, see below |

## Templates (`tpl`)

| segment | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| `intro` | line + logo pop | icon tiles drop | screenshot wall | typewriter (`copy.hook`) | phone flies in |
| `words` | four word effects | centred stack | | | |
| `features` | one phone, switching sides | three phones | phone close-up | | |
| `data` | sample cards (by `appType`) | review wall | feature tiles | before / after | |
| `line` | two lines, accent word | word by word, centred | | | |
| `end` | logo + URL | download card with QR | big URL | | |

## Copy (`copy`)

| field | limit | used by |
|---|---|---|
| `hook` | 30 | intro 3, typed out |
| `tagline` | 40 | intro subtitle |
| `words[4]` `{ word, sub }` | 40 | four big words |
| `features[3]` `{ tag, l1, l2, sub, chips[3] }` | 40 | feature scenes; `l2` is drawn in the accent |
| `dataTitle`, `dataSub` | 40, 50 | data scene header |
| `cards[]` | 40 | sample cards; which keys a card reads depends on its kind (see below) |
| `rating`, `ratingSub`, `reviews[4]` `{ quote, name }` | 4, 40 | review wall — use real reviews only |
| `tiles[6]` `{ title, sub }` | 40 | feature tiles |
| `beforeTitle`, `afterTitle`, `before[3]`, `after[3]` | 10 | before / after |
| `lineCap`, `line1`, `line2` | 40, 16, 10 | tagline scene; `line2` is the big accent word |
| `slogan` | 50 | end card |
| `url` | 60 | end card; also the QR code in end 1 |
| `badge1`, `badge2`, `qrCaption` | 16 | end 1 buttons (empty `badge2` hides it) |
| `recruit`, `recruitSub` | 20, 30 | small "beta" line on the end card; empty to hide |

### Card kinds per app type (order of `cards[]`)

- habit: line, ring, big, bars, avatars, heat
- productivity: list, line, ring, bars, progress, big
- commerce: hero, stars, progress, steps
- finance: donut, line, big, bars, list
- ai: chat, line, big, bars, progress, stars
- education: quiz, ring, big, heat
- social: feed, line, big, avatars, list
- travel: map, big, progress, list

| kind | keys |
|---|---|
| line | label, value, unit, caption |
| ring | label, caption, value |
| big | label, value, unit, caption, badge, delta |
| bars | label, value, unit |
| avatars | label, line1, line2, value |
| heat | label, value, unit, caption |
| progress | label, value (percent), caption, delta |
| list | label, i1…i5, v1…v5, caption |
| stars | label, value, caption |
| donut | label, value, caption, i1…i4 |
| hero | label, value, unit, caption, badge, delta |
| chat | label, i1 (user), i2 (AI), i3 (user), i4 (AI), caption |
| quiz | label, line1 (question), i1…i4, value (1–4), caption |
| feed | label, v1/i1, v2/i2, v3/i3 (name / post), value |
| map | label, value, i1…i4, caption |
| steps | label, i1…i4, caption |

## Still times (`--stills`)

1-intro 1.4 s · 2-words 2.3 s · 3-feature1 5.15 s · 4-feature2 7.0 s · 5-feature3 8.9 s · 6-data 11.3 s · 7-line 14.6 s · 8-end 16.6 s
