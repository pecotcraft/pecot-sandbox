// 利用者が GitHub の Issue の本文で読む、タスクの一覧の表を Markdown で出力する
const tasks = [
  { title: 'ログインの不具合を直す', status: 'Ready', assignee: '@alice' },
  { title: '一覧を日付で並べ替える', status: 'Active', assignee: '@bob' },
]

console.log('| タスク | 状態 | 担当 |')
console.log('|---|---|---|')
for (const task of tasks) {
  console.log(`| ${task.title} | ${task.status} | ${task.assignee} |`)
}
