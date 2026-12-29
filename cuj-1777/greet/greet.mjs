export function greet(name) {
  if (!name) throw new Error('name is required');
  return `Hello, ${name}.`;
}

if (process.argv[1]?.endsWith('greet.mjs')) {
  try {
    console.log(greet(process.argv[2]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
