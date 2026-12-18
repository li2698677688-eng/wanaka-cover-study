const byId = id => document.getElementById(id);
const games = [
  ['arena','掩体射击','让右侧的蓝色掩体挡住一部分视野。沿着枪管看过去，弹着点落在通道尽头的黑色掩体上。',[6,0],'原版把标题放在山影前。新版拉近枪身，沿枪口的方向就能看到远处的弹着点。'],
  ['screws','彩钉解谜','把木板拼件拉近，露出中心螺钉下的几圈螺纹。第一步该拧哪一颗？',[6,0],'原版给左侧的标题留出空间。新版把拼件放大，中心螺钉露出几圈螺纹，提示下一步可以拧动它。'],
  ['clock','午夜座钟','镜头向上仰，暖光落在接近十二点的表盘上。原图只给了一个房间，悬念就留在两根指针之间。',[6,0],'原版用远景交代房间。新版仰拍钟面，视线集中在快要重合的两根指针上。'],
  ['boxing','擂台对决','左边的直拳刚碰上对手举起的拳套。两人之间留出空隙，让出拳和格挡都看得清。',[6,0],'原版用粉色闪光强调击中瞬间。新版让拳套和手臂的轮廓分开，能看清谁在出拳、谁在格挡。'],
  ['desert','沙漠攻防','红色车队沿公路逼近，右上方的炮塔正击中头车。一道蓝光把攻守双方连在一起。',[6,0],'原版把战场铺满画面。新版拉开炮塔与车队的距离，一道蓝光把炮口和头车连起来。'],
  ['portals','双向传送门','小猫正向蓝门迈步。两扇门里都能看到角落的木桶，提示玩家它们通向同一个房间。',[6,0],'原版的小猫站在两扇门之间。新版让它迈向蓝门，两边都露出同一个木桶。'],
  ['fishing','码头钓鱼','小猫蹬住码头，身体后仰。顺着弯曲的鱼竿和绷紧的线，就能看到跃出水面的鱼。',[6,5,4]],
  ['race','百米冲线','黑猫压低肩膀，迈开大步。前面的黄色选手即将冲线，黑猫还追得上吗？',[6,5,4]],
  ['sling','街头弹弓','木叉向外弯，皮筋绷紧。街对面的绿靶正好落在两根叉臂之间。',[6,5,4]],
  ['snow','雪夜便利店','把自行车留在暗处，让门前的暖光把视线引向货架。截图只交代了地点，没有替游戏编造任务。',[4]],
  ['pub','酒馆倒酒','放大倾斜的杯子，保留泡沫和杯沿之间的空隙。顾客还在等，什么时候该停手？',[4]],
  ['horror','暗夜来客','只留一小片光，让人看清正在逼近的脸和向前迈出的脚。大片黑暗保留了原作的压迫感。',[4]],
  ['school','校园重聚','移开大标题，让前排两位同学相对而立。身后的长桌和灯串交代了这场重聚。',[4]]
];
const rounds = [
  ['减弱特效','收敛光效，海报味还在','同一张赛车截图，第一版要求画成精致的宣传画。第二版强调原有材质，限制光效，却仍然出现大字和火花，连前方的两位对手也消失了。少了对手，追赶的感觉反而变弱。',['kart-a','原版 · 强调宣传画质感'],['kart-b','改写版 · 限制光效和材质升级']],
  ['去掉标题','去掉大字，画面却少了一个重点','我们把测试换成百米赛跑，去掉标题、扬尘和背景虚化。方块角色更像游戏里的人物了，但镜头仍跟在身后，很难看出谁在领先、离终点还有多远。',['race-a','保留标题 · 镜头突出主角'],['race-b','去掉标题 · 还原赛道和角色']],
  ['夸张构图','笑点抢走了比赛','把镜头移到正面，试着让角色撞头、摔倒。表情和动作很醒目，却容易让人误以为游戏要躲避碰撞。我们保留了重新选机位的做法，放弃了额外编排的笑点。',['race-c','正面近景 · 两位选手撞到一起'],['race-d','贴地仰拍 · 跑步变成了跨栏']],
  ['突出玩法','把对手和终点放进同一个画面','黑猫还能反超吗？侧面的镜头同时拍到领先的对手、追赶的黑猫和右边的终点线。后来又用这套思路试了雪夜便利店。没有明确动作时，先让人看清可以走向哪里。',['race-before','原图 · 跟在选手身后'],['race-v4','第四轮 · 看得见差距和终点']],
  ['美术优化','光影细了，缩小后还能看出差别吗？','当原图里的角色只有几个方块，照着原来的比例画，封面也容易显得单薄。第五轮调整了码头的木纹和阴影，水花也更清楚了。把图缩到 240 像素宽，钓手的轮廓和动作依然很像上一轮。',['fishing-v4','第四轮 · 先交代钓手和鱼的位置'],['fishing-v5','第五轮 · 调整木纹、水花和阴影']],
  ['造型重塑','让人一眼看出弹弓瞄准了哪里','第六轮把截图当作草稿，保留画风、配色和玩法，允许重新设计轮廓和比例。我们把直木杆改成有弧度的木叉，画清皮筋如何固定，再把绿靶放进叉口。缩到 240 像素宽，仍能看清瞄准的方向。',['sling-v5','第五轮 · 弹弓偏向画面右侧'],['sling','第六轮 · 叉臂框住绿靶']]
];
const baselines = {
  0: ['-studio','对比原版封面','Studio 原版'],
  5: ['-v5','对比上一版','第 5 轮 · 美术优化'],
  4: ['-v4','对比第 4 轮','第 4 轮 · 突出玩法'],
  screenshot: ['-before','对比原始截图','原始截图']
};
const choices = {studio: [0,'screenshot'], history: ['screenshot',5,4], single: ['screenshot']};
const selected = {studio: 0, history: 'screenshot', single: 'screenshot'};
const picture = id => 'images/' + id + '.webp?v=6';
const promptPath = id => 'prompts/' + id + '.txt?v=6';
const baseline = byId('baseline');
const templateFor = new Map();
const reel = byId('reel');
const select = byId('version');
const stage = byId('stage');
const range = byId('range');
const dialog = document.querySelector('dialog');
const modeButtons = [byId('pair'),byId('slide')];
const previous = byId('before');
const current = byId('after');
const ord = n => String(n).padStart(2,'0');
let index = 0;
let comparison,viewerImages;
let side = 0;
function pressed(buttons,active){
  Array.from(buttons).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
}
function setRatio(){
  stage.style.setProperty('--pct',range.value+'%');
  range.setAttribute('aria-valuetext',comparison[0][1]+' '+range.value+'%，'+comparison[1][1]+' '+(100-range.value)+'%');
}
function refreshRatio(){range.value=50;setRatio()}
range.oninput=setRatio;
// A vertical swipe can move the native thumb before the browser takes over scrolling.
let initialRatio;
range.onpointerdown=()=>{initialRatio=range.value};
range.onpointercancel=()=>{range.value=initialRatio;setRatio()};
modeButtons.forEach((b,i)=>b.onclick=()=>{
  const slide = i===1;
  pressed(modeButtons,i);
  stage.classList.toggle('sliding',slide);
  for(const el of [previous,current]) el.inert=slide;
  range.hidden=byId('handle').hidden=!slide;
  refreshRatio();
});
function showGame(n){
  index=(n+games.length)%games.length;
  const [id,name,note,versions,comparisonNote]=games[index];
  const hasOriginal=versions.includes(0);
  const group=hasOriginal?'studio':versions.includes(5)?'history':'single';
  if(baseline.dataset.group!==group){
    baseline.dataset.group=group;
    baseline.replaceChildren(...choices[group].map(key=>new Option(baselines[key][1],key)));
    baseline.value=selected[group];
    baseline.hidden=group==='single';
  }
  const [suffix,,label]=baselines[baseline.value];
  stage.classList.toggle('studio-pair',suffix==='-studio');
  comparison=[[id+suffix,label],[id,versions[0]===6?'第 6 轮 · 造型重塑':baselines[4][2]]];
  byId('studio-link').hidden=!hasOriginal;
  byId('scene-link').querySelector('span').textContent=hasOriginal?'查看新版提示词':'查看这张封面的提示词';
  [previous,current].forEach((button,i)=>{
    const [src,title]=comparison[i];
    const img=button.querySelector('img');
    img.alt=name+title;
    img.src=picture(src);
    button.querySelector('.tag').textContent=title;
    button.setAttribute('aria-label','放大查看'+name+title);
  });
  byId('case-name').textContent=name;
  byId('case-description').textContent=suffix==='-studio'?comparisonNote:note;
  byId('count').innerHTML='<b>'+ord(index+1)+'</b>  /  '+ord(games.length);
  pressed(reel.children,index);
  const thumb=reel.children[index];
  if(reel.scrollWidth>reel.clientWidth){
    reel.scrollLeft=thumb.offsetLeft-reel.offsetLeft+(thumb.offsetWidth-reel.clientWidth)/2;
  }
  refreshRatio();
}
games.forEach(([id,name],i)=>{
  const b=document.createElement('button');
  const img=new Image();
  img.src=picture(id+'-thumb');img.alt='';
  b.append(img,name);b.onclick=()=>showGame(i);
  reel.append(b);
});
baseline.onchange=()=>{
  selected[baseline.dataset.group]=baseline.value;
  showGame(index);
};
for(const [version,title] of [[6,'造型重塑'],[0,'Studio 原版'],[5,'美术优化'],[4,'突出玩法']]){
  const group=document.createElement('optgroup');
  group.label=version===0?title:'第 '+version+' 轮 · '+title;
  const suffix=version===0?'-studio':version===6?'':'-v'+version;
  const template=version===0?null:'template'+suffix;
  if(template){
    group.append(new Option('通用模板 · '+title,template));
    templateFor.set(template,template);
  }
  for(const [id,name,,versions] of games){
    if(!versions.includes(version))continue;
    const key=versions[0]===version?id:id+suffix;
    group.append(new Option(name+' · '+title,key));
    templateFor.set(key,template);
  }
  select.append(group);
}
reel.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const n=Array.from(reel.children).indexOf(e.target);
  showGame(n+(e.key==='ArrowLeft'?-1:1));reel.children[index].focus({preventScroll:true});
};
byId('prev').onclick=()=>showGame(index-1);
byId('next').onclick=()=>showGame(index+1);
showGame(0);

