#!/bin/sh
# Copies the agents guide from the EdgeTodo repo, its source of truth, next to this one.
set -e
cp "$(dirname "$0")/../../EdgeTodo/docs/agents.md" "$(dirname "$0")/../content/edgetodo-agents.md"
echo "Copied docs/agents.md. Check with: npm run preview"
