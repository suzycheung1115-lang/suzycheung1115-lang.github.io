#!/usr/bin/env bash
# Setup script for Suzy's Claude Code cloud environment.
#
# Paste these lines into the environment's "Setup script" field (claude.ai/code
# → environment settings). It runs before Claude Code starts, and the result is
# cached. It installs the Suzy AI plugin, which cloud sessions don't pick up
# from a repo's .claude/settings.json. Project dependencies are installed by
# this repo's SessionStart hook instead, so this script works for any repo.
set -u

if command -v claude >/dev/null 2>&1; then
  claude plugin marketplace add suzycheung-dot/suzy-ai || echo "suzy-ai: marketplace add failed (already added?)"
  claude plugin install suzy-ai@suzy-ai || echo "suzy-ai: plugin install failed"
else
  echo "suzy-ai: claude CLI not on PATH; add the plugin at claude.ai/customize/plugins instead"
fi

exit 0
