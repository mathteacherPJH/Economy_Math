// 원/달러 환율(유럽중앙은행 ECB 공식 고시, Frankfurter API)을 받아
// 사이트 안의 fx-data.js 파일로 저장한다. 학교망처럼 외부 API가 막힌
// 곳에서도 사이트(github.io)만 열리면 그래프와 계산이 되도록 하기 위함.
// GitHub Actions(.github/workflows/update-fx.yml)가 매일 자동 실행한다.
import { writeFileSync } from 'node:fs';

const end = new Date();
const start = new Date();
start.setFullYear(end.getFullYear() - 1);
const ymd = (d) => d.toISOString().slice(0, 10);

const url = `https://api.frankfurter.dev/v1/${ymd(start)}..${ymd(end)}?from=USD&to=KRW`;
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
const rows = Object.keys(data.rates || {}).sort()
  .map((d) => [d, Math.round(data.rates[d].KRW * 100) / 100]);
if (rows.length < 20) throw new Error('환율 데이터가 너무 적습니다.');

const body = rows.map((r) => `  ["${r[0]}", ${r[1]}]`).join(',\n');
writeFileSync('fx-data.js',
`/* 자동 생성 파일 — 직접 고치지 마세요 (.github/scripts/update-fx.mjs).
 * 원/달러 환율, 자료: 유럽중앙은행(ECB) 공식 고시 환율 (Frankfurter API) */
window.FX_DATA = {
  source: '유럽중앙은행(ECB)',
  latest: '${rows[rows.length - 1][0]}',
  rates: [
${body}
  ]
};
`);
console.log(`saved ${rows.length} rows, latest ${rows[rows.length - 1][0]}`);
