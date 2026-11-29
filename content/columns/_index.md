---
title: "치료칼럼ㅣ해아림한의원 대구본점 김대억 박사의 뇌신경계 의학칼럼"
seo_title: "치료칼럼ㅣ해아림한의원 대구본점 김대억 박사의 뇌신경계 의학칼럼"
h1_title: "치료칼럼ㅣ해아림한의원 대구본점 김대억 박사의 뇌신경계 의학칼럼"
description: "해아림한의원 대구본점 김대억 한방신경정신과 박사의 의학 칼럼 — 틱장애, ADHD, 공황장애, 불면증, 자율신경실조증, 어지럼증의 원인과 뇌 자생력 회복 심층 가이드 218편."
keywords:
  - "대구 한의원 칼럼"
  - "의학칼럼"
  - "치료칼럼"
  - "틱장애 칼럼"
  - "공황장애 칼럼"
  - "불면증 칼럼"
  - "자율신경실조증 칼럼"
  - "김대억 박사"
  - "해아림한의원 대구본점"
type: community
active_tab: columns
layout: single
---



<!-- 상단 검색/필터 & 칼럼 작성 버튼 -->
<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
  <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex: 1;">
    <select id="columnCategoryFilter" onchange="filterColumns()" style="padding: 9px 14px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 13.5px; outline: none; background: #FFF; color: #1E293B; font-weight: 600;">
      <option value="ALL">전체 질환 보기</option>
      <option value="틱장애">틱장애</option>
      <option value="공황장애">공황장애</option>
      <option value="불면증">불면증</option>
      <option value="자율신경실조증">자율신경실조증</option>
      <option value="어지럼증">어지럼증</option>
      <option value="ADHD">ADHD</option>
      <option value="강박증">강박증</option>
      <option value="대인기피증">대인기피증</option>
      <option value="불안장애">불안장애</option>
      <option value="다한증">다한증</option>
      <option value="갱년기">갱년기</option>
    </select>
  <div style="position: relative; flex: 1; max-width: 320px; min-width: 200px;">
      <input type="text" id="columnSearchInput" onkeyup="if(event.key==='Enter') filterColumns()" placeholder="칼럼 제목 또는 키워드 검색" style="width: 100%; padding: 9px 38px 9px 14px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 13.5px; outline: none; box-sizing: border-box;" />
      <button type="button" onclick="filterColumns()" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #64748B; font-size: 15px;">🔍</button>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 8px;">
    <button type="button" id="btnAdminWriteColumn" onclick="openColumnWriteModal()" style="display: none; padding: 9px 18px; background: #008194; color: #FFF; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">
      ✍️ 칼럼 작성
    </button>
  </div>
</div>

<!-- 자동발행 컨트롤 바 (최고관리자 모드 전용) -->
<div id="autoColumnStatusBar" style="display: none; justify-content: space-between; align-items: center; margin-bottom: 20px; padding: 10px 16px; background: #F8FAFB; border: 1px solid #D5E8EA; border-radius: 10px; flex-wrap: wrap; gap: 10px;">
  <div style="display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; color: #0C4349;">
    <span style="display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: #10B981; box-shadow: 0 0 6px #10B981;"></span>
    <span><strong>치료칼럼 자동 발행</strong>: 주 3~4회 (오전 10:00~12:00)</span>
    <span style="color: #94A3B8;">|</span>
    <span id="autoColumnNextScheduleText" style="color: #146369; font-weight: 700;">다음 발행: 확인 중..</span>
  </div>
  <div style="display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap;">
    <button type="button" onclick="triggerAutoColumnPublishManual()" style="font-size: 12px; padding: 5px 12px; background: #FFFFFF; border: 1px solid #146369; border-radius: 6px; color: #146369; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 1px 3px rgba(0,0,0,0.05); transition: all 0.15s;">
      ⚡ 즉시 1편 자동발행
    </button>
    <button type="button" id="btnCustomTitlePublish" onclick="openCustomTitlePublishModal()" style="font-size: 12px; padding: 5px 14px; background: #146369; border: 1px solid #146369; border-radius: 6px; color: #FFFFFF; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 2px 5px rgba(20,99,105,0.25); transition: all 0.15s; display: inline-flex; align-items: center; gap: 5px;">
      <span>✍️ 제목설정발행</span>
    </button>
  </div>
</div>

