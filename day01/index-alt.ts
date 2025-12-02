import fs from 'node:fs'

const raw = fs.readFileSync('input.txt', {encoding: 'utf8'})

const input = raw
  .split('\n')
  .map(x => x[0] === 'L' ? -Number(x.slice(1) ) : Number(x.slice(1)))

function mod(num: number, modulus: number) {
  return ((num % modulus) + modulus) % modulus;
}

let pos = 50
let part1 = 0
let part2 = 0

for (let move of input) {
  const step = Math.sign(move)

  while (move !== 0) {
     pos = mod(pos+step, 100)

     if (pos === 0) {
      part2++
    }

    move -= step
  }

  if (pos === 0) {
    part1++
  }
}

console.log({part1, part2})
