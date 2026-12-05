#!/bin/sh
# Copies the guides from the EdgeTodo repo, their source of truth, next to this one.
set -e
docs="$(dirname "$0")/../../EdgeTodo/docs"
content="$(dirname "$0")/../content"
cp "$docs/agents.md" "$content/edgetodo-agents.md"
cp "$docs/jira.md" "$content/edgetodo-jira.md"
echo "Copied docs/agents.md and docs/jira.md. Check with: npm run preview"
