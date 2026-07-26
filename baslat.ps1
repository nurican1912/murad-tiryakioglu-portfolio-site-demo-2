$projectNodeDirectory = "C:\Program Files\nodejs"
$projectNpmCommand = Join-Path $projectNodeDirectory "npm.cmd"

if (-not (Test-Path -LiteralPath $projectNpmCommand)) {
  Write-Error "Node.js bulunamadı. Önce https://nodejs.org/ adresinden LTS sürümünü kurun."
  exit 1
}

$env:Path = "$projectNodeDirectory;$env:Path"
Set-Location -LiteralPath $PSScriptRoot

if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot "node_modules"))) {
  & $projectNpmCommand install
  if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
  }
}

& $projectNpmCommand run dev
