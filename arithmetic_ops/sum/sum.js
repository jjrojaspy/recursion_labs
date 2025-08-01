const print = message => console.log(message)

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function sum (a, b) {
  if (b === 0) {
    return a
  } else {
    return 1 + sum(a, b - 1)
  }
}

for (const i of range(0, 3)) {
  for (const j of range(0, 3)) {
    print(`${i} + ${j} = ${sum(i, j)}`)
  }
}
