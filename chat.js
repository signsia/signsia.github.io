/* Sign & Sia customer chat: answers common questions from the page's own data
   (L, TYPES, free, booked, fd and, on the prices page, PRICES and CASH), and hands
   anything else to WhatsApp with the customer's question already typed. No server. */
(function(){
const WA='201093818303',TEL='01093818303';
const S=window.SS;if(!S)return;
const {L,TYPES,free,booked,fd}=S,PRICES=S.PRICES,CASH=S.CASH;
const ar=()=>S.lang!=='en';
const tx=(a,e)=>ar()?a:e;
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=x=>Number(x).toLocaleString('en-US');
const sz=s=>`<span dir="ltr" style="unicode-bidi:isolate">${s.replace('×',' × ')}</span> ${tx('سم','cm')}`;
const waLink=m=>'https://wa.me/'+WA+'?text='+encodeURIComponent(m);
const waBtn=(m,lab)=>`<a class="ssc-wa" href="${waLink(m)}" target="_blank" rel="noopener">${lab||tx('كلمنا على واتساب','Chat on WhatsApp')}</a>`;
const PR=!!PRICES;
const pl=(n,one,few)=>n>=3&&n<=10?`${n} ${few}`:`${n} ${one}`;
const locName=l=>ar()?l.ar+(l.arL?' – '+l.arL:''):l.en+(l.enL?' – '+l.enL:'');
const tName=k=>ar()?TYPES[k].ar:TYPES[k].en;
const track_=(n,p)=>{try{track(n,p)}catch(e){}};

/* ---------- answers ---------- */
/* where the pins sit in each map picture (% from the top), so the crop shows them */
const MAPY=[42,56,50,50,53,68,54,51,66,62,58,18,35,61,58,66,53];
function locCard(i){
  const l=L[i];
  return `<div class="ssc-loc"><b>${E(locName(l))}</b><small>${E(tName(l.type))} · ${sz(l.size)}</small>
    <a class="ssc-map" href="${E(S.mapUrl?S.mapUrl(i):'#')}" target="_blank" rel="noopener"><img src="img/maps/${i+1}.webp" alt="" loading="lazy" style="object-position:50% ${MAPY[i]??50}%"><span>${tx('افتح على خرائط جوجل ↗','Open in Google Maps ↗')}</span></a>${
    l.f?`<ul>${l.f.map(x=>`<li>${E(ar()?x[0]:x[1])}</li>`).join('')}</ul>`:''}${
    PR?`<small>${tx('يبدأ من','From')} <b>${N(Math.min(...PRICES[l.size].map(p=>p[1])))}</b> ${tx('جنيه للوحة في الشهر','EGP per panel a month')}</small>`:''}</div>`;
}
const A={
  hi:()=>tx('أهلًا بيك في ساين & سيا 👋<br>أنا هنا أرد على أسئلتك عن اللوحات الإعلانية في مدينة السادات. اختار سؤال أو اكتب سؤالك.',
            'Welcome to Sign & Sia 👋<br>Ask me about billboards in Sadat City. Pick a question or type yours.'),
  /* availability changes daily, so the team answers it on WhatsApp */
  avail:(ls)=>{
    const where=ls&&ls.length?ls.map(i=>locName(L[i])).join(' / '):'';
    return tx('عشان تعرف الأماكن المتاحة دلوقتي ومواعيد الحجز بالظبط، كلمنا على واتساب وهنرد عليك بالمتاح على طول.',
              'For the locations free right now and exact booking dates, message us on WhatsApp and we will reply with what is available.')+
      waBtn(where?tx(`السلام عليكم، عاوز أعرف المتاح في: ${where}`,`Hello, what is available at: ${where}?`)
                 :tx('السلام عليكم، عاوز أعرف الأماكن المتاحة دلوقتي','Hello, which locations are free now?'));
  },
  locs:()=>tx(`عندنا <b>${L.length}</b> مكان في أهم شوارع ومداخل مدينة السادات:`,`We have <b>${L.length}</b> locations on Sadat City's main streets and entrances:`)+
      `<ul class="ssc-list">${L.map((l,i)=>`<li><button data-loc="${i}">${E(locName(l))}</button><span>${sz(l.size)}</span></li>`).join('')}</ul>`,
  types:()=>tx('عندنا 3 أنواع، كلها بانر عاكس وعليها طبقة حماية ضد الكسر:','Three types, all reflective banner with an anti-break layer:')+
      `<ul class="ssc-list">${Object.keys(TYPES).map(k=>`<li><b>${E(tName(k))}</b><span>${TYPES[k].sizes.map(sz).join(' · ')}</span></li>`).join('')}</ul>`,
  price:()=>{
    if(!PR)return tx('السعر بيختلف حسب المقاس والمكان ومدة الحجز (3 أو 6 أو 12 شهر). ابعتلنا المكان والمقاس اللي يناسبك ونبعتلك عرض السعر على واتساب على طول.',
                     'Prices depend on size, location and booking length (3, 6 or 12 months). Send us what you need and we will send a quote on WhatsApp.')+waBtn(tx('محتاج عرض سعر للوحات الإعلانية','I need a billboard quote'));
    const head=`<tr><th>${tx('المقاس','Size')}</th><th>${tx('3 شهور','3 mo')}</th><th>${tx('6 شهور','6 mo')}</th><th>${tx('12 شهر','12 mo')}</th></tr>`;
    return tx('سعر اللوحة الواحدة في الشهر (جنيه):','Price per panel per month (EGP):')+
      `<table class="ssc-t">${head}${Object.entries(PRICES).map(([s,p])=>`<tr><td>${sz(s)}</td>${p.map(x=>`<td>${N(x[1])}</td>`).join('')}</tr>`).join('')}</table>`+
      (CASH&&CASH['140×90']?tx(`<small>عرض كاش لمقاس 140 × 90: <b>${N(CASH['140×90'])}</b> جنيه في الشهر لمدة 12 شهر، مقدم 50% والباقي بعد التسليم.</small>`,
        `<small>Cash offer for 140 × 90: <b>${N(CASH['140×90'])}</b> EGP a month for 12 months, 50% down, rest on delivery.</small>`):'');
  },
  pay:()=>PR?tx('مقدم 3 شهور 35%، و6 و12 شهر 25%، ومتاح تقسيط 25% كل 3 شهور.','3 months: 35% down; 6 and 12 months: 25% down; installments of 25% every 3 months.')
           :tx('نظام الدفع بيتحدد مع عرض السعر، ومتاح تقسيط. ابعتلنا ونوضحلك كل التفاصيل.','Payment terms come with the quote, and installments are available. Message us for details.')+waBtn(tx('عاوز أعرف نظام الدفع والتقسيط','Payment and installment terms?')),
  disc:()=>tx('فيه <b>خصم 10%</b> لو انت:<ul class="ssc-dots"><li>شركة تطوير عقاري</li><li>عيادة</li><li>من خارج مدينة السادات</li></ul>اختار الخصم في آخر خطوة وانت بتحجز.',
              '<b>10% off</b> if you are:<ul class="ssc-dots"><li>A real estate developer</li><li>A clinic</li><li>From outside Sadat City</li></ul>Pick it in the last booking step.'),
  book:()=>tx('الحجز من الموقع في 4 خطوات:<ol class="ssc-dots"><li>اختار نوع اليفطة</li><li>اختار المكان</li><li>اختار العدد والمدة</li><li>اكتب اسمك ورقمك وابعت الطلب على واتساب</li></ol>',
              'Book on the site in 4 steps:<ol class="ssc-dots"><li>Pick the sign type</li><li>Pick the location</li><li>Pick quantity and duration</li><li>Add your name and number and send on WhatsApp</li></ol>')+
      `<a class="ssc-wa ssc-go" href="#booking">${tx('ابدأ الحجز','Start booking')}</a>`,
  design:()=>(PR?tx('كل الباقات بتشمل تصميم وتغيير البانر لأول مرة. ','Every package includes designing and changing the banner the first time. '):'')+
      tx('ولو محتاج تصميم أو طباعة أو تصنيع يافطة لمحلك، ابعتلنا التفاصيل على واتساب.','Need design, printing or a sign for your shop? Send us the details on WhatsApp.')+waBtn(tx('محتاج تصميم / طباعة / يافطة','I need design / printing / a sign')),
  human:()=>tx(`تقدر تكلمنا على واتساب أو تتصل بينا على <a href="tel:${TEL}" dir="ltr" style="unicode-bidi:isolate">01 093 818 303</a>`,
               `Message us on WhatsApp or call <a href="tel:${TEL}" dir="ltr" style="unicode-bidi:isolate">01 093 818 303</a>`)+waBtn(tx('السلام عليكم، عندي استفسار','Hello, I have a question')),
  where:()=>tx('إحنا في مدينة السادات، وكل لوحاتنا في شوارع ومداخل المدينة.','We are in Sadat City, and all our billboards are on its streets and entrances.')+waBtn(tx('عاوز عنوان المكتب','Office address please'),tx('اسألنا عن العنوان','Ask for the address')),
};
/* "help me pick": two questions, then the locations whose own highlights match */
const AUD=[
  ['ent',()=>tx('الداخلين على المدينة','People entering the city'),['مدخل']],
  ['mall',()=>tx('رواد المولات والمحلات','Mall and shop visitors'),['مول']],
  ['home',()=>tx('سكان الكمبوندات','Compound residents'),['كمبوند']],
  ['edu',()=>tx('الطلبة والجامعات','Students and universities'),['جامعه','كليه','مدرسه']],
  ['busy',()=>tx('أي حد، أكتر مكان زحمة','Everyone: the busiest spots'),['حيوي','زحمه','ميدان','اشاره','الرئيسيه','دوران']],
];
const SZ=[
  ['s',()=>tx('صغيرة ومتكررة على الطريق (140 × 90)','Small, repeated along the road (140 × 90)'),['140×90']],
  ['m',()=>tx('متوسطة (210 × 120 أو 300 × 165)','Medium (210 × 120 or 300 × 165)'),['210×120','300×165']],
  ['l',()=>tx('كبيرة ميجا (400 × 200)','Large Mega (400 × 200)'),['400×200']],
  ['any',()=>tx('مش فارقة','No preference'),null],
];
const text=l=>norm([l.ar,l.arL,...(l.f||[]).map(x=>x[0])].join(' '));
let pickAud=null;
const opts=(arr,attr)=>`<div class="ssc-sugg one">${arr.map(([k,lab])=>`<button type="button" ${attr}="${k}">${lab()}</button>`).join('')}</div>`;
A.guide=()=>{pickAud=null;return tx('هساعدك تختار في سؤالين 👇<br><b>إعلانك عاوزه يوصل لمين أكتر؟</b>','Two quick questions 👇<br><b>Who should your ad reach most?</b>')+opts(AUD,'data-aud')};
function guideSize(k){pickAud=k;return tx('<b>تحب اليافطة تكون مقاسها إيه؟</b>','<b>What sign size do you prefer?</b>')+opts(SZ,'data-gsz')}
function guideResult(k){
  const kw=AUD.find(a=>a[0]===pickAud)[2],sizes=(SZ.find(a=>a[0]===k)||[])[2];
  const byAud=L.map((l,i)=>i).filter(i=>kw.some(w=>text(L[i]).includes(w)));
  let hits=byAud.filter(i=>!sizes||sizes.includes(L[i].size)),note='';
  if(!hits.length){hits=byAud;note=tx('مفيش مكان بالمقاس ده للجمهور ده، فدي أقرب الأماكن ليه:','No spot has that size for this audience, so here are the closest:')}
  else note=hits.length===1?tx('ده أنسب مكان ليك:','This spot fits you best:'):tx('دي أنسب الأماكن ليك:','These spots fit you best:');
  hits=hits.slice(0,4);
  const names=hits.map(i=>locName(L[i])).join(' / ');
  return note+hits.map(locCard).join('')+
    tx('<small>عشان تعرف المتاح منهم دلوقتي، ابعتلنا على واتساب.</small><br>','<small>Ask us on WhatsApp which of these are free now.</small><br>')+
    waBtn(tx(`السلام عليكم، مهتم بالأماكن دي: ${names}. إيه المتاح منها؟`,`Hello, I'm interested in: ${names}. Which are free?`));
}
const CHIPS=()=>[['guide',tx('ساعدني أختار مكان','Help me pick a spot')],['avail',tx('إيه المتاح دلوقتي؟','What is free now?')],['price',tx('الأسعار','Prices')],['types',tx('الأنواع والمقاسات','Types & sizes')],
  ['locs',tx('كل الأماكن','All locations')],['book',tx('إزاي أحجز؟','How to book?')],['disc',tx('الخصومات','Discounts')],['pay',tx('الدفع والتقسيط','Payment')],
  ['design',tx('تصميم وطباعة','Design & print')],['human',tx('كلم حد من الفريق','Talk to us')]];

/* ---------- understanding free text ---------- */
const norm=s=>String(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْـ]/g,'').replace(/\s+/g,' ').trim();
const KW=[
  ['price',['سعر','اسعار','بكام','كام','تكلف','تكلفه','فلوس','جنيه','price','cost','how much']],
  ['pay',['تقسيط','قسط','مقدم','دفع','كاش','installment','payment','pay']],
  ['disc',['خصم','عرض','تخفيض','discount','offer']],
  ['guide',['اختار','انسب','ساعدني','تنصحني','انهي مكان','افضل مكان','recommend','suggest','best']],
  ['avail',['متاح','فاضي','فاضيه','موجود','available','free']],
  ['types',['مقاس','مقاسات','نوع','انواع','حجم','ميجا','دهبي','شبكه','خامه','بانر','size','type','mega']],
  ['book',['احجز','حجز','ازاي','خطوات','book','reserve']],
  ['design',['لوجو','لوغو','logo','تصميم','طباعه','يافطه لمحل','تصنيع','كلادينج','سوشيال','design','print']],
  ['where',['عنوان','مكانكم','فين مكتب','مقركم','address','office']],
  ['locs',['اماكن','الاماكن','مكان','شوارع','locations','where']],
  ['human',['موظف','حد','اتصل','رقم','تليفون','كلم','call','phone','human','agent']],
];
function findLocs(q){
  const n=norm(q),hits=[];
  L.forEach((l,i)=>{
    const parts=[l.ar,...(l.arL||'').split(/[-–·]/),l.en,...(l.enL||'').split(/[-–·]/)].map(norm).filter(p=>p.length>2);
    const words=parts.flatMap(p=>[p,...p.split(' ').filter(w=>w.length>3&&!['امام','بجوار','مدخل','المحور','المركزي','شارع','طريق','مدينه','السادات','opposite','entrance','central','axis'].includes(w))]);
    if(words.some(w=>n.includes(w)))hits.push(i);
  });
  return hits;
}
function answer(q){
  const n=norm(q);
  if(/^(اهلا|السلام|سلام|hi|hello|هاي|صباح|مساء)/.test(n))return A.hi();
  const locs=findLocs(q);
  const ints=KW.filter(([,ws])=>ws.some(w=>n.includes(norm(w)))).map(([k])=>k);
  if(ints.includes('avail'))return A.avail(locs.length<=4?locs:[]);
  if(locs.length&&locs.length<=4){
    let h=locs.map(locCard).join('');
    if(ints.includes('price')&&!PR)h+=A.price();
    return h+`<a class="ssc-wa ssc-go" href="#booking">${tx('احجز','Book')}</a>`;
  }
  const best=ints.find(k=>k!=='locs')||ints[0];
  if(best)return A[best]();
  return null;
}

/* ---------- UI ---------- */
const css=`
#ssc-btn{position:fixed;bottom:20px;left:20px;z-index:9998;display:flex;align-items:center;gap:8px;background:#3b0f6b;color:#fff;border:0;border-radius:999px;padding:13px 18px 13px 16px;font-size:15px;font-weight:600;line-height:1;font-family:inherit;box-shadow:0 6px 20px rgba(59,15,107,.35);cursor:pointer}
#ssc-btn svg{width:22px;height:22px}
#ssc{position:fixed;bottom:20px;left:20px;z-index:9999;width:370px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 40px);background:#fff;border-radius:20px;box-shadow:0 18px 50px rgba(29,20,40,.28);display:none;flex-direction:column;overflow:hidden;font-family:inherit;direction:rtl}
#ssc.en{direction:ltr}#ssc.open{display:flex}
#ssc header{background:#3b0f6b;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
#ssc header .av{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center}
#ssc header .av img{width:20px}
#ssc header b{display:block;font-size:15px}#ssc header small{opacity:.75;font-size:12px}
#ssc header button{margin-inline-start:auto;background:none;border:0;color:#fff;font-size:24px;cursor:pointer;line-height:1;padding:4px}
#ssc .log{flex:1;overflow-y:auto;padding:14px;background:#f6f3fa;display:flex;flex-direction:column;gap:10px}
#ssc .m{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.65;color:#1d1428;background:#fff;border:1px solid #e7e1ee;align-self:flex-start;border-start-start-radius:4px}
#ssc .m.u{align-self:flex-end;background:#3b0f6b;color:#fff;border-color:#3b0f6b;border-start-start-radius:16px;border-start-end-radius:4px}
#ssc .chips{display:flex;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px;padding:10px 12px;border-top:1px solid #e7e1ee;background:#fff}
#ssc .chips button{flex:none;white-space:nowrap;border:1px solid #d9cde8;background:#fff;color:#3b0f6b;border-radius:999px;padding:6px 11px;font-size:13px;font-weight:500;font-family:inherit;cursor:pointer}
#ssc .chips button:hover{background:#ece6f4}
#ssc form{display:flex;gap:8px;padding:10px 12px 12px;background:#fff}
#ssc input{flex:1;border:1px solid #e7e1ee;border-radius:999px;padding:10px 14px;font-size:14px;font-family:inherit;outline:none}
#ssc input:focus{border-color:#3b0f6b}
#ssc form button{background:#3b0f6b;color:#fff;border:0;border-radius:50%;width:40px;height:40px;cursor:pointer;font-size:17px}
#ssc .ssc-wa{display:inline-block;margin-top:8px;background:#1f9d55;color:#fff!important;text-decoration:none;border-radius:999px;padding:7px 14px;font-weight:600;font-size:13px}
#ssc .ssc-go{background:#3b0f6b}
#ssc .ssc-list{list-style:none;margin:6px 0;padding:0}
#ssc .ssc-list li{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed #e7e1ee;font-size:13px}
#ssc .ssc-list li:last-child{border:0}
#ssc .ssc-list span{color:#6c6377;white-space:nowrap}
#ssc .ssc-list button{background:none;border:0;padding:0;color:#3b0f6b;font-size:13px;font-weight:600;font-family:inherit;text-align:start;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
#ssc .ssc-dots{margin:6px 0;padding-inline-start:20px}
#ssc .ssc-loc{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px dashed #e7e1ee}
#ssc .ssc-loc small{color:#6c6377;font-size:12.5px}#ssc .ssc-loc ul{margin:4px 0 0;padding-inline-start:18px;font-size:12.5px}
#ssc .ok{color:#1f9d55}
#ssc .ssc-t{border-collapse:collapse;margin:6px 0;font-size:12.5px;width:100%}
#ssc .ssc-t td,#ssc .ssc-t th{border:1px solid #e7e1ee;padding:4px 6px;text-align:center}#ssc .ssc-t th{background:#f6f3fa}
#ssc .ssc-sugg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
#ssc:not(.asked) .chips{display:none}
#ssc .ssc-sugg button{border:1px solid #d9cde8;background:#f6f3fa;color:#3b0f6b;border-radius:12px;padding:8px 10px;font-size:13px;line-height:1.35;font-weight:600;font-family:inherit;text-align:start;cursor:pointer}
#ssc .ssc-sugg button:hover{background:#ece6f4}
#ssc .ssc-sugg.one{grid-template-columns:1fr}
#ssc .ssc-map{display:block;position:relative;margin:6px 0 4px;border-radius:12px;overflow:hidden;border:1px solid #e7e1ee;text-decoration:none}
#ssc .ssc-map img{display:block;width:100%;height:180px;object-fit:cover}
#ssc .ssc-map span{position:absolute;bottom:6px;inset-inline-start:6px;background:#fff;color:#3b0f6b;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,.15)}
#ssc-nudge{position:fixed;bottom:78px;left:20px;z-index:9998;display:flex;align-items:flex-start;gap:4px;max-width:260px;background:#fff;border:1px solid #e7e1ee;border-radius:16px;border-end-start-radius:4px;box-shadow:0 10px 30px rgba(29,20,40,.2);padding:10px 8px 10px 12px;direction:rtl;animation:sscin .3s ease}
#ssc-nudge.en{direction:ltr}
#ssc-nudge .go{background:none;border:0;padding:0;color:#1d1428;font-size:14px;font-weight:600;line-height:1.5;text-align:start;font-family:inherit;cursor:pointer}
#ssc-nudge .x{background:none;border:0;color:#6c6377;font-size:18px;line-height:1;cursor:pointer;padding:0 4px}
@keyframes sscin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#ssc-nudge.out{opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}
@media(prefers-reduced-motion:reduce){#ssc-nudge{animation:none}}
@media(max-width:480px){#ssc-nudge{left:14px;bottom:70px}#ssc{left:12px;right:12px;bottom:12px;width:auto;height:calc(100vh - 24px);height:calc(100dvh - 24px);max-height:none}#ssc-btn{bottom:14px;left:14px;width:54px;height:54px;padding:0;justify-content:center;font-size:0;gap:0}#ssc-btn svg{width:26px;height:26px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const btn=document.createElement('button');btn.id='ssc-btn';btn.type='button';
const box=document.createElement('div');box.id='ssc';box.setAttribute('role','dialog');
document.body.append(btn,box);
let started=false;
function paint(){
  btn.setAttribute('aria-label',tx('اسألنا','Ask us'));btn.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>${tx('اسألنا','Ask us')}`;
  box.className=(box.classList.contains('open')?'open ':'')+(box.classList.contains('asked')?'asked ':'')+(ar()?'':'en');
  box.setAttribute('aria-label',tx('شات ساين & سيا','Sign & Sia chat'));
  const log=box.querySelector('.log');const keep=log?log.innerHTML:'';
  box.innerHTML=`<header><span class="av"><img src="img/mark.webp" alt=""></span><span><b>${tx('ساين & سيا','Sign & Sia')}</b><small>${tx('بيرد في ثواني','Replies instantly')}</small></span><button type="button" aria-label="${tx('قفل','Close')}">×</button></header>
  <div class="log" aria-live="polite">${keep}</div>
  <div class="chips">${CHIPS().map(([k,l])=>`<button type="button" data-q="${k}">${l}</button>`).join('')}</div>
  <form><input placeholder="${tx('اكتب سؤالك هنا…','Type your question…')}" aria-label="${tx('سؤالك','Your question')}"><button aria-label="${tx('إرسال','Send')}">➤</button></form>`;
  box.querySelector('header button').onclick=close;
  box.querySelector('form').onsubmit=e=>{e.preventDefault();const i=box.querySelector('input'),q=i.value.trim();if(!q)return;i.value='';ask(q)};
}
function add(h,u){if(u)box.classList.add('asked');const log=box.querySelector('.log');const d=document.createElement('div');d.className='m'+(u?' u':'');d.innerHTML=h;log.appendChild(d);
  /* long answers start at their top, not their bottom */
  log.scrollTop=u?log.scrollHeight:Math.max(0,d.offsetTop-log.offsetTop-60)}
