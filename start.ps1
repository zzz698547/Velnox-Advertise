Set-Location $PSScriptRoot

if (-not (Test-Path node_modules)) {
  Write-Host "Installing dependencies..."
  npm install
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Dependency installation failed." -ForegroundColor Red
    exit $LASTEXITCODE
  }
}

Write-Host "Starting Velnox development server..."
Start-Process npm -ArgumentList 'run', 'dev' -WorkingDirectory $PSScriptRoot
Start-Sleep -Seconds 3
Start-Process 'http://localhost:5173'
Write-Host "Browser opened. Keep the dev server running."
