#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
milestone="${1:-A}"
milestone_upper="$(printf '%s' "$milestone" | tr '[:lower:]' '[:upper:]')"

case "$milestone_upper" in
  A|a) threshold=35 ;;
  B|b) threshold=50 ;;
  C|c) threshold=65 ;;
  *)
    echo "Unknown milestone '$milestone'. Use A, B, or C."
    exit 1
    ;;
esac

echo "Running backend tests with line coverage threshold ${threshold}% (Milestone ${milestone_upper})"

dotnet test "${script_dir}/Sportson_Intranet.Tests/Sportson_Intranet.Tests.csproj" \
  --configuration Release \
  /p:CollectCoverage=true \
  /p:CoverletOutputFormat=cobertura \
  /p:CoverletOutput="${script_dir}/Sportson_Intranet.Tests/TestResults/coverage/" \
  /p:ThresholdType=line \
  /p:ThresholdStat=total \
  /p:Threshold="$threshold"
