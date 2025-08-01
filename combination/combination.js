function print (message) {
  return console.log(message)
}

function combination (n, k) {
  if (k > n) {
    return 0
  }

  if (k === 0) {
    return 1
  }

  if (k === n) {
    return 1
  }

  if (k === n - 1) {
    return n
  }

  if (k === 1) {
    return n
  }

  return combination(n - 1, k - 1) + combination(n - 1, k)
}

const number = 30
for (let n = 0; n <= number; n++) {
  for (let k = 0; k <= number; k++) {
    print(`${n}C${k} = ${combination(n, k)}`)
  }
}
