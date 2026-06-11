const app = document.querySelector('#app');

const logo = 'https://nojima-k.jp/wordpress/wp-content/themes/cyber-child/images/logo.png';
const homeImage = 'https://nojima-k.jp/wordpress/wp-content/themes/cyber-child/images/promo01.jpg';
const maintenanceImage = 'https://nojima-k.jp/wordpress/wp-content/uploads/2020/03/aftermaintenance.jpeg';
const eventImage = 'https://nojima-k.jp/wordpress/wp-content/themes/cyber-child/images/promo01.jpg';

const state = {
  screen: 'line',
  history: [],
  selectedSlot: '6月20日（土）10:00',
  repair: {
    category: '水まわり',
    place: 'キッチン',
    urgency: '通常',
    description: 'キッチンの蛇口から少量の水漏れがあります。',
    contact: 'LINEで返信',
    contactTime: 'いつでも可',
    photoUrl: '',
  },
};

const icons = {
  home: '<path class="icon-soft" d="M4.2 10.4 12 4l7.8 6.4v9.1H4.2Z"/><path d="M3.5 11 12 4l8.5 7M5.5 10v10h13V10M9.5 20v-6h5v6"/><path class="icon-spark" d="M18.5 4.5v3M17 6h3"/>',
  line: '<path class="icon-soft" d="M3.5 11.5c0-4.3 3.8-7.7 8.5-7.7s8.5 3.1 8.5 7.4-3.8 7.6-8.5 7.6c-1 0-2-.1-2.9-.4L4.2 20.5l1.4-4a7 7 0 0 1-2.1-5Z"/><path d="M20.5 11.2c0 4.3-3.8 7.6-8.5 7.6-1 0-2-.1-2.9-.4l-4.9 2.1 1.4-4a7 7 0 0 1-2.1-5c0-4.3 3.8-7.7 8.5-7.7s8.5 3.1 8.5 7.4Z"/><circle class="icon-dot" cx="8" cy="11.5" r="1"/><circle class="icon-dot" cx="12" cy="11.5" r="1"/><circle class="icon-dot" cx="16" cy="11.5" r="1"/>',
  repair: '<path class="pict-fill" d="M10.7 2.2a5.2 5.2 0 0 0-6.5 6.5l-2.7 2.7 3.6 3.6 2.7-2.7a5.2 5.2 0 0 0 6.5-6.5l-3.1 3-2.9-2.9 2.4-3.7Z"/><path class="pict-fill" d="m10.6 13.1 2.5-2.5 9.3 9.3-2.5 2.5Z"/><path class="pict-fill" d="M17.7 3.2h4.8v3h-4.8zM16.2 4.2h1.8v1.2h-1.8zM19.2 6v3h2V6z"/><path class="pict-fill" d="M20.2 10s-2.2 2.7-2.2 4.2a2.2 2.2 0 0 0 4.4 0c0-1.5-2.2-4.2-2.2-4.2Z"/>',
  inspection: '<path class="pict-fill" fill-rule="evenodd" d="M5 3h2V1h2v2h6V1h2v2h2a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-1 6h16V6a1 1 0 0 0-1-1h-2v2h-2V5H9v2H7V5H5a1 1 0 0 0-1 1v3Zm11.8 4.2-5.2 5.2-3-3 1.5-1.5 1.5 1.5 3.7-3.7 1.5 1.5Z"/>',
  care: '<path class="pict-fill" d="M8 7h8l2 3v11H6V10l2-3Zm2-4h6v2h-4v2h-2V3Zm6 0h5v2h-5V3Z"/><path class="pict-cut" d="M9 12h6v6H9z"/><path class="pict-fill" d="M2 18.5C2.3 12.7 5.2 9.6 11 9c-.5 5.7-3.4 8.8-9 9.5Z"/><path class="pict-cut-line" d="m3.2 17.3 5.5-5.5"/>',
  events: '<path class="pict-fill" d="m2 22 11-5.2-5.8-5.8L2 22Zm5.4-8.1 2.7 2.7-4.5 2.1 1.8-4.8Z"/><path class="pict-fill" d="M12.5 13.5c.3-3.7 2.8-5.8 7.2-6l.2 2c-3.3.2-5 1.5-5.4 4.2l-2-.2ZM10.5 10c1.7-2.8.8-5-.8-7.2l1.7-1.1c2.1 3 3.2 6.2.8 9.3l-1.7-1ZM16.2 15c1.8-2.1 4.1-2.7 7-1.8l-.6 1.9c-2.2-.7-3.7-.3-4.9 1.2l-1.5-1.3Z"/><circle class="pict-fill" cx="19.5" cy="3.5" r="1.5"/><path class="pict-fill" d="m14.8 2 .8 1.7 1.9.3-1.4 1.3.4 1.9-1.7-.9-1.7.9.3-1.9L12 4l1.9-.3.9-1.7Z"/>',
  benefits: '<path class="pict-fill" fill-rule="evenodd" d="M3 8h18v14H3V8Zm8 2H5v10h6V10Zm2 10h6V10h-6v10Z"/><path class="pict-fill" d="M2 5h20v5H2zM11 5h2v17h-2z"/><path class="pict-fill" d="M12 5C8.6 5 6 4.1 6 2.4 6 1 7.1.2 8.4.2c2 0 3.2 2 3.6 3.5.4-1.5 1.6-3.5 3.6-3.5C16.9.2 18 1 18 2.4 18 4.1 15.4 5 12 5Z"/><path class="pict-cut" d="M8.5 13.2h7v2h-7z"/>',
  referral: '<circle class="pict-fill" cx="7" cy="7" r="4"/><circle class="pict-fill" cx="17" cy="8" r="3.5"/><path class="pict-fill" d="M0 22v-2a7 7 0 0 1 14 0v2H0ZM13 22v-2a6 6 0 0 1 11-3.3V22H13Z"/><path class="pict-cut" d="M12 16c-3.2-2-5.2-3.8-5.2-6.1 0-3 3.7-3.9 5.2-1.1 1.5-2.8 5.2-1.9 5.2 1.1 0 2.3-2 4.1-5.2 6.1Z"/>',
  profile: '<circle class="icon-soft" cx="12" cy="8" r="4.5"/><path class="icon-soft" d="M4 21a8 8 0 0 1 16 0Z"/><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  clock: '<circle class="icon-soft" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/><circle class="icon-dot" cx="12" cy="12" r="1"/>',
  shield: '<path class="icon-soft" d="M12 21s7-3.4 7-10V5l-7-2-7 2v6c0 6.6 7 10 7 10Z"/><path d="M12 21s7-3.4 7-10V5l-7-2-7 2v6c0 6.6 7 10 7 10Z"/><path d="m8.8 12 2.1 2.1 4.5-4.6"/>',
  document: '<path class="icon-soft" d="M5.5 3h9l4 4v14h-13Z"/><path d="M5.5 3h9l4 4v14h-13ZM14.5 3v5h4M9 12h6M9 16h6"/><path class="icon-dot" d="M9 19h3"/>',
  person: '<circle class="icon-soft" cx="12" cy="8" r="4"/><path class="icon-soft" d="M5 21a7 7 0 0 1 14 0Z"/><circle cx="12" cy="8" r="3"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/>',
  camera: '<path class="icon-soft" d="M3.5 7h4l1.6-2.2h5.8L16.5 7h4v12.5h-17Z"/><path d="M3.5 7h4l1.6-2.2h5.8L16.5 7h4v12.5h-17Z"/><circle cx="12" cy="13.2" r="3.8"/><circle class="icon-dot" cx="18" cy="9.5" r="1"/>',
  alert: '<path class="icon-soft" d="M12 3 2.8 20h18.4Z"/><path d="M12 3 2.8 20h18.4Z"/><path d="M12 9v4.5"/><circle class="icon-dot" cx="12" cy="17" r="1"/>',
  calendar: '<rect class="icon-soft" x="3.5" y="5" width="17" height="16" rx="3"/><rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M8 3v4M16 3v4M3.5 9.5h17M8.5 15l2.2 2.2 4.8-4.7"/>',
};