<!-- 칼럼 테이블 목록 그리드 (SSR 정적 렌더링으로 검색엔진 100% 인덱싱) -->
<div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 18px rgba(0,0,0,0.02); margin-bottom: 24px;">
<table class="community-board-table" style="width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;">
<thead>
<tr style="background: #F8FAFB; border-bottom: 1.5px solid #E2E8F0; color: #475569; font-weight: 700; font-size: 13.5px;">
<th style="width: 8%; padding: 14px 12px; text-align: center;">번호</th>
<th style="width: 14%; padding: 14px 12px; text-align: center;">분류</th>
<th style="padding: 14px 16px;">칼럼 제목</th>
<th class="col-hide-mobile" style="width: 13%; padding: 14px 12px; text-align: center;">작성자</th>
<th class="col-hide-mobile" style="width: 11%; padding: 14px 12px; text-align: center;">등록일</th>
<th class="col-hide-mobile" style="width: 8%; padding: 14px 12px; text-align: center;">조회</th>
<th class="col-admin-action" style="display: none; width: 12%; min-width: 96px; padding: 14px 8px; text-align: center; white-space: nowrap;">관리</th>
</tr>
</thead>
<tbody id="columnsTableBody">
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">218</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">갱년기</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-clim-218/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[포항 영덕 갱년기] 갱년기 이후 가슴 두근거림과 만성 불면, 무기력증이 심한데 왜 그럴까요? 갱년기 자율신경 실조(HRV 저하) 진단과 뇌신경 활력 회복법</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.11.09</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">177</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-clim-218');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-clim-218');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">217</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">불면증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-insomnia-217/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">새벽 3시마다 깨는 불면증, 왜 그럴까요? 직장인 야간 코르티솔 각성과 수면유지장애 치료 사례</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.11.03</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">163</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-insomnia-217');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-insomnia-217');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">216</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">공황장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-panic-216/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">갑자기 숨이 안 쉬어지고 심장이 터질 듯 뛸 때, 공황발작일까 심장질환일까? 40대 직장인 과호흡 회복 가이드</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.11.03</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">189</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-panic-216');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-panic-216');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">215</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">불면증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-insomnia-105/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">수면제를 오래 복용해도 잠이 얕다면? 수면제 점진 감량(테이퍼링)과 원거리 한방 불면 치료 원칙</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.30</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">186</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-insomnia-105');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-insomnia-105');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">214</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">갱년기</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-clim-104/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[경주 갱년기] 50대 여성의 안면홍조와 가슴 두근거림 한의학적 진단 및 치료 사례</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.28</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">184</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-clim-104');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-clim-104');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">213</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">갱년기</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-clim-1/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[대구 갱년기 치료] 안면홍조와 가슴 두근거림, 자율신경실조증과의 상관관계와 한의학적 진단</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.24</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2799</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-clim-1');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-clim-1');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">212</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">자율신경실조증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-dys-7/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[구미 자율신경실조증] 검사에는 이상 없다는데 왜 온몸이 아프고 어지러울까요? 자율신경 불균형(HRV 저하) 원인과 회복 로드맵</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.21</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">184</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-dys-7');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-dys-7');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">211</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">갱년기</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-clim-2/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[갱년기 불면증과 우울증] 호르몬제 복용이 고민될 때, 뇌신경계 자생력을 깨우는 1:1 맞춤 한방 치료법</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.20</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2736</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-clim-2');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-clim-2');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">210</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">불면증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-insomnia-8/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[문경 상주 불면증] 수면제를 먹어도 자꾸 깨는데 어떻게 해야 하나요? 수면 구조 복원과 멜라토닌 생체 리듬 정상화 Q&amp;A</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.20</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">141</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-insomnia-8');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-insomnia-8');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">209</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">공황장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-panic-7/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">터널·고속도로 운전 중 가슴이 답답하고 어지럽다면? 운전 공포증과 동반된 공황·자율신경 치료법</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.19</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">150</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-panic-7');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-panic-7');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">208</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">틱장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-tic-11/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[구미 틱장애] 단순 눈 깜빡임일까요, 틱장애일까요? 발생 4주 이내 조기 감별법과 가정 내 대처 가이드</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.19</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">152</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-tic-11');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-tic-11');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">207</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">대인기피증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-soc-4/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[대구 대인기피증] 사람 많은 곳에 서면 심장이 뛰고 식은땀이 나나요? 사회불안장애 원인과 한방 신경 안정 치료</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.19</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">185</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-soc-4');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-soc-4');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">206</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">ADHD</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-adhd-5/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[영양 울진 ADHD] 산만한 우리 아이, 단순 성격일까요 ADHD일까요? 전두엽 실행 기능 평가와 집중력 회복 가이드</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.19</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">182</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-adhd-5');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-adhd-5');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">205</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">갱년기</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-clim-3/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[갱년기 다발성 관절통과 식은땀] 음허화왕(陰虛火旺) 병리와 전신 신체화 증상 극복 가이드</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.15</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2713</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-clim-3');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-clim-3');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">204</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">틱장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-tic-4/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">스마트폰 게임 후 코 찡긋거림과 어깨 들썩임이 심해진 9살 틱 증상 악화 사례</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.15</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">149</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-tic-4');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-tic-4');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">203</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">공황장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-panic-6/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[광장공포증 동반 공황] 밀폐 공간 공포 극복과 편도체 둔감화 인지 치료</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.15</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">131</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-panic-6');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-panic-6');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">202</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">어지럼증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-diz-3/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[지속성 체위-지각 어지럼증(PPPD)] 시각-전정 감각 불일치와 신경망 재적응 훈련</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.14</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">167</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-diz-3');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-diz-3');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">201</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">불면증</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-insomnia-1/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">자도 개운하지가 않고 새벽 3시마다 깨는 40대 직장인 만성 불면증 치료사례</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.13</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">146</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-insomnia-1');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-insomnia-1');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">200</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">틱장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-tic-5/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">1년 넘게 지속된 운동 틱과 음성 틱, 뚜렛증후군 진단 아동의 한방 치료사례</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.13</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">198</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-tic-5');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-tic-5');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background='#F8FAFB';" onmouseout="this.style.background='#FFFFFF';">
  <td style="padding: 14px 12px; text-align: center; color: #64748B; font-size: 13px;">199</td>
  <td style="padding: 14px 12px; text-align: center;"><span style="display: inline-block; padding: 3px 8px; background: #E6F6F8; color: #008194; font-size: 12px; font-weight: 700; border-radius: 4px;">틱장애</span></td>
  <td style="padding: 14px 16px;"><a href="/columns/col-auto-tic-10/" style="color: #0F172A; font-weight: 700; text-decoration: none; font-size: 14.5px; line-height: 1.45; display: block;">[두개경추 긴장과 틱] 상부 경추 정렬 및 추나요법을 통한 뇌신경 순환 개선</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #475569; font-size: 13px;"><a href="/about/#doctor" rel="author" onclick="event.stopPropagation();" style="color: #008194; font-weight: 600; text-decoration: none;">김대억 대표원장</a></td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">2026.10.12</td>
  <td class="col-hide-mobile" style="padding: 14px 12px; text-align: center; color: #94A3B8; font-size: 12.5px;">138</td>
  <td class="col-admin-action" style="display: none; padding: 14px 8px; text-align: center; white-space: nowrap;"><div style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;"><button type="button" onclick="event.stopPropagation(); handleAdminEditColumn('col-auto-tic-10');" style="padding: 3px 8px; font-size: 11px; background: #E0F2FE; color: #0284C7; border: 1px solid #7DD3FC; border-radius: 4px; cursor: pointer; font-weight: 700;">수정</button><button type="button" onclick="event.stopPropagation(); handleAdminDeleteColumn('col-auto-tic-10');" style="padding: 3px 8px; font-size: 11px; background: #FEE2E2; color: #DC2626; border: 1px solid #FCA5A5; border-radius: 4px; cursor: pointer; font-weight: 700;">삭제</button></div></td>
