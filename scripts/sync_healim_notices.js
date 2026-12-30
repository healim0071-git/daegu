/**
 * scripts/sync_healim_notices.js
 * 해아림 본원 공식 공지사항(https://www.healim.com/5-1) → 대구본점(/notice/) 자동 동기화 스크립트
 *
 * - https://www.healim.com/5-1 (KBoard 공지 게시판) 최신 목록을 조회하여
 *   아직 content/notice/notice-<uid>.md 가 없는 신규 공지사항을 본문까지 파싱해 자동 생성합니다.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const NOTICE_DIR = path.join(ROOT, 'content', 'notice');
const SOURCE_BASE = 'https://www.healim.com/5-1';
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

const FETCH_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9'
};

function decodeHtmlEntities(str) {
  if (!str) return '';
  return String(str)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8230;/g, '...')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .trim();
}

function escapeYaml(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, ' ').trim();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getTodayKstDate() {
  const now = new Date(Date.now() + KST_OFFSET_MS);
  const pad = n => String(n).padStart(2, '0');
  return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}`;
}

function parseNoticeList(html) {
  const items = [];
  const seen = new Set();
  const trRegex = /<tr\s+class="([^"]*)">([\s\S]*?)<\/tr>/gi;
  let m;
  while ((m = trRegex.exec(html)) !== null) {
    const inner = m[2] || '';
    const uidM = inner.match(/uid=(\d+)/);
    if (!uidM) continue;
    const uid = uidM[1].trim();
    if (seen.has(uid)) continue;

    // Extract title from kboard-default-cut-strings
    let title = '';
    const cutM = inner.match(/<div\s+class="kboard-default-cut-strings"[^>]*>([\s\S]*?)<\/div>/i);
    if (cutM) {
      let rawT = cutM[1]
        .replace(/<span\s+class="kboard-default-new-notify"[^>]*>[\s\S]*?<\/span>/gi, '')
        .replace(/<span\s+class="kboard-comments-count"[^>]*>[\s\S]*?<\/span>/gi, '')
        .replace(/<img[^>]*>/gi, '')
        .replace(/<[^>]+>/g, '');
      title = decodeHtmlEntities(rawT).replace(/\s+/g, ' ').trim();
    }
    if (!title) continue;

    // Extract date (YYYY-MM-DD or YYYY.MM.DD or HH:MM)
    let date = '';
    let timeStr = '10:00';
    const dateM = inner.match(/<td\s+class="kboard-list-date"[^>]*>([^<]+)<\/td>/i);
    if (dateM) {
      const dTxt = dateM[1].trim();
      if (/^\d{4}[-.]\d{2}[-.]\d{2}$/.test(dTxt)) {
        date = dTxt.replace(/\./g, '-');
      } else if (/^\d{2}:\d{2}$/.test(dTxt)) {
        date = getTodayKstDate();
        timeStr = dTxt;
      }
    }
    // Check mobile meta for HH:MM time when today's post
    const mobileTimeM = inner.match(/\|\s*(\d{2}:\d{2})\s*\|/);
    if (mobileTimeM) {
      timeStr = mobileTimeM[1];
    }
    if (!date) date = getTodayKstDate();

    seen.add(uid);
    items.push({ uid, title, date, timeStr });
  }
  return items;
}

function formatContentHtml(rawContentView) {
  // Preserve images and clean text paragraphs
  const imgs = [];
  let work = String(rawContentView || '');
  work = work.replace(/<img[^>]+src="([^"]+)"[^>]*>/gi, (_, src) => {
    const absSrc = src.startsWith('http') ? src : `https://www.healim.com${src.startsWith('/') ? '' : '/'}${src}`;
    imgs.push(absSrc);
    return `\n__IMG_${imgs.length - 1}__\n`;
  });

  work = work
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<[^>]+>/g, '');

  const lines = work
    .split('\n')
    .map(l => decodeHtmlEntities(l).trim())
    .filter(Boolean);

  const blocks = [];
  const plainLines = [];
  for (const line of lines) {
    const imgTok = line.match(/^__IMG_(\d+)__$/);
    if (imgTok) {
      const src = imgs[parseInt(imgTok[1], 10)];
      if (src) {
        blocks.push(`<p style="margin: 0 0 16px;"><img src="${src}" alt="해아림한의원 공지 안내 이미지" style="max-width: 100%; border-radius: 8px;" loading="lazy" /></p>`);
      }
    } else {
      plainLines.push(line);
      blocks.push(`<p style="margin: 0 0 14px;">${escapeHtml(line)}</p>`);
    }
  }

  return {
    html: blocks.join('\n'),
    description: plainLines.slice(0, 2).join(' ').slice(0, 140)
  };
}

async function fetchNoticeDetail(uid) {
  const url = `${SOURCE_BASE}?uid=${uid}&mod=document&pageid=1`;
  const res = await fetch(url, { headers: FETCH_HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const html = await res.text();

  const titleM = html.match(/<div\s+class="kboard-title"[^>]*>([\s\S]*?)<\/div>/i);
  const contentM = html.match(/<div\s+class="content-view"[^>]*>([\s\S]*?)<\/div>/i);
  const detailTitle = titleM ? decodeHtmlEntities(titleM[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim() : '';
  const detailContent = contentM ? contentM[1].trim() : '';

  return { url, detailTitle, detailContent };
}

function buildNoticeMarkdown({ uid, title, description, date, timeStr, sourceUrl, bodyHtml }) {
  const isoDate = `${date}T${timeStr || '10:00'}:00+09:00`;
  const daeguBanner = `<div style="background: #F0F9FA; border-left: 4px solid #008194; border-radius: 8px; padding: 14px 18px; margin-bottom: 22px; font-size: 14px; color: #0C4349;"><strong>대구본점 안내:</strong> 해아림한의원 대구본점(수성구 범어역 두산위브 3층)은 평일(월·화·수·금) 12:00~20:00 야간진료, 토요일 11:00~16:00 진료하며 매주 목·일·공휴일은 휴진합니다. 예약·문의: <a href="tel:053-751-0071" style="color: #008194; font-weight: 700;">053-751-0071</a></div>`;
  const heading = `<h2 style="font-size: 18px; font-weight: 800; color: #0C4349; margin: 0 0 14px;">주요 안내 내용</h2>`;

  return `---
title: "${escapeYaml(title)}"
description: "${escapeYaml(description || title)}"
date: ${isoDate}
lastmod: ${isoDate}
category: "공지사항"
author: "김대억 한방신경정신과 박사"
source_url: "${sourceUrl}"
type: "notice"
layout: "single"
slug: "notice-${uid}"
---

${daeguBanner}
${heading}
${bodyHtml}
`;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  console.log(`🔄 [Healim Daegu Notice Sync] Fetching ${SOURCE_BASE} ...`);

  const res = await fetch(SOURCE_BASE, { headers: FETCH_HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${SOURCE_BASE}`);
  const listHtml = await res.text();
  const listItems = parseNoticeList(listHtml);

  if (listItems.length === 0) {
    console.warn('⚠️ No notice rows parsed from healim.com/5-1 — aborting.');
    return;
  }

  console.log(`📥 Parsed ${listItems.length} notices from healim.com/5-1 (latest: uid=${listItems[0].uid} | ${listItems[0].date} | ${listItems[0].title})`);

  // Determine already-synced UIDs in content/notice/
  const existingFiles = fs.existsSync(NOTICE_DIR) ? fs.readdirSync(NOTICE_DIR) : [];
  const existingUids = new Set();
  for (const f of existingFiles) {
    const m = f.match(/^notice-(\d+)\.md$/);
    if (m) existingUids.add(m[1]);
  }

  // Only sync new notices with uid > 18207 (newer than already-synced history) or not present on page 1
  const newItems = listItems.filter(it => !existingUids.has(it.uid) && parseInt(it.uid, 10) > 18207);
  if (newItems.length === 0) {
    console.log('✅ 신규 공지사항 없음 — 최신 상태 유지.');
    return;
  }

  for (const item of newItems) {
    const detail = await fetchNoticeDetail(item.uid);
    const finalTitle = detail.detailTitle || item.title;
    const formatted = formatContentHtml(detail.detailContent);
    const bodyHtml = formatted.html || `<p style="margin: 0 0 14px;">${escapeHtml(finalTitle)}</p>`;
    const md = buildNoticeMarkdown({
      uid: item.uid,
      title: finalTitle,
      description: formatted.description || finalTitle,
      date: item.date,
      timeStr: item.timeStr,
      sourceUrl: detail.url,
      bodyHtml
    });

    const outPath = path.join(NOTICE_DIR, `notice-${item.uid}.md`);
    console.log(`   ✨ NEW NOTICE [uid=${item.uid} | ${item.date}] ${finalTitle}`);
    if (!dryRun) {
      fs.writeFileSync(outPath, md, 'utf8');
      console.log(`   💾 Saved ${outPath}`);
    }
  }

  if (dryRun) {
    console.log('🧪 [DRY-RUN] Skipping file writes.');
  } else {
    console.log(`✅ 공지사항 ${newItems.length}건 동기화 완료!`);
  }
}

main().catch(err => {
  console.error('❌ Notice Sync failed:', err);
  process.exit(1);
});
