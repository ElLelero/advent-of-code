const fs = require('node:fs/promises');
function firstPart(data) {
  let dict = {};

  for(let i=0; i<data.length; i++) {
    if(dict[data[i]]==null) dict[data[i]]=0;
    dict[data[i]]++;
  }

  return Object.entries(dict).sort((a,b) => b[1]-a[1]).map(entry => entry[0]).slice(0, 3).reduce((product, a) => product*a, 1);
}

function secondPart(data) {
  let dict = {};

  for(let i=0; i<data.length; i++) {
    if(dict[data[i]]==null) dict[data[i]]=0;
    dict[data[i]]++;
  }

  return Object.entries(dict).sort((a,b) => a[1]-b[1]).map(entry => entry[0]).slice(0, 3).reduce((product, a) => product*a, 1);
}

fs.readFile('./advent-of-code-2026/inputs/day-1.txt', { encoding: 'utf8' }).then((data) => {
  console.time('first part');
  let mostOften = firstPart(data.split('\r\n'));
  console.timeEnd('first part');

  console.time('second part');
  let lessOften = secondPart(data.split('\r\n'));
  console.timeEnd('second part');

  console.log(mostOften, lessOften);
});