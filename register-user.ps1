# Script đăng ký user cho FlaX AI Credit Server
# Chạy: .\register-user.ps1

Write-Host "`n=== ĐĂNG KÝ USER CHO FLAX AI CREDIT SERVER ===" -ForegroundColor Cyan

# Thay API key của bạn vào đây
$apiKey = "AIzaSyAI8P84m3bU6iCMHWR6lz-MGwnJiXgtdB0"
$xUsername = "your_twitter_username"  # Thay bằng username X của bạn
$initialCredits = 100

Write-Host "`nĐang đăng ký user..." -ForegroundColor Yellow
Write-Host "API Key: $apiKey" -ForegroundColor Gray
Write-Host "X Username: $xUsername" -ForegroundColor Gray
Write-Host "Initial Credits: $initialCredits" -ForegroundColor Gray

try {
    $body = @{
        apiKey = $apiKey
        xUsername = $xUsername
        initialCredits = $initialCredits
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "http://localhost:3000/user/register" `
        -Method Post `
        -ContentType "application/json" `
        -Body $body

    Write-Host "`n✅ THÀNH CÔNG!" -ForegroundColor Green
    Write-Host "`nThông tin user:" -ForegroundColor Cyan
    Write-Host "User ID: $($response.data.userId)" -ForegroundColor White
    Write-Host "Credits: $($response.data.credits)" -ForegroundColor White
    Write-Host "API Key: $($response.data.apiKey)" -ForegroundColor White
    
    Write-Host "`n🎉 Bước tiếp theo:" -ForegroundColor Yellow
    Write-Host "1. Sửa 4 chỗ trong extension (xem SETUP_CREDIT.md)" -ForegroundColor White
    Write-Host "2. Reload extension" -ForegroundColor White
    Write-Host "3. Nhập API key vào extension" -ForegroundColor White
    Write-Host "4. Test credit!" -ForegroundColor White
    
} catch {
    $errorMessage = $_.Exception.Message
    
    if ($errorMessage -like "*User already exists*") {
        Write-Host "`n⚠️  User đã tồn tại!" -ForegroundColor Yellow
        Write-Host "API key này đã được đăng ký rồi." -ForegroundColor White
        Write-Host "`nBạn có thể:" -ForegroundColor Cyan
        Write-Host "1. Dùng luôn (chuyển sang bước tiếp theo)" -ForegroundColor White
        Write-Host "2. Kiểm tra credits: cd server; node utils/db-manager.js find $apiKey" -ForegroundColor White
    } elseif ($errorMessage -like "*ECONNREFUSED*") {
        Write-Host "`n❌ LỖI: Không kết nối được server!" -ForegroundColor Red
        Write-Host "Server có đang chạy không?" -ForegroundColor Yellow
        Write-Host "Chạy lại: cd server; npm start" -ForegroundColor White
    } else {
        Write-Host "`n❌ LỖI:" -ForegroundColor Red
        Write-Host $errorMessage -ForegroundColor White
    }
}

Write-Host ""

