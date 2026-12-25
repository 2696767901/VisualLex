// Each row gives a search term, a miniature example and optional aliases.
const examples = {
折叠箭头:['Disclosure','设计说明　⌄','收起展开'],
底部导航:['Bottom navigation','⌂ 首页　♡ 收藏　◎ 我的'],
页眉:['Header','✽ Studio　　　　菜单'],
汉堡抽屉:['Navigation drawer','☰　目录　│　　←','三条杠菜单'],
分段控件:['Segmented control','[ 日 ]　 周　 月'],
标签片:['Filter chips','[全部]　#摄影　#绘画'],
手风琴:['Accordion','⌄ 基础设置|　 字体　颜色|› 高级设置'],
轮播圆点:['Pagination dots','●　━━　●　●','轮播图指示器'],
徽章:['Badge','✉  ❸','小红点'],
标签:['Tag','展品 01　[馆藏]'],
缎带:['Ribbon','◢ 推荐 ◤'],
状态点:['Status dot','● 在线　　 ○ 离线'],
进度条:['Progress bar','━━━━━ ┄┄　72%'],
迷你折线:['Sparkline','▁▃▂▅▃▆█　+26%'],
热力图:['Heatmap','▧ ░ ▓ ▒ ░ ▧|▓ ░ ▒ ▓ ▧ ▓|░ ▒ ░ ▓ ▓ ▒'],
骨架屏:['Skeleton screen','▰▰▰▰　|▬▬▬▬▬▬|▬▬▬▬　　','加载占位'],
滑杆:['Slider','━━━●───　50%'],
开关:['Toggle','关 ◯━━　　━━● 开'],
步进器:['Stepper','−　　 03　　 ＋'],
旋钮:['Dial','◴　75°'],
勾选单选:['Checkbox / Radio','☑ 多选　　 ◉ 单选'],
下拉:['Dropdown','语言　⌄|✓ 中文|　 English'],
占位符:['Placeholder','⌕　输入展品名…'],
浮动按钮:['Floating action button','　　　　　　|　　　　　⊕'],
卡片:['Card','✽　春季特展|04.12　→'],
主视觉:['Hero','春日来信|SPRING　 /　 01'],
弹窗:['Modal','保留改动？|取消　 [保存]'],
底部面板:['Bottom sheet','━|分享　收藏　复制'],
轻提示:['Toast','✓　已复制'],
横幅:['Banner','新展开放　 立即查看　×'],
气泡提示:['Tooltip','加入收藏|▾|♡'],
空状态:['Empty state','◇|暂无作品　[新建]'],
图形化:['Pictograms','☀　☁　☂'],
互动化:['Interactive','←　 拖动 ◉　 →'],
极简:['Minimalism','Less.','简约 性冷淡'],
扁平:['Flat design','● ■ ▲'],
玻璃拟态:['Glassmorphism','Glass','磨砂玻璃 苹果风'],
新拟态:['Neumorphism','◉'],
黏土拟态:['Claymorphism','✿','粘土'],
拟物:['Skeuomorphism','▣　REC'],
粗野主义:['Brutalism','BOLD!'],
赛博朋克:['Cyberpunk','NEON_01'],
杂志排版:['Editorial','SPRING|VOL. 03　　 春日刊'],
游戏化:['Gamification','★　Lv. 3　 60 XP'],
便当格:['Bento grid','▉ ▅ ▅|▉ ▅ ▅'],
仪表盘:['Dashboard','3,812　 ↗ 12%|▂ ▅ ▃ ▆ █ ▇'],
视差:['Parallax','△　　▲　　△|　▲　　　▲','背景慢一点'],
等距:['Isometric','◈'],
首屏给答案:['Above the fold','今日 24°C|晴　 [查看预报]'],
视觉动线:['Visual flow','① ──→ ②|　　　　↓|　　　　③'],
信息层级:['Hierarchy','春日展|展览手册|2026.04'],
留白呼吸感:['Whitespace','空','留白 透气'],
焦点唯一:['Focal point','·　·　✹　·　·'],
对齐网格:['Alignment grid','▦　▦　▦|▦　▦　▦'],
卡片分层:['Stacked cards','01 / 03'],
满版沉浸:['Full bleed','山　野'],
上下分屏:['Split screen','风景预览|───────|上一张　下一张'],
故事线排版:['Scrollytelling','序章　→　转折　→　终章'],
动线缩短:['Fewer steps','① → ② → ③|① ───→ ③'],
一键直达:['Shortcut','[ 一键导出 ↗ ]'],
即时反馈:['Feedback','点击　→　✓ 已保存'],
状态可见:['Visibility of status','● 进行中　 2 / 3'],
防误触:['Touch target','[ − ]　　　 [ ＋ ]'],
单手可达:['Thumb zone','　│　　│|　│　　│|　└─●─┘'],
空状态友好:['Empty state guidance','暂无收藏|[ 去发现 → ]'],
加载有交代:['Loading feedback','载入图像　6 / 8|━━━━━━┄┄'],
可撤销:['Undo','已移除　 [↶ 撤销]'],
选项摊开:['Visible options','[全部]　春　夏|　 秋　 冬　 '],
线框图先行:['Wireframe','▧　════|▧　══　'],
MVP先行:['Minimum viable product','录入　→　保存|＋ 分享（后续）'],
组件复用:['Reusable components','[ 确定 ]　[ 取消 ]'],
渐进增强:['Progressive enhancement','文字 → 图文 → 动效'],
响应式适配:['Responsive design','▭　→　▯','手机自适应'],
动效编排:['Choreography','标题 ━━━　　　|正文　　━━━　|按钮　　　━━━'],
滑块穿行:['Sliding indicator','日　　 周　　 月|━━　　　　　'],
性能预算:['Performance budget','图像 420 / 500 KB|━━━━━┄'],
真实数据:['Real data','数据缺失　—|等待录入'],
先看对标:['Benchmarking','参考 A　↔　参考 B|比较动线与层级'],
华丽有层次:['Ornamental','✧　❦　✧'],
花里胡哨:['Maximalism','★ POP! ✿'],
奶油柔光:['Soft glow','Cream'],
果冻弹簧感:['Spring easing','Bounce'],
彩绘玻璃:['Stained glass','✥'],
纸雕立体书:['Paper cut','山间'],
蕾丝缎带:['Lace and ribbon','❀　♡　❀'],
清透水感:['Aqua','Water'],
霓虹夜色:['Neon','NIGHT'],
手账拼贴:['Scrapbook','✎　Day 01']
};
function example(name){
 const figure=document.createElement('figure');
 figure.className='example';
 figure.dataset.name=name;
 figure.setAttribute('aria-hidden','true');
 const id=Object.keys(examples).indexOf(name);
 figure.style.setProperty('--tone',colors[id%6]);
 const panel=document.createElement('div');
 for(const line of examples[name][1].split('|')){
   const part=document.createElement('span');
   part.textContent=line;
   panel.append(part);
 }
 figure.append(panel);
 liveExample(figure,name);
 return figure;
}

