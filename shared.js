const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
};
const fmt=s=>Number.isFinite(s)&&s>=0?String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0'):'00:00';

function toast(msg,err=false){
  const el=document.createElement('div');
  el.className='toast'+(err?' err':'');
  el.setAttribute('role','status');
  el.textContent=msg;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),3200);
}

const LAN=[
  ['star','Ông Sao'],
  ['cube','Kéo Quân'],
  ['fish','Cá Chép'],
  ['butterfly','Bướm'],
  ['rabbit','Thỏ'],
  ['round','Đèn Tròn'],
  ['hoian','Hội An']
];
const COL=[
  ['Đỏ','#D84B2A'],
  ['Vàng','#FFD700'],
  ['Cam','#FF8C42'],
  ['Tím','#9B5DE5'],
  ['Xanh','#3FA7D6']
];
const SCN=[
  ['hoian','Phố cổ Hội An'],
  ['river','Bến sông'],
  ['home','Hiên nhà'],
  ['school','Sân trường']
];
const PAGES=[
  ['khampha','Khám phá','🏮'],
  ['sangtao','Sáng tạo','✨'],
  ['trienlam','Triển lãm','🖼️'],
  ['kyniem','Kỷ niệm','📖'],
  ['hoso','Hồ sơ','👤']
];
const nameOf=(L,k)=>(L.find(x=>x[0]===k)||[,'']).at(1);

