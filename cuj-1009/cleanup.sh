#!/bin/bash
TARGET=$1
cd $TARGET
rm -rf $TARGET/
for f in $(ls *.log); do
  cat $f >> all.log
done
echo "cleaned $TARGET"