function icon(name, className = '') {
  return `<svg class="ui-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.home}</svg>`;
}

function statusBar() {
  return `<div class="statusbar"><span>9:41</span><span class="status-icons">● ◔ ▰</span></div>`;
}

function topBar(title, back = true) {
  return `<div class="topbar">
    ${back ? '<button class="icon-btn" data-back aria-label="戻る">‹</button>' : '<span></span>'}
    <h2>${title}</h2>
    <span class="topbar__badge">N</span>
  </div>`;
}

function bottomNav(active = 'home') {
  return `<nav class="bottom-nav">
    <button data-route="home" class="${active === 'home' ? 'active' : ''}">${icon('home')}<span>ホーム</span></button>
    <button data-route="line" class="${active === 'line' ? 'active' : ''}">${icon('line')}<span>LINE</span></button>
    <button data-route="events" class="${active === 'events' ? 'active' : ''}">${icon('events')}<span>イベント</span></button>
    <button data-route="profile" class="${active === 'profile' ? 'active' : ''}">${icon('profile')}<span>会員情報</span></button>
  </nav>`;
}

const quickItems = [
  ['repair', '修理・不具合'],
  ['inspection', '点検・保証'],
  ['care', 'お手入れ'],
  ['events', 'イベント'],
  ['benefits', '限定特典'],
  ['referral', 'ご紹介'],
];

