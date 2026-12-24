// 레벨테스트 이분탐색 시뮬레이터 (2026-12-24)
//
// 비회원에게 6문항에서 잠정 결과를 주기로 하면서, "그 잠정값이 얼마나
// 틀리는가"를 추측하지 않으려고 만들었다. index.html 의 _ltRound/_ltAnswer/
// _ltFinish 로직을 그대로 옮겼다.
//
//   node marketing/tools-ltsim.js
//
// 실측(11실력 × 4000회):
//   지금(끝까지)  11.3문항  오차 0      ±1 100%
//   6문항 / lo     6.9문항  오차 1.43   ±1 68%   2이상 32%
//   6문항 / mid    6.9문항  오차 1.17   ±1 72%   2이상 28%   ← 채택
//   8문항 / mid    9.1문항  오차 1.06   ±1 76%   2이상 24%
//
// ⚠️ pCorrect 는 가정이다(아는 레벨 0.90 / 경계 0.55 / 모르는 레벨 0.25).
//    실제 응답 데이터가 쌓이면 여기를 실측값으로 바꾸고 다시 돌린다.
const LT_PER_ROUND=4, LT_PASS=3, LEVELS=[...Array(12)].map((_,i)=>i+1);
function pCorrect(T,L){ if(L<=T) return 0.90; if(L===T+1) return 0.55; return 0.25; }
function finish(level,right){
  const start=Math.min(level+((right>=LT_PASS||level>LEVELS[0])?1:0),12);
  return Math.max(1,start);
}
// mode: 'full' | {stop:n, pick:'lo'|'mid'}
function run(T, mode){
  let lo=1, hi=12, asked=0, right=0;
  while(lo<hi){
    if(mode!=='full' && asked>=mode.stop){
      const lv = mode.pick==='mid' ? Math.floor((lo+hi)/2) : lo;
      return {lv:finish(lv,right), asked};
    }
    const mid=Math.floor((lo+hi+1)/2);
    let at=0; right=0;
    while(true){
      if(Math.random()<pCorrect(T,mid)) right++;
      at++; asked++;
      if(at>=LT_PER_ROUND || right>=LT_PASS || (at-right)>LT_PER_ROUND-LT_PASS) break;
    }
    if(right>=LT_PASS) lo=mid; else hi=mid-1;
  }
  return {lv:finish(lo,right), asked};
}
const N=4000, Ts=[2,3,4,5,6,7,8,9,10,11,12];
const variants=[
  ['지금(끝까지)','full'],
  ['6/lo',{stop:6,pick:'lo'}],
  ['6/mid',{stop:6,pick:'mid'}],
  ['8/mid',{stop:8,pick:'mid'}],
];
const rows=[];
for(const [name,mode] of variants){
  let dS=0,within1=0,bad=0,aS=0,c=0;
  for(const T of Ts) for(let i=0;i<N;i++){
    const full=run(T,'full'), v=(mode==='full')?full:run(T,mode);
    const d=Math.abs(v.lv-full.lv);
    dS+=d; if(d<=1)within1++; if(d>=2)bad++; aS+=v.asked; c++;
  }
  rows.push({변형:name, 평균문항:(aS/c).toFixed(1), 평균오차:(dS/c).toFixed(2),
             '±1이내':(100*within1/c).toFixed(0)+'%', '2이상':(100*bad/c).toFixed(0)+'%'});
}
console.table(rows);
