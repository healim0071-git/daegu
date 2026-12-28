/**
 * scripts/sync_healim_reviews.js
 * 해아림 본원 공식 치료후기(https://www.healim.com/5-3) 매일 오전 08:00 KST 자동 동기화 스크립트
 *
 * - https://www.healim.com/5-3 (KBoard 게시판)의 최신 치료후기를 파싱하여
 *   1) static/js/board_reviews.js (defaultReviewsData 전체 목록)
 *   2) static/js/bottom_community.js (하단 공통 영역 최신 40편 + 총 편수)
 *   3) data/disease_reviews.json (11개 질환별 최신 치료후기)
 *   4) content/reviews/index.md (총 편수 표시 + 스크립트 캐시 버스터)
 *   5) themes/healim/layouts/_default/baseof.html (bottom_community.js 캐시 버스터)
 *   를 자동으로 동기화합니다.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BOARD_REVIEWS_PATH = path.join(ROOT, 'static', 'js', 'board_reviews.js');
const BOTTOM_COMMUNITY_PATH = path.join(ROOT, 'static', 'js', 'bottom_community.js');
const DISEASE_REVIEWS_PATH = path.join(ROOT, 'data', 'disease_reviews.json');
const REVIEWS_MD_PATH = path.join(ROOT, 'content', 'reviews', 'index.md');
const BASEOF_PATH = path.join(ROOT, 'themes', 'healim', 'layouts', '_default', 'baseof.html');

const SOURCE_BASE = 'https://www.healim.com/5-3';
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

function decodeHtmlEntities(str) {
  if (!str) return '';
  return String(str)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'")
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8230;/g, '...')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function classifyDisease(title, content) {
  const text = `${title || ''} ${content || ''}`;
  if (/틱장애|성인틱|음성틱|운동틱|뚜렛/.test(title) || /틱장애|틱\s*치료|틱증상/.test(text)) return '틱장애';
  if (/공황장애|공황발작|공황\s*치료|공황\s*후기/.test(title) || /공황장애|공황발작/.test(text)) return '공황장애';
  if (/불면증|수면장애|수면제|가위눌림|입면/.test(title) || /불면증|수면장애/.test(text)) return '불면증';
  if (/자율신경|기립성|미주신경/.test(title) || /자율신경실조|자율신경/.test(text)) return '자율신경실조증';
  if (/어지럼|현기증|이석증|메니에르/.test(title) || /어지럼증/.test(text)) return '어지럼증';
  if (/ADHD|주의력|과잉행동/i.test(title) || /ADHD/i.test(text)) return 'ADHD';
  if (/강박증|강박/.test(title) || /강박증|강박장애/.test(text)) return '강박증';
  if (/다한증|수족다한/.test(title) || /다한증/.test(text)) return '다한증';
  if (/대인기피|사회공포|사회불안|발표\s*불안/.test(title) || /대인기피증|사회공포증/.test(text)) return '대인기피증';
  if (/갱년기|안면홍조/.test(title) || /갱년기/.test(text)) return '갱년기';
  if (/우울증|우울감/.test(title)) return '우울증';
  if (/불안장애|불안/.test(title) || /불안장애/.test(text)) return '불안장애';
  return '자필후기';
}

const DISEASE_TO_SLUG = {
  '틱장애': 'tic-disorder',
  '공황장애': 'panic-disorder',
  '자율신경실조증': 'dysautonomia',
  '불면증': 'insomnia',
  '어지럼증': 'dizziness',
  'ADHD': 'adhd',
  '강박증': 'ocd',
  '불안장애': 'anxiety-disorder',
  '다한증': 'hyperhidrosis',
  '대인기피증': 'social-phobia',
  '갱년기': 'climacteric'
};

function normTitle(t) {
  return String(t || '').replace(/\s+/g, '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
}

function parseKboardPage(html) {
  const rows = [];
  const trRegex = /<tr\s+class="([^"]*)">([\s\S]*?)<\/tr>/gi;
  let m;
  while ((m = trRegex.exec(html)) !== null) {
    const cls = m[1] || '';
    const inner = m[2] || '';
    if (/kboard-list-notice/i.test(cls)) continue;

    const uidMatch = inner.match(/uid=(\d+)/);
    const titleMatch = inner.match(/<span\s+style="font-size:18px;font-weight:500">([\s\S]*?)<\/span>/i);
    const contentMatch = inner.match(/<!--\s*\[STR\]\s*내용 나오는 부분\s*\[STR\]\s*-->([\s\S]*?)<!--\s*\[END\]\s*내용 나오는 부분\s*\[END\]\s*-->/i);
    const dateMatch = inner.match(/<td\s+class="kboard-list-date">([^<]+)<\/td>/i);
    const viewsMatch = inner.match(/<td\s+class="kboard-list-view">([^<]+)<\/td>/i);

    if (!uidMatch || !titleMatch) continue;
    const uid = uidMatch[1].trim();
    const title = decodeHtmlEntities(titleMatch[1].replace(/<[^>]+>/g, ''));
    if (!title || /^Re:/i.test(title)) continue;

    let rawExcerpt = contentMatch ? contentMatch[1] : '';
    rawExcerpt = rawExcerpt.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '');
    const content = decodeHtmlEntities(rawExcerpt) || title;

    let date = dateMatch ? dateMatch[1].trim().replace(/\./g, '-') : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      const now = new Date(Date.now() + KST_OFFSET_MS);
      const pad = n => String(n).padStart(2, '0');
      date = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}`;
    }

    const views = viewsMatch ? String(viewsMatch[1].trim().replace(/[^0-9]/g, '') || '1') : '1';
    const disease = classifyDisease(title, content);

    rows.push({
      uid,
      disease,
      title,
      content,
      date,
      views,
      targetUrl: `${SOURCE_BASE}?uid=${uid}&mod=document&pageid=1`
    });
  }
  return rows;
}

async function fetchLatestFromHealim() {
  const all = [];
  const seenUids = new Set();
  for (const page of [1, 2]) {
    const url = page === 1 ? SOURCE_BASE : `${SOURCE_BASE}?pageid=${page}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept-Language': 'ko-KR,ko;q=0.9'
      }
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    const html = await res.text();
    const parsed = parseKboardPage(html);
    for (const item of parsed) {
      if (!seenUids.has(item.uid)) {
        seenUids.add(item.uid);
        all.push(item);
      }
    }
  }
  return all;
}

function parseDateScore(d) {
  const clean = String(d || '').replace(/\./g, '-').trim();
  const ts = Date.parse(clean);
  return isNaN(ts) ? 0 : ts;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  console.log(`🔄 [Healim Daegu Review Sync] Fetching ${SOURCE_BASE} ...`);

  const fetched = await fetchLatestFromHealim();
  if (fetched.length === 0) {
    console.warn('⚠️ No review rows parsed from healim.com/5-3 — aborting without modifying local files.');
    return;
  }
  console.log(`📥 Parsed ${fetched.length} reviews from healim.com/5-3 (latest: ${fetched[0].date} | ${fetched[0].title})`);

  // 1. Load existing defaultReviewsData from static/js/board_reviews.js
  let boardJs = fs.readFileSync(BOARD_REVIEWS_PATH, 'utf8');
  const arrMatch = boardJs.match(/var defaultReviewsData = (\[[\s\S]*?\]);/);
  if (!arrMatch) throw new Error('Could not locate defaultReviewsData in static/js/board_reviews.js');
  const existing = JSON.parse(arrMatch[1]);

  const existingByUid = new Map();
  const existingByNorm = new Map();
  let maxId = 0;
  existing.forEach((r, idx) => {
    const idNum = parseInt(r.id, 10) || 0;
    if (idNum > maxId) maxId = idNum;
    if (r.uid) existingByUid.set(String(r.uid), idx);
    if (r.title) existingByNorm.set(normTitle(r.title), idx);
  });

  const newlyAdded = [];
  let viewsUpdated = 0;

  // Iterate oldest-to-newest among fetched so newest ends up with highest id & at top
  const orderedFetched = fetched.slice().reverse();
  for (const item of orderedFetched) {
    const nt = normTitle(item.title);
    const matchIdx = existingByUid.has(item.uid)
      ? existingByUid.get(item.uid)
      : (existingByNorm.has(nt) ? existingByNorm.get(nt) : -1);

    if (matchIdx !== -1) {
      // Refresh views & targetUrl cleanly if changed
      const cur = existing[matchIdx];
      if (String(cur.views || '') !== String(item.views) && parseInt(item.views, 10) > parseInt(cur.views || '0', 10)) {
        cur.views = String(item.views);
        viewsUpdated++;
      }
    } else {
      maxId += 1;
      const imgNum = (maxId % 6) + 1;
      const newObj = {
        id: maxId,
        uid: item.uid,
        disease: item.disease,
        title: item.title,
        content: item.content,
        img: `/images/reviews/review_${imgNum}.jpg`,
        date: item.date,
        views: String(item.views),
        targetUrl: item.targetUrl
      };
      existing.unshift(newObj);
      existingByUid.set(item.uid, 0);
      existingByNorm.set(nt, 0);
      newlyAdded.push(newObj);
    }
  }

  // Sort strictly by date desc, then numeric id desc
  existing.sort((a, b) => {
    const da = parseDateScore(a.date);
    const db = parseDateScore(b.date);
    if (db !== da) return db - da;
    return (parseInt(b.id, 10) || 0) - (parseInt(a.id, 10) || 0);
  });

  const includeViewsOnly = process.argv.includes('--include-views');
  const totalCount = existing.length;
  console.log(`📊 Sync result: +${newlyAdded.length} new review(s), ${viewsUpdated} view count update(s), total=${totalCount}`);
  newlyAdded.forEach(r => console.log(`   ✨ NEW [${r.date}] (${r.disease}) ${r.title}`));

  if (newlyAdded.length === 0 && (!includeViewsOnly || viewsUpdated === 0)) {
    console.log('✅ 신규 치료후기 없음 — 최신 상태 유지 (불필요한 재배포 생략).');
    return;
  }

  if (dryRun) {
    console.log('🧪 [DRY-RUN] Skipping file writes.');
    return;
  }

  const nowKst = new Date(Date.now() + KST_OFFSET_MS);
  const pad = n => String(n).padStart(2, '0');
  const stamp = `${nowKst.getUTCFullYear()}${pad(nowKst.getUTCMonth() + 1)}${pad(nowKst.getUTCDate())}_sync`;

  // 1) Update static/js/board_reviews.js
  boardJs = boardJs.replace(/var defaultReviewsData = \[[\s\S]*?\];/, `var defaultReviewsData = ${JSON.stringify(existing)};`);
  fs.writeFileSync(BOARD_REVIEWS_PATH, boardJs, 'utf8');

  // 2) Update static/js/bottom_community.js (top 40 reviews + total count label)
  let bottomJs = fs.readFileSync(BOTTOM_COMMUNITY_PATH, 'utf8');
  const top40 = existing.slice(0, 40);
  bottomJs = bottomJs.replace(/var defaultBottomReviews = \[[\s\S]*?\];/, `var defaultBottomReviews = ${JSON.stringify(top40)};`);
  bottomJs = bottomJs.replace(/치료후기 \d+편 전체보기 \(healim\.com\/5-3\)/g, `치료후기 ${totalCount}편 전체보기 (healim.com/5-3)`);
  fs.writeFileSync(BOTTOM_COMMUNITY_PATH, bottomJs, 'utf8');

  // 3) Update data/disease_reviews.json for newly added reviews
  if (newlyAdded.length > 0 && fs.existsSync(DISEASE_REVIEWS_PATH)) {
    const dMap = JSON.parse(fs.readFileSync(DISEASE_REVIEWS_PATH, 'utf8'));
    for (const r of newlyAdded) {
      const slug = DISEASE_TO_SLUG[r.disease];
      if (slug && Array.isArray(dMap[slug])) {
        const exists = dMap[slug].some(x => String(x.uid) === String(r.uid) || normTitle(x.title) === normTitle(r.title));
        if (!exists) {
          dMap[slug].unshift(r);
          dMap[slug] = dMap[slug].slice(0, 10);
        }
      }
    }
    fs.writeFileSync(DISEASE_REVIEWS_PATH, JSON.stringify(dMap, null, 2), 'utf8');
  }

  // 4) Update content/reviews/index.md counts & script cache-buster
  if (fs.existsSync(REVIEWS_MD_PATH)) {
    let md = fs.readFileSync(REVIEWS_MD_PATH, 'utf8');
    md = md.replace(/(\d+)편/g, `${totalCount}편`);
    md = md.replace(/id="reviewsCount">\d+</g, `id="reviewsCount">${totalCount}<`);
    md = md.replace(/\/js\/board_reviews\.js\?v=[A-Za-z0-9_]+/g, `/js/board_reviews.js?v=${stamp}`);
    fs.writeFileSync(REVIEWS_MD_PATH, md, 'utf8');
  }

  // 5) Bump bottom_community.js cache-buster in baseof.html
  if (fs.existsSync(BASEOF_PATH)) {
    let baseof = fs.readFileSync(BASEOF_PATH, 'utf8');
    baseof = baseof.replace(/\/js\/bottom_community\.js(?:\?v=[A-Za-z0-9_]+)?/g, `/js/bottom_community.js?v=${stamp}`);
    fs.writeFileSync(BASEOF_PATH, baseof, 'utf8');
  }

  console.log(`✅ All Daegu review files updated cleanly (total=${totalCount}, stamp=${stamp})!`);
}

main().catch(err => {
  console.error('❌ [Healim Daegu Review Sync Error]', err && err.message ? err.message : err);
  process.exit(1);
});