</tr>
</tbody>
</table>
</div>

<!-- 페이지네이션 -->
<style>
.board-pagination-wrapper {
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
  width: 100% !important;
  margin: 32px auto 48px !important;
  padding: 6px 0 !important;
  text-align: center !important;
  box-sizing: border-box !important;
}
.board-pagination {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex-wrap: nowrap !important;
  gap: 6px !important;
  margin: 0 auto !important;
  padding: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
.board-pagination .pg-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-width: 36px !important;
  height: 36px !important;
  padding: 0 8px !important;
  font-size: 13.5px !important;
  font-weight: 700 !important;
  font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, sans-serif !important;
  border-radius: 8px !important;
  border: 1px solid #CBD5E1 !important;
  background: #FFFFFF !important;
  color: #334155 !important;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04) !important;
  cursor: pointer !important;
  transition: all 0.18s ease !important;
  user-select: none !important;
  flex: 0 0 auto !important;
  box-sizing: border-box !important;
  line-height: 1 !important;
  text-decoration: none !important;
  appearance: none !important;
  -webkit-appearance: none !important;
}
.board-pagination .pg-btn:hover:not(:disabled):not(.disabled):not(.active) {
  border-color: #008194 !important;
  color: #008194 !important;
  background: #F0FDFA !important;
  transform: translateY(-1px) !important;
  box-shadow: 0 3px 6px rgba(0, 129, 148, 0.12) !important;
}
.board-pagination .pg-btn.active {
  background: #008194 !important;
  border-color: #008194 !important;
  color: #FFFFFF !important;
  font-weight: 800 !important;
  box-shadow: 0 3px 8px rgba(0, 129, 148, 0.28) !important;
  cursor: default !important;
  opacity: 1 !important;
}
.board-pagination .pg-btn.nav-btn {
  background: #F8FAFC !important;
  border-color: #CBD5E1 !important;
  color: #0C4349 !important;
  font-weight: 800 !important;
  font-size: 12.5px !important;
  letter-spacing: -1px !important;
}
.board-pagination .pg-btn.nav-btn.nav-prev-end { margin-right: 2px !important; }
.board-pagination .pg-btn.nav-btn.nav-next-start { margin-left: 2px !important; }
.board-pagination .pg-btn:disabled:not(.active),
.board-pagination .pg-btn.disabled:not(.active) {
  background: #F8FAFC !important;
  border-color: #E2E8F0 !important;
  color: #CBD5E1 !important;
  box-shadow: none !important;
  cursor: not-allowed !important;
  opacity: 0.65 !important;
  transform: none !important;
}
@media (max-width: 640px) {
  .board-pagination-wrapper {
    margin: 24px -6px 36px !important;
    width: calc(100% + 12px) !important;
    padding: 4px 0 !important;
  }
  .board-pagination { gap: 3.5px !important; }
  .board-pagination .pg-btn {
    flex: 0 1 25px !important;
    min-width: 20px !important;
    height: 29px !important;
    padding: 0 2px !important;
    font-size: 12px !important;
    border-radius: 6px !important;
  }
  .board-pagination .pg-btn.nav-btn {
    flex: 0 1 24px !important;
    min-width: 20px !important;
    font-size: 11px !important;
    letter-spacing: -1.2px !important;
  }
  .board-pagination .pg-btn.nav-btn.nav-prev-end,
  .board-pagination .pg-btn.nav-btn.nav-next-start {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }
}
@media (max-width: 380px) {
  .board-pagination { gap: 2.5px !important; }
  .board-pagination .pg-btn {
    flex: 0 1 23px !important;
    min-width: 19px !important;
    height: 27px !important;
    padding: 0 1px !important;
    font-size: 11.5px !important;
    border-radius: 5px !important;
  }
  .board-pagination .pg-btn.nav-btn {
    flex: 0 1 22px !important;
    min-width: 18px !important;
    font-size: 10.5px !important;
  }
}
</style>
<div class="board-pagination-wrapper" style="display: flex; justify-content: center; align-items: center; width: 100%; margin: 32px auto 48px; text-align: center;">
  <div id="columnsPagination" class="board-pagination" style="display: flex; justify-content: center; align-items: center; gap: 6px; margin: 0 auto; width: 100%;"></div>