// Local controls never add a term to the basket.
function liveExample(fig,name){
 const panel=fig.firstChild;
 const controls={
   '滑杆':'<input aria-label="调节预览数值" type="range" value="55"><output>55</output>',
   '开关':'<label><input type="checkbox" role="switch" checked> 通知</label>',
   '步进器':'<button aria-label="减少">−</button><output>3</output><button aria-label="增加">＋</button>',
   '勾选单选':'<label><input type="checkbox" checked> 多选</label> <label><input type="radio" name="demoRadio" checked> A</label> <label><input type="radio" name="demoRadio"> B</label>',
   '下拉':'<select aria-label="语言预览"><option>简体中文</option><option>English</option></select>',
   '占位符':'<input aria-label="占位符示例" placeholder="输入展品名…" maxlength="30">',
   '折叠箭头':'<details><summary>设计说明</summary>点击标题可以收起。</details>',
   '手风琴':'<details open><summary>基础设置</summary>字体　颜色</details><details><summary>高级设置</summary>动画　过渡</details>',
   '分段控件':'<button>日</button><button>周</button><button>月</button>',
   '滑块穿行':'<button>日</button><button>周</button><button>月</button>',
   '标签片':'<button>全部</button><button>摄影</button><button>绘画</button>',
   '进度条':'<progress value="72" max="100"></progress> 72%',
   '迷你折线':'<svg width="104" height="40" viewBox="0 0 104 40"><path d="M2 34 L20 20 35 26 56 10 70 19 101 3" fill="none" stroke="#166947" stroke-width="3"/></svg> +26%',
   '骨架屏':'<i></i><i></i><i></i>',
   '热力图':Array.from({length:36},(_,i)=>'<i style="opacity:'+(.15+((i*7+i*i*13)%29)/35)+'"></i>').join(''),
   '便当格':'<i></i><i></i><i></i><i></i>',
   '轮播圆点':'<i></i><i></i><i></i><i></i>',
   '状态点':'<i></i> 在线　<i></i> 离线',
   '浮动按钮':'<button aria-label="展开快捷操作">＋</button>',
   '底部导航':'<button>⌂ 首页</button><button>♡ 收藏</button><button>◎ 我的</button>'
 };
 if(!controls[name])return;
 fig.removeAttribute('aria-hidden');
 panel.className='live';
 panel.innerHTML=controls[name];
 const input=panel.querySelector('input'),out=panel.querySelector('output');
 const btns=[...panel.querySelectorAll('button')];
 if(name==='滑杆')input.oninput=()=>out.value=input.value;
 if(name==='步进器')btns.forEach((b,i)=>b.onclick=()=>out.value=Math.max(0,Math.min(99,Number(out.value)+(i?1:-1))));
 if(name==='手风琴')panel.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{
   if(d.open)panel.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false});
 });
 if(name==='浮动按钮'){
   btns[0].onclick=()=>{
     const active=btns[0].textContent==='＋';
     btns[0].textContent=active?'×':'＋';
     btns[0].setAttribute('aria-expanded',active);
     if(active)panel.prepend(document.createTextNode('新建笔记　'));
     else panel.firstChild.remove();
   };
 }else if(btns.length>1&&name!=='步进器'){
   const choose=i=>{
     btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
     panel.style.setProperty('--x',i*100+'%');
   };
   btns.forEach((b,i)=>b.onclick=()=>choose(i));
   choose(0);
 }
}
