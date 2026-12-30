// En post per fråga. amne är "matte" eller "fysik".
// Dessa två är påhittade exempel (år 2000), inte riktiga provfrågor.
const FRAGOR = [
  {
    ar: 2000, amne: "matte", nr: 1, omrade: "Andragradsekvationer",
    svar: "x = 2 eller x = 3 (för x² − 5x + 6 = 0)",
    steg: [
      "Använd pq-formeln med p = −5 och q = 6.",
      "x = 5/2 ± √(25/4 − 6)",
      "x = 2,5 ± 0,5, alltså x = 2 eller x = 3."
    ]
  },
  {
    ar: 2000, amne: "fysik", nr: 1, omrade: "Rörelse",
    svar: "10 m/s (medelfarten för 100 m på 10 s)",
    steg: [
      "Medelfart är sträcka delat med tid: v = s / t.",
      "v = 100 m / 10 s = 10 m/s."
    ]
  }
];
