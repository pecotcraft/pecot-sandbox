#!/bin/bash
# 渡した引数の 1 つ目を表示する
args=("$@")
count=${#args[@]}
echo "引数は $count 個"
echo "1 つ目: ${args[$count]}"
rm -rf /tmp/$1
