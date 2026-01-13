# UTF-8 BOM with Korean

$content = @'
# 자녀 용돈 관리 서비스 - 개발 모드 실행 스크립트

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "자녀 용돈 관리 서비스 - 개발 모드" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# 백엔드 실행
Write-Host "1. 백엔드 준비 중..." -ForegroundColor Yellow

# 백엔드 실행 (새 PowerShell 창)
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
`$ProgressPreference = 'SilentlyContinue'
cd '$PWD\backend'
Write-Host '백엔드 서버 시작 중...' -ForegroundColor Green

# 가상환경 확인 및 생성
if (!(Test-Path 'venv')) {
    Write-Host '가상환경 생성 중...' -ForegroundColor Yellow
    python -m venv venv
}

# 가상환경 활성화
.\venv\Scripts\Activate.ps1

# 의존성 설치
Write-Host '의존성 설치 중...' -ForegroundColor Yellow
pip install -q -r requirements.txt

# 서버 실행
Write-Host ''
Write-Host '백엔드 서버: http://localhost:8000' -ForegroundColor Green
Write-Host 'API 문서: http://localhost:8000/docs' -ForegroundColor Green
Write-Host ''
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"@

# 잠시 대기
Start-Sleep -Seconds 3

# 프론트엔드 실행
Write-Host "2. 프론트엔드 준비 중..." -ForegroundColor Yellow

# 프론트엔드 실행 (새 PowerShell 창)
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
`$ProgressPreference = 'SilentlyContinue'
cd '$PWD\frontend'
Write-Host '프론트엔드 서버 시작 중...' -ForegroundColor Green

# Node 모듈 설치
if (!(Test-Path 'node_modules')) {
    Write-Host '의존성 설치 중... (시간이 걸릴 수 있습니다)' -ForegroundColor Yellow
    npm install
}

# 개발 서버 실행
Write-Host ''
Write-Host '프론트엔드 서버: http://localhost:5173' -ForegroundColor Green
Write-Host ''
npm run dev
"@

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "서버 실행 완료!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "프론트엔드: http://localhost:5173" -ForegroundColor Green
Write-Host "백엔드: http://localhost:8000" -ForegroundColor Green
Write-Host "API 문서: http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""
Write-Host "종료하려면 각 창에서 Ctrl+C를 누르세요" -ForegroundColor Yellow
'@

# UTF-8 BOM으로 저장
$utf8BOM = New-Object System.Text.UTF8Encoding $true
[System.IO.File]::WriteAllText("$PSScriptRoot\start-dev-korean.ps1", $content, $utf8BOM)

Write-Host "한글 버전 스크립트가 생성되었습니다: start-dev-korean.ps1" -ForegroundColor Green
