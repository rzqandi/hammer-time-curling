# Strategy / design notes

- Physics is a shared module (`game/physics.js`) used by both the browser game and
  Node unit tests, so scoring/collision/curl behaviour is verified headlessly.
- Curl model: lateral acceleration proportional to spin, increasing as the
  stone slows — the signature late bend of a real curling delivery.
- Sweeping halves friction, rewarding active play during the slide.
- AI skip: draws to the button when the house is empty, otherwise targets the
  opponent's shot stone with a takeout-weight delivery; error scales with skill.
- Match structure mirrors real curling: ends, hammer advantage to the loser,
  blank ends, closest-stone scoring.
