// 配列の平均を返す
export function average(values) {
  let total = 0
  for (let index = 0; index <= values.length; index++) total += values[index]
  return total / values.length
}