function lineScreen() {
  return `<div class="screen line-chat">
    ${statusBar()}
    <div class="topbar line-head"><span></span><h2>野島建設 オーナーズクラブ</h2><span class="topbar__badge">N</span></div>
    <div class="content chat-body">
      <div class="chat-date">今日</div>
      <div class="message">
        <div class="avatar"><img src="${logo}" alt="" /></div>
        <div class="bubble"><strong>山田さま、こんにちは。</strong>住まいのお困りごとや点検のご予約など、下のメニューからいつでもご相談いただけます。</div>
      </div>
      <div class="message">
        <div class="avatar"><img src="${logo}" alt="" /></div>
        <div class="bubble">次回の定期点検は<strong>2026年9月</strong>の予定です。ご希望日の受付を開始しています。</div>
      </div>
      <button class="chat-service-card" data-route="inspection">
        <span class="chat-service-card__icon">${icon('calendar')}</span>
        <span><small>5年点検のお知らせ</small><strong>希望日を予約できます</strong></span>
        <b>›</b>
      </button>
    </div>
    <div class="rich-menu">
      <div class="rich-menu__brand"><span>NOJIMA OWNER'S CLUB</span><span>メニュー</span></div>
      <div class="rich-grid">
        ${quickItems.map(([route, label], index) => `<button data-route="${route}" class="menu-${route} ${index === 0 ? 'primary' : ''}"><span class="menu-icon icon-${route}">${icon(route)}</span><strong>${label}</strong></button>`).join('')}
      </div>
    </div>
  </div>`;
}

