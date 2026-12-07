#!/bin/bash
# Setup script for Suzy's Claude Code cloud environment ("Yan").
#
# Saved as the environment's setup script. It runs from the folder that holds
# the session's repository checkouts. suzycheung-dot/suzy-ai is private, so it
# can't be downloaded here; instead it must be listed under the environment's
# Repositories, and this installs the plugin from that checkout. Project
# dependencies are installed by this repo's SessionStart hook instead.
if [ -d suzy-ai/.claude-plugin ] && command -v claude >/dev/null 2>&1; then
  claude plugin marketplace add "$(pwd)/suzy-ai" || true
  claude plugin install suzy-ai@suzy-ai --scope user || true
fi
exit 0
