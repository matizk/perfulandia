param(
    [switch]$SkipDatabase
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$logs = Join-Path $root ".logs"
New-Item -ItemType Directory -Force -Path $logs | Out-Null

if (-not $SkipDatabase) {
    docker compose -f (Join-Path $root "docker-compose.yml") up -d mariadb adminer
}

$env:SPRING_DATASOURCE_URL = "jdbc:mariadb://localhost:3306/perfulandia"
$env:SPRING_DATASOURCE_USERNAME = "perfulandia"
$env:SPRING_DATASOURCE_PASSWORD = "perfulandia"
$env:JWT_SECRET = "perfulandia_secret_key_for_local_development_change_me_64_chars"

$services = @(
    @{ Name = "clientes"; Path = "services\clientes"; Port = "8081" },
    @{ Name = "productos"; Path = "services\productos"; Port = "8082" },
    @{ Name = "inventario"; Path = "services\inventario"; Port = "8083" },
    @{ Name = "ventas"; Path = "services\ventas"; Port = "8084" },
    @{ Name = "envios"; Path = "services\envios"; Port = "8085" },
    @{ Name = "vendedores"; Path = "services\vendedores"; Port = "8086" },
    @{ Name = "gestion-usuarios"; Path = "services\gestion-usuarios"; Port = "8087" },
    @{ Name = "reportes"; Path = "services\reportes"; Port = "8088" },
    @{ Name = "soporte-ticket"; Path = "services\soporte-ticket"; Port = "8089" },
    @{ Name = "api-gateway"; Path = "api-gateway"; Port = "8888" }
)

$processes = @()
foreach ($service in $services) {
    $servicePath = Join-Path $root $service.Path
    $outLog = Join-Path $logs "$($service.Name).out.log"
    $errLog = Join-Path $logs "$($service.Name).err.log"
    $command = "& `"$servicePath\mvnw.cmd`" spring-boot:run -Dspring-boot.run.jvmArguments=`"-DPORT=$($service.Port)`""

    $process = Start-Process -FilePath "powershell.exe" `
        -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", $command `
        -WorkingDirectory $servicePath `
        -RedirectStandardOutput $outLog `
        -RedirectStandardError $errLog `
        -PassThru

    $processes += [pscustomobject]@{
        name = $service.Name
        port = $service.Port
        pid = $process.Id
        log = $outLog
    }
}

$processes | ConvertTo-Json | Set-Content -Path (Join-Path $logs "pids.json")
$processes | Format-Table -AutoSize
Write-Host "Servicios iniciados. Logs en $logs"