</div>

<!-- ============================================================== -->
<!-- 칼럼 상세 모달 (Column Detail Modal)                           -->
<!-- ============================================================== -->
<div id="columnDetailModal" aria-hidden="true" style="display: none; position: fixed; inset: 0; background: rgba(12, 67, 73, 0.65); z-index: 99999; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 16px;" onclick="if(event.target===this) closeColumnModal();">
<div style="background: #FFFFFF; border-radius: 20px; width: 100%; max-width: 820px; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); border: 1px solid #E2E8F0; padding: 32px 30px; position: relative;">
    
<!-- 모달 헤더 -->
<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 1.5px solid #F1F5F9; padding-bottom: 18px; margin-bottom: 22px;">
<div>
<span id="modalColCategory" style="display: inline-block; padding: 4px 12px; background: #E6F6F8; color: #008194; font-size: 12.5px; font-weight: 700; border-radius: 4px; margin-bottom: 8px;">
틱장애
</span>
<h2 id="modalColTitle" style="font-size: 21px; font-weight: 800; color: #0C4349; margin: 0 0 10px; line-height: 1.4; word-break: keep-all;"></h2>
<div style="font-size: 13px; color: #64748B; display: flex; gap: 14px; flex-wrap: wrap;">
<span>작성자: <a href="/about/#doctor" rel="author" style="color: #008194; text-decoration: none;"><strong id="modalColAuthor" style="color: #008194;">김대억 대표원장</strong></a></span>
<span>등록일: <span id="modalColDate">2026.09.27</span></span>
<span>조회: <span id="modalColViews">120</span></span>
</div>
</div>
<button type="button" onclick="closeColumnModal()" style="background: none; border: none; font-size: 28px; cursor: pointer; color: #94A3B8; line-height: 1; padding: 0;">
&times;
</button>
</div>