const SH={
  star:'<circle r="48" fill="none" stroke="#FFD700" stroke-width="2.5" opacity=".85"/><path d="M0-46L13-15L46-15L19 5L29 38L0 19L-29 38L-19 5L-46-15L-13-15Z"/><circle r="8" fill="#FFF4C8" stroke="none" opacity=".9"/>',
  cube:'<path d="M-38-34L0-48L38-34Z" fill="#231829"/><rect x="-34" y="-34" width="68" height="68" rx="4"/><rect x="-24" y="-24" width="48" height="48" rx="2" fill="#FFF4C8" fill-opacity=".2" stroke="#FFD70088"/><g class="anim-march" fill="#0A0D18" stroke="none" opacity=".78"><circle cx="-10" cy="2" r="4"/><path d="M-15 18L-10 6L-5 18Z"/><circle cx="10" cy="4" r="4"/><path d="M5 18L10 8L15 18Z"/></g><path d="M0-48V34" stroke="#FFD70066" fill="none"/>',
  fish:'<path d="M-48 0C-26-40 20-38 42-7L62-26V26L42 7C20 38-26 40-48 0Z"/><path d="M-10-27Q4-42 18-24" fill="none"/><path d="M-12 22Q0 34 14 22" fill="none"/><path d="M-14-14Q-6 0-14 14M2-16Q10 0 2 16" fill="none" stroke="#FFD70088"/><circle cx="-29" cy="-5" r="4.5" fill="#0A0D18"/><circle cx="-30" cy="-6" r="1.5" fill="#FFF"/>',
  butterfly:'<path d="M0 0C-18-50-60-42-50-5C-46 18-20 18 0 0ZM0 0C18-50 60-42 50-5C46 18 20 18 0 0ZM0 2C-32 8-46 40-26 46C-8 50 0 24 0 2ZM0 2C32 8 46 40 26 46C8 50 0 24 0 2Z"/><circle cx="-26" cy="-14" r="6" fill="#FFD700" fill-opacity=".45" stroke="none"/><circle cx="26" cy="-14" r="6" fill="#FFD700" fill-opacity=".45" stroke="none"/><path d="M-4-16Q-14-38-24-40M4-16Q14-38 24-40" fill="none" stroke-width="1.6"/>',
  rabbit:'<ellipse cx="-14" cy="-36" rx="8.5" ry="23"/><ellipse cx="14" cy="-36" rx="8.5" ry="23"/><ellipse cx="-14" cy="-34" rx="4" ry="14" fill="#FFD70055" stroke="none"/><ellipse cx="14" cy="-34" rx="4" ry="14" fill="#FFD70055" stroke="none"/><circle cy="10" r="34"/><circle cx="-11" cy="4" r="3.2" fill="#0A0D18"/><circle cx="11" cy="4" r="3.2" fill="#0A0D18"/><path d="M-4 14Q0 18 4 14" fill="none" stroke="#0A0D18" stroke-width="2"/>',
  round:'<rect x="-12" y="-47" width="24" height="5" rx="2" fill="#231829"/><ellipse rx="40" ry="43"/><path d="M0-43V43M-21-39Q-38 0-21 39M21-39Q38 0 21 39" fill="none" stroke="#0005"/><rect x="-12" y="42" width="24" height="5" rx="2" fill="#231829"/>',
  hoian:'<rect x="-14" y="-48" width="28" height="6" rx="2" fill="#2D1B3D"/><path d="M-14-42C-44-24-44 24-14 42H14C44 24 44-24 14-42Z"/><path d="M0-42V42M-8-42Q-26 0-8 42M8-42Q26 0 8 42" fill="none" stroke="#FFD70077"/><rect x="-14" y="42" width="28" height="6" rx="2" fill="#2D1B3D"/>'
};
const B={star:48,cube:34,fish:40,butterfly:48,rabbit:44,round:47,hoian:48};
const SKY={
  hoian:['#2A1B3D','#8A4A2E'],
  river:['#0A0D18','#1D3B5C'],
  home:['#1A1F2E','#4A3320'],
  school:['#10203A','#3A2350']
};
const W2='M0 140Q20 134 40 140T80 140T120 140T160 140T200 140T240 140T280 140T320 140';
const SC={
  hoian:'<path fill="#0A0D18" opacity=".85" d="M0 180V130L30 112L60 130V180ZM60 180V122L95 100L130 122V180ZM200 180V126L235 104L270 126V180ZM270 180V134L300 116L320 134V180Z"/>',
  river:`<rect y="125" width="320" height="55" fill="#0D2238" opacity=".9"/><path d="${W2}M0 160Q20 154 40 160T80 160T120 160T160 160T200 160T240 160T280 160T320 160" stroke="#FFD70055" fill="none"/>`,
  home:'<path d="M0 0H320V22Q160 40 0 22Z" fill="#0A0D18" opacity=".85"/><rect y="150" width="320" height="30" fill="#0A0D18" opacity=".8"/>',
  school:'<g fill="#0A0D18" opacity=".85"><rect y="120" width="110" height="60"/><rect y="110" width="30" height="10"/><rect x="250" y="140" width="70" height="40"/><circle cx="285" cy="125" r="22"/></g><g fill="#FFD70088"><rect x="14" y="132" width="10" height="12"/><rect x="40" y="132" width="10" height="12"/><rect x="66" y="132" width="10" height="12"/></g>'
};
let U=0;
function art(sh,c,sc,animate=false){
  const i='g'+(++U),b=B[sh]||44,k=SKY[sc]||SKY.hoian,shape=SH[sh]||SH.star;
  const gCls=animate?' class="anim-sway"':'';
  const cCls=animate?' class="anim-glow"':'';
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lồng đèn ${esc(nameOf(LAN,sh))}"><defs><linearGradient id="${i}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/></linearGradient><radialGradient id="${i}g"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="url(#${i}s)"/>${SC[sc]||SC.hoian}<circle cx="160" cy="80" r="88" fill="url(#${i}g)"${cCls}/><line x1="160" y1="0" x2="160" y2="34" stroke="#FFD70077" stroke-width="1.5"/><g transform="translate(160 80)"${gCls} fill="${c}" stroke="#FFD700" stroke-width="2">${shape}<g fill="none"><path d="M0 ${b}V${b+18}"/><path d="M-8 ${b+18}h16M-6 ${b+18}v12M0 ${b+18}v15M6 ${b+18}v12"/></g></g></svg>`;
}
const mini=(sh,c)=>`<svg viewBox="-64 -56 128 118" aria-hidden="true"><g fill="${c}" stroke="#FFD700" stroke-width="2.6">${SH[sh]||SH.star}</g></svg>`;

/* Starry Sky & Moon Canvas */
(function(){
  const c=document.createElement('canvas');c.id='sky';c.setAttribute('aria-hidden','true');document.body.prepend(c);
  const x=c.getContext('2d');let W,H,S=[],sh=null;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function rs(){W=c.width=innerWidth;H=c.height=innerHeight;S=Array.from({length:Math.round(W*H/7000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6.28,v:Math.random()*.12+.03}))}
  rs();addEventListener('resize',rs);
  function f(t){
    x.clearRect(0,0,W,H);
    const mx=W*.85,my=H*.2,R=Math.min(W,H)*.35,g=x.createRadialGradient(mx,my,0,mx,my,R);
    g.addColorStop(0,'rgba(255,215,0,.22)');g.addColorStop(1,'rgba(255,215,0,0)');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    x.shadowColor='#FFE9A8';x.shadowBlur=45;x.fillStyle='#FFF4C8';x.beginPath();x.arc(mx,my,Math.max(24,Math.min(W,H)*.055),0,6.28);x.fill();x.shadowBlur=0;
    for(const s of S){
      if(!rm){s.x-=s.v;s.y-=s.v*.4;if(s.x<0)s.x=W;if(s.y<0)s.y=H}
      x.globalAlpha=.45+.55*Math.abs(Math.sin(t/900+s.p));x.fillStyle='#F5EAD9';x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill();
    }
    x.globalAlpha=1;
    if(!rm&&!sh&&Math.random()<.004)sh={x:Math.random()*W*.7,y:Math.random()*H*.4,l:0};
    if(sh){sh.x+=9;sh.y+=4;sh.l++;x.strokeStyle=`rgba(255,235,180,${1-sh.l/40})`;x.lineWidth=1.6;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x-60,sh.y-26);x.stroke();if(sh.l>40)sh=null}
    requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
})();

/* Local-first Application State (aligned with dem-ram-viet-nam.vercel.app) */
const STATE_KEY='dem_ram_v3_state';
const DEFAULT_DATA={
  currentUserId:null,
  users:[
    {id:1,email:'demo@demo.com',password:'123456',name:'Minh',points:145,lanterns:2,memories:1,votesGiven:12,votesReceived:34},
    {id:2,email:'lan@local',password:'123456',name:'Lan',points:70,lanterns:1,memories:1,votesGiven:4,votesReceived:21},
    {id:3,email:'hung@local',password:'123456',name:'Hùng',points:50,lanterns:1,memories:0,votesGiven:2,votesReceived:15},
    {id:4,email:'hoa@local',password:'123456',name:'Hoa',points:35,lanterns:1,memories:0,votesGiven:1,votesReceived:9}
  ],
  works:[
    {id:1,sh:'star',c:'#D84B2A',sc:'hoian',name:'Ngôi sao phố Hội',desc:'Ánh sao đỏ rực rỡ giữa phố cổ đêm rằm.',author:'Minh',authorId:1,votes:24,demo:1,createdAt:4},
    {id:2,sh:'round',c:'#FFD700',sc:'river',name:'Trăng vàng bến sông',desc:'Đèn tròn cổ truyền soi bóng nước lung linh.',author:'Lan',authorId:2,votes:19,demo:1,createdAt:3},
    {id:3,sh:'fish',c:'#FF8C42',sc:'home',name:'Cá chép vượt vũ môn',desc:'Lời chúc học hành tấn tới mùa trăng tròn.',author:'Hùng',authorId:3,votes:15,demo:1,createdAt:2},
    {id:4,sh:'butterfly',c:'#9B5DE5',sc:'school',name:'Cánh bướm sân trường',desc:'Đôi cánh rực rỡ sắc màu đêm hội trăng.',author:'Hoa',authorId:4,votes:11,demo:1,createdAt:1}
  ],
  memories:[
    {id:101,t:'Đêm Trung Thu năm lớp 6',s:'Tôi nhớ mãi đêm Trung Thu năm lớp 6, cả lớp cùng rước đèn quanh sân trường. Tiếng trống lân vang xa, ánh đèn lung linh trên từng gương mặt.',author:'Minh',authorId:1,votes:38,img:''},
    {id:102,t:'Làm đèn cùng bà',s:'Lần đầu tiên được bà dạy làm đèn giấy. Tay còn vụng, nhưng chiếc đèn tròn màu vàng ấy tôi giữ mãi đến tận bây giờ.',author:'Lan',authorId:2,votes:29,img:''},
    {id:103,t:'Trăng tháng năm · Khối 10',s:'Cả khối cùng góp tay chuẩn bị đêm hội, từ những chiếc đèn giấy kiếng đến tiếng trống rộn ràng khắp sân.',author:'Khối 10',authorId:10,votes:22,img:''},
    {id:104,t:'Ánh sáng đoàn viên',s:'Một mùa trăng bên bạn bè, nơi mỗi người mang theo một câu chuyện nhỏ về chiếc đèn tuổi thơ.',author:'Khối 7',authorId:7,votes:17,img:''}
  ],
  comments:[
    {id:201,content:'Có thể mở buổi làm đèn ở trường, để các bạn tự uốn nan tre và dán giấy kiếng như ngày xưa.',author:'Lan',authorId:2,votes:15,createdAt:5},
    {id:202,content:'Mỗi lớp thử làm một góc trưng bày đèn truyền thống, kèm câu chuyện và podcast về chiếc đèn đó nhé.',author:'Hùng',authorId:3,votes:12,createdAt:4},
    {id:203,content:'Người lớn chỉ cho trẻ cách làm đèn từ tre, giấy và vật liệu có thể tái sử dụng. Tự tay làm sẽ nhớ nét xưa lâu hơn.',author:'Hoa',authorId:4,votes:9,createdAt:3},
    {id:204,content:'Mỗi dịp rằm, cả nhà cùng làm một chiếc đèn rồi rước đèn với xóm nhỏ — vừa vui vừa giữ được phong tục.',author:'Khối 10',authorId:10,votes:6,createdAt:2}
  ],
  votesByUser:{}
};

function loadAppState(){
  const saved=ls.get(STATE_KEY,null);
  const st=saved?saved:JSON.parse(JSON.stringify(DEFAULT_DATA));
  if(!saved){
    const oldW=ls.get('dr_works',[]),oldM=ls.get('dr_memos',[]);
    oldW.forEach((w,idx)=>st.works.unshift({id:w.id||Date.now()+idx,sh:w.sh,c:w.c,sc:w.sc,name:w.name,desc:w.desc,author:'Bạn',authorId:0,votes:0,demo:1,createdAt:Date.now()+idx}));
    oldM.forEach((m,idx)=>st.memories.unshift({id:Date.now()+100+idx,t:m.t,s:m.s,author:'Bạn',authorId:0,votes:0,img:m.img||''}));
    ls.set(STATE_KEY,st);
  }
  return st;
}
const STATE=loadAppState();
const saveState=()=>ls.set(STATE_KEY,STATE);
const currentUser=()=>STATE.users.find(u=>u.id===STATE.currentUserId)||null;
const userVotes=()=>{
  const u=currentUser(),k=u?String(u.id):'guest';
  STATE.votesByUser[k] ||= {works:[],memories:[],comments:[]};
  return STATE.votesByUser[k];
};

function badgeFor(p){return p>=301?'master':p>=151?'gold':p>=51?'silver':'bronze'}
function badgeIcon(b){return ({bronze:'🥉',silver:'🥈',gold:'🥇',master:'👑'})[b]||'🥉'}
function badgeName(b){return ({bronze:'Người mới',silver:'Thợ đèn',gold:'Nghệ nhân',master:'Nghệ nhân ưu tú'})[b]||'Người mới'}

function addPoints(amount,reason){
  const u=currentUser();if(!u)return;
  u.points+=amount;saveState();renderHeaderUser();
  toast(`+${amount}🏮 ${reason}`);
}

function ensureAuthModal(){
  if($('#authDlg'))return $('#authDlg');
  document.body.insertAdjacentHTML('beforeend',`
    <dialog id="authDlg" aria-labelledby="authTitle">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h2 id="authTitle" style="margin:0">Đăng nhập hội trăng</h2>
        <button class="btn ghost" id="authClose" type="button" style="padding:4px 12px">×</button>
      </div>
      <div class="tabs" style="margin:0 0 12px">
        <button class="btn on" type="button" data-am="login">Đăng nhập</button>
        <button class="btn" type="button" data-am="register">Đăng ký mới</button>
      </div>
      <form id="authForm">
        <div id="authNameWrap" hidden>
          <label for="authName">Tên hiển thị</label>
          <input id="authName" type="text" maxlength="40" placeholder="Ví dụ: An Nhiên">
        </div>
        <label for="authEmail" style="display:block;margin-top:10px">Email</label>
        <input id="authEmail" type="email" required placeholder="demo@demo.com">
        <label for="authPass" style="display:block;margin-top:10px">Mật khẩu</label>
        <input id="authPass" type="password" required placeholder="123456">
        <p class="er" id="authErr" role="alert"></p>
        <div class="row">
          <button class="btn" id="authSubmit" type="submit">Đăng nhập</button>
          <button class="btn ghost" id="authDemo" type="button">Dùng nhanh tài khoản Demo (Minh)</button>
        </div>
      </form>
    </dialog>`);
  const dlg=$('#authDlg');let mode='login';
  const setMode=m=>{
    mode=m;
    $$('[data-am]',dlg).forEach(b=>b.classList.toggle('on',b.dataset.am===m));
    $('#authNameWrap').hidden=m!=='register';
    $('#authTitle').textContent=m==='register'?'Tạo tài khoản mới':'Đăng nhập hội trăng';
    $('#authSubmit').textContent=m==='register'?'Tạo tài khoản':'Đăng nhập';
    $('#authErr').textContent='';
  };
  dlg.addEventListener('click',e=>{
    const b=e.target.closest('[data-am]');if(b)setMode(b.dataset.am);
    if(e.target===dlg)dlg.close();
  });
  $('#authClose').onclick=()=>dlg.close();
  $('#authDemo').onclick=()=>{
    STATE.currentUserId=1;saveState();renderHeaderUser();dlg.close();
    toast('Đã đăng nhập tài khoản Demo: Minh 🥈');
    document.dispatchEvent(new CustomEvent('dr-auth-change'));
  };
  $('#authForm').onsubmit=e=>{
    e.preventDefault();
    const em=$('#authEmail').value.trim().toLowerCase(),pw=$('#authPass').value;
    if(mode==='login'){
      const u=STATE.users.find(x=>x.email.toLowerCase()===em&&x.password===pw);
      if(!u){$('#authErr').textContent='Sai email hoặc mật khẩu (thử demo@demo.com / 123456).';return}
      STATE.currentUserId=u.id;saveState();renderHeaderUser();dlg.close();
      toast(`Chào mừng ${u.name} trở lại!`);
      document.dispatchEvent(new CustomEvent('dr-auth-change'));
    }else{
      const nm=$('#authName').value.trim();
      if(!nm){$('#authErr').textContent='Hãy nhập tên hiển thị.';return}
      if(STATE.users.some(x=>x.email.toLowerCase()===em)){$('#authErr').textContent='Email này đã tồn tại.';return}
      const u={id:Date.now(),email:em,password:pw,name:nm,points:0,lanterns:0,memories:0,votesGiven:0,votesReceived:0};
      STATE.users.push(u);STATE.currentUserId=u.id;saveState();renderHeaderUser();dlg.close();
      toast(`Đã tạo tài khoản ${nm}!`);
      document.dispatchEvent(new CustomEvent('dr-auth-change'));
    }
  };
  return dlg;
}

function openAuthModal(){ensureAuthModal().showModal()}
function requireLogin(){
  if(currentUser())return true;
  openAuthModal();
  toast('Đăng nhập (hoặc bấm Dùng nhanh Demo) để tích điểm 🏮 nhé!',true);
  return false;
}

function renderHeaderUser(){
  const pill=$('#userPill');if(!pill)return;
  const u=currentUser();
  if(u){
    const b=badgeIcon(badgeFor(u.points));
    pill.textContent=`${b} ${u.name} · ${u.points}🏮`;
    pill.title='Xem hồ sơ cá nhân';
  }else{
    pill.textContent='Đăng nhập';
    pill.title='Đăng nhập hoặc dùng tài khoản Demo';
  }
}

/* Boot Header, Mobile Nav & Background Music */
function boot(cur){
  const nav=PAGES.map(([p,n,i])=>`<a href="${p}.html"${p===cur?' aria-current="page"':''}><span>${i}</span>${n}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin',`
    <header>
      <a class="logo" href="khampha.html">Đêm Rằm Việt Nam</a>
      <nav class="dn" aria-label="Các mục">${nav}</nav>
      <div class="hdr-right">
        <div class="mus" aria-label="Điều khiển nhạc nền">
          <button id="mb" type="button" aria-pressed="false">♪ Bật nhạc</button>
          <input id="mv" type="range" min="0" max="100" aria-label="Âm lượng nhạc nền">
          <output id="mvo">44%</output>
        </div>
        <button id="userPill" class="user-pill" type="button"></button>
      </div>
    </header>
    <nav class="mn" aria-label="Điều hướng nhanh">${nav}</nav>
  `);

  renderHeaderUser();
  $('#userPill').onclick=()=>{
    if(currentUser())location.href='hoso.html';
    else openAuthModal();
  };

  const a=window.BG=new Audio('audio/background-music.mp3');
  a.loop=true;a.preload='metadata';
  const m=ls.get('dr_music',{on:0,vol:matchMedia('(max-width:768px)').matches?44:60});
  const mb=$('#mb'),mv=$('#mv'),mvo=$('#mvo');
  let isDucked=false;

  const applyVol=()=>{
    const base=Number(mv.value)/100;
    a.volume=base*(isDucked?0.22:1);
    mvo.textContent=`${mv.value}%`;
  };
  window.duckBg=d=>{isDucked=Boolean(d);applyVol()};

  mv.value=m.vol;applyVol();
  if(m.on)mb.classList.add('hint');

  const syncBtn=()=>{
    const playing=!a.paused&&!a.ended;
    mb.textContent=playing?'♪ Tắt nhạc':'♪ Bật nhạc';
    mb.setAttribute('aria-pressed',String(playing));
    mb.classList.remove('err');
    if(playing)mb.classList.remove('hint');
  };

  mb.onclick=()=>{
    if(a.paused){
      a.play().then(()=>{m.on=1;ls.set('dr_music',m);syncBtn()}).catch(()=>{
        mb.textContent='Chưa có file nhạc';mb.classList.add('err');
      });
    }else{
      a.pause();m.on=0;ls.set('dr_music',m);syncBtn();
    }
  };
  mv.oninput=()=>{m.vol=+mv.value;ls.set('dr_music',m);applyVol()};
  a.addEventListener('play',syncBtn);
  a.addEventListener('pause',syncBtn);
}
