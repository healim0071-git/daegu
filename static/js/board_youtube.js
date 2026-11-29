// 해아림TV 유튜브 게시판 데이터 및 제어 스크립트
var defaultYoutubeData = [
  {
    "vid": "51rIQ1T5dIU",
    "type": "long",
    "title": "자율신경실조증이 있는 사람이 가급적 하면 안 되는 행동 3가지",
    "desc": "자율신경실조증이 있는 사람이 가급적 하면 안 되는 행동 3가지",
    "thumbnail": "https://i.ytimg.com/vi/51rIQ1T5dIU/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 17,800회",
    "viewCount": 17800,
    "disease": "자율신경",
    "id": 1
  },
  {
    "vid": "9X4PapgvBWE",
    "type": "shorts",
    "title": "자율신경실조증의 종류 ; 교감신경 항진, 교감신경 저하, 기립불내성",
    "desc": "자율신경실조증의 종류 ; 교감신경 항진, 교감신경 저하, 기립불내성",
    "thumbnail": "https://i.ytimg.com/vi/9X4PapgvBWE/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 15,200회",
    "viewCount": 15200,
    "disease": "자율신경",
    "id": 2
  },
  {
    "vid": "BpwXNE94k5k",
    "type": "long",
    "title": "병원 5곳 가도 원인을 모른다? 약 먹어도 안 낫는 자율신경실조증과 식은땀·다한증",
    "desc": "병원 5곳 가도 원인을 모른다? 약 먹어도 안 낫는 자율신경실조증과 식은땀·다한증",
    "thumbnail": "https://i.ytimg.com/vi/BpwXNE94k5k/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 16,400회",
    "viewCount": 16400,
    "disease": "다한증",
    "id": 3
  },
  {
    "vid": "1Bb6dIYtgvs",
    "type": "shorts",
    "title": "자율신경실조증 뇌과학적인 해석 A Neuroscience Perspective on Dysautonomia",
    "desc": "뇌간 망상체와 편도체의 과각성이 어떻게 말초 자율신경계를 흔드는지 뇌과학적 관점에서 알기 쉽게 설명드립니다.",
    "thumbnail": "https://i.ytimg.com/vi/1Bb6dIYtgvs/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 14,100회",
    "viewCount": 14100,
    "disease": "자율신경",
    "id": 4
  },
  {
    "vid": "ExlIB-tiiZ4",
    "type": "long",
    "title": "틱장애, 아이에게 알려야 할까?｜성인틱으로 이어지는 이유｜틱장애 부모가 꼭 알아야 할 5가지",
    "desc": "틱장애, 아이에게 알려야 할까?｜성인틱으로 이어지는 이유｜틱장애 부모가 꼭 알아야 할 5가지",
    "thumbnail": "https://i.ytimg.com/vi/ExlIB-tiiZ4/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 15,800회",
    "viewCount": 15800,
    "disease": "틱장애",
    "id": 5
  },
  {
    "vid": "xyoF0JT3-vI",
    "type": "shorts",
    "title": "자율신경실조증과의 관계? 불면장애, 공황장애, 긴장, 스트레스",
    "desc": "만성적인 긴장과 스트레스가 교감신경 과항진을 유발하여 공황장애와 불면증으로 심화되는 악순환 고리와 신경계 안정 접근법.",
    "thumbnail": "https://i.ytimg.com/vi/xyoF0JT3-vI/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 11,800회",
    "viewCount": 11800,
    "disease": "공황장애",
    "id": 6
  },
  {
    "vid": "DlY645SlQqU",
    "type": "long",
    "title": "검사는 정상인데 핑 돌고, 두근거림, 울렁거림 반복될 때 - 자율신경실조증 증상과 한방치료",
    "desc": "기립성 어지럼증과 안계피로, 소화불량이 복합적으로 나타나는 자율신경성 이상의 신경학적 원인과 한방 맞춤 치료 프로토콜.",
    "thumbnail": "https://i.ytimg.com/vi/DlY645SlQqU/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 14,900회",
    "viewCount": 14900,
    "disease": "어지럼증",
    "id": 7
  },
  {
    "vid": "i6csSsXdsPg",
    "type": "shorts",
    "title": "어지럼증 집에서 바로 하는 전정 재활·자율신경 안정 루틴!",
    "desc": "어지럼증 집에서 바로 하는 전정 재활·자율신경 안정 루틴!",
    "thumbnail": "https://i.ytimg.com/vi/i6csSsXdsPg/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 11,200회",
    "viewCount": 11200,
    "disease": "어지럼증",
    "id": 8
  },
  {
    "vid": "iigZsgSayJs",
    "type": "long",
    "title": "3분이면 충분해요 – 자율신경 빠르게 안정시키는 실전 호흡법과 뇌파 이완 가이드",
    "desc": "3분이면 충분해요 – 자율신경 빠르게 안정시키는 실전 호흡법과 뇌파 이완 가이드",
    "thumbnail": "https://i.ytimg.com/vi/iigZsgSayJs/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 13,800회",
    "viewCount": 13800,
    "disease": "불안장애",
    "id": 9
  },
  {
    "vid": "j6dRNdWs2FM",
    "type": "shorts",
    "title": "수면제, 정신과 약, 끊을 수 있을까요? 몸이 스스로 버틸 수 있도록 자기조절력 키우기",
    "desc": "수면제, 정신과 약, 끊을 수 있을까요? 몸이 스스로 버틸 수 있도록 자기조절력 키우기",
    "thumbnail": "https://i.ytimg.com/vi/j6dRNdWs2FM/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,900회",
    "viewCount": 8900,
    "disease": "불면증",
    "id": 10
  },
  {
    "vid": "ki8qgjnfHIs",
    "type": "long",
    "title": "검사는 정상인데 계속 어지럽다? 3분만 해도 머리가 맑아지는 어지럼증 예방훈련 5가지",
    "desc": "검사는 정상인데 계속 어지럽다? 3분만 해도 머리가 맑아지는 어지럼증 예방훈련 5가지",
    "thumbnail": "https://i.ytimg.com/vi/ki8qgjnfHIs/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 13,200회",
    "viewCount": 13200,
    "disease": "어지럼증",
    "id": 11
  },
  {
    "vid": "YbSiowFH-hM",
    "type": "shorts",
    "title": "이유 없는 두근거림, 답답함, 숨가쁨의 정체는? 자율신경실조증 자가진단 (공황 증상 감별)",
    "desc": "심장내과 검사에서 이상 없으나 가슴이 조이고 맥박이 치솟는 증상이 자율신경 실조증에서 기인하는 메커니즘.",
    "thumbnail": "https://i.ytimg.com/vi/YbSiowFH-hM/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,800회",
    "viewCount": 8800,
    "disease": "공황장애",
    "id": 12
  },
  {
    "vid": "ZQWMyt7qk8A",
    "type": "long",
    "title": "정신과약 임의로 끊으면 안 됩니다! 한방으로 수면제·항불안제 단약 시 도움받는 원리",
    "desc": "정신과약 임의로 끊으면 안 됩니다! 한방으로 수면제·항불안제 단약 시 도움받는 원리",
    "thumbnail": "https://i.ytimg.com/vi/ZQWMyt7qk8A/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 12,600회",
    "viewCount": 12600,
    "disease": "불면증",
    "id": 13
  },
  {
    "vid": "c8ienG5m_p0",
    "type": "shorts",
    "title": "지금 이 순간부터 바로 실천할수 있다! 3분이라도 몸의 힘을 살짝 빼보자",
    "desc": "지금 이 순간부터 바로 실천할수 있다! 3분이라도 몸의 힘을 살짝 빼보자",
    "thumbnail": "https://i.ytimg.com/vi/c8ienG5m_p0/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,700회",
    "viewCount": 8700,
    "disease": "불안장애",
    "id": 14
  },
  {
    "vid": "OGlzkCIA91g",
    "type": "long",
    "title": "강박증 완치를 위한 핵심 생각 1가지! 생각에 휘둘리지 않는 뇌신경 훈련법",
    "desc": "강박증 완치를 위한 핵심 생각 1가지! 생각에 휘둘리지 않는 뇌신경 훈련법",
    "thumbnail": "https://i.ytimg.com/vi/OGlzkCIA91g/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 12,100회",
    "viewCount": 12100,
    "disease": "강박증",
    "id": 15
  },
  {
    "vid": "37DvjvjFE8U",
    "type": "shorts",
    "title": "공부 잘하는 한약? 한약은 공부효율을 높여주는 보조역할",
    "desc": "공부 잘하는 한약? 한약은 공부효율을 높여주는 보조역할",
    "thumbnail": "https://i.ytimg.com/vi/37DvjvjFE8U/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,600회",
    "viewCount": 8600,
    "disease": "ADHD",
    "id": 16
  },
  {
    "vid": "R42ICEYASaA",
    "type": "long",
    "title": "틱장애 치료, 어떻게 해야 할까?｜한방치료부터 재발·생활관리·부모의 역할까지",
    "desc": "틱장애 치료, 어떻게 해야 할까?｜한방치료부터 재발·생활관리·부모의 역할까지",
    "thumbnail": "https://i.ytimg.com/vi/R42ICEYASaA/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 12,000회",
    "viewCount": 12000,
    "disease": "틱장애",
    "id": 17
  },
  {
    "vid": "-g3vz9EN1_w",
    "type": "shorts",
    "title": "명상이 어렵다구요? '이것'부터 해보세요 (시선공포·발표불안 극복)",
    "desc": "명상이 어렵다구요? '이것'부터 해보세요 (시선공포·발표불안 극복)",
    "thumbnail": "https://i.ytimg.com/vi/-g3vz9EN1_w/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,400회",
    "viewCount": 8400,
    "disease": "대인기피증",
    "id": 18
  },
  {
    "vid": "FZC_T4LOWRc",
    "type": "long",
    "title": "한약 먹으면 성적이 올라가나요? 집중력 저하와 수험생 한방 관리",
    "desc": "한약 먹으면 성적이 올라가나요? 집중력 저하와 수험생 한방 관리",
    "thumbnail": "https://i.ytimg.com/vi/FZC_T4LOWRc/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 12,000회",
    "viewCount": 12000,
    "disease": "ADHD",
    "id": 19
  },
  {
    "vid": "Qizj3R5S0_k",
    "type": "shorts",
    "title": "여러 증상의 혼돈 스펙트럼 = 자율신경실조증! 전신 신체화 증상 총정리 (수족다한증, 상열발한)",
    "desc": "여러 증상의 혼돈 스펙트럼 = 자율신경실조증! 전신 신체화 증상 총정리 (수족다한증, 상열발한)",
    "thumbnail": "https://i.ytimg.com/vi/Qizj3R5S0_k/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,200회",
    "viewCount": 8200,
    "disease": "다한증",
    "id": 20
  },
  {
    "vid": "E8VG-B0PBqo",
    "type": "long",
    "title": "내 몸 흔드는 갑작스런 불안…강박증, 당장 쓸 수 있는 3가지 대응법!",
    "desc": "갑작스러운 침투적 불안과 강박 충동이 엄습할 때 뇌의 과각성을 즉각 이완시키는 3가지 대응법.",
    "thumbnail": "https://i.ytimg.com/vi/E8VG-B0PBqo/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 12,000회",
    "viewCount": 12000,
    "disease": "강박증",
    "id": 21
  },
  {
    "vid": "B3zmDT7oV44",
    "type": "shorts",
    "title": "몸이 찬 사람이 예민한 이유? 체질의 문제아닌, 신경계 반응이 예민해진 상태이기 때문",
    "desc": "수족냉증과 동반되는 손발땀·식은땀, 신경계 과민 반응을 안정시켜 땀 분비를 체계적으로 조절하는 한방 치료.",
    "thumbnail": "https://i.ytimg.com/vi/B3zmDT7oV44/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 7,800회",
    "viewCount": 7800,
    "disease": "다한증",
    "id": 22
  },
  {
    "vid": "heUp0b5CSZA",
    "type": "long",
    "title": "죽을 것 같은데 정상이라고요? 수천 명 환자에게 나타난 공통 패턴 (공황장애, 불안장애, 자율신경실조증)",
    "desc": "죽을 것 같은데 정상이라고요? 수천 명 환자에게 나타난 공통 패턴 (공황장애, 불안장애, 자율신경실조증)",
    "thumbnail": "https://i.ytimg.com/vi/heUp0b5CSZA/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 11,500회",
    "viewCount": 11500,
    "disease": "공황장애",
    "id": 23
  },
  {
    "vid": "0l9_BS1Y67k",
    "type": "shorts",
    "title": "무기력은 의지부족, 멘탈부족 아닌가요? 일상을 방해하는 무기력과 대인기피증 극복",
    "desc": "사회 활동을 피하게 만드는 만성 무기력과 사회적 피로는 의지 부족이 아닌 자율신경계 구조 신호입니다.",
    "thumbnail": "https://i.ytimg.com/vi/0l9_BS1Y67k/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 5,000회",
    "viewCount": 5000,
    "disease": "대인기피증",
    "id": 24
  },
  {
    "vid": "imcQ8_70bvs",
    "type": "long",
    "title": "정신과 치료, 한의학으로 잘 되는지 몰랐어요!! - 틱장애, 불안장애, 공황장애, 대인기피증",
    "desc": "정신과 치료, 한의학으로 잘 되는지 몰랐어요!! - 틱장애, 불안장애, 공황장애, 대인기피증",
    "thumbnail": "https://i.ytimg.com/vi/imcQ8_70bvs/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 11,100회",
    "viewCount": 11100,
    "disease": "대인기피증",
    "id": 25
  },
  {
    "vid": "x8cnRIAaXyU",
    "type": "shorts",
    "title": "3분명상 3분스트레칭 짧은시간에 자율신경이 안정된다? 핵심은 호흡조절",
    "desc": "짧은 시간 안에 자율신경계 과흥분을 가라앉히고 불안을 다스리는 핵심 호흡 조절 운동법.",
    "thumbnail": "https://i.ytimg.com/vi/x8cnRIAaXyU/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 2,900회",
    "viewCount": 2900,
    "disease": "불안장애",
    "id": 26
  },
  {
    "vid": "zUsBs4mXRqQ",
    "type": "long",
    "title": "틱장애 유전적 원인, 분명 있다! 부모가 죄책감을 가질 필요 없는 이유",
    "desc": "틱장애 유전적 원인, 분명 있다! 부모가 죄책감을 가질 필요 없는 이유",
    "thumbnail": "https://i.ytimg.com/vi/zUsBs4mXRqQ/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 9,100회",
    "viewCount": 9100,
    "disease": "틱장애",
    "id": 27
  },
  {
    "vid": "1i-qnBT1xvA",
    "type": "shorts",
    "title": "정신과 약 임의로 끊지는 마세요. 정신과을 끊고 싶은데 한방으로 도와줄수 있을까요?",
    "desc": "수면장애와 신경과 약물 의존에서 뇌 신경계 자기조절력을 회복시켜 단계적으로 감약하는 한방 치료 원리.",
    "thumbnail": "https://i.ytimg.com/vi/1i-qnBT1xvA/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 2,400회",
    "viewCount": 2400,
    "disease": "불면증",
    "id": 28
  },
  {
    "vid": "h-8ga9hTHUk",
    "type": "long",
    "title": "강박증 환자에게 하면 안 되는 말! 그걸 왜 못 참냐? 의지부족 아냐?",
    "desc": "강박증 환자에게 하면 안 되는 말! 그걸 왜 못 참냐? 의지부족 아냐?",
    "thumbnail": "https://i.ytimg.com/vi/h-8ga9hTHUk/hq720.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 8,500회",
    "viewCount": 8500,
    "disease": "강박증",
    "id": 29
  },
  {
    "vid": "lVyGqlOqIIQ",
    "type": "shorts",
    "title": "한약 먹으면 성적이 올라가요? 공진단이나 총명탕 같은 한약이 수험생들에게 좋다는 얘기",
    "desc": "집중력 저하와 잡념을 완화하고 두뇌 활력을 북돋아 학습 지속력을 올려주는 한방 뇌 영양 보강.",
    "thumbnail": "https://i.ytimg.com/vi/lVyGqlOqIIQ/oardefault.jpg",
    "channel": "해아림TV 알쓸한상",
    "views": "조회수 1,200회",
    "viewCount": 1200,
    "disease": "ADHD",
    "id": 30
  }
];
var currentYoutubeTypeFilter = 'ALL';

