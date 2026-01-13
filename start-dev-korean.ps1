# ?먮? ?⑸룉 愿由??쒕퉬??- 媛쒕컻 紐⑤뱶 ?ㅽ뻾 ?ㅽ겕由쏀듃

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "?먮? ?⑸룉 愿由??쒕퉬??- 媛쒕컻 紐⑤뱶" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# 諛깆뿏???ㅽ뻾
Write-Host "1. 諛깆뿏??以鍮?以?.." -ForegroundColor Yellow

# 諛깆뿏???ㅽ뻾 (??PowerShell 李?
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
`$ProgressPreference = 'SilentlyContinue'
cd '$PWD\backend'
Write-Host '諛깆뿏???쒕쾭 ?쒖옉 以?..' -ForegroundColor Green

# 媛?곹솚寃??뺤씤 諛??앹꽦
if (!(Test-Path 'venv')) {
    Write-Host '媛?곹솚寃??앹꽦 以?..' -ForegroundColor Yellow
    python -m venv venv
}

# 媛?곹솚寃??쒖꽦??
.\venv\Scripts\Activate.ps1

# ?섏〈???ㅼ튂
Write-Host '?섏〈???ㅼ튂 以?..' -ForegroundColor Yellow
pip install -q -r requirements.txt

# ?쒕쾭 ?ㅽ뻾
Write-Host ''
Write-Host '諛깆뿏???쒕쾭: http://localhost:8000' -ForegroundColor Green
Write-Host 'API 臾몄꽌: http://localhost:8000/docs' -ForegroundColor Green
Write-Host ''
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"@

# ?좎떆 ?湲?
Start-Sleep -Seconds 3

# ?꾨줎?몄뿏???ㅽ뻾
Write-Host "2. ?꾨줎?몄뿏??以鍮?以?.." -ForegroundColor Yellow

# ?꾨줎?몄뿏???ㅽ뻾 (??PowerShell 李?
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
`$ProgressPreference = 'SilentlyContinue'
cd '$PWD\frontend'
Write-Host '?꾨줎?몄뿏???쒕쾭 ?쒖옉 以?..' -ForegroundColor Green

# Node 紐⑤뱢 ?ㅼ튂
if (!(Test-Path 'node_modules')) {
    Write-Host '?섏〈???ㅼ튂 以?.. (?쒓컙??嫄몃┫ ???덉뒿?덈떎)' -ForegroundColor Yellow
    npm install
}

# 媛쒕컻 ?쒕쾭 ?ㅽ뻾
Write-Host ''
Write-Host '?꾨줎?몄뿏???쒕쾭: http://localhost:5173' -ForegroundColor Green
Write-Host ''
npm run dev
"@

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "?쒕쾭 ?ㅽ뻾 ?꾨즺!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "?꾨줎?몄뿏?? http://localhost:5173" -ForegroundColor Green
Write-Host "諛깆뿏?? http://localhost:8000" -ForegroundColor Green
Write-Host "API 臾몄꽌: http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""
Write-Host "醫낅즺?섎젮硫?媛?李쎌뿉??Ctrl+C瑜??꾨Ⅴ?몄슂" -ForegroundColor Yellow