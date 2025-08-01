function print (message) {
  return console.log(message)
}

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function fibonacci (n, cache) {
  let leftOperand = 0
  let rightOperand = 0
  if (n === 0) {
    cache.push(1)
  } else if (n === 1) {
    cache.push(1)
  } else {
    leftOperand = cache[n - 2] !== undefined || cache[n - 2] !== null ? cache[n - 2] : fibonacci(n - 2, cache)
    rightOperand = cache[n - 1] !== undefined || cache[n - 1] !== null ? cache[n - 1] : fibonacci(n - 1, cache)

    cache.push(leftOperand + rightOperand)
  }

  return cache[n]
}

const cache = []
for (const number of range(0, 78)) { print(`fibonacci(${number}) = ${fibonacci(number, cache)}`) }
