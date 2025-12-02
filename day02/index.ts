import fs from 'node:fs'

const raw = fs.readFileSync('input.txt', {encoding: 'utf8'}).trim()
const input = raw.split(',').map(x => x.split('-').map(Number))


function isRepeated(str: string, minChunk: number) {
   for (let l = minChunk; l <= str.length / 2; l++) {
     let prev = str.slice(0, l)
     let repeated = true

     for (let pos = l; pos < str.length; pos+=l) {
       if (str.slice(pos, pos + l) !== prev) {
         repeated = false
        break
       }
     }

     if (repeated) {
       return true
     }
   }

   return false
}

let part1 = 0
let part2 = 0

for (const [a,b] of input) {
  for (let i = a; i <= b; i++) {
    const str = String(i)

    if (isRepeated(str, Math.ceil(str.length / 2) )) {
      part1 += i
    }

    if (isRepeated(str, 1)) {
      part2 += i
    }
  }
}

console.log({part1, part2})