function homeScreen() {
  return `<div class="screen">
    ${statusBar()}${topBar("OWNER'S CLUB", false)}
    <div class="content">
      <div class="hero"><img src="${homeImage}" alt="野島建設の住宅" /><div class="hero__copy"><span class="hero__label">WELCOME HOME</span><h1>暮らしのそばに、野島建設。</h1><p>建てたあとも、ずっと安心。</p></div></div>
      <div class="home-body">
        <div class="welcome"><div><p>おかえりなさい</p><strong>山田 太郎さま</strong></div><span class="member-badge">OWNER No. 0248</span></div>
        <div class="house-summary">
          <div class="house-summary__top"><span>MY HOME STATUS</span><b>すべて良好</b></div>
          <div class="house-summary__grid">
            <div><span class="summary-icon summary-green">${icon('shield')}</span><small>建物保証</small><strong>残り15年</strong></div>
            <div><span class="summary-icon summary-blue">${icon('document')}</span><small>住まいカルテ</small><strong>12件</strong></div>
            <div><span class="summary-icon summary-orange">${icon('clock')}</span><small>次回点検まで</small><strong>約3か月</strong></div>
          </div>
        </div>
        <div class="next-check"><div class="next-check__icon">${icon('inspection')}</div><div><small>次回の定期点検</small><strong>2026年9月（5年点検）</strong></div><button data-route="inspection">予約する</button></div>
        <div class="section-title"><h3>住まいのメニュー</h3><span>24時間受付</span></div>
        <div class="quick-grid">${quickItems.map(([route, label]) => `<button class="quick-card card-${route}" data-route="${route}"><span class="quick-card__icon icon-${route}">${icon(route)}</span><strong>${label}</strong><small>詳しく見る</small></button>`).join('')}</div>
        <div class="section-title"><h3>私の担当者</h3><span>平日 9:00〜18:00</span></div>
        <div class="staff-card"><div class="staff-card__avatar">野</div><div><small>アフターサポート担当</small><strong>野島 一郎</strong><p>住まいのことなら何でもご相談ください</p></div><button data-route="repair" aria-label="担当者へ相談">${icon('line')}</button></div>
        <div class="section-title"><h3>オーナーさまへのお知らせ</h3><span>一覧を見る</span></div>
        <article class="news-card" data-route="events"><img src="${eventImage}" onerror="this.src='${maintenanceImage}'" alt="オーナーイベント" /><div class="news-card__body"><span class="news-card__meta">OWNER EVENT ・ 2026.06.01</span><strong>今年も開催。オーナーさま感謝祭のお知らせ</strong></div></article>
      </div>
    </div>
    ${bottomNav('home')}
  </div>`;
}

function repairScreen() {
  return `<div class="screen">${statusBar()}${topBar('修理・不具合のご相談')}
    <div class="content page">
      <div class="stepper"><span class="active">1 <b>入力</b></span><i></i><span>2 <b>確認</b></span><i></i><span>3 <b>完了</b></span></div>
      <div class="page-intro"><div class="page-intro__icon icon-repair">${icon('repair')}</div><h1>住まいのお困りごと</h1><p>症状を選んで写真を添えると、よりスムーズに担当者へ伝わります。</p></div>
      <form id="repair-form">
        <div class="form-card"><h3>どのようなお困りごとですか？</h3>
          <div class="symptom-grid">${[['水まわり','water'],['建具・ドア','door'],['電気・設備','electric'],['外壁・屋根','outside']].map(([label, key]) => `<button type="button" class="symptom ${state.repair.category === label ? 'selected' : ''}" data-category="${label}"><span>${key === 'water' ? '♢' : key === 'door' ? '▥' : key === 'electric' ? '⌁' : '⌂'}</span>${label}</button>`).join('')}</div>
          <label class="field"><span>場所 <em>必須</em></span><select name="place" required><option ${state.repair.place === 'キッチン' ? 'selected' : ''}>キッチン</option><option>浴室・洗面</option><option>トイレ</option><option>外壁・屋根</option><option>その他</option></select></label>
          <div class="field"><span>緊急度 <em>必須</em></span><div class="urgency-row">${['通常','早め','緊急'].map(level => `<button type="button" class="urgency ${state.repair.urgency === level ? 'selected' : ''}" data-urgency="${level}">${level}</button>`).join('')}</div></div>
          <label class="field"><span>状況 <em>必須</em></span><textarea name="description" required>${state.repair.description}</textarea></label>
          <label class="field"><span>写真 <small>任意・最大3枚</small></span><input id="repair-photo" class="visually-hidden" type="file" accept="image/*" /><div class="photo-box ${state.repair.photoUrl ? 'has-photo' : ''}" data-photo-trigger>${state.repair.photoUrl ? `<img src="${state.repair.photoUrl}" alt="選択した写真"/><span class="photo-change">写真を変更</span>` : `<div><span class="photo-icon">${icon('camera')}</span><strong>写真を追加する</strong><small>破損箇所がわかる写真がおすすめです</small></div>`}</div></label>
        </div>
        <div class="form-card"><h3>ご希望の連絡方法</h3><label class="field"><span>連絡方法</span><select name="contact"><option>LINEで返信</option><option>電話で連絡</option><option>メールで連絡</option></select></label><label class="field"><span>連絡希望時間</span><select name="contactTime"><option>いつでも可</option><option>午前中</option><option>12:00〜15:00</option><option>15:00〜18:00</option></select></label></div>
        <div class="response-note"><span>${icon('clock')}</span><div><strong>通常1営業日以内にご連絡</strong><small>受付後、担当者からLINEまたはお電話でご連絡します</small></div></div>
        <button class="primary-btn" type="submit">入力内容を確認する <span>›</span></button>
      </form>
      <div class="emergency"><span>水漏れなど緊急の場合</span><a href="tel:0765246330">☎ 0765-24-6330</a></div>
    </div>
  </div>`;
}

