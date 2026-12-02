// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  sport: { n: "Sports", count: 396, min: 15, person: 0, f: ["Uses", "Part of"] },
  event: { n: "Events and tournaments", count: 717, min: 20, person: 0, f: ["Sport", "Organizer"] },
  award: { n: "Sports awards and trophies", count: 284, min: 8, person: 0, f: ["Sport", "Presented by"] },
  club: { n: "Football clubs", count: 3053, min: 15, person: 0, f: ["League", "Stadium", "City"] },
  team: { n: "Basketball, hockey, baseball and other teams", count: 1097, min: 10, person: 0, f: ["Sport", "League", "Arena"] },
  national: { n: "National teams", count: 429, min: 15, person: 0, f: ["Sport", "Governed by"] },
  league: { n: "Leagues", count: 678, min: 10, person: 0, f: ["Sport", "Organizer"] },
  body: { n: "Federations and governing bodies", count: 86, min: 10, person: 0, f: ["Sport", "Headquarters"] },
  footballer: { n: "Footballers", count: 1303, min: 50, person: 1, f: ["Teams", "Position"] },
  teamstar: { n: "Basketball, baseball, hockey, American football and cricket stars", count: 310, min: 35, person: 1, f: ["Teams", "Position"] },
  racket: { n: "Tennis and golf players", count: 453, min: 30, person: 1, f: ["Plays", "Awards"] },
  athlete: { n: "Athletics, swimming and cycling", count: 344, min: 35, person: 1, f: ["Sport", "Event", "Awards"] },
  fighter: { n: "Boxing and martial arts", count: 106, min: 30, person: 1, f: ["Sport", "Awards"] },
  coach: { n: "Coaches and managers", count: 1250, min: 35, person: 1, f: ["Teams coached"] }
};
