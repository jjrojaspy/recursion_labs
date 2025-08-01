const print = message => console.log(message)

function * range (start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i
}

function find (arr, elem, index) {
  if (index < arr.length) {
    if (arr[index] === elem) {
      return index
    } else {
      return find(arr, elem, index + 1)
    }
  } else return -1
}

const arr = [...range(0, 10, 2)]
for (const elem of range(1, 10)) { print(`${elem} is in [${arr}]? R: ${find(arr, elem, 0) > -1}`) }
