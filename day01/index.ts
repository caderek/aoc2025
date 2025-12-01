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

for (const move of input) {
  const rotations = Math.abs(Math.trunc(move / 100))
  const rest = move % 100

  const sum = pos + rest

  if (rest !== 0  && pos !== 0 && (sum <=0 || sum >=100)) {
    part2++
  }


  part2 += rotations
  pos = mod(pos + move, 100)

  if (pos === 0) {
    part1++
  }
}

console.log({part1, part2})
