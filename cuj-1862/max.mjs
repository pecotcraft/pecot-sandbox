export function max(values) {
  let result = 0
  for (const value of values) {
    if (value > result) result = value
  }
  return result
}
