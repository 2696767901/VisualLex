const $ = s => document.querySelector(s);
const demos = {
  '形变':['Morph','morph','morph',''],
  '弹跳':['Bounce','jump','star','●'],
  '交错入场':['Stagger','stagger','bars','<em></em>'.repeat(3)],
  '水波纹':['Ripple','ripple','ring',''],
  '翻转':['Flip','flip','flip','✦'],
  '脉冲':['Pulse','pulse','star','♥'],
  '放大入场':['Zoom in','pop','tile','↗'],
  '淡入':['Fade in','fade','star','✽'],
  '滑入':['Slide in','move','tile','→'],
  '弹出':['Pop','pop','star','✹'],
  '抖动':['Shake','shake','tile','!'],
  '五彩纸屑':['Confetti','rain','',''],
  '数字滚动':['Count up','roll','counter','100'],
  '打字机':['Typewriter','type','type','Hello'],
  '发光':['Glow','glow','star','✦'],
  '模糊过渡':['Blur','blur','','Focus']
};
const colors=['#c5b5ff','#ff946f','#c5ef81','#9ad9ff','#ffda73','#ffaec9'];
const aliases={'视差':'背景动得慢 滚动背景 往下滑时背景动得慢一点 滚动时背景比前景慢','玻璃拟态':'苹果半透明 毛玻璃','交错入场':'卡片一个接一个蹦出来 依次出现 挨个出现','脉冲':'像心跳 呼吸灯','翻转':'翻牌','打字机':'逐字显示'};
const selected=new Set();
let category='动效';
function button(label,action){
  const el=document.createElement('button');
  el.textContent=label;
  el.onclick=action;
  return el;
}
function preview(name){
  const [en,a,cls,symbol]=demos[name];
  const i=Object.keys(demos).indexOf(name);
  const fig=document.createElement('figure');
  fig.style.background=colors[i%6];
  fig.setAttribute('aria-hidden','true');
  fig.innerHTML='<small>VL / '+String(i+1).padStart(2,'0')+'</small>';
  const shape=document.createElement('span');
  shape.className=cls;
  shape.style.setProperty('--a',a==='ripple'?'none':a);
  shape.innerHTML=symbol;
  if(a==='rain'){
    for(let k=0;k<24;k++){
      const piece=document.createElement('span');
      piece.className='paper';
      piece.style.cssText='left:'+k*4.3+'%;--a:rain;--delay:-'+(k*1.37%2.6)+'s;--color:'+['#23222b','#fff','#7041ff'][k%3];
      fig.append(piece);
    }
  }else fig.append(shape);
  return fig;
}
setInterval(()=>{
  const el=$('.counter');
  if(el&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    el.textContent=Math.min(100,Math.round((el.getAnimations?.()[0]?.currentTime??1100)%2600/11));
},60);
function render(){
  const normalize=s=>s.toLowerCase().replace(/[\s，。！、？的]/g,'');
  const q=normalize($('#q').value);
  const list=words.filter(([c,n,...rest])=>q?
    normalize([c,n,...rest,aliases[n],demos[n]?.[0],examples[n]?.[0],examples[n]?.[2]].join(' ')).includes(q):
    category==='全部'||c===category);
  if(!q&&category==='动效')list.sort((x,y)=>Object.keys(demos).indexOf(x[1])-Object.keys(demos).indexOf(y[1]));
  $('#title').textContent=q?'搜索结果':category;
  $('#total').textContent=list.length+' / '+words.length;
  $('nav').textContent='';
  for(const c of ['全部',...new Set(words.map(w=>w[0]))]){
    const btn=button(c,()=>{category=c;$('#q').value='';render()});
    if(!q&&c===category)btn.className='active';
    $('nav').append(btn);
  }
  $('#grid').textContent='';
  if(!list.length)$('#grid').textContent='没找到，试试更短的词，比如「卡片」。';
  for(const word of list){
    const [c,n,desc]=word;
    const card=document.createElement('article');
    card.append(demos[n]?preview(n):example(n));
    const row=document.createElement('div');
    const note=document.createElement('small');
    note.textContent=demos[n]?.[0]||examples[n][0];
    const add=button('',()=>{
      if(selected.has(word))selected.delete(word);else selected.add(word);
      sync();
    });
    function sync(){
      add.textContent=selected.has(word)?'✓':'+';
      add.classList.toggle('on',selected.has(word));
      add.setAttribute('aria-pressed',selected.has(word));
      add.setAttribute('aria-label','选择'+n);
      $('#count').textContent=selected.size;
    }
    sync();
    row.append(n,note,add);
    const p=document.createElement('p');
    p.textContent=desc;
    card.append(row,p);
    $('#grid').append(card);
  }
}
// Replace conflicting instructions with one scoped alternative.
function compose(items,mode){
  const names=new Set(items.map(w=>w[1]));
  const omit=new Set(),fixes=[];
  function merge(a,b,s){
    if(names.has(a)&&names.has(b)){
      omit.add(a);omit.add(b);fixes.push(s);
    }
  }
  if(names.has('极简')&&(names.has('花里胡哨')||names.has('华丽有层次'))){
    ['极简','华丽有层次','花里胡哨'].forEach(n=>omit.add(n));
    fixes.push('正文用极简排版，装饰集中在主视觉边缘，保持标题周围留白');
  }
  const materials=['玻璃拟态','新拟态','黏土拟态','拟物'].filter(n=>names.has(n));
  if(names.has('扁平')&&materials.length){
    ['扁平',...materials].forEach(n=>omit.add(n));
    fixes.push('导航与正文采用扁平色块，仅主视觉使用'+materials[0]+'，避免多种材质叠加');
  }else if(materials.length>1){
    materials.forEach(n=>omit.add(n));
    fixes.push('主界面统一采用'+materials[0]+'，将'+materials.slice(1).join('、')+'留作独立备选方案');
  }
  merge('下拉','选项摊开','常用选项直接摊开，低频选项收进“更多”下拉菜单');
  merge('空状态','空状态友好','空状态用一幅小插画解释现状，并给出下一步操作');
  merge('骨架屏','加载有交代','加载时用匹配内容布局的骨架屏占位，完成后原位替换');
  merge('分段控件','滑块穿行','分段控件共用一个选中滑块，在文字下方平滑移动');
  merge('淡入','交错入场','列表项按阅读顺序依次淡入，相邻项错开约 80 毫秒');
  const lines=items.filter(w=>!omit.has(w[1])).map(([c,n,d,s])=>mode===1?'【'+c+' · '+n+'】'+s:s);
  const all=[...new Set([...fixes,...lines])];
  const output=mode===1?all.map((s,i)=>(i+1)+'. '+s+'。').join('\n'):mode===2?'拜托啦，帮我这样设计好不好？\n'+all.join('。\n')+'～':all.join('。')+'。';
  return {text:items.length?output:'',merged:fixes.length};
}

function basket(){
  const items=[...selected],mode=$('select').selectedIndex;
  $('#items').textContent='';
  for(const w of items)$('#items').append(button(w[1]+' ×',()=>{selected.delete(w);basket()}));
  const result=compose(items,mode);
  $('textarea').value=result.text;
  $('#advice').textContent=result.merged?'已协调或合并 '+result.merged+' 组要求，请检查生成的指令。':'';
  $('textarea').placeholder='点击卡片上的 + 添加效果';
  $('#copy').disabled=$('#clear').disabled=!items.length;
  $('[role=status]').textContent='';
  $('#count').textContent=items.length;
}
$('#q').oninput=render;
$('#open').onclick=()=>{basket();$('dialog').showModal()};
$('dialog').onclose=render;
$('select').onchange=basket;
$('#clear').onclick=()=>{selected.clear();basket()};
$('#copy').onclick=async()=>{
  const area=$('textarea');
  try{await navigator.clipboard.writeText(area.value);$('[role=status]').textContent='已复制'}
  catch{area.focus();area.select();$('[role=status]').textContent='已选中文字，请手动复制'}
};
render();