function ask(q){
  add(E(q),true);
  const a=answer(q);
  track_('chat_question',{answered:a?1:0});
  if(!a)track_('chat_unanswered',{question:q.replace(/[0-9٠-٩][0-9٠-٩\s-]{4,}/g,'***').slice(0,100)});
  setTimeout(()=>add(a||tx('السؤال ده محتاج حد من الفريق يرد عليك بالظبط. ابعتهولنا على واتساب وهنرد عليك في أسرع وقت.',
                           'Someone from our team should answer this one. Send it on WhatsApp and we will get back to you soon.')+(a?'':waBtn(q))),250);
}
/* the welcome shows the suggestions right under it; the keyboard opens only when the visitor taps the box */
function open(){box.classList.add('open');btn.style.display='none';
  if(!started){started=true;add(A.hi()+`<div class="ssc-sugg">${CHIPS().map(([k,l])=>`<button type="button" data-q="${k}">${l}</button>`).join('')}</div>`);box.querySelector('.log').scrollTop=0}
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)box.querySelector('input').focus({preventScroll:true});
  track_('chat_open')}
function close(){box.classList.remove('open');btn.style.display=''}
btn.onclick=open;
box.addEventListener('click',e=>{
  const c=e.target.closest('[data-q]');if(c){add(E(c.textContent),true);track_('chat_chip',{topic:c.dataset.q});setTimeout(()=>add(A[c.dataset.q]()),200);return}
  const au=e.target.closest('[data-aud]');if(au){add(E(au.textContent),true);track_('chat_guide',{audience:au.dataset.aud});setTimeout(()=>add(guideSize(au.dataset.aud)),200);return}
  const gs=e.target.closest('[data-gsz]');if(gs&&pickAud){add(E(gs.textContent),true);track_('chat_guide_result',{audience:pickAud,size:gs.dataset.gsz});setTimeout(()=>add(guideResult(gs.dataset.gsz)),200);return}
  const lb=e.target.closest('[data-loc]');if(lb){add(E(lb.textContent),true);setTimeout(()=>add(locCard(+lb.dataset.loc)+`<a class="ssc-wa ssc-go" href="#booking">${tx('احجز','Book')}</a>`),200);return}
  const g=e.target.closest('.ssc-go');if(g){e.preventDefault();close();const t=document.getElementById('card')||document.getElementById('book');if(t)t.scrollIntoView({behavior:'smooth'})}
});
paint();
/* a gentle nudge after 20 seconds, shown for 10 seconds, once per visit, only if the chat was never opened */
const nudge=document.createElement('div');nudge.id='ssc-nudge';
const seen=()=>{try{return sessionStorage.getItem('ssc-nudge')}catch(e){return 1}};
setTimeout(()=>{
  if(started||seen())return;try{sessionStorage.setItem('ssc-nudge','1')}catch(e){}
  nudge.innerHTML=`<button type="button" class="go">${tx('محتاج مساعدة تختار مكان لإعلانك؟','Need help picking a spot for your ad?')}</button><button type="button" class="x" aria-label="${tx('قفل','Close')}">×</button>`;
  nudge.className=ar()?'':'en';document.body.appendChild(nudge);track_('chat_nudge');
  setTimeout(()=>{if(!nudge.isConnected)return;nudge.classList.add('out');setTimeout(()=>nudge.remove(),300)},10000);
  nudge.querySelector('.x').onclick=()=>nudge.remove();
  nudge.querySelector('.go').onclick=()=>{nudge.remove();open();add(E(tx('ساعدني أختار مكان','Help me pick a spot')),true);setTimeout(()=>add(A.guide()),200)};
},20000);
btn.addEventListener('click',()=>nudge.remove());
/* follow the site's language switch */
let lastLang=S.lang;
document.addEventListener('click',()=>setTimeout(()=>{if(S.lang!==lastLang){lastLang=S.lang;paint()}},50));
})();
