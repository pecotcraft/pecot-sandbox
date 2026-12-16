// 渡した名前にあいさつの文を出力する CLI
function buildGreeting(name) {
  return `Hello, ${name}.`
}

console.log(buildGreeting(process.argv[2] ?? 'world'))