<!-- 모달 본문 이미지 -->
<div id="modalColImgWrap" style="display: none; text-align: center; margin-bottom: 24px;">
  <img id="modalColImg" src="" alt="칼럼 대표 이미지" style="max-width: 100%; max-height: 380px; border-radius: 12px; object-fit: contain; box-shadow: 0 4px 16px rgba(0,0,0,0.06); border: 1px solid #E2E8F0;" />
</div>

<!-- 모달 본문 -->
<div id="modalColContent" style="font-size: 15px; color: #334155; line-height: 1.8; word-break: keep-all; white-space: pre-line; margin-bottom: 24px;"></div>

<!-- 칼럼 하단 질환 바로가기 & 전국 지점 안내 박스 -->
<div id="modalColActionBox" style="margin-bottom: 22px; padding: 18px; background: #F8FAFB; border: 1px solid #E2E8F0; border-radius: 10px; display: flex; gap: 12px; justify-content: center; align-items: center; flex-wrap: wrap;">
<a id="btnModalDiseaseLink" href="/tic-disorder/" style="display: inline-flex; align-items: center; gap: 6px; padding: 11px 22px; background: #008194; color: #FFFFFF; font-size: 14px; font-weight: 700; border-radius: 8px; text-decoration: none; box-shadow: 0 2px 8px rgba(0,129,148,0.2);">
<span id="txtModalDiseaseLink">틱장애 클리닉 바로가기</span> &gt;
</a>
<a href="https://www.healim.com" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 11px 22px; background: #FFFFFF; color: #0C4349; font-size: 14px; font-weight: 700; border-radius: 8px; text-decoration: none; border: 1.5px solid #0C4349;">
전국 16개 네트워크 지점 안내 &gt;
</a>
</div>

<!-- 모달 푸터 -->
<div style="display: flex; justify-content: flex-end;">
<button type="button" onclick="closeColumnModal()" style="padding: 10px 24px; background: #0C4349; color: #FFFFFF; font-size: 14px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">
닫기
</button>
</div>
</div>
</div>

