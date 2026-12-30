# run_local_review_sync.ps1
# 해아림한의원 대구본점 치료후기 자동 동기화 (한국 IP Windows 작업 스케줄러용)
# - 매일 08:00 및 PC 로그인 시(놓친 예약 포함) 백그라운드 자동 실행
# - healim.com/5-3 에서 신규 치료후기 발견 시에만 정확히 5개 파일만 커밋 & 푸시

$ErrorActionPreference = 'Continue'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$RepoDir = 'd:\healim-daegu'
$LogPath = Join-Path $RepoDir 'scripts\sync_reviews.log'
$NodeExe = if (Test-Path 'C:\Users\Administrator\node\node.exe') { 'C:\Users\Administrator\node\node.exe' } else { 'node' }
$GitExe  = if (Test-Path 'C:\Users\Administrator\mingit\cmd\git.exe') { 'C:\Users\Administrator\mingit\cmd\git.exe' } else { 'git' }

function Write-SyncLog([string]$msg) {
  $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
  $line = "[$ts] $msg"
  Add-Content -Path $LogPath -Value $line -Encoding UTF8
  # 로그 200줄 이내로 유지
  try {
    $lines = Get-Content -Path $LogPath -Encoding UTF8
    if ($lines.Count -gt 200) {
      $lines | Select-Object -Last 200 | Set-Content -Path $LogPath -Encoding UTF8
    }
  } catch {}
}

Set-Location $RepoDir
Write-SyncLog '=== 자동 동기화 시작 (healim.com/5-3 치료후기 + healim.com/5-1 공지사항) ==='

# 1-A. 치료후기 동기화 (네트워크 연결 대기 및 최대 3회 재시도)
$syncSuccess = $false
for ($attempt = 1; $attempt -le 3; $attempt++) {
  $out = & $NodeExe (Join-Path $RepoDir 'scripts\sync_healim_reviews.js') 2>&1
  $exitCode = $LASTEXITCODE
  foreach ($line in $out) {
    Write-SyncLog ("  " + [string]$line)
  }
  if ($exitCode -eq 0) {
    $syncSuccess = $true
    break
  }
  Write-SyncLog "치료후기 시도 $attempt/3 실패 (exit=$exitCode). 15초 후 재시도..."
  if ($attempt -lt 3) { Start-Sleep -Seconds 15 }
}

# 1-B. 공지사항 동기화 (healim.com/5-1)
$noticeSuccess = $false
for ($attempt = 1; $attempt -le 3; $attempt++) {
  $nOut = & $NodeExe (Join-Path $RepoDir 'scripts\sync_healim_notices.js') 2>&1
  $nExit = $LASTEXITCODE
  foreach ($line in $nOut) {
    Write-SyncLog ("  " + [string]$line)
  }
  if ($nExit -eq 0) {
    $noticeSuccess = $true
    break
  }
  Write-SyncLog "공지사항 시도 $attempt/3 실패 (exit=$nExit). 15초 후 재시도..."
  if ($attempt -lt 3) { Start-Sleep -Seconds 15 }
}

if (-not $syncSuccess -and -not $noticeSuccess) {
  Write-SyncLog '❌ 치료후기/공지사항 동기화 모두 실패하여 종료합니다.'
  exit 1
}

# 2. 치료후기 전용 5개 파일 + 신규 공지사항 마크다운만 안전하게 스테이징 (다른 작업 파일 절대 건드리지 않음)
$targetFiles = @(
  'static/js/board_reviews.js',
  'static/js/bottom_community.js',
  'data/disease_reviews.json',
  'content/reviews/index.md',
  'themes/healim/layouts/_default/baseof.html',
  'content/notice'
)
& $GitExe -C $RepoDir add -- $targetFiles 2>$null

& $GitExe -C $RepoDir diff --staged --quiet
if ($LASTEXITCODE -eq 0) {
  Write-SyncLog '✅ 변경 사항 없음 (최신 상태 유지).'
  exit 0
}

# 3. 신규 치료후기·공지사항 커밋 & GitHub 푸시
$kstNow = (Get-Date).ToString('yyyy-MM-dd HH:mm') + ' KST'
$commitOut = & $GitExe -C $RepoDir commit -m "chore(sync): auto-sync latest reviews & notices from healim.com ($kstNow)" 2>&1
foreach ($line in $commitOut) { Write-SyncLog ("  [git commit] " + [string]$line) }
if ($LASTEXITCODE -ne 0) {
  Write-SyncLog '❌ git commit 실패.'
  exit 1
}

$pushOut = & $GitExe -C $RepoDir push origin main 2>&1
foreach ($line in $pushOut) { Write-SyncLog ("  [git push] " + [string]$line) }
if ($LASTEXITCODE -ne 0) {
  Write-SyncLog '⚠️ git push 재시도 (원격 변경사항 반영 후 푸시)...'
  & $GitExe -C $RepoDir fetch origin main 2>&1 | ForEach-Object { Write-SyncLog ("  [git fetch] " + [string]$_) }
  & $GitExe -C $RepoDir merge origin/main --no-edit 2>&1 | ForEach-Object { Write-SyncLog ("  [git merge] " + [string]$_) }
  & $GitExe -C $RepoDir push origin main 2>&1 | ForEach-Object { Write-SyncLog ("  [git push2] " + [string]$_) }
  if ($LASTEXITCODE -ne 0) {
    Write-SyncLog '❌ git push 최종 실패.'
    exit 1
  }
}

Write-SyncLog '🎉 신규 치료후기 자동 동기화 및 GitHub 배포 푸시 완료!'
exit 0

