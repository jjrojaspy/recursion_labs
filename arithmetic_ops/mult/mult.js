const print = message => console.log(message)

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function mult (a, b) {
  if (a === 0 || b === 0) {
    return 0
  } else {
    return a + mult(a, b - 1)
  }
}

for (const i of range(0, 3)) {
  for (const j of range(0, 3)) {
    print(`${i} * ${j} = ${mult(i, j)}`)
  }
}