function repairConfirmScreen() {
  const r = state.repair;
  return `<div class="screen">${statusBar()}${topBar('相談内容の確認')}
    <div class="content page">
      <div class="stepper"><span class="done">✓ <b>入力</b></span><i class="done"></i><span class="active">2 <b>確認</b></span><i></i><span>3 <b>完了</b></span></div>
      <div class="page-intro compact"><div class="page-intro__icon icon-repair">${icon('repair')}</div><h1>この内容で送信します</h1><p>内容をご確認ください。送信後はLINEにも受付内容が届きます。</p></div>
      <div class="confirm-card">
        <div class="confirm-row"><span>相談カテゴリー</span><strong>${r.category}</strong></div>
        <div class="confirm-row"><span>場所</span><strong>${r.place}</strong></div>
        <div class="confirm-row"><span>緊急度</span><strong class="urgency-badge urgency-${r.urgency}">${r.urgency}</strong></div>
        <div class="confirm-row vertical"><span>状況</span><strong>${r.description}</strong></div>
        ${r.photoUrl ? `<div class="confirm-photo"><img src="${r.photoUrl}" alt="添付写真"/><span>添付写真 1枚</span></div>` : ''}
        <div class="confirm-row"><span>連絡方法</span><strong>${r.contact}</strong></div>
        <div class="confirm-row"><span>希望時間</span><strong>${r.contactTime}</strong></div>
      </div>
      <button class="primary-btn" data-complete="修理相談">この内容で相談する</button>
      <button class="text-btn" data-back>入力内容を修正する</button>
    </div>
  </div>`;
}

function inspectionScreen() {
  const slots = ['6月20日（土）10:00', '6月20日（土）14:00', '6月21日（日）10:00', '6月27日（土）14:00'];
  return `<div class="screen">${statusBar()}${topBar('定期点検・保証')}
    <div class="content page">
      <div class="stepper"><span class="active">1 <b>日時選択</b></span><i></i><span>2 <b>確認</b></span><i></i><span>3 <b>完了</b></span></div>
      <div class="inspection-hero"><span class="inspection-hero__icon">${icon('inspection')}</span><div><small>NEXT MAINTENANCE</small><h1>次回は5年点検です</h1><p>予定月 2026年9月 ・ 所要時間 約90分</p></div></div>
      <div class="warranty-strip"><span>${icon('shield')}</span><div><small>建物長期保証</small><strong>保証期間中</strong></div><b>2031年9月まで</b></div>
      <div class="info-card checklist-card"><h3>今回の主な点検内容</h3><div class="checklist"><span>外壁・屋根</span><span>建具・床下</span><span>水まわり</span><span>換気設備</span></div><p>点検結果は住まいカルテに保存され、いつでも確認できます。</p></div>
      <div class="info-card"><h3>点検履歴</h3><div class="timeline"><div class="timeline-item current"><small>次回予定</small><strong>2026年9月　5年点検</strong><p>建物・設備の総合点検</p></div><div class="timeline-item"><small>実施済み</small><strong>2022年9月　1年点検</strong><p>異常なし・玄関ドア調整</p></div><div class="timeline-item"><small>お引渡し</small><strong>2021年9月</strong><p>富山市 山田さま邸</p></div></div></div>
      <div class="form-card"><div class="card-title-row"><h3>先行予約可能日</h3><span>残りわずか</span></div><div class="slot-grid">${slots.map((slot, i) => `<button class="slot ${state.selectedSlot === slot ? 'selected' : ''}" data-slot="${slot}"><small>${i < 2 ? '6/20 SAT' : i === 2 ? '6/21 SUN' : '6/27 SAT'}</small><strong>${slot.split('）')[1]}</strong>${state.selectedSlot === slot ? '<b>✓</b>' : ''}</button>`).join('')}</div></div>
      <button class="primary-btn" data-route="inspection-confirm">選択した日時を確認する <span>›</span></button>
    </div>
  </div>`;
}