function showSide(n){
  side=n;
  const [id,label]=viewerImages[side];
  byId('viewer-title').textContent=label;
  byId('full').src=picture(id);
  byId('full').alt=label;
  byId('save-image').href=picture(id);
  byId('view-prev').querySelector('span').textContent=viewerImages[0][1].split(' · ')[0];
  byId('view-next').querySelector('span').textContent=viewerImages[1][1].split(' · ')[0];
  byId('view-prev').disabled=side===0;
  byId('view-next').disabled=side===1;
}
function enlarge(images,n){
  viewerImages=images;
  showSide(n);dialog.showModal();
}
[previous,current].forEach((b,i)=>b.onclick=()=>enlarge(comparison,i));
byId('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
byId('view-prev').onclick=()=>showSide(0);
byId('view-next').onclick=()=>showSide(1);
dialog.onkeydown=e=>{
  if(e.key==='ArrowRight')showSide(1);
  if(e.key==='ArrowLeft')showSide(0);
};

const steps=document.querySelector('.rounds');
const article=byId('round');
function showRound(i){
  pressed(steps.children,i);
  const [,title,detail,...pair]=rounds[i];
  article.innerHTML='<h3>'+title+'</h3><p>'+detail+'</p><div class="history-pair"></div>';
  pair.forEach(([src,label],n)=>{
    const figure=document.createElement('figure');
    const button=previous.cloneNode(true);
    button.removeAttribute('id');button.inert=false;
    button.querySelector('.tag').remove();
    button.querySelector('img').src=picture(src);
    button.querySelector('img').alt=label;
    button.setAttribute('aria-label','放大查看'+label);
    button.onclick=()=>enlarge(pair,n);
    const caption=document.createElement('figcaption');
    caption.textContent=label;
    figure.append(button,caption);article.lastElementChild.append(figure);
  });
}
rounds.forEach(([name],i)=>{
  const b=document.createElement('button');
  b.innerHTML='<span>'+ord(i+1)+'</span>'+name;
  b.onclick=()=>showRound(i);steps.append(b);
});
showRound(rounds.length-1);

const text=byId('text'),copy=byId('copy-text'),statusLine=byId('status');
let raw='',requestId=0,clearNotice;
const cache=new Map();
function resetCopy(){
  clearTimeout(clearNotice);
  statusLine.textContent='';
  copy.querySelector('span').textContent='复制提示词';
}
async function showPrompt(id){
  const version=++requestId;
  select.value=id;
  const template=templateFor.get(id);
  const game=id!==template;
  const image=byId('preview');
  image.hidden=!game;
  if(game)image.src=picture(id);
  byId('hint').textContent=!template?'Studio 根据游戏名、简介和类型生成带英文标题的封面。这里是本次生图使用的完整提示词。':game?'黄色段落是这张图单独填写的场景说明。复制后可搭配对应截图使用。':'写清玩家正在做什么、目标在哪里、从哪个角度看。第六轮还要写出哪些造型可以改，哪些特征必须保留。';
  byId('text-download').href=promptPath(id);
  copy.disabled=true;resetCopy();
  text.textContent='正在加载提示词…';
  try{
    for(const name of new Set([template,id].filter(Boolean))){
      if(!cache.has(name)){
        const response=await fetch(promptPath(name));
        if(!response.ok)throw Error();
        cache.set(name,(await response.text()).trim());
      }
    }
    if(version!==requestId)return;
    raw=cache.get(id);
    if(template){
      const [start,end]=cache.get(template).split('{{scene}}');
      const highlight=document.createElement('mark');
      highlight.textContent=raw.slice(start.length,raw.length-end.length);
      text.replaceChildren(start,highlight,end);
    }else{
      text.textContent=raw;
    }
    copy.disabled=false;
  }catch{
    if(version!==requestId)return;
    text.textContent='提示词加载失败，请下载 TXT 或';
    const retry=document.createElement('button');
    retry.textContent='重新加载';retry.style.display='inline';retry.style.textDecoration='underline';
    retry.onclick=()=>showPrompt(id);text.append(retry);
  }
}
select.onchange=()=>showPrompt(select.value);
byId('studio-link').onclick=()=>showPrompt(games[index][0]+'-studio');
byId('scene-link').onclick=()=>showPrompt(games[index][0]);
document.querySelector('nav a[href="#prompt"]').onclick=()=>showPrompt('template');
copy.onclick=async()=>{
  const version=requestId;
  resetCopy();
  try{
    await navigator.clipboard.writeText(raw);
    if(version!==requestId)return;
    copy.querySelector('span').textContent='已复制';
    clearNotice=setTimeout(resetCopy,2200);
  }catch{
    if(version!==requestId)return;
    const r=document.createRange();r.selectNodeContents(text);
    window.getSelection().removeAllRanges();window.getSelection().addRange(r);
    statusLine.textContent='提示词已选中，请手动复制。';
  }
};
showPrompt('template');
const links=[...document.querySelectorAll('nav a')];
function updateNav(){
  const last=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;
  let active=0;
  const navHeight=document.querySelector('header').offsetHeight;
  links.forEach((link,i)=>{
    if(document.querySelector(link.hash).getBoundingClientRect().top<=navHeight+45)active=i;
  });
  if(last)active=links.length-1;
  links.forEach((link,i)=>{
    if(i===active && !link.hasAttribute('aria-current'))link.setAttribute('aria-current','location');
    else if(i!==active)link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
updateNav();
