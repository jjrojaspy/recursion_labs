const print = message => console.log(message)

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function div (a, b) {
  if (a - b < 0) {
    return 0
  } else if (a - b === 0) {
    return 1
  } else {
    return div(a - b, b) + 1
  }
}

for (const i of range(1, 3)) {
  for (const j of range(1, 3)) {
    print(`${i} / ${j} = ${div(i, j)}`)
  }
}