function inspectionConfirmScreen() {
  return `<div class="screen">${statusBar()}${topBar('点検予約の確認')}
    <div class="content page">
      <div class="stepper"><span class="done">✓ <b>日時選択</b></span><i class="done"></i><span class="active">2 <b>確認</b></span><i></i><span>3 <b>完了</b></span></div>
      <div class="booking-ticket"><span class="booking-ticket__icon">${icon('calendar')}</span><small>5年定期点検</small><h1>${state.selectedSlot}</h1><p>所要時間：約90分</p></div>
      <div class="confirm-card">
        <div class="confirm-row"><span>訪問先</span><strong>富山市 山田さま邸</strong></div>
        <div class="confirm-row"><span>ご連絡先</span><strong>090-****-1234</strong></div>
        <div class="confirm-row"><span>担当</span><strong>アフターサポート 野島</strong></div>
        <div class="confirm-row vertical"><span>当日のお願い</span><strong>床下収納庫周辺のお荷物を移動しておいてください。</strong></div>
      </div>
      <label class="consent"><input type="checkbox" checked /><span>予約内容と注意事項を確認しました</span></label>
      <button class="primary-btn" data-complete="点検予約">この内容で予約を確定する</button>
      <button class="text-btn" data-back>日時を選び直す</button>
    </div>
  </div>`;
}

function careScreen() {
  return `<div class="screen">${statusBar()}${topBar('住まいのお手入れ')}
    <div class="content page"><div class="page-intro"><div class="page-intro__icon">♢</div><h1>季節のお手入れガイド</h1><p>大切なお住まいを長く快適に保つためのお手入れ情報です。</p></div>
      ${[['梅雨前に確認したいこと','雨どい・排水口・外壁まわりのセルフチェック'],['24時間換気のお手入れ','フィルター清掃の目安と簡単な外し方'],['無垢床をきれいに保つ','天然素材にやさしい普段のお掃除方法']].map(([title, text], i) => `<button class="info-card" style="width:100%;text-align:left"><div style="display:grid;grid-template-columns:45px 1fr auto;gap:10px;align-items:center"><span style="font-size:24px">${['☂','◎','⌂'][i]}</span><div><h3 style="margin-bottom:4px">${title}</h3><p style="margin:0;color:var(--muted);font-size:9px;line-height:1.6">${text}</p></div><span>›</span></div></button>`).join('')}
      <button class="secondary-btn" data-route="repair">解決しない場合は相談する</button>
    </div>
  </div>`;
}