<!-- ============================================================== -->
<!-- 최고관리자 제목설정 칼럼 자동발행 모달                         -->
<!-- ============================================================== -->
<div id="customTitlePublishModal" style="display: none; position: fixed; inset: 0; background: rgba(12, 67, 73, 0.7); z-index: 100000; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 16px;">
<div style="background: #FFFFFF; border-radius: 18px; width: 100%; max-width: 580px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); border: 1px solid #CBD5E1; padding: 28px 24px;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; border-bottom: 1.5px solid #F1F5F9; padding-bottom: 12px;">
    <div style="display: flex; align-items: center; gap: 8px;">
      <span style="font-size: 20px;">✍️</span>
      <h3 style="font-size: 17px; font-weight: 800; color: #0C4349; margin: 0;">치료칼럼 제목설정 즉시발행</h3>
    </div>
    <button type="button" onclick="closeCustomTitlePublishModal()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #94A3B8; line-height: 1;">&times;</button>
  </div>
  <div style="margin-bottom: 16px;">
    <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">발행 질환 선택</label>
    <select id="customPublishDisease" style="width: 100%; padding: 10px 12px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 14px; outline: none; background: #FFF; color: #1E293B; font-weight: 600;">
      <option value="틱장애">틱장애 (소아/성인 틱, 뚜렛)</option>
      <option value="공황장애">공황장애 (공황발작, 예기불안)</option>
      <option value="불면증">불면증 (수면장애, 입면장애)</option>
      <option value="자율신경실조증">자율신경실조증 (HRV 불균형, 신체화)</option>
      <option value="어지럼증">어지럼증 (기립성/심인성)</option>
      <option value="ADHD">ADHD (주의력결핍, 과잉행동)</option>
      <option value="강박증">강박증 (침습적 사고, 강박행동)</option>
      <option value="대인기피증">대인기피증 (사회공포증, 발표불안)</option>
      <option value="불안장애">불안장애 (범불안장애, 만성긴장)</option>
      <option value="다한증">다한증 (수족다한, 긴장성 발한)</option>
      <option value="갱년기">갱년기 (안면홍조, 야간발한)</option>
    </select>
  </div>
  <div style="margin-bottom: 18px;">
    <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">발행할 칼럼 제목 입력</label>
    <input type="text" id="customPublishTitle" placeholder="예: [대구 틱장애] 참으라고 다그치면 왜 더 심해질까요?" style="width: 100%; padding: 10px 12px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 14px; outline: none; box-sizing: border-box;" />
  </div>
  <div style="display: flex; justify-content: flex-end; gap: 8px;">
    <button type="button" onclick="closeCustomTitlePublishModal()" style="padding: 10px 18px; background: #F1F5F9; color: #475569; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">취소</button>
    <button type="button" onclick="executeCustomTitlePublish()" style="padding: 10px 22px; background: #146369; color: #FFF; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer; box-shadow: 0 2px 6px rgba(20,99,105,0.25);">즉시 자동발행 🚀</button>
  </div>
</div>
</div>

<!-- ============================================================== -->
<!-- 최고관리자 칼럼 수동 작성/수정 모달                           -->
<!-- ============================================================== -->
<div id="columnWriteModal" style="display: none; position: fixed; inset: 0; background: rgba(12, 67, 73, 0.7); z-index: 100000; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 16px;">
<div style="background: #FFFFFF; border-radius: 18px; width: 100%; max-width: 680px; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); border: 1px solid #CBD5E1; padding: 28px 24px;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; border-bottom: 1.5px solid #F1F5F9; padding-bottom: 12px;">
    <h3 id="writeColModalTitle" style="font-size: 18px; font-weight: 800; color: #0C4349; margin: 0;">✍️ 치료칼럼 작성 (최고관리자)</h3>
    <button type="button" onclick="closeColumnWriteModal()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #94A3B8; line-height: 1;">&times;</button>
  </div>
  <form id="columnWriteForm" onsubmit="handleSaveColumn(event)">
    <input type="hidden" id="writeColId" value="" />
    <div style="margin-bottom: 14px;">
      <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">질환 분류</label>
      <select id="writeColCategory" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;">
        <option value="틱장애">틱장애</option>
        <option value="공황장애">공황장애</option>
        <option value="불면증">불면증</option>
        <option value="자율신경실조증">자율신경실조증</option>
        <option value="어지럼증">어지럼증</option>
        <option value="ADHD">ADHD</option>
        <option value="강박증">강박증</option>
        <option value="대인기피증">대인기피증</option>
        <option value="불안장애">불안장애</option>
        <option value="다한증">다한증</option>
        <option value="갱년기">갱년기</option>
      </select>
    </div>
    <div style="margin-bottom: 14px;">
      <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">칼럼 제목</label>
      <input type="text" id="writeColTitle" required placeholder="칼럼 제목을 입력하세요" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;" />
    </div>
    <div style="margin-bottom: 14px;">
      <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">요약문 (Summary)</label>
      <input type="text" id="writeColSummary" placeholder="칼럼 요약문" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;" />
    </div>
    <div style="margin-bottom: 20px;">
      <label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">칼럼 본문 내용</label>
      <textarea id="writeColContent" required rows="10" placeholder="칼럼 본문 내용을 입력하세요" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px; line-height: 1.6;"></textarea>
    </div>
    <div style="display: flex; justify-content: flex-end; gap: 8px;">
      <button type="button" onclick="closeColumnWriteModal()" style="padding: 10px 18px; background: #F1F5F9; color: #475569; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">취소</button>
      <button type="submit" style="padding: 10px 22px; background: #146369; color: #FFFFFF; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">저장하기</button>
    </div>
  </form>
</div>
</div>

<script defer data-cfasync="false" src="/js/board_columns.js?v=20261129_author1"></script>
