const print = message => console.log(message)

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function factorial (n) {
  if (n === 0 || n === 1) {
    return 1
  } else {
    return n * factorial(n - 1)
  }
}

for (const number of range(0, 10)) print(`${number}! = ${factorial(number)}`)
