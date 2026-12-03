const fs = require('node:fs/promises');

function getCharDistance(a, b) {
  let order = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5,
  };

  let charDistance = (order[b] ?? 0) - (order[a] ?? 0);
  if (charDistance <= 0) charDistance += 6;

  return charDistance;
}

function firstPart(input) {
  let distance = 0;
  for (let i = 0; i < input.length; i++) {
    let a = input[i - 1];
    let b = input[i];

    let charDistance = getCharDistance(a, b);
    distance += charDistance;
  }

  return distance;
}


function secondPart(input) {
  let commandChars = input.split('');

  let newCommand = '';
  for (let i = 0; i < input.length; i++) {
    let candidates = {};
    let max = -1;
    let maxChar = null;
    let maxIndex = -1;
    for (let j = 0; j < commandChars.length; j++) {
      let char = commandChars[j];
      if (candidates[char] == null) {
        let distance = getCharDistance(null, char);
        candidates[char] = distance;
        if (distance > max) {
          max = distance;
          maxChar = char;
          maxIndex = j;
        }
      }
    }
    newCommand += maxChar;
    commandChars.splice(maxIndex, 1);
  }

  return {
    newCommand,
    distance: firstPart(newCommand),
  };
}

fs.readFile('./advent-of-code-2026/inputs/day-2.txt', { encoding: 'utf8' }).then((input) => {
  console.time('first part');
  let distance = firstPart(input);
  console.timeEnd('first part');

  console.time('second part');
  let newCommand = secondPart(input);
  console.timeEnd('second part');

  console.log(distance, newCommand.distance);
});