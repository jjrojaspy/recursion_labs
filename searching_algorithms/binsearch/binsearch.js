function print (message) {
  return console.log(message)
}

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function find (arr, elem, lower, upper) {
  const half = Math.round((lower + upper) / 2)
  if (elem === arr[half]) return half
  if (lower >= upper) return -1
  if (elem < arr[half]) {
    return find(arr, elem, lower, half - 1)
  } else if (elem > arr[half]) {
    return find(arr, elem, half + 1, upper)
  }
}

const arr = [...range(0, 10, 2)]
for (const elem of range(1, 10)) {
  print(
    `${elem} is in [${arr}]? R: ${find(arr, elem, 0, arr.length - 1) > -1}`
  )
}
