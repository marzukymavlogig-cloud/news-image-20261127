# news-image-20261127 — THE WORLD. front page for 27 Nov 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/marzukymavlogig-cloud/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/marzukymavlogig-cloud/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

Entry for the [make.fun bounty news-image-20261127](https://make.fun/bounty/news-image-20261127):
"Sum up the world's news of Friday 27 November 2026 in one image".

## The poster

A newspaper front page — **THE WORLD.** — for Friday, 27 November 2026.

- **Lead — "EU summit fails":** EU leaders leave Brussels in the early hours
  of Friday with neither the 2028–2034 budget nor the €45bn Ukraine loan
  agreed. 24 of 27 states back the loan (up to €25bn for arms, €20bn for
  Kyiv's budget); the €1.78 trillion budget compromise is rejected too.
- **Ukraine:** Russia launches 155 drones overnight, 83 of them jet-powered;
  strikes hit 27 sites, one killed in Zaporizhzhia, power cut in six
  regions. Estonia scrambles NATO jets over possible drone activity.
- **The Gulf:** drones strike a Kuwaiti air-defence station, killing two
  Italian technicians — the first European civilians killed in the
  US–Israel war on Iran. Kuwait and Italy blame Tehran; Iran denies it.
- **Gaza:** Israel threatens to displace one million Palestinians unless
  Hamas disarms; strikes kill ≥9, including Hamas official Khaled Abu Nada.
- **Europe:** Pablo Hernández de Cos picked to succeed Christine Lagarde as
  ECB president on 7 February 2027 — the first Spaniard to lead the bank.
- **Markets:** Brent crude near $97.71 a barrel, its first weekly gain in a
  month, as Gulf tanker attacks fan supply fears.
- **United States:** Trump calls the pre-election GDP figures "fake" and
  demands a probe after Q3 growth is revised up from 3.4% to 4.3%.
- **Also on Friday:** Kim Jong Un tours nuclear plants, Britain contacts
  100,000 reservists, DR Congo Ebola passes 12,000 cases, New Zealand's
  parliament deadlocked, Cairo tanker fire kills 31, Indonesia mine flood,
  US Air Force cloud breach, London Tube strike, Spain's election eve.

Every story was verified against at least two independent sources (Reuters,
Associated Press, Xinhua, Euronews, Kyiv Post, European Council, UPI,
Al Jazeera, BBC, France24).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, 260,159 bytes)
```

`main.ts` (Node 22, standard library only, no network) validates the PNG
(magic, IHDR, dimensions ≤1024×1024, size ≤1 MiB, valid IEND chunk) and
copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).
