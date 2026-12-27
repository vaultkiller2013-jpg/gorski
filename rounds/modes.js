// The monsters a player can hunt as, the maps and the modes to vote for, and how many seconds each part takes.
export const VOTE = 20, PICK = 10, AFTER = 7;
export const BEASTS = { buzzjaw: ['BUZZJAW', 'CHAINSAW HAND', 'SAWS GORILLAS IN HALF'], borer: ['BORER', 'DRILL FOR A HAND', 'DRILLS RIGHT THROUGH'], snips: ['SNIPS', 'SCISSORS FOR HANDS', 'SNIPS OFF HEADS AND ARMS'] };
export const MAPS = { den: ['BACKROOMS', 'THE BACKROOMS'] };
// need: how many must play. Players and bots both count
export const MODES = {
  one: { title: '1 MONSTER', need: 2, monsters: 1, time: 180, say: ['ONE OF YOU HUNTS', 'ALL THE OTHERS'] }, two: { title: '2 MONSTERS', need: 4, monsters: 2, time: 180, say: ['TWO OF YOU HUNT', 'ALL THE OTHERS'] },
  shape: { title: 'SHAPESHIFTER', need: 3, monsters: 1, time: 240, say: ['ONE GORILLA IS', 'THE MONSTER'] }, infect: { title: 'INFECTION', need: 2, monsters: 1, time: 180, say: ['EVERYONE CAUGHT', 'JOINS THE HUNT'] } };
