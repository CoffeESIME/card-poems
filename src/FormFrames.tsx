import type { Design } from "./model";
import type { FormTemplateId } from "./formTemplates";

const addedForms = {
  poppyveil: {
    layout: "corners",
    motif:
      "M-9 29Q2 11 1 -4Q-26 2 -29 -24Q-11 -31 1 -14Q10 -34 30 -25Q27 -2 1 -4 M-4 -7q5 -6 10 -1 M-6 19q-13 -17 -25 -13q7 14 25 13",
  },
  irisfold: {
    layout: "diagonal",
    motif:
      "M0 29V0Q-16 -21 -5 -33Q5 -25 3 -7Q10 -30 22 -28Q22 -11 7 -1Q32 -15 35 2Q24 10 8 3Q20 23 4 17L0 5Q-12 22 -28 12Q-32 -1 -4 -2",
  },
  reedsheron: {
    layout: "diagonal",
    motif:
      "M-40 12Q-20 -8 0 -3Q13 -2 10 -14Q8 -28 21 -29l15 4 -14 3q-7 2 -4 12q5 23 -22 23z M-6 13l-3 20h-9m18 -20 3 17h9",
  },
  swallowturn: {
    layout: "frieze",
    motif:
      "M-50 -23Q-21 -20 1 -4Q15 -14 40 -27Q25 -5 12 0l10 1 -10 4Q7 9 -3 7l-32 22 15 -20 -20 5 26 -13Q-33 -2 -50 -23z",
  },
  dunewind: {
    layout: "frieze",
    motif:
      "M-55 18Q-20 12 -1 -16Q15 -7 55 17 M-1 -16q5 19 31 29 M-51 24q22 -9 39 -7m19 5 36 3",
  },
  gorgewater: {
    layout: "corners",
    motif:
      "M-52 -22h21v10h13v13h9v18 M52 -26H27v17H17V2H9v12 M-6 5q14 4 0 10t12 14 M-49 -4h15m63 -1h17",
  },
  harewatch: {
    layout: "diagonal",
    motif:
      "M-38 18q-6 -16 4 -25q12 -13 28 -3l10 3q-5 -21 0 -31q8 0 11 24q4 -22 10 -23q4 11 -3 27q15 7 12 17l-13 4 -7 10h-51z M-22 12q13 -12 16 4",
  },
  whaletide: {
    layout: "medallion",
    motif:
      "M0 23q-4 -18 -19 -20q-18 -3 -29 -24q30 0 48 19q17 -20 48 -19q-9 18 -26 23Q6 4 3 23 M-36 26q13 -4 23 0m17 2q12 -4 29 -2",
  },
  sillcat: {
    layout: "corners",
    motif:
      "M-48 24h96 M-19 21q-5 -17 7 -28l-1 -18 10 8 13 -1 9 -9 1 18q2 11 -8 16q7 8 9 14 M-17 20q-27 1 -19 -13q4 -6 8 -2q-4 8 13 6 M0 -5h2m8 -1h2",
  },
  sleepinghound: {
    layout: "diagonal",
    motif:
      "M-45 14q-4 -22 18 -28q22 -7 39 9q14 -8 24 2l8 11h10q1 8 -17 8h-75q-12 0 -13 -8q9 5 17 3 M17 -4q-8 17 1 18q9 0 8 -14 M-18 9q17 -9 29 4m22 -10 4 1",
  },
  mustardseed: {
    layout: "diagonal",
    motif:
      "M-31 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-7 25Q3 8 16 -22 M2 9Q-20 8 -23 -8Q-7 -10 2 9 M9 -6Q26 -24 39 -18Q32 -3 9 -6 M14 -18q-12 -4 -10 -15q11 3 10 15",
  },
  breadtable: {
    layout: "frieze",
    motif:
      "M-48 10q-1 -26 32 -28l8 9 -5 6 6 6 -8 10q-19 5 -33 -3z M5 11l6 -9 -5 -6 5 -5 -5 -9q34 -2 40 23q-8 11 -41 6z M-34 -1l5 -9m6 10 6 -10 M21 -5l5 -7",
  },
  chapelrose: {
    layout: "medallion",
    motif:
      "M-32 0a32 32 0 1 0 64 0a32 32 0 1 0 -64 0 M0 -7Q-15 -30 0 -28Q15 -30 0 -7Q19 -33 21 -20Q31 -11 7 -2Q35 -13 28 0Q34 12 7 3Q33 17 21 21Q14 31 3 7Q14 34 0 28Q-14 34 -3 7Q-17 32 -21 21Q-32 15 -7 3Q-34 13 -28 0Q-35 -13 -7 -2Q-32 -15 -21 -21Q-15 -32 0 -7z",
  },
  rosarybeads: {
    layout: "corners",
    motif:
      "M-38 -17q36 32 68 -3 M0 0v17m0 -5v18m-7 -11H7 M-32 -12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M-18 -5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M-4 -2a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M11 -6a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
  },
  dharmaspokes: {
    layout: "medallion",
    motif:
      "M-32 0a32 32 0 1 0 64 0a32 32 0 1 0 -64 0 M-27 0a27 27 0 1 0 54 0a27 27 0 1 0 -54 0 M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M5 0h22m-32 0h-22M0 5v22m0 -32v-22 M4 4l15 15M-4 -4l-15 -15M4 -4l15 -15M-4 4l-15 15",
  },
  bodhileaf: {
    layout: "diagonal",
    motif:
      "M0 -17q-17 -24 -32 -3q-12 22 15 33Q-3 20 3 34q0 -15 13 -24q24 -18 11 -32Q15 -34 0 -17z M2 28L0 -18l-6 -15 M1 7l-21 -15m21 9 17 -16",
  },
  leewater: {
    layout: "diagonal",
    motif:
      "M-35 -30q20 0 26 12t15 19 M-30 -30q18 -4 24 11t16 18 M-36 0q3 25 37 25q29 -1 35 -25z M-32 2q10 -5 22 0t23 0t20 0 M-9 28h20",
  },
  aikidocircle: {
    layout: "medallion",
    motif:
      "M-28 14A29 29 0 1 1 25 15 M-21 16A23 23 0 1 0 -12 -19 M-36 24h72m-58 5h40 M-17 25v4m24 -4v4",
  },
  moonford: {
    layout: "medallion",
    motif:
      "M-4 -20a12 12 0 1 0 24 0a12 12 0 1 0 -24 0 M-50 7q22 -6 43 0t50 0 M-12 14h29m-23 5h15m-11 5h7",
  },
  inkridge: {
    layout: "diagonal",
    motif:
      "M-53 19q12 -9 21 -26l9 6 10 -22 24 32 M-26 21l18 -14 9 3 19 -29 30 32 M-30 27q26 -6 52 -4",
  },
  butterflydream: {
    layout: "corners",
    motif:
      "M-3 15Q-44 5 -39 -25Q-19 -30 -2 -2Q10 -29 37 -24Q41 -4 4 7Q32 4 24 21Q12 29 2 13Q-15 35 -27 20Q-30 11 -11 8 M-2 19l4 -25m-1 4 -6 -9m7 9 8 -8",
  },
  bamboopause: {
    layout: "frieze",
    motif:
      "M-15 30l8 -62m-10 43 9 1m-6 -22 9 1 M6 29l16 -50 M10 12q21 -18 33 -14Q31 11 10 12 M-10 -8q-23 -1 -31 -17Q-22 -23 -10 -8",
  },
  kabirloom: {
    layout: "frieze",
    motif:
      "M-40 -25v51m10 -51v51m10 -51v51m10 -51v51m10 -51v51m10 -51v51m10 -51v51m10 -51v51 M-52 10Q-18 -8 48 -11Q16 8 -52 10z M-12 2l23 -4",
  },
  saltlesson: {
    layout: "medallion",
    motif:
      "M-33 0q3 27 33 27T33 0z M-30 2q13 -5 29 0t30 0 M-9 -17l4 -4 4 4 -4 4z M4 -11l3 -3 3 3 -3 3z M0 -29l3 -3 3 3 -3 3z",
  },
  monsoonletter: {
    layout: "diagonal",
    motif:
      "M-45 1q-7 -14 10 -19q5 -19 25 -12q18 -12 31 6q24 -4 25 13q12 15 -9 16h-68q-12 0 -14 -4z M-20 13l-6 11m25 -9 -6 11m25 -10 -4 8",
  },
  palmfolio: {
    layout: "corners",
    motif:
      "M-51 -13l98 -5 2 21 -98 5z M-48 12l98 -5v7l-98 5z M-27 -5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-24 -5q-13 30 -23 26 M-12 -6l43 -2m-43 7 35 -2",
  },
  mendedcuff: {
    layout: "diagonal",
    motif:
      "M-48 -18l92 5 -3 35 -90 -7z M-43 -12l82 5 M-18 4l10 -8 7 12 10 -10 9 10 M-19 -2l5 8m5 -11 5 10m5 -6 4 9m4 -12 6 9",
  },
  nightshiftlamp: {
    layout: "medallion",
    motif:
      "M-34 -19h22l7 19h-36z M-23 0v19m-10 1h20 M5 -9l2 21h29m-28 -4 -3 16m28 -12 4 12 M6 -9h5l2 15h19",
  },
  marginnotes: {
    layout: "corners",
    motif:
      "M-42 -25l79 3 -2 49 -78 -4z M-28 -17l-2 32 M-21 -12l35 2m-35 5 27 2 M-23 6q8 -9 10 0t10 0t11 1 M-20 14q9 -4 17 0t19 0",
  },
  savedportion: {
    layout: "frieze",
    motif:
      "M-47 7q43 29 94 0 M-42 6l12 -21 51 3 18 19 -16 -3 -9 8 -13 -6 -13 5 -13 -9z M-19 -12l-9 16m20 -15 -6 18m19 -17 -3 18m16 -16 2 13",
  },
  elementaltriangles: {
    layout: "frieze",
    motif:
      "M-58 12l12 -23 12 23z M-27 12l12 -23 12 23z M-24 3h18 M4 -11h24L16 12z M35 -11h24L47 12z M38 -3h18",
  },
  starseal: {
    layout: "medallion",
    motif:
      "M0 -34a34 34 0 1 1 0 68a34 34 0 1 1 0 -68z M0 -29l17 52 -44 -32h54L-17 23z",
  },
  threeprinciples: {
    layout: "corners",
    motif:
      "M-46 -8a10 10 0 1 1 0 20a10 10 0 1 1 0 -20z M-56 2h20 M0 -19l12 21h-24z M0 2v19m-8 -7H8 M30 -21a10 10 0 0 0 20 0 M40 -11a9 9 0 1 1 0 18a9 9 0 1 1 0 -18z M40 7v16m-7 -7h14",
  },
  keysigil: {
    layout: "diagonal",
    motif:
      "M-49 0l16 -18 16 18 -16 18z M-40 0l7 -8 7 8 -7 8z M-17 -3h65v14h-7V4h-7v10h-7V3h-44z",
  },
  observatory: {
    layout: "corners",
    motif:
      "M-48 28h96 M-39 28V7h78v21 M-44 7a44 42 0 0 1 88 0z M-11 5q0 -25 16 -40 M0 5q2 -25 15 -37 M-27 16h9m8 0h9m8 0h9",
  },
  sextant: {
    layout: "medallion",
    motif:
      "M-35 21L0 -33l40 48q-33 30 -75 6z M-24 17q27 13 51 -2 M0 -33l9 53 M-29 14l-5 7m18 -3 -2 8m34 -10 4 7 M-16 -18l37 -10 2 7 -36 10z",
  },
  telescope: {
    layout: "frieze",
    motif:
      "M-43 4l62 -29 6 13 -62 29z M18 -26l12 -5 8 17 -12 5z M-41 10l-12 6 3 6 12 -6 M0 2v12l-22 23m22 -23 23 23m-23 -23v24",
  },
  transitplot: {
    layout: "diagonal",
    motif:
      "M-57 -17h29q7 0 10 19t11 20h16q8 0 11 -20t12 -19h25 M-56 32h112 M-48 28v8m24 -8v8m24 -8v8m24 -8v8m24 -8v8",
  },
  helixform: {
    layout: "corners",
    motif:
      "M-58 -19C-35 -19 -34 20 -12 20S11 -20 33 -20Q48 -20 58 4 M-58 19C-35 19 -34 -20 -12 -20S11 20 33 20Q48 20 58 -4 M-52 -17v34m34 -34v34m10 -35v36m36 -37v38m10 -36v34",
  },
  horseshoemagnet: {
    layout: "medallion",
    motif:
      "M-30 -28v35a30 30 0 0 0 60 0v-35H16V7a16 16 0 0 1 -32 0v-35z M-30 -14h14m32 0h14 M-23 -29q23 -33 46 0 M-16 -22q16 -18 32 0",
  },
  cellslide: {
    layout: "frieze",
    motif:
      "M-47 1Q-51 -23 -24 -29T20 -23Q56 -17 43 11T-7 28Q-43 33 -47 1z M-14 -5a12 10 0 1 0 24 0a12 10 0 1 0 -24 0 M18 10q12 -9 17 -3q2 8 -16 8z M-37 5q8 -5 12 1t-9 5z",
  },
  waveform: {
    layout: "diagonal",
    motif:
      "M-18 -33v33a18 18 0 0 0 36 0v-33h-7V0a11 11 0 0 1 -22 0v-33z M-4 18v19h8V18 M-30 -24q-8 12 0 24m-9 -30q-11 19 0 35 M30 -24q8 12 0 24m9 -30q11 19 0 35",
  },
  moonform: {
    layout: "corners",
    motif:
      "M13 -32A34 34 0 1 0 22 27Q-18 23 -15 -6Q-13 -22 13 -32z M-27 1q-5 12 5 21",
  },
  solarflare: {
    layout: "medallion",
    motif:
      "M-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0 M-36 0h-9m90 0h-9 M0 -34v-9m0 86v-9 M-25 -25l-7 -7m64 64 -7 -7 M25 -25l7 -7m-64 64 7 -7 M-17 -16q-17 -25 5 -17q9 2 2 11",
  },
  spiralgalaxy: {
    layout: "frieze",
    motif:
      "M-56 6C-46 -31 21 -39 38 -16C50 3 15 24 -6 15C-26 6 -8 -9 4 -7 M56 -6C46 31 -21 39 -38 16C-50 -3 -15 -24 6 -15C26 -6 8 9 -4 7 M-4 0a4 3 0 1 0 8 0a4 3 0 1 0 -8 0",
  },
  asteroidform: {
    layout: "diagonal",
    motif:
      "M-44 -7l12 -17 29 -10 25 8 22 15 -5 22 -21 17 -31 -3 -23 -12z M-27 -7q7 -12 15 -4t-6 13q-12 0 -9 -9z M6 10q5 -10 14 -7t-2 12q-11 4 -12 -5z M4 -20l8 -2 5 5 -7 4z",
  },
  windshear: {
    layout: "corners",
    motif:
      "M-59 0h71q22 0 18 -18q-3 -12 -15 -7q-8 4 -3 10 M-45 10h79q17 0 17 13t-18 9 M-39 -10h31q15 0 12 -15t-16 -5",
  },
  stormbolt: {
    layout: "medallion",
    motif:
      "M8 -36l-36 42h23l-10 32 44 -50H7l12 -24z M-40 2l10 -14m56 24 11 -17",
  },
  aurorafold: {
    layout: "frieze",
    motif:
      "M-55 21Q-22 -34 0 -16T55 -29 M-55 31Q-22 -12 0 0T55 -15 M-40 3v13m9 -24v14m10 -22v17m10 -19v17m11 -15v16m11 -10v14m11 -14v13m11 -22v16m11 -25v15",
  },
  snowcrystal: {
    layout: "diagonal",
    motif:
      "M0 -34v68 M-30 -17l60 34 M-30 17l60 -34 M-8 -27l8 8 8 -8 M-8 27l8 -8 8 8 M-28 -8l12 -1 -5 -12 M28 8l-12 1 5 12 M-28 8l12 1 -5 12 M28 -8l-12 -1 5 -12",
  },
  volcaniccone: {
    layout: "corners",
    motif:
      "M-58 28q23 -8 43 -42l12 4 13 -4q18 26 48 42z M-16 -12l-7 22 15 -11 9 7 8 -17 M-4 -19q15 -7 4 -14q-10 -7 4 -13",
  },
  ammoniteshell: {
    layout: "medallion",
    motif:
      "M40 13C29 44 -25 41 -36 12C-51 -27 -1 -46 22 -21C47 5 14 30 -7 16C-26 3 -6 -15 6 -7Q17 2 4 5 M-33 17l12 -6m-16 -7 12 1m-8 -16 11 6m-1 -19 7 11m7 -15 1 12m11 -10 -4 11",
  },
  riverdelta: {
    layout: "frieze",
    motif:
      "M-6 -36q16 18 4 33t-7 35 M-1 -16q-2 16 -17 20t-26 24 M0 -4q13 7 17 19t25 16 M-22 6l-3 12 -9 14 M14 10l11 3 12 11 M-52 37q13 -4 26 0t26 0t26 0t26 0",
  },
  faultline: {
    layout: "diagonal",
    motif:
      "M-55 -21h42l18 45h-60z M-5 -30h60v43H12z M-55 -7h47m-47 15h53 M1 -15h54M7 0h48",
  },
  abacusbeads: {
    layout: "corners",
    motif:
      "M-50 -26h100v52H-50z M-50 -13h100 M-50 0h100 M-50 13h100 M-40 -19h9v12h-9z M-27 -19h9v12h-9z M22 -6h9V6h-9z M-40 7h9v12h-9z M-27 7h9v12h-9z M-14 7h9v12h-9z",
  },
  romandial: {
    layout: "medallion",
    motif:
      "M-36 15a39 39 0 0 1 72 0 M-21 -12l12 18m0 -18 -12 18 M0 -12V6m9 -18V6 M-3 22l-11 -6m11 6 20 -11 M-38 16h6m64 0h6",
  },
  binarytape: {
    layout: "frieze",
    motif:
      "M-55 -20h110v40H-55z M-28 -20v40M0 -20v40m28 -40v40 M-47 -6q5 -8 10 0v12q-5 8 -10 0z M-19 -4l5 -5V9 M8 -6q5 -8 10 0v12q-5 8 -10 0z M36 -4l5 -5V9",
  },
  triangularsum: {
    layout: "diagonal",
    motif:
      "M-3 -22a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-11.5 -7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M5.5 -7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-20 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-3 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M14 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-28.5 23a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M-11.5 23a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M5.5 23a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M22.5 23a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
  },
  musicalpause: {
    layout: "corners",
    motif:
      "M-44 12q44 -75 88 0 M-36 8q36 -55 72 0 M-6 6a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
  },
  directionrose: {
    layout: "medallion",
    motif:
      "M0 -38l7 25 14 -8 -8 14 27 7 -27 7 8 14 -14 -8 -7 25 -7 -25 -14 8 8 -14 -27 -7 27 -7 -8 -14 14 8z M0 -38V0l40 0 M0 38V0h-40",
  },
  bracesform: {
    layout: "frieze",
    motif:
      "M-14 -34q-16 0 -16 14v10q0 10 -14 10q14 0 14 10v10q0 14 16 14 M14 -34q16 0 16 14v10q0 10 14 10q-14 0 -14 10v10q0 14 -16 14",
  },
  repeatdots: {
    layout: "diagonal",
    motif:
      "M-45 -20h90m-90 10h90m-90 10h90m-90 10h90m-90 10h90 M20 -23v46m7 -46h5v46h-5z M6 -5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M6 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  },
} as const;

type AddedForm = (typeof addedForms)[keyof typeof addedForms];

const motifs = {
  astrolabe:
    "M-38 0a38 38 0 1 0 76 0a38 38 0 1 0 -76 0 M-31 0a31 31 0 1 0 62 0a31 31 0 1 0 -62 0 M-32 18L32 -18 M0 -38v8 M0 30v8 M-38 0h8 M30 0h8",
  skyplot:
    "M-58 18L-28 -12 4 2 27 -26 54 -12 M-58 14v8m-4 -4h8 M-28 -16v8m-4 -4h8 M4 -2v8m-4 -4h8 M27 -30v8m-4 -4h8 M54 -16v8m-4 -4h8",
  flask:
    "M-13 -37h26v5h-3v22l26 42q2 5 -5 5h-62q-7 0 -5 -5l26 -42v-22h-3z M-22 15q12 -7 23 0t21 0 M4 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
  prism:
    "M-30 28L0 -31l30 59z M-70 -7l52 10 34 -3 M16 0l55 -14 M16 0l55 1 M16 0l55 16",
  rings:
    "M-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0 M-28 1C-94 45 54 7 61 -17Q62 -26 25 -14",
  comettail:
    "M-43 16a13 13 0 1 0 26 0a13 13 0 1 0 -26 0 M-39 5Q-7 -16 55 -37 M-24 3Q9 -11 49 -18 M-17 17Q15 4 38 -2",
  raincloud:
    "M-38 8C-56 7 -53 -16 -35 -16C-30 -43 4 -39 11 -20C32 -32 54 -11 42 5Q39 10 29 10h-67z M-24 18l-6 10 M-2 18l-8 16 M22 18l-6 10",
  haloarc:
    "M-49 24a49 49 0 0 1 98 0 M-38 24a38 38 0 0 1 76 0 M-27 24a27 27 0 0 1 54 0",
  strata:
    "M-53 -23q25 16 53 1t53 1v45q-25 -16 -53 -1t-53 -1z M-53 -8q25 16 53 1t53 1 M-53 7q25 16 53 1t53 1",
  quartz:
    "M-18 25v-45l17 -23 19 24v44L0 37z M-1 -43v59l-17 9 M-1 16l19 9 M18 1l16 -19 10 9 -9 34 -17 6 M-18 1l-15 -17 -10 8 8 32 17 7",
  tallies:
    "M-48 -21v42 M-37 -21v42 M-26 -21v42 M-15 -21v42 M-55 17l47 -33 M12 -21v42 M23 -21v42 M34 -21v42 M45 -21v42 M6 17l46 -33",
  digits:
    "M-58 -14q0 -12 9 -12t9 12v28q0 12 -9 12t-9 -12z M-28 -17l9 -9v52m-8 0h16 M0 -16q2 -15 14 -9q13 7 0 21L0 24h24 M37 -23q23 -10 21 10q-1 10 -14 11q16 -1 16 13q0 20 -24 12",
  infinityloop: "M0 0C-71 -84 -71 84 0 0S71 84 0 0Z",
  pilcrowmark:
    "M26 -31h-34a18 18 0 0 0 0 36h6 M-2 -31v64 M11 -31v64 M-9 33h14 M6 33h14",
} satisfies Record<Exclude<FormTemplateId, keyof typeof addedForms>, string>;

function isForm(id: Design["template"]): id is keyof typeof motifs {
  return Object.hasOwn(motifs, id);
}

function isAddedForm(id: Design["template"]): id is keyof typeof addedForms {
  return Object.hasOwn(addedForms, id);
}

function illustratedFrame(form: AddedForm, d: Design, w: number, h: number) {
  const m = d.margin + 12;
  const right = w - m;
  const base = h - m;
  const scale = 0.78 + d.patternScale * 0.3;
  const gap = 8 + d.innerMargin * 0.3;
  const top = d.decoration !== "bottom";
  const bottom = d.decoration !== "top";
  const ticks = Math.max(2, Math.round(d.density * 9));
  const { detail, paper } = d.palette;

  function motif(x: number, y: number, size = 1) {
    return (
      <path
        d={form.motif}
        transform={`translate(${x} ${y}) scale(${scale * size})`}
      />
    );
  }

  function edge(y: number, lower: boolean) {
    const sign = lower ? -1 : 1;
    switch (form.layout) {
      case "corners":
        return (
          <>
            {motif(m + 88, y + sign * 59)}
            {motif(right - 88, y + sign * 59)}
            <path
              stroke={detail}
              d={`M${m + 167} ${y + sign * 59}H${right - 167}`}
            />
          </>
        );
      case "medallion":
        return (
          <g transform={`translate(${w / 2} ${y + sign * 78})`}>
            <ellipse rx={88 * scale} ry={52 * scale} fill={paper} />
            <ellipse
              rx={81 * scale}
              ry={46 * scale}
              stroke={detail}
              strokeDasharray="3 7"
            />
            {motif(0, 0)}
          </g>
        );
      case "frieze":
        return (
          <>
            {[0.24, 0.5, 0.76].map((fraction, index) => (
              <g key={fraction} stroke={index === 1 ? undefined : detail}>
                {motif(w * fraction, y + sign * 61, index === 1 ? 1.2 : 0.72)}
              </g>
            ))}
          </>
        );
      case "diagonal":
        return motif(lower ? right - 105 : m + 105, y + sign * 69, 1.22);
    }
  }

  let frame;
  switch (form.layout) {
    case "corners":
      frame = (
        <path
          d={`M${m + 44} ${m}H${right - 44}l44 44V${base - 44}l-44 44H${m + 44}l-44 -44V${m + 44}z`}
        />
      );
      break;
    case "medallion":
      frame = (
        <>
          <rect x={m} y={m} width={w - 2 * m} height={h - 2 * m} rx="60" />
          <rect
            x={m + gap}
            y={m + gap}
            width={w - 2 * (m + gap)}
            height={h - 2 * (m + gap)}
            rx="48"
            opacity=".55"
          />
        </>
      );
      break;
    case "frieze":
      frame = (
        <path
          d={`M${m} ${m + 115}V${m}H${right}v115 M${m} ${base - 115}v115H${right}v-115 M${m} ${m + 110}H${right} M${m} ${base - 110}H${right}`}
        />
      );
      break;
    case "diagonal":
      frame = (
        <path
          d={`M${m} ${base - 150}V${m}H${right - 145} M${right} ${m + 150}V${base}H${m + 145} M${m + gap} ${m + 118}V${m + gap}h180 M${right - gap} ${base - 118}V${base - gap}h-180`}
        />
      );
      break;
  }
  const pattern = Array.from({ length: ticks }, (_, i) => {
    const x = m + 32 + ((i + 0.5) * (right - m - 64)) / ticks;
    const y = m + 140 + ((i + 0.5) * (h / 2 - m - 140)) / ticks;
    const marks =
      form.layout === "frieze" || form.layout === "corners"
        ? [
            `M${x - 4} ${m + gap}l4 -4 4 4 -4 4z`,
            `M${w - x - 4} ${base - gap}l4 -4 4 4 -4 4z`,
          ]
        : [`M${m + gap} ${y}h10`, `M${right - gap} ${h - y}h-10`];
    return (
      <g key={i} stroke={detail}>
        {top && <path d={marks[0]} />}
        {bottom && <path d={marks[1]} />}
      </g>
    );
  });
  return {
    frame,
    pattern,
    ornaments: (
      <>
        {top && edge(m, false)}
        {bottom && edge(base, true)}
      </>
    ),
  };
}

export function formFrames(d: Design, w: number, h: number) {
  if (isAddedForm(d.template))
    return illustratedFrame(addedForms[d.template], d, w, h);
  if (!isForm(d.template)) return null;
  const motif = motifs[d.template];
  const m = d.margin + 12;
  const top = d.decoration !== "bottom";
  const bottom = d.decoration !== "top";
  const scale = 0.8 + d.patternScale * 0.28;
  const count = Math.max(2, Math.round(6 * d.density));
  const inner = m + d.innerMargin;
  const frame = (
    <>
      <rect x={m} y={m} width={w - 2 * m} height={h - 2 * m} />
      <path
        opacity=".55"
        d={`M${inner} ${inner + 48}v-48h64 M${w - inner - 64} ${inner}h64v48 M${inner} ${h - inner - 48}v48h64 M${w - inner - 64} ${h - inner}h64v-48`}
      />
    </>
  );
  const pattern = Array.from({ length: count }, (_, i) => {
    const y = m + 100 + (i * (h / 2 - m - 112)) / count;
    return (
      <g key={i} stroke={d.palette.detail}>
        {top && (
          <path
            d={motif}
            transform={`translate(${m + 21} ${y}) scale(${scale * 0.19})`}
          />
        )}
        {bottom && (
          <path
            d={motif}
            transform={`translate(${w - m - 21} ${h - y}) scale(${scale * 0.19})`}
          />
        )}
      </g>
    );
  });
  const ornament = (
    <>
      <path d={motif} />
      <path
        stroke={d.palette.detail}
        d="M-146 0h61m170 0h61 M-95 -4l6 4 -6 4 M95 -4l-6 4 6 4"
      />
    </>
  );
  const ornaments = (
    <>
      {top && (
        <g transform={`translate(${w / 2} ${m + 65}) scale(${scale})`}>
          {ornament}
        </g>
      )}
      {bottom && (
        <g transform={`translate(${w / 2} ${h - m - 65}) scale(${scale})`}>
          {ornament}
        </g>
      )}
    </>
  );
  return { frame, pattern, ornaments };
}