function eventsScreen() {
  return `<div class="screen">${statusBar()}${topBar('イベント')}
    <div class="content page"><div class="event-cover"><img src="${eventImage}" onerror="this.src='${homeImage}'" alt="オーナーさま感謝祭" /><span>OWNER LIMITED</span></div>
      <div class="page-intro"><h1>オーナーさま感謝祭 2026</h1><p>日頃の感謝を込めて、ご家族で楽しめる恒例イベントを開催します。</p></div>
      <div class="info-card"><div class="detail-list"><div class="detail-row"><span>▣</span><div><strong>開催日時</strong><p>2026年7月12日（日）10:00〜15:00</p></div></div><div class="detail-row"><span>⌖</span><div><strong>会場</strong><p>野島建設 本社特設会場</p></div></div><div class="detail-row"><span>♧</span><div><strong>内容</strong><p>木工体験、縁日、住まいの相談コーナー、軽食など</p></div></div></div></div>
      <div class="form-card"><h3>参加申し込み</h3><label class="field"><span>参加人数</span><select><option>大人2名・子ども1名</option><option>大人2名</option><option>大人1名</option><option>その他</option></select></label><label class="field"><span>木工体験</span><select><option>参加する（1名）</option><option>参加する（2名）</option><option>参加しない</option></select></label></div>
      <button class="primary-btn" data-complete="イベント申込">この内容で申し込む</button>
    </div>
    ${bottomNav('events')}
  </div>`;
}

function benefitsScreen() {
  return `<div class="screen">${statusBar()}${topBar('オーナー限定特典')}<div class="content page"><div class="page-intro"><div class="page-intro__icon">☆</div><h1>OWNER BENEFITS</h1><p>野島建設のオーナーさまだけが利用できる特典です。</p></div>
    <div class="info-card"><h3>今月の特典</h3><div style="padding:14px;border-radius:12px;background:var(--green-soft);text-align:center"><span style="font-size:28px">♧</span><strong style="display:block;margin:7px 0;font-size:14px">お庭・外構 無料相談会</strong><p style="margin:0;color:var(--muted);font-size:9px">通常相談料 5,500円 → 無料</p></div></div>
    <div class="info-card"><h3>いつでも使える特典</h3><div class="detail-list"><div class="detail-row"><span>✓</span><div><strong>住まいの相談 無料</strong><p>小さな困りごともお気軽にご相談ください。</p></div></div><div class="detail-row"><span>◎</span><div><strong>紹介特典</strong><p>ご紹介者さまとお知り合い双方に特典をご用意。</p></div></div></div></div>
    <button class="primary-btn" data-complete="特典予約">無料相談を予約する</button></div></div>`;
}

function referralScreen() {
  return `<div class="screen">${statusBar()}${topBar('ご家族・ご友人の紹介')}<div class="content page"><div class="page-intro"><div class="page-intro__icon">◎</div><h1>住まいづくりの輪をつなぐ</h1><p>家づくりやリフォームをご検討中の大切な方をご紹介ください。担当者が丁寧にご案内します。</p></div>
    <form id="referral-form"><div class="form-card"><h3>ご紹介する方</h3><label class="field"><span>お名前 <em>必須</em></span><input required placeholder="例）野島 花子" /></label><label class="field"><span>ご関係</span><select><option>ご家族</option><option>ご友人</option><option>職場のお知り合い</option><option>その他</option></select></label><label class="field"><span>ご検討内容</span><select><option>新築住宅</option><option>リフォーム</option><option>まだ決まっていない</option></select></label><label class="field"><span>連絡について</span><select><option>まず私に連絡してほしい</option><option>ご紹介する方へ連絡してよい</option></select></label></div><button class="primary-btn" type="submit">紹介内容を送信する</button></form>
    <p class="mock-note">実際のサービスでは、ご本人の同意を確認してから<br />連絡先をご入力いただく設計を想定しています。</p></div></div>`;
}

function profileScreen() {
  return `<div class="screen">${statusBar()}${topBar('会員情報', false)}<div class="content"><div class="profile-head"><div class="profile-head__avatar">山</div><h1>山田 太郎さま</h1><p>OWNER No. 0248 ・ ご入居 2021年9月</p></div><div class="page"><div class="menu-list"><button><span>⌂</span><span>登録住宅情報</span><span class="arrow">›</span></button><button data-route="inspection"><span>✓</span><span>点検・修理履歴</span><span class="arrow">›</span></button><button><span>▤</span><span>保証書・取扱説明書</span><span class="arrow">›</span></button><button><span>♧</span><span>イベント申込履歴</span><span class="arrow">›</span></button><button><span>⚙</span><span>通知・会員設定</span><span class="arrow">›</span></button></div><p class="mock-note">掲載されている氏名・住宅情報は<br />デモ用の架空データです。</p></div></div>${bottomNav('profile')}</div>`;
}

