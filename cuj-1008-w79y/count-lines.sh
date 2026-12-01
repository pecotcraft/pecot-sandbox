#!/usr/bin/env bash
set -euo pipefail

file=$1
count=0
while read -r line; do
    count=$((count + 1))
done < $file
echo $((count - 1))