function filterYoutubeType(type) {
  currentYoutubeTypeFilter = type;
  var bAll = document.getElementById('ytFilterAll');
  var bLong = document.getElementById('ytFilterLong');
  var bShorts = document.getElementById('ytFilterShorts');

  [bAll, bLong, bShorts].forEach(function(b) {
    if (!b) return;
    b.style.background = '#FFF';
    b.style.color = '#475569';
    b.style.borderColor = '#CBD5E1';
  });

  if (type === 'ALL' && bAll) { bAll.style.background = '#146369'; bAll.style.color = '#FFF'; bAll.style.borderColor = '#146369'; }
  if (type === 'long' && bLong) { bLong.style.background = '#146369'; bLong.style.color = '#FFF'; bLong.style.borderColor = '#146369'; }
  if (type === 'shorts' && bShorts) { bShorts.style.background = '#146369'; bShorts.style.color = '#FFF'; bShorts.style.borderColor = '#146369'; }

  var cards = document.querySelectorAll('.youtube-card');
  cards.forEach(function(card) {
    var cType = card.getAttribute('data-ytype');
    if (type === 'ALL' || cType === type) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function openYoutubeModal(vid, title) {
  var modal = document.getElementById('youtubePlayerModal');
  var titleEl = document.getElementById('youtubeModalTitle');
  var container = document.getElementById('youtubeModalIframeContainer');
  var linkEl = document.getElementById('youtubeModalDirectLink');

  if (titleEl) titleEl.textContent = title || '해아림TV 영상';
  if (linkEl) linkEl.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(vid);

  if (container) {
    container.innerHTML = '<iframe style="position: absolute; inset: 0; width: 100%; height: 100%; border: none;" src="https://www.youtube.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  }

  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeYoutubeModal() {
  var modal = document.getElementById('youtubePlayerModal');
  var container = document.getElementById('youtubeModalIframeContainer');
  if (container) container.innerHTML = '';
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeYoutubeModal();
});

function initYoutubePage() {
  var params = new URLSearchParams(window.location.search);
  var vId = params.get('vid') || params.get('id');
  if (vId) {
    var found = defaultYoutubeData.find(function(y) { return y.vid === vId || String(y.id) === vId; });
    setTimeout(function() {
      openYoutubeModal(vId, found ? found.title : '해아림TV 영상');
    }, 150);
  }
}
if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initYoutubePage); } else { initYoutubePage(); }
