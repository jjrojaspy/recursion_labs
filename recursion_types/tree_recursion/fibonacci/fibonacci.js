function print (message) {
  return console.log(message)
}

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function fibonacci (n) {
  if (n === 0 || n === 1) return 1
  else return fibonacci(n - 2) + fibonacci(n - 1)
}

for (const number of range(0, 40)) { print(`fibonacci(${number}) = ${fibonacci(number)}`) }
