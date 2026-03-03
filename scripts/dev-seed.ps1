param(
  [string]$ConnectionString
)

if (-not $ConnectionString) {
  if ($env:DATABASE_URL_POOLED) {
    $ConnectionString = $env:DATABASE_URL_POOLED
  } elseif ($env:DATABASE_URL) {
    $ConnectionString = $env:DATABASE_URL
  } else {
    Write-Error "No connection string provided. Set DATABASE_URL_POOLED or DATABASE_URL, or pass -ConnectionString"
    exit 1
  }
}

if (-not (Get-Command psql -ErrorAction SilentlyContinue)) {
  Write-Error "psql not found. Install PostgreSQL client or run via Neon Web SQL Editor."
  exit 1
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectRoot = Split-Path -Parent $root
Set-Location $projectRoot

$scripts = @(
  "scripts/001-init-schema.sql",
  "scripts/002-add-enhanced-lessons-columns.sql",
  "scripts/002-seed-data.sql",
  "scripts/003-v3-schema.sql"
)

foreach ($s in $scripts) {
  if (-not (Test-Path $s)) {
    Write-Error "Missing file: $s"
    exit 1
  }
}

foreach ($s in $scripts) {
  Write-Host "Applying $s ..."
  psql "$ConnectionString" -v "ON_ERROR_STOP=1" -f $s
}

Write-Host "✔ Seeding completed successfully."
