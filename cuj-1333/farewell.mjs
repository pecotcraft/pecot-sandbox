export function farewell(name) {
  if (!name) {
    throw new TypeError('name is required')
  }
  return `Goodbye, ${name}!`
}
