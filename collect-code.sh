#!/bin/bash

# Collect all project code into one file
OUTPUT="ALL_CODE.txt"
PROJECT_DIR="."

# Clear output
> "$OUTPUT"

echo "========================================" >> "$OUTPUT"
echo "  WEB EVOLUTION SHOWCASE - FULL CODE" >> "$OUTPUT"
echo "  Generated: $(date)" >> "$OUTPUT"
echo "========================================" >> "$OUTPUT"
echo "" >> "$OUTPUT"

# File extensions to include
EXTENSIONS="tsx ts jsx js css mjs json"

# Directories to skip
SKIP="node_modules .next .git"

find "$PROJECT_DIR" -type f \( \
  -name "*.tsx" -o -name "*.ts" -o -name "*.jsx" -o -name "*.js" \
  -o -name "*.css" -o -name "*.mjs" -o -name "*.json" -o -name "*.md" \
\) | grep -v node_modules | grep -v .next | grep -v .git | grep -v package-lock.json | sort | while read -r file; do
  echo "════════════════════════════════════════" >> "$OUTPUT"
  echo "📄 FILE: $file" >> "$OUTPUT"
  echo "════════════════════════════════════════" >> "$OUTPUT"
  echo "" >> "$OUTPUT"
  cat "$file" >> "$OUTPUT"
  echo "" >> "$OUTPUT"
  echo "" >> "$OUTPUT"
done

echo "✅ Done! All code saved to $OUTPUT"
wc -l "$OUTPUT" | awk '{print "📊 Total lines: " $1}'
