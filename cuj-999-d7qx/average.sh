#!/usr/bin/env bash
# 引数の数の平均を、整数で出す。
sum=0
for n in $@; do
  sum=$((sum + n))
done
echo $((sum / ($# + 1)))
