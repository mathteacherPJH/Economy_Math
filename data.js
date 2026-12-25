/**
 * ============================================================
 *  경제수학 수업 데이터 (data.js)
 * ============================================================
 *  구조는 3단계입니다.  단원(unit) > 소단원(topic, 사이드바 목차 한 줄)
 *  > 슬라이드(slide, 소단원 안에서 좌우 화살표로 넘기는 PPT 페이지).
 *
 *  새 단원을 추가하려면 CURRICULUM 배열에 객체를 하나 더 추가하고,
 *  그 안의 topics 배열에 소단원을 추가하면 사이드바 목차에 자동으로
 *  반영됩니다. 각 소단원의 slides 배열 안에는 원하는 만큼 PPT 페이지를
 *  넣을 수 있고, 화면 하단 좌우 화살표(또는 키보드/프리젠터)로 그
 *  페이지들 사이를 넘깁니다.
 *
 *  단원(unit) 구조
 *  {
 *    id: '고유값(영문/숫자)',
 *    number: 'Ⅰ',            // 사이드바에 표시될 단원 번호 (로마 숫자)
 *    title: '단원 제목',
 *    topics: [ ...소단원 배열... ]
 *  }
 *
 *  소단원(topic) 구조 — 사이드바 목차에 표시되는 한 줄
 *  {
 *    title: '소단원 제목',
 *    slides: [ ...이 소단원 안에서 넘기는 PPT 슬라이드 배열... ]
 *  }
 *
 *  슬라이드(slide) 종류는 4가지입니다.
 *
 *  1) 표지/구분용 가운데 정렬 타이틀 슬라이드 (본문 없이 큰 제목만)
 *  { type: 'title', title: '슬라이드 제목' }
 *
 *  2) 텍스트 슬라이드 (개념 설명 글)
 *  { type: 'text', title: '슬라이드 제목', body: `여기에 HTML로 긴 글 작성` }
 *
 *  3) 영상 슬라이드 (유튜브 등 임베드)
 *  { type: 'video', title: '슬라이드 제목',
 *    url: 'https://www.youtube.com/embed/영상ID',
 *    caption: '영상 아래 짧은 설명(선택)' }
 *
 *  4) 게임/활동 슬라이드 (직접 만든 HTML/JS 상호작용)
 *  { type: 'game', title: '슬라이드 제목', render: (container) => { ... } }
 *     -> render 함수 안에서 container(div)에 원하는 만큼 자유롭게
 *        DOM을 만들고 이벤트를 붙이면 됩니다.
 *
 *  5) 학습지 페이지 이미지 슬라이드 (스캔/캡처한 페이지를 그대로 삽입)
 *  { type: 'pdfpage', image: '이미지 경로', refWidth: 원본가로px, refHeight: 원본세로px }
 *     -> 화면에서는 카드에 갇히지 않고 페이지 전체가 세로로 늘어나며
 *        브라우저 스크롤로 이어서 봅니다. 빈칸은 화면 상단 "빈칸 추가"
 *        버튼으로 그 자리에 직접 만들어서 타이핑하는 방식이라, data.js에
 *        미리 좌표를 적어둘 필요가 없습니다.
 *
 *  6) 캔바(Canva) 프레젠테이션 통째로 삽입
 *  { type: 'canva', url: '캔바 공유 링크 뒤에 ?embed 를 붙인 주소',
 *    attributionAuthor: '캔바 계정 이름(선택)',
 *    attributionTitle: '디자인 제목(선택)',
 *    attributionUrl: '원본 디자인 링크(선택)' }
 *     -> 캔바에서 만든 슬라이드(클릭으로 답 나타내기, 무선 프리젠터 등)를
 *        화면(카드) 크기에 맞춰 16:9 비율 그대로 보여줍니다. 슬라이드
 *        넘기기·애니메이션은 전부 캔바 자체가 처리하므로, 이 사이트의
 *        좌우 넘기기 버튼이나 빈칸 기능과는 무관합니다. attribution 관련
 *        3개 값을 채우면 캔바 무료 임베드 이용약관에 맞춰 화면 아래에
 *        작은 저작자 표시 링크가 함께 뜹니다(캔바 공식 임베드 코드의
 *        "OOO 님의 디자인 제목" 부분과 같은 역할).
 *
 *  소단원 제목(topic.title)은 화면 좌상단에 작은 글씨(Line1)로 계속 떠
 *  있습니다. 그 아래(Line2)에는 슬라이드의 section 값(학습지의 소제목,
 *  예: '물가지표', '물가 지표의 활용')이 표시되고, section이 바뀌는
 *  슬라이드부터 자동으로 갈아 끼워집니다. 학습지 문장을 그대로 옮길
 *  때는 슬라이드 하나에 문장(또는 빈칸 줄) 하나만 담아서, 학습지의
 *  빈칸 줄 순서와 슬라이드를 넘기는 순서가 똑같이 대응하도록 만듭니다.
 *  큰 표나 그림처럼 원래 학습지에서도 하나로 묶여 있는 덩어리는 예외
 *  적으로 슬라이드 하나에 통째로 담습니다.
 *
 *  text 슬라이드에 big: true를 추가하면 학습지 문장 한 줄을 큰 글씨로
 *  보여주는 스타일이 되고, 생략하면(표/문제 등) 기본 본문 크기로
 *  보여줍니다. label을 추가하면 그 슬라이드 고유의 작은 번호표
 *  (예: 'Q1]', '01')가 본문 위에 따로 표시됩니다.
 *
 *  지금은 각 소단원마다 슬라이드가 1장씩만 들어있는 자리표시자(placeholder)
 *  상태입니다. 한 소단원 안에 슬라이드를 여러 장 추가하고 싶다면 그
 *  topic의 slides 배열에 객체를 더 넣으면 됩니다.
 * ============================================================
 */

function placeholder(title) {
  return `<p>${title}에 대한 개념 설명을 이곳에 작성해 주세요.</p>`;
}

// 소단원 제목 배열을 받아 "슬라이드 1장짜리 소단원" 배열로 바꿔주는 도우미
function textTopics(titles) {
  return titles.map((title) => ({
    title,
    slides: [{ type: 'text', title, body: placeholder(title) }]
  }));
}

const CURRICULUM = [
  {
    id: 'unit-1',
    number: 'Ⅰ',
    title: '수와 경제',
    topics: [
      {
        title: '오리엔테이션',
        slides: [
          // ---- 01차시 오리엔테이션: '경제수학, 왜 배울까?'만 (선생님 요청) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">01차시</p>
                <p class="dk-cover-title">오리엔테이션</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-why-q">
                <p class="dk-why-kicker">ORIENTATION</p>
                <p class="dk-why-big">경제수학,<br><b>왜</b> 배울까?</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제수학, 왜 배울까?</h2>
              <p class="dk-sub">생활 속 돈 계산은 모두 수학</p>
              <div class="dk-life">
                <div class="dk-life-card"><span class="dk-life-ico" aria-hidden="true">💱</span><p class="dk-life-t">환율</p><p class="dk-life-q">해외여행 갈 때, 내 돈은 얼마로 바뀔까?</p><p class="dk-life-tag">05·06차시</p></div>
                <div class="dk-life-card"><span class="dk-life-ico" aria-hidden="true">🧾</span><p class="dk-life-t">세금</p><p class="dk-life-q">월급에서 세금은 얼마나 빠질까?</p><p class="dk-life-tag">07·08차시</p></div>
                <div class="dk-life-card"><span class="dk-life-ico" aria-hidden="true">🏦</span><p class="dk-life-t">이자</p><p class="dk-life-q">예금과 적금, 어디에 맡겨야 이득일까?</p><p class="dk-life-tag">09·10차시</p></div>
                <div class="dk-life-card"><span class="dk-life-ico" aria-hidden="true">⏳</span><p class="dk-life-t">연금</p><p class="dk-life-q">미래에 받을 돈은 지금 얼마의 가치일까?</p><p class="dk-life-tag">11차시</p></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제수학, 왜 배울까?</h2>
              <p class="dk-sub">같은 돈, 다른 가치</p>
              <div class="dk-side">
                <div class="dk-years">
                  <p>1990년대 자장면 : <span class="blank-answer dk-w6">약 1000원</span></p>
                  <p>2020년대 자장면 : <span class="blank-answer dk-w6">약 7000원</span></p>
                  <p class="dk-why-note">→ 돈의 가치는 시간이 지나면 달라진다!</p>
                </div>
                <div class="dk-pic" aria-hidden="true">🍜</div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제수학, 왜 배울까?</h2>
              <p class="dk-sub">1년 동안 배우는 것</p>
              <div class="dk-units">
                <div class="dk-unit"><p class="dk-unit-n">1단원</p><p class="dk-unit-t">수와 경제</p><ul><li>경제지표</li><li>환율</li><li>세금</li><li>예금·적금</li><li>연금</li></ul></div>
                <div class="dk-unit"><p class="dk-unit-n">2단원</p><p class="dk-unit-t">함수와 경제</p><ul><li>수요·공급</li><li>균형가격</li><li>최대·최소</li></ul></div>
                <div class="dk-unit"><p class="dk-unit-n">3단원</p><p class="dk-unit-t">행렬과 경제</p><ul><li>행렬의 연산</li><li>역행렬</li><li>연립일차방정식</li></ul></div>
                <div class="dk-unit"><p class="dk-unit-n">4단원</p><ul><li>한계</li><li>탄력성</li><li>최적화</li></ul></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-why-q dk-why-q--end">
                <p class="dk-why-big dk-why-big--sm">경제수학은<br><b>숫자로 경제를 읽고</b>,<br><b>더 나은 선택</b>을 하는 힘!</p>
              </div>`
          }
        ]
      },

      {
        title: '경제지표 - 물가, 고용',
        slides: [
          // ---- 02차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          // deck: true → PPT처럼 화면 크기에 비례해서 글자가 커지는 슬라이드.
          // 빈칸(<span class="blank-answer">)은 클릭하거나 키보드 →/PageDown/
          // 스페이스(무선 프리젠터)를 누를 때마다 순서대로 하나씩 열린다.
          // data-order 숫자가 있으면 그 순서대로 열린다(없으면 위에서부터).
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">02차시</p>
                <p class="dk-cover-title">경제지표 - 물가, 고용</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>경제지표</li>
                <li><span>02</span>물가지표</li>
                <li><span>03</span>고용지표</li>
                <li><span>04</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제지표</h2>
              <p class="dk-sub">경제지표의 뜻과 예시</p>
              <ul class="dk-list">
                <li>경제 활동의 분야별 상태 또는 성과를 수나 비율로 나타낸 것</li>
                <li><span class="blank-answer">물가지표</span> &nbsp;<span class="blank-answer">고용지표</span> &nbsp;<span class="blank-answer">GDP</span> 등 …</li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">물가지표</h2>
              <p class="dk-sub">두 가지 물가지표</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w6" data-order="1">소비자 물가지수</span> <span class="blank-answer dk-w2" data-order="2">CPI</span></p>
                  <div class="dk-td dk-def"><span><em>소비자</em>가 생활하기 위해<br>구매하는 상품과 서비스의<br>가격 변동을 종합적으로<br>측정하는 지표</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w6" data-order="3">생산자 물가지수</span> <span class="blank-answer dk-w2" data-order="4">PPI</span></p>
                  <div class="dk-td dk-def"><span><em>생산자</em>가 국내 시장에<br>공급하는 상품과 서비스의<br>가격 변동을 종합적으로<br>측정하는 지표</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">물가지표</h2>
              <p class="dk-sub">두 가지 물가지표</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">소비자 물가지수 <span class="dk-abbr">CPI</span></p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="2"><em>비교시점</em> <b>소비자 물가</b></span></span>
                    <span><span class="blank-answer" data-order="1"><em>기준시점</em> <b>소비자 물가</b></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">생산자 물가지수 <span class="dk-abbr">PPI</span></p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="4"><em>비교시점</em> <b>생산자 물가</b></span></span>
                    <span><span class="blank-answer" data-order="3"><em>기준시점</em> <b>생산자 물가</b></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">물가지표</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <p class="dk-para">2024년 12월의 소비자 물가지수는 114.91, 2025년 12월의 소비자 물가지수는 117.57 이다.
              이때 전년 동월 대비 상승률을 계산기를 활용하여 소수 둘째 자리에서 반올림한 값을 계산하시오.</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">물가지표</h2>
              <p class="dk-sub">물가 지표의 활용</p>
              <ul class="dk-list dk-list--uses">
                <li><span class="dk-key"><span class="blank-answer dk-w4">기준금리</span> 결정 :</span><span>물가지수가 높으면 <span class="blank-answer dk-w2">인상</span>을 고려하고,<br>물가지수가 낮으면 <span class="blank-answer dk-w2">인하</span>을 고려</span></li>
                <li><span class="dk-key"><span class="blank-answer dk-w4">실질소득</span> 계산 :</span><span>소비자의 실질적인 소득수준을 파악</span></li>
                <li><span class="dk-key"><span class="blank-answer dk-w4">임금</span> 협상 :</span><span>실질 소득을 바탕으로 노사 간의 협상 진행</span></li>
                <li><span class="dk-key"><span class="blank-answer dk-w4">CPI</span> 예측 :</span><span>PPI의 변동은 CPI의 변동을 예측하는 선행지표</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">고용지표</h2>
              <p class="dk-sub">경제 활동 인구 용어 정리</p>
              <div class="dk-tree">
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M15 14 C19 14 18 5 22 5" /><path d="M15 14 C19 14 18 23 22 23" />
                  <path d="M45 23 C49 23 48 14 52 14" /><path d="M45 23 C49 23 48 31 52 31" />
                  <path d="M76 31 C79 31 78 25 81 25" /><path d="M76 31 C79 31 78 37 81 37" />
                </svg>
                <div data-lv="0" class="dk-node" style="left:0;width:15%;top:35%">총 인구</div>
                <div data-lv="1" class="dk-node" style="left:22%;width:23%;top:12.5%"><span class="blank-answer">15세 미만</span> 인구</div>
                <div data-lv="1" class="dk-node" style="left:22%;width:23%;top:57.5%"><span class="blank-answer">15세 이상</span> 인구</div>
                <div data-lv="2" class="dk-node" style="left:52%;width:24%;top:35%"><span class="blank-answer dk-w3">비경제</span> 활동 인구</div>
                <div data-lv="2" class="dk-node" style="left:52%;width:24%;top:77.5%"><span class="blank-answer dk-w3">경제</span> 활동 인구</div>
                <div data-lv="3" class="dk-node" style="left:81%;width:13%;top:62.5%">실업자</div>
                <div data-lv="3" class="dk-node" style="left:81%;width:13%;top:92.5%">취업자</div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">고용지표</h2>
              <p class="dk-sub">경제활동 지표의 계산</p>
              <div class="dk-table dk-table--3">
                <div class="dk-col"><p class="dk-th">경제 활동 참가율</p><div class="dk-td dk-def"><span>15세 이상의 인구 중<br><em>경제 활동 인구</em>의 비율</span></div></div>
                <div class="dk-col"><p class="dk-th">실업률</p><div class="dk-td dk-def"><span>경제 활동 인구 중<br><em>실업자</em>의 비율</span></div></div>
                <div class="dk-col"><p class="dk-th">고용률</p><div class="dk-td dk-def"><span>15세 이상의 인구 중<br><em>취업자</em>의 비율</span></div></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">고용지표</h2>
              <p class="dk-sub">경제활동 지표의 계산</p>
              <div class="dk-table dk-table--3">
                <div class="dk-col">
                  <p class="dk-th">경제 활동 참가율</p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="2"><b>경제 활동 인구</b></span></span>
                    <span><span class="blank-answer" data-order="1"><b>15세 이상 인구</b></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">실업률</p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="4"><b>실업자</b></span></span>
                    <span><span class="blank-answer" data-order="3"><em>경제 활동 인구</em></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">고용률</p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="6"><b>취업자</b></span></span>
                    <span><span class="blank-answer" data-order="5"><b>15세 이상 인구</b></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">고용지표</h2>
              <p class="dk-sub">개념 확인 문제 1</p>
              <ul class="dk-list dk-list--ox">
                <li>최근 한 달 동안 여러 기업에 이력서를 냈지만, 합격을 못함 <span class="blank-answer dk-ox">O</span></li>
                <li>몇 달 전 직장을 그만둔 뒤, 취업이 안 될 것 같아 구직 활동을 안 하는 사람 <span class="blank-answer dk-ox">X</span></li>
                <li>하루에 2시간씩 동네 편의점에서 아르바이트를 하며 용돈을 버는 사람 <span class="blank-answer dk-ox">O</span></li>
                <li>직장에서 근무하지만, 아이를 돌보기 위해 육아휴직을 쓰고 휴식하는 사람 <span class="blank-answer dk-ox">O</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">고용지표</h2>
              <p class="dk-sub">개념 확인 문제 2</p>
              <div class="dk-split">
                <ul class="dk-list dk-list--tight">
                  <li>3월 경제 활동 참가율</li>
                  <li>3월 실업률</li>
                  <li>3월 고용률</li>
                  <li class="gap">4월 경제 활동 참가율</li>
                  <li>4월 실업률</li>
                  <li>4월 고용률</li>
                </ul>
                <table class="dk-grid">
                  <thead><tr><th class="diag"></th><th>3월</th><th>4월</th></tr></thead>
                  <tbody>
                    <tr><th>15세 이상 인구수</th><td>120</td><td>120</td></tr>
                    <tr><th>경제 활동 인구수</th><td>100</td><td>90</td></tr>
                    <tr><th>실업자 수</th><td>35</td><td>30</td></tr>
                    <tr><th>취업자 수</th><td>65</td><td>60</td></tr>
                  </tbody>
                </table>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '소비자 물가지수',
            url: 'https://www.youtube.com/embed/eyiJa2oX2_Q'
          },

          {
            type: 'video',
            label: '생산자 물가지수',
            url: 'https://www.youtube.com/embed/f1UGOZTBGZs'
          },

          {
            type: 'video',
            label: '공무원 임금 인상',
            url: 'https://www.youtube.com/embed/q8VAfs8snGw'
          },

          {
            type: 'video',
            label: '쉬었음 청년',
            url: 'https://www.youtube.com/embed/Jbv8SVdnS_I'
          },

          {
            type: 'video',
            label: '실업률',
            url: 'https://www.youtube.com/embed/8M8f_66msQg'
          }
        ]
      },

      {
        title: '경제지표 - 주가, GDP',
        slides: [
          // ---- 03차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">03차시</p>
                <p class="dk-cover-title">경제지표 - 주가, GDP</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>주가지수</li>
                <li><span>02</span>국내총생산</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">주가지수</h2>
              <p class="dk-sub">증권시장</p>
              <ul class="dk-list dk-list--sec">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">유가증권</span> :</span><span class="dk-term-v">재산상의 권리나 돈으로서의 가치를 표시한 증서</span>
                  <ul class="dk-sublist">
                    <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w2">주식</span> :</span><span class="dk-term-v">회사가 자금을 마련하기 위해 발행하는 자본의 단위이자 권리와 의무를 나타내는 것</span></li>
                    <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w2">채권</span> :</span><span class="dk-term-v">정부, 지자체, 금융 기관, 회사 등이 비교적 오랜 기간 필요한 거액의 자금을 조달하기 위해 발행하는 채무 증서</span></li>
                  </ul>
                </li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">증권시장</span> :</span><span class="dk-term-v">유가증권이 발행되고, 투자자들 사이에서 매매가 이루어지는 추상적인 시장</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">주가지수</h2>
              <p class="dk-sub">국내 주식시장의 종류</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">코스피</span> 지수</p>
                  <div class="dk-td dk-def"><span>자본금과 매출 규모가 매우 크며<br>실적이 안정적인 대기업들</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">코스닥</span> 지수</p>
                  <div class="dk-td dk-def"><span>미래 성장 가능성이 높은<br>중소, 중견 기술 기업들</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">주가지수</h2>
              <p class="dk-sub">국내 주식시장의 종류</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">코스피 지수</p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="2"><em>비교시점</em> <b>시가총액</b></span></span>
                    <span><span class="blank-answer" data-order="1"><em>기준시점</em> <b>시가총액</b></span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">코스닥 지수</p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer" data-order="4"><em>비교시점</em> <b>시가총액</b></span></span>
                    <span><span class="blank-answer" data-order="3"><em>기준시점</em> <b>시가총액</b></span></span>
                  </span><span class="dk-x">X 1000</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">주가지수</h2>
              <p class="dk-sub">개념 확인 문제 (생각해 보기)</p>
              <div class="dk-quiz">
                <div><p>카카오(주)</p><span class="blank-answer dk-w3">코스피</span></div>
                <div><p>카카오뱅크</p><span class="blank-answer dk-w3">코스피</span></div>
                <div><p>카카오페이</p><span class="blank-answer dk-w3">코스피</span></div>
                <div><p>카카오게임즈</p><span class="blank-answer dk-w3">코스닥</span></div>
                <div><p>CJ(주)</p><span class="blank-answer dk-w3">코스피</span></div>
                <div><p>CJ대한통운</p><span class="blank-answer dk-w3">코스피</span></div>
                <div><p>CJ ENM</p><span class="blank-answer dk-w3">코스닥</span></div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">국내총생산(GDP)</h2>
              <p class="dk-sub">국내총생산(GDP)의 뜻</p>
              <ul class="dk-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">국내총생산</span> :</span><span class="dk-term-v">일정 기간에 한 나라 안에서 생산된 최종 생산물의 시장 가치의 합</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">국내총생산(GDP)</h2>
              <p class="dk-sub">두 가지 국내총생산</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w3">명목</span> GDP</p>
                  <div class="dk-td dk-def"><span>최종 생산물의 해당 연도 생산량과<br><em>해당 연도의 단위 가격</em>의 곱을<br>모두 덧셈하여 계산</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w3">실질</span> GDP</p>
                  <div class="dk-td dk-def"><span>최종 생산물의 해당 연도 생산량과<br><em>기준 연도의 단위 가격</em>의 곱을<br>모두 덧셈하여 계산</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">국내총생산(GDP)</h2>
              <p class="dk-sub">두 가지 국내총생산</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">명목 GDP</p>
                  <div class="dk-td"><span class="dk-sum"><span class="dk-sigma">∑</span>(생산량) X <span class="blank-answer dk-w4">해당연도<br>단위가격</span></span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">실질 GDP</p>
                  <div class="dk-td"><span class="dk-sum"><span class="dk-sigma">∑</span>(생산량) X <span class="blank-answer dk-w4">기준연도<br>단위가격</span></span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">국내총생산(GDP)</h2>
              <p class="dk-sub">두 가지 국내총생산</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">명목 GDP</p>
                  <div class="dk-td"><ul class="dk-list dk-list--cell">
                    <li>국가 간의 경제 규모를 비교하는 경우</li>
                    <li><span class="blank-answer dk-w4">물가 수준</span>을 종합적으로 파악</li>
                  </ul></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">실질 GDP</p>
                  <div class="dk-td"><ul class="dk-list dk-list--cell">
                    <li>실제 <span class="blank-answer dk-w4">생산활동</span>이 얼마나 늘었는지</li>
                    <li>경기가 좋아졌는지, 나빠졌는지 여부</li>
                  </ul></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">국내총생산(GDP)</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <table class="dk-grid dk-grid--gdp">
                <colgroup><col class="c-head"><col><col><col><col></colgroup>
                <thead>
                  <tr><th>연도</th><th colspan="2">2023</th><th colspan="2">2024</th></tr>
                  <tr><th>상품</th><th>사과</th><th>배</th><th>사과</th><th>배</th></tr>
                </thead>
                <tbody>
                  <tr><th>생산량(만 개)</th><td>3</td><td>4</td><td>3</td><td>3</td></tr>
                  <tr><th>개당 가격(천 원)</th><td>2</td><td>3</td><td>3</td><td>4</td></tr>
                </tbody>
              </table>
              <ol class="dk-qs">
                <li>(1) 2023년과 2024년의 명목 GDP를 각각 구하시오.</li>
                <li>(2) 2023년과 2024년의 실질 GDP를 각각 구하시오.</li>
                <li>(3) 다음 빈칸에 알맞은 단어를 작성하시오.</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '100년 만기 채권',
            url: 'https://www.youtube.com/embed/wSwQbfzZS1s'
          },

          {
            type: 'video',
            label: '물적분할',
            url: 'https://www.youtube.com/embed/L2fm0kdgp1U'
          },

          {
            type: 'video',
            label: '국내총생산',
            url: 'https://www.youtube.com/embed/lwpdSp1vrqw'
          }
        ]
      },

      {
        title: '퍼센트와 퍼센트포인트',
        slides: [
          // ---- 04차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">04차시</p>
                <p class="dk-cover-title">퍼센트와 퍼센트포인트</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>퍼센트와 퍼센트포인트</li>
                <li><span>02</span>소비자 물가상승률</li>
                <li><span>03</span>경제성장률</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">증가/감소를 나타내는 상황</p>
              <ul class="dk-list dk-list--ex">
                <li>작년 ○○고등학교 1학년 학생 수는 <em class="dk-hl">100명</em>이었는데, 올해 <em class="dk-hl">150명</em>이 되었다.
                  <p class="dk-ans"><span class="blank-answer dk-w3">50</span>% 증가했다.</p></li>
                <li>전년도 12월 물가상승률은 <em class="dk-hl">2%</em>인데, 올해 12월 물가상승률은 <em class="dk-hl">4%</em>이다.
                  <p class="dk-ans"><span class="blank-answer dk-w3">100</span>% 증가했다.</p></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">퍼센트와 퍼센트포인트의 뜻</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">퍼센트</span> <span class="blank-answer dk-w2">%</span></p>
                  <div class="dk-td dk-def dk-def--sm"><span>퍼센트뿐만 아니라 모든 값의 증감률을<br>나타내는 데에 사용</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w6">퍼센트포인트</span> <span class="blank-answer dk-w2">%p</span></p>
                  <div class="dk-td dk-def dk-def--sm"><span>특별히 <em>퍼센트의 증감</em>을<br>나타낼 때만 사용</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">퍼센트와 퍼센트포인트의 뜻</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">퍼센트 <span class="dk-abbr">%</span></p>
                  <div class="dk-td"><span class="dk-frac">
                    <span><span class="blank-answer dk-w3" data-order="2">이후</span> − <span class="blank-answer dk-w3" data-order="3">이전</span></span>
                    <span><span class="blank-answer dk-w3" data-order="1">이전</span></span>
                  </span><span class="dk-x">X 100</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">퍼센트포인트 <span class="dk-abbr">%p</span></p>
                  <div class="dk-td"><span class="dk-expr"><span class="blank-answer dk-w3" data-order="4">이후</span> − <span class="blank-answer dk-w3" data-order="5">이전</span></span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">퍼센트와 퍼센트포인트의 뜻</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">퍼센트 <span class="dk-abbr">%</span></p>
                  <div class="dk-td"><ul class="dk-list dk-list--cell dk-list--sign">
                    <li><span class="blank-answer dk-w3">양수</span>일 때, (양수)% <span class="blank-answer dk-w3">증가</span>했다.</li>
                    <li><span class="blank-answer dk-w3">음수</span>일 때, (양수)% <span class="blank-answer dk-w3">감소</span>했다.</li>
                  </ul></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">퍼센트포인트 <span class="dk-abbr">%p</span></p>
                  <div class="dk-td"><ul class="dk-list dk-list--cell dk-list--sign">
                    <li><span class="blank-answer dk-w3">양수</span>일 때, (양수)%p <span class="blank-answer dk-w3">증가</span>했다.</li>
                    <li><span class="blank-answer dk-w3">음수</span>일 때, (양수)%p <span class="blank-answer dk-w3">감소</span>했다.</li>
                  </ul></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">개념 확인 문제 1</p>
              <p class="dk-para dk-box">질병관리청은 2019~2025년 ‘청소년건강패널조사’ 1~7차(초6~고3) 통계 분석 결과, 초등학교 6학년 0.35%에 불과했던 ‘평생 담배 제품 사용 경험률’은 고등학교 3학년 시기 11.93%로 지난 6년간 <span class="blank-answer dk-w4">11.58</span>%p 증가했다고 밝혔다.</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">퍼센트와 퍼센트포인트</h2>
              <p class="dk-sub">개념 확인 문제 2</p>
              <p class="dk-para dk-q">A 국가의 전년도 고용률은 50%였고, 올해 고용률은 60%이다. 이때 빈칸에 들어갈 알맞은 수는?</p>
              <ol class="dk-qs">
                <li>(1) A 국가의 전년도 대비 올해 고용률은 <span class="blank-answer dk-w3">20</span>% 증가하였다.</li>
                <li>(2) A 국가의 전년도 대비 올해 고용률은 <span class="blank-answer dk-w3">10</span>%p 증가하였다.</li>
                <li>(3) A 국가의 올해 고용률은 전년도 대비 <span class="blank-answer dk-w3">1.2</span>배가 되었다.</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소비자 물가상승률</h2>
              <p class="dk-sub">소비자 물가상승률의 뜻과 계산</p>
              <ul class="dk-list dk-list--calc">
                <li>소비자 물가상승률 : <span class="blank-answer dk-w6">소비자물가지수</span>의 증감률</li>
                <li class="dk-calc"><span>계산 방법 :</span><span class="dk-frac dk-frac--wide">
                  <span><span class="blank-answer dk-w4" data-order="3">금년도 CPI</span> − <span class="blank-answer dk-w4" data-order="4">전년도 CPI</span></span>
                  <span><span class="blank-answer dk-w4" data-order="2">전년도 CPI</span></span>
                </span><span class="dk-x">X 100</span></li>
                <li>표현 방법 : <span class="dk-say">“소비자 물가상승률은 ( +○%, −○% )이다.”</span>
                  <small class="dk-note">※ 음수여도 부호를 붙여서 쓴다</small></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소비자 물가상승률</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <p class="dk-cap">(기준 연도: 2020년)</p>
              <table class="dk-grid dk-grid--gdp dk-grid--cpi">
                <colgroup><col class="c-head"><col><col><col><col><col></colgroup>
                <thead><tr><th>연도</th><th>2018</th><th>2019</th><th>2020</th><th>2021</th><th>2022</th></tr></thead>
                <tbody>
                  <tr><th>소비자 물가지수</th><td>99.1</td><td>99.5</td><td>100.0</td><td>102.5</td><td>107.7</td></tr>
                  <tr><th>소비자 물가 상승률(%)</th><td>1.5</td><td>0.4</td><td>0.5</td><td>2.5</td><td><span class="blank-answer dk-w3">5.1%</span></td></tr>
                </tbody>
              </table>
              <ul class="dk-list dk-list--tight2">
                <li>소비자 물가상승률 2021년 2.5%에서 <span class="blank-answer dk-w3">2.6</span>%p 상승했습니다.</li>
                <li>소비자 물가상승률 2021년 2.5%에 비해 <span class="blank-answer dk-w3">104</span>% 상승했습니다.</li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제성장률</h2>
              <p class="dk-sub">경제성장률의 뜻과 계산</p>
              <ul class="dk-list dk-list--calc">
                <li>경제성장률 : <span class="blank-answer dk-w6"><em>실질</em>GDP</span>의 증감률</li>
                <li class="dk-calc"><span>계산 방법 :</span><span class="dk-frac dk-frac--wide">
                  <span><span class="blank-answer dk-w6" data-order="3">금년도 실질GDP</span> − <span class="blank-answer dk-w6" data-order="4">전년도 실질GDP</span></span>
                  <span><span class="blank-answer dk-w6" data-order="2">전년도 실질GDP</span></span>
                </span><span class="dk-x">X 100</span></li>
                <li>표현 방법 : <span class="dk-say">“경제성장률은 ( +○%, −○% )이다.”</span>
                  <small class="dk-note">※ 음수여도 부호를 붙여서 쓴다</small></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">경제성장률</h2>
              <p class="dk-sub">경제성장률의 뜻과 계산</p>
              <table class="dk-grid dk-grid--gdp">
                <colgroup><col class="c-head"><col><col><col></colgroup>
                <thead><tr><th>연도</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
                <tbody><tr><th>실질 GDP (달러)</th><td>9,000</td><td>11,000</td><td>12,000</td></tr></tbody>
              </table>
              <ul class="dk-list dk-list--tight2">
                <li>2024년, 2025년 경제성장률을 각각 구하시오. (소수 둘째 자리에서 반올림)
                  <p class="dk-ans dk-ans--pair"><span>2024년 : <span class="blank-answer dk-w4">22.2%</span></span><span>2025년 : <span class="blank-answer dk-w4">9.1%</span></span></p></li>
                <li>A 국가의 2024년 대비 2025년 경제성장률의 증감을 퍼센트포인트로 표현
                  <p class="dk-ans dk-ans--center"><span class="blank-answer dk-w6">13.1%p 감소하였다.</span></p></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '문제 출제 오류',
            url: 'https://www.youtube.com/embed/e-5HSzOkTD4'
          },

          {
            type: 'video',
            label: '물가상승률',
            url: 'https://www.youtube.com/embed/bpkkyjdH9OE'
          },

          {
            type: 'video',
            label: '경제성장률',
            url: 'https://www.youtube.com/embed/x24jxlTZHJ0'
          }
        ]
      },

      {
        title: '환율의 계산',
        slides: [
          // ---- 05차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">05차시</p>
                <p class="dk-cover-title">환율의 계산</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>환율의 계산</li>
                <li><span>02</span>환전수수료의 할인</li>
                <li><span>03</span>은행별 환전수수료 조사해 보기</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율의 계산</h2>
              <p class="dk-sub">환율의 뜻</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w3" data-order="1">환율</span> :</span><span class="dk-term-v">두 국가의 통화를 교환할 때 적용하는 비율</span></li>
                <li class="dk-calc"><span>계산 방법 :</span><span class="dk-frac dk-frac--wide">
                  <span><span class="blank-answer dk-w4" data-order="3">국내 통화</span></span>
                  <span><span class="blank-answer dk-w4" data-order="2">외국 통화</span></span>
                </span></li>
              </ul>
              <div class="dk-pairs">
                <p>① 미국 <span class="blank-answer dk-w3" data-order="5">USD</span> : <span class="blank-answer dk-w6" data-order="6">원/달러 환율</span></p>
                <p>② 유럽 <span class="blank-answer dk-w3" data-order="7">EUR</span> : <span class="blank-answer dk-w6" data-order="8">원/유로 환율</span></p>
                <p>③ 중국 <span class="blank-answer dk-w3" data-order="9">CNY</span> : <span class="blank-answer dk-w6" data-order="10">원/위안 환율</span></p>
                <p>④ 일본 <span class="blank-answer dk-w3" data-order="11">JPY</span> : <span class="blank-answer dk-w6" data-order="12">원/100엔 환율</span></p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율의 계산</h2>
              <p class="dk-sub">환전수수료</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">매매기준율</span> :</span><span class="dk-term-v">외화를 사고, 팔 때의 기준이 되는 환율</span></li>
                <li class="dk-eq-li">살 때 환율 = <span class="blank-answer dk-w6">매매기준율</span> <span class="blank-answer dk-w2">+</span> <span class="blank-answer dk-w6">환전수수료</span>
                  <small class="dk-note">매매기준율보다 ‘높은’ 환율에 사게 된다.</small></li>
                <li class="dk-eq-li">팔 때 환율 = <span class="blank-answer dk-w6">매매기준율</span> <span class="blank-answer dk-w2">−</span> <span class="blank-answer dk-w6">환전수수료</span>
                  <small class="dk-note">매매기준율보다 ‘낮은’ 환율에 팔게 된다.</small></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율의 계산</h2>
              <p class="dk-sub">개념 확인 문제 1</p>
              <div class="dk-tables">
                <table class="dk-grid dk-grid--gdp">
                  <thead>
                    <tr><th colspan="2">국가별 A사 OTT 월정액 요금</th></tr>
                    <tr><th>국가</th><th>요금</th></tr>
                  </thead>
                  <tbody>
                    <tr><th>튀르키예</th><td>100리라</td></tr>
                    <tr><th>일본</th><td>940엔</td></tr>
                    <tr><th>미국</th><td>16달러</td></tr>
                  </tbody>
                </table>
                <table class="dk-grid dk-grid--gdp">
                  <thead>
                    <tr><th colspan="2">환율</th></tr>
                    <tr><th>통화 명</th><th>환율(원)</th></tr>
                  </thead>
                  <tbody>
                    <tr><th>튀르키예 TRY</th><td>70</td></tr>
                    <tr><th>일본 JPY100</th><td>900</td></tr>
                    <tr><th>미국 USD</th><td>1,400</td></tr>
                  </tbody>
                </table>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율의 계산</h2>
              <p class="dk-sub">개념 확인 문제 2</p>
              <table class="dk-grid dk-grid--gdp dk-grid--fx">
                <thead>
                  <tr><th rowspan="2">날짜</th><th rowspan="2">매매기준율(원)</th><th colspan="2">환율(원)</th></tr>
                  <tr><th>살 때</th><th>팔 때</th></tr>
                </thead>
                <tbody><tr><th>4월 4일</th><td>1,300</td><td>1,326</td><td>1,274</td></tr></tbody>
              </table>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료의 할인</h2>
              <p class="dk-sub">환전 우대율</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">환전 우대율</span> :</span><span class="dk-term-v">환전수수료를 할인해 주는 백분율</span></li>
                <li class="dk-calc"><span>할인 금액 :</span><span class="blank-answer dk-w6">환전수수료</span><span>X</span><span class="dk-frac dk-frac--wide">
                  <span><span class="blank-answer dk-w6">환전 우대율</span></span>
                  <span>100</span>
                </span></li>
              </ul>
              <p class="dk-line"><span class="blank-answer imp">(실제 지불 환전수수료 = 환전수수료 − 할인금액)</span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료의 할인</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <table class="dk-grid dk-grid--gdp dk-grid--fx">
                <thead>
                  <tr><th rowspan="2">통화명</th><th rowspan="2">매매기준율(원)</th><th colspan="2">환율(원)</th></tr>
                  <tr><th>살 때</th><th>팔 때</th></tr>
                </thead>
                <tbody><tr><th>미국 USD</th><td>1,340</td><td>1,364</td><td>1,316</td></tr></tbody>
              </table>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료 조사하기</h2>
              <p class="dk-sub">은행별 원/달러 환율 환전수수료를 조사하여 작성하고, 서로 비교해 보자.</p>
              <p class="dk-center">직접 은행 사이트에 접속하여<br>매매기준율, 환전수수료를 각각 조사하여 작성해 보자.</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료 조사하기</h2>
              <p class="dk-sub">은행별 원/달러 환율 환전수수료를 조사하여 작성하고, 서로 비교해 보자.</p>
              <ul class="dk-list dk-list--calc">
                <li>서울외국환중개와 은행이 고시한 매매기준율은 서로 <span class="blank-answer dk-w4">다르다</span>.</li>
              </ul>
              <p class="dk-why">Why?</p>
              <p class="dk-why-a"><span class="blank-answer">환율은 실시간으로 계속 변동하기 때문</span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료 조사하기</h2>
              <p class="dk-sub">은행별 원/달러 환율 환전수수료를 조사하여 작성하고, 서로 비교해 보자.</p>
              <ul class="dk-list dk-list--calc">
                <li>은행마다 고시하는 매매기준율, 환전수수료는 서로 <span class="blank-answer dk-w4">다르다</span>.</li>
              </ul>
              <p class="dk-why">Why?</p>
              <p class="dk-why-a"><span class="blank-answer">은행마다 외화 수급 능력, 영업 전략 등이 다르기 때문</span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환전수수료 조사하기</h2>
              <p class="dk-sub">은행별 원/달러 환율 환전수수료를 조사하여 작성하고, 서로 비교해 보자.</p>
              <ul class="dk-list dk-list--calc">
                <li>환전 우대를 받는 여러 가지 방법들을 작성해 보자.</li>
              </ul>
              <div class="dk-opts">
                <span class="blank-answer">인터넷 환전</span>
                <span class="blank-answer">VIP 고객</span>
                <span class="blank-answer">제휴 카드</span>
                <span class="blank-answer">트래블월렛</span>
              </div>`
          },

          {
            type: 'video',
            label: '공항 환전',
            url: 'https://www.youtube.com/embed/__Xa_RBAzZA?start=1897'
          },

          {
            type: 'video',
            label: '디지털 이민',
            url: 'https://www.youtube.com/embed/HPqqSqt8JKk?start=16'
          }
        ]
      },

      {
        title: '환율의 변동',
        slides: [
          // ---- 06차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">06차시</p>
                <p class="dk-cover-title">환율의 변동</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>환율 변동에 따른 영향</li>
                <li><span>02</span>원자재</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율 변동에 따른 영향 <span class="blank-answer dk-w6 dk-h-tag" data-order="9">평가 절하</span></h2>
              <p class="dk-sub">환율의 상승과 하락이 미치는 영향</p>
              <div class="dk-flow dk-flow--up">
                <div class="dk-flow-top"><p class="dk-flow-h dk-up">환율 상승 ▲</p><p>원화 가치 <span class="blank-answer dk-w3" data-order="1">하락</span> &amp; 외화 가치 <span class="blank-answer dk-w3" data-order="2">상승</span></p></div>
                <div class="dk-flow-cols">
                  <div><i></i><p>수출 상품 가격 <span class="blank-answer dk-w3" data-order="3">하락</span></p><i></i><p>수출 <span class="blank-answer dk-w3" data-order="4">증가</span></p></div>
                  <div><i></i><p>수입 상품 가격 <span class="blank-answer dk-w3" data-order="5">상승</span></p><i></i><p>수입 <span class="blank-answer dk-w3" data-order="6">감소</span></p></div>
                  <div><i></i><p>수입 원자재 가격 <span class="blank-answer dk-w3" data-order="7">상승</span></p><i></i><p>물가 <span class="blank-answer dk-w3" data-order="8">증가</span></p></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율 변동에 따른 영향 <span class="blank-answer dk-w6 dk-h-tag" data-order="9">평가 절상</span></h2>
              <p class="dk-sub">환율의 상승과 하락이 미치는 영향</p>
              <div class="dk-flow dk-flow--down">
                <div class="dk-flow-top"><p class="dk-flow-h dk-down">환율 하락 ▼</p><p>원화 가치 <span class="blank-answer dk-w3" data-order="1">상승</span> &amp; 외화 가치 <span class="blank-answer dk-w3" data-order="2">하락</span></p></div>
                <div class="dk-flow-cols">
                  <div><i></i><p>수출 상품 가격 <span class="blank-answer dk-w3" data-order="3">상승</span></p><i></i><p>수출 <span class="blank-answer dk-w3" data-order="4">감소</span></p></div>
                  <div><i></i><p>수입 상품 가격 <span class="blank-answer dk-w3" data-order="5">하락</span></p><i></i><p>수입 <span class="blank-answer dk-w3" data-order="6">증가</span></p></div>
                  <div><i></i><p>수입 원자재 가격 <span class="blank-answer dk-w3" data-order="7">하락</span></p><i></i><p>물가 <span class="blank-answer dk-w3" data-order="8">감소</span></p></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율 변동에 따른 영향</h2>
              <p class="dk-sub">개념 확인 문제 1</p>
              <ul class="dk-list dk-list--tight2 dk-list--q1">
                <li>반도체를 미국에 수출하는 국내 기업 <span class="blank-answer dk-w3">유리</span></li>
                <li>해외에서 원유를 수입해 국내에서 가공 및 판매하는 기업 <span class="blank-answer dk-w3">불리</span></li>
                <li>자녀를 미국에 유학 보내 매달 생활비를 달러로 송금하는 학부모 <span class="blank-answer dk-w3">불리</span></li>
                <li>미국 주식에 투자해 배당금(달러)를 환전하여 국내로 들여오는 투자자 <span class="blank-answer dk-w3">유리</span></li>
                <li>다음 달 미국 여행을 앞두고 있는 개인 <span class="blank-answer dk-w3">불리</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율 변동에 따른 영향</h2>
              <p class="dk-sub">개념 확인 문제 2</p>
              <p class="dk-para dk-prob">A 기업은 환율이 1,200원/달러 일 때 미국의 수입업자에게 1대에 20만 달러인 수소 전기 트럭 30대를 납품하기로 계약하였다. 그런데 납품 대금을 받는 날 환율이 1,250원/달러로 상승하였다. 환율 상승으로 A 기업이 얻게 될 이익을 구하시오. (단, 환전수수료는 고려하지 않는다.)</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">환율 변동에 따른 영향</h2>
              <p class="dk-sub">개념 확인 문제 3</p>
              <p class="dk-para dk-prob">B 기업은 매달 초에 10억 원으로 일본에서 25,000엔짜리 게임기를 수입한다. 지난달 초에는 환율이 1000원/100엔이었는데, 이번 달 초에는 환율이 800원/100엔으로 하락하였다. 지난달에 비해 이번 달 B 기업이 수입한 게임기 개수의 증감을 구하시오. (단, 환전수수료는 생각하지 않는다.)</p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">원자재</h2>
              <p class="dk-sub">원자재의 뜻과 종류</p>
              <p class="dk-para dk-lead">공산품을 만들기 이전 단계의 가공되지 않은 자연 상태의 재료</p>
              <div class="dk-kinds">
                <div><p>에너지 자원</p><span class="blank-answer">원유 &nbsp;천연가스</span></div>
                <div><p>금속(광물) 자원</p><span class="blank-answer">구리 &nbsp;철광석 &nbsp;희토류</span></div>
                <div><p>농산물 자원</p><span class="blank-answer">커피 &nbsp;밀</span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">원자재</h2>
              <p class="dk-sub">원자재와 환율</p>
              <ul class="dk-list dk-list--calc">
                <li>원자재는 국제 상품시장에서 대부분 <span class="blank-answer dk-w3">달러</span> 표시 가격으로 거래된다.</li>
                <li>특히 한국은 원자재가 거의 없어, <span class="blank-answer dk-w3">수입</span>에 의존하므로,<br>원/달러 환율이 오르면 원자잿값도 <span class="blank-answer dk-w4">오른다</span>.</li>
                <li><span class="dk-m">(원자재 원화 환산 비용) = (원자재 국제 달러 가격) X (환율)</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">원자재</h2>
              <p class="dk-sub">호르무즈 해협과 기름값 폭등</p>
              <p class="dk-center">영상</p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '환율의 상승',
            url: 'https://www.youtube.com/embed/LmHrihtEPTs'
          },

          {
            type: 'video',
            label: '환율의 하락',
            url: 'https://www.youtube.com/embed/uGHlPcLEsf4'
          },

          {
            type: 'video',
            label: '원유 수입',
            url: 'https://www.youtube.com/embed/eUt75iGilk0'
          },

          {
            type: 'video',
            label: '환율의 영향',
            url: 'https://www.youtube.com/embed/2Tb_odEaJ0Q'
          }
        ]
      },

      {
        title: '세금의 종류',
        slides: [
          // ---- 07차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">07차시</p>
                <p class="dk-cover-title">세금의 종류</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>세금</li>
                <li><span>02</span>세금의 종류</li>
                <li><span>03</span>자동차를 구매할 때 붙는 세금</li>
                <li><span>04</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금</h2>
              <p class="dk-sub">세금의 뜻</p>
              <ul class="dk-list dk-list--calc">
                <li>국가 또는 지방 자치 단체가 국가 유지 및 국민 생활의 발전에 사용하기 위해 국민이나 주민으로부터 법에 명시된 기준에 따라 거두어들이는 돈</li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금</h2>
              <p class="dk-sub">담세자와 납세자</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">담세자</span> :</span><span class="dk-term-v">세금을 부담하는 사람</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">납세자</span> :</span><span class="dk-term-v">세금을 납부할 의무가 있는 사람</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">직접세와 간접세</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">직접세</span></p>
                  <div class="dk-td dk-def"><span>담세자와 납세자가 <em>같은</em> 경우</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">간접세</span></p>
                  <div class="dk-td dk-def"><span>담세자와 납세자가 <em class="dk-blue">다른</em> 경우</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">직접세와 간접세</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th">직접세</p>
                  <div class="dk-td"><div class="dk-taxes dk-taxes--2">
                    <span class="blank-answer">소득세</span><span class="blank-answer">법인세</span>
                    <span class="blank-answer">증여세</span><span class="blank-answer">상속세</span>
                  </div></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">간접세</p>
                  <div class="dk-td"><div class="dk-taxes dk-taxes--3">
                    <span class="blank-answer dk-span2">부가가치세</span><span class="blank-answer dk-span2b">개별소비세</span>
                    <span class="blank-answer">관세</span><span class="blank-answer">주세</span><span class="blank-answer">인지세</span>
                  </div></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">부가가치세</p>
              <ul class="dk-list dk-list--calc">
                <li>상품에 부과되는 간접세로 판매자가 소비자에게 받은 후 국세청에 한 번에 모아서 납부하는 세금</li>
                <li>부가가치세 : 공급가액의 <span class="blank-answer dk-w3">10%</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">개별소비세</p>
              <ul class="dk-list dk-list--calc">
                <li>사치품이나 고급 서비스의 소비를 억제하기 위해 특정 물품, 서비스 등에 높은 세율을 적용하는 세금</li>
                <li>개별소비세 : 물품 및 서비스에 따라 세율이 다름<br>자동차는 과세 표준의 <span class="blank-answer dk-w3">5%</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">관세</p>
              <ul class="dk-list dk-list--calc">
                <li>국가 간의 무역에 국경을 통과하는 화물에 부과하는 세금</li>
                <li>관세 : 물품에 따라 세율이 다름<br>관세 계산할 때 유의할 점 : <span class="blank-answer dk-ul">( 공급가액+관세 )</span> <span class="blank-answer">+ 부가가치세</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">개념 확인 문제 1</p>
              <ol class="dk-qs dk-qs--long">
                <li>(1) 편의점에서 공급가액이 4,500원인 도시락을 구매하려고 한다. 부가가치세가 10%일 때, 소비자가 실제로 지불해야 하는 금액이 얼마인지 계산하시오.</li>
                <li>(2) 편의점에서 저가 와인을 하나 구매하는 데에 23,100원을 지불하였다. 이때 지불한 부가가치세가 얼마인지 계산하시오.</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">개념 확인 문제 2</p>
              <p class="dk-para dk-prob">과세 표준이 4,000만원인 자동차를 이번 달에 구매하고자 했던 A씨는 뉴스를 보고는 다음 달 개별소비세 30%인하 조처 후 자동차 구매를 미루려고 한다. 구매를 다음 달로 미루었을 때 받게 될 세제 혜택은 얼마인지 계산하시오. (단, 자동차의 개별소비세는 과세 표준의 5%이다.)</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금의 종류</h2>
              <p class="dk-sub">개념 확인 문제 3</p>
              <p class="dk-para dk-prob">K씨는 미국 온라인 사이트를 통해 직접 가방을 구매하려고 한다. 미국 온라인 판매가가 250달러이고, 이 가방의 관세율이 8%라고 할 때, K씨가 내야 할 관세와 부가가치세를 각각 구하시오. (단, 미국 온라인 판매가는 관세가 부과되지 않은 가격이며, 부가가치세는 10%, 환율은 1,400원/달러이다. 또한 환전수수료는 생각하지 않는다.)</p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">자동차에 붙는 세금 찾기</h2>
              <p class="dk-sub">(활동) 내가 타고 싶은 자동차에는 어떤 세금이 붙을까?</p>
              <p class="dk-center">자신이 구매할 자동차를 선택하고<br>이에 따른 세금을 계산하여 빈칸을 채워보자.</p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '세금의 종류',
            url: 'https://www.youtube.com/embed/QI3bCaB9QZE'
          },

          {
            type: 'video',
            label: '세금의 종류2',
            url: 'https://www.youtube.com/embed/LvSDTX84kl4'
          }
        ]
      },

      {
        title: '소득세의 계산',
        slides: [
          // ---- 08차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">08차시</p>
                <p class="dk-cover-title">근로소득세의 계산</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>소득세의 종류</li>
                <li><span>02</span>근로소득세의 계산</li>
                <li><span>03</span>절세 전략</li>
                <li><span>04</span>나만의 절세 전략 수립하기</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소득세의 종류</h2>
              <p class="dk-sub">여러 가지 소득세</p>
              <div class="dk-brace">
                <ul class="dk-list dk-list--calc dk-list--tight2">
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">근로소득</span> :</span><span class="dk-term-v">회사에서 받는 월급, 성과상여금 등</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">사업소득</span> :</span><span class="dk-term-v">자영업, 프리랜서 활동 소득 등</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">이자소득</span> :</span><span class="dk-term-v">예금 이자, 적금 이자, 채권 이자 등</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">배당소득</span> :</span><span class="dk-term-v">주식 배당금, 펀드 배당금 등</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">기타소득</span> :</span><span class="dk-term-v">강연료, 원고료, 상금, 복권 당첨금 등</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">연금소득</span> :</span><span class="dk-term-v">국민연금, 퇴직연금, 개인연금 등</span></li>
                </ul>
                <i></i>
                <p><span class="blank-answer">종합소득<br>과세</span></p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소득세의 종류</h2>
              <p class="dk-sub">여러 가지 소득세</p>
              <div class="dk-brace dk-brace--2">
                <ul class="dk-list dk-list--calc">
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">퇴직소득</span> :</span><span class="dk-term-v">퇴직금</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">양도소득</span> :</span><span class="dk-term-v">부동산, 해외주식 등을 팔아 생긴 차익 등</span></li>
                </ul>
                <i></i>
                <p><span class="blank-answer">분류과세</span></p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>0단계</th><td>연간 근로소득</td><td></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>1단계</th><td>총급여액</td><td>연간 근로소득 − <span class="blank-answer dk-w6">비과세소득</span></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <p class="dk-pay-date">2026.08.31</p>
              <table class="dk-pay">
                <colgroup><col class="c-k"><col><col class="c-k"><col><col class="c-k"><col></colgroup>
                <thead><tr><th colspan="2">급여내역</th><th colspan="2">세금내역</th><th colspan="2">공제내역</th></tr></thead>
                <tbody>
                  <tr><th>본봉</th><td></td><th>소득세</th><td></td><th>일반기여금</th><td></td></tr>
                  <tr><th>정근수당</th><td></td><th>지방소득세</th><td></td><th>건강보험</th><td></td></tr>
                  <tr><th>정근수당가산금</th><td></td><th></th><td></td><th>노인장기요양보험</th><td></td></tr>
                  <tr><th>정액급식비</th><td></td><th></th><td></td><th>교직원공제회비</th><td></td></tr>
                  <tr><th>교직수당</th><td></td><th></th><td></td><th></th><td></td></tr>
                  <tr><th>시간외근무수당(정액분)</th><td></td><th></th><td></td><th></th><td></td></tr>
                  <tr><th>시간외근무수당(초과분)</th><td></td><th></th><td></td><th></th><td></td></tr>
                  <tr><th>교원연구비(중등5년이상)</th><td></td><th></th><td></td><th></th><td></td></tr>
                  <tr class="dk-pay-sum"><th>급여총액</th><td></td><th>세금총액</th><td></td><th>공제총액</th><td></td></tr>
                  <tr><th>실수령액</th><td colspan="5"></td></tr>
                </tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>2단계</th><td>근로소득금액</td><td>총급여액 − <span class="blank-answer dk-w6">근로소득공제</span></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>3단계</th><td>과세표준</td><td>근로소득금액 − <span class="blank-answer dk-w6">(종합)소득공제</span></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>4단계</th><td>산출세액</td><td>과세표준 X <span class="blank-answer dk-w3">세율</span> − <span class="blank-answer dk-w6">누진공제액</span></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>5단계</th><td>결정세액</td><td>산출세액 − <span class="blank-answer dk-w6">세액공제</span></td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">근로소득세의 계산 과정</p>
              <table class="dk-steps">
                <thead><tr><th>단계</th><th>계산 과정</th><th>계산 방법</th></tr></thead>
                <tbody><tr><th>6단계</th><td>지방세</td><td>결정세액 X 10%</td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">연말정산</p>
              <ul class="dk-list dk-list--calc">
                <li>근로소득자가 한 해 동안 납부한 세금을 실제 소득과 공제 항목을 바탕으로 다시 계산하여, 이미 납부한 세금보다 많은지 적은지 계산한 뒤 그 차액만큼 세금을 추가로 납부하거나 돌려받는 일</li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">근로소득세의 계산</h2>
              <p class="dk-sub">연말정산</p>
              <ul class="dk-list dk-list--calc">
                <li>차감징수세액 = <span class="blank-answer dk-w6">결정세액</span> − <span class="blank-answer dk-w6">기납부세액</span></li>
                <li>차감징수세액이 <span class="blank-answer dk-w3">양수</span>이면 추가로 납부해야 한다.<br>차감징수세액이 <span class="blank-answer dk-w3">음수</span>이면 돈을 돌려받는다.</li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">절세전략</h2>
              <p class="dk-sub">소득공제와 세액공제</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">소득공제</span></p>
                  <div class="dk-td dk-def"><span>산출세액을 계산하기 전에 공제<br><em>(과세대상 ‘소득’을 빼준다)</em></span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">세액공제</span></p>
                  <div class="dk-td dk-def"><span>산출세액을 계산한 후에 공제<br><em>(‘세금’을 빼준다)</em></span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">절세전략</h2>
              <p class="dk-sub">소득공제와 세액공제</p>
              <div class="dk-table dk-table--2 dk-table--ref">
                <div class="dk-col"><p class="dk-th">소득공제</p><div class="dk-td"></div></div>
                <div class="dk-col"><p class="dk-th">세액공제</p><div class="dk-td"></div></div>
                <p class="dk-ref"><span class="blank-answer">3p 참조</span></p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">나만의 절세 전략 수립</h2>
              <p class="dk-sub">나만의 절세 전략 수립하기 / 간이 근로소득세 계산기 사용해 보기</p>
              <ol class="dk-qs dk-qs--long dk-qs--act">
                <li>(1) 나만의 절세 전략을 수립해보자.</li>
                <li>(2) 간이 근로소득세 계산기를 사용해 보자.</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            label: '소득세의 종류',
            url: 'https://www.youtube.com/embed/ooNt7avfMnc?start=135'
          },

          {
            type: 'video',
            label: '38사기동대',
            url: 'https://www.youtube.com/embed/pnrJnfpUvRI?start=155'
          },

          {
            type: 'video',
            label: '종합소득세 신고',
            url: 'https://www.youtube.com/embed/5X-7Env4phc?start=1440'
          }
        ]
      },

      {
        title: '예금의 원리합계',
        slides: [
          // ---- 09차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">09차시</p>
                <p class="dk-cover-title">예금의 원리합계</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>이자와 이자율</li>
                <li><span>02</span>예금의 원리합계</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이자와 이자율</h2>
              <p class="dk-sub">이자 관련 용어 정리</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">원금</span> :</span><span class="dk-term-v">돈을 빌려주거나 맡긴 금액</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">이자</span> :</span><span class="dk-term-v">돈을 빌려주거나 맡긴 대가로 지급하는 돈</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">이율</span> :</span><span class="dk-term-v">원금 대비 이자의 비율 (동의어 : <span class="blank-answer dk-w4">이자율</span>)</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">원리합계</span> :</span><span class="dk-term-v">원금과 이자의 합</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이자와 이자율</h2>
              <p class="dk-sub">이자율의 종류</p>
              <table class="dk-rates">
                <thead><tr><th class="dk-diag"></th><th><span class="blank-answer">연이율</span></th><th><span class="blank-answer">반기이율</span></th><th><span class="blank-answer">분기이율</span></th><th><span class="blank-answer">월이율</span></th></tr></thead>
                <tbody><tr><th>뜻</th><td>1년 단위</td><td>반기 단위</td><td>분기 단위</td><td>1개월 단위</td></tr></tbody>
              </table>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이자와 이자율</h2>
              <p class="dk-sub">이자율의 종류</p>
              <p class="dk-para dk-prob dk-prob--top"><b class="dk-qtag">[문제]</b> 연이율 4%일 때, 다음을 각각 계산하시오.</p>
              <div class="dk-qrow">
                <p>(1) 반기 이율 : <span class="blank-answer dk-w3">2%</span></p>
                <p>(2) 분기 이율 : <span class="blank-answer dk-w3">1%</span></p>
                <p>(3) 월 이율 : <span class="blank-answer dk-w4">약 0.3%</span></p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub">단리와 복리</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">단리</span> :</span><span class="dk-term-v">원금에 대해서만 이자를 주는 방법</span></li>
              </ul>
              <div class="dk-chain">
                <span class="dk-pill">100만 원</span>
                <span class="dk-arr"><small>원금 100만원에 대한<br>5%이자 5만원</small></span>
                <span class="dk-pill">105만 원</span>
                <span class="dk-arr"><small>원금 100만원에 대한<br>5%이자 5만원</small></span>
                <span class="dk-pill">110만 원</span>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub">단리와 복리</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">복리</span> :</span><span class="dk-term-v">원금과 이자를 합한 금액에 대해서 이자를 주는 방법</span></li>
              </ul>
              <div class="dk-chain">
                <span class="dk-pill">100만 원</span>
                <span class="dk-arr"><small>원금 100만원에 대한<br>5%이자 5만원</small></span>
                <span class="dk-pill">105만 원</span>
                <span class="dk-arr"><small>원금 105만원에 대한<br>5%이자 5.25만원</small></span>
                <span class="dk-pill">110.25만 원</span>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub"><b class="dk-blue">단리 예금</b>의 원리합계</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-red">원금 <i>A</i></b>를 <b class="dk-red">연이율 <i>r</i></b>인 <b class="dk-red">단리</b>로 계산하는 <b class="dk-red">예금</b> 상품에 <b class="dk-red"><i>n</i>년</b>동안 예치할 때 <i>n</i>년 후의 원리합계</li>
              </ul>
              <p class="dk-formula"><i>S</i> = <span class="blank-answer dk-w6"><i>A</i>(1 + <i>rn</i>)</span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub"><b class="dk-blue">복리 예금</b>의 원리합계</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-red">원금 <i>A</i></b>를 <b class="dk-red">연이율 <i>r</i></b>인 <b class="dk-red">1년마다 복리</b>로 계산하는 <b class="dk-red">예금</b> 상품에 <b class="dk-red"><i>n</i>년</b>동안 예치할 때 <i>n</i>년 후의 원리합계</li>
              </ul>
              <p class="dk-formula"><i>S</i> = <span class="blank-answer dk-w6"><i>A</i>(1 + <i>r</i>)<sup><i>n</i></sup></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 연 이자율이 5%일 때 다음 물음에 답하시오.</p>
                <p>(1) 원금 50만 원을 <u>단리</u>로 계산하는 예금 상품에 3년간 예치할 때, 3년 후 받게 되는 원리합계를 구하시오.</p>
                <p>(2) 원금 50만 원을 1년마다 <u>복리</u>로 계산하는 예금 상품에 3년간 예치할 때, 3년 후 받게 되는 원리합계를 구하시오. (단, (1.05)<sup>3</sup> = 1.16으로 계산한다.)</p>
                <p>(3) (1)에서 계산한 값과 (2)에서 계산한 값의 차이를 계산하고, 단리와 복리 중 어느 것이 더 유리한지 작성하시오.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">예금의 원리합계</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 연 이자율이 5%일 때 다음 물음에 답하시오.</p>
                <p>(1) 원금 50만 원을 단리로 계산하는 예금 상품에 예치할 때, 원리합계가 100만 원 이상이 되려면 최소 몇 년 예치해야 하는가?</p>
                <p>(2) 원금 50만 원을 1년마다 복리로 계산하는 예금 상품에 예치할 때, 원리합계가 100만 원 이상이 되려면 최소 몇 년 예치해야 하는가? (단, <span class="dk-m">log 1.05 = 0.02, log 2 = 0.3</span>으로 계산한다.)</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '적금의 원리합계',
        slides: [
          // ---- 10차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">10차시</p>
                <p class="dk-cover-title">적금의 원리합계</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>단리 적금의 원리합계</li>
                <li><span>02</span>복리 적금의 원리합계</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">적금의 원리합계</h2>
              <p class="dk-sub"><b class="dk-blue">단리 적금</b>의 원리합계</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-red">매년 초</b>에 <b class="dk-red"><i>a</i>원</b>씩 <b class="dk-red">연이율 <i>r</i></b>인 <b class="dk-red">단리</b>로 계산하는 <b class="dk-red">적금</b> 상품에 <b class="dk-red"><i>n</i>년</b>동안 적립할 때, <i>n</i>년 후의 원리합계</li>
              </ul>
              <p class="dk-formula"><i>S</i> = <span class="blank-answer dk-w6"><i>na</i> + <span class="dk-mfrac"><span><i>n</i>(<i>n</i> + 1)</span><span>2</span></span><i>ar</i></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">적금의 원리합계</h2>
              <p class="dk-sub"><b class="dk-blue">복리 적금</b>의 원리합계</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-red">매년 초</b>에 <b class="dk-red"><i>a</i>원</b>씩 <b class="dk-red">연이율 <i>r</i></b>인 <b class="dk-red">복리</b>로 계산하는 <b class="dk-red">적금</b> 상품에 <b class="dk-red"><i>n</i>년</b>동안 적립할 때, <i>n</i>년 후의 원리합계</li>
              </ul>
              <p class="dk-formula"><i>S</i> = <span class="blank-answer dk-w6"><span class="dk-mfrac"><span><i>a</i>(1 + <i>r</i>){(1 + <i>r</i>)<sup><i>n</i></sup> − 1}</span><span><i>r</i></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">적금의 원리합계</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 매년 초에 1,000만 원씩 연이율 3%인 1년마다 복리로 계산하는 적금 상품에 5년 동안 적립할 때, 5년 후의 원리합계를 구하시오. (단, (1.03)<sup>5</sup> = 1.16으로 계산한다.)</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">적금의 원리합계</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 매월 초에 50만 원씩 월이율 1%인 1개월마다 복리로 계산하는 적금 상품에 36개월 동안 적립할 때, 36개월 후의 원리합계를 구하시오. (단, (1.01)<sup>36</sup> = 1.43으로 계산한다.)</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">적금의 원리합계</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 3]</b> 매월 초에 10만 원씩 연이율 6%인 1개월마다 복리로 계산하는 적금 상품에 60개월 동안 적립할 때, 60개월 후의 원리합계를 구하시오. (단, (1.005)<sup>60</sup> = 1.35로 계산한다.)</p>
                <p class="dk-note dk-note--p">※ 원금 납입 주기가 ‘매월’이므로, ‘연이율’이 주어져 있다면, ‘월 이율’로 변경해서 계산해야 한다.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '현재가치와 연금',
        slides: [
          // ---- 11차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">11차시</p>
                <p class="dk-cover-title">현재가치와 연금</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>현재가치와 미래가치</li>
                <li><span>02</span>연금</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">현재가치 vs 미래가치</p>
              <div class="dk-side">
                <div class="dk-years">
                  <p>1990년대 : <span class="blank-answer dk-w6">약 1000원</span></p>
                  <p>2020년대 : <span class="blank-answer dk-w6">약 7000원</span></p>
                </div>
                <div class="dk-pic" aria-hidden="true">🍜</div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">현재가치 vs 미래가치</p>
              <div class="dk-pics" aria-hidden="true"><span>🔐</span><span>💵</span><span>🏦</span></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">현재가치 vs 미래가치</p>
              <div class="dk-table dk-table--2">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">현재가치</span></p>
                  <div class="dk-td dk-td--pv"><span>미래의 한 시점에 받게 될 금액과<br>동일한 가치를 갖는 현재 시점의 금액</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w4">미래가치</span></p>
                  <div class="dk-td dk-td--pv"><span>현재에 받는 금액과<br>동일한 가치를 갖는 미래 시점의 금액</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">현재가치의 계산</p>
              <ul class="dk-list dk-list--calc">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">할인율</span> :</span><span class="dk-term-v">현재가치를 구할 때 적용되는 이자율</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">현재가치의 계산</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-grn">연 할인율이 <i>r</i></b>이고 <b class="dk-grn">1년마다</b> 단리 또는 복리를 적용한다고 할 때, <b class="dk-grn"><i>n</i>년 후</b>의 <b class="dk-grn"><i>A</i>원</b>의 현재가치</li>
              </ul>
              <div class="dk-table dk-table--2 dk-table--pv">
                <div class="dk-col">
                  <p class="dk-th"><b class="dk-red">단리</b>에 의한 현재가치</p>
                  <div class="dk-td dk-formula-td"><span class="blank-answer"><span class="dk-mfrac"><span><i>A</i></span><span>1 + <i>rn</i></span></span></span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><b class="dk-red">복리</b>에 의한 현재가치</p>
                  <div class="dk-td dk-formula-td"><span class="blank-answer"><span class="dk-mfrac"><span><i>A</i></span><span>(1 + <i>r</i>)<sup><i>n</i></sup></span></span></span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 연 할인율이 4%이고 1년마다 복리를 적용할 때, 5년 후 받게 될 1억의 현재가치를 구하시오. (단, (1.04)<sup>−5</sup> = 0.82로 계산한다.)</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">현재가치와 미래가치</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> L씨는 다음과 같은 두 가지 제안을 받았다.</p>
                <div class="dk-offer"><span>(가) 지금 5,000만 원을 받는다.</span><span>(나) 10년 후 8,000만 원을 받는다.</span></div>
                <p class="dk-plain">연 할인율이 5%이고 1년마다 복리로 할인한다고 할 때, L씨는 현재 (가)를 선택하는 것이 유리한가, (나)를 선택하는 것이 유리한가? (단, (1.05)<sup>−10</sup> = 0.61으로 계산한다.)</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연금</h2>
              <p class="dk-sub">연금의 뜻</p>
              <ul class="dk-list dk-list--calc">
                <li>정부 또는 회사 등의 단체로부터 약정 기간 동안 주기적으로 받는 금액</li>
                <li>종류 : 국민연금(노령연금), 공무원연금, 사학연금, 군인연금, 개인연금 등</li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연금</h2>
              <p class="dk-sub">연금의 뜻</p>
              <div class="dk-age">
                <span class="blank-answer">적은 금액으로 시작</span>
                <i class="dk-ar dk-ar--l"></i>
                <b class="dk-age-line"><em>65세</em></b>
                <i class="dk-ar dk-ar--r"></i>
                <span class="blank-answer">많은 금액으로 시작</span>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연금</h2>
              <p class="dk-sub">연금의 현재가치 계산</p>
              <ul class="dk-list dk-list--calc">
                <li><b class="dk-grn">연 할인율이 <i>r</i></b>이고 <b class="dk-grn">1년마다</b> 복리를 적용한다고 할 때, 현재부터 <b class="dk-grn">1년마다</b> <b class="dk-grn"><i>A</i>원</b>을 <b class="dk-grn"><i>n</i>년</b> 동안 받는 총금액의 현재가치는</li>
              </ul>
              <p class="dk-formula"><span class="blank-answer dk-w6"><span class="dk-mfrac"><span><i>A</i>(1 + <i>r</i>){1 − (1 + <i>r</i>)<sup>−<i>n</i></sup>}</span><span><i>r</i></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연금</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제]</b> P씨는 매월 1일 700만 원씩을 20년간 수령하는 연금복권에 당첨되었다. 오늘은 P씨가 첫 번째 연금을 수령하는 날이다. 앞으로 20년간 수령하게 될 이 연금의 현재가치를 구하시오. (단, 연 할인율 6%로 1개월마다 복리를 적용하고, (1.005)<sup>−240</sup> = 0.3으로 계산한다.)</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '1단원 마무리 문제',
        slides: [
          // ---- 1단원 마무리 문제: 캔바 대신 사이트 자체 슬라이드 (남색 테마) ----
          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">12차시</p>
                <p class="dk-cover-title">1단원 마무리 문제</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam">
                <p class="dk-qno">01</p>
                <p class="dk-stem">다음에 해당하는 용어로 가장 적절한 것은?</p>
                <div class="dk-pbox">일정 기간 동안 한 나라 안에서 생산된 최종 생산물의 시장 가치의 합으로 국가 간의 경제 규모를 비교하거나, 국가의 경기가 좋아졌는지, 나빠졌는지 분석하는 자료로 활용되는 지표이다.</div>
                <ol class="dk-choices dk-choices--1"><li><span>①</span>생산자 물가지수 (PPI)</li><li><span>②</span>소비자 물가지수 (CPI)</li><li><span>③</span>국내 총생산 (GDP)</li><li><span>④</span>국민 총소득 (GNI)</li><li><span>⑤</span>코스피 지수 (KOSPI)</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">02</p>
                <p class="dk-stem">다음은 어느 날의 신문 기사의 일부를 발췌한 내용이다.</p>
                <div class="dk-pbox">중동 전쟁의 장기화 및 미국의 금리 인상으로 인한 안전 자산에 대한 확보 심리가 확대됨으로써 달러에 대한 수요가 증가하기 시작했다. 이로 인해 환율이 걷잡을 수 없이 상승하며, 원/달러 환율이 1,550원을 돌파하였다.</div>
                <p class="dk-stem">위와 같이 환율이 변동함에 따라 나타나게 되는 현상으로 가장 적절한 것을 고르면?</p>
                <ol class="dk-choices dk-choices--1"><li><span>①</span>미국에 수출하는 상품의 가격이 상승할 것이다.</li><li><span>②</span>미국으로의 수출이 전반적으로 감소할 것이다.</li><li><span>③</span>수입 상품의 가격경쟁력이 높아질 것이다.</li><li><span>④</span>수입 원자재 가격이 비싸져서 물가가 상승할 것이다.</li><li><span>⑤</span>달러 부채를 가지고 있는 기업의 부담감이 감소할 것이다.</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam">
                <p class="dk-qno">03</p>
                <p class="dk-stem">다음은 A국가의 2020년에서 2024년까지의 소비자 물가 상승률을 나타낸 자료이다. 이에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 모두 고른 것은?</p>
                <table class="dk-ptable"><thead><tr><th>2020년</th><th>2021년</th><th>2022년</th><th>2023년</th><th>2024년</th></tr></thead><tbody><tr><td>2.0%</td><td>3.0%</td><td>3.1%</td><td>3.3%</td><td>3.8%</td></tr></tbody></table>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span>소비자 물가상승률은 2020년부터 2024년까지 지속적으로 증가하고 있다.</p><p><span>ㄴ.</span>2020년 대비 2021년 소비자 물가상승률은 50% 상승하였다.</p><p><span>ㄷ.</span>2023년 대비 2024년 소비자 물가상승률은 0.5% 상승하였다.</p></div>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>ㄱ</li><li><span>②</span>ㄴ</li><li><span>③</span>ㄱ, ㄴ</li><li><span>④</span>ㄱ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">04</p>
                <p class="dk-stem">다음은 P씨의 일과를 정리한 내용이다.</p>
                <div class="dk-pbox">P씨는 모처럼 휴가를 쓰고 집에서 쉬고 있었다. 그래서 오늘 점심은 배달 음식을 시키기로 하였다. <u>㉠배달 어플을 켜고 족발을 하나 주문하였다.</u> 그리고 오늘 들어오는 월급을 확인하며 <u>㉡근로소득세가 얼마나 빠졌는지 확인</u>하였다. 세금이 많이 나간 걸 보니 아쉬웠지만, 월급이 들어왔으므로, 사고 싶었던 것인 <u>㉢명품 가방을 해외직구를 통해 구매</u>하였다. 또한 자신이 사고 싶은 <u>㉣자동차를 구매할 때 내는 개별소비세를 확인하며</u>, 언제쯤 차를 살 수 있을지 생각해 보았다. 그러다 문득 맥주가 생각나, <u>㉤족발과 같이 먹을 맥주를 편의점에 가서 구매</u>하였다.</div>
                <p class="dk-stem">㉠~㉤ 중 직접세와 관련이 가장 깊은 상황은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>㉠</li><li><span>②</span>㉡</li><li><span>③</span>㉢</li><li><span>④</span>㉣</li><li><span>⑤</span>㉤</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">05</p>
                <p class="dk-stem">다음은 2020년 A지역의 노동 시장 현황에 대한 자료이다.</p>
                <table class="dk-ptable"><thead><tr><th>15세 이상 인구</th><th>경제활동인구</th><th>실업자 수</th></tr></thead><tbody><tr><td>100,000명</td><td>60,000명</td><td>10,000명</td></tr></tbody></table>
                <p class="dk-stem">1년 후 실업자 중 5,000명이 구직 활동을 포기하고 비경제활동인구로 편입되었을 때, 이에 대한 설명으로 &lt;보기&gt;에서 옳은 것만을 있는 대로 모두 고른 것은?</p>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span>1년 후 경제 활동 참가율은 감소한다.</p><p><span>ㄴ.</span>1년 후 실업률은 감소한다.</p><p><span>ㄷ.</span>1년 후 고용률은 증가한다.</p></div>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>ㄱ</li><li><span>②</span>ㄴ</li><li><span>③</span>ㄱ, ㄴ</li><li><span>④</span>ㄱ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">06</p>
                <p class="dk-stem">X재와 Y재만을 생산하는 A 국가의 2020년, 2021년 X재와 Y재의 생산량과 가격을 나타낸 표이다.</p>
                <p class="dk-pcap">(기준 연도: 2020년)</p>
                <table class="dk-ptable dk-ptable--gdp"><colgroup><col class="c1"><col><col><col></colgroup><thead><tr><th colspan="2">연도</th><th>2020년</th><th>2021년</th></tr></thead><tbody><tr><th rowspan="2">X재</th><th>생산량(개)</th><td>30</td><td>40</td></tr><tr><th>가격(만원/개)</th><td>3</td><td>2</td></tr><tr><th rowspan="2">Y재</th><th>생산량(개)</th><td>20</td><td>40</td></tr><tr><th>가격(만원/개)</th><td>4</td><td>3</td></tr></tbody></table>
                <p class="dk-stem">A국가의 2021년 실질 GDP를 구하면?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>280만 원</li><li><span>②</span>320만 원</li><li><span>③</span>360만 원</li><li><span>④</span>400만 원</li><li><span>⑤</span>440만 원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam">
                <p class="dk-qno">07</p>
                <p class="dk-stem">다음은 어느 시점에 ○○은행의 원/달러 환율에 대한 정보를 나타낸 자료이다.</p>
                <table class="dk-ptable"><thead><tr><th>통화</th><th>매매기준율</th><th>살 때 환율</th><th>팔 때 환율</th></tr></thead><tbody><tr><td>미국(USD)</td><td>1,320원</td><td>1,350원</td><td>1,290원</td></tr></tbody></table>
                <p class="dk-stem">Y씨는 미국 여행을 앞두고 ○○은행에서 환전수수료 80%를 우대받아 원화를 900달러로 환전하려고 한다. Y씨가 지불해야 할 원화의 총액으로 가장 적절한 것은?</p>
                <ol class="dk-choices dk-choices--3 dk-choices--sm"><li><span>①</span>1,148,400원</li><li><span>②</span>1,163,400원</li><li><span>③</span>1,178,400원</li><li><span>④</span>1,193,400원</li><li><span>⑤</span>1,208,400원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">08</p>
                <p class="dk-stem">H씨는 미국 온라인 쇼핑몰에서 판매가 400달러인 운동화를 직구로 구매하려고 한다. 이 운동화의 관세율은 8%이며, 미국 온라인 판매가는 관세가 부과되지 않은 가격이다. 부가가치세율은 10%이고 환전 당일 원/달러 환율은 1,250원이다. H씨가 이 운동화를 구매하기 위해 최종적으로 지불해야 할 금액(원화 환산 가격+관세+부가가치세)으로 가장 적절한 것은? (단, 관세, 부가가치세 이외의 세금과 환전수수료는 고려하지 않으며, 문제에 제시된 조건 이외에는 고려하지 않는다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>554,000원</li><li><span>②</span>564,000원</li><li><span>③</span>574,000원</li><li><span>④</span>584,000원</li><li><span>⑤</span>594,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam">
                <p class="dk-qno">09</p>
                <p class="dk-stem">S씨는 연이율 5%인 1년마다 복리로 계산하는 대출 상품을 통해 사업 자금 6,000,000원을 3년간 대출받았다. 원금과 이자를 대출 기간 동안 전혀 상환하지 않다가, 만기일에 원금과 그동안 불어난 이자를 모두 한 번에 상환할 때, 만기일에 상환해야 할 총 금액으로 가장 적절한 것은? (단, 1.05<sup>3</sup> = 1.16으로 계산한다.)</p>
                <ol class="dk-choices dk-choices--3 dk-choices--sm"><li><span>①</span>6,900,000원</li><li><span>②</span>6,960,000원</li><li><span>③</span>7,020,000원</li><li><span>④</span>7,080,000원</li><li><span>⑤</span>7,140,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam">
                <p class="dk-qno">10</p>
                <p class="dk-stem">C씨는 매월 초에 300,000원씩 연이율 4.8%인 1개월마다 복리로 계산하는 적금 상품에 24개월 동안 납입하려고 한다. C씨가 24개월 후 만기 시 받게 되는 이자로 가장 적절한 것은? (단, 1.004<sup>24</sup> = 1.1로 계산하며, 세금은 고려하지 않는다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>285,000원</li><li><span>②</span>300,000원</li><li><span>③</span>315,000원</li><li><span>④</span>330,000원</li><li><span>⑤</span>345,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">11</p>
                <p class="dk-stem">다음은 K씨가 가입하려는 개인연금 상품에 대한 안내문이다.</p>
                <div class="dk-pbox">이 연금 상품은 가입자가 별도의 추가 납입 없이, 계약 시점부터 매월 초 일정 금액을 5년간 지급받는 방식으로 운영된다. 지급액은 매월 초 1,000,000원으로 일정하다.</div>
                <p class="dk-stem">연이율(연 할인율)을 6%이고, 1개월마다 복리를 적용한다고 할 때, K씨가 이 연금 상품을 계약 시점에 일시에 받고자 할 때, 수령하는 금액으로 가장 적절한 것은? (단, 1.005<sup>−60</sup> = 0.74로 계산하며, 세금은 고려하지 않는다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>50,460,000원</li><li><span>②</span>51,360,000원</li><li><span>③</span>52,260,000원</li><li><span>④</span>53,160,000원</li><li><span>⑤</span>54,060,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long">
                <p class="dk-qno">12</p>
                <p class="dk-stem">다음은 한 경제 신문 기사의 일부이다.</p>
                <div class="dk-pbox">한국은행이 기준금리를 인상하면서 주요 은행의 적금 금리도 일제히 올랐다. ○○은행은 월복리 방식 적금 상품의 금리를 기존 월이율 0.5%에서 월이율 1%로 인상한다고 밝혔다.</div>
                <p class="dk-stem">A씨는 이 소식이 있기 전에 ○○은행의 해당 상품에 가입하여 매월 초에 30만 원씩 적립하였다. 이때 1년 후 A씨의 원리합계를 <i>a</i>라 하자.<br>B씨는 이 소식이 있고 난 후 ○○은행의 해당 상품에 가입하여 매월 초에 20만 원씩 적립하였다. 이때 1년 후 B씨의 원리합계를 <i>b</i>라 하자. 이때 |<i>a</i> − <i>b</i>|의 값을 구하시오.<br>(단, 1.005<sup>12</sup> = 1.062, 1.01<sup>12</sup> = 1.127으로 계산하며, A, B의 월 이율은 처음 가입했을 때의 월 이율이 1년 동안 그대로 적용된다. 또한 세금은 고려하지 않는다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>973,200원</li><li><span>②</span>1,023,200원</li><li><span>③</span>1,073,200원</li><li><span>④</span>1,123,200원</li><li><span>⑤</span>1,173,200원</li></ol>
              </div>`
          }
        ]
      }
    ]
  },

  {
    id: 'unit-2',
    number: 'Ⅱ',
    title: '함수와 경제',
    topics: [
      {
        title: '생산함수와 비용함수',
        slides: [
          // ---- 13차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">13차시</p>
                <p class="dk-cover-title">생산함수와 비용함수</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>생산함수</li>
                <li><span>02</span>비용함수</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">생산함수</h2>
              <p class="dk-sub">생산의 3요소</p>
              <ul class="dk-list dk-list--plain">
                <li class="dk-term"><span class="dk-term-k">(1) <span class="blank-answer dk-w4">생산요소</span> :</span><span class="dk-term-v">제품의 생산 과정에서 투입되는 경제 자원</span></li>
              </ul>
              <div class="dk-table dk-table--3 dk-table--fac">
                <div class="dk-col"><p class="dk-th"><span class="blank-answer dk-w3">노동</span></p><div class="dk-td dk-def"><span>상품을 만들기 위해<br>투입되는 인간의 노력</span></div></div>
                <div class="dk-col"><p class="dk-th"><span class="blank-answer dk-w3">자본</span></p><div class="dk-td dk-def"><span>기계, 공장, 건물 같은<br>물적 자산과 자금</span></div></div>
                <div class="dk-col"><p class="dk-th"><span class="blank-answer dk-w3">토지</span></p><div class="dk-td dk-def"><span>토지, 지하자원, 산림 등<br>자연에서 얻어지는 자원</span></div></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">생산함수</h2>
              <p class="dk-sub">생산함수</p>
              <div class="dk-fn">
                <div class="dk-fn-l">
                  <ul class="dk-list dk-list--plain">
                    <li class="dk-term"><span class="dk-term-k">(2) <span class="dk-anchor"><span class="blank-answer dk-w4" data-order="1">생산함수</span><span class="blank-answer dk-anno dk-anno--up" data-order="2">‘노동’만 생각함</span></span> :</span><span class="dk-term-v"><b class="dk-red">생산요소</b>와 생산량의 관계를 나타내는 함수</span></li>
                  </ul>
                  <p class="dk-fn-h">● 생산함수의 그래프</p>
                  <ul class="dk-fn-axes">
                    <li>가로축 : <span class="blank-answer dk-w4" data-order="3">노동량(<i>L</i>)</span></li>
                    <li>세로축 : <span class="blank-answer dk-w4" data-order="4">생산량(<i>Q</i>)</span></li>
                  </ul>
                </div>
                <div class="dk-graph" aria-hidden="true">
                  <svg viewBox="0 0 100 100"><path class="dk-axis" d="M8 92 H96 M8 92 V4"/><path class="dk-axis-head" d="M93 89.5 L97 92 L93 94.5 Z M5.5 7 L8 3 L10.5 7 Z"/></svg>
                  <span class="blank-answer dk-glabel dk-glabel--x" data-order="5"><i>L</i></span>
                  <span class="blank-answer dk-glabel dk-glabel--y" data-order="6"><i>Q</i></span>
                  <span class="blank-answer dk-gcurve" data-order="7"><svg viewBox="0 0 100 100"><path d="M10 88 C12 40 40 12 96 10"/></svg></span>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">생산함수</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 어느 반도체 기업의 일주일 동안 웨이퍼 생산량 <i>Q</i>(장)은 투입 노동량 <i>L</i>에 대하여 <span class="dk-nw"><i>Q</i> = 2<i>L</i> + 6</span>인 관계에 있다고 한다. 일주일 동안 투입된 노동량이 4일 때, 일주일 동안 웨이퍼 생산량을 구하시오.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">생산함수</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 어느 방위 산업체가 생산하는 장갑차의 한 달 생산량 <i>Q</i>(대)는 투입 노동량 <i>L</i>(일)에 대하여 <span class="dk-nw"><i>Q</i> = 3<span class="dk-sqrt">√<span>2<i>L</i></span></span></span>인 관계에 있다고 한다. 장갑차 12대를 생산하려면 며칠(일)이 걸리는지 구하시오.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">비용함수</h2>
              <p class="dk-sub">비용 요소</p>
              <ul class="dk-list dk-list--plain">
                <li class="dk-term"><span class="dk-term-k">(1) <span class="blank-answer dk-w4" data-order="1">비용요소</span> :</span><span class="dk-term-v">생산의 과정에서 드는 비용</span></li>
              </ul>
              <div class="dk-table dk-table--2 dk-costs">
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w3" data-order="2">고정</span> 비용</p>
                  <div class="dk-td dk-def"><span><em>생산량에 관계없이</em><br>고정적으로 투입되는 비용</span></div>
                  <div class="dk-td dk-cost-ex"><span class="blank-answer dk-w3" data-order="4">임대료</span><span class="blank-answer dk-w3" data-order="5">렌탈비</span><span class="blank-answer dk-w4" data-order="6">대출상환</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th"><span class="blank-answer dk-w3" data-order="3">가변</span> 비용</p>
                  <div class="dk-td dk-def"><span><em>생산량에 따라</em> 변하는 비용</span></div>
                  <div class="dk-td dk-cost-ex"><span class="blank-answer dk-w3" data-order="7"><em>인건비</em></span><span class="blank-answer dk-w4" data-order="8">결제 수수료</span><span class="blank-answer dk-w3" data-order="9">로열티</span></div>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">비용함수</h2>
              <p class="dk-sub">비용함수</p>
              <div class="dk-fn">
                <div class="dk-fn-l">
                  <ul class="dk-list dk-list--plain dk-fn-list">
                    <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="1">총비용</span> :</span><span class="dk-term-v"><span class="blank-answer dk-w4" data-order="2">고정 비용</span> + <span class="dk-anchor"><span class="blank-answer dk-w4" data-order="3">가변 비용</span><span class="blank-answer dk-anno dk-anno--up" data-order="4">‘인건비’만 생각함</span></span></span></li>
                    <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="5">비용함수</span> :</span><span class="dk-term-v">생산량과 총비용의 관계 함수</span></li>
                  </ul>
                  <p class="dk-fn-h">● 비용함수의 그래프</p>
                  <ul class="dk-fn-axes">
                    <li>가로축 : <span class="blank-answer dk-w4" data-order="6">생산량(<i>Q</i>)</span></li>
                    <li>세로축 : <span class="blank-answer dk-w4" data-order="7">총비용(<i>C</i>)</span></li>
                  </ul>
                </div>
                <div class="dk-graph" aria-hidden="true">
                  <svg viewBox="0 0 100 100"><path class="dk-axis" d="M8 92 H96 M8 92 V4"/><path class="dk-axis-head" d="M93 89.5 L97 92 L93 94.5 Z M5.5 7 L8 3 L10.5 7 Z"/></svg>
                  <span class="blank-answer dk-glabel dk-glabel--x" data-order="8"><i>Q</i></span>
                  <span class="blank-answer dk-glabel dk-glabel--y" data-order="9"><i>C</i></span>
                  <span class="blank-answer dk-gcurve" data-order="10"><svg viewBox="0 0 100 100"><path d="M14 84 L92 12"/></svg></span>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">비용함수</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 다음은 ○○구에서 프렌차이즈 카페를 운영하고 있는 A씨의 한 달 동안 비용을 정리한 내역이다.</p>
              </div>
              <table class="dk-ptable dk-ptable--cost">
                <thead><tr><th>매장 임대료</th><th>인건비<br>(알바 1명)</th><th>프렌차이즈<br>로열티</th><th>원두·우유 등<br>재료비</th><th>일회용 컵 등<br>소모품비</th><th>카드 결제<br>수수료</th><th>포스기<br>렌탈비</th></tr></thead>
                <tbody><tr><td>250</td><td>150</td><td>300</td><td>440</td><td>80</td><td>80</td><td>20</td></tr></tbody>
              </table>
              <p class="dk-probnote">고정 비용과 가변 비용을 각각 분류하시오. (단, 세금은 고려하지 않는다.)</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">비용함수</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 카페를 운영하는 Y씨는 아메리카노 생산량 <i>Q</i>(잔)에 대한 비용함수가</p>
                <p class="dk-pformula"><i>c</i>(<i>Q</i>) = 100 + 600<i>Q</i> (원)</p>
                <p class="dk-plain">이라고 한다. 이때 다음 물음에 답하시오.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },


          {
            type: 'video',
            label: '은퇴후 치킨집',
            url: 'https://www.youtube.com/embed/jJgXq5gHOhc'
          }
        ]
      },

      {
        title: '수요함수와 공급함수',
        slides: [
          // ---- 14차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 사진은 그림 글자로 대신) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">14차시</p>
                <p class="dk-cover-title">수요함수와 공급함수</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-foods"><div class="dk-food"><p class="dk-food-n">냉면</p><p class="dk-food-i">🍜</p><p class="dk-food-p">12,692원</p></div><div class="dk-food"><p class="dk-food-n">비빔밥</p><p class="dk-food-i">🍲</p><p class="dk-food-p">11,769원</p></div><div class="dk-food"><p class="dk-food-n">김치찌개 백반</p><p class="dk-food-i">🥘</p><p class="dk-food-p">8,654원</p></div><div class="dk-food"><p class="dk-food-n">삼겹살</p><p class="dk-food-i">🥓</p><p class="dk-food-p">21,321원</p></div><div class="dk-food"><p class="dk-food-n">자장면</p><p class="dk-food-i">🍝</p><p class="dk-food-p">7,654원</p></div><div class="dk-food"><p class="dk-food-n">삼계탕</p><p class="dk-food-i">🍗</p><p class="dk-food-p">18,192원</p></div><div class="dk-food"><p class="dk-food-n">칼국수</p><p class="dk-food-i">🍜</p><p class="dk-food-p">10,038원</p></div><div class="dk-food"><p class="dk-food-n">김밥</p><p class="dk-food-i">🍙</p><p class="dk-food-p">3,869원</p></div></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-pics dk-pics--solo"><span>🥬</span></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-pics dk-pics--solo"><span>🏨</span></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-news">
                <p class="dk-news-t">역대 서울 아파트값 연속 상승 기록</p>
                <p class="dk-news-src">자료: 한국부동산원</p>
                <p class="dk-news-row">• 2025년 2월 첫째주 ~ 2026년 9월 첫째주 <span>83주 연속</span> <b>누적 상승률 17%</b></p>
                <p class="dk-news-hl">→ 설·추석 기간 합산 시 86주 연속</p>
                <p class="dk-news-row">• 2020년 6월 둘째주 ~ 2022년 1월 셋째주 <span>85주 연속</span> <b>누적 상승률 7.7%</b></p>
                <p class="dk-news-cap">특히 이 시기 동안 누적 상승률은 17%에 달해<br>지난 2020년부터 2022년까지의 상승률 7.7%를 크게 웃돌았습니다.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>수요함수</li>
                <li><span>02</span>공급함수</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">수요함수</h2>
              <p class="dk-sub">수요함수와 수요곡선</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="1">수요함수</span> :</span><span class="dk-term-v">상품의 가격과 일정 기간의 수요량 사이의 관계를 나타내는 함수</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="2">수요곡선</span> :</span><span class="dk-term-v">수요함수를 그래프로 나타낸 것</span></li>
              </ul>
<div class="dk-fn dk-fn--low">
                <div class="dk-fn-l">
                  <ul class="dk-fn-axes">
                    <li>가로축 : <span class="blank-answer dk-w4" data-order="3">수요량</span></li>
                    <li>세로축 : <span class="blank-answer dk-w4" data-order="4">가격</span></li>
                  </ul>
                </div>
                <div class="dk-graph" aria-hidden="true">
                  <svg viewBox="0 0 100 100"><path class="dk-axis" d="M8 92 H96 M8 92 V4"/><path class="dk-axis-head" d="M93 89.5 L97 92 L93 94.5 Z M5.5 7 L8 3 L10.5 7 Z"/></svg>
                  <span class="blank-answer dk-glabel dk-glabel--x" data-order="5"><i>Q</i></span>
                  <span class="blank-answer dk-glabel dk-glabel--y" data-order="6"><i>P</i></span>
                  <span class="blank-answer dk-gcurve" data-order="7"><svg viewBox="0 0 100 100"><path d="M20 12 L96 80"/></svg></span>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">수요함수</h2>
              <p class="dk-sub"><span class="dk-red">수요량</span>의 변동</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">수요량의 변동</span> :</span><span class="dk-term-v"><b class="dk-red">제품 가격</b>의 변동에 따라 수요량이 변하는 것</span></li>
              </ul>
<div class="dk-fn dk-fn--chg">
                <div class="dk-fn-l">
                  <p class="dk-fn-h">● 특징</p>
                  <ul class="dk-fn-axes">
                    <li><span class="blank-answer dk-w6">제품 가격 하락</span> → 수요량 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">제품 가격 상승</span> → 수요량 <b class="dk-blue">감소 ▼</b></li>
                    <li>그래프 위에서 점의 위치 변화</li>
                  </ul>
                </div>
                <div class="dk-sgraph" aria-hidden="true"><svg viewBox="0 0 120 100"><path class="g-ax" d="M14 88 H114 M14 88 V5"/><path class="g-head" d="M111 86 L115 88 L111 90 Z M12 8 L14 4 L16 8 Z"/><text class="g-v" x="5" y="8">P</text><text class="g-v" x="112" y="98">Q</text><text class="g-o" x="7" y="96">O</text><line class="g-line" x1="28" y1="22" x2="80" y2="80"/><path class="g-dash" d="M14 30.7 H35.8 M35.8 30.7 V88"/><path class="g-dash" d="M14 48.1 H51.4 M51.4 48.1 V88"/><path class="g-dash" d="M14 65.5 H67 M67 65.5 V88"/><circle cx="35.8" cy="30.7" r="1.3" fill="#2563EB"/><circle cx="51.4" cy="48.1" r="1.3" fill="#222"/><circle cx="67" cy="65.5" r="1.3" fill="#E03131"/><text class="g-v" x="3" y="32"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="3" y="50"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="3" y="67"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="33" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="49" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="64.5" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-k" x="30" y="15" fill="#222" text-anchor="start"><tspan x="30" dy="0">수요곡선</tspan></text><line x1="52" y1="40" x2="44.5" y2="31.6" stroke="#2563EB" stroke-width=".7"/><polygon points="43.0,30.0 45.3,30.9 43.7,32.4" fill="#2563EB"/><text class="g-k" x="54" y="31" fill="#2563EB" text-anchor="start"><tspan x="54" dy="0">수요량</tspan><tspan x="54" dy="5">감소</tspan></text><line x1="58" y1="50" x2="64.6" y2="58.3" stroke="#E03131" stroke-width=".7"/><polygon points="66.0,60.0 63.8,59.0 65.5,57.6" fill="#E03131"/><text class="g-k" x="70" y="52" fill="#E03131" text-anchor="start"><tspan x="70" dy="0">수요량</tspan><tspan x="70" dy="5">증가</tspan></text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">수요함수</h2>
              <p class="dk-sub"><span class="dk-red">수요</span>의 변동</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">수요의 변동</span> :</span><span class="dk-term-v"><b class="dk-red">제품 가격 외의 요인</b>에 따라 <b class="dk-red">모든 가격에서 수요량이 변하는 것</b></span></li>
              </ul>
<div class="dk-fn dk-fn--chg">
                <div class="dk-fn-l">
                  <p class="dk-fn-h">● 특징</p>
                  <ul class="dk-fn-axes">
                    <li><span class="blank-answer dk-w6">대체재 가격 상승</span> → 수요 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">보완재 가격 하락</span> → 수요 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">대체재 가격 하락</span> → 수요 <b class="dk-blue">감소 ▼</b></li>
                    <li><span class="blank-answer dk-w6">보완재 가격 상승</span> → 수요 <b class="dk-blue">감소 ▼</b></li>
                    <li>그래프 자체가 평행이동</li>
                  </ul>
                </div>
                <div class="dk-sgraph" aria-hidden="true"><svg viewBox="0 0 120 100"><path class="g-ax" d="M14 88 H114 M14 88 V5"/><path class="g-head" d="M111 86 L115 88 L111 90 Z M12 8 L14 4 L16 8 Z"/><text class="g-v" x="5" y="8">P</text><text class="g-v" x="112" y="98">Q</text><text class="g-o" x="7" y="96">O</text><line class="g-line" x1="22" y1="18" x2="62" y2="85" stroke="#2563EB"/><line class="g-line" x1="38" y1="18" x2="78" y2="85"/><line class="g-line" x1="54" y1="18" x2="94" y2="85" stroke="#16A34A"/><path class="g-dash" d="M14 55 H76 M44.1 55 V88 M60.1 55 V88 M76.1 55 V88"/><text class="g-v" x="3" y="57"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="41.5" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="57.5" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="73.5" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-k" x="38" y="9" fill="#222" text-anchor="middle"><tspan x="38" dy="0">수요</tspan><tspan x="38" dy="5">곡선</tspan></text><line x1="59" y1="50" x2="48.2" y2="50.0" stroke="#2563EB" stroke-width=".7"/><polygon points="46.0,50.0 48.2,48.9 48.2,51.1" fill="#2563EB"/><text class="g-k" x="47" y="37" fill="#2563EB" text-anchor="start"><tspan x="47" dy="0">수요</tspan><tspan x="47" dy="5">감소</tspan></text><line x1="61" y1="50" x2="71.8" y2="50.0" stroke="#16A34A" stroke-width=".7"/><polygon points="74.0,50.0 71.8,51.1 71.8,48.9" fill="#16A34A"/><text class="g-k" x="63" y="37" fill="#16A34A" text-anchor="start"><tspan x="63" dy="0">수요</tspan><tspan x="63" dy="5">증가</tspan></text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">수요함수</h2>
              <p class="dk-sub">수요 vs 수요량 비교하기</p>
              <p class="dk-oxq">다음 중 옳은 문장을 O, 틀린 문장은 X 표시하시오.</p>
              <ul class="dk-list dk-list--plain dk-list--oxn">
                <li>1. 가격이 상승하면 수요량이 감소한다. <span class="blank-answer dk-ox">O</span></li>
                <li>2. 가격이 상승하면 수요가 감소한다. <span class="blank-answer dk-ox">X</span></li>
                <li>3. 수요량이 증가하면 가격이 상승한다. <span class="blank-answer dk-ox">X</span></li>
                <li>4. 수요가 증가하면 가격이 상승한다. <span class="blank-answer dk-ox">O</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">공급함수</h2>
              <p class="dk-sub">공급함수와 공급곡선</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="1">공급함수</span> :</span><span class="dk-term-v">상품의 가격과 일정 기간의 공급량 사이의 관계를 나타내는 함수</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="2">공급곡선</span> :</span><span class="dk-term-v">공급함수를 그래프로 나타낸 것</span></li>
              </ul>
<div class="dk-fn dk-fn--low">
                <div class="dk-fn-l">
                  <ul class="dk-fn-axes">
                    <li>가로축 : <span class="blank-answer dk-w4" data-order="3">공급량</span></li>
                    <li>세로축 : <span class="blank-answer dk-w4" data-order="4">가격</span></li>
                  </ul>
                </div>
                <div class="dk-graph" aria-hidden="true">
                  <svg viewBox="0 0 100 100"><path class="dk-axis" d="M8 92 H96 M8 92 V4"/><path class="dk-axis-head" d="M93 89.5 L97 92 L93 94.5 Z M5.5 7 L8 3 L10.5 7 Z"/></svg>
                  <span class="blank-answer dk-glabel dk-glabel--x" data-order="5"><i>Q</i></span>
                  <span class="blank-answer dk-glabel dk-glabel--y" data-order="6"><i>P</i></span>
                  <span class="blank-answer dk-gcurve" data-order="7"><svg viewBox="0 0 100 100"><path d="M20 82 L96 14"/></svg></span>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">공급함수</h2>
              <p class="dk-sub"><span class="dk-red">공급량</span>의 변동</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">공급량의 변동</span> :</span><span class="dk-term-v"><b class="dk-red">제품 가격</b>의 변동에 따라 공급량이 변하는 것</span></li>
              </ul>
<div class="dk-fn dk-fn--chg">
                <div class="dk-fn-l">
                  <p class="dk-fn-h">● 특징</p>
                  <ul class="dk-fn-axes">
                    <li><span class="blank-answer dk-w6">제품 가격 상승</span> → 공급량 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">제품 가격 하락</span> → 공급량 <b class="dk-blue">감소 ▼</b></li>
                    <li>그래프 위에서 점의 위치 변화</li>
                  </ul>
                </div>
                <div class="dk-sgraph" aria-hidden="true"><svg viewBox="0 0 120 100"><path class="g-ax" d="M14 88 H114 M14 88 V5"/><path class="g-head" d="M111 86 L115 88 L111 90 Z M12 8 L14 4 L16 8 Z"/><text class="g-v" x="5" y="8">P</text><text class="g-v" x="112" y="98">Q</text><text class="g-o" x="7" y="96">O</text><line class="g-line" x1="28" y1="82" x2="82" y2="20"/><path class="g-dash" d="M14 64 H43.7 M43.7 64 V88"/><path class="g-dash" d="M14 48 H57.7 M57.7 48 V88"/><path class="g-dash" d="M14 31 H72.5 M72.5 31 V88"/><circle cx="43.7" cy="64" r="1.3" fill="#16A34A"/><circle cx="57.7" cy="48" r="1.3" fill="#222"/><circle cx="72.5" cy="31" r="1.3" fill="#E03131"/><text class="g-v" x="3" y="33"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="3" y="50"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="3" y="66"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="41" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="55" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="70" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-k" x="74" y="15" fill="#222" text-anchor="start"><tspan x="74" dy="0">공급곡선</tspan></text><line x1="62" y1="42" x2="68.5" y2="34.6" stroke="#E03131" stroke-width=".7"/><polygon points="70.0,33.0 69.4,35.4 67.7,33.9" fill="#E03131"/><text class="g-k" x="46" y="26" fill="#E03131" text-anchor="start"><tspan x="46" dy="0">공급량</tspan><tspan x="46" dy="5">증가</tspan></text><line x1="53" y1="54" x2="47.4" y2="60.3" stroke="#16A34A" stroke-width=".7"/><polygon points="46.0,62.0 46.6,59.6 48.3,61.1" fill="#16A34A"/><text class="g-k" x="28" y="46" fill="#16A34A" text-anchor="start"><tspan x="28" dy="0">공급량</tspan><tspan x="28" dy="5">감소</tspan></text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">공급함수</h2>
              <p class="dk-sub"><span class="dk-red">공급</span>의 변동</p>
                            <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6">공급의 변동</span> :</span><span class="dk-term-v"><b class="dk-red">제품 가격 외의 요인</b>에 따라 <b class="dk-red">모든 가격에서 공급량이 변하는 것</b></span></li>
              </ul>
<div class="dk-fn dk-fn--chg">
                <div class="dk-fn-l">
                  <p class="dk-fn-h">● 특징</p>
                  <ul class="dk-fn-axes">
                    <li><span class="blank-answer dk-w6">원자재 가격 감소</span> → 공급 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">세금 감소</span> → 공급 <b class="dk-red">증가 ▲</b></li>
                    <li><span class="blank-answer dk-w6">원자재 가격 증가</span> → 공급 <b class="dk-blue">감소 ▼</b></li>
                    <li><span class="blank-answer dk-w6">세금 증가</span> → 공급 <b class="dk-blue">감소 ▼</b></li>
                    <li>그래프 자체가 평행이동</li>
                  </ul>
                </div>
                <div class="dk-sgraph" aria-hidden="true"><svg viewBox="0 0 120 100"><path class="g-ax" d="M14 88 H114 M14 88 V5"/><path class="g-head" d="M111 86 L115 88 L111 90 Z M12 8 L14 4 L16 8 Z"/><text class="g-v" x="5" y="8">P</text><text class="g-v" x="112" y="98">Q</text><text class="g-o" x="7" y="96">O</text><line class="g-line" x1="20" y1="80" x2="64" y2="20" stroke="#E03131"/><line class="g-line" x1="36" y1="80" x2="80" y2="20"/><line class="g-line" x1="52" y1="80" x2="96" y2="20" stroke="#16A34A"/><path class="g-dash" d="M14 52 H76 M40.5 52 V88 M56.5 52 V88 M72.5 52 V88"/><text class="g-v" x="3" y="54"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="38" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="54" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="70" y="97"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-k" x="84" y="14" fill="#222" text-anchor="middle"><tspan x="84" dy="0">공급곡선</tspan></text><line x1="55" y1="47" x2="45.2" y2="47.0" stroke="#E03131" stroke-width=".7"/><polygon points="43.0,47.0 45.2,45.9 45.2,48.1" fill="#E03131"/><text class="g-k" x="44" y="34" fill="#E03131" text-anchor="start"><tspan x="44" dy="0">공급</tspan><tspan x="44" dy="5">감소</tspan></text><line x1="58" y1="47" x2="67.8" y2="47.0" stroke="#16A34A" stroke-width=".7"/><polygon points="70.0,47.0 67.8,48.1 67.8,45.9" fill="#16A34A"/><text class="g-k" x="66" y="34" fill="#16A34A" text-anchor="start"><tspan x="66" dy="0">공급</tspan><tspan x="66" dy="5">증가</tspan></text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">공급함수</h2>
              <p class="dk-sub">공급 vs 공급량 비교하기</p>
              <p class="dk-oxq">다음 중 옳은 문장을 O, 틀린 문장은 X 표시하시오.</p>
              <ul class="dk-list dk-list--plain dk-list--oxn">
                <li>1. 가격이 상승하면 공급량이 증가한다. <span class="blank-answer dk-ox">O</span></li>
                <li>2. 가격이 상승하면 공급이 증가한다. <span class="blank-answer dk-ox">X</span></li>
                <li>3. 공급량이 증가하면 가격이 감소한다. <span class="blank-answer dk-ox">X</span></li>
                <li>4. 공급이 증가하면 가격이 감소한다. <span class="blank-answer dk-ox">O</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },


          {
            type: 'video',
            label: '공급량 조절',
            url: 'https://www.youtube.com/embed/cwjgGi-dSeg'
          }
        ]
      },

      {
        title: '효용함수',
        slides: [
          // ---- 15차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 사진은 그림 글자로 대신) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">15차시</p>
                <p class="dk-cover-title">효용함수</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <div class="dk-pics dk-pics--solo"><span>🍬</span></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>효용함수</li>
                <li><span>02</span>한계효용</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">효용함수</h2>
              <p class="dk-sub">효용</p>
              <ul class="dk-list dk-list--plain">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">효용</span> :</span><span class="dk-term-v">상품을 소비함으로써 느끼는 주관적인 만족감</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4">총효용</span> :</span><span class="dk-term-v">일정 기간 동안 일정량의 상품을 소비함으로써 얻는 효용의 총량</span></li>
              </ul>
              <div class="dk-survey" aria-hidden="true">
                <p>저희 제품에 대한 경험을 어떻게 평가하시겠습니까?</p>
                <ul><li>매우 만족함</li><li>불만족함</li><li>만족함</li><li>매우 불만족함</li><li>만족하지도<br>불만족하지도 않음</li></ul>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">효용함수</h2>
              <p class="dk-sub">효용함수의 그래프</p>
              <ul class="dk-list dk-list--plain dk-fn-list">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="1">효용함수</span> :</span><span class="dk-term-v">상품 소비량과 총효용의 관계를 나타내는 함수</span></li>
              </ul>
              <div class="dk-fn dk-fn--low">
                <div class="dk-fn-l">
                  <p class="dk-fn-h">● 효용함수의 그래프</p>
                  <ul class="dk-fn-axes">
                    <li>가로축 : <span class="blank-answer dk-w4" data-order="2">상품 소비량</span></li>
                    <li>세로축 : <span class="blank-answer dk-w4" data-order="3">총효용</span></li>
                  </ul>
                </div>
                <div class="dk-graph" aria-hidden="true">
                  <svg viewBox="0 0 100 100"><path class="dk-axis" d="M8 92 H96 M8 92 V4"/><path class="dk-axis-head" d="M93 89.5 L97 92 L93 94.5 Z M5.5 7 L8 3 L10.5 7 Z"/></svg>
                  <span class="blank-answer dk-glabel dk-glabel--x" data-order="4"><i>Q</i></span>
                  <span class="blank-answer dk-glabel dk-glabel--y" data-order="5"><i>U</i></span>
                  <span class="blank-answer dk-gcurve" data-order="6"><svg viewBox="0 0 100 100"><path d="M20 76 C30 40 40 14 52 14 C64 14 74 40 82 74"/></svg></span>
                </div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">한계효용</h2>
              <p class="dk-sub">한계효용의 뜻</p>
              <ul class="dk-list dk-list--plain dk-list--mu">
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="1">한계효용</span> :</span><span class="dk-term-v">상품 소비량이 한 단위 증가할 때 총효용이 얼마만큼 증가하는지</span></li>
                <li>상품 소비량 <i>Q</i> 일 때의 한계효용 : <span class="blank-answer dk-mu" data-order="2"><i>u</i>(<i>Q</i>) − <i>u</i>(<i>Q</i> − 1)</span></li>
                <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w6" data-order="3">한계효용 체감의 법칙</span> :</span><span class="dk-term-v">상품 소비량이 1단위 증가할수록 한계효용은 체감</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '균형가격의 결정',
        slides: [
          // ---- 16차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 공급곡선은 주황 대신 초록) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">16차시</p>
                <p class="dk-cover-title">균형가격의 결정</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>균형가격과 균형거래량</li>
                <li><span>02</span>초과수요와 초과공급</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격과 균형거래량</h2>
              <p class="dk-sub">균형</p>
              <p class="dk-para dk-para--eq">상반된 힘이 서로 상쇄되어 새로운 교란 요인이 없는 한<br><b class="dk-red">현재 상태를 유지하려는 경향</b>이 있을 때 그 상태를 의미</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격과 균형거래량</h2>
              <p class="dk-sub">균형가격과 균형거래량의 뜻</p>
              <p class="dk-eqline">수요함수 <i>Q</i>=<i>d</i>(<i>P</i>), 공급함수 <i>Q</i>=<i>s</i>(<i>P</i>)에 대해 <span class="blank-answer dk-w6 dk-mu" data-order="1"><i>d</i>(<i>P</i>) = <i>s</i>(<i>P</i>)</span>이면, 균형을 이루었다 함.</p>
              <div class="dk-fn dk-fn--eq">
                <ul class="dk-list dk-list--plain dk-fn-list">
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="2">균형점</span> :</span><span class="dk-term-v">수요곡선과 공급곡선이 만나는 점</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="3">균형가격</span> :</span><span class="dk-term-v">균형을 이루었을 때의 가격</span></li>
                  <li class="dk-term"><span class="dk-term-k"><span class="blank-answer dk-w4" data-order="4">균형거래량</span> :</span><span class="dk-term-v">균형을 이루었을 때의 거래량<br>(수요량=공급량)</span></li>
                </ul>
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 100"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="7.0" y="96.0" text-anchor="middle">O</text><line class="g-line" x1="24" y1="12" x2="100" y2="84" stroke="#2563EB"/><line class="g-line" x1="20" y1="84" x2="104" y2="10" stroke="#16A34A"/><text class="g-v" x="9.0" y="8.0" text-anchor="middle">P</text><text class="g-v" x="122.0" y="97.0" text-anchor="middle">Q</text><text class="g-v2" x="33.0" y="9.0" text-anchor="middle">Q=d(P)</text><text class="g-v2" x="100.0" y="7.0" text-anchor="middle">Q=s(P)</text><path class="g-dash" d="M16 47.5 H61.5 M61.5 47.5 V88"/><circle cx="61.5" cy="47.5" r="1.5" fill="#E03131"/></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격과 균형거래량</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 다음은 어느 편의점에서 판매하는 삼각김밥의 가격에 따른 하루 수요량과 공급량을 조사하여 나타낸 표이다.</p>
              </div>
              <table class="dk-ptable dk-ptable--eq">
                <tbody>
                  <tr><th>가격(원)</th><td>800</td><td>900</td><td>1,000</td><td>1,100</td><td>1,200</td></tr>
                  <tr><th>수요량(개)</th><td>140</td><td>120</td><td>100</td><td>80</td><td>60</td></tr>
                  <tr><th>공급량(개)</th><td>60</td><td>80</td><td>100</td><td>120</td><td>140</td></tr>
                </tbody>
              </table>
              <p class="dk-probnote">이 삼각김밥의 균형가격과 균형거래량을 각각 구하시오.</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격과 균형거래량</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 어느 카페에서 판매하는 아이스 아메리카노 한 잔의 가격 <i>P</i>(원)에 대한 수요함수와 공급함수가 각각</p>
                <p class="dk-pformula"><i>d</i>(<i>P</i>) = −<i>P</i> + 5,000,&nbsp;&nbsp; <i>s</i>(<i>P</i>) = 2<i>P</i> − 1,000</p>
                <p class="dk-plain">이라고 한다. 이 아이스 아메리카노의 균형가격과 균형거래량을 각각 구하시오.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격과 균형거래량</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 3]</b> 어느 서점에서 판매하는 베스트셀러 도서 한 권의 균형가격은 15,000원이고 균형거래량은 800권이라고 한다. 이 도서의 가격 <i>P</i>원에 대한 수요함수와 공급함수가 각각 다음과 같을 때,</p>
                <p class="dk-pformula"><i>d</i>(<i>P</i>) = −<span class="dk-mfrac"><span>1</span><span>10</span></span><i>P</i> + <i>a</i>,&nbsp;&nbsp; <i>s</i>(<i>P</i>) = <span class="dk-mfrac"><span>1</span><span>20</span></span><i>P</i> + <i>b</i></p>
                <p class="dk-plain">상수 <i>a</i>, <i>b</i>의 값을 각각 구하시오.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">초과수요와 초과공급</h2>
              <p class="dk-sub">초과수요</p>
              <div class="dk-excess">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 100"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="7.0" y="96.0" text-anchor="middle">O</text><line class="g-line" x1="24" y1="12" x2="100" y2="84" stroke="#2563EB"/><line class="g-line" x1="20" y1="84" x2="104" y2="10" stroke="#16A34A"/><text class="g-v" x="9.0" y="7.0" text-anchor="middle"><tspan class="g-v">P</tspan></text><text class="g-k2" x="8.0" y="13.0" text-anchor="middle">(가격)</text><text class="g-v" x="118.0" y="97.0" text-anchor="middle"><tspan class="g-v">Q</tspan><tspan class="g-k2">(수량)</tspan></text><text class="g-v" x="30.0" y="12.0" text-anchor="middle">d</text><text class="g-v" x="102.0" y="10.0" text-anchor="middle">s</text><path class="g-dash" d="M16 47.5 H61.5 M61.5 47.5 V88 M16 61.5 H45.6 M45.6 61.5 V88 M76.2 61.5 V88"/><line x1="47.8" y1="61.5" x2="74.0" y2="61.5" stroke="#E03131" stroke-width="0.7"/><polygon points="76.2,61.5 74.0,62.6 74.0,60.4" fill="#E03131"/><polygon points="45.6,61.5 47.8,60.4 47.8,62.6" fill="#E03131"/><text class="g-k2 g-kb" x="60.9" y="67.0" text-anchor="middle">초과 수요</text><line x1="61.5" y1="60.5" x2="61.5" y2="52.2" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="61.5,50.0 62.6,52.2 60.4,52.2" fill="#1E3A8A"/><line x1="53.5" y1="55.5" x2="56.6" y2="52.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="58.3,51.0 57.4,53.3 55.9,51.7" fill="#1E3A8A"/><line x1="69.5" y1="55.5" x2="66.3" y2="52.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="64.7,51.0 67.0,51.7 65.5,53.3" fill="#1E3A8A"/><text class="g-v" x="11.0" y="49.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="63.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-o" x="61.5" y="44.5" text-anchor="middle">E</text><circle cx="61.5" cy="47.5" r="1.5" fill="#E03131"/><text class="g-v" x="45.6" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="61.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="76.2" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text></svg></div>
                <div class="dk-flow2">
                  <p>제품가격 <span class="blank-answer dk-w2 dk-cmp">&lt;</span> 균형가격</p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>수요량 <span class="blank-answer dk-w2 dk-cmp">&gt;</span> 공급량</p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>제품가격 <span class="blank-answer dk-w3">상승</span></p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>수요량 <span class="blank-answer dk-w3">감소</span>, 공급량 <span class="blank-answer dk-w3">증가</span></p>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">초과수요와 초과공급</h2>
              <p class="dk-sub">초과공급</p>
              <div class="dk-excess">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 100"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="7.0" y="96.0" text-anchor="middle">O</text><line class="g-line" x1="24" y1="12" x2="100" y2="84" stroke="#2563EB"/><line class="g-line" x1="20" y1="84" x2="104" y2="10" stroke="#16A34A"/><text class="g-v" x="9.0" y="7.0" text-anchor="middle"><tspan class="g-v">P</tspan></text><text class="g-k2" x="8.0" y="13.0" text-anchor="middle">(가격)</text><text class="g-v" x="118.0" y="97.0" text-anchor="middle"><tspan class="g-v">Q</tspan><tspan class="g-k2">(수량)</tspan></text><text class="g-v" x="30.0" y="12.0" text-anchor="middle">d</text><text class="g-v" x="102.0" y="10.0" text-anchor="middle">s</text><path class="g-dash" d="M16 47.5 H61.5 M61.5 47.5 V88 M16 33.5 H46.7 M46.7 33.5 V88 M77.3 33.5 V88"/><line x1="48.9" y1="33.5" x2="75.1" y2="33.5" stroke="#E03131" stroke-width="0.7"/><polygon points="77.3,33.5 75.1,34.6 75.1,32.4" fill="#E03131"/><polygon points="46.7,33.5 48.9,32.4 48.9,34.6" fill="#E03131"/><text class="g-k2 g-kb" x="62.0" y="31.0" text-anchor="middle">초과 공급</text><line x1="61.5" y1="34.5" x2="61.5" y2="42.8" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="61.5,45.0 60.4,42.8 62.6,42.8" fill="#1E3A8A"/><line x1="53.5" y1="39.5" x2="56.6" y2="42.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="58.3,44.0 55.9,43.3 57.4,41.7" fill="#1E3A8A"/><line x1="69.5" y1="39.5" x2="66.3" y2="42.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="64.7,44.0 65.5,41.7 67.0,43.3" fill="#1E3A8A"/><text class="g-v" x="11.0" y="49.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="35.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-o" x="61.5" y="53.5" text-anchor="middle">E</text><circle cx="61.5" cy="47.5" r="1.5" fill="#E03131"/><text class="g-v" x="46.7" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="61.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="77.3" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text></svg></div>
                <div class="dk-flow2">
                  <p>제품가격 <span class="blank-answer dk-w2 dk-cmp">&gt;</span> 균형가격</p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>수요량 <span class="blank-answer dk-w2 dk-cmp">&lt;</span> 공급량</p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>제품가격 <span class="blank-answer dk-w3">하락</span></p>
                  <p class="dk-flow2-ar">⬇</p>
                  <p>수요량 <span class="blank-answer dk-w3">증가</span>, 공급량 <span class="blank-answer dk-w3">감소</span></p>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">초과수요와 초과공급</h2>
              <p class="dk-sub">초과수요량, 초과공급량</p>
              <div class="dk-excess2">
                <div><div class="dk-sgraph dk-sdgraph dk-sdgraph--sm" aria-hidden="true"><svg viewBox="0 0 130 100"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="7.0" y="96.0" text-anchor="middle">O</text><line class="g-line" x1="24" y1="12" x2="100" y2="84" stroke="#2563EB"/><line class="g-line" x1="20" y1="84" x2="104" y2="10" stroke="#16A34A"/><text class="g-v" x="9.0" y="7.0" text-anchor="middle"><tspan class="g-v">P</tspan></text><text class="g-k2" x="8.0" y="13.0" text-anchor="middle">(가격)</text><text class="g-v" x="118.0" y="97.0" text-anchor="middle"><tspan class="g-v">Q</tspan><tspan class="g-k2">(수량)</tspan></text><text class="g-v" x="30.0" y="12.0" text-anchor="middle">d</text><text class="g-v" x="102.0" y="10.0" text-anchor="middle">s</text><path class="g-dash" d="M16 47.5 H61.5 M61.5 47.5 V88 M16 61.5 H45.6 M45.6 61.5 V88 M76.2 61.5 V88"/><line x1="47.8" y1="61.5" x2="74.0" y2="61.5" stroke="#E03131" stroke-width="0.7"/><polygon points="76.2,61.5 74.0,62.6 74.0,60.4" fill="#E03131"/><polygon points="45.6,61.5 47.8,60.4 47.8,62.6" fill="#E03131"/><text class="g-k2 g-kb" x="60.9" y="67.0" text-anchor="middle">초과 수요</text><line x1="61.5" y1="60.5" x2="61.5" y2="52.2" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="61.5,50.0 62.6,52.2 60.4,52.2" fill="#1E3A8A"/><line x1="53.5" y1="55.5" x2="56.6" y2="52.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="58.3,51.0 57.4,53.3 55.9,51.7" fill="#1E3A8A"/><line x1="69.5" y1="55.5" x2="66.3" y2="52.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="64.7,51.0 67.0,51.7 65.5,53.3" fill="#1E3A8A"/><text class="g-v" x="11.0" y="49.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="63.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-o" x="61.5" y="44.5" text-anchor="middle">E</text><circle cx="61.5" cy="47.5" r="1.5" fill="#E03131"/><text class="g-v" x="45.6" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="61.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="76.2" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text></svg></div><p class="dk-ex-f">(수요량) − (공급량)</p><p><span class="blank-answer dk-w6">초과수요량</span></p></div>
                <div><div class="dk-sgraph dk-sdgraph dk-sdgraph--sm" aria-hidden="true"><svg viewBox="0 0 130 100"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="7.0" y="96.0" text-anchor="middle">O</text><line class="g-line" x1="24" y1="12" x2="100" y2="84" stroke="#2563EB"/><line class="g-line" x1="20" y1="84" x2="104" y2="10" stroke="#16A34A"/><text class="g-v" x="9.0" y="7.0" text-anchor="middle"><tspan class="g-v">P</tspan></text><text class="g-k2" x="8.0" y="13.0" text-anchor="middle">(가격)</text><text class="g-v" x="118.0" y="97.0" text-anchor="middle"><tspan class="g-v">Q</tspan><tspan class="g-k2">(수량)</tspan></text><text class="g-v" x="30.0" y="12.0" text-anchor="middle">d</text><text class="g-v" x="102.0" y="10.0" text-anchor="middle">s</text><path class="g-dash" d="M16 47.5 H61.5 M61.5 47.5 V88 M16 33.5 H46.7 M46.7 33.5 V88 M77.3 33.5 V88"/><line x1="48.9" y1="33.5" x2="75.1" y2="33.5" stroke="#E03131" stroke-width="0.7"/><polygon points="77.3,33.5 75.1,34.6 75.1,32.4" fill="#E03131"/><polygon points="46.7,33.5 48.9,32.4 48.9,34.6" fill="#E03131"/><text class="g-k2 g-kb" x="62.0" y="31.0" text-anchor="middle">초과 공급</text><line x1="61.5" y1="34.5" x2="61.5" y2="42.8" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="61.5,45.0 60.4,42.8 62.6,42.8" fill="#1E3A8A"/><line x1="53.5" y1="39.5" x2="56.6" y2="42.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="58.3,44.0 55.9,43.3 57.4,41.7" fill="#1E3A8A"/><line x1="69.5" y1="39.5" x2="66.3" y2="42.5" stroke="#1E3A8A" stroke-width="0.6"/><polygon points="64.7,44.0 65.5,41.7 67.0,43.3" fill="#1E3A8A"/><text class="g-v" x="11.0" y="49.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="35.0" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-o" x="61.5" y="53.5" text-anchor="middle">E</text><circle cx="61.5" cy="47.5" r="1.5" fill="#E03131"/><text class="g-v" x="46.7" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="61.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="77.3" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text></svg></div><p class="dk-ex-f">(공급량) − (수요량)</p><p><span class="blank-answer dk-w6">초과공급량</span></p></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">초과수요와 초과공급</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset dk-probset--sm">
                <p><b class="dk-qtag">[문제]</b> 어느 놀이공원에서 판매하는 입장권 한 장의 가격 <i>P</i>원에 대한 수요함수와 공급함수가 각각</p>
                <p class="dk-pformula"><i>d</i>(<i>P</i>) = −<span class="dk-mfrac"><span>1</span><span>50</span></span><i>P</i> + 800,&nbsp;&nbsp; <i>s</i>(<i>P</i>) = <span class="dk-mfrac"><span>1</span><span>100</span></span><i>P</i> + 200</p>
                <p class="dk-plain">일 때, 다음 물음에 답하시오.</p>
                <p class="dk-plain">(1) 이 입장권의 균형가격과 균형거래량을 각각 구하시오.</p>
                <p class="dk-plain">(2) 입장권 가격이 15,000원일 때, 초과수요와 초과공급 중 어느 것이 발생하는지 쓰고 그 양을 구하시오.</p>
                <p class="dk-plain">(3) 입장권 가격이 25,000원일 때, 초과수요와 초과공급 중 어느 것이 발생하는지 쓰고 그 양을 구하시오.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },

          {
            type: 'video',
            title: '경매 현장',
            label: '경매 현장',
            url: 'https://www.youtube.com/embed/jhKhSjUWZYw?start=95'
          },
          {
            type: 'video',
            title: '다이아몬드',
            label: '다이아몬드',
            url: 'https://www.youtube.com/embed/9VLVXNnNMZM?start=35'
          }
        ]
      },

      {
        title: '균형가격의 변화',
        slides: [
          // ---- 17차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 그래프 색은 16차시와 같게: 수요 파랑·공급 초록) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">17차시</p>
                <p class="dk-cover-title">균형가격의 변화</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>균형가격 변화 요인</li>
                <li><span>02</span>소득에 따른 수요곡선의 변화</li>
                <li><span>03</span>세금에 따른 공급곡선의 변화</li>
                <li><span>04</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">균형가격 변화 요인</h2>
              <p class="dk-sub">수요의 변동과 공급의 변동</p>
              <ul class="dk-list dk-list--plain">
                <li>(1) <span class="blank-answer dk-w3">수요</span>의 변동 : 수요곡선 그래프가 평행이동</li>
                <li>(2) <span class="blank-answer dk-w3">공급</span>의 변동 : 공급곡선 그래프가 평행이동</li>
              </ul>
              <div class="dk-table dk-table--2 dk-factors">
                <div class="dk-col">
                  <p class="dk-th">수요 변동 요인</p>
                  <div class="dk-td dk-cost-ex"><span class="blank-answer dk-w6"><em>소비자의 소득</em></span><span class="blank-answer dk-w6">소비자의 기호</span><span class="blank-answer dk-w6">대체재 · 보완재 가격</span></div>
                </div>
                <div class="dk-col">
                  <p class="dk-th">공급 변동 요인</p>
                  <div class="dk-td dk-cost-ex"><span class="blank-answer dk-w6"><em>세금의 증감</em></span><span class="blank-answer dk-w6">생산 요소의 가격</span><span class="blank-answer dk-w6">생산 기술의 변화</span><span class="blank-answer dk-w6">공급자수 변화</span></div>
                </div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소득에 따른 수요곡선의 변화</h2>
              <p class="dk-sub">정상재와 열등재</p>
              <ul class="dk-list dk-list--plain">
                <li class="dk-term"><span class="dk-term-k">(1) <span class="blank-answer dk-w4">정상재</span> :</span><span class="dk-term-v">소비자의 소득이 <b class="dk-red">증가(▲)</b>할 때 수요가 <b class="dk-red">증가(▲)</b>하는 재화</span></li>
                <li class="dk-term"><span class="dk-term-k">(2) <span class="blank-answer dk-w4">열등재</span> :</span><span class="dk-term-v">소비자의 소득이 <b class="dk-red">증가(▲)</b>할 때 수요가 <b class="dk-blue">감소(▼)</b>하는 재화</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소득에 따른 수요곡선의 변화</h2>
              <p class="dk-sub">정상재의 경우, 소득에 따른 수요곡선의 변화</p>
              <div class="dk-excess dk-shift">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 103"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="8.0" y="96.0" text-anchor="middle">O</text><text class="g-v" x="9.0" y="9.0" text-anchor="middle">P</text><text class="g-v" x="122.0" y="97.0" text-anchor="middle">Q</text><path class="g-dash" d="M16 50.7 H62.4 V88 M16 40.0 H75.5 V88"/><line class="g-line" x1="28" y1="22" x2="100" y2="82" stroke="#2563EB"/><line class="g-line" x1="24" y1="82" x2="100" y2="20" stroke="#16A34A"/><line class="g-line" x1="54" y1="22" x2="116" y2="73.7" stroke="#2563EB" stroke-dasharray="2.4 1.6"/><circle cx="62.4" cy="50.7" r="1.2" fill="#222"/><circle cx="75.5" cy="40.0" r="1.2" fill="#222"/><text class="g-v g-vb" x="59.8" y="52.2" text-anchor="end"><tspan>E</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v g-vb" x="78.1" y="41.5" text-anchor="start"><tspan>E</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="25.0" y="23.0" text-anchor="middle">d</text><text class="g-v" x="103.0" y="21.0" text-anchor="middle">s</text><text class="g-v" x="51.0" y="23.0" text-anchor="middle"><tspan>d</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="11.0" y="50.2" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="43.5" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="60.4" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="77.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><line x1="5.0" y1="50.7" x2="5.0" y2="42.4" stroke="#E03131" stroke-width="1.1"/><polygon points="5.0,40.0 6.4,42.4 3.6,42.4" fill="#E03131"/><line x1="62.4" y1="100.5" x2="73.1" y2="100.5" stroke="#E03131" stroke-width="1.1"/><polygon points="75.5,100.5 73.1,101.9 73.1,99.1" fill="#E03131"/><line x1="47.8" y1="36.0" x2="64.8" y2="36.0" stroke="#E03131" stroke-width="1.3"/><polygon points="67.8,36.0 64.8,37.8 64.8,34.2" fill="#E03131"/><text class="g-k2 g-kb" x="57.8" y="32.0" text-anchor="middle">소득 증가</text></svg></div>
                <div class="dk-flow2">
                  <p>수요곡선이 <span class="blank-answer dk-w3">오른쪽</span>으로 이동</p>
                  <p class="dk-flow2-ar dk-flow2-ar--big">⬇</p>
                  <p>균형가격 <span class="blank-answer dk-w3">상승</span></p>
                  <p>균형거래량 <span class="blank-answer dk-w3">증가</span></p>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">소득에 따른 수요곡선의 변화</h2>
              <p class="dk-sub">정상재의 경우, 소득에 따른 수요곡선의 변화</p>
              <div class="dk-excess dk-shift">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 103"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="8.0" y="96.0" text-anchor="middle">O</text><text class="g-v" x="9.0" y="9.0" text-anchor="middle">P</text><text class="g-v" x="122.0" y="97.0" text-anchor="middle">Q</text><path class="g-dash" d="M16 50.7 H62.4 V88 M16 61.4 H49.3 V88"/><line class="g-line" x1="28" y1="22" x2="100" y2="82" stroke="#2563EB"/><line class="g-line" x1="24" y1="82" x2="100" y2="20" stroke="#16A34A"/><line class="g-line" x1="21" y1="37.8" x2="74" y2="82" stroke="#2563EB" stroke-dasharray="2.4 1.6"/><circle cx="62.4" cy="50.7" r="1.2" fill="#222"/><circle cx="49.3" cy="61.4" r="1.2" fill="#222"/><text class="g-v g-vb" x="65.0" y="52.2" text-anchor="start"><tspan>E</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v g-vb" x="46.7" y="62.9" text-anchor="end"><tspan>E</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="25.0" y="23.0" text-anchor="middle">d</text><text class="g-v" x="103.0" y="21.0" text-anchor="middle">s</text><text class="g-v" x="18.0" y="38.8" text-anchor="middle"><tspan>d</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="11.0" y="54.2" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="60.9" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="64.4" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="47.3" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><line x1="5.0" y1="50.7" x2="5.0" y2="59.0" stroke="#2563EB" stroke-width="1.1"/><polygon points="5.0,61.4 3.6,59.0 6.4,59.0" fill="#2563EB"/><line x1="62.4" y1="100.5" x2="51.7" y2="100.5" stroke="#2563EB" stroke-width="1.1"/><polygon points="49.3,100.5 51.7,99.1 51.7,101.9" fill="#2563EB"/><line x1="41.8" y1="36.0" x2="24.8" y2="36.0" stroke="#2563EB" stroke-width="1.3"/><polygon points="21.8,36.0 24.8,34.2 24.8,37.8" fill="#2563EB"/><text class="g-k2 g-kb" x="31.8" y="32.0" text-anchor="middle">소득 감소</text></svg></div>
                <div class="dk-flow2">
                  <p>수요곡선이 <span class="blank-answer dk-w3">왼쪽</span>으로 이동</p>
                  <p class="dk-flow2-ar dk-flow2-ar--big">⬇</p>
                  <p>균형가격 <span class="blank-answer dk-w3">하락</span></p>
                  <p>균형거래량 <span class="blank-answer dk-w3">감소</span></p>
                </div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금에 따른 공급곡선의 변화</h2>
              <p class="dk-sub">세금에 따른 공급곡선의 변화</p>
              <div class="dk-excess dk-shift">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 103"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="8.0" y="96.0" text-anchor="middle">O</text><text class="g-v" x="9.0" y="9.0" text-anchor="middle">P</text><text class="g-v" x="122.0" y="97.0" text-anchor="middle">Q</text><path class="g-dash" d="M16 50.7 H62.4 V88 M16 39.9 H49.5 V88"/><line class="g-line" x1="28" y1="22" x2="100" y2="82" stroke="#2563EB"/><line class="g-line" x1="24" y1="82" x2="100" y2="20" stroke="#16A34A"/><line class="g-line" x1="21" y1="63.2" x2="74" y2="20" stroke="#16A34A" stroke-dasharray="2.4 1.6"/><circle cx="62.4" cy="50.7" r="1.2" fill="#222"/><circle cx="49.5" cy="39.9" r="1.2" fill="#222"/><text class="g-v g-vb" x="65.0" y="52.2" text-anchor="start"><tspan>E</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v g-vb" x="46.9" y="41.4" text-anchor="end"><tspan>E</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="25.0" y="23.0" text-anchor="middle">d</text><text class="g-v" x="103.0" y="21.0" text-anchor="middle">s</text><text class="g-v" x="77.0" y="21.0" text-anchor="middle"><tspan>s</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="11.0" y="50.2" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="43.4" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><text class="g-v" x="64.4" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="47.5" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">1</tspan></text><line x1="5.0" y1="50.7" x2="5.0" y2="42.3" stroke="#E03131" stroke-width="1.1"/><polygon points="5.0,39.9 6.4,42.3 3.6,42.3" fill="#E03131"/><line x1="62.4" y1="100.5" x2="51.9" y2="100.5" stroke="#2563EB" stroke-width="1.1"/><polygon points="49.5,100.5 51.9,99.1 51.9,101.9" fill="#2563EB"/><line x1="79.8" y1="34.0" x2="62.8" y2="34.0" stroke="#2563EB" stroke-width="1.3"/><polygon points="59.8,34.0 62.8,32.2 62.8,35.8" fill="#2563EB"/><text class="g-k2 g-kb" x="69.8" y="30.0" text-anchor="middle">세금 증가</text></svg></div>
                <div class="dk-flow2">
                  <p>공급곡선이 <span class="blank-answer dk-w3">왼쪽</span>으로 이동</p>
                  <p class="dk-flow2-ar dk-flow2-ar--big">⬇</p>
                  <p>균형가격 <span class="blank-answer dk-w3">상승</span></p>
                  <p>균형거래량 <span class="blank-answer dk-w3">감소</span></p>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">세금에 따른 공급곡선의 변화</h2>
              <p class="dk-sub">세금에 따른 공급곡선의 변화</p>
              <div class="dk-excess dk-shift">
                <div class="dk-sgraph dk-sdgraph" aria-hidden="true"><svg viewBox="0 0 130 103"><path class="g-ax" d="M16 88 H124 M16 88 V5"/><path class="g-head" d="M121 86 L125 88 L121 90 Z M14 8 L16 4 L18 8 Z"/><text class="g-o" x="8.0" y="96.0" text-anchor="middle">O</text><text class="g-v" x="9.0" y="9.0" text-anchor="middle">P</text><text class="g-v" x="122.0" y="97.0" text-anchor="middle">Q</text><path class="g-dash" d="M16 50.7 H62.4 V88 M16 61.4 H75.3 V88"/><line class="g-line" x1="28" y1="22" x2="100" y2="82" stroke="#2563EB"/><line class="g-line" x1="24" y1="82" x2="100" y2="20" stroke="#16A34A"/><line class="g-line" x1="50" y1="82" x2="116" y2="28.2" stroke="#16A34A" stroke-dasharray="2.4 1.6"/><circle cx="62.4" cy="50.7" r="1.2" fill="#222"/><circle cx="75.3" cy="61.4" r="1.2" fill="#222"/><text class="g-v g-vb" x="59.8" y="52.2" text-anchor="end"><tspan>E</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v g-vb" x="77.9" y="62.9" text-anchor="start"><tspan>E</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="25.0" y="23.0" text-anchor="middle">d</text><text class="g-v" x="103.0" y="21.0" text-anchor="middle">s</text><text class="g-v" x="119.0" y="29.2" text-anchor="middle"><tspan>s</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="11.0" y="54.2" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="11.0" y="60.9" text-anchor="middle"><tspan>P</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><text class="g-v" x="60.4" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">0</tspan></text><text class="g-v" x="77.3" y="96.0" text-anchor="middle"><tspan>Q</tspan><tspan class="g-sub" dy="1.5">2</tspan></text><line x1="5.0" y1="50.7" x2="5.0" y2="59.0" stroke="#2563EB" stroke-width="1.1"/><polygon points="5.0,61.4 3.6,59.0 6.4,59.0" fill="#2563EB"/><line x1="62.4" y1="100.5" x2="72.9" y2="100.5" stroke="#E03131" stroke-width="1.1"/><polygon points="75.3,100.5 72.9,101.9 72.9,99.1" fill="#E03131"/><line x1="85.8" y1="34.0" x2="102.9" y2="34.0" stroke="#E03131" stroke-width="1.3"/><polygon points="105.9,34.0 102.9,35.8 102.9,32.2" fill="#E03131"/><text class="g-k2 g-kb" x="95.9" y="30.0" text-anchor="middle">세금 감소</text></svg></div>
                <div class="dk-flow2">
                  <p>공급곡선이 <span class="blank-answer dk-w3">오른쪽</span>으로 이동</p>
                  <p class="dk-flow2-ar dk-flow2-ar--big">⬇</p>
                  <p>균형가격 <span class="blank-answer dk-w3">하락</span></p>
                  <p>균형거래량 <span class="blank-answer dk-w3">증가</span></p>
                </div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">수요곡선, 공급곡선의 변화</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset dk-probset--sm dk-probset--17">
                <p><b class="dk-qtag">[문제]</b> 어느 시장에 판매되는 친환경 텀블러 한 개의 가격 <i>P</i>원에 대한 수요함수와 공급함수가 각각</p>
                <p class="dk-pformula"><i>d</i><sub>1</sub>(<i>P</i>) = −<span class="dk-mfrac"><span>1</span><span>30</span></span><i>P</i> + 1,000,&nbsp;&nbsp; <i>s</i><sub>1</sub>(<i>P</i>) = <span class="dk-mfrac"><span>1</span><span>60</span></span><i>P</i> + 400</p>
                <p class="dk-plain">이라고 한다. 이때 다음 물음에 답하시오.</p>
                <p class="dk-plain">(1) 균형가격과 균형거래량을 각각 구하시오.</p>
                <p class="dk-plain">(2) 수요함수가 <i>d</i><sub>2</sub>(<i>P</i>) = −<span class="dk-mfrac"><span>1</span><span>30</span></span><i>P</i> + 1,150이 되었을 때, 다음 물음에 답하시오. (단, 공급함수는 <i>s</i><sub>1</sub>(<i>P</i>)로 일정하다.)</p>
                <p class="dk-plain dk-blist"><span>● 수요곡선의 이동 :</span><span>● 균형가격 :</span><span>● 균형거래량 :</span></p>
                <p class="dk-plain">(3) 공급함수가 <i>s</i><sub>2</sub>(<i>P</i>) = <span class="dk-mfrac"><span>1</span><span>60</span></span><i>P</i> + 550이 되었을 때, 다음 물음에 답하시오. (단, 수요함수는 <i>d</i><sub>1</sub>(<i>P</i>)로 일정하다.)</p>
                <p class="dk-plain dk-blist"><span>● 공급곡선의 이동 :</span><span>● 균형가격 :</span><span>● 균형거래량 :</span></p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '부등식의 영역과 최대 최소 문제 1',
        slides: [
          // ---- 18차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 그래프·입체 그림은 SVG로 다시 그림) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">18차시</p>
                <p class="dk-cover-title">부등식의 영역과<br>최대 최소의 문제 1</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>부등식의 영역</li>
                <li><span>02</span>연립부등식의 영역</li>
                <li><span>03</span>이변수함수와 최적화</li>
                <li><span>04</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역</h2>
              <p class="dk-sub">부등식의 영역을 좌표평면에 나타내는 방법</p>
              <div class="dk-ineqs">
                <div><p class="dk-ineq-h"><i>y</i> &gt; <i>f</i>(<i>x</i>)</p><span class="blank-answer dk-ineq" data-order="1"><svg viewBox="0 0 100 100"><defs><clipPath id="ic1a"><rect x="7" y="8" width="86" height="84"/></clipPath></defs><g clip-path="url(#ic1a)"><path d="M7 8 L7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6 L93 8 Z" fill="#DCEFE2" stroke="none"/><path d="M7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6" fill="none" stroke="#15803D" stroke-width="1.4" stroke-dasharray="3 2"/></g><path d="M7 50 H95 M50 92 V6" stroke="#222" stroke-width=".8" fill="none"/><path d="M92 48 L96 50 L92 52 Z M48 9 L50 5 L52 9 Z" fill="#222"/><text x="94" y="57" class="g-iv">x</text><text x="54" y="9" class="g-iv">y</text><text x="44" y="57" class="g-io">O</text></svg></span></div>
                <div><p class="dk-ineq-h"><i>y</i> ≥ <i>f</i>(<i>x</i>)</p><span class="blank-answer dk-ineq" data-order="2"><svg viewBox="0 0 100 100"><defs><clipPath id="ic1b"><rect x="7" y="8" width="86" height="84"/></clipPath></defs><g clip-path="url(#ic1b)"><path d="M7 8 L7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6 L93 8 Z" fill="#DCEFE2" stroke="none"/><path d="M7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6" fill="none" stroke="#15803D" stroke-width="1.4"/></g><path d="M7 50 H95 M50 92 V6" stroke="#222" stroke-width=".8" fill="none"/><path d="M92 48 L96 50 L92 52 Z M48 9 L50 5 L52 9 Z" fill="#222"/><text x="94" y="57" class="g-iv">x</text><text x="54" y="9" class="g-iv">y</text><text x="44" y="57" class="g-io">O</text></svg></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역</h2>
              <p class="dk-sub">부등식의 영역을 좌표평면에 나타내는 방법</p>
              <div class="dk-ineqs">
                <div><p class="dk-ineq-h"><i>y</i> &lt; <i>f</i>(<i>x</i>)</p><span class="blank-answer dk-ineq" data-order="1"><svg viewBox="0 0 100 100"><defs><clipPath id="ic2a"><rect x="7" y="8" width="86" height="84"/></clipPath></defs><g clip-path="url(#ic2a)"><path d="M7 92 L7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6 L93 92 Z" fill="#DCEFE2" stroke="none"/><path d="M7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6" fill="none" stroke="#15803D" stroke-width="1.4" stroke-dasharray="3 2"/></g><path d="M7 50 H95 M50 92 V6" stroke="#222" stroke-width=".8" fill="none"/><path d="M92 48 L96 50 L92 52 Z M48 9 L50 5 L52 9 Z" fill="#222"/><text x="94" y="57" class="g-iv">x</text><text x="54" y="9" class="g-iv">y</text><text x="44" y="57" class="g-io">O</text></svg></span></div>
                <div><p class="dk-ineq-h"><i>y</i> ≤ <i>f</i>(<i>x</i>)</p><span class="blank-answer dk-ineq" data-order="2"><svg viewBox="0 0 100 100"><defs><clipPath id="ic2b"><rect x="7" y="8" width="86" height="84"/></clipPath></defs><g clip-path="url(#ic2b)"><path d="M7 92 L7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6 L93 92 Z" fill="#DCEFE2" stroke="none"/><path d="M7.2 89.4 L8.7 82.0 L10.1 75.2 L11.5 68.9 L13.0 63.3 L14.4 58.2 L15.8 53.7 L17.2 49.6 L18.7 46.1 L20.1 43.0 L21.5 40.4 L22.9 38.3 L24.3 36.5 L25.8 35.1 L27.2 34.1 L28.6 33.4 L30.1 33.1 L31.5 33.0 L32.9 33.2 L34.3 33.7 L35.8 34.5 L37.2 35.4 L38.6 36.5 L40.0 37.8 L41.5 39.3 L42.9 40.9 L44.3 42.6 L45.7 44.4 L47.1 46.2 L48.6 48.1 L50.0 50.0 L51.4 51.9 L52.9 53.8 L54.3 55.6 L55.7 57.4 L57.1 59.1 L58.6 60.7 L60.0 62.2 L61.4 63.5 L62.8 64.6 L64.2 65.5 L65.7 66.3 L67.1 66.8 L68.5 67.0 L69.9 66.9 L71.4 66.6 L72.8 65.9 L74.2 64.9 L75.7 63.5 L77.1 61.7 L78.5 59.6 L79.9 57.0 L81.3 53.9 L82.8 50.4 L84.2 46.3 L85.6 41.8 L87.1 36.7 L88.5 31.1 L89.9 24.8 L91.3 18.0 L92.8 10.6" fill="none" stroke="#15803D" stroke-width="1.4"/></g><path d="M7 50 H95 M50 92 V6" stroke="#222" stroke-width=".8" fill="none"/><path d="M92 48 L96 50 L92 52 Z M48 9 L50 5 L52 9 Z" fill="#222"/><text x="94" y="57" class="g-iv">x</text><text x="54" y="9" class="g-iv">y</text><text x="44" y="57" class="g-io">O</text></svg></span></div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립부등식의 영역</h2>
              <p class="dk-sub">연립부등식의 영역</p>
              <ul class="dk-list dk-list--18">
                <li>두 개 이상의 부등식을 <u>동시에 만족시키는 점</u>들의 집합</li>
                <li>동시에 만족해야 하므로 <span class="blank-answer dk-w6">두 영역의 공통부분</span>을 나타내면 된다.</li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립부등식의 영역</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제]</b> 다음 연립부등식의 영역을 좌표평면 위에 나타내시오.</p>
              </div>
              <div class="dk-syss">
                <span class="dk-sys"><span class="dk-sys-n">(1)</span><span class="dk-sys-b"><span><i>y</i> ≤ −<i>x</i> + 4</span><span><i>y</i> ≥ <i>x</i> − 2</span></span></span>
                <span class="dk-sys"><span class="dk-sys-n">(2)</span><span class="dk-sys-b"><span><i>y</i> &lt; <i>x</i></span><span><i>x</i> ≤ 3</span></span></span>
                <span class="dk-sys"><span class="dk-sys-n">(3)</span><span class="dk-sys-b"><span><i>y</i> &lt; <i>x</i> + 1</span><span><i>y</i> &gt; <i>x</i><sup>2</sup> − 1</span></span></span>
                <span class="dk-sys"><span class="dk-sys-n">(4)</span><span class="dk-sys-b"><span><i>y</i> ≥ <i>x</i><sup>2</sup> − 2<i>x</i></span><span><i>y</i> &lt; 3</span></span></span>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수와 최적화</h2>
              <p class="dk-sub">이변수함수의 뜻</p>
              <div class="dk-fn dk-fn--3d">
                <ul class="dk-list dk-list--18">
                  <li>표기법 : <span class="blank-answer dk-w6 dk-mu" data-order="1"><i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>)</span></li>
                  <li>정의역 : <span class="blank-answer dk-w4" data-order="2">좌표평면</span> 내의 영역</li>
                  <li>그래프 : <span class="blank-answer dk-w4" data-order="3">좌표공간</span> 내의 <span class="blank-answer dk-w3" data-order="4">곡면</span></li>
                </ul>
                <div class="dk-sgraph dk-3d" aria-hidden="true"><svg viewBox="0 0 120 110">
  <ellipse cx="58" cy="88" rx="26" ry="12" fill="#E9F6EE" stroke="#16A34A" stroke-width=".8"/>
  <text x="78" y="94" class="g-iv g-ivD">D</text>
  <path d="M32 50 L32 88 M84 32 L84 88" stroke="#888" stroke-width=".35" fill="none"/>
  <path d="M32 46 C34 36 46 34 54 36 C64 37 74 33 85 28 C80 36 70 44 56 52 C48 57 40 58 36 56 C33 54 31 51 32 46 Z" fill="#7DB7F5" stroke="#2563EB" stroke-width=".7"/>
  <path d="M40 38 C42 46 45 52 46 56 M52 36 C54 44 56 50 56 52 M64 35 C64 40 66 44 66 46 M76 31 C74 36 74 39 74 40 M33 47 C46 46 66 40 84 29" stroke="#1E3A8A" stroke-width=".35" fill="none"/>
  <text x="84" y="25" class="g-iv g-ivS">S</text>
  <path d="M50 70 V6 M50 70 L14 98 M50 70 L114 90" stroke="#222" stroke-width=".7" fill="none"/>
  <path d="M50 70 V40" stroke="#222" stroke-width=".5" stroke-dasharray="1.5 1" fill="none"/>
  <path d="M48 9 L50 4 L52 9 Z M17.4 94 L13 99 L19.3 97.2 Z M110 87.6 L115 90.3 L109.3 91.3 Z" fill="#222"/>
  <text x="44" y="9" class="g-iv">z</text><text x="14" y="106" class="g-iv">x</text><text x="112" y="100" class="g-iv">y</text><text x="50" y="78" class="g-io">O</text>
</svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수와 최적화</h2>
              <p class="dk-sub">최적화</p>
              <div class="dk-fn dk-fn--3d">
                <ul class="dk-list dk-list--18">
                  <li>주어진 조건 하에서 최댓값 또는 최솟값을 찾는<br>수학적 문제 해결 과정</li>
                </ul>
                <div class="dk-sgraph dk-3d" aria-hidden="true"><svg viewBox="0 0 120 110">
  <ellipse cx="58" cy="88" rx="26" ry="12" fill="#E9F6EE" stroke="#16A34A" stroke-width=".8"/>
  <text x="78" y="94" class="g-iv g-ivD">D</text>
  <path d="M32 50 L32 88 M84 32 L84 88" stroke="#888" stroke-width=".35" fill="none"/>
  <path d="M32 46 C34 36 46 34 54 36 C64 37 74 33 85 28 C80 36 70 44 56 52 C48 57 40 58 36 56 C33 54 31 51 32 46 Z" fill="#7DB7F5" stroke="#2563EB" stroke-width=".7"/>
  <path d="M40 38 C42 46 45 52 46 56 M52 36 C54 44 56 50 56 52 M64 35 C64 40 66 44 66 46 M76 31 C74 36 74 39 74 40 M33 47 C46 46 66 40 84 29" stroke="#1E3A8A" stroke-width=".35" fill="none"/>
  <text x="84" y="25" class="g-iv g-ivS">S</text>
  <path d="M50 70 V6 M50 70 L14 98 M50 70 L114 90" stroke="#222" stroke-width=".7" fill="none"/>
  <path d="M50 70 V40" stroke="#222" stroke-width=".5" stroke-dasharray="1.5 1" fill="none"/>
  <path d="M48 9 L50 4 L52 9 Z M17.4 94 L13 99 L19.3 97.2 Z M110 87.6 L115 90.3 L109.3 91.3 Z" fill="#222"/>
  <text x="44" y="9" class="g-iv">z</text><text x="14" y="106" class="g-iv">x</text><text x="112" y="100" class="g-iv">y</text><text x="50" y="78" class="g-io">O</text>
</svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수와 최적화</h2>
              <p class="dk-sub">최적화</p>
              <div class="dk-fn dk-fn--opt">
                <ol class="dk-steps2">
                  <li><b>[과정 1]</b> 주어진 부등식의 영역 <i>D</i>를 좌표평면에 나타낸다.</li>
                  <li><b>[과정 2]</b> <span class="blank-answer dk-w6 dk-mu" data-order="1"><i>ax</i> + <i>by</i> + <i>c</i> = <i>k</i></span>로 놓는다.</li>
                  <li><b>[과정 3]</b> <i>y</i>=<i>g</i>(<i>x</i>)로 변형한 뒤, 그 그래프를 부등식의 영역 내에서 움직여 본다.</li>
                  <li><b>[과정 4]</b> <i>k</i>의 최댓값 또는 최솟값 : <span class="blank-answer dk-w4" data-order="2">영역의 경계</span> 발생<br><span class="dk-steps2-in">최댓값 또는 최솟값은 <span class="blank-answer dk-w3" data-order="3"><i>y</i>절편</span>의 위치로 찾음</span></li>
                </ol>
                <div class="dk-sgraph dk-optg" aria-hidden="true"><svg viewBox="0 0 110 90">
  <defs><clipPath id="optc"><rect x="4" y="4" width="102" height="82"/></clipPath></defs>
  <path d="M12 80 L12 48 L52 36 L70 80 Z" fill="#E9F6EE" stroke="#222" stroke-width=".7"/>
  <g clip-path="url(#optc)" stroke="#E03131" stroke-width=".55" stroke-dasharray="1.6 1.1" fill="none">
    <line x1="2" y1="16" x2="108" y2="64"/><line x1="2" y1="34" x2="108" y2="82"/><line x1="2" y1="52" x2="108" y2="100"/>
  </g>
  <text x="38" y="62" class="g-iv g-ivD">D</text>
  <text x="62" y="20" class="g-ik">f(x, y) = k</text>
  <path d="M12 80 H104 M12 80 V5" stroke="#222" stroke-width=".7" fill="none"/>
  <path d="M101 78 L105 80 L101 82 Z M10 8 L12 4 L14 8 Z" fill="#222"/>
  <text x="104" y="88" class="g-iv">x</text><text x="6" y="8" class="g-iv">y</text><text x="5" y="86" class="g-io">O</text>
</svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수와 최적화</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probs2">
                <p><b class="dk-qtag">[문제 1]</b> 두 실수 <i>x</i>, <i>y</i>가 <span class="nw"><i>x</i> ≥ 0,</span> <span class="nw"><i>y</i> ≥ 0,</span> <span class="nw"><i>x</i> + <i>y</i> ≤ 6,</span> <span class="nw">2<i>x</i> + <i>y</i> ≤ 10</span>을 동시에 만족할 때, <span class="nw">3<i>x</i> + 2<i>y</i></span>의 최댓값은?</p>
                <p><b class="dk-qtag">[문제 2]</b> 두 실수 <i>x</i>, <i>y</i>가 <span class="nw"><i>x</i> ≥ 0,</span> <span class="nw"><i>y</i> ≥ 0,</span> <span class="nw"><i>x</i> + 2<i>y</i> ≥ 8,</span> <span class="nw">3<i>x</i> + <i>y</i> ≥ 9</span>를 동시에 만족할 때, <span class="nw"><i>x</i> + <i>y</i></span>의 최솟값은?</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },

      {
        title: '부등식의 영역과 최대 최소 문제 2',
        slides: [
          // ---- 19차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 영역 그래프는 SVG로 다시 그림) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">19차시</p>
                <p class="dk-cover-title">부등식의 영역과<br>최대 최소의 문제 2</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>이변수함수의 최대 최소 해결 방법</li>
                <li><span>02</span>부등식의 영역과 최적화 문제</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <p class="dk-para dk-para--19">어느 동아리가 플리마켓에서 에코백과 키링을 만들어서 팔려고 한다. 부스에 진열할 수 있는 전체 상품의 개수는 40개를 넘을 수 없다. 키링 1개를 만드는 데는 장식용 비즈 3개가 필요하고 에코백 1개를 만드는 데는 비즈 1개가 필요한데, 동아리가 준비한 비즈는 총 90개뿐이다. 에코백 1개를 팔면 2,000원, 키링 1개를 팔면 3,000원의 이익이 남는다. 이때 주어진 조건을 만족하면서 하루 최대 이익을 구하기 위한 에코백과 키링의 개수를 각각 구하시오.</p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <p class="dk-step19">(1) 문제에 제시된 두 수량을 <i>x</i>, <i>y</i>로 나타낸다.</p>
              <ul class="dk-list dk-list--19">
                <li>소재 1 : 에코백 <span class="blank-answer dk-w3 dk-m19"><i>x</i></span></li>
                <li>소재 2 : 키링 <span class="blank-answer dk-w3 dk-m19"><i>y</i></span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <p class="dk-step19">(2) 각 조건에 따라 부등식을 하나씩 세운다.</p>
              <ul class="dk-list dk-list--19">
                <li>조건 1 : 부스에 진열할 수 있는 전체 상품의 개수 <span class="blank-answer dk-w4 dk-m19"><i>x</i> + <i>y</i> ≤ 40</span></li>
                <li>조건 2 : 장식용 비즈의 개수 <span class="blank-answer dk-w4 dk-m19">3<i>x</i> + <i>y</i> ≤ 90</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <p class="dk-step19">(3) 목적인 이변수함수 <span class="dk-m19 dk-m19--k"><i>f</i>(<i>x</i>, <i>y</i>) = <i>k</i></span>를 세운다.</p>
              <ul class="dk-list dk-list--19">
                <li>목적 : 하루 최대 이익 <span class="blank-answer dk-w6 dk-m19">2,000<i>x</i> + 3,000<i>y</i> = <i>k</i></span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <div class="dk-lp">
                <div>
              <p class="dk-step19">(4) 연립부등식의 영역을 좌표평면에 그린다.</p>
                </div>
                <div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c1"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 19.9 L76.3 61.2 L88.4 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 61.2 H76.3 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c1)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="16.2" x2="110.3" y2="63.0"/><line x1="7.8" y1="29.9" x2="110.3" y2="76.7"/><line x1="7.8" y1="49.2" x2="110.3" y2="96.0"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="76.3" y="92" class="g-io" text-anchor="middle">25</text><text x="88.4" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="63.0" class="g-io" text-anchor="end">15</text><text x="14.5" y="21.7" class="g-io" text-anchor="end">40</text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <div class="dk-lp">
                <div>
              <p class="dk-step19">(5) 영역 경계의 <span class="blank-answer dk-w3 dk-m19" data-order="1">꼭짓점</span>을 모두 구한다.</p>
              <ul class="dk-list dk-list--19">
                <li>경계의 <span class="blank-answer dk-w3 dk-m19" data-order="2">꼭짓점</span> : <span class="blank-answer dk-w2 dk-m19" data-order="3">(0, 40)</span> <span class="blank-answer dk-w2 dk-m19" data-order="4">(25, 15)</span> <span class="blank-answer dk-w2 dk-m19" data-order="5">(30, 0)</span></li>
              </ul>
                </div>
                <div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c1"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 19.9 L76.3 61.2 L88.4 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 61.2 H76.3 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c1)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="16.2" x2="110.3" y2="63.0"/><line x1="7.8" y1="29.9" x2="110.3" y2="76.7"/><line x1="7.8" y1="49.2" x2="110.3" y2="96.0"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="76.3" y="92" class="g-io" text-anchor="middle">25</text><text x="88.4" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="63.0" class="g-io" text-anchor="end">15</text><text x="14.5" y="21.7" class="g-io" text-anchor="end">40</text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">이변수함수의 최대 최소 해결 방법</h2>
              <p class="dk-sub">최적화 문제 푸는 방법 설명</p>
              <p class="dk-step19">(6) 최댓값 또는 최솟값 <i>k</i>를 찾는다.</p>
              <ul class="dk-list dk-list--19 dk-list--2c">
                <li>이익의 최댓값 : <span class="blank-answer dk-w4 dk-m19">120,000원</span></li>
                <li>에코백의 개수 : <span class="blank-answer dk-w3 dk-m19">0개</span></li>
                <li>키링의 개수 : <span class="blank-answer dk-w3 dk-m19">40개</span></li>
              </ul>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <p class="dk-step19">(1) 소재</p>
              <ul class="dk-list dk-list--19">
                <li>떡볶이 <span class="blank-answer dk-w3 dk-m19"><i>x</i></span></li>
                <li>순대 <span class="blank-answer dk-w3 dk-m19"><i>y</i></span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <p class="dk-step19">(2) 조건</p>
              <ul class="dk-list dk-list--19">
                <li>조건 1 : <span class="blank-answer dk-w4 dk-m19">5<i>x</i> + 10<i>y</i> ≤ 300</span></li>
                <li>조건 2 : <span class="blank-answer dk-w4 dk-m19">3<i>x</i> + <i>y</i> ≤ 90</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <p class="dk-step19">(3) 목적</p>
              <ul class="dk-list dk-list--19">
                <li>목적 : <span class="blank-answer dk-w6 dk-m19">2,000<i>x</i> + 2,500<i>y</i> 최댓값</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <div class="dk-lp">
                <div>
              <p class="dk-step19">(4) 영역</p>
                </div>
                <div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c2"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 18.9 L73.9 45.8 L88.4 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 45.8 H73.9 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c2)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="-3.2" x2="110.3" y2="72.8"/><line x1="7.8" y1="12.9" x2="110.3" y2="88.9"/><line x1="7.8" y1="26.3" x2="110.3" y2="102.3"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="73.9" y="92" class="g-io" text-anchor="middle">24</text><text x="88.4" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="47.6" class="g-io" text-anchor="end">18</text><text x="14.5" y="20.7" class="g-io" text-anchor="end">30</text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <div class="dk-lp">
                <div>
              <p class="dk-step19">(5) 경계</p>
              <ul class="dk-list dk-list--19">
                <li>경계의 꼭짓점 : <span class="blank-answer dk-w2 dk-m19">(30, 0)</span> <span class="blank-answer dk-w2 dk-m19">(24, 18)</span> <span class="blank-answer dk-w2 dk-m19">(0, 30)</span></li>
              </ul>
                </div>
                <div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c2"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 18.9 L73.9 45.8 L88.4 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 45.8 H73.9 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c2)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="-3.2" x2="110.3" y2="72.8"/><line x1="7.8" y1="12.9" x2="110.3" y2="88.9"/><line x1="7.8" y1="26.3" x2="110.3" y2="102.3"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="73.9" y="92" class="g-io" text-anchor="middle">24</text><text x="88.4" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="47.6" class="g-io" text-anchor="end">18</text><text x="14.5" y="20.7" class="g-io" text-anchor="end">30</text></svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">부등식의 영역과 최적화 문제</h2>
              <p class="dk-sub">[상황 1]</p>
              <div class="dk-lp">
                <div>
              <p class="dk-step19">(6) 답</p>
              <ul class="dk-list dk-list--19">
                <li>떡볶이 : <span class="blank-answer dk-w3 dk-m19">24 인분</span></li>
                <li>순대 : <span class="blank-answer dk-w3 dk-m19">18 인분</span></li>
                <li>하루 최대 이익 : <span class="blank-answer dk-w4 dk-m19">93,000 원</span></li>
              </ul>
                </div>
                <div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c2"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 18.9 L73.9 45.8 L88.4 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 45.8 H73.9 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c2)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="-3.2" x2="110.3" y2="72.8"/><line x1="7.8" y1="12.9" x2="110.3" y2="88.9"/><line x1="7.8" y1="26.3" x2="110.3" y2="102.3"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="73.9" y="92" class="g-io" text-anchor="middle">24</text><text x="88.4" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="47.6" class="g-io" text-anchor="end">18</text><text x="14.5" y="20.7" class="g-io" text-anchor="end">30</text></svg></div>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">2p [상황 2]</h2>
              <div class="dk-lpc"><div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c3"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 10.0 L16.0 30.1 L33.8 52.5 L87.3 86.0 L98.0 86.0 L102 86 L102 6 L16 6 Z" fill="#DCEFE2" stroke="none"/><path d="M16.0 10.0 L16.0 30.1 L33.8 52.5 L87.3 86.0 L98.0 86.0" fill="none" stroke="#333" stroke-width=".8"/><path d="M16 52.5 H33.8 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><g clip-path="url(#g19c3)" stroke="#2563EB" stroke-width=".7" fill="none"><line x1="7.8" y1="28.0" x2="110.3" y2="124.4"/><line x1="7.8" y1="24.6" x2="110.3" y2="121.0"/><line x1="7.8" y1="11.2" x2="110.3" y2="107.6"/></g><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="33.8" y="92" class="g-io" text-anchor="middle">10</text><text x="87.3" y="92" class="g-io" text-anchor="middle">40</text><text x="14.5" y="54.3" class="g-io" text-anchor="end">15</text><text x="14.5" y="31.9" class="g-io" text-anchor="end">25</text></svg></div></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">3p [문제 1]</h2>
              <div class="dk-lpc"><div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c4"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 22.7 L59.9 43.8 L89.2 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 43.8 H59.9 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="59.9" y="92" class="g-io" text-anchor="middle">30</text><text x="89.2" y="92" class="g-io" text-anchor="middle">50</text><text x="14.5" y="45.6" class="g-io" text-anchor="end">20</text><text x="14.5" y="24.5" class="g-io" text-anchor="end">30</text></svg></div></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">3p [문제 2]</h2>
              <div class="dk-lpc"><div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c5"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 10.0 L16.0 19.9 L57.0 79.4 L84.3 86.0 L98.0 86.0 L102 86 L102 6 L16 6 Z" fill="#DCEFE2" stroke="none"/><path d="M16.0 10.0 L16.0 19.9 L57.0 79.4 L84.3 86.0 L98.0 86.0" fill="none" stroke="#333" stroke-width=".8"/><path d="M16 79.4 H57.0 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="57.0" y="92" class="g-io" text-anchor="middle">18</text><text x="84.3" y="92" class="g-io" text-anchor="middle">30</text><text x="14.5" y="81.2" class="g-io" text-anchor="end">4</text><text x="14.5" y="21.7" class="g-io" text-anchor="end">40</text></svg></div></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">3p [문제 3]</h2>
              <div class="dk-lpc"><div class="dk-sgraph dk-lpg" aria-hidden="true"><svg viewBox="0 0 110 100"><defs><clipPath id="g19c6"><rect x="16" y="6" width="86" height="80"/></clipPath></defs><path d="M16.0 86.0 L16.0 19.9 L51.7 36.4 L87.3 86.0 Z" fill="#DCEFE2" stroke="#333" stroke-width=".8"/><path d="M16 36.4 H51.7 V86" fill="none" stroke="#333" stroke-width=".5" stroke-dasharray="1 1"/><path d="M16 86 H104 M16 86 V4" stroke="#222" stroke-width=".7" fill="none"/><path d="M102 84 L106 86 L102 88 Z M14 7 L16 3 L18 7 Z" fill="#222"/><text x="104" y="93" class="g-iv">x</text><text x="9" y="8" class="g-iv">y</text><text x="10" y="92" class="g-io">O</text><text x="51.7" y="92" class="g-io" text-anchor="middle">20</text><text x="87.3" y="92" class="g-io" text-anchor="middle">40</text><text x="14.5" y="38.2" class="g-io" text-anchor="end">30</text><text x="14.5" y="21.7" class="g-io" text-anchor="end">40</text></svg></div></div>`
          }
        ]
      },

      {
        title: '2단원 마무리 문제',
        slides: [
          // ---- 2단원 마무리 문제: 캔바 대신 사이트 자체 슬라이드 (남색 테마, 원본 그림의 글자를 옮겨 적음) ----
          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">20차시</p>
                <p class="dk-cover-title">2단원 마무리 문제</p>
                <p class="dk-cover-sub">2022 개정 교육과정 - 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long dk-exam--tbl dk-exam--xl">
                <p class="dk-qno">01</p>
                <p class="dk-stem">다음 표는 어느 시장에서 거래되는 상품의 가격에 따른 수요량과 공급량을 나타낸 것이다.</p>
                <table class="dk-ptable"><thead><tr><th>가격(원)</th><th>수요량(개)</th><th>공급량(개)</th></tr></thead><tbody><tr><td>3,000</td><td>150</td><td>70</td></tr><tr><td>4,000</td><td>130</td><td>90</td></tr><tr><td>5,000</td><td>110</td><td>110</td></tr><tr><td>6,000</td><td>90</td><td>130</td></tr><tr><td>7,000</td><td>70</td><td>150</td></tr></tbody></table>
                <p class="dk-stem">자료에 대한 분석으로 옳은 것은?</p>
                <ol class="dk-choices dk-choices--1"><li><span>①</span>균형가격은 4,000원이고, 균형거래량은 130개다.</li><li><span>②</span>균형가격은 5,000원이고, 균형거래량은 110개다.</li><li><span>③</span>가격이 3,000원일 때 초과공급량은 80개다.</li><li><span>④</span>가격이 6,000원일 때 초과수요량은 40개다.</li><li><span>⑤</span>가격이 7,000원일 때 초과수요가 발생하여 가격이 상승할 것이다.</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">02</p>
                <p class="dk-stem">다음은 어느 전자제품 매장에서 판매하는 무선 키보드의 가격에 대해 두 학생이 나눈 대화이다.</p>
                <div class="dk-talk"><p><span class="dk-talk-who"><span aria-hidden="true">🧑‍🎓</span>(민수)</span><span>무선 키보드 한 개의 가격을 <i>P</i>(천 원)라 할 때, 수요함수와 공급함수는 각각 <i>d</i>(<i>P</i>) = −2<i>P</i> + 220, <i>s</i>(<i>P</i>) = <i>P</i> + 40이래!</span></p><p><span class="dk-talk-who"><span aria-hidden="true">👩‍🎓</span>(지우)</span><span>그렇다면 수요량과 공급량이 일치하는 가격을 구하면, 균형가격과 균형거래량을 알 수 있겠네!</span></p></div>
                <p class="dk-stem">위 대화를 바탕으로 무선 키보드의 균형가격을 구하면?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>50,000원</li><li><span>②</span>60,000원</li><li><span>③</span>70,000원</li><li><span>④</span>80,000원</li><li><span>⑤</span>90,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long dk-exam--gr">
                <p class="dk-qno">03</p>
                <p class="dk-stem">다음은 어느 시장에서 정상재인 상품 A의 수요곡선과 공급곡선을 나타낸 것이다. 소비자의 소득이 증가하여 수요곡선이 <i>d</i><sub>1</sub>에서 <i>d</i><sub>2</sub>로 이동하였으며, 공급곡선 <i>s</i>는 변하지 않았다.</p>
                <div class="dk-sgraph dk-ugraph" aria-hidden="true"><svg viewBox="0 0 130 100"><path d="M28 88 V8 M28 88 H120" stroke="#222" stroke-width=".8" fill="none"/><path d="M26 11 L28 6 L30 11 Z M117 86 L122 88 L117 90 Z" fill="#222"/><line x1="36" y1="22" x2="92" y2="78" stroke="#2563EB" stroke-width="1"/><line x1="52" y1="20" x2="110" y2="78" stroke="#2563EB" stroke-width="1" stroke-dasharray="1.6 1.2"/><line x1="44" y1="76" x2="112" y2="24" stroke="#15803D" stroke-width="1"/><path d="M28 56.1 H70.1 V88 M28 48.3 H80.3 V88" stroke="#333" stroke-width=".45" stroke-dasharray="1 1" fill="none"/><circle cx="70.1" cy="56.1" r="1.4" fill="#222"/><circle cx="80.3" cy="48.3" r="1.4" fill="#222"/><text x="34" y="19" class="g-iv g-ivB">d<tspan class="g-sub" dy="1.2">1</tspan></text><text x="50" y="17" class="g-iv g-ivB">d<tspan class="g-sub" dy="1.2">2</tspan></text><text x="111" y="21" class="g-iv g-ivG">s</text><text x="21" y="10" class="g-iv">P</text><text x="118" y="96" class="g-iv">Q</text><text x="22" y="95" class="g-io">O</text></svg></div>
                <p class="dk-stem">이에 대한 설명으로 옳은 것은?</p>
                <ol class="dk-choices dk-choices--1"><li><span>①</span>수요곡선이 왼쪽으로 이동하여 균형거래량이 증가한다.</li><li><span>②</span>수요곡선이 왼쪽으로 이동하여 균형가격이 하락한다.</li><li><span>③</span>수요곡선이 오른쪽으로 이동하여 균형거래량이 감소한다.</li><li><span>④</span>수요곡선이 오른쪽으로 이동하여 균형가격이 하락한다.</li><li><span>⑤</span>수요곡선이 오른쪽으로 이동하여 균형가격과 균형거래량이 모두 증가한다.</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long">
                <p class="dk-qno">04</p>
                <p class="dk-stem">다음은 어느 상품의 생산자에게 부과되는 세금에 관한 신문 기사의 일부이다.</p>
                <div class="dk-pbox"><b class="dk-ptitle">정부, 상품 B 생산자에 대한 세금 인상 발표</b>정부는 상품 B를 생산하는 기업에 부과하는 세금을 인상하기로 하였다. 이에 따라 생산자의 생산 비용이 증가할 것으로 예상된다. 전문가들은 이번 세금 인상이 상품 B의 시장균형에도 영향을 미칠 것으로 전망하였다.</div>
                <p class="dk-stem">위 기사에 나타난 세금 인상으로 발생할 수 있는 시장의 변화로 가장 적절한 것은? (단, 수요함수는 변하지 않으며, 다른 조건 역시 변하지 않는다.)</p>
                <ol class="dk-choices dk-choices--1"><li><span>①</span>공급곡선이 오른쪽으로 이동하여 균형가격이 상승한다.</li><li><span>②</span>공급곡선이 오른쪽으로 이동하여 균형거래량이 증가한다.</li><li><span>③</span>공급곡선이 왼쪽으로 이동하여 균형가격이 상승하고 균형거래량이 감소한다.</li><li><span>④</span>공급곡선이 왼쪽으로 이동하여 균형가격이 하락하고 균형거래량이 증가한다.</li><li><span>⑤</span>공급곡선이 왼쪽으로 이동하여 균형가격과 균형거래량이 모두 증가한다.</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">05</p>
                <p class="dk-stem">어느 동아리에서 축제 기간에 상품 A와 상품 B를 판매하려고 한다. 상품 A와 B의 판매량을 각각 <i>x</i>개, <i>y</i>개라 할 때, 두 상품의 판매량은</p>
                <p class="dk-uformula"><i>x</i> ≥ 0,&nbsp; <i>y</i> ≥ 0,&nbsp; <i>x</i> + <i>y</i> ≤ 6</p>
                <p class="dk-stem">을 동시에 만족한다. 상품 A 한 개를 팔면 2,000원, 상품 B 한 개를 팔면 3,000원의 이익이 생긴다. 두 상품을 판매하여 얻을 수 있는 최대 이익은? (단, <i>x</i>, <i>y</i>는 음이 아닌 정수이다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>12,000원</li><li><span>②</span>14,000원</li><li><span>③</span>16,000원</li><li><span>④</span>18,000원</li><li><span>⑤</span>20,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long dk-exam--gr6">
                <p class="dk-qno">06</p>
                <p class="dk-stem">다음 그림은 어느 시장에서 거래되는 상품의 수요곡선 <i>d</i>와 공급곡선 <i>s</i>를 나타낸 것이다.</p>
                <div class="dk-sgraph dk-ugraph" aria-hidden="true"><svg viewBox="0 0 130 100"><path d="M28 88 V8 M28 88 H122" stroke="#222" stroke-width=".8" fill="none"/><path d="M26 11 L28 6 L30 11 Z M119 86 L124 88 L119 90 Z" fill="#222"/><line x1="36.7" y1="18" x2="88.5" y2="74" stroke="#2563EB" stroke-width="1"/><line x1="47.6" y1="82" x2="98.8" y2="18" stroke="#15803D" stroke-width="1"/><path d="M28 34 H86 M28 54 H70 M51.5 34 V88 M70 54 V88 M86 34 V88" stroke="#333" stroke-width=".45" stroke-dasharray="1 1" fill="none"/><circle cx="70" cy="54" r="1.4" fill="#222"/><circle cx="86" cy="34" r="1.4" fill="#222"/><text x="35" y="15" class="g-iv g-ivB">d</text><text x="99" y="15" class="g-iv g-ivG">s</text><text x="26" y="36" class="g-io" text-anchor="end">13,000</text><text x="51.5" y="95" class="g-io" text-anchor="middle">30</text><text x="70" y="95" class="g-io" text-anchor="middle">50</text><text x="86" y="95" class="g-io" text-anchor="middle">70</text><text x="21" y="10" class="g-iv">P</text><text x="120" y="96" class="g-iv">Q</text><text x="22" y="95" class="g-io">O</text></svg></div>
                <p class="dk-stem">이 상품의 가격이 13,000원일 때 발생하는 초과수요량 또는 초과공급량은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>초과공급 30개</li><li><span>②</span>초과수요 30개</li><li><span>③</span>초과공급 40개</li><li><span>④</span>초과수요 40개</li><li><span>⑤</span>초과공급 50개</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">07</p>
                <p class="dk-stem">어느 카페에서 판매하는 음료 한 잔의 가격 <i>P</i>(백 원)에 대한 수요함수와 공급함수가 각각</p>
                <p class="dk-uformula"><i>d</i>(<i>P</i>) = −<i>P</i> + 180,&nbsp;&nbsp; <i>s</i>(<i>P</i>) = 2<i>P</i> + 30</p>
                <p class="dk-stem">이다. 이에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?</p>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span><span class="dk-bv">음료의 가격이 4,000원일 때 초과수요량은 30개다.</span></p><p><span>ㄴ.</span><span class="dk-bv">음료의 가격이 7,000원일 때 초과공급량은 60개다.</span></p><p><span>ㄷ.</span><span class="dk-bv">음료의 가격이 7,000원일 때 시장이 균형을 향해 조정된다면 가격은 하락할 것이다.</span></p></div>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>ㄱ</li><li><span>②</span>ㄴ</li><li><span>③</span>ㄱ, ㄴ</li><li><span>④</span>ㄴ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">08</p>
                <p class="dk-stem">다음은 어느 시장에서 판매되는 정상재인 상품 C에 관한 자료이다.</p>
                <div class="dk-pbox">상품 C를 구매하는 소비자의 소득이 증가하였다. 동시에 정부가 상품 C의 생산자에게 부과하던 세금을 인하하였다. 이 두 변화 외에 시장에 영향을 미치는 다른 요인은 없다고 한다.</div>
                <p class="dk-stem">위 자료에 따른 시장의 변화에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?</p>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span><span class="dk-bv">수요곡선은 오른쪽으로 평행이동한다.</span></p><p><span>ㄴ.</span><span class="dk-bv">공급곡선은 오른쪽으로 평행이동한다.</span></p><p><span>ㄷ.</span><span class="dk-bv">균형거래량은 증가하지만, 균형가격이 상승할지 하락할지는 주어진 정보만으로 단정할 수 없다.</span></p></div>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>ㄱ</li><li><span>②</span>ㄷ</li><li><span>③</span>ㄱ, ㄴ</li><li><span>④</span>ㄴ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid">
                <p class="dk-qno">09</p>
                <p class="dk-stem">다음 표는 어느 공방에서 제작하는 노트 세트와 수첩의 제작 조건을 나타낸 것이다.</p>
                <table class="dk-ptable"><thead><tr><th>구분</th><th>노트 세트</th><th>수첩</th></tr></thead><tbody><tr><th>상품 1개당 작업시간</th><td>2시간</td><td>1시간</td></tr><tr><th>상품 1개당 이익</th><td>5,000원</td><td>3,000원</td></tr></tbody></table>
                <p class="dk-stem">공방의 하루 총작업 가능 시간은 60시간이며, 하루에 제작할 수 있는 두 상품의 개수의 합은 40개를 넘지 않는다. 노트 세트 <i>x</i>개와 수첩 <i>y</i>개를 제작하여 모두 판매한다고 할 때, 하루 최대 이익은? (단, <i>x</i>, <i>y</i>는 음이 아닌 정수이다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>150,000원</li><li><span>②</span>160,000원</li><li><span>③</span>170,000원</li><li><span>④</span>180,000원</li><li><span>⑤</span>190,000원</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long dk-exam--xl">
                <p class="dk-qno">10</p>
                <p class="dk-stem">어느 시장에서 판매되는 상품 한 개의 가격 <i>P</i>(백 원)에 대한 수요함수와 공급함수가 각각</p>
                <p class="dk-uformula"><i>d</i><sub>1</sub>(<i>P</i>) = −<i>P</i> + 500,&nbsp;&nbsp; <i>s</i><sub>1</sub>(<i>P</i>) = 2<i>P</i> + 80</p>
                <p class="dk-stem">이었다. 이후 소비자의 소득 증가와 생산자에 대한 세금 부과가 동시에 이루어져 수요함수와 공급함수가 각각</p>
                <p class="dk-uformula"><i>d</i><sub>2</sub>(<i>P</i>) = −<i>P</i> + 590,&nbsp;&nbsp; <i>s</i><sub>2</sub>(<i>P</i>) = 2<i>P</i> + 80 − <i>a</i></p>
                <p class="dk-stem">로 변하였다. 이때 변화 후의 균형거래량은 변화 전과 같았다. 이에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?</p>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span><span class="dk-bv"><i>a</i> = 180이다.</span></p><p><span>ㄴ.</span><span class="dk-bv">변화 후, 균형가격은 변화 전보다 9,000원 상승하였다.</span></p><p><span>ㄷ.</span><span class="dk-bv">변화 후에도 상품의 시장가격이 변화 전 균형가격으로 유지된다면, 이때 초과수요량은 180개다.</span></p></div>
                <ol class="dk-choices dk-choices--3 dk-choices--sm"><li><span>①</span>ㄱ</li><li><span>②</span>ㄴ</li><li><span>③</span>ㄱ, ㄴ</li><li><span>④</span>ㄱ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--long">
                <p class="dk-qno">11</p>
                <p class="dk-stem">어느 공장에서 상품 A를 <i>x</i>개, 상품 B를 <i>y</i>개 생산하려고 한다. 두 상품의 하루 생산량에 대한 제약 조건은 다음과 같다.</p>
                <div class="dk-pbox dk-bogi dk-bogi--cond"><p><span>[조건1]</span>두 상품의 하루 총생산량은 50개를 넘지 않는다.</p><p><span>[조건2]</span>상품 A 한 개를 생산하는 데는 2시간, 상품 B 한 개를 생산하는 데는 1시간이 필요하다.</p><p><span>[조건3]</span>하루에 사용할 수 있는 총 작업시간은 70시간이다.</p></div>
                <p class="dk-stem">상품 A 한 개당 이익은 6,000원으로 일정하고, 상품 B 한 개당 이익은 <i>p</i>원이다. 하루 총이익의 최댓값이 285,000원일 때, <i>p</i>의 값은? (단, <i>p</i> &gt; 0이고, <i>x</i>, <i>y</i>는 음이 아닌 정수이다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>5,500</li><li><span>②</span>6,000</li><li><span>③</span>6,500</li><li><span>④</span>7,000</li><li><span>⑤</span>7,500</li></ol>
              </div>`
          }
        ]
      }
    ]
  },

  {
    id: 'unit-3',
    number: 'Ⅲ',
    title: '행렬과 경제',
    topics: [
      {
        title: '행렬의 연산 1',
        slides: [
          // ---- 21차시: 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로, 행렬은 HTML로 다시 씀) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">21차시</p>
                <p class="dk-cover-title">행렬의 연산 1</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>행렬의 뜻과 연산</li>
                <li><span>02</span>행렬의 곱셈</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 뜻과 연산</h2>
              <p class="dk-sub">행렬</p>
              <div class="dk-mdef">
                <ul class="dk-list dk-list--plain dk-list--mdef">
                  <li class="dk-term"><span class="dk-term-k">① <span class="blank-answer dk-mb dk-w3" data-order="1">행렬</span> :</span><span class="dk-term-v">수나 문자를 직사각형 모양으로 배열하여 괄호로 묶어 나타낸 것</span></li>
                  <li class="dk-term"><span class="dk-term-k">② <span class="blank-answer dk-mb dk-w3" data-order="2">행</span> :</span><span class="dk-term-v">행렬의 가로줄 (제 <i>i</i> 행)</span></li>
                  <li class="dk-term"><span class="dk-term-k">③ <span class="blank-answer dk-mb dk-w3" data-order="3">열</span> :</span><span class="dk-term-v">행렬의 세로줄 (제 <i>j</i> 열)</span></li>
                  <li class="dk-term"><span class="dk-term-k">④ <span class="blank-answer dk-mb dk-w3" data-order="4">성분</span> :</span><span class="dk-term-v">제 <i>i</i> 행과 제 <i>j</i> 열이 만나는 위치의 값</span></li>
                  <li class="dk-term"><span class="dk-term-k">⑤ <span class="dk-mk"><span class="blank-answer dk-mb dk-w3" data-order="5"><i>m</i> × <i>n</i> 행렬</span><span class="blank-answer dk-mb dk-mk-note" data-order="6"><em>(크기)</em></span></span> :</span><span class="dk-term-v">행의 개수 <i>m</i>개, 열의 개수 <i>n</i>개인 행렬</span></li>
                </ul>
                <div class="dk-sgraph dk-mdiag" aria-hidden="true"><svg viewBox="0 0 120 52">
  <g class="g-ml"><text x="45" y="7">제1열</text><text x="71" y="7">제2열</text><text x="97" y="7">제3열</text><text x="4" y="25">제1행</text><text x="4" y="40">제2행</text></g>
  <g stroke="#0EA5E9" stroke-width=".6" fill="#0EA5E9"><path d="M45 9 V13 M71 9 V13 M97 9 V13 M21 23.5 H26 M21 38.5 H26" fill="none"/><path d="M43.8 12.5 L45 14.6 L46.2 12.5 Z M69.8 12.5 L71 14.6 L72.2 12.5 Z M95.8 12.5 L97 14.6 L98.2 12.5 Z M25.5 22.3 L27.6 23.5 L25.5 24.7 Z M25.5 37.3 L27.6 38.5 L25.5 39.7 Z"/></g>
  <g fill="none" stroke="#7AA7E8" stroke-width=".55"><rect x="36" y="18.5" width="70" height="10" rx="2"/><rect x="36" y="33.5" width="70" height="10" rx="2"/></g>
  <g fill="none" stroke="#E879A6" stroke-width=".55"><rect x="40" y="16" width="10" height="30" rx="2"/><rect x="66" y="16" width="10" height="30" rx="2"/><rect x="92" y="16" width="10" height="30" rx="2"/></g>
  <path d="M34 16 Q29 31 34 46 M108 16 Q113 31 108 46" fill="none" stroke="#222" stroke-width=".7"/>
  <g class="g-mv"><text x="45" y="26">11</text><text x="71" y="26">10</text><text x="97" y="26">8</text><text x="45" y="41">8</text><text x="71" y="41">12</text><text x="97" y="41">4</text></g>
</svg></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 뜻과 연산</h2>
              <p class="dk-sub">서로 같은 행렬</p>
              <p class="dk-mpara"><span class="blank-answer dk-mb dk-w3">크기</span>가 같고, <span class="blank-answer dk-mb dk-w3">성분</span>이 모두 같으면,<br>두 행렬 A, B가 서로 같은 행렬이라 한다.</p>
              <p class="dk-meq"><i>A</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>2</span><span>3</span><span>4</span></span>&emsp;&emsp;<i>B</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>2</span><span>3</span><span>4</span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 뜻과 연산</h2>
              <p class="dk-sub">행렬의 덧셈과 실수배</p>
              <ol class="dk-mrows dk-mrows--big">
                <li><span class="dk-mn">①</span><span class="dk-mx"><i>A</i> + <i>B</i> = <span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub></span><span><i>a</i><sub>12</sub></span><span><i>a</i><sub>21</sub></span><span><i>a</i><sub>22</sub></span></span> + <span class="dk-mat" style="--c:2"><span><i>b</i><sub>11</sub></span><span><i>b</i><sub>12</sub></span><span><i>b</i><sub>21</sub></span><span><i>b</i><sub>22</sub></span></span> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub> + <i>b</i><sub>11</sub></span><span><i>a</i><sub>12</sub> + <i>b</i><sub>12</sub></span><span><i>a</i><sub>21</sub> + <i>b</i><sub>21</sub></span><span><i>a</i><sub>22</sub> + <i>b</i><sub>22</sub></span></span></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx"><i>k</i><i>A</i> = <i>k</i><span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub></span><span><i>a</i><sub>12</sub></span><span><i>a</i><sub>21</sub></span><span><i>a</i><sub>22</sub></span></span> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span><i>k</i><i>a</i><sub>11</sub></span><span><i>k</i><i>a</i><sub>12</sub></span><span><i>k</i><i>a</i><sub>21</sub></span><span><i>k</i><i>a</i><sub>22</sub></span></span></span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 뜻과 연산</h2>
              <p class="dk-sub">행렬의 덧셈과 실수배 계산 성질</p>
              <ol class="dk-mrows">
                <li><span class="dk-mn">①</span><span class="dk-mx"><i>A</i> + <i>B</i> = <span class="blank-answer dk-mb"><i>B</i> + <i>A</i></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx"><i>A</i> + (<i>B</i> + <i>C</i>) = <span class="blank-answer dk-mb">(<i>A</i> + <i>B</i>) + <i>C</i></span></span></li>
                <li><span class="dk-mn">③</span><span class="dk-mx"><i>k</i>(<i>A</i> + <i>B</i>) = <span class="blank-answer dk-mb"><i>k</i><i>A</i> + <i>k</i><i>B</i></span></span></li>
                <li><span class="dk-mn">④</span><span class="dk-mx">(<i>k</i> + <i>l</i>)<i>A</i> = <span class="blank-answer dk-mb"><i>k</i><i>A</i> + <i>l</i><i>A</i></span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 뜻과 연산</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제]</b> 다음을 계산하시오.</p>
              </div>
              <div class="dk-mprobs">
                <p><span>(1)</span> <span class="dk-mat" style="--c:2"><span>2</span><span>3</span><span>−1</span><span>4</span></span> + <span class="dk-mat" style="--c:2"><span>−3</span><span>1</span><span>5</span><span>2</span></span> =</p>
                <p><span>(2)</span> <span class="dk-mat" style="--c:2"><span>1</span><span>−2</span><span>3</span><span>0</span></span> − <span class="dk-mat" style="--c:2"><span>2</span><span>1</span><span>−1</span><span>4</span></span> =</p>
                <p><span>(3)</span> 2<span class="dk-mat" style="--c:2"><span>3</span><span>−1</span><span>2</span><span>4</span></span> + 3<span class="dk-mat" style="--c:2"><span>−2</span><span>5</span><span>1</span><span>−3</span></span> =</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 곱셈</h2>
              <p class="dk-sub">행렬의 곱셈</p>
              <p class="dk-meq dk-meq--l"><i>A</i> = <span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub></span><span><i>a</i><sub>12</sub></span><span><i>a</i><sub>21</sub></span><span><i>a</i><sub>22</sub></span></span>,&ensp; <i>B</i> = <span class="dk-mat" style="--c:2"><span><i>b</i><sub>11</sub></span><span><i>b</i><sub>12</sub></span><span><i>b</i><sub>21</sub></span><span><i>b</i><sub>22</sub></span></span></p>
              <p class="dk-meq dk-meq--l"><i>A</i><i>B</i> = <span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub></span><span><i>a</i><sub>12</sub></span><span><i>a</i><sub>21</sub></span><span><i>a</i><sub>22</sub></span></span> <span class="dk-mat" style="--c:2"><span><i>b</i><sub>11</sub></span><span><i>b</i><sub>12</sub></span><span><i>b</i><sub>21</sub></span><span><i>b</i><sub>22</sub></span></span> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span><i>a</i><sub>11</sub><i>b</i><sub>11</sub> + <i>a</i><sub>12</sub><i>b</i><sub>21</sub></span><span><i>a</i><sub>11</sub><i>b</i><sub>12</sub> + <i>a</i><sub>12</sub><i>b</i><sub>22</sub></span><span><i>a</i><sub>21</sub><i>b</i><sub>11</sub> + <i>a</i><sub>22</sub><i>b</i><sub>21</sub></span><span><i>a</i><sub>21</sub><i>b</i><sub>12</sub> + <i>a</i><sub>22</sub><i>b</i><sub>22</sub></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 곱셈</h2>
              <p class="dk-sub">행렬의 곱셈 계산 성질</p>
              <ol class="dk-mrows">
                <li><span class="dk-mn">①</span><span class="dk-mx"><i>A</i>(<i>B</i><i>C</i>) = <span class="blank-answer dk-mb">(<i>A</i><i>B</i>)<i>C</i></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx"><u>일반적으로</u> <i>A</i><i>B</i> ≠ <span class="blank-answer dk-mb"><i>B</i><i>A</i></span></span></li>
                <li><span class="dk-mn">③</span><span class="dk-mx"><u>일반적으로</u> <i>A</i><i>B</i> = <i>O</i> <span class="dk-nimp">⇒</span> <span class="blank-answer dk-mb dk-w6"><i>A</i> = <i>O</i> or <i>B</i> = <i>O</i></span></span></li>
                <li><span class="dk-mn">④</span><span class="dk-mx"><i>A</i>(<i>B</i> + <i>C</i>) = <span class="blank-answer dk-mb"><i>A</i><i>B</i> + <i>A</i><i>C</i></span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬의 곱셈</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 행렬 <i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>−1</span><span>0</span><span>3</span></span>, <i>B</i> = <span class="dk-mat" style="--c:2"><span>−1</span><span>2</span><span>2</span><span>−4</span></span>, <i>C</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>2</span><span>1</span><span>1</span></span>에 대해 다음 물음에 답하시오.</p>
              </div>
              <div class="dk-mprobs dk-mprobs--4">
                <p><span>(1)</span> <i>A</i><i>B</i> =</p><p><span>(2)</span> <i>B</i><i>A</i> =</p><p><span>(3)</span> <i>B</i><i>C</i> =</p><p><span>(4)</span> <i>C</i><i>B</i> =</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          },
          {
            type: 'video',
            label: '행렬의 도입',
            url: 'https://www.youtube.com/embed/sYTJKyOQhe8?start=332'
          }
        ]
      },
      {
        title: '행렬의 연산 2',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">22차시</p>
                <p class="dk-cover-title">행렬의 연산 2</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>행렬과 경제 현상 (덧셈, 실수배)</li>
                <li><span>02</span>행렬과 경제 현상 (곱셈)</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq dk-mq--n">어느 카페는 동구 매장과 서구 매장에서 커피와 밀크티를 판매하고 있다. 다음 표는 두 매장의 지난달과 이번 달 판매량을 나타낸 것이다.</p>
              <div class="dk-tables">
                <div><p class="dk-tcap">[표1] 지난달 판매량 (잔)</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>커피</th><th>밀크티</th></tr></thead><tbody><tr><th>동구</th><td>100</td><td>80</td></tr><tr><th>서구</th><td>60</td><td>120</td></tr></tbody></table></div>
                <div><p class="dk-tcap">[표2] 이번 달 판매량 (잔)</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>커피</th><th>밀크티</th></tr></thead><tbody><tr><th>동구</th><td>110</td><td>90</td></tr><tr><th>서구</th><td>75</td><td>100</td></tr></tbody></table></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq">[표1]과 [표2]를 각각 행렬 A와 B로 나타내어 보자.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i> = <span class="dk-mat" style="--c:2"><span>100</span><span>80</span><span>60</span><span>120</span></span></span>&emsp;&emsp;<span class="blank-answer dk-mb dk-mbm"><i>B</i> = <span class="dk-mat" style="--c:2"><span>110</span><span>90</span><span>75</span><span>100</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq">두 달 동안 각 매장에서 판매한 커피와 밀크티의 총판매량을 알아보려고 한다.<br>어떤 행렬의 연산을 이용해야 할까?</p>
              <div class="dk-mcase">
                <div class="dk-mcase-l"><p><i>A</i> = <span class="dk-mat" style="--c:2"><span>100</span><span>80</span><span>60</span><span>120</span></span></p><p><i>B</i> = <span class="dk-mat" style="--c:2"><span>110</span><span>90</span><span>75</span><span>100</span></span></p></div>
                <div class="dk-mcase-r"><span class="blank-answer dk-mb dk-mbm"><i>A</i> + <i>B</i> = <span class="dk-mat" style="--c:2"><span>210</span><span>170</span><span>135</span><span>220</span></span></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq">지난달과 비교하여 이번 달의 판매량이 얼마나 증감했는지 알아보려고 한다.<br>어떤 행렬의 연산을 이용해야 할까?</p>
              <div class="dk-mcase">
                <div class="dk-mcase-l"><p><i>A</i> = <span class="dk-mat" style="--c:2"><span>100</span><span>80</span><span>60</span><span>120</span></span></p><p><i>B</i> = <span class="dk-mat" style="--c:2"><span>110</span><span>90</span><span>75</span><span>100</span></span></p></div>
                <div class="dk-mcase-r"><span class="blank-answer dk-mb dk-mbm"><i>B</i> − <i>A</i> = <span class="dk-mat" style="--c:2"><span>10</span><span>10</span><span>15</span><span>−20</span></span></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq">이번 달 판매량보다 20% 증가한 판매량을 다음 달의 목표로 설정하였다.<br>다음 달 목표 판매량을 나타낼 때는 어떤 행렬의 연산을 이용해야 할까?</p>
              <div class="dk-mcase">
                <div class="dk-mcase-l"><p><i>A</i> = <span class="dk-mat" style="--c:2"><span>100</span><span>80</span><span>60</span><span>120</span></span></p><p><i>B</i> = <span class="dk-mat" style="--c:2"><span>110</span><span>90</span><span>75</span><span>100</span></span></p></div>
                <div class="dk-mcase-r"><span class="blank-answer dk-mb dk-mbm">1.2<i>B</i> = <span class="dk-mat" style="--c:2"><span>132</span><span>108</span><span>90</span><span>120</span></span></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">덧셈, 뺄셈과 실수배의 활용</p>
              <p class="dk-mq">그렇다면, 커피 한 잔의 가격은 3,000원, 밀크티 한 잔의 가격이 4,000원일 때,<br>두 매장의 이번 달 총매출액을 각각 구하기 위해서는 어떤 행렬의 연산을 이용하면 좋을까?</p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <div class="dk-tables">
                <div><p class="dk-tcap">[표1] 팀별 구매 수량</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>스피커</th><th>마이크</th></tr></thead><tbody><tr><th>1팀</th><td>2대</td><td>5개</td></tr><tr><th>2팀</th><td>6대</td><td>2개</td></tr></tbody></table></div>
                <div><p class="dk-tcap">[표2] 회사별 제품 가격 (단위: 만 원)</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>P 회사</th><th>Q 회사</th></tr></thead><tbody><tr><th>스피커</th><td>200</td><td>320</td></tr><tr><th>마이크</th><td>60</td><td>5</td></tr></tbody></table></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <p class="dk-mq">[표1]과 [표2]를 각각 행렬 A와 B로 나타내어 보자.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>5</span><span>6</span><span>2</span></span></span>&emsp;&emsp;<span class="blank-answer dk-mb dk-mbm"><i>B</i> = <span class="dk-mat" style="--c:2"><span>200</span><span>320</span><span>60</span><span>5</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <p class="dk-mq">1팀이 P 회사에서 스피커 2대와 마이크 5개를 구매할 때 지불해야 하는 총비용을 구하시오.</p>
              <div class="dk-mcase">
                <div class="dk-mcase-l"><p><i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>5</span><span>6</span><span>2</span></span></p><p><i>B</i> = <span class="dk-mat" style="--c:2"><span>200</span><span>320</span><span>60</span><span>5</span></span></p></div>
                <div class="dk-mcase-r"><span class="blank-answer dk-mb dk-mbm">2 × 200 + 5 × 60 = 700<b>만 원</b></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <p class="dk-mq">1팀과 2팀이 P 회사와 Q 회사에서 각각 제품을 구매할 때의 총비용을<br>하나의 행렬 C로 나타내려고 한다. 어떤 행렬의 연산을 이용해야 할까?</p>
              <div class="dk-mcase">
                <div class="dk-mcase-l"><p><i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>5</span><span>6</span><span>2</span></span></p><p><i>B</i> = <span class="dk-mat" style="--c:2"><span>200</span><span>320</span><span>60</span><span>5</span></span></p></div>
                <div class="dk-mcase-r"><span class="blank-answer dk-mb dk-mbm"><i>C</i> = <i>A</i><i>B</i> = <span class="dk-mat" style="--c:2"><span>700</span><span>665</span><span>1,320</span><span>1,930</span></span></span></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <p class="dk-mq dk-mq--c">행렬 C의 각 성분은 어떤 비용을 의미하는가?&ensp;<span class="dk-mqm"><i>C</i> = <span class="dk-mat" style="--c:2"><span>700</span><span>665</span><span>1,320</span><span>1,930</span></span></span></p>
              <ul class="dk-list dk-list--mc">
                <li>행렬 C의 (1, 1) 성분 : <span class="blank-answer dk-w6">1팀, P회사 구입 비용</span></li>
                <li>행렬 C의 (1, 2) 성분 : <span class="blank-answer dk-w6">1팀, Q회사 구입 비용</span></li>
                <li>행렬 C의 (2, 1) 성분 : <span class="blank-answer dk-w6">2팀, P회사 구입 비용</span></li>
                <li>행렬 C의 (2, 2) 성분 : <span class="blank-answer dk-w6">2팀, Q회사 구입 비용</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">곱셈의 활용</p>
              <p class="dk-mq dk-mq--c">각 팀은 어느 회사에서 구매하는 것이 유리할까?&ensp;<span class="dk-mqm"><i>C</i> = <span class="dk-mat" style="--c:2"><span>700</span><span>665</span><span>1,320</span><span>1,930</span></span></span></p>
              <ul class="dk-list dk-list--mc">
                <li>1팀 : <span class="blank-answer dk-w3">Q회사</span></li>
                <li>2팀 : <span class="blank-answer dk-w3">P회사</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">정리 1</p>
              <p class="dk-mq">주어진 상황에서 어떤 행렬의 연산을 활용하는 게 좋을까?</p>
              <ul class="dk-list dk-list--mc">
                <li>총합의 계산 : <span class="blank-answer dk-w3">덧셈</span></li>
                <li>증감, 변화량 계산 : <span class="blank-answer dk-w3">뺄셈</span></li>
                <li>일정 비율 증가, 감소 계산 : <span class="blank-answer dk-w3">실수배</span></li>
                <li>총비용, 총매출 계산 : <span class="blank-answer dk-w3">곱셈</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">정리 2</p>
              <p class="dk-mq">경제 현상을 행렬로 나타내어 연산할 때 주의 사항</p>
              <div class="dk-mnote">
                <div><p class="dk-mnote-h">덧셈과 뺄셈</p><p>행렬의 <span class="blank-answer dk-w3">크기</span>가 같고,</p><p>행과 열의 <span class="blank-answer dk-w3">머리글</span>이 일치</p></div>
                <div><p class="dk-mnote-h">곱셈</p><p>앞 행렬의 <span class="blank-answer dk-w4">열 머리글</span>과</p><p>뒤 행렬의 <span class="blank-answer dk-w4">행 머리글</span>이</p><p>순서까지 일치해야 함</p></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">빠진 내용 추가</p>
              <p class="dk-mq">그렇다면, 커피 한 잔의 가격은 3,000원, 밀크티 한 잔의 가격이 4,000원일 때,<br>두 매장의 이번 달 총매출액을 각각 구하기 위해서는 어떤 행렬의 연산을 이용하면 좋을까?</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span>110</span><span>90</span><span>75</span><span>100</span></span> <span class="dk-mat" style="--c:1"><span>3,000</span><span>4,000</span></span> = <span class="dk-mat" style="--c:1"><span>690,000</span><span>625,000</span></span></span></p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },
      {
        title: '역행렬과 역행렬의 계산 1',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">23차시</p>
                <p class="dk-cover-title">역행렬과<br>역행렬의 계산 1</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>역행렬의 뜻</li>
                <li><span>02</span>역행렬의 성질</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 뜻</h2>
              <p class="dk-sub">역행렬의 의미</p>
              <p class="dk-mq"><span class="dk-m">2 × 2</span> 행렬 <i>A</i>에 대하여 <span class="dk-mt"><i>A</i><i>X</i> = <i>X</i><i>A</i> = <i>E</i></span>를 만족하는 행렬 <i>X</i>가 존재할 때,<br><i>X</i>를 <i>A</i>의 역행렬이라고 한다.</p>
              <p class="dk-minvbig"><i>X</i> = <span class="dk-minvw"><span class="blank-answer dk-mb" data-order="1"><i>A</i><sup>−1</sup></span><span class="blank-answer dk-minv-note" data-order="2"><em>inverse</em></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 뜻</h2>
              <p class="dk-sub">역행렬의 계산 방법</p>
              <p class="dk-mq"><span class="dk-m">2 × 2</span> 행렬 <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span></span>에 대하여</p>
              <ol class="dk-mrows dk-mrows--big dk-minv">
                <li><span class="dk-mn">①</span><span class="dk-mx"><i>A</i>의 역행렬&ensp;<i>A</i><sup>−1</sup> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mf"><span>1</span><span><i>a</i><i>d</i> − <i>b</i><i>c</i></span></span> <span class="dk-mat" style="--c:2"><span><i>d</i></span><span>−<i>b</i></span><span>−<i>c</i></span><span><i>a</i></span></span></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx"><i>A</i>의 행렬식&ensp;det(<i>A</i>) = <span class="blank-answer dk-mb"><i>a</i><i>d</i> − <i>b</i><i>c</i></span>&ensp;<span class="dk-mnt">( det(<i>A</i>) ≠ 0 일 때만 역행렬이 존재)</span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 뜻</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 다음 행렬의 역행렬이 존재하는지 확인하고, 역행렬이 존재하면 그 행렬을 구하시오.</p>
              </div>
              <div class="dk-mprobs dk-mprobs--4">
                <p><span>(1)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>3</span><span>5</span><span>1</span><span>2</span></span></p><p><span>(2)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>−3</span><span>2</span><span>9</span><span>−6</span></span></p><p><span>(3)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>−2</span><span>−2</span><span>−5</span></span></p><p><span>(4)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>3</span><span>−4</span><span>−1</span><span>3</span></span></p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 뜻</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> <span class="dk-m">2 × 2</span> 행렬 <i>A</i>, <i>B</i>, <i>X</i>가 <i>A</i><i>X</i> = <i>B</i>를 만족할 때, 행렬 <i>X</i>를 구하시오.</p>
              </div>
              <div class="dk-mprobs dk-mprobs--2">
                <p><span>(1)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>2</span><span>1</span><span>3</span></span>, <i>B</i> = <span class="dk-mat" style="--c:2"><span>4</span><span>5</span><span>5</span><span>7</span></span></p><p><span>(2)</span> <i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>1</span><span>4</span><span>3</span></span>, <i>B</i> = <span class="dk-mat" style="--c:2"><span>−2</span><span>4</span><span>0</span><span>−6</span></span></p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 성질</h2>
              <p class="dk-sub">역행렬의 계산 성질</p>
              <ol class="dk-mrows dk-mrows--big dk-minv">
                <li><span class="dk-mn">①</span><span class="dk-mx">(<i>A</i><sup>−1</sup>)<sup>−1</sup> = <span class="blank-answer dk-mb"><i>A</i></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx">(<i>a</i><i>A</i>)<sup>−1</sup> = <span class="blank-answer dk-mb"><span class="dk-mf"><span>1</span><span><i>a</i></span></span><i>A</i><sup>−1</sup></span></span></li>
                <li><span class="dk-mn">③</span><span class="dk-mx">(<i>A</i><i>B</i>)<sup>−1</sup> = <span class="blank-answer dk-mb"><i>B</i><sup>−1</sup><i>A</i><sup>−1</sup></span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 성질</h2>
              <p class="dk-sub">행렬식의 계산 성질</p>
              <ol class="dk-mrows dk-mrows--big dk-minv">
                <li><span class="dk-mn">①</span><span class="dk-mx">det(<i>A</i><i>B</i>) = <span class="blank-answer dk-mb">det <i>A</i> × det <i>B</i></span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx">det(<i>A</i><sup>−1</sup>) = <span class="blank-answer dk-mb"><span class="dk-mf"><span>1</span><span>det <i>A</i></span></span></span>&ensp;<span class="dk-mnt">(단, det <i>A</i> ≠ 0)</span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 성질</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:2"><span>−1</span><span>3</span><span>1</span><span>−2</span></span></span>에 대해 다음을 계산하시오.</p>
              </div>
              <div class="dk-mprobs">
                <p><span>(1)</span> <i>A</i><sup>−1</sup> =</p><p><span>(2)</span> (<i>A</i><sup>−1</sup>)<sup>−1</sup> =</p><p><span>(3)</span> (2<i>A</i>)<sup>−1</sup> =</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 성질</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> <span class="dk-m">2 × 2</span> 행렬 <i>A</i>, <i>B</i>에 대해 다음 물음에 답하시오.</p>
                <p>(1) <span class="dk-mt"><i>A</i><i>B</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>1</span><span>1</span><span>1</span></span></span>일 때, 행렬 <i>B</i><sup>−1</sup><i>A</i><sup>−1</sup>를 구하시오.</p>
                <p>(2) <span class="dk-mt"><i>A</i><sup>−1</sup> = <span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>−1</span><span>2</span></span></span>, <span class="dk-mt"><i>B</i><sup>−1</sup> = <span class="dk-mat" style="--c:2"><span>1</span><span>−2</span><span>0</span><span>1</span></span></span>일 때 행렬 <span class="dk-mt">(<i>A</i><i>B</i>)<sup>−1</sup></span>를 구하시오.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬의 성질</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 3]</b> <span class="dk-m">2 × 2</span> 행렬 <i>A</i>, <i>B</i>의 행렬식에 관한 설명으로 옳은 것은 O, 틀린 것은 X 표시하시오.</p>
                <p>(1) det <i>A</i> = 2, det <i>B</i> = 3이면 det <i>A</i><i>B</i> = 6이다. (&emsp;&ensp;)</p>
                <p>(2) <i>A</i>의 역행렬이 존재하지 않으면, <i>A</i><i>B</i>도 역행렬이 존재하지 않는다. (&emsp;&ensp;)</p>
                <p>(3) det <i>A</i><i>B</i> = 0이면 행렬 <i>A</i>, <i>B</i> 중 역행렬이 존재하지 않는 행렬이 있다. (&emsp;&ensp;)</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },
      {
        title: '역행렬과 역행렬의 계산 2',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">24차시</p>
                <p class="dk-cover-title">역행렬과<br>역행렬의 계산 2</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>행렬과 경제 현상 1</li>
                <li><span>02</span>행렬과 경제 현상 2</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">원하는 재고를 확보하려면 얼마나 준비해야 할까?</p>
              <p class="dk-mq dk-mq--n">어느 온라인 쇼핑몰은 동부와 서부에 두 개의 물류센터를 운영하고 있다. 두 물류센터에서는 운동화와 가방을 보관하고 있으며, 배송 효율을 높이기 위해 매주 일정한 비율로 상품을 다른 물류센터에 이동시킨다.</p>
              <div class="dk-tables">
                <div><p class="dk-tcap">[표1] 물류센터별 상품 이동 비율</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>'동부'에서</th><th>'서부'에서</th></tr></thead><tbody><tr><th>'동부'로</th><td>75%</td><td>50%</td></tr><tr><th>'서부'로</th><td>25%</td><td>50%</td></tr></tbody></table></div>
                <div><p class="dk-tcap">[표2] 상품 이동 후 확보해야 하는 목표 재고</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>운동화</th><th>가방</th></tr></thead><tbody><tr><th>동부</th><td>80개</td><td>60개</td></tr><tr><th>서부</th><td>40개</td><td>40개</td></tr></tbody></table></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">원하는 재고를 확보하려면 얼마나 준비해야 할까?</p>
              <p class="dk-mq">[표1]과 [표2]를 각각 행렬 A와 B로 나타내어 보자.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i> = <span class="dk-mat" style="--c:2"><span><span class="dk-mf"><span>3</span><span>4</span></span></span><span><span class="dk-mf"><span>1</span><span>2</span></span></span><span><span class="dk-mf"><span>1</span><span>4</span></span></span><span><span class="dk-mf"><span>1</span><span>2</span></span></span></span></span>&emsp;&emsp;<span class="blank-answer dk-mb dk-mbm"><i>B</i> = <span class="dk-mat" style="--c:2"><span>80</span><span>60</span><span>40</span><span>40</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">원하는 재고를 확보하려면 얼마나 준비해야 할까?</p>
              <div class="dk-mqa">
              <p class="dk-mq">상품을 이동하기 전 상품 수량을 행렬 X라고 나타낼 때,<br>행렬 A, B, X 사이의 관계식을 나타내시오.</p>
              <p class="dk-mqa-a"><span class="blank-answer dk-mb"><i>A</i><i>X</i> = <i>B</i></span></p></div>
              <div class="dk-tables dk-tables--sm">
                <div><p class="dk-tcap">[표1] 물류센터별 상품 이동 비율</p><table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>'동부'에서</th><th>'서부'에서</th></tr></thead><tbody><tr><th>'동부'로</th><td><span class="dk-tlab"><i>A</i></span>75%</td><td>50%</td></tr><tr><th>'서부'로</th><td>25%</td><td>50%</td></tr></tbody></table></div>
                <div><p class="dk-tcap">[표2] 상품 이동 후 확보해야 하는 목표 재고</p><table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>운동화</th><th>가방</th></tr></thead><tbody><tr><th>동부</th><td><span class="dk-tlab"><i>B</i></span>80개</td><td>60개</td></tr><tr><th>서부</th><td>40개</td><td>40개</td></tr></tbody></table></div>
              </div>
              <div class="dk-tables dk-tables--x">
                <div><table class="dk-grid dk-grid--mt dk-grid--x"><thead><tr><th class="diag"></th><th>운동화</th><th>가방</th></tr></thead><tbody><tr><th>동부</th><td><span class="dk-tlab"><i>X</i></span></td><td></td></tr><tr><th>서부</th><td></td><td></td></tr></tbody></table></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">원하는 재고를 확보하려면 얼마나 준비해야 할까?</p>
              <p class="dk-mq">X를 구하려면, 어떤 행렬의 연산을 활용해야 하는지 말하고, X를 구하시오.</p>
              <p class="dk-meq dk-meq--l"><span class="blank-answer dk-mb dk-mbm"><i>A</i><sup>−1</sup> = 4<span class="dk-mat" style="--c:2"><span><span class="dk-mf"><span>1</span><span>2</span></span></span><span>−<span class="dk-mf"><span>1</span><span>2</span></span></span><span>−<span class="dk-mf"><span>1</span><span>4</span></span></span><span><span class="dk-mf"><span>3</span><span>4</span></span></span></span></span></p>
              <p class="dk-meq dk-meq--l"><span class="blank-answer dk-mb dk-mbm"><i>X</i> = <i>A</i><sup>−1</sup><i>B</i> = 4<span class="dk-mat" style="--c:2"><span><span class="dk-mf"><span>1</span><span>2</span></span></span><span>−<span class="dk-mf"><span>1</span><span>2</span></span></span><span>−<span class="dk-mf"><span>1</span><span>4</span></span></span><span><span class="dk-mf"><span>3</span><span>4</span></span></span></span> <span class="dk-mat" style="--c:2"><span>80</span><span>60</span><span>40</span><span>40</span></span></span> <span class="blank-answer dk-mb dk-mbm">= <span class="dk-mat" style="--c:2"><span>80</span><span>40</span><span>40</span><span>60</span></span></span></p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq dk-mq--n">삼성전자와 LG전자의 가전 공장에서는 숙련 직원과 신입 직원이 TV와 냉장고를 만든다. 다음 표는 직원 1명이 하루에 만드는 제품의 수와 각 회사의 하루 목표 생산량을 나타낸 것이다. 목표 생산량을 맞추려면 각 회사에서 숙련 직원과 신입 직원을 몇 명씩 투입해야 할까?</p>
              <div class="dk-tables">
                <div><p class="dk-tcap">[표1] 직원 1명당 하루 생산량 (단위: 대)</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>숙련 직원</th><th>신입 직원</th></tr></thead><tbody><tr><th>TV</th><td>3</td><td>1</td></tr><tr><th>냉장고</th><td>2</td><td>1</td></tr></tbody></table></div>
                <div><p class="dk-tcap">[표2] 회사별 하루 목표 생산량 (단위: 대)</p><table class="dk-grid dk-grid--mt"><thead><tr><th class="diag"></th><th>삼성전자</th><th>LG전자</th></tr></thead><tbody><tr><th>TV</th><td>60</td><td>65</td></tr><tr><th>냉장고</th><td>50</td><td>45</td></tr></tbody></table></div>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq">[표1]과 [표2]를 각각 행렬 A와 B로 나타내어 보자.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i> = <span class="dk-mat" style="--c:2"><span>3</span><span>1</span><span>2</span><span>1</span></span></span>&emsp;&emsp;<span class="blank-answer dk-mb dk-mbm"><i>B</i> = <span class="dk-mat" style="--c:2"><span>60</span><span>65</span><span>50</span><span>45</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq">투입 인원(명)을 행렬 X를 표로 나타내면 다음과 같을 때,<br>A, B, X 사이의 관계식을 나타내시오.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb"><i>A</i><i>X</i> = <i>B</i></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq">A의 역행렬이 존재하는지 확인하고, 존재하면 구하시오.</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i><sup>−1</sup> = <span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>−2</span><span>3</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq">X를 구하고, 각 회사가 투입해야 할 숙련 직원과 신입 직원의 수를 말하시오.</p>
              <p class="dk-meq dk-meq--l"><i>A</i><sup>−1</sup> = <span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>−2</span><span>3</span></span></p>
              <p class="dk-meq dk-meq--l"><span class="blank-answer dk-mb dk-mbm"><i>X</i> = <i>A</i><sup>−1</sup><i>B</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>−2</span><span>3</span></span> <span class="dk-mat" style="--c:2"><span>60</span><span>65</span><span>50</span><span>45</span></span> = <span class="dk-mat" style="--c:2"><span>10</span><span>20</span><span>30</span><span>5</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">행렬과 경제 현상</h2>
              <p class="dk-sub">주어진 목표를 달성하기 위해 인력을 얼마나 투입해야 할까?</p>
              <p class="dk-mq">삼성전자 하루 목표 생산량이 바뀌었을 때, 역행렬을 또 구해야 할까?</p>
              <p class="dk-meq dk-meq--ab"><span class="blank-answer dk-mb dk-mbm"><i>A</i><sup>−1</sup> = <span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>−2</span><span>3</span></span> <span class="dk-mko">그대로 쓰면 된다.</span></span></p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },
      {
        title: '역행렬과 연립일차방정식 1',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">25차시</p>
                <p class="dk-cover-title">역행렬과<br>연립일차방정식 1</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>역행렬과 연립일차방정식</li>
                <li><span>02</span>연립일차방정식의 해의 존재성</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬과 연립일차방정식</h2>
              <p class="dk-sub">연립일차방정식의 행렬 표현</p>
              <p class="dk-mq">연립일차방정식 <span class="dk-mt"><span class="dk-sys"><span><i>a</i><i>x</i> + <i>b</i><i>y</i> = <i>p</i></span><span><i>c</i><i>x</i> + <i>d</i><i>y</i> = <i>q</i></span></span></span>를 행렬로 표현하면 <span class="blank-answer dk-mb" data-order="1"><i>A</i><i>X</i> = <i>B</i></span>이다.</p>
              <p class="dk-meq dk-mabx"><span><i>A</i> = <span class="blank-answer dk-mb dk-mbm" data-order="2"><span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span></span></span><span><i>X</i> = <span class="blank-answer dk-mb dk-mbm" data-order="3"><span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span></span></span><span><i>B</i> = <span class="blank-answer dk-mb dk-mbm" data-order="4"><span class="dk-mat" style="--c:1"><span><i>p</i></span><span><i>q</i></span></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬과 연립일차방정식</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 다음 연립일차방정식을 행렬을 활용하여 <span class="dk-mt"><i>A</i><i>X</i> = <i>B</i></span>꼴로 나타내시오.</p>
              </div>
              <div class="dk-mprobs"><p><span>(1)</span> <span class="dk-sys"><span>5<i>x</i> + 7<i>y</i> = 32</span><span>4<i>x</i> − 3<i>y</i> = 1</span></span></p><p><span>(2)</span> <span class="dk-sys"><span>6<i>x</i> − 11<i>y</i> = −8</span><span>9<i>x</i> + 2<i>y</i> = 41</span></span></p><p><span>(3)</span> <span class="dk-sys"><span>8<i>x</i> + 3<i>y</i> = 50</span><span>−5<i>x</i> + 12<i>y</i> = 7</span></span></p></div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬과 연립일차방정식</h2>
              <p class="dk-sub">역행렬을 활용한 연립일차방정식의 풀이</p>
              <p class="dk-mq">연립일차방정식 <span class="dk-mt"><span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span> <span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="dk-mat" style="--c:1"><span><i>p</i></span><span><i>q</i></span></span></span>에 대해 <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span></span>, <span class="dk-mt">det <i>A</i> ≠ 0</span>이면</p>
              <p class="dk-meq"><span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mf"><span>1</span><span>det <i>A</i></span></span> <span class="dk-mat" style="--c:2"><span><i>d</i></span><span>−<i>b</i></span><span>−<i>c</i></span><span><i>a</i></span></span> <span class="dk-mat" style="--c:1"><span><i>p</i></span><span><i>q</i></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">역행렬과 연립일차방정식</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제]</b> 다음 연립일차방정식을 행렬로 나타낸 뒤, 역행렬을 활용하여 해를 구하시오.</p>
              </div>
              <div class="dk-mprobs"><p><span>(1)</span> <span class="dk-sys"><span>2<i>x</i> − 3<i>y</i> = −2</span><span><i>x</i> − <i>y</i> = 1</span></span></p><p><span>(2)</span> <span class="dk-sys"><span><i>x</i> − 2<i>y</i> = 5</span><span>−<i>x</i> + 3<i>y</i> = −6</span></span></p><p><span>(3)</span> <span class="dk-sys"><span>2<i>x</i> + 3<i>y</i> = −5</span><span>−<i>x</i> + 2<i>y</i> = −8</span></span></p></div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식의 해의 존재성</h2>
              <p class="dk-sub">행렬식에 따른 해의 개수</p>
              <p class="dk-mq">연립일차방정식 <span class="dk-mt"><span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span> <span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="dk-mat" style="--c:1"><span><i>p</i></span><span><i>q</i></span></span></span>에 대해 다음이 성립한다. (단, <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:2"><span><i>a</i></span><span><i>b</i></span><span><i>c</i></span><span><i>d</i></span></span></span>)</p>
              <ol class="dk-mrows dk-msol">
                <li><span class="dk-mn">①</span><span class="dk-mx"><span class="dk-mt">det <i>A</i> ≠ 0</span> 이면, <span class="blank-answer dk-w6">해가 유일하게 존재한다</span></span></li>
                <li><span class="dk-mn">②</span><span class="dk-mx"><span class="dk-mt">det <i>A</i> = 0</span> 이면, <span class="blank-answer dk-w4">해가 무수히 많다</span> 또는 <span class="blank-answer dk-w4">해가 없다</span></span></li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식의 해의 존재성</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 1]</b> 연립일차방정식 <span class="dk-mt"><span class="dk-sys"><span>3<i>x</i> + <i>k</i><i>y</i> = 7</span><span>6<i>x</i> + 4<i>y</i> = 11</span></span></span>에 대해 다음 물음에 답하시오.</p>
                <p>(1) 연립일차방정식의 해가 오직 하나만 존재하도록 하는 실수 <i>k</i>의 값의 조건을 구하시오.</p>
                <p>(2) 연립일차방정식의 해가 존재하지 않도록 하는 실수 <i>k</i>의 값을 구하시오.</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식의 해의 존재성</h2>
              <p class="dk-sub">개념 확인 문제</p>
              <div class="dk-probset">
                <p><b class="dk-qtag">[문제 2]</b> 연립일차방정식 <span class="dk-mt"><span class="dk-sys"><span>2<i>x</i> − <i>y</i> = <i>k</i></span><span>−6<i>x</i> + 3<i>y</i> = 9</span></span></span>에 대하여 다음 물음에 답하시오.</p>
                <p>(1) 연립일차방정식의 해를 갖지 않도록 하는 <i>k</i>의 값의 조건을 구하시오.</p>
                <p>(2) 연립일차방정식의 해가 무수히 많도록 하는 <i>k</i>의 값을 구하시오.</p>
              </div>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },
      {
        title: '역행렬과 연립일차방정식 2',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true,
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">26차시</p>
                <p class="dk-cover-title">역행렬과<br>연립일차방정식 2</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">목 차</h2>
              <ol class="dk-toc">
                <li><span>01</span>연립일차방정식과 경제 현상 문제 해결법</li>
                <li><span>02</span>여러 가지 경제 상황 예시</li>
                <li><span>03</span>실전 문제</li>
              </ol>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>
              <p class="dk-mstep">(1) 문제에 제시된 두 수량을 <i>x</i>, <i>y</i>로 나타낸다.</p>
              <ul class="dk-list dk-list--mc dk-list--ms">
                <li>소재 1 : 아메리카노 <span class="blank-answer dk-mb"><i>x</i></span></li>
                <li>소재 2 : 라떼 <span class="blank-answer dk-mb"><i>y</i></span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>
              <p class="dk-mstep">(2) 주어진 정보 두 가지로 연립일차방정식으로 나타내기</p>
              <ul class="dk-list dk-list--mc dk-list--ms">
                <li>정보 1 : 첫째 날 결제 금액 <span class="blank-answer dk-mb">3<i>x</i> + 2<i>y</i> = 17,000</span></li>
                <li>정보 2 : 둘째 날 결제 금액 <span class="blank-answer dk-mb">2<i>x</i> + 4<i>y</i> = 22,000</span></li>
              </ul>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>
              <p class="dk-mstep">(3) 행렬을 이용하여 <span class="dk-mt"><i>A</i><i>X</i> = <i>B</i></span>꼴로 나타낸다.</p>
              <p class="dk-meq dk-mabx dk-mabx--s"><span class="dk-mko">행렬 :</span><span><i>A</i> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span>3</span><span>2</span><span>2</span><span>4</span></span></span></span><span><i>X</i> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span></span></span><span><i>B</i> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span>17,000</span><span>22,000</span></span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>
              <p class="dk-mstep">(4) 역행렬을 계산한다.</p>
              <p class="dk-meq dk-meq--c"><span class="dk-mko">역행렬 :</span> <i>A</i><sup>−1</sup> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mf"><span>1</span><span>8</span></span><span class="dk-mat" style="--c:2"><span>4</span><span>−2</span><span>−2</span><span>3</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">역행렬로 연립일차방정식 문제 푸는 방법 설명</p>
              <div class="dk-mctx">
                <p>어느 카페에서는 아메리카노와 라떼를 판매하고 있다. 이 카페를 이용한 한 고객이 서로 다른 날 음료를 구매한 영수증 내역은 다음과 같다. 아메리카노 한 잔의 가격과 라떼 한 잔의 가격을 각각 구하시오.</p>
                <table class="dk-grid dk-grid--mt dk-grid--sm"><thead><tr><th class="diag"></th><th>아메리카노</th><th>라떼</th><th>결제 금액</th></tr></thead><tbody><tr><th>첫째 날</th><td>3잔</td><td>2잔</td><td>17,000원</td></tr><tr><th>둘째 날</th><td>2잔</td><td>4잔</td><td>22,000원</td></tr></tbody></table>
              </div>
              <p class="dk-mstep">(5) 해를 계산한다.</p>
              <p class="dk-meq dk-meq--c"><span class="dk-mko">해 :</span> <i>X</i> = <i>A</i><sup>−1</sup><i>B</i> = <span class="blank-answer dk-mb dk-mbm"><span class="dk-mf"><span>1</span><span>8</span></span><span class="dk-mat" style="--c:2"><span>4</span><span>−2</span><span>−2</span><span>3</span></span> <span class="dk-mat" style="--c:1"><span>17,000</span><span>22,000</span></span></span> <span class="blank-answer dk-mb dk-mbm">= <span class="dk-mat" style="--c:1"><span>3,000</span><span>4,000</span></span></span></p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 1 - 시장의 균형가격과 균형거래량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 시장에서 보조배터리의 수요함수와 공급함수가 각각 다음과 같다고 한다.</p>
                <p class="dk-mctx-c"><i>d</i>(<i>P</i>) = −2<i>P</i> + 100,&emsp;<i>s</i>(<i>P</i>) = <i>P</i> + 10</p>
                <p>이때 이 시장에서 보조배터리의 균형가격과 균형거래량을 역행렬을 이용하여 구하시오.</p>
                <p>(단, <i>P</i>는 가격(천 원), <i>d</i>(<i>P</i>)는 수요량(개), <i>s</i>(<i>P</i>)는 공급량(개)을 나타낸다.)</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">🔋</div>
              </div>
              <p class="dk-mstep">(1) 소재</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb"><span class="dk-mko">균형가격</span> <i>x</i>&emsp;&emsp;<span class="dk-mko">균형거래량</span> <i>y</i></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 1 - 시장의 균형가격과 균형거래량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 시장에서 보조배터리의 수요함수와 공급함수가 각각 다음과 같다고 한다.</p>
                <p class="dk-mctx-c"><i>d</i>(<i>P</i>) = −2<i>P</i> + 100,&emsp;<i>s</i>(<i>P</i>) = <i>P</i> + 10</p>
                <p>이때 이 시장에서 보조배터리의 균형가격과 균형거래량을 역행렬을 이용하여 구하시오.</p>
                <p>(단, <i>P</i>는 가격(천 원), <i>d</i>(<i>P</i>)는 수요량(개), <i>s</i>(<i>P</i>)는 공급량(개)을 나타낸다.)</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">🔋</div>
              </div>
              <p class="dk-mstep">(2) 연립일차방정식</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-sys"><span>2<i>x</i> + <i>y</i> = 100</span><span>−<i>x</i> + <i>y</i> = 10</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 1 - 시장의 균형가격과 균형거래량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 시장에서 보조배터리의 수요함수와 공급함수가 각각 다음과 같다고 한다.</p>
                <p class="dk-mctx-c"><i>d</i>(<i>P</i>) = −2<i>P</i> + 100,&emsp;<i>s</i>(<i>P</i>) = <i>P</i> + 10</p>
                <p>이때 이 시장에서 보조배터리의 균형가격과 균형거래량을 역행렬을 이용하여 구하시오.</p>
                <p>(단, <i>P</i>는 가격(천 원), <i>d</i>(<i>P</i>)는 수요량(개), <i>s</i>(<i>P</i>)는 공급량(개)을 나타낸다.)</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">🔋</div>
              </div>
              <p class="dk-mstep">(3) 행렬화</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span>2</span><span>1</span><span>−1</span><span>1</span></span> <span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="dk-mat" style="--c:1"><span>100</span><span>10</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 1 - 시장의 균형가격과 균형거래량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 시장에서 보조배터리의 수요함수와 공급함수가 각각 다음과 같다고 한다.</p>
                <p class="dk-mctx-c"><i>d</i>(<i>P</i>) = −2<i>P</i> + 100,&emsp;<i>s</i>(<i>P</i>) = <i>P</i> + 10</p>
                <p>이때 이 시장에서 보조배터리의 균형가격과 균형거래량을 역행렬을 이용하여 구하시오.</p>
                <p>(단, <i>P</i>는 가격(천 원), <i>d</i>(<i>P</i>)는 수요량(개), <i>s</i>(<i>P</i>)는 공급량(개)을 나타낸다.)</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">🔋</div>
              </div>
              <p class="dk-mstep">(4) 역행렬 계산</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><i>A</i><sup>−1</sup> = <span class="dk-mf"><span>1</span><span>3</span></span><span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>1</span><span>2</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 1 - 시장의 균형가격과 균형거래량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 시장에서 보조배터리의 수요함수와 공급함수가 각각 다음과 같다고 한다.</p>
                <p class="dk-mctx-c"><i>d</i>(<i>P</i>) = −2<i>P</i> + 100,&emsp;<i>s</i>(<i>P</i>) = <i>P</i> + 10</p>
                <p>이때 이 시장에서 보조배터리의 균형가격과 균형거래량을 역행렬을 이용하여 구하시오.</p>
                <p>(단, <i>P</i>는 가격(천 원), <i>d</i>(<i>P</i>)는 수요량(개), <i>s</i>(<i>P</i>)는 공급량(개)을 나타낸다.)</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">🔋</div>
              </div>
              <p class="dk-mstep">(5) 해 구하기</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="dk-mf"><span>1</span><span>3</span></span><span class="dk-mat" style="--c:2"><span>1</span><span>−1</span><span>1</span><span>2</span></span> <span class="dk-mat" style="--c:1"><span>100</span><span>10</span></span> =</span> <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span>30</span><span>40</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 2 - 제품의 판매량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 전자제품 판매점에서는 노트북과 데스크톱을 판매하고 있다. 지난해 두 제품의 총판매량은 400대였다. 올해는 지난해보다 노트북 판매량이 20% 증가하고, 데스크톱 판매량은 10% 감소하였다. 그 결과 올해 두 제품의 총판매량은 지난해보다 35대 증가하였다. 지난해 판매한 노트북과 데스크톱은 각각 몇 대 였는지 역행렬을 이용하여 구하시오.</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">💻🖥️</div>
              </div>
              <p class="dk-mstep">(1) 소재</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb"><span class="dk-mko">노트북 판매량</span> <i>x</i>&emsp;&emsp;<span class="dk-mko">데스크톱 판매량</span> <i>y</i></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 2 - 제품의 판매량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 전자제품 판매점에서는 노트북과 데스크톱을 판매하고 있다. 지난해 두 제품의 총판매량은 400대였다. 올해는 지난해보다 노트북 판매량이 20% 증가하고, 데스크톱 판매량은 10% 감소하였다. 그 결과 올해 두 제품의 총판매량은 지난해보다 35대 증가하였다. 지난해 판매한 노트북과 데스크톱은 각각 몇 대 였는지 역행렬을 이용하여 구하시오.</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">💻🖥️</div>
              </div>
              <p class="dk-mstep">(2) 연립일차방정식</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-sys"><span><i>x</i> + <i>y</i> = 400</span><span>0.2<i>x</i> − 0.1<i>y</i> = 35</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 2 - 제품의 판매량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 전자제품 판매점에서는 노트북과 데스크톱을 판매하고 있다. 지난해 두 제품의 총판매량은 400대였다. 올해는 지난해보다 노트북 판매량이 20% 증가하고, 데스크톱 판매량은 10% 감소하였다. 그 결과 올해 두 제품의 총판매량은 지난해보다 35대 증가하였다. 지난해 판매한 노트북과 데스크톱은 각각 몇 대 였는지 역행렬을 이용하여 구하시오.</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">💻🖥️</div>
              </div>
              <p class="dk-mstep">(3) 행렬화</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:2"><span>1</span><span>1</span><span>0.2</span><span>−0.1</span></span> <span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = <span class="dk-mat" style="--c:1"><span>400</span><span>35</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 2 - 제품의 판매량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 전자제품 판매점에서는 노트북과 데스크톱을 판매하고 있다. 지난해 두 제품의 총판매량은 400대였다. 올해는 지난해보다 노트북 판매량이 20% 증가하고, 데스크톱 판매량은 10% 감소하였다. 그 결과 올해 두 제품의 총판매량은 지난해보다 35대 증가하였다. 지난해 판매한 노트북과 데스크톱은 각각 몇 대 였는지 역행렬을 이용하여 구하시오.</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">💻🖥️</div>
              </div>
              <p class="dk-mstep">(4) 역행렬 계산</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><i>A</i><sup>−1</sup> = −<span class="dk-mf"><span>10</span><span>3</span></span><span class="dk-mat" style="--c:2"><span>−0.1</span><span>−1</span><span>−0.2</span><span>1</span></span></span></p>`
          },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">연립일차방정식 문제 해결 방법</h2>
              <p class="dk-sub">경제 현상 2 - 제품의 판매량 알아내기</p>
              <div class="dk-mctx">
                <div><p>어느 전자제품 판매점에서는 노트북과 데스크톱을 판매하고 있다. 지난해 두 제품의 총판매량은 400대였다. 올해는 지난해보다 노트북 판매량이 20% 증가하고, 데스크톱 판매량은 10% 감소하였다. 그 결과 올해 두 제품의 총판매량은 지난해보다 35대 증가하였다. 지난해 판매한 노트북과 데스크톱은 각각 몇 대 였는지 역행렬을 이용하여 구하시오.</p></div>
                <div class="dk-mctx-emo" aria-hidden="true">💻🖥️</div>
              </div>
              <p class="dk-mstep">(5) 해 구하기</p>
              <p class="dk-meq dk-meq--c"><span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span><i>x</i></span><span><i>y</i></span></span> = −<span class="dk-mf"><span>10</span><span>3</span></span><span class="dk-mat" style="--c:2"><span>−0.1</span><span>−1</span><span>−0.2</span><span>1</span></span> <span class="dk-mat" style="--c:1"><span>400</span><span>35</span></span> =</span> <span class="blank-answer dk-mb dk-mbm">−<span class="dk-mf"><span>10</span><span>3</span></span><span class="dk-mat" style="--c:1"><span>−75</span><span>−45</span></span> =</span> <span class="blank-answer dk-mb dk-mbm"><span class="dk-mat" style="--c:1"><span>250</span><span>150</span></span></span></p>`
          },

          { type: 'text', deck: 'next', body: `<p class="dk-next">NEXT</p>` },

          {
            type: 'text', deck: true,
            body: `
              <h2 class="dk-h">실전 문제</h2>
              <p class="dk-center">학습지 참조</p>`
          }
        ]
      },
      {
        title: '3단원 마무리 문제',
        slides: [
          // ---- 캔바 대신 사이트 자체 슬라이드 (원본 캔바 구성 그대로) ----
          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-cover">
                <p class="dk-cover-num">27차시</p>
                <p class="dk-cover-title">3단원 마무리 문제</p>
                <p class="dk-cover-sub">3단원 - 행렬과 경제수학</p>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">01</p>
                <p class="dk-stem">행렬 <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:3"><span>3</span><span>−1</span><span>2</span><span>4</span><span>0</span><span>5</span></span> = (<i>a</i><sub><i>i</i><i>j</i></sub>)</span>에 대하여 <span class="dk-mt"><i>a</i><sub>23</sub></span>의 값은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>−1</li><li><span>②</span>0</li><li><span>③</span>2</li><li><span>④</span>3</li><li><span>⑤</span>5</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">02</p>
                <p class="dk-stem">두 행렬</p>
                <p class="dk-uformula"><i>A</i> = <span class="dk-mat" style="--c:2"><span>2</span><span>−1</span><span>3</span><span>4</span></span>,&emsp;<i>B</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>3</span><span>−2</span><span>5</span></span></p>
                <p class="dk-stem">에 대하여 행렬 <span class="dk-mt"><i>A</i> + <i>B</i></span>의 (2, 1) 성분의 값은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>−1</li><li><span>②</span>0</li><li><span>③</span>1</li><li><span>④</span>2</li><li><span>⑤</span>3</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">03</p>
                <p class="dk-stem">두 행렬</p>
                <p class="dk-uformula"><i>A</i> = <span class="dk-mat" style="--c:2"><span>1</span><span>2</span><span>2</span><span>1</span></span>,&emsp;<i>B</i> = <span class="dk-mat" style="--c:2"><span>3</span><span>0</span><span>1</span><span>4</span></span></p>
                <p class="dk-stem">에 대하여 행렬 <span class="dk-mt"><i>A</i><i>B</i></span>의 (1, 2) 성분의 값은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>4</li><li><span>②</span>6</li><li><span>③</span>7</li><li><span>④</span>8</li><li><span>⑤</span>10</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">04</p>
                <p class="dk-stem">실수 <i>k</i>에 대하여 행렬</p>
                <p class="dk-uformula"><i>A</i> = <span class="dk-mat" style="--c:2"><span><i>k</i></span><span>2</span><span>3</span><span>1</span></span></p>
                <p class="dk-stem">의 역행렬이 존재하지 않도록 하는 <i>k</i>의 값은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>6</li><li><span>②</span>7</li><li><span>③</span>8</li><li><span>④</span>9</li><li><span>⑤</span>10</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">05</p>
                <p class="dk-stem"><span class="dk-m">2 × 2</span> 행렬 <i>A</i>, <i>B</i>가 역행렬을 갖고</p>
                <p class="dk-uformula">det <i>A</i> = 2,&emsp;det <i>B</i> = −4</p>
                <p class="dk-stem">일 때, <span class="dk-mt">det((<i>A</i><i>B</i>)<sup>−1</sup><i>B</i><sup>2</sup>)</span>의 값은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>−8</li><li><span>②</span>−2</li><li><span>③</span>2</li><li><span>④</span>8</li><li><span>⑤</span>16</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--u3">
                <p class="dk-qno">06</p>
                <p class="dk-stem">어느 제과점의 두 매장에서 지난주와 이번 주에 판매한 빵과 음료의 수량을 나타내는 행렬이 각각</p>
                <p class="dk-uformula"><i>A</i> = <span class="dk-mat" style="--c:2"><span>40</span><span>25</span><span>30</span><span>35</span></span>,&emsp;<i>B</i> = <span class="dk-mat" style="--c:2"><span>50</span><span>30</span><span>25</span><span>45</span></span></p>
                <p class="dk-stem">이다. 단, 행은 1호점과 2호점을, 각 열은 빵과 음료를 순서대로 나타낸다. 이때 2호점에서 지난주와 이번 주에 판매한 음료의 총 수량은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>70개</li><li><span>②</span>80개</li><li><span>③</span>90개</li><li><span>④</span>100개</li><li><span>⑤</span>110개</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--u3">
                <p class="dk-qno">07</p>
                <p class="dk-stem">지우와 하준이는 생일을 비밀로 전하는 놀이를 한다. 생일의 월을 <i>m</i>, 일을 <i>d</i>라 할 때, 행렬 <span class="dk-mt"><span class="dk-mat" style="--c:1"><span><i>m</i></span><span><i>d</i></span></span></span>에 미리 약속한 행렬 <span class="dk-mt"><i>A</i> = <span class="dk-mat" style="--c:2"><span>3</span><span>2</span><span>1</span><span>1</span></span></span>을 곱한 결과를 암호로 보낸다. 지우가 하준이에게서 받은 암호가 <span class="dk-mt"><span class="dk-mat" style="--c:1"><span>68</span><span>31</span></span></span>일 때, 하준이의 생일은?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>3월 14일</li><li><span>②</span>5월 20일</li><li><span>③</span>6월 15일</li><li><span>④</span>6월 25일</li><li><span>⑤</span>9월 16일</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--big">
                <p class="dk-qno">08</p>
                <p class="dk-stem">어느 도서관의 작년 소설책과 만화책 대출 권수의 합은 500권이었다. 올해는 작년에 비해 소설책 대출 권수는 20% 증가하고, 만화책 대출 권수는 10% 감소하여 두 종류의 올해 대출 권수의 합이 540권이 되었다. 올해 만화책 대출 권수는?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>180권</li><li><span>②</span>200권</li><li><span>③</span>300권</li><li><span>④</span>360권</li><li><span>⑤</span>540권</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--sm">
                <p class="dk-qno">09</p>
                <div class="dk-ex2"><div>
                <p class="dk-stem">두 학생 민준, 서연이 일주일 동안 점심으로 먹은 김밥과 라면의 횟수, 그리고 1회 섭취당 열량과 나트륨의 양이다.</p>
                <p class="dk-pcap dk-pcap--l">[표1] 섭취 횟수 (회)</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>김밥</th><th>라면</th></tr></thead><tbody><tr><th>민준</th><td>3</td><td>2</td></tr><tr><th>서연</th><td>1</td><td>4</td></tr></tbody></table>
                <p class="dk-pcap dk-pcap--l">[표2] 1회 섭취량</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>열량(kcal)</th><th>나트륨(mg)</th></tr></thead><tbody><tr><th>김밥</th><td>400</td><td>1,000</td></tr><tr><th>라면</th><td>500</td><td>1,800</td></tr></tbody></table>
                <p class="dk-stem">[표1], [표2]를 각각 행렬 <i>A</i>, <i>B</i>로 나타낼 때, <span class="nw">&lt;보기&gt;</span>에서 옳은 것만을 있는 대로 고른 것은?</p></div><div>
                <div class="dk-pbox dk-bogi"><p><span>ㄱ.</span><span class="dk-bv">행렬 <i>A</i><i>B</i>의 (1, 2) 성분은 민준이 일주일 동안 섭취한 나트륨의 총량이며 6,600 mg이다.</span></p><p><span>ㄴ.</span><span class="dk-bv">행렬 <i>A</i><i>B</i>의 (2, 1) 성분은 서연이 일주일 동안 먹은 라면의 총열량이다.</span></p><p><span>ㄷ.</span><span class="dk-bv">서연이 일주일 동안 섭취한 열량은 민준보다 200 kcal 더 많다.</span></p></div>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>ㄱ</li><li><span>②</span>ㄴ</li><li><span>③</span>ㄱ, ㄷ</li><li><span>④</span>ㄴ, ㄷ</li><li><span>⑤</span>ㄱ, ㄴ, ㄷ</li></ol></div></div>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--sm">
                <p class="dk-qno">10</p>
                <div class="dk-ex2"><div>
                <p class="dk-stem">어느 쇼핑몰은 바른 택배와 빠른 택배에 상자를 맡겨 배송한다. 두 택배사는 상자 크기에 따라 상자 1개당 배송비가 다르다. 다음은 상자 1개당 배송비와 두 택배사가 4월과 5월에 청구한 금액이다. 월별 배송 기록은 사라졌고, 각 달에 보낸 소형·대형 상자의 수는 택배사와 관계없이 같다.</p></div><div>
                <p class="dk-pcap dk-pcap--l">[표1] 상자 1개당 배송비(천 원)</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>소형</th><th>대형</th></tr></thead><tbody><tr><th>바른택배</th><td>3</td><td>5</td></tr><tr><th>빠른택배</th><td>2</td><td>4</td></tr></tbody></table>
                <p class="dk-pcap dk-pcap--l">[표2] 월별 청구액(천 원)</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>4월</th><th>5월</th></tr></thead><tbody><tr><th>바른택배</th><td>76</td><td>84</td></tr><tr><th>빠른택배</th><td>56</td><td>60</td></tr></tbody></table>
                <p class="dk-stem">4월과 5월에 쇼핑몰이 보낸 소형 상자와 대형 상자의 개수를 모두 합하면?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>36개</li><li><span>②</span>38개</li><li><span>③</span>40개</li><li><span>④</span>42개</li><li><span>⑤</span>44개</li></ol></div></div>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--u3">
                <p class="dk-qno">11</p>
                <p class="dk-stem">두 통신사 한빛 통신과 푸른 통신만 존재하는 시장에서 소비자는 매달 둘 중 하나를 이용한다. 한빛 통신 이용자의 90%는 다음 달에도 한빛 통신을 이용하고 10%는 푸른 통신으로 바꾸며, 푸른 통신 이용자의 60%는 다음 달에도 푸른 통신을 이용하고 40%는 한빛 통신으로 바꾼다. 이번 달 시장 점유율이 한빛 통신 75%, 푸른 통신 25%일 때, 두 달 전 한빛 통신의 점유율은? (단, 전체 소비자의 수는 변하지 않는다.)</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>50%</li><li><span>②</span>55%</li><li><span>③</span>60%</li><li><span>④</span>65%</li><li><span>⑤</span>70%</li></ol>
              </div>`
          },

          {
            type: 'text', deck: true, theme: 'navy',
            body: `
              <div class="dk-exam dk-exam--mid dk-exam--sm">
                <p class="dk-qno">12</p>
                <div class="dk-ex2"><div>
                <p class="dk-stem">어느 장난감 공방에서 오토바이 모형 X와 외발 로봇 Y를 만든다. 다음은 제품 1개를 만드는 데 필요한 부품의 개수와 부품 1개를 만드는 데 필요한 재료의 양이다.</p>
                <p class="dk-pcap dk-pcap--l">[표1] 제품 1개당 필요한 부품(개)</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>X</th><th>Y</th></tr></thead><tbody><tr><th>바퀴</th><td>2</td><td>1</td></tr><tr><th>모터</th><td>1</td><td>1</td></tr></tbody></table></div><div>
                <p class="dk-pcap dk-pcap--l">[표2] 부품 1개당 필요한 재료(g)</p><table class="dk-ptable"><thead><tr><th class="dk-pdiag"></th><th>바퀴</th><th>모터</th></tr></thead><tbody><tr><th>플라스틱</th><td>3</td><td>1</td></tr><tr><th>금속</th><td>1</td><td>1</td></tr></tbody></table>
                <p class="dk-stem">이 공방에서 플라스틱 150 g과 금속 70 g을 남김없이 모두 사용하여 두 제품 X, Y를 만들었다. 이때 만든 오토바이 모형 X의 개수는?</p>
                <ol class="dk-choices dk-choices--3"><li><span>①</span>5개</li><li><span>②</span>10개</li><li><span>③</span>20개</li><li><span>④</span>30개</li><li><span>⑤</span>45개</li></ol></div></div>
              </div>`
          }
        ]
      }
    ]
  },

  {
    id: 'unit-4',
    number: 'Ⅳ',
    title: '함수와 경제',
    topics: [
      {
        title: '한계',
        slides: [
          {
            type: 'canva',
            url: 'https://www.canva.com/design/DAHX9M3e7eA/Di-0ltGDjAgdqevlkRD9wA/view?embed'
          }
        ]
      },
      {
        title: '탄력성',
        slides: [
          {
            type: 'canva',
            url: 'https://www.canva.com/design/DAHX9acFpfE/WtIG7RR8duyoSjjtiQt9Tg/view?embed'
          }
        ]
      },
      {
        title: '최적화 1 - 소비자 관점',
        slides: [
          {
            type: 'canva',
            url: 'https://www.canva.com/design/DAHX9Vs-GAo/UuxjEY_yu-87QawrwiBWww/view?embed'
          }
        ]
      },
      {
        title: '최적화 2 - 생산자 관점',
        slides: [
          {
            type: 'canva',
            url: 'https://www.canva.com/design/DAHX9QrAjQ0/dxZW_omnh25fHtrEb6iz4g/view?embed'
          }
        ]
      },
      {
        title: '4단원 마무리 문제',
        slides: [
          {
            type: 'canva',
            url: 'https://www.canva.com/design/DAHX9eblIwg/q_Ec2BbrNSZVOYbXa1J6kQ/view?embed'
          }
        ]
      }
    ]
  },

  {
    id: 'unit-5',
    number: 'Ⅴ',
    title: '경제수학 프로그램',
    // 사이드바 위쪽의 단원 목록(Ⅰ~Ⅳ)에는 표시하지 않고, 사이드바 맨
    // 아래에 버튼 형태로 따로 보여준다 (script.js의 renderTOC 참고).
    // 이 단원의 topics[0].slides 각각이 "프로그램" 하나씩이고, 우측의
    // "< " 레일을 누르면 (다른 단원의 "관련 영상" 레일 자리에) 이
    // 프로그램 목록이 뜬다 — script.js의 renderVideoRail 참고.
    sidebarHidden: true,
    topics: [
      {
        title: '경제수학 프로그램 모음',
        slides: [
          {
            type: 'game',
            title: '원/달러 환율',
            render(container) {
              container.innerHTML = `
                <h2 class="game-title">원/달러 환율</h2>
                <p class="game-title-sub" id="fxChartSub">불러오는 중...</p>
                <div class="fx-range" role="group" aria-label="기간 선택">
                  <button type="button" data-days="30">1개월</button>
                  <button type="button" data-days="90" class="on">3개월</button>
                  <button type="button" data-days="180">6개월</button>
                  <button type="button" data-days="365">1년</button>
                </div>
                <div class="fx-chart-wrap">
                  <canvas id="fxChartCanvas"></canvas>
                  <div class="fx-tip" hidden></div>
                </div>
                <div class="fx-conv">
                  <label>달러 (USD)
                    <input type="number" id="fxUsd" value="100" min="0" step="1" />
                  </label>
                  <span class="fx-conv-eq">⇄</span>
                  <label>원 (KRW)
                    <input type="number" id="fxKrw" min="0" step="100" />
                  </label>
                </div>
                <p class="fx-note" id="fxNote"></p>
              `;

              const subEl = container.querySelector('#fxChartSub');
              const noteEl = container.querySelector('#fxNote');
              const canvas = container.querySelector('#fxChartCanvas');
              const tip = container.querySelector('.fx-tip');
              const usdIn = container.querySelector('#fxUsd');
              const krwIn = container.querySelector('#fxKrw');

              // 1) 사이트 안에 저장된 데이터(fx-data.js) — 학교망에서도 항상 열린다.
              //    GitHub Actions가 평일마다 자동으로 최신 값으로 갱신해 둔다.
              let rows = (window.FX_DATA && window.FX_DATA.rates) ? window.FX_DATA.rates.slice() : [];
              let live = false;
              let days = 90;

              const won = (v) => Math.round(v).toLocaleString('ko-KR');
              const latest = () => rows[rows.length - 1];

              function updateText() {
                if (!rows.length) {
                  subEl.textContent = '환율 데이터를 찾지 못했습니다.';
                  return;
                }
                const [d, v] = latest();
                subEl.textContent = `${d} 기준 1달러 = ${won(v)}원`;
                noteEl.textContent = live
                  ? '자료: 유럽중앙은행(ECB) 공식 고시 환율 · 인터넷에서 방금 받아온 최신 값'
                  : '자료: 유럽중앙은행(ECB) 공식 고시 환율 · 사이트에 저장된 값(평일마다 자동 갱신)';
              }

              function convert(from) {
                if (!rows.length) return;
                const r = latest()[1];
                if (from === 'usd') krwIn.value = usdIn.value === '' ? '' : Math.round(usdIn.value * r);
                else usdIn.value = krwIn.value === '' ? '' : (krwIn.value / r).toFixed(2);
              }
              usdIn.addEventListener('input', () => convert('usd'));
              krwIn.addEventListener('input', () => convert('krw'));

              // 2) 차트 — 외부 라이브러리 없이 canvas로 직접 그린다.
              let pts = [];
              function draw(hover) {
                const wrap = canvas.parentElement;
                const W = wrap.clientWidth, H = wrap.clientHeight;
                if (!W || !H) return;
                const dpr = window.devicePixelRatio || 1;
                canvas.width = W * dpr; canvas.height = H * dpr;
                canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
                const g = canvas.getContext('2d');
                g.setTransform(dpr, 0, 0, dpr, 0, 0);
                g.clearRect(0, 0, W, H);
                if (!rows.length) return;

                const lastDate = new Date(latest()[0]);
                const from = new Date(lastDate); from.setDate(from.getDate() - days);
                const view = rows.filter((r) => new Date(r[0]) >= from);
                const vals = view.map((r) => r[1]);
                let lo = Math.min(...vals), hi = Math.max(...vals);
                const pad = Math.max((hi - lo) * 0.12, 5);
                lo -= pad; hi += pad;

                const L = 58, R = 16, T = 14, B = 30;
                const x = (i) => L + (view.length < 2 ? 0 : i * (W - L - R) / (view.length - 1));
                const y = (v) => T + (hi - v) * (H - T - B) / (hi - lo);

                // 눈금
                g.font = '12px Pretendard, "Malgun Gothic", sans-serif';
                g.fillStyle = '#6B7A71'; g.strokeStyle = 'rgba(27,67,50,.08)'; g.lineWidth = 1;
                g.textAlign = 'right'; g.textBaseline = 'middle';
                const step = [1, 2, 5, 10, 20, 25, 50, 100].find((s) => (hi - lo) / s <= 6) || 200;
                for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
                  g.beginPath(); g.moveTo(L, y(v)); g.lineTo(W - R, y(v)); g.stroke();
                  g.fillText(won(v), L - 8, y(v));
                }
                g.textAlign = 'center'; g.textBaseline = 'top';
                const nLab = Math.min(6, view.length);
                for (let k = 0; k < nLab; k++) {
                  const i = Math.round(k * (view.length - 1) / Math.max(1, nLab - 1));
                  g.fillText(view[i][0].slice(5).replace('-', '.'), x(i), H - B + 8);
                }

                // 선 + 채우기
                pts = view.map((r, i) => [x(i), y(r[1]), r]);
                const grad = g.createLinearGradient(0, T, 0, H - B);
                grad.addColorStop(0, 'rgba(45,106,79,.22)'); grad.addColorStop(1, 'rgba(45,106,79,0)');
                g.beginPath();
                pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
                g.lineTo(pts[pts.length - 1][0], H - B); g.lineTo(pts[0][0], H - B); g.closePath();
                g.fillStyle = grad; g.fill();
                g.beginPath();
                pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
                g.strokeStyle = '#1B4332'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();

                const mark = hover != null ? pts[hover] : pts[pts.length - 1];
                if (hover != null) {
                  g.strokeStyle = 'rgba(27,67,50,.25)'; g.setLineDash([4, 4]);
                  g.beginPath(); g.moveTo(mark[0], T); g.lineTo(mark[0], H - B); g.stroke(); g.setLineDash([]);
                }
                g.beginPath(); g.arc(mark[0], mark[1], 4.5, 0, Math.PI * 2);
                g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#2D6A4F'; g.stroke();
              }

              canvas.addEventListener('mousemove', (e) => {
                if (!pts.length) return;
                const bx = e.offsetX;
                let best = 0;
                pts.forEach((p, i) => { if (Math.abs(p[0] - bx) < Math.abs(pts[best][0] - bx)) best = i; });
                draw(best);
                const [px, py, r] = pts[best];
                tip.hidden = false;
                tip.textContent = `${r[0]}  ${won(r[1])}원`;
                const tw = tip.offsetWidth;
                tip.style.left = Math.min(Math.max(px - tw / 2, 0), canvas.clientWidth - tw) + 'px';
                tip.style.top = Math.max(py - 40, 0) + 'px';
              });
              canvas.addEventListener('mouseleave', () => { tip.hidden = true; draw(); });

              container.querySelectorAll('.fx-range button').forEach((b) => {
                b.addEventListener('click', () => {
                  container.querySelectorAll('.fx-range button').forEach((o) => o.classList.toggle('on', o === b));
                  days = +b.dataset.days;
                  draw();
                });
              });

              const ro = new ResizeObserver(() => draw());
              ro.observe(canvas.parentElement);

              updateText(); convert('usd'); draw();

              // 3) 인터넷이 되면 더 최신 값이 있는지 확인만 한다.
              //    학교망에서 막혀도 위의 저장 데이터로 이미 그려져 있으므로 문제없다.
              if (rows.length) {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 5000);
                fetch(`https://api.frankfurter.dev/v1/${latest()[0]}..?from=USD&to=KRW`, { signal: ctrl.signal })
                  .then((res) => res.json())
                  .then((data) => {
                    const have = new Set(rows.map((r) => r[0]));
                    const add = Object.keys(data.rates || {}).sort()
                      .filter((d) => !have.has(d))
                      .map((d) => [d, data.rates[d].KRW]);
                    live = true;
                    if (add.length) { rows = rows.concat(add); convert('usd'); draw(); }
                    updateText();
                  })
                  .catch(() => {})
                  .finally(() => clearTimeout(timer));
              }
            }
          },

          {
            type: 'game',
            title: '자동차 세금 계산기',
            render(container) {
              container.innerHTML = `
                <h2 class="game-title">자동차 세금 계산기</h2>
                <p class="game-title-sub">학습용으로 제작한 프로그램이므로, 실제 계산과 차이가 있을 수 있음.</p>

                <div class="calc-grid">
                  <label>출고가 (원)
                    <input type="number" id="carPriceInput" value="30000000" min="0" step="100000" />
                  </label>
                  <label>배기량 (cc)
                    <input type="number" id="carCcInput" value="1600" min="0" step="50" />
                  </label>
                </div>

                <label class="calc-checkbox-label">
                  <input type="checkbox" id="carLightInput" />
                  경차 여부 (취득세 4% 적용)
                </label>

                <button type="button" id="carCalcBtn" class="calc-btn">계산하기</button>

                <table class="tax-calc-table" id="carCalcTable" style="display:none;">
                  <colgroup>
                    <col style="width:15%;">
                    <col style="width:25%;">
                    <col style="width:42%;">
                    <col style="width:18%;">
                  </colgroup>
                  <thead>
                    <tr><th>세금</th><th>계산식</th><th>계산</th><th>세금 액수</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>개별소비세</td>
                      <td>출고가 × 5%</td>
                      <td id="carCalc1"></td>
                      <td id="carRow1"></td>
                    </tr>
                    <tr>
                      <td>교육세</td>
                      <td>개별소비세 × 30%</td>
                      <td id="carCalc2"></td>
                      <td id="carRow2"></td>
                    </tr>
                    <tr>
                      <td>부가가치세</td>
                      <td>(출고가+개별소비세+교육세) × 10%</td>
                      <td id="carCalc3"></td>
                      <td id="carRow3"></td>
                    </tr>
                    <tr>
                      <td>취득세</td>
                      <td>(출고가+개별소비세+교육세) × 7%(경차 4%)</td>
                      <td id="carCalc4"></td>
                      <td id="carRow4"></td>
                    </tr>
                    <tr>
                      <td>자동차세</td>
                      <td>배기량(cc) × cc당 세액</td>
                      <td id="carCalc5"></td>
                      <td id="carRow5"></td>
                    </tr>
                    <tr>
                      <td>지방교육세</td>
                      <td>자동차세 × 30%</td>
                      <td id="carCalc6"></td>
                      <td id="carRow6"></td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr class="tax-calc-total">
                      <td colspan="3">세금 합계</td>
                      <td id="carRowTotal"></td>
                    </tr>
                  </tfoot>
                </table>
              `;

              // 자동차세는 배기량 구간별로 cc당 세액이 다르다
              // (1,000cc 이하 80원 / 1,600cc 이하 140원 / 초과 200원)
              function ccRate(cc) {
                if (cc <= 1000) return 80;
                if (cc <= 1600) return 140;
                return 200;
              }

              function formatWon(v) {
                return Math.round(v).toLocaleString('ko-KR') + '원';
              }

              const calcBtn = container.querySelector('#carCalcBtn');
              calcBtn.addEventListener('click', () => {
                const price = parseFloat(container.querySelector('#carPriceInput').value) || 0;
                const cc = parseFloat(container.querySelector('#carCcInput').value) || 0;
                const isLight = container.querySelector('#carLightInput').checked;

                const individualTax = price * 0.05; // 개별소비세
                const educationTax = individualTax * 0.3; // 교육세
                const vatBase = price + individualTax + educationTax;
                const vat = vatBase * 0.1; // 부가가치세
                const acquisitionRate = isLight ? 0.04 : 0.07;
                const acquisitionTax = vatBase * acquisitionRate; // 취득세
                const perCc = ccRate(cc);
                const carTax = cc * perCc; // 자동차세
                const localEducationTax = carTax * 0.3; // 지방교육세
                const total = individualTax + educationTax + vat + acquisitionTax + carTax + localEducationTax;

                container.querySelector('#carRow1').textContent = formatWon(individualTax);
                container.querySelector('#carRow2').textContent = formatWon(educationTax);
                container.querySelector('#carRow3').textContent = formatWon(vat);
                container.querySelector('#carRow4').textContent = formatWon(acquisitionTax);
                container.querySelector('#carRow5').textContent = formatWon(carTax);
                container.querySelector('#carRow6').textContent = formatWon(localEducationTax);
                container.querySelector('#carRowTotal').textContent = formatWon(total);

                container.querySelector('#carCalc1').textContent = `${formatWon(price)} × 5%`;
                container.querySelector('#carCalc2').textContent = `${formatWon(individualTax)} × 30%`;
                container.querySelector('#carCalc3').textContent = `${formatWon(vatBase)} × 10%`;
                container.querySelector('#carCalc4').textContent = `${formatWon(vatBase)} × ${Math.round(acquisitionRate * 100)}%${isLight ? ' (경차)' : ''}`;
                container.querySelector('#carCalc5').textContent = `${cc.toLocaleString('ko-KR')}cc × ${perCc}원`;
                container.querySelector('#carCalc6').textContent = `${formatWon(carTax)} × 30%`;

                container.querySelector('#carCalcTable').style.display = '';
              });
            }
          },

          {
            type: 'game',
            title: '간이 소득세 계산기',
            render(container) {
              container.innerHTML = `
                <h2 class="game-title">간이 소득세 계산기</h2>
                <p class="game-title-sub">학습용으로 제작한 프로그램이므로, 실제 계산과 차이가 있을 수 있음.</p>

                <div class="calc-grid">
                  <label>연간 근로소득 (원)
                    <input type="number" id="taxGrossInput" value="50000000" min="0" step="100000" />
                  </label>
                  <label>비과세소득 (원)
                    <input type="number" id="taxNonTaxableInput" value="0" min="0" step="10000" />
                  </label>
                  <label>종합소득공제 (원)
                    <input type="number" id="taxIncomeDeductionInput" value="0" min="0" step="10000" />
                  </label>
                  <label>세액공제 (원)
                    <input type="number" id="taxCreditInput" value="0" min="0" step="10000" />
                  </label>
                </div>

                <button type="button" id="taxCalcBtn" class="calc-btn">계산하기</button>

                <table class="tax-calc-table" id="taxCalcTable" style="display:none;">
                  <colgroup>
                    <col style="width:6%;">
                    <col style="width:10%;">
                    <col style="width:14%;">
                    <col style="width:54%;">
                    <col style="width:16%;">
                  </colgroup>
                  <thead>
                    <tr><th>단계</th><th>계산 과정</th><th>계산 방법</th><th>계산</th><th>금액</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>0단계</td>
                      <td>연간 근로소득</td>
                      <td>입력한 값</td>
                      <td id="taxCalc0">—</td>
                      <td id="taxRow0"></td>
                    </tr>
                    <tr>
                      <td>1단계</td>
                      <td>총급여액</td>
                      <td>연간 근로소득 - 비과세소득</td>
                      <td id="taxCalc1"></td>
                      <td id="taxRow1"></td>
                    </tr>
                    <tr>
                      <td>2단계</td>
                      <td>근로소득금액</td>
                      <td>총급여액 - 근로소득공제</td>
                      <td id="taxCalc2"></td>
                      <td id="taxRow2"></td>
                    </tr>
                    <tr>
                      <td>3단계</td>
                      <td>과세표준</td>
                      <td>근로소득금액 - 종합소득공제</td>
                      <td id="taxCalc3"></td>
                      <td id="taxRow3"></td>
                    </tr>
                    <tr>
                      <td>4단계</td>
                      <td>산출세액</td>
                      <td>과세표준 × 세율 - 누진공제액</td>
                      <td id="taxCalc4"></td>
                      <td id="taxRow4"></td>
                    </tr>
                    <tr>
                      <td>5단계</td>
                      <td>결정세액</td>
                      <td>산출세액 - 세액공제</td>
                      <td id="taxCalc5"></td>
                      <td id="taxRow5"></td>
                    </tr>
                    <tr>
                      <td>6단계</td>
                      <td>지방소득세</td>
                      <td>결정세액 × 10%</td>
                      <td id="taxCalc6"></td>
                      <td id="taxRow6"></td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr class="tax-calc-total">
                      <td colspan="4">최종 납부세액 (결정세액 + 지방소득세)</td>
                      <td id="taxRowTotal"></td>
                    </tr>
                  </tfoot>
                </table>

                <div class="tax-ref-grid">
                  <div class="tax-ref-col">
                    <p class="tax-ref-title">[표1] 근로소득공제 계산표</p>
                    <table class="tax-ref-table">
                      <thead>
                        <tr><th>총급여액 구간</th><th>근로소득공제금액</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>500만원 이하</td><td>총급여액의 70%</td></tr>
                        <tr><td>500만원 초과 ~ 1,500만원 이하</td><td>350만원 + (총급여액-500만원)×40%</td></tr>
                        <tr><td>1,500만원 초과 ~ 4,500만원 이하</td><td>750만원 + (총급여액-1,500만원)×15%</td></tr>
                        <tr><td>4,500만원 초과 ~ 1억원 이하</td><td>1,200만원 + (총급여액-4,500만원)×5%</td></tr>
                        <tr><td>1억원 초과</td><td>1,475만원 + (총급여액-1억원)×2%</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="tax-ref-col">
                    <p class="tax-ref-title">[표2] 과세표준에 따른 산출세액 계산표</p>
                    <table class="tax-ref-table tax-ref-table--rate">
                      <colgroup>
                        <col style="width:64%;">
                        <col style="width:15%;">
                        <col style="width:21%;">
                      </colgroup>
                      <thead>
                        <tr><th>과세표준</th><th>세율</th><th>누진공제</th></tr>
                      </thead>
                      <tbody>
                        <tr><td>14,000,000원 이하</td><td>6%</td><td>-</td></tr>
                        <tr><td>14,000,000원 초과 ~ 50,000,000원 이하</td><td>15%</td><td>1,260,000원</td></tr>
                        <tr><td>50,000,000원 초과 ~ 88,000,000원 이하</td><td>24%</td><td>5,760,000원</td></tr>
                        <tr><td>88,000,000원 초과 ~ 150,000,000원 이하</td><td>35%</td><td>15,440,000원</td></tr>
                        <tr><td>150,000,000원 초과 ~ 300,000,000원 이하</td><td>38%</td><td>19,940,000원</td></tr>
                        <tr><td>300,000,000원 초과 ~ 500,000,000원 이하</td><td>40%</td><td>25,940,000원</td></tr>
                        <tr><td>500,000,000원 초과 ~ 1,000,000,000원 이하</td><td>42%</td><td>35,940,000원</td></tr>
                        <tr><td>1,000,000,000원 초과</td><td>45%</td><td>65,940,000원</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              `;

              // [표1] 근로소득공제 계산표 (학습지 3p 기준)
              function earnedIncomeDeduction(total) {
                if (total <= 5000000) return { amount: total * 0.7, note: '총급여액의 70%' };
                if (total <= 15000000) return { amount: 3500000 + (total - 5000000) * 0.4, note: '350만원 + (총급여액-500만원)×40%' };
                if (total <= 45000000) return { amount: 7500000 + (total - 15000000) * 0.15, note: '750만원 + (총급여액-1,500만원)×15%' };
                if (total <= 100000000) return { amount: 12000000 + (total - 45000000) * 0.05, note: '1,200만원 + (총급여액-4,500만원)×5%' };
                return { amount: 14750000 + (total - 100000000) * 0.02, note: '1,475만원 + (총급여액-1억원)×2%' };
              }

              // [표2] 과세표준에 따른 산출세액 계산표 (학습지 3p 기준)
              function taxBracket(base) {
                const brackets = [
                  { upTo: 14000000, rate: 0.06, deduction: 0 },
                  { upTo: 50000000, rate: 0.15, deduction: 1260000 },
                  { upTo: 88000000, rate: 0.24, deduction: 5760000 },
                  { upTo: 150000000, rate: 0.35, deduction: 15440000 },
                  { upTo: 300000000, rate: 0.38, deduction: 19940000 },
                  { upTo: 500000000, rate: 0.40, deduction: 25940000 },
                  { upTo: 1000000000, rate: 0.42, deduction: 35940000 },
                  { upTo: Infinity, rate: 0.45, deduction: 65940000 }
                ];
                return brackets.find((b) => base <= b.upTo) || brackets[brackets.length - 1];
              }

              function formatWon(v) {
                return Math.round(v).toLocaleString('ko-KR') + '원';
              }

              const calcBtn = container.querySelector('#taxCalcBtn');
              calcBtn.addEventListener('click', () => {
                const gross = parseFloat(container.querySelector('#taxGrossInput').value) || 0;
                const nonTaxable = parseFloat(container.querySelector('#taxNonTaxableInput').value) || 0;
                const incomeDeductionInput = parseFloat(container.querySelector('#taxIncomeDeductionInput').value) || 0;
                const taxCreditInput = parseFloat(container.querySelector('#taxCreditInput').value) || 0;

                const step0 = gross;
                const step1 = Math.max(0, gross - nonTaxable);
                const deduction = earnedIncomeDeduction(step1);
                const step2 = Math.max(0, step1 - deduction.amount);
                const step3 = Math.max(0, step2 - incomeDeductionInput);
                const bracket = taxBracket(step3);
                const step4 = Math.max(0, step3 * bracket.rate - bracket.deduction);
                const step5 = Math.max(0, step4 - taxCreditInput);
                const step6 = step5 * 0.1;
                const total = step5 + step6;

                container.querySelector('#taxRow0').textContent = formatWon(step0);
                container.querySelector('#taxRow1').textContent = formatWon(step1);
                container.querySelector('#taxRow2').textContent = formatWon(step2);
                container.querySelector('#taxRow3').textContent = formatWon(step3);
                container.querySelector('#taxRow4').textContent = formatWon(step4);
                container.querySelector('#taxRow5').textContent = formatWon(step5);
                container.querySelector('#taxRow6').textContent = formatWon(step6);
                container.querySelector('#taxRowTotal').textContent = formatWon(total);

                container.querySelector('#taxCalc1').textContent = `${formatWon(gross)} - ${formatWon(nonTaxable)}`;
                container.querySelector('#taxCalc2').textContent = `${formatWon(step1)} - ${formatWon(deduction.amount)} (${deduction.note})`;
                container.querySelector('#taxCalc3').textContent = `${formatWon(step2)} - ${formatWon(incomeDeductionInput)}`;
                container.querySelector('#taxCalc4').textContent = `${formatWon(step3)} × ${Math.round(bracket.rate * 100)}% - ${formatWon(bracket.deduction)}`;
                container.querySelector('#taxCalc5').textContent = `${formatWon(step4)} - ${formatWon(taxCreditInput)}`;
                container.querySelector('#taxCalc6').textContent = `${formatWon(step5)} × 10%`;

                container.querySelector('#taxCalcTable').style.display = '';
              });
            }
          },

          {
            type: 'game',
            title: '연금 계산 프로그램',
            render: function renderPension(container) {
  container.classList.add('pension-program');
  const card = container.closest('.slide-card');
  if (card) card.classList.add('slide-card--pension');
  container.innerHTML = `
    <h2 class="game-title">수령 시기에 따른 연금 계산 프로그램</h2>
    <form class="pension-inputs">
      <label for="pensionBase">만 65세 기준 월 연금액 (원)<input id="pensionBase" type="number" min="0" max="1000000000" step="1" value="1000000" required inputmode="numeric"></label>
      <label for="pensionShift">수령 시기<select id="pensionShift"></select></label>
      <button type="submit" class="calc-btn">계산하기</button>
    </form>
    <p class="pension-error" role="alert" hidden></p>
    <div class="pension-results" aria-live="polite">
      <div class="pension-summary">
        <div><span>수령 시작 나이</span><strong data-out="age"></strong></div>
        <div><span>매달 받는 연금</span><strong data-out="monthly"></strong></div>
        <div><span>만 65세 기준과 차이</span><strong data-out="difference"></strong></div>
      </div>
      <p class="pension-formula"></p>
      <div class="pension-table-wrap"><table class="pension-table"><caption>만 60~70세 수령 시기별 비교</caption><thead><tr><th scope="col">수령 시작</th><th scope="col">시기 조정</th><th scope="col">지급률</th><th scope="col">월 수령액</th><th scope="col">월 증감액</th><th scope="col">기준 대비</th></tr></thead><tbody></tbody></table></div>
      <div class="pension-key"><span>조기: 기준액에서 1년당 6% 감소</span><span>연기: 기준액에서 1년당 7.2% 증가</span></div>
    </div>
    <div class="pension-notes">
      <p>국민연금 노령연금 기준이며, 만 65세가 정상 수령 나이인 1969년 이후 출생자를 가정합니다. 조기·연기는 각각 최대 5년이며, 증감률은 복리로 계산하지 않고 정상 수령액에 적용합니다. 조기 감액은 이후에도 계속 적용됩니다.</p>
      <p>부양가족연금액을 제외한 세전 월액을 입력하세요. 연기는 연금 전액을 미루는 것으로 가정합니다. 세금, 물가에 따른 연금액 조정, 추가 가입, 소득에 따른 감액 및 부분 연기는 반영하지 않습니다.</p>
      <p>조기 수령은 가입기간 10년 이상 및 소득 요건 등을 충족해야 합니다. 이 계산기는 수령 자격을 판정하지 않습니다.</p>
      <a href="https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do" target="_blank" rel="noopener">국민연금공단 · 노령연금 안내</a>
    </div>`;
  const baseInput = container.querySelector('#pensionBase');
  const select = container.querySelector('#pensionShift');
  const error = container.querySelector('.pension-error');
  const results = container.querySelector('.pension-results');
  const body = container.querySelector('tbody');
  const money = v => Math.round(v).toLocaleString('ko-KR') + '원';
  const signedMoney = v => (v > 0 ? '+' : v < 0 ? '−' : '') + money(Math.abs(v));
  const percent = v => Number(v.toFixed(1)).toLocaleString('ko-KR') + '%';
  const timing = offset => offset < 0 ? Math.abs(offset) + '년 조기' : offset > 0 ? offset + '년 연기' : '정상 수령';
  for (let offset = -5; offset <= 5; offset++) {
    const option = document.createElement('option');
    option.value = offset;
    option.textContent = '만 ' + (65 + offset) + '세 · ' + timing(offset);
    select.appendChild(option);
  }
  select.value = '0';
  function calculate() {
    const raw = baseInput.value.trim();
    const base = Number(raw);
    const selected = Number(select.value);
    if (!raw || !Number.isFinite(base) || !Number.isInteger(base) || base < 0 || base > 1000000000 || !Number.isInteger(selected) || selected < -5 || selected > 5) {
      error.hidden = false;
      error.textContent = '월 연금액은 0~1,000,000,000원의 정수로 입력하세요.';
      results.hidden = true;
      return;
    }
    error.hidden = true;
    results.hidden = false;
    const rows = [];
    for (let offset = -5; offset <= 5; offset++) {
      // Integer percentage tenths: 700 at five years early, 1360 at five years late.
      const rateTenths = 1000 + offset * (offset < 0 ? 60 : 72);
      const amount = Math.round(base * rateTenths / 1000);
      rows.push({ offset, rateTenths, amount, difference: amount - base });
    }
    const chosen = rows.find(row => row.offset === selected);
    container.querySelector('[data-out="age"]').textContent = '만 ' + (65 + selected) + '세';
    container.querySelector('[data-out="monthly"]').textContent = money(chosen.amount);
    container.querySelector('[data-out="difference"]').textContent = signedMoney(chosen.difference);
    const formula = selected < 0
      ? '기준 월액 × (1 − 0.06 × ' + Math.abs(selected) + ')'
      : selected > 0 ? '기준 월액 × (1 + 0.072 × ' + selected + ')' : '기준 월액 × 1';
    container.querySelector('.pension-formula').textContent = formula + ' = ' + money(chosen.amount) + ' · 원 단위 반올림';
    body.replaceChildren();
    for (const row of rows) {
      const tr = document.createElement('tr');
      if (row.offset === 0) tr.classList.add('pension-normal');
      if (row.offset === selected) tr.classList.add('pension-selected');
      const age = document.createElement('th');
      age.scope = 'row';
      age.textContent = '만 ' + (65 + row.offset) + '세' + (row.offset === selected ? ' · 선택' : '');
      tr.appendChild(age);
      const cells = [timing(row.offset), percent(row.rateTenths / 10), money(row.amount), signedMoney(row.difference)];
      for (const value of cells) {
        const td = document.createElement('td');
        td.textContent = value;
        tr.appendChild(td);
      }
      const td = document.createElement('td');
      const bar = document.createElement('span');
      bar.className = 'pension-bar ' + (row.offset < 0 ? 'pension-early' : row.offset > 0 ? 'pension-late' : '');
      bar.style.width = (row.rateTenths / 1360 * 100) + '%';
      bar.setAttribute('aria-hidden', 'true');
      td.appendChild(bar);
      tr.appendChild(td);
      body.appendChild(tr);
    }
  }
  container.querySelector('form').addEventListener('submit', event => { event.preventDefault(); calculate(); });
  baseInput.addEventListener('input', calculate);
  select.addEventListener('change', calculate);
  calculate();
}
          }
        ]
      }
    ]
  }
];

/**
 * 사이드바 맨 아래 "경제수학 학습지" 버튼을 누르면 보여주는 학습지
 * 목록. 단원별로 묶어서 표시한다. GitHub 저장소 루트의 pdf/ 폴더 안
 * 파일명과 file 값이 정확히 같아야 합니다 (확장자는 .pdf로 가정 —
 * 다르면 알려주세요).
 *
 * { unitTitle: '이 묶음 제목', items: [ { label: '목록에 보일 이름', file: 'pdf/ 폴더 안 파일명(확장자 제외)' }, ... ] }
 */
const WORKSHEETS = [
  {
    unitTitle: '1단원 · 수와 경제',
    items: [
      { label: '[01차시] 오리엔테이션', file: 'chapter01exe' },
      { label: '[02차시] 경제지표 - 물가, 고용', file: 'chapter02exe' },
      { label: '[03차시] 경제지표 - 주가, GDP', file: 'chapter03exe' },
      { label: '[04차시] 퍼센트와 퍼센트포인트', file: 'chapter04exe' },
      { label: '[05차시] 환율의 계산', file: 'chapter05exe' },
      { label: '[06차시] 환율의 변동', file: 'chapter06exe' },
      { label: '[07차시] 세금의 종류', file: 'chapter07exe' },
      { label: '[08차시] 소득세의 계산', file: 'chapter08exe' },
      { label: '[09차시] 예금의 원리합계', file: 'chapter09exe' },
      { label: '[10차시] 적금의 원리합계', file: 'chapter10exe' },
      { label: '[11차시] 현재가치와 연금', file: 'chapter11exe' },
      { label: '[12차시] 1단원 마무리 문제', file: 'chapter12exe' }
    ]
  },
  {
    unitTitle: '2단원 · 함수와 경제',
    items: [
      { label: '[13차시] 생산함수와 비용함수', file: 'chapter13exe' },
      { label: '[14차시] 수요함수와 공급함수', file: 'chapter14exe' },
      { label: '[15차시] 효용함수', file: 'chapter15exe' },
      { label: '[16차시] 균형가격의 결정', file: 'chapter16exe' },
      { label: '[17차시] 균형가격의 변화', file: 'chapter17exe' },
      { label: '[18차시] 부등식의 영역과 최대 최소 문제 1', file: 'chapter18exe' },
      { label: '[19차시] 부등식의 영역과 최대 최소 문제 2', file: 'chapter19exe' },
      { label: '[20차시] 2단원 마무리 문제', file: 'chapter20exe' }
    ]
  },
  {
    unitTitle: '3단원 · 행렬과 경제',
    items: [
      { label: '[21차시] 행렬의 연산 1', file: 'chapter21exe' },
      { label: '[22차시] 행렬의 연산 2', file: 'chapter22exe' },
      { label: '[23차시] 역행렬과 역행렬의 계산 1', file: 'chapter23exe' },
      { label: '[24차시] 역행렬과 역행렬의 계산 2', file: 'chapter24exe' },
      { label: '[25차시] 역행렬과 연립일차방정식 1', file: 'chapter25exe' },
      { label: '[26차시] 역행렬과 연립일차방정식 2', file: 'chapter26exe' },
      { label: '[27차시] 3단원 마무리 문제', file: 'chapter27exe' }
    ]
  },
  {
    unitTitle: '4단원 · 함수와 경제',
    items: [
      { label: '[28차시] 한계', file: 'chapter28exe' },
      { label: '[29차시] 탄력성', file: 'chapter29exe' },
      { label: '[30차시] 최적화 1 - 소비자 관점', file: 'chapter30exe' },
      { label: '[31차시] 최적화 2 - 생산자 관점', file: 'chapter31exe' },
      { label: '[32차시] 4단원 마무리 문제', file: 'chapter32exe' }
    ]
  }
];

// 부등식 프로그램을 이 파일에 포함합니다. 별도 HTML이나 programs 폴더가 필요 없습니다.
{
  const inequalityHTML = "<!doctype html>\n<html lang=\"ko\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>부등식 영역 그리기</title>\n<style>\n*{box-sizing:border-box}\nhtml,body{height:100%}\nbody{margin:0;display:flex;flex-direction:column;height:100vh;overflow:hidden;background:#f3f5fa;color:#202d44;font:14px 'Malgun Gothic',sans-serif}\nheader{flex:none;padding:9px 18px;background:#fff;border-bottom:1px solid #e1e6ef}\nh1{font-size:18px;margin:0}\nmain{flex:1;min-height:0;display:grid;grid-template-columns:260px 260px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:12px;padding:12px}\nsection{min-height:0;min-width:0;display:flex;flex-direction:column;background:#fff;border:1px solid #e0e6f0;border-radius:12px;padding:12px 14px;overflow:auto}\nsection.plot{overflow:hidden}\nh3{font-size:14px;margin:0 0 2px}\nh3.gap{margin-top:14px;padding-top:12px;border-top:1px solid #e4e9f1}\nlabel{display:block;font-weight:bold;margin:9px 0 4px}\nlabel:first-child,h3+label{margin-top:4px}\nselect,textarea,input[type=number],input[type=text]{border:1px solid #ccd4e1;border-radius:7px;padding:6px 8px;font:inherit;width:100%;background:#fff;color:inherit}\ntextarea{flex:1;min-height:90px;font-family:Consolas,monospace;line-height:1.6;resize:none}\nbutton{border:0;border-radius:7px;padding:9px 12px;background:#eaf0fa;color:#294778;font:inherit;font-weight:bold;cursor:pointer}\nbutton:hover{filter:brightness(.95)}\nbutton.primary{flex:none;background:#315bea;color:#fff;width:100%;margin-top:10px}\n.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.slider-row{display:flex;gap:8px;align-items:center}\n.slider-row input[type=range]{flex:1;min-width:0}\n.slider-row input[type=number]{flex:none;width:66px}\ninput[type=color]{width:100%;height:30px;padding:2px;border:1px solid #ccd4e1;border-radius:7px;background:#fff}\n.checks label{font-weight:normal;margin:6px 0;display:flex;align-items:center;gap:6px}\n.checks input{margin:0}\n.plot-head{flex:none}\n.plot-head h2{font-size:16px;margin:0 0 8px}\n#plotWrap{flex:1;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center}\n#plot{display:block;background:#fff;border:1px solid #edf0f5;border-radius:8px}\n#legend{flex:none;display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px;margin-top:8px}\n.swatch{display:inline-block;width:22px;border-top:2px solid;vertical-align:middle;margin-right:6px}\n#error{flex:none;color:#bc263b;font-size:13px;white-space:pre-wrap;margin-top:8px}\n@media(max-width:1000px){main{grid-template-columns:220px 220px minmax(0,1fr);gap:8px;padding:8px}}\n@media(max-height:680px){header{padding:6px 14px}h1{font-size:16px}main{padding:8px;gap:8px}section{padding:9px 12px}label{margin:5px 0 2px}h3.gap{margin-top:8px;padding-top:8px}.checks label{margin:3px 0}select,textarea,input[type=number],input[type=text]{padding:4px 7px}input[type=color]{height:24px}button.primary{padding:7px 10px;margin-top:6px}.plot-head h2{margin-bottom:4px}#legend{margin-top:4px}}\n</style>\n<header><h1>부등식 영역 · 그래프 그리기</h1></header>\n<main>\n<section>\n<label for=\"preset\">문제 예시</label><select id=\"preset\"></select>\n<label for=\"expr\">부등식 · 등식 · 한 줄에 하나씩</label><textarea id=\"expr\" spellcheck=\"false\"></textarea>\n<button id=\"draw\" class=\"primary\">그리기</button><div id=\"error\" role=\"alert\"></div>\n</section>\n<section>\n<h3>그래프 표시</h3>\n<div class=\"grid2\"><div><label for=\"xmin\">x 최솟값</label><input id=\"xmin\" type=\"number\" value=\"-2\"></div><div><label for=\"xmax\">x 최댓값</label><input id=\"xmax\" type=\"number\" value=\"8\"></div><div><label for=\"ymin\">y 최솟값</label><input id=\"ymin\" type=\"number\" value=\"-2\"></div><div><label for=\"ymax\">y 최댓값</label><input id=\"ymax\" type=\"number\" value=\"8\"></div></div>\n<label for=\"color\">영역 색</label><input id=\"color\" type=\"color\" value=\"#6563db\">\n<label for=\"opacity\">농도</label><div class=\"slider-row\"><input id=\"opacity\" type=\"range\" min=\"5\" max=\"60\" step=\"1\" value=\"24\"><input id=\"opacityNum\" type=\"number\" min=\"5\" max=\"60\" step=\"1\" value=\"24\"></div>\n<div class=\"checks\"><label><input id=\"grid\" type=\"checkbox\" checked> 격자 표시</label><label><input id=\"ticks\" type=\"checkbox\" checked> 축 눈금 숫자 표시</label><label><input id=\"vertices\" type=\"checkbox\" checked> 직선 경계 교점과 좌표 표시</label><label><input id=\"integers\" type=\"checkbox\"> 영역 안의 정수점 표시</label></div>\n<h3 class=\"gap\">최대·최소 수업용 이동 직선</h3>\n<div class=\"checks\"><label><input id=\"objectiveOn\" type=\"checkbox\"> ax + by = k 표시</label></div>\n<div class=\"grid2\"><div><label for=\"a\">a</label><input id=\"a\" type=\"number\" value=\"3\" step=\"any\"></div><div><label for=\"b\">b</label><input id=\"b\" type=\"number\" value=\"2\" step=\"any\"></div></div>\n<label for=\"k\">k</label><div class=\"slider-row\"><input id=\"k\" type=\"range\" min=\"-50\" max=\"50\" step=\"0.1\" value=\"16\"><input id=\"kNum\" type=\"number\" min=\"-50\" max=\"50\" step=\"0.1\" value=\"16\"></div>\n</section>\n<section class=\"plot\"><div class=\"plot-head\"><h2 id=\"title\">공통 영역</h2></div><div id=\"plotWrap\"><canvas id=\"plot\" width=\"1000\" height=\"1000\"></canvas></div><div id=\"legend\"></div></section>\n</main>\n<script>\n'use strict';\nconst $=id=>document.getElementById(id);\nconst presets=[\n ['개념 확인 (1) · 두 직선','y <= -x + 4\\ny >= x - 2',[-2,6,-3,6]],\n ['개념 확인 (2) · 수직 경계','y < x\\nx <= 3',[-3,6,-3,6]],\n ['개념 확인 (3) · 직선과 포물선','y < x + 1\\ny > x^2 - 1',[-3,4,-3,5]],\n ['개념 확인 (4) · 포물선과 수평선','y >= x^2 - 2x\\ny < 3',[-3,5,-3,5]],\n ['최대·최소 문제 1','x >= 0\\ny >= 0\\nx + y <= 6\\n2x + y <= 10',[-2,8,-2,8],[3,2,16]],\n ['최대·최소 문제 2','x >= 0\\ny >= 0\\nx + 2y >= 8\\n3x + y >= 9',[-2,11,-2,11],[1,1,5]],\n ['실전 01','x >= 0\\ny >= 0\\nx + 2y <= 8\\n3x + y <= 9',[-1,6,-1,6],[2,3,13]],\n ['실전 02','x >= 1\\ny >= 1\\nx + y <= 7\\nx - y <= 3\\ny - x <= 3',[-1,7,-1,7],[1,2,12]],\n ['실전 03 · 정수점','x >= 0\\ny >= 0\\nx + y <= 6\\n2x + y <= 10',[-1,7,-1,7],[1,1,6]],\n ['실전 04 · a = 3 예시','x >= 0\\ny >= 0\\nx + y <= 4\\n2x + y <= 6',[-1,5,-1,5],[3,1,9]],\n ['19차시 예제 · 에코백과 키링','x >= 0\\ny >= 0\\nx + y <= 40\\n3x + y <= 90',[-5,45,-5,45],[2000,3000,120000],{group:'19차시',krange:[0,160000,1000]}],\n ['19차시 상황 1 · 분식집','x >= 0\\ny >= 0\\n5x + 10y <= 300\\n3x + y <= 90',[-5,40,-5,40],[2000,2500,93000],{group:'19차시',krange:[0,120000,500]}],\n ['19차시 상황 2 · 디지털 광고','x >= 0\\ny >= 0\\n1000x + 2000y >= 40000\\n1000x + 1000y >= 25000',[-5,45,-5,45],[80,100,2300],{group:'19차시',krange:[0,4000,10]}],\n ['19차시 실전 01 · 베이커리','x >= 0\\ny >= 0\\nx + 2y <= 70\\nx + y <= 50',[-5,55,-5,55],[1500,2000,85000],{group:'19차시',krange:[0,120000,500]}],\n ['19차시 실전 02 · 사료','x >= 0\\ny >= 0\\n2x + y >= 40\\nx + 3y >= 30',[-5,45,-5,45],[300,400,7000],{group:'19차시',krange:[0,20000,100]}]\n];\nconst palette=['#355fc5','#b45151','#28846a','#8257ad','#c07b18','#317e9c'];\n// A small expression parser; input never becomes executable JavaScript.\nfunction parseExpression(source){\n const s=source.replace(/\\s/g,'').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').toLowerCase();\n const tokens=s.match(/(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?|[a-z]+|[()+\\-*/^]/g)||[];\n if(tokens.join('')!==s||!s)throw Error('수식에 지원하지 않는 기호가 있습니다.');\n let i=0;const funcs={abs:Math.abs,sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos};\n const constant=v=>({fn:()=>v,lin:[0,0,v]});\n function combine(l,r,op){let lin=null;\n  if(l.lin&&r.lin){const A=l.lin,B=r.lin;\n   if(op==='+'||op==='-')lin=A.map((v,j)=>v+(op==='+'?1:-1)*B[j]);\n   if(op==='*'){if(A[0]===0&&A[1]===0)lin=B.map(v=>v*A[2]);else if(B[0]===0&&B[1]===0)lin=A.map(v=>v*B[2]);}\n   if(op==='/'&&B[0]===0&&B[1]===0&&B[2]!==0)lin=A.map(v=>v/B[2]);\n   if(op==='^'&&B[0]===0&&B[1]===0){if(B[2]===1)lin=A.slice();if(B[2]===0)lin=[0,0,1];}\n  }\n  return {lin,fn:(x,y)=>{const a=l.fn(x,y),b=r.fn(x,y);return op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?a/b:Math.pow(a,b);}};\n }\n function atom(){let t=tokens[i++];if(t==='('){const a=sum();if(tokens[i++]!==')')throw Error('괄호 짝을 확인하세요.');return a;}\n  if(t==='x')return {fn:(x,y)=>x,lin:[1,0,0]};if(t==='y')return {fn:(x,y)=>y,lin:[0,1,0]};if(t==='pi')return constant(Math.PI);\n  if(funcs[t]){if(tokens[i++]!=='(')throw Error('함수는 abs(x)처럼 괄호를 사용하세요.');let a=sum();if(tokens[i++]!==')')throw Error('괄호 짝을 확인하세요.');return {lin:null,fn:(x,y)=>funcs[t](a.fn(x,y))};}\n  if(t!==undefined&&/^\\d|^\\./.test(t))return constant(Number(t));throw Error('x, y와 숫자로 수식을 입력하세요.');\n }\n function power(){let a=atom();if(tokens[i]==='^'){i++;a=combine(a,unary(),'^');}return a;}\n function unary(){if(tokens[i]==='+'){i++;return unary();}if(tokens[i]==='-'){i++;return combine(constant(-1),unary(),'*');}return power();}\n function product(){let a=unary();while(i<tokens.length){let t=tokens[i];if(t==='*'||t==='/'){i++;a=combine(a,unary(),t);}else if(t==='('||/^[a-z]|^\\d|^\\./.test(t)){a=combine(a,unary(),'*');}else break;}return a;}\n function sum(){let a=product();while(tokens[i]==='+'||tokens[i]==='-'){let t=tokens[i++];a=combine(a,product(),t);}return a;}\n const result=sum();if(i!==tokens.length)throw Error('수식의 연산자와 괄호를 확인하세요.');return result;\n}\nfunction parseInequality(line){const s=line.replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/＜/g,'<').replace(/＞/g,'>').replace(/＝/g,'=');const m=s.match(/^(.+?)(<=|>=|==|=|<|>)(.+)$/);if(!m||/[<>=]/.test(m[1]+m[3]))throw Error('한 줄에 식 하나를 입력하세요. 예: x + y <= 6, y = x^2');const op=m[2],eq=op==='='||op==='==';const a=parseExpression(m[1]),b=parseExpression(m[3]);return {text:line,eq,strict:op==='<'||op==='>',sign:eq||op[0]==='<'?1:-1,fn:(x,y)=>a.fn(x,y)-b.fn(x,y),lin:a.lin&&b.lin?a.lin.map((v,i)=>v-b.lin[i]):null};}\nfunction included(c,x,y,tol=0){let v=c.fn(x,y)*c.sign;if(c.eq)return Number.isFinite(v)&&Math.abs(v)<=Math.max(tol,1e-9);return Number.isFinite(v)&&(c.strict?v<0:v<=tol);}\nfunction feasible(cs,x,y,tol=0){return cs.every(c=>included(c,x,y,tol));}\nconst fields=['expr','xmin','xmax','ymin','ymax','color','opacity','grid','ticks','vertices','integers','objectiveOn','a','b','k'];let state=null;\nfunction settings(){const o={};for(const id of fields)o[id]=$(id).type==='checkbox'?$(id).checked:$(id).value;return o;}\nfunction readState(){const s=settings();s.bounds=['xmin','xmax','ymin','ymax'].map(id=>Number(s[id]));if(!s.bounds.every(Number.isFinite)||s.bounds[0]>=s.bounds[1]||s.bounds[2]>=s.bounds[3])throw Error('축 최솟값은 최댓값보다 작아야 합니다.');if(Math.max(...s.bounds.map(Math.abs))>1e6)throw Error('축 범위는 ±1,000,000 안에서 설정하세요.');const lines=s.expr.split(/\\n/).map(x=>x.trim()).filter(Boolean);if(!lines.length||lines.length>12)throw Error('식을 1~12개 입력하세요.');s.cs=lines.map((line,i)=>{try{return parseInequality(line);}catch(e){throw Error((i+1)+'번째 줄: '+e.message);}});s.a=Number(s.a);s.b=Number(s.b);s.k=Number(s.k);if(s.objectiveOn&&(![s.a,s.b,s.k].every(Number.isFinite)||(s.a===0&&s.b===0)))throw Error('이동 직선의 a, b 중 하나는 0이 아니어야 합니다.');return s;}\nfunction intersections(cs){const pts=[];for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){let A=cs[i].lin,B=cs[j].lin;if(!A||!B)continue;let d=A[0]*B[1]-B[0]*A[1];if(Math.abs(d)<1e-10)continue;let x=(A[1]*B[2]-B[1]*A[2])/d,y=(A[2]*B[0]-B[2]*A[0])/d;if(cs.every(c=>{let v=c.fn(x,y)*c.sign;return Number.isFinite(v)&&(c.eq?Math.abs(v)<=1e-8:v<=1e-8);})&&!pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<1e-7)){pts.push([x,y,!feasible(cs,x,y,1e-8)]);}}return pts;}\nconst fmt=x=>Math.abs(x)<1e-8?'0':String(Number(x.toFixed(3)));\nfunction tickStep(span){let raw=span/10,base=10**Math.floor(Math.log10(raw));return [1,2,5,10].find(n=>n*base>=raw)*base;}\nfunction graph(s){const W=1000,pad=65,[xmin,xmax,ymin,ymax]=s.bounds;let scale=Math.min((W-2*pad)/(xmax-xmin),(W-2*pad)/(ymax-ymin));const left=(W-scale*(xmax-xmin))/2,top=(W-scale*(ymax-ymin))/2,right=W-left,bottom=W-top;const X=x=>left+(x-xmin)*scale,Y=y=>bottom-(y-ymin)*scale;const invX=u=>xmin+(u-left)/scale,invY=v=>ymin+(bottom-v)/scale;\n let parts=[];const path=(d,color,width=2,dash='',extra='')=>parts.push(`<path d=\"${d}\" fill=\"none\" stroke=\"${color}\" stroke-width=\"${width}\" ${dash?'stroke-dasharray=\"'+dash+'\"':''} ${extra}/>`);\n const text=(x,y,t,size=17,anchor='middle',color='#243149')=>parts.push(`<text x=\"${x}\" y=\"${y}\" text-anchor=\"${anchor}\" font-family=\"Arial,Malgun Gothic,sans-serif\" font-size=\"${size}\" fill=\"${color}\" stroke=\"white\" stroke-width=\"4\" paint-order=\"stroke\">${t}</text>`);\n if(!s.transparent)parts.push('<rect width=\"1000\" height=\"1000\" fill=\"white\"/>');\n parts.push(`<defs><clipPath id=\"area\"><rect x=\"${left}\" y=\"${top}\" width=\"${right-left}\" height=\"${bottom-top}\"/></clipPath></defs><g clip-path=\"url(#area)\">`);\n // Shade all inequalities together. Horizontal runs reduce SVG size.\n const ineq=s.cs.filter(c=>!c.eq);const N=650,dx=(right-left)/N,dy=(bottom-top)/N;let count=0,shade=[];\n for(let row=0;row<N;row++){let start=-1,y=invY(top+(row+.5)*dy);for(let col=0;col<=N;col++){const ok=col<N&&ineq.length>0&&feasible(ineq,invX(left+(col+.5)*dx),y);if(ok){count++;if(start<0)start=col;}else if(start>=0){let x=left+start*dx,yy=top+row*dy;shade.push(`M${x.toFixed(2)} ${yy.toFixed(2)}h${((col-start)*dx+.02).toFixed(2)}v${(dy+.02).toFixed(2)}h-${((col-start)*dx+.02).toFixed(2)}Z`);start=-1;}}}\n parts.push(`<path d=\"${shade.join('')}\" fill=\"${s.color}\" fill-opacity=\"${Number(s.opacity)/100}\"/>`);\n const step=tickStep(Math.max(xmax-xmin,ymax-ymin));\n if(s.grid){for(let x=Math.ceil(xmin/step)*step;x<=xmax+step*1e-8;x+=step)path(`M${X(x)} ${top}V${bottom}`,'#dbe2ee',1);for(let y=Math.ceil(ymin/step)*step;y<=ymax+step*1e-8;y+=step)path(`M${left} ${Y(y)}H${right}`,'#dbe2ee',1);}\n const axisY=Y(0),axisX=X(0);if(ymin<=0&&ymax>=0){path(`M${left} ${axisY}H${right}`,'#243149',2);path(`M${right-10} ${axisY-5}L${right} ${axisY}L${right-10} ${axisY+5}`,'#243149',2);}if(xmin<=0&&xmax>=0){path(`M${axisX} ${bottom}V${top}`,'#243149',2);path(`M${axisX-5} ${top+10}L${axisX} ${top}L${axisX+5} ${top+10}`,'#243149',2);}\n function boundary(c,color,width=2.6){const dash=c.strict?'10 7':'';if(c.lin){const [a,b,k]=c.lin;if(a===0&&b===0)return;if(Math.abs(b)>Math.abs(a)){path(`M${X(xmin)} ${Y(-(a*xmin+k)/b)}L${X(xmax)} ${Y(-(a*xmax+k)/b)}`,color,width,dash);}else{path(`M${X(-(b*ymin+k)/a)} ${Y(ymin)}L${X(-(b*ymax+k)/a)} ${Y(ymax)}`,color,width,dash);}return;}\n  // Marching squares with shared sampled vertices and bisection for contours.\n  const M=260,vals=Array.from({length:M+1},(_,r)=>Array.from({length:M+1},(_,q)=>c.fn(xmin+(xmax-xmin)*q/M,ymax-(ymax-ymin)*r/M)));let d=[];\n  for(let r=0;r<M;r++)for(let q=0;q<M;q++){let p=[[q,r],[q+1,r],[q+1,r+1],[q,r+1]],v=[vals[r][q],vals[r][q+1],vals[r+1][q+1],vals[r+1][q]],hits=[];for(let e=0;e<4;e++){let f=(e+1)%4;if(!Number.isFinite(v[e])||!Number.isFinite(v[f])||(v[e]<0)===(v[f]<0))continue;let lo=0,hi=1,vl=v[e],valid=true;for(let it=0;it<18;it++){let t=(lo+hi)/2,gx=p[e][0]+t*(p[f][0]-p[e][0]),gy=p[e][1]+t*(p[f][1]-p[e][1]),vv=c.fn(xmin+(xmax-xmin)*gx/M,ymax-(ymax-ymin)*gy/M);if(!Number.isFinite(vv)){valid=false;break;}if((vv<0)===(vl<0))lo=t;else hi=t;}let t=(lo+hi)/2,gx=p[e][0]+t*(p[f][0]-p[e][0]),gy=p[e][1]+t*(p[f][1]-p[e][1]);let check=c.fn(xmin+(xmax-xmin)*gx/M,ymax-(ymax-ymin)*gy/M);if(valid&&Math.abs(check)<Math.max(1,Math.abs(v[e]),Math.abs(v[f]))*.001)hits.push([left+gx*(right-left)/M,top+gy*(bottom-top)/M]);}for(let h=0;h+1<hits.length;h+=2)d.push(`M${hits[h][0].toFixed(2)} ${hits[h][1].toFixed(2)}L${hits[h+1][0].toFixed(2)} ${hits[h+1][1].toFixed(2)}`);}\n  // Stitch contour segments so dashes remain continuous across sampled cells.\n  const segments=d.map(seg=>seg.match(/-?\\d+(?:\\.\\d+)?/g).map(Number));const nodes=new Map();const key=p=>p[0].toFixed(2)+','+p[1].toFixed(2);segments.forEach((v,i)=>{for(const p of [[v[0],v[1]],[v[2],v[3]]]){let k=key(p);if(!nodes.has(k))nodes.set(k,[]);nodes.get(k).push(i);}});const used=new Set();let chains=[];\n  function walk(i,start){let cur=start,out=`M${cur[0]} ${cur[1]}`;while(i!==undefined&&!used.has(i)){used.add(i);let v=segments[i],a=[v[0],v[1]],b=[v[2],v[3]];cur=key(cur)===key(a)?b:a;out+=`L${cur[0]} ${cur[1]}`;i=nodes.get(key(cur)).find(n=>!used.has(n));}chains.push(out);}\n  segments.forEach((v,i)=>{if(!used.has(i)){let a=[v[0],v[1]],b=[v[2],v[3]];if(nodes.get(key(a)).length===1)walk(i,a);else if(nodes.get(key(b)).length===1)walk(i,b);}});segments.forEach((v,i)=>{if(!used.has(i))walk(i,[v[0],v[1]]);});path(chains.join(''),color,width,dash);\n }\n s.cs.forEach((c,i)=>boundary(c,palette[i%palette.length]));if(s.objectiveOn)boundary({lin:[s.a,s.b,-s.k],strict:false},'#df8130',3.5);\n let integerCount=0,integerLimit=false;if(s.integers){let total=(Math.floor(xmax)-Math.ceil(xmin)+1)*(Math.floor(ymax)-Math.ceil(ymin)+1);if(total>10000)integerLimit=true;else for(let x=Math.ceil(xmin);x<=xmax;x++)for(let y=Math.ceil(ymin);y<=ymax;y++)if(feasible(s.cs,x,y,1e-10)){integerCount++;parts.push(`<circle cx=\"${X(x)}\" cy=\"${Y(y)}\" r=\"3.5\" fill=\"#243149\"/>`);}}\n let points=intersections(s.cs);if(s.vertices)points.forEach(([x,y,open],i)=>{if(x<xmin||x>xmax||y<ymin||y>ymax)return;parts.push(`<circle cx=\"${X(x)}\" cy=\"${Y(y)}\" r=\"5\" fill=\"${open?'white':'#243149'}\" stroke=\"#243149\" stroke-width=\"2\"/>`);text(X(x)+9,Y(y)+(i%2?-13:25),`(${fmt(x)}, ${fmt(y)})`,16,'start');});\n parts.push('</g>');if(ymin<=0&&ymax>=0)text(right+17,axisY+6,'x',22);if(xmin<=0&&xmax>=0)text(axisX,top-16,'y',22);\n if(s.ticks){let ty=Math.min(bottom+22,Math.max(top+22,axisY+25)),tx=Math.min(right-6,Math.max(left-6,axisX-12));for(let x=Math.ceil(xmin/step)*step;x<=xmax+step*1e-8;x+=step)text(X(x),ty,fmt(x),16);for(let y=Math.ceil(ymin/step)*step;y<=ymax+step*1e-8;y+=step)if(Math.abs(y)>step*1e-8)text(tx,Y(y)+5,fmt(y),16,'end');}\n return {svg:`<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1000\" height=\"1000\" viewBox=\"0 0 1000 1000\">${parts.join('')}</svg>`,count,integerCount,integerLimit,points};\n}\nlet currentSVG='',generation=0;\nfunction draw(){try{const s=readState();const result=graph(s);state=s;currentSVG=result.svg;$('error').textContent='';$('title').textContent=presets[Number($('preset').value)]?.[1]===s.expr?presets[Number($('preset').value)][0]:(s.cs.some(c=>!c.eq)?'공통 영역':'그래프');$('legend').replaceChildren();s.cs.forEach((c,i)=>{let el=document.createElement('span'),sw=document.createElement('i');sw.className='swatch';sw.style.borderColor=palette[i%palette.length];sw.style.borderTopStyle=c.strict?'dashed':'solid';el.append(sw,document.createTextNode(c.text));$('legend').append(el);});let gen=++generation;svgToCanvas(currentSVG,$('plot'),1000).catch(e=>{if(gen===generation)$('error').textContent=e.message;});fit();}catch(e){$('error').textContent=e.message;state=null;currentSVG='';}}\nfunction svgToCanvas(svg,canvas,size){return new Promise((resolve,reject)=>{let img=new Image(),url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));img.onload=()=>{canvas.width=size;canvas.height=size;canvas.getContext('2d').clearRect(0,0,size,size);canvas.getContext('2d').drawImage(img,0,0,size,size);URL.revokeObjectURL(url);resolve(canvas);};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('그래프 이미지 생성에 실패했습니다.'));};img.src=url;});}\n$('draw').onclick=draw;\nfor(const id of fields.filter(id=>id!=='expr'))$(id).addEventListener('change',draw);$('k').addEventListener('input',draw);$('opacity').addEventListener('input',draw);$('expr').addEventListener('keydown',e=>{if(e.ctrlKey&&e.key==='Enter')draw();});\nconst groupEls={};presets.forEach((p,i)=>{const gname=(p[4]&&p[4].group)||'18차시';if(!groupEls[gname]){const g=document.createElement('optgroup');g.label=gname+' 문제';groupEls[gname]=g;$('preset').append(g);}const opt=document.createElement('option');opt.value=i;opt.textContent=p[0];groupEls[gname].append(opt);});\n$('preset').onchange=()=>{const p=presets[Number($('preset').value)];$('expr').value=p[1];['xmin','xmax','ymin','ymax'].forEach((id,i)=>$(id).value=p[2][i]);$('objectiveOn').checked=false;$('integers').checked=Number($('preset').value)===8;const kr=(p[4]&&p[4].krange)||[-50,50,0.1];['k','kNum'].forEach(id=>{$(id).min=kr[0];$(id).max=kr[1];$(id).step=kr[2];});if(p[3])['a','b','k'].forEach((id,i)=>$(id).value=p[3][i]);$('kNum').value=$('k').value;draw();};$('preset').value='4';$('preset').onchange();\n\nfunction fit(){const w=$('plotWrap'),c=$('plot');const s=Math.max(120,Math.floor(Math.min(w.clientWidth,w.clientHeight)));c.style.width=s+'px';c.style.height=s+'px';}\nfunction linkRange(rid,nid){const r=$(rid),n=$(nid);\n r.addEventListener('input',()=>{n.value=r.value;});\n n.addEventListener('input',()=>{if(n.value!==''&&Number.isFinite(Number(n.value))){r.value=n.value;draw();}});\n n.addEventListener('change',()=>{let v=Number(n.value);if(n.value===''||!Number.isFinite(v))v=Number(r.value);v=Math.min(Number(r.max),Math.max(Number(r.min),v));r.value=v;n.value=r.value;draw();});\n}\nlinkRange('opacity','opacityNum');linkRange('k','kNum');\nif(window.ResizeObserver)new ResizeObserver(fit).observe($('plotWrap'));else addEventListener('resize',fit);\n</script></html>\n";
  const programUnit = CURRICULUM.find((unit) => unit.sidebarHidden);
  if (programUnit && programUnit.topics[0]) {
    programUnit.topics[0].slides.push({
      type: 'game',
      title: '부등식의 영역',
      render(container) {
        const card = container.closest('.slide-card');
        if (card) card.classList.add('slide-card--inequality');
        container.innerHTML = '';
        const toolbar = document.createElement('div');
        toolbar.className = 'inequality-toolbar';
        const title = document.createElement('h2');
        title.textContent = '부등식의 영역';
        const expand = document.createElement('button');
        expand.type = 'button';
        expand.textContent = '전체 화면으로 보기';
        const frame = document.createElement('iframe');
        frame.className = 'inequality-frame';
        frame.title = '부등식의 영역 그리기 프로그램';
        frame.allowFullscreen = true;
        frame.srcdoc = inequalityHTML;
        const notice = document.createElement('span');
        notice.className = 'inequality-fullscreen-notice';
        notice.setAttribute('role', 'status');
        expand.addEventListener('click', async () => {
          try {
            if (!frame.requestFullscreen) throw new Error('unsupported');
            await frame.requestFullscreen();
            notice.textContent = '';
          } catch (error) {
            notice.textContent = '이 브라우저에서는 전체 화면을 사용할 수 없습니다.';
          }
        });
        toolbar.append(title, notice, expand);
        container.append(toolbar, frame);
      }
    });
  }
}
