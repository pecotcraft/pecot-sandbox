// 渡した名前にあいさつの文を出力する CLI
function f(name) {
  return `Hello, ${name}.`
}

console.log(f(process.argv[2] ?? 'world'))
