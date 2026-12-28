/* 航標海域：以 Canvas 2D 手繪透視的小型 3D 場景，不依賴任何外部函式庫。
   燈塔居中，三個扇區對應三個欄目，每個浮標是一則內容。 */
(function () {
  'use strict';
  var root = document.getElementById('sea');
  if (!root) return;
  var cv = root.querySelector('canvas');
  var ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;

  var CH = {
    t: { name: '環安衛趨勢', color: '#c9a46a', shape: 'cone', centre: 90 },
    p: { name: '風險管理實戰', color: '#9fb6c3', shape: 'can', centre: 210 },
    r: { name: '系統性行為安全', color: '#a7b79c', shape: 'ball', centre: 330 }
  };
  var KIND = { official: '官方來源', analysis: '作者分析', open: '待驗證問題' };

  var NODES = [
    { ch: 't', short: '台灣', kind: 'official', title: '台灣：危險作業風險評估及通報新制 2027/1/1 施行', meta: '第 09 期 · 12/22 公告', text: '法定危險作業須事前評估、防護及依規定通報，條件變更須重評、紀錄存 3 年。T-OiRA 為「將推出」，尚無新制減災成果。', href: 'issue-09.html#region-taiwan', cta: '看第 09 期區域動向' },
    { ch: 't', short: '美國', kind: 'official', title: '美國：Tijuana 污水治理季度更新', fig: '53 MGD', figLabel: '2025/1 以來邊境整體處理能力（區域合計）', meta: '第 09 期 · 12/22 季度更新', text: '公布已完工管線與處理能力、超標等指標；Poniente 與 Carranza 兩條管線 2026/10 完工，50 MGD 擴建仍在施工。', href: 'issue-09.html#case-1', cta: '看第 09 期案例' },
    { ch: 't', short: '英國', kind: 'official', title: '英國：United Utilities 缺陷格柵墜落案判罰', fig: '£600,000', figLabel: '罰款', meta: '第 09 期 · 事故 2024/9/20 · 12/22 判罰', text: '已知缺陷多月，無修復完成證據，事發時未封鎖。智慧手錶協助求救不等於風險已受控。', href: 'issue-09.html#regions', cta: '看第 09 期區域動向' },
    { ch: 't', short: '日本', kind: 'official', title: '日本：長生炭礦潛水與挖掘安全性報告', meta: '第 09 期 · 12/25 公布', text: '厚勞省認為現階段難確認潛水安全；水中無人機也有纜線纏繞與無法回收風險。屬安全性評估結論，非改善成功。', href: 'issue-09.html#regions', cta: '看第 09 期區域動向' },
    { ch: 't', short: '愛爾蘭', kind: 'official', title: '愛爾蘭：離岸風電國家安全路徑圖', fig: '14 領域', figLabel: '海事應變、吊裝、高處、危害能源及能力認證等', meta: '第 09 期 · 12/14 發布（早於本週）', text: '屬協調與制度建議，尚無減災結果；選用原因是再生能源跨機關責任界面與台灣相關。', href: 'issue-09.html#region-ireland', cta: '看第 09 期區域動向' },

    { ch: 'p', short: '三重確認', kind: 'analysis', title: '工程提早完工，為什麼還不能說有效？', meta: '專文 · 2026.12.29', text: '從 Tijuana 污水治理的季度數據、日本小廠降噪量測與 United Utilities 判決，談三重確認卡：完工卡、改善卡與成效卡各有證據，以及修復完成前的過渡期底線（Interim Gate）。', href: 'article-09.html', cta: '閱讀全文' },
    { ch: 'p', short: '休息三距離', kind: 'analysis', title: '有休息區，為什麼大家還是不休息？', meta: '專文 · 2026.12.22', text: '從新舜營造的行動休息站出發，談休息三距離：路程距離、時間距離與許可距離，以及不能被工期交換的熱危害底線（Heat Gate）。', href: 'article-08.html', cta: '閱讀全文' },
    { ch: 'p', short: '四本帳', kind: 'analysis', title: '更省力，為什麼反而慢了？', meta: '專文 · 2026.12.18（12.20 改版）', text: '從奈良照護機構的輔助裝置數據、Morgan 木粉塵判決與 RW Joinery 集塵再利用，談安全科技的四本帳：健康、安全、效率與使用，以及不能被抵銷的風險底線。', href: 'article-07.html', cta: '閱讀全文' },
    { ch: 'p', short: '現場適配', kind: 'analysis', title: '缺失結案了，為什麼現場仍不安全？', meta: '專文 · 2026.12.09', text: '從 Hammerfest LNG 追蹤稽核、Leeson 製程放大與臺北智慧工地數據，談現場適配性、Stop & Re-scope 與三層結案證據。', href: 'article-06.html', cta: '閱讀全文' },
    { ch: 'p', short: '應變閉環', kind: 'analysis', title: '警報響了，然後呢？', meta: '專文 · 2026.12.06', text: '從 Bed Down 的開門連鎖、Amarsul 的獨作警報與 Iowa 的監測數據，談偵測、控制與救援三層閉環，並把應變時間拆成六段來驗證。', href: 'article-05.html', cta: '閱讀全文' },
    { ch: 'p', short: '控制層級', kind: 'analysis', title: '提醒了一百次，為什麼事故還是發生？', meta: '專文 · 2026.11.03', text: '從「叫人小心」到「讓系統不容易出錯」。用米德爾頓酒廠卸桶案例，談控制層級、工程控制與一線參與設計。', href: 'article-01.html', cta: '閱讀全文' },
    { ch: 'p', short: '有效性驗證', kind: 'analysis', title: '風機基礎撐過第一個冬天，為什麼還要回去量？', meta: '專文 · 2026.11.18', text: '用 Rampion 礁體方塊試點拆解三條驗證軌道，再談 CAPA 從執行完成、功能有效到持續有效。', href: 'article-02.html', cta: '閱讀全文' },
    { ch: 'p', short: '結案判斷', kind: 'analysis', title: '濃度降了，真的可以結案了嗎？', meta: '專文 · 2026.11.24', text: '用甲醇排氣改善、York 土壤整治與英格蘭 PFAS 監測，把「完成」和「有效」分開，先定義範圍、驗證效果、安排追蹤。', href: 'article-03.html', cta: '閱讀全文' },
    { ch: 'p', short: '成果邊界', kind: 'official', title: 'Tijuana 污水治理：處理能力與污染改善要分開驗收', fig: '35 MGD', figLabel: 'South Bay 由 25 增至 35 MGD；50 MGD 仍是擴建目標', meta: '美國 · 第 09 期', text: 'Poniente 與 Carranza 兩條管線 2026/10 完工；South Bay 超標情形較 2022–2024 年減少 96%，屬主管機關彙整值，未列統計分母，不能推算居民疾病下降。', href: 'issue-09.html#case-1', cta: '看案例' },
    { ch: 'p', short: '警報升級', kind: 'official', title: 'Resolute：警報有響，也可能沒有第二道防線', fig: '1 分鐘', figLabel: '值班警報升級後啟動全船總警報', meta: '英國 · 第 09 期', text: '警報按設計運作，但調查認為很可能只在駕駛室內升級、未通知其他船員。管理公司另外四艘船已完成改造；報告未提供改造後長期成效數據。', href: 'issue-09.html#case-2', cta: '看案例' },
    { ch: 'p', short: '傳播路徑', kind: 'official', title: '小型金屬加工廠：用開口降噪取代只要求戴好耳塞', fig: 'Ⅲ → Ⅱ', figLabel: '作業環境管理區分（未達第Ⅰ區分）', meta: '日本 · 第 09 期', text: '噴丸設備出入口加設塑膠簾，A 測定結果與 B 測定值均下降。屬 2019 年研究報告收錄的較早案例，沒有聽力或職業病追蹤資料。', href: 'issue-09.html#case-3', cta: '看案例' },
    { ch: 'p', short: '就近休息', kind: 'official', title: '新舜營造：讓休息設施跟著工地移動', fig: '40 分鐘', figLabel: '每作業 40 分鐘就近休息（企業自述安排）', meta: '台灣 · 第 08 期', text: '屏東殺蛇溪工區的多功能行動休息站提供遮陽、風扇、飲水與急救資源，太陽能供電給風扇與噴霧。屬企業自述，未提供熱暴露或休息使用率比較數據。', href: 'issue-08.html#case-1', cta: '看案例' },
    { ch: 'p', short: '責任閉環', kind: 'official', title: 'AGC Glass Europe：數位巡檢要把發現接到改善責任', fig: '2022 年起', figLabel: '推動 Safety of the Future', meta: '比利時 · 第 08 期', text: '手機記錄缺失、照片及改善行動並通知區域主管；AI 卸貨支腿試點仍需更多影像以減少誤報。成果屬官方收錄的定性成果，未附比較期與降幅。', href: 'issue-08.html#case-2', cta: '看案例' },
    { ch: 'p', short: '分開驗收', kind: 'official', title: 'Marathon Pipe Line：清理成果與防再發承諾，分開驗收', fig: '約 51,300 磅', figLabel: '2020 年事故清除並處置的受污染植被碎屑', meta: '美國 · 第 08 期', text: 'Big Creek 約 7.2 英里清理復原由州環境機關監督；罰款與防再發安排仍待公眾評論及法院核准，不宣稱已落實。', href: 'issue-08.html#case-3', cta: '看案例' },
    { ch: 'p', short: '建議落實', kind: 'official', title: 'Didion Milling：把九項調查建議轉成可接受的完成證據', fig: '9 項', figLabel: 'CSB 對公司的改善建議均已結案', meta: '美國 · 第 07 期', text: '建置可燃粉塵管理計畫、專家支援粉塵危害分析並裝設工程防護。這是措施與建議處理的成果，不是事故機率降幅的證明。', href: 'issue-07.html#case-1', cta: '看案例' },
    { ch: 'p', short: '局部排氣', kind: 'official', title: 'RW Joinery：少一次人工廢料處理，同時改善粉塵與成本', fig: '8,000 英鎊', figLabel: '燃料與掩埋成本合計每年節省', meta: '英國 · 第 07 期', text: '擴充局部排氣，木粉與刨屑自動送往燃燒供暖系統，工作場所粉塵降低。來源未提供個人暴露濃度或燃燒排放測值。', href: 'issue-07.html#case-2', cta: '看案例' },
    { ch: 'p', short: '多元指標', kind: 'official', title: '奈良ベテルホーム：腰痛回報改善，並不代表總工時變短', fig: '19% → 7%', figLabel: '起床活動時腰痛自評「中度疼痛」比例', meta: '日本 · 第 07 期', text: '穿戴式肌力輔助裝置限縮於特定如廁情境試用。移動／移位／翻身時間由 24.4 分降為 23.6 分，加入裝置穿脫 5.8 分後合計 29.4 分；屬小型前後比較與自評。', href: 'issue-07.html#case-3', cta: '看案例' },

    { ch: 'r', short: '觀察系統', kind: 'analysis', title: '當 BBS 只觀察員工，誰來觀察系統？', meta: '核心觀點 01 · 2026.12.02', text: '從 BBS 的四個盲點出發，提出系統性行為安全管理（SBS）的定義、五個觀察層次、五步實踐流程與候選績效指標。', href: 'sbs-01.html', cta: '閱讀全文' },
    { ch: 'r', short: '組織沉默', kind: 'analysis', title: '大家都說沒問題，主管怎麼知道真的沒問題？', meta: '專文 · 2026.11.28', text: '用 ABC 模型看會議室裡的沉默，從 Singer Instruments 的保密訪談、人力調整與回訪，談讓說出問題真的有用，並讓 BBS 也觀察主管。', href: 'article-04.html', cta: '閱讀全文' },
    { ch: 'r', short: '停工', kind: 'open', title: '時間壓力與停工判斷', meta: '研究議程', text: '工期緊迫或交接資訊不足時，哪些條件會影響工作者暫停作業的決定？', href: 'behavior.html#questions', cta: '看研究問題' },
    { ch: 'r', short: '通報', kind: 'open', title: '主管回應與危害通報', meta: '研究議程', text: '主管首次回應的方式，以及後續是否回報處理進度，如何影響員工下次通報的意願？', href: 'behavior.html#questions', cta: '看研究問題' },
    { ch: 'r', short: '設計', kind: 'open', title: '工作設計與控制措施', meta: '研究議程', text: '表單、工具與設備如何影響安全步驟的執行？哪些步驟最常卡住或被跳過？', href: 'behavior.html#questions', cta: '看研究問題' }
  ];

  // 英文版：en/beacon-en.js 會先定義 window.BEACON_I18N，覆蓋欄目名稱、來源標籤與浮標資料
  var L = window.BEACON_I18N || null;
  if (L) {
    if (L.ch) Object.keys(L.ch).forEach(function (k) { if (CH[k]) CH[k].name = L.ch[k]; });
    if (L.kind) KIND = L.kind;
    if (L.nodes) NODES = L.nodes;
  }

  var RAD = Math.PI / 180, TAU = Math.PI * 2, R_SEA = 7.4;
  // 依欄目把浮標排進各自的扇區
  // 扇區寬度依浮標數量分配；環安衛趨勢固定以 90° 為中心，預設朝向觀看者
  var keys = Object.keys(CH), weight = {}, total = 0;
  keys.forEach(function (k) {
    var c = NODES.filter(function (n) { return n.ch === k; }).length;
    weight[k] = Math.max(c, 5); total += weight[k];
  });
  var start = 90 - weight.t / total * 180, bounds = [];
  keys.forEach(function (k) {
    var span = weight[k] / total * 360;
    CH[k].from = start; CH[k].centre = start + span / 2; CH[k].span = span;
    bounds.push(start); start += span;
  });
  keys.forEach(function (k) {
    var list = NODES.filter(function (n) { return n.ch === k; });
    var half = CH[k].span / 2 - 10;
    list.forEach(function (n, i) {
      var f = (i + 0.5) / list.length * 2 - 1;
      n.a = (CH[k].centre + f * half) * RAD;
      n.r = list.length < 4 ? (i % 2 ? 5.7 : 3.9) : list.length < 7 ? (i % 2 ? 5.9 : 3.5) : [3.3, 6.0, 4.65][i % 3];
      n.x = Math.cos(n.a) * n.r; n.z = Math.sin(n.a) * n.r;
      n.phase = i * 1.7 + CH[k].centre;
    });
  });

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = 1;
  var yaw = 0, pitch = 0.52, zoom = null, targetYaw = null;
  function defZoom() { return W < 700 ? 1 : 0.74; }
  var filter = 'all', selected = NODES[0], hover = null;
  var lastTouch = -1e9, visible = true, t = 0, last = 0, raf = 0;
  var cx, cy, F, D = 22, cosY, sinY, cosP, sinP;

  function setCam() {
    cosY = Math.cos(yaw); sinY = Math.sin(yaw); cosP = Math.cos(pitch); sinP = Math.sin(pitch);
    var base = Math.min(W * 0.44, H * 0.9) / R_SEA;
    if (zoom === null) zoom = defZoom();
    F = base * D * zoom; cx = W / 2; cy = H * (W < 700 ? 0.57 : 0.47);
  }
  function proj(x, y, z) {
    var x1 = x * cosY + z * sinY, z1 = -x * sinY + z * cosY;
    var y2 = y * cosP - z1 * sinP, z2 = y * sinP + z1 * cosP;
    var s = F / (D - z2);
    return { x: cx + x1 * s, y: cy - y2 * s, s: s, d: z1 };
  }
  function wrap(a) { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; }

  function resize() {
    var r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(200, r.width); H = Math.max(200, r.height);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    draw();
  }

  function ring(r, style, lw, dash) {
    ctx.beginPath();
    for (var i = 0; i <= 72; i++) {
      var a = i / 72 * TAU, p = proj(Math.cos(a) * r, 0, Math.sin(a) * r);
      if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
    }
    ctx.strokeStyle = style; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
  }
  function seg(a, r0, r1, style, lw) {
    var p = proj(Math.cos(a) * r0, 0, Math.sin(a) * r0), q = proj(Math.cos(a) * r1, 0, Math.sin(a) * r1);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = style; ctx.lineWidth = lw; ctx.stroke();
  }

  function drawSea() {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#131f26'); g.addColorStop(1, '#18262e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 海面圓盤
    ctx.beginPath();
    for (var i = 0; i <= 72; i++) { var a = i / 72 * TAU, p = proj(Math.cos(a) * R_SEA, 0, Math.sin(a) * R_SEA); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
    var c0 = proj(0, 0, 0);
    var sg = ctx.createRadialGradient(c0.x, c0.y, 0, c0.x, c0.y, R_SEA * c0.s);
    sg.addColorStop(0, '#263a44'); sg.addColorStop(1, '#1b2a33');
    ctx.fillStyle = sg; ctx.fill();
    for (var r = 1.5; r < R_SEA; r += 1.5) ring(r, 'rgba(190,205,214,.13)', 1);
    ring(R_SEA, 'rgba(201,164,106,.55)', 1.5);
    for (var d = 0; d < 360; d += 10) {
      var major = d % 30 === 0;
      seg(d * RAD, major ? R_SEA - 0.35 : R_SEA - 0.18, R_SEA, 'rgba(201,164,106,' + (major ? '.6' : '.3') + ')', 1);
    }
    for (d = 0; d < 360; d += 30) seg(d * RAD, 1.5, R_SEA - 0.35, 'rgba(255,255,255,.05)', 1);
    // 扇區分界與名稱
    bounds.forEach(function (b) { seg(b * RAD, 1.2, R_SEA, 'rgba(201,164,106,.32)', 1.2); });
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    Object.keys(CH).forEach(function (k) {
      var a = CH[k].centre * RAD, p = proj(Math.cos(a) * (R_SEA + 0.6), 0, Math.sin(a) * (R_SEA + 0.6));
      var front = (p.d / (R_SEA + 0.6) + 1) / 2;
      ctx.globalAlpha = (filter === 'all' || filter === k ? 1 : 0.35) * (0.35 + 0.65 * front);
      ctx.font = '700 ' + Math.round(Math.max(12, Math.min(15, W / 42))) + 'px system-ui, -apple-system, "Segoe UI", "PingFang TC", "Microsoft JhengHei", sans-serif';
      ctx.fillStyle = CH[k].color;
      var tw = ctx.measureText(CH[k].name).width / 2 + 6;
      ctx.fillText(CH[k].name, Math.min(Math.max(p.x, tw), W - tw), p.y);
    });
    ctx.globalAlpha = 1;
  }

  function beamAngle() { return reduce ? (selected ? selected.a : 90 * RAD) : (t * TAU / 12) % TAU; }

  function drawBeam(b) {
    var top = proj(0, 3.05, 0), half = 0.17, pts = [];
    for (var i = 0; i <= 8; i++) { var a = b - half + i / 8 * half * 2; pts.push(proj(Math.cos(a) * R_SEA, 0, Math.sin(a) * R_SEA)); }
    var o = proj(0, 0, 0), tip = proj(Math.cos(b) * R_SEA, 0, Math.sin(b) * R_SEA);
    var g = ctx.createLinearGradient(o.x, o.y, tip.x, tip.y);
    g.addColorStop(0, 'rgba(201,164,106,.42)'); g.addColorStop(1, 'rgba(201,164,106,.04)');
    ctx.beginPath(); ctx.moveTo(o.x, o.y); pts.forEach(function (p) { ctx.lineTo(p.x, p.y); }); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    var g2 = ctx.createLinearGradient(top.x, top.y, tip.x, tip.y);
    g2.addColorStop(0, 'rgba(255,243,220,.30)'); g2.addColorStop(1, 'rgba(255,243,220,0)');
    ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(pts[0].x, pts[0].y); ctx.lineTo(pts[8].x, pts[8].y); ctx.closePath(); ctx.fillStyle = g2; ctx.fill();
  }

  function drawLighthouse() {
    var p = proj(0, 0, 0), s = p.s, x = p.x, y = p.y;
    ctx.beginPath(); ctx.ellipse(x, y, 0.95 * s, 0.95 * s * sinP, 0, 0, TAU); ctx.fillStyle = '#3a4850'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y - 0.08 * s, 0.7 * s, 0.7 * s * sinP, 0, 0, TAU); ctx.fillStyle = '#55646c'; ctx.fill();
    var hb = 2.6, wb = 0.42, wt = 0.26;
    for (var i = 0; i < 4; i++) {
      var f0 = i / 4, f1 = (i + 1) / 4, w0 = wb + (wt - wb) * f0, w1 = wb + (wt - wb) * f1;
      ctx.beginPath();
      ctx.moveTo(x - w0 * s, y - f0 * hb * s); ctx.lineTo(x + w0 * s, y - f0 * hb * s);
      ctx.lineTo(x + w1 * s, y - f1 * hb * s); ctx.lineTo(x - w1 * s, y - f1 * hb * s); ctx.closePath();
      ctx.fillStyle = i % 2 ? '#b5503a' : '#eef1f2'; ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,.16)';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + wb * s, y); ctx.lineTo(x + wt * s, y - hb * s); ctx.lineTo(x, y - hb * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1b2a33'; ctx.fillRect(x - 0.4 * s, y - (hb + 0.08) * s, 0.8 * s, 0.1 * s);
    ctx.save(); ctx.shadowColor = '#fff1d6'; ctx.shadowBlur = 0.9 * s;
    ctx.fillStyle = '#fff4dc'; ctx.fillRect(x - 0.2 * s, y - (hb + 0.52) * s, 0.4 * s, 0.44 * s); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - 0.3 * s, y - (hb + 0.52) * s); ctx.lineTo(x + 0.3 * s, y - (hb + 0.52) * s); ctx.lineTo(x, y - (hb + 0.85) * s); ctx.closePath();
    ctx.fillStyle = '#1b2a33'; ctx.fill(); ctx.strokeStyle = '#c9a46a'; ctx.lineWidth = 1; ctx.stroke();
  }

  function drawBuoy(n, p, lit) {
    var c = CH[n.ch], on = filter === 'all' || filter === n.ch;
    var isSel = n === selected, isHov = n === hover;
    var s = Math.max(p.s, 17), x = p.x, bob = reduce ? 0 : Math.sin(t * 1.4 + n.phase) * 0.05 * s, y = p.y + bob;
    var tilt = reduce ? 0 : Math.sin(t * 1.1 + n.phase) * 0.05;
    ctx.globalAlpha = on ? 1 : 0.22;
    if (isSel) {
      var pulse = reduce ? 0.5 : (Math.sin(t * 3) + 1) / 2;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, (0.62 + pulse * 0.12) * s, (0.62 + pulse * 0.12) * s * sinP, 0, 0, TAU);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.4 * s, 0.4 * s * sinP, 0, 0, TAU); ctx.fillStyle = 'rgba(10,18,23,.5)'; ctx.fill();
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-0.3 * s, 0); ctx.lineTo(0.3 * s, 0); ctx.lineTo(0.2 * s, -0.36 * s); ctx.lineTo(-0.2 * s, -0.36 * s); ctx.closePath();
    ctx.fillStyle = c.color; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, -0.36 * s, 0.25 * s, 0.36 * s);
    ctx.strokeStyle = '#e8ecee'; ctx.lineWidth = Math.max(1.5, 0.05 * s);
    ctx.beginPath(); ctx.moveTo(0, -0.36 * s); ctx.lineTo(0, -0.92 * s); ctx.stroke();
    var m = 0.19 * s, ty = -1.0 * s;
    ctx.fillStyle = c.color; ctx.beginPath();
    if (c.shape === 'cone') { ctx.moveTo(0, ty - m * 1.15); ctx.lineTo(m, ty + m * 0.7); ctx.lineTo(-m, ty + m * 0.7); ctx.closePath(); }
    else if (c.shape === 'can') { ctx.rect(-m * 0.85, ty - m * 0.85, m * 1.7, m * 1.7); }
    else { ctx.arc(0, ty, m, 0, TAU); }
    ctx.fill();
    var glow = Math.max(lit, isSel || isHov ? 1 : 0);
    if (glow > 0.02 && on) {
      ctx.shadowColor = '#fff1d6'; ctx.shadowBlur = 14 * glow; ctx.globalAlpha = glow;
      ctx.fillStyle = '#fff4dc'; ctx.beginPath(); ctx.arc(0, ty - m * 1.7, 2 + 2.5 * glow, 0, TAU); ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.restore();
    // 標籤：近處常亮，遠處在光束掃過時浮現
    var front = (p.d / 6 + 1) / 2;
    var la = on ? Math.max(isSel || isHov ? 1 : 0, 0.06 + 0.94 * Math.pow(front, 1.6), lit) : 0.12;
    ctx.globalAlpha = Math.min(1, la);
    var fs = Math.round(Math.max(11, Math.min(14, s * 0.42)));
    ctx.font = (isSel || isHov ? '800 ' : '600 ') + fs + 'px system-ui, -apple-system, "Segoe UI", "PingFang TC", "Microsoft JhengHei", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var ly = p.y + 0.4 * s * sinP + 5, tw = ctx.measureText(n.short).width;
    if (isSel || isHov) { ctx.fillStyle = '#c9a46a'; ctx.fillRect(p.x - tw / 2 - 5, ly - 2, tw + 10, fs + 6); ctx.fillStyle = '#1b2a33'; }
    else { ctx.fillStyle = '#eef1f2'; }
    ctx.fillText(n.short, p.x, ly + 1);
    ctx.globalAlpha = 1;
    n._hx = x; n._hy = y - 0.5 * s; n._hr = Math.max(24, 0.62 * s);
  }

  var hud = root.querySelector('.sea-hud');
  function draw() {
    if (!W) return;
    setCam();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSea();
    var b = beamAngle();
    drawBeam(b);
    var items = NODES.map(function (n) { return { n: n, p: proj(n.x, 0, n.z) }; });
    items.push({ n: null, p: proj(0, 0, 0) });
    items.sort(function (a, c) { return a.p.d - c.p.d; });
    items.forEach(function (it) {
      if (!it.n) return drawLighthouse();
      var diff = Math.abs(wrap(it.n.a - b));
      drawBuoy(it.n, it.p, Math.max(0, 1 - diff / 0.4));
    });
    if (hud) {
      var brg = Math.round(((yaw / RAD) % 360 + 360) % 360);
      hud.textContent = (L && L.hud ? L.hud : '燈質 Fl W 12s　方位 ') + ('00' + brg).slice(-3) + '°';
    }
  }

  function frame(now) {
    raf = 0;
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (!reduce) t += dt;
    if (targetYaw !== null) {
      var d = wrap(targetYaw - yaw);
      if (Math.abs(d) < 0.002 || reduce) { yaw = targetYaw; targetYaw = null; } else yaw += d * Math.min(1, dt * 4.5);
    } else if (!reduce && !dragging && now - lastTouch > 7000) {
      yaw += dt * 0.045;
    }
    draw();
    if (visible && (!reduce || targetYaw !== null)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  // 資訊面板
  var panel = root.querySelector('.sea-card');
  var listEl = root.querySelector('.sea-list');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var n = selected; if (!n || !panel) return;
    panel.innerHTML =
      '<div class="meta"><span class="src ' + n.kind + '">' + KIND[n.kind] + '</span><span>' + esc(CH[n.ch].name) + ' · ' + esc(n.meta) + '</span></div>' +
      '<h3>' + esc(n.title) + '</h3>' +
      (n.fig ? '<p class="fig"><b>' + esc(n.fig) + '</b><span>' + esc(n.figLabel) + '</span></p>' : '') +
      '<p>' + esc(n.text) + '</p>' +
      '<a class="go" href="' + esc(n.href) + '">' + esc(n.cta) + ' <span aria-hidden="true">→</span></a>';
    if (listEl) [].forEach.call(listEl.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-current', String(NODES[+b.dataset.i] === n));
    });
  }
  function select(n, turn) {
    selected = n;
    if (turn !== false) targetYaw = yaw + wrap(n.a - Math.PI / 2 - yaw);
    if (filter !== 'all' && filter !== n.ch) setFilter('all');
    lastTouch = performance.now();
    render(); kick(); if (reduce) draw();
  }
  if (listEl) {
    listEl.innerHTML = NODES.map(function (n, i) {
      return '<li><button type="button" data-i="' + i + '"><small>' + esc(n.short) + '</small><span>' + esc(n.title) + '</span></button></li>';
    }).join('');
    listEl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) select(NODES[+b.dataset.i]);
    });
  }

  // 欄目篩選
  var chips = root.querySelectorAll('.chip');
  function setFilter(f) {
    filter = f;
    [].forEach.call(chips, function (c) { c.setAttribute('aria-pressed', String(c.dataset.ch === f)); });
    if (f !== 'all') targetYaw = yaw + wrap(CH[f].centre * RAD - Math.PI / 2 - yaw);
    lastTouch = performance.now(); kick(); if (reduce) draw();
  }
  [].forEach.call(chips, function (c) { c.addEventListener('click', function () { setFilter(c.dataset.ch); }); });

  // 指標互動：拖曳旋轉、點選浮標
  var dragging = false, px = 0, py = 0, moved = 0;
  function pick(e) {
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 1e9;
    NODES.forEach(function (n) {
      if (filter !== 'all' && filter !== n.ch) return;
      var d = Math.hypot(x - n._hx, y - n._hy);
      if (d < n._hr && d < bd) { bd = d; best = n; }
    });
    return best;
  }
  cv.addEventListener('pointerdown', function (e) {
    dragging = true; moved = 0; px = e.clientX; py = e.clientY; targetYaw = null;
    cv.classList.add('dragging'); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    lastTouch = performance.now(); kick();
  });
  cv.addEventListener('pointermove', function (e) {
    if (dragging) {
      var dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      yaw += dx * 0.008;
      if (e.pointerType === 'mouse') pitch = Math.max(0.3, Math.min(0.95, pitch + dy * 0.004));
      lastTouch = performance.now();
      if (reduce) draw();
    } else if (e.pointerType === 'mouse') {
      var h = pick(e);
      if (h !== hover) { hover = h; cv.classList.toggle('hit', !!h); if (reduce) draw(); }
    }
  });
  function up(e) {
    if (!dragging) return;
    dragging = false; cv.classList.remove('dragging');
    if (e.type === 'pointerup' && moved < 8) { var n = pick(e); if (n) select(n); }
    lastTouch = performance.now();
  }
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', function () { if (hover) { hover = null; cv.classList.remove('hit'); if (reduce) draw(); } });
  cv.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight') {
      var i = NODES.indexOf(selected) + (k === 'ArrowRight' ? 1 : -1);
      select(NODES[(i + NODES.length) % NODES.length]); e.preventDefault();
    } else if (k === 'Enter' && selected) { location.href = selected.href; }
  });
  [].forEach.call(root.querySelectorAll('.sea-tools button'), function (b) {
    b.addEventListener('click', function () {
      var a = b.dataset.act;
      if (a === 'in') zoom = Math.min(1.9, zoom * 1.2);
      else if (a === 'out') zoom = Math.max(0.55, zoom / 1.2);
      else { zoom = defZoom(); pitch = 0.52; targetYaw = yaw + wrap(0 - yaw); }
      lastTouch = performance.now(); kick(); if (reduce) draw();
    });
  });

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(cv); else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting; if (visible) kick();
  }).observe(cv);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });

  var sum = root.querySelector('.sea-panel summary');
  if (sum) sum.textContent = L && L.list ? L.list(NODES.length) : '全部浮標清單（' + NODES.length + '）';
  cv.setAttribute('aria-label', L && L.aria ? L.aria(NODES.length) : '可旋轉的 3D 海圖：中央是燈塔，周圍 ' + NODES.length + ' 個浮標分屬三個欄目。按左右方向鍵切換浮標，按 Enter 前往內容；旁邊的清單列出全部項目。');
  render(); resize(); kick();
})();
