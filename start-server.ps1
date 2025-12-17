Write-Host "Starting HTTP Server..." -ForegroundColor Green
Write-Host ""
Write-Host "Website akan berjalan di: http://localhost:8000" -ForegroundColor Yellow
Write-Host "Tekan Ctrl+C untuk stop server" -ForegroundColor Yellow
Write-Host ""
python -m http.server 8000