function successScreen(type) {
  const details = type === '点検予約' ? `予約日時<strong>${state.selectedSlot}</strong>` : type === 'イベント申込' ? '受付番号<strong>EV-260712-18</strong>' : '受付番号<strong>NOJ-260611-024</strong>';
  return `<div class="screen">${statusBar()}${topBar('受付完了')}<div class="content success"><div><div class="confetti"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="success__mark">✓</div><span class="success__eyebrow">THANK YOU</span><h1>${type}を受け付けました</h1><p>ご登録のLINEにも受付内容を<br />お送りしました。</p><div class="receipt">${details}<br />受付日<strong>2026年6月11日</strong></div><div class="line-notice">${icon('line')}<span>LINEに受付メッセージを送信しました</span></div><button class="primary-btn" data-route="home">ホームへ戻る</button></div></div></div>`;
}

function render() {
  const screens = { line: lineScreen, home: homeScreen, repair: repairScreen, 'repair-confirm': repairConfirmScreen, inspection: inspectionScreen, 'inspection-confirm': inspectionConfirmScreen, care: careScreen, events: eventsScreen, benefits: benefitsScreen, referral: referralScreen, profile: profileScreen };
  app.innerHTML = state.screen.startsWith('success:') ? successScreen(state.screen.split(':')[1]) : (screens[state.screen] || homeScreen)();
  bindEvents();
}

function navigate(route, remember = true) {
  if (route === state.screen) return;
  if (remember) state.history.push(state.screen);
  state.screen = route;
  render();
}

function syncRepairDraft() {
  const form = app.querySelector('#repair-form');
  if (!form) return;
  const data = new FormData(form);
  state.repair.place = data.get('place') || state.repair.place;
  state.repair.description = data.get('description') || state.repair.description;
  state.repair.contact = data.get('contact') || state.repair.contact;
  state.repair.contactTime = data.get('contactTime') || state.repair.contactTime;
}

function bindEvents() {
  app.querySelectorAll('[data-route]').forEach(el => el.addEventListener('click', () => navigate(el.dataset.route)));
  app.querySelectorAll('[data-back]').forEach(el => el.addEventListener('click', () => {
    state.screen = state.history.pop() || 'home';
    render();
  }));
  app.querySelectorAll('[data-slot]').forEach(el => el.addEventListener('click', () => {
    state.selectedSlot = el.dataset.slot;
    render();
  }));
  app.querySelectorAll('[data-category]').forEach(el => el.addEventListener('click', () => {
    syncRepairDraft();
    state.repair.category = el.dataset.category;
    render();
  }));
  app.querySelectorAll('[data-urgency]').forEach(el => el.addEventListener('click', () => {
    syncRepairDraft();
    state.repair.urgency = el.dataset.urgency;
    render();
  }));
  const photoTrigger = app.querySelector('[data-photo-trigger]');
  const photoInput = app.querySelector('#repair-photo');
  if (photoTrigger && photoInput) photoTrigger.addEventListener('click', event => { event.preventDefault(); photoInput.click(); });
  if (photoInput) photoInput.addEventListener('change', event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { state.repair.photoUrl = reader.result; render(); };
    reader.readAsDataURL(file);
  });
  app.querySelectorAll('[data-complete]').forEach(el => el.addEventListener('click', () => navigate(`success:${el.dataset.complete}`)));
  const repairForm = app.querySelector('#repair-form');
  if (repairForm) repairForm.addEventListener('submit', event => {
    event.preventDefault();
    syncRepairDraft();
    navigate('repair-confirm');
  });
  const referralForm = app.querySelector('#referral-form');
  if (referralForm) referralForm.addEventListener('submit', event => { event.preventDefault(); navigate('success:ご紹介'); });
}

render();
