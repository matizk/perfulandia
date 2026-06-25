$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$pidsFile = Join-Path $root ".logs\pids.json"

if (Test-Path $pidsFile) {
    $items = Get-Content -Raw -Path $pidsFile | ConvertFrom-Json
    foreach ($item in $items) {
        $process = Get-Process -Id $item.pid -ErrorAction SilentlyContinue
        if ($process) {
            Stop-Process -Id $item.pid -Force
            Write-Host "Detenido $($item.name) ($($item.pid))"
        }
    }
}

docker compose -f (Join-Path $root "docker-compose.yml") down
