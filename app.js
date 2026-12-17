const dialog = document.querySelector('#poster-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');

// 頁面順序：正式海報放在影片之前。
const postersSection = document.querySelector('#posters');
const screeningsSection = document.querySelector('#screenings');
if (postersSection && screeningsSection) screeningsSection.before(postersSection);

document.querySelectorAll('.poster').forEach((poster) => {
  poster.addEventListener('click', () => {
    dialogTitle.textContent = poster.dataset.title;
    dialogDescription.textContent = poster.dataset.description;
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const detailTitle = document.querySelector('.map-detail strong');
const detailCopy = document.querySelector('.map-detail p');
const relationMap = document.querySelector('.relation-map');

const people = [
  { id: 'protagonist', label: '主角', type: 'person', copy: '以為自己是高中生，實際上是十年前公寓火災中喪生、當時只有七歲的孩子。', x: 270, y: 125 },
  { id: 'mother', label: '媽媽', type: 'person', copy: '主角的媽媽，在火災中罹難，仍困在火災當晚準備晚餐與等待家人的記憶裡。', x: 270, y: 215 },
  { id: 'father', label: '爸爸', type: 'person', copy: '火災中唯一生還的人，每年火災紀念日都到紀念碑前放白色百合。', x: 270, y: 305 },
  { id: 'grandmother', label: '鄰居奶奶', type: 'person', copy: '住在主角家隔壁的奶奶，在火災中罹難，死後仍反覆喊著「好燙」。', x: 270, y: 395 },
  { id: 'daughter', label: '奶奶的女兒', type: 'person', copy: '鄰居奶奶的女兒，在火災中沒有逃出公寓，曾替奶奶開門並把醬油交給主角。', x: 270, y: 485 },
  { id: 'child', label: '幼稚園小孩', type: 'person', copy: '住在主角家對門的孩子，畫出整層樓住戶與被黑色塗滿的公寓。', x: 270, y: 575 },
  { id: 'lin', label: '林伯伯', type: 'person', copy: '主角的同層鄰居，在電梯旁反覆整理十年前的泛黃維修單。', x: 270, y: 665 },
  { id: 'chen', label: '陳阿姨', type: 'person', copy: '主角的同層鄰居，在門口用濕抹布反覆擦拭門縫。', x: 270, y: 755 },
];

const events = [
  { id: 'elevator', label: '電梯相遇', type: 'event', copy: '主角因電梯故障改走樓梯，看見林伯伯整理十年前的泛黃維修單。', x: 1020, y: 120 },
  { id: 'soy', label: '借醬油', type: 'event', copy: '媽媽叫主角到隔壁借醬油，主角聽見鄰居奶奶反覆喊著「好燙」。', x: 1020, y: 230 },
  { id: 'drawing', label: '鄰居畫畫', type: 'event', copy: '主角在對門遇見幼稚園小孩；孩子的畫暗示整層樓的真相。', x: 1020, y: 340 },
  { id: 'puddle', label: '地板水漬', type: 'event', copy: '主角經過陳阿姨家，看見她拿濕抹布擦拭怎麼也擦不乾的地板，並聽見煙很快會進來的提醒。', x: 1020, y: 450 },
  { id: 'dinner', label: '晚餐真相', type: 'event', copy: '主角發現自己沒有倒影，媽媽告訴他自己已經等了很久。', x: 1020, y: 560 },
  { id: 'call', label: '爸爸來電', type: 'event', copy: '爸爸在電話中道歉，提到樓下的百合是留給他們的。', x: 1020, y: 670 },
  { id: 'monument', label: '紀念碑相見', type: 'event', copy: '主角在紀念碑前看見爸爸放下白色百合，確認十年前火災的真相。', x: 1020, y: 780 },
];

const relations = [
  ['protagonist', 'mother', '母子'], ['protagonist', 'father', '父子'], ['mother', 'father', '夫妻'], ['grandmother', 'daughter', '母女'],
  ['protagonist', 'elevator'], ['lin', 'elevator'], ['protagonist', 'soy'], ['grandmother', 'soy'], ['daughter', 'soy'], ['mother', 'soy'],
  ['protagonist', 'drawing'], ['child', 'drawing'], ['protagonist', 'puddle'], ['chen', 'puddle'], ['protagonist', 'dinner'], ['mother', 'dinner'],
  ['protagonist', 'call'], ['father', 'call'], ['protagonist', 'monument'], ['father', 'monument'], ['mother', 'monument'],
  ['grandmother', 'monument'], ['daughter', 'monument'], ['child', 'monument'], ['lin', 'monument'], ['chen', 'monument'],
];

const nodes = [...people, ...events];
const nodeById = Object.fromEntries(nodes.map((node) => [node.id, node]));
const edgeMarkup = relations.map(([from, to, label]) => {
  const a = nodeById[from];
  const b = nodeById[to];
  const isPersonLink = a.type === 'person' && b.type === 'person';
  // 人物彼此的關係線放在人物卡片左側的獨立欄位，不壓住卡片文字。
  const startX = isPersonLink ? a.x - 145 : a.x + 105;
  const endX = isPersonLink ? b.x - 145 : b.x - 105;
  const middleX = (startX + endX) / 2;
  const middleY = (a.y + b.y) / 2;
  const labelX = isPersonLink ? a.x - 185 : middleX;
  const labelMarkup = label ? `<g class="edge-label-group"><rect class="edge-label-bg" x="${labelX - 30}" y="${middleY - 17}" width="60" height="25" rx="12" /><text class="edge-label" x="${labelX}" y="${middleY + 1}">${label}</text></g>` : '';
  return `<g class="map-edge" data-from="${from}" data-to="${to}"><line x1="${startX}" y1="${a.y}" x2="${endX}" y2="${b.y}" />${labelMarkup}</g>`;
}).join('');
const nodeMarkup = nodes.map((node) => `<g class="map-node node-${node.type}" tabindex="0" data-node-id="${node.id}" data-map-title="${node.label}" data-map-copy="${node.copy}" transform="translate(${node.x} ${node.y})"><rect x="-105" y="-31" width="210" height="62" rx="5" /><text x="0" y="5">${node.label}</text></g>`).join('');
relationMap.innerHTML = `<text class="map-column-title" x="270" y="55">人物 / PEOPLE</text><text class="map-column-title" x="1020" y="55">事件 / EVENTS</text><line class="map-column-line" x1="650" y1="82" x2="650" y2="800" />${edgeMarkup}${nodeMarkup}`;

function selectNode(node) {
  detailTitle.textContent = node.dataset.mapTitle;
  detailCopy.textContent = node.dataset.mapCopy;
}

document.querySelectorAll('.map-node').forEach((node) => {
  node.addEventListener('click', () => {
    selectNode(node);
    const selectedId = node.dataset.nodeId;
    document.querySelectorAll('.map-node, .map-edge').forEach((item) => item.classList.remove('is-active', 'is-dimmed'));
    node.classList.add('is-active');
    document.querySelectorAll('.map-node').forEach((item) => {
      if (item !== node && !relations.some(([from, to]) => (from === selectedId && to === item.dataset.nodeId) || (to === selectedId && from === item.dataset.nodeId))) item.classList.add('is-dimmed');
    });
    document.querySelectorAll('.map-edge').forEach((edge) => {
      if (edge.dataset.from === selectedId || edge.dataset.to === selectedId) edge.classList.add('is-active');
      else edge.classList.add('is-dimmed');
    });
  });
  node.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      node.click();
    }
  });
});

