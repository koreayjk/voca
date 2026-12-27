const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
const fs=require('fs');const W=__dirname+'/';
const font=fs.readFileSync('/home/user/voca/marketing/fonts/NotoSansKR-Bold.ttf').toString('base64');
const FF=`@font-face{font-family:KR;src:url(data:font/ttf;base64,${font})}`;
function solve(A,b){const n=8;for(let i=0;i<n;i++){let m=i;for(let r=i;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let r=0;r<n;r++)if(r!==i){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i];}}return b.map((v,i)=>v/A[i][i]);}
function m3(w,h,q){const s=[[0,0],[w,0],[w,h],[0,h]],A=[],b=[];s.forEach(([x,y],i)=>{const[u,v]=q[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v);});const[a,c,e,d,f,g,k,l]=solve(A,b);return `matrix3d(${[a,d,0,k,c,f,0,l,0,0,1,0,e,g,0,1].join(',')})`;}
const wrap=(css,b,bg='transparent')=>`<!doctype html><meta charset=utf-8><style>${FF}*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:${bg};overflow:hidden;font-family:KR}${css}</style>${b}`;
const sub=(t,y=300)=>wrap(`.s{position:absolute;left:60px;right:60px;top:${y}px;text-align:center;font-size:66px;line-height:1.36;color:#fff;word-break:keep-all;letter-spacing:-.02em;-webkit-text-stroke:10px rgba(10,14,20,.88);paint-order:stroke fill;text-shadow:0 4px 22px rgba(0,0,0,.55)}.s b{color:#F6D27A}`,`<div class=s>${t}</div>`);
const tests=[['window','창문'],['promise','약속'],['address','주소'],['winter','겨울'],['bridge','다리']];
// 종이 위 글자: X/Y/회전은 렌더된 프레임을 보고 맞춘다
const P=JSON.parse(fs.existsSync(W+'pos.json')?fs.readFileSync(W+'pos.json'):'{}');
const pg_=P.page||{x:300,y:640,w:720,r:0}, sh=P.sheet||{x:170,y:560,w:740,r:0};
const pages={
 page:wrap(`.p{position:absolute;left:${pg_.x}px;top:${pg_.y}px;width:${pg_.w}px;transform:rotate(${pg_.r}deg);font-family:'Liberation Serif',Georgia,serif;font-size:80px;line-height:1.62;color:#2b2420}.p mark{background:linear-gradient(#ffd84d99,#ffd84d99);color:inherit;padding:2px 8px;margin:0 -8px;border-radius:8px}`,`<div class=p>He bowed, and <mark>addressed</mark> the cat as though it were a king.</div>`),
 sheet:wrap(`.p{position:absolute;left:0;top:0;width:800px;height:1130px;transform-origin:0 0;transform:${m3(800,1130,[[135,421],[905,424],[975,1566],[76,1568]])};color:#24282d;padding:64px 60px 0 70px}.h{display:flex;justify-content:space-between;align-items:flex-end;font-size:54px;border-bottom:5px solid #24282d;padding-bottom:20px;margin-bottom:18px}.h b{color:#c8322a;font-size:132px;line-height:.85}.r{display:flex;align-items:center;font-size:64px;height:158px;border-bottom:2px solid #8f8a86;position:relative;padding-left:104px}.r span{width:320px}.r svg{position:absolute;left:0;top:30px}.k{background:#ffd23f73}`,`<div class=p><div class=h><span>영단어 시험</span><b>100</b></div>${tests.map(([e,k])=>`<div class="r ${e=='address'?'k':''}"><span>${e}</span>${k}<svg width=92 height=94 viewBox="0 0 110 106" fill=none stroke=#c8322a stroke-width=8 stroke-linecap=round><path d="M60 8C25 6 8 32 10 56c3 28 28 42 54 38 26-5 40-28 34-52C92 20 72 10 48 14"/></svg></div>`).join('')}</div>`),
 cam:wrap(`.f{position:absolute;left:${(P.cam||{x:215}).x}px;top:${(P.cam||{y:540}).y}px;width:830px;height:760px}.f i{position:absolute;width:110px;height:110px;border:9px solid #fff;filter:drop-shadow(0 0 8px #0008)}.a{left:0;top:0;border-right:0!important;border-bottom:0!important}.b{right:0;top:0;border-left:0!important;border-bottom:0!important}.c{left:0;bottom:0;border-right:0!important;border-top:0!important}.d{right:0;bottom:0;border-left:0!important;border-top:0!important}`,`<div class=f><i class=a></i><i class=b></i><i class=c></i><i class=d></i></div>`),
 s1:sub('고양이에게<br><b>‘주소’했다?</b>',1090).replace('font-size:66px','font-size:100px'), s2:sub('고양이한테… 주소를?'), s3:sub('분명히 <b>아는 단어</b>였다'), s4:sub('시험에서도 맞은 단어'),
 s5a:sub('아, 주소를 물어봤나 보다.'), s5b:sub('그럴듯했다.<br><b>그래서 안 찾아봤다</b>'), s6:sub('이번엔<br><b>IM VOCA로 찾아봤다</b>',270),
 s7a:sub('아, address가 ‘주소’가 아니라'), s7b:sub('여기선 <b>‘말을 걸다’</b>라는 뜻이었네!'), s8a:sub('안녕하십니까.'), s8b:sub('고양이에게 <b>말을 걸었다</b>'),
};
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
 const pg=await(await b.newContext({viewport:{width:1080,height:1920}})).newPage();
 for(const[k,h]of Object.entries(pages)){await pg.setContent(h);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(120);await pg.screenshot({path:W+k+'.png',omitBackground:true});}
 await pg.setViewportSize({width:783,height:1248});await pg.goto('file:///home/user/voca/marketing/cards/app-screen-ko.html');
 await pg.addStyleTag({content:FF+`body{font-family:Inter,KR,sans-serif!important}`});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(250);await pg.screenshot({path:W+'app.png'});
 const p2=await(await b.newContext({viewport:{width:720,height:1280},deviceScaleFactor:1.5})).newPage();
 const U='file:///home/user/voca/marketing/cards/',L=encodeURIComponent('모르는 단어가 아니었다.');
 for(const[o,u]of[['mean','payoff.html?lang=ko&kind=mean'],['rev','payoff.html?lang=ko&kind=rev'],['end-yt','endcard-emo-ko.html?ch=yt&l1='+L],['end-ig','endcard-emo-ko.html?ch=ig&l1='+L]]){
  await p2.goto(U+u);await p2.addStyleTag({content:FF+`body{font-family:Inter,KR,sans-serif!important}`});await p2.evaluate(()=>document.fonts.ready);await p2.waitForTimeout(500);await p2.screenshot({path:W+o+'.png'});}
 await b.close();})();
