export function productsMarkup(lang){const en=lang==='en',t=(a,b)=>en?b:a;
const models=[{name:'Dremuvo One',price:offers.One[0].toLocaleString("en-US"),tag:t('从一个主题开始','START WITH ONE THEME'),body:t('把好奇心带入个人梦境世界。面向希望从主题内容与基础体验开始的探索者。','Bring curiosity to your personal dream world. Designed for explorers starting with thematic content and a focused experience.'),list:en?['Ultrasound-core hardware package','Three experience directions · foundation content','Single-theme selection and saved preferences','Basic personal reflection tools']:['超声核心硬件套装','三类体验方向 · 基础内容','单主题选择与偏好保存','基础个人体验回顾']},{name:'Dremuvo Studio',price:offers.Studio[0].toLocaleString("en-US"),tag:t('构建更丰富的个人世界','BUILD A RICHER PERSONAL WORLD'),body:t('围绕状态感知、内容编排与个人素材积累，设计更完整的梦境探索体验。','A more complete experience designed around state sensing, content orchestration and a growing personal world library.'),list:en?['Everything planned for One','Expanded state-sensing and feedback design','Multi-theme orchestration and expanded worlds','Structured reflection and personal world assets']:['包含 One 的计划功能','拓展状态感知与反馈设计','多主题编排与拓展世界内容','结构化回顾与个人世界素材库']}];
return `<section class="product-section dark clipped" id="products" aria-labelledby="products-title"><div class="product-heading"><div><p class="eyebrow">DREMUVO / ${t('产品与价格','PRODUCTS & PRICING')}</p><h2 id="products-title">${t('两个版本。<br>同一个超声核心。','Two editions.<br>One ultrasound core.')}</h2></div><p>${t('两款均包含硬件与配套内容服务。以下为产品设计与计划售价，尚未开放购买；最终配置及内容服务条款上市前公布。','Both editions include hardware and accompanying content services. These are planned packages and prices; purchasing is not open. Final specifications and service terms will be announced before launch.')}</p></div><a class="family-jump" href="#pricing">${t("14 款定价与功能","All prices and features")} ↓</a> <a class="family-jump" href="#family">${t("浏览全系列概念图","View the full collection")} ↓</a><div class="model-grid">${models.map((m,i)=>`<article class="model-card ${i?'studio':''}"><a class="model-picture" href="./${i?'studio':'one'}-${lang}.html"><img src="./assets/${i?'studio-product-services':'one-product-services'}.webp" width="1536" height="1024" loading="lazy" alt="${m.name} ${t('产品套装与配套内容服务','hardware kit and accompanying content services')}"><span class="mono">${m.tag} ↗</span></a><div class="model-body"><p class="eyebrow">${i?'EXPANDED EXPERIENCE':'ESSENTIAL EXPERIENCE'}</p><h3>${m.name}</h3><div class="model-price"><span>¥${m.price}</span><small>${t('人民币 · 计划售价','CNY · PLANNED PRICE')}</small></div><p class="model-included">${t('硬件 + 内容服务','HARDWARE + CONTENT SERVICES')}</p><p>${m.body}</p><ul>${m.list.map(x=>`<li>${x}</li>`).join('')}</ul><a class="button ${i?'blue':'model-light'}" href="#model-comparison">${t('比较两款功能','COMPARE FEATURES')} <span>↓</span></a></div></article>`).join('')}</div><div class="edition-services">${models.map((m,i)=>`<article class="edition-detail"><div class="edition-detail-title"><span class="eyebrow">${i?'PERSONAL WORLD STUDIO':'GUIDED THEME EXPERIENCE'}</span><h3>${m.name}<span>${t(i?'个人世界构建模式':'引导式主题体验模式',i?'Personal world-building mode':'Guided theme-experience mode')}</span></h3></div><div class="edition-detail-grid"><div><p class="service-label">${t('硬件套装 · 计划配置','HARDWARE · PLANNED PACKAGE')}</p><ul>${(en?(i?['Ultrasound-core wearable and bedside unit','Expanded state-sensing and feedback module design','App-based content and reflection interface']:['Ultrasound-core wearable and bedside unit','Basic status and user-control interface','App-based content and reflection interface']):(i?['超声核心佩戴组件与床头单元','拓展状态感知与反馈模块设计','配套应用的内容与回顾入口']:['超声核心佩戴组件与床头单元','基础状态信息与用户控制界面','配套应用的内容与回顾入口'])).map(x=>`<li>${x}</li>`).join('')}</ul></div><div><p class="service-label">${t('包含的内容服务','INCLUDED CONTENT SERVICES')}</p><ul>${(en?(i?['One foundation collection plus expanded scene collections','Multi-theme orchestration across learning, dialogue and worlds','Structured reflection and personal world-asset organization','Versioned world materials for future sessions; no claim of dream continuity']:['Foundation stories and guided learning themes','AI character-dialogue themes and knowledge content','Immersive world scenes and soundscapes','Single-theme selection and basic reflection tools']):(i?['One 基础内容与拓展场景集合','学习、对话与世界探索的多主题编排','结构化个人回顾与世界素材整理','世界素材版本管理，用于下次体验选择']:['基础故事与引导式学习主题','AI 数字角色对话主题与知识内容','沉浸世界场景与空间声景','单主题选择及基础个人回顾工具'])).map(x=>`<li>${x}</li>`).join('')}</ul></div></div><div class="edition-journey">${(en?(i?[['01','Build','Combine themes and world assets'],['02','Explore','Research-led state and feedback design'],['03','Continue','Reflect, organize and version assets']]:[['01','Choose','Select one theme from three directions'],['02','Experience','Prepare content and explore the experience'],['03','Reflect','Review your own report and preferences']]):(i?[['01','构建','组合主题与个人世界素材'],['02','探索','状态与反馈协同的研发设计'],['03','延续','回顾、整理与版本化素材']]:[['01','选择','从三类内容中选择一个主题'],['02','体验','准备内容并进入探索流程'],['03','回顾','记录本人报告与体验偏好']])).map(([n,h,b])=>`<div><span class="mono">${n}</span><strong>${h}</strong><p>${b}</p></div>`).join('')}</div><p class="edition-audience">${t(i?'适合希望长期整理素材、编排多种主题与构建个人世界的探索者。':'适合希望操作简洁、从单主题内容开始探索梦境体验的用户。',i?'For explorers who want to organize evolving assets, combine themes and build a personal world.':'For users who prefer a simple experience built around one selected theme.')}</p></article>`).join('')}</div><div class="included-service-note"><strong>${t('两款共同的服务说明','SERVICE TERMS FOR BOTH EDITIONS')}</strong><p>${t('¥1,999 / ¥3,999 均为人民币计划售价，包含硬件与配套内容服务；目前不开放下单或收费。内容服务期限、具体目录、用量和升级规则将在上市前公布。以上为计划提供的产品与服务，不表示现已交付或已验证睡眠功效。','CNY ¥1,999 / ¥3,999 are planned prices including hardware and accompanying content services. Orders and payments are not open. Service duration, catalog, allowances and upgrade rules will be published before launch. These are planned offerings, not delivered features or validated sleep effects.')}</p></div><div class="comparison-wrap" id="model-comparison"><table><caption class="sr-only">${t('两款产品的计划功能比较','Planned feature comparison')}</caption><thead><tr><th>${t('功能与服务','FEATURE / SERVICE')}</th><th>Dremuvo One</th><th>Dremuvo Studio</th></tr></thead><tbody>${[
[t('计划售价','Planned price'),'¥1,999 CNY','¥3,999 CNY'],
[t('超声核心','Ultrasound core'),t('包含','Included'),t('包含','Included')],
[t('内容服务','Content services'),t('三方向基础内容','Foundation content across three directions'),t('基础内容 + 拓展场景','Foundation content + expanded worlds')],
[t('主题组织','Theme organization'),t('单主题选择','Single-theme selection'),t('多主题编排','Multi-theme orchestration')],
[t('状态感知与反馈','State sensing & feedback'),t('基础状态信息设计','Basic state-information design'),t('拓展感知与反馈设计','Expanded sensing and feedback design')],
[t('醒后回顾','Waking reflection'),t('基础个人回顾','Basic personal reflection'),t('结构化回顾与世界素材库','Structured reflection and world-asset library')],
[t('睡眠功效','Sleep-related effectiveness'),t('须独立验证，不承诺成功率','Requires independent validation; no guaranteed success rate'),t('须独立验证，不承诺成功率','Requires independent validation; no guaranteed success rate')]
].map(row=>`<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody></table></div><p class="product-image-note">${t('图中手机和平板用于展示配套应用，不属于硬件套装。','Phones and tablets illustrate the accompanying app and are not included in the hardware kit.')}</p><p class="product-terms">${t('内容服务包含在计划售价内；期限、目录、用量、升级及后续收费规则将于上市前公布。两款的差异是功能和内容配置，不代表刺激强度或已证实功效的差异。个人世界素材的连续积累不等于跨夜梦境控制。','Content services are included in the planned price. Duration, catalog, usage allowances, upgrades and any later charges will be published before launch. Edition differences concern features and content, not stimulation strength or demonstrated effectiveness. Accumulating world assets does not establish control across dream nights.')}</p>${familyMarkup(t)}</section>`;}

function familyMarkup(t) {
  const concept=t('概念设计','Concept'), research=t('研究方向','Research'), demo=t('清醒态原型','Waking prototype');
  const groups=[
    ['devices',t('佩戴与床头设备','Wearables and bedside devices'),[
      ['Light',concept,'睡眠眼罩','Sleep mask','戴上柔软眼罩，跟随渐变柔光和可选音频调整睡前呼吸节奏。','A soft mask with gradual light changes and optional audio for paced breathing before bed.'],
      ['Sense',concept,'感知头带','Sensing band','拟结合脑电、眼电和肌电，先评估佩戴舒适度与整夜信号质量。','A band for studying overnight signal quality and comfort with brain, eye and muscle sensors.'],
      ['Patch',concept,'轻量额贴','Forehead patch','探索更轻的佩戴方式，比较额贴与头带在翻身时的贴合度和信号稳定性。','A lighter alternative to the band for comparing fit and signal stability as sleepers turn.'],
      ['Ultra',research,'超声研究头带','Ultrasound headband','One 与 Studio 共用的核心研发方向。超声能否安全影响梦中觉察，仍需验证。','The shared research focus for One and Studio. Safety and effects on dream awareness remain unverified.'],
      ['Station',concept,'床头单元','Bedside station','将主题声景和柔光带到床边，放下手机后也能用实体旋钮调整或停止播放。','A bedside light and sound player with a physical dial to adjust or stop playback without a phone.']
    ]],
    ['software',t('软件与交互','Software and interaction'),[
      ['App',t('网页原型','Web prototype'),'梦境日记','Dream journal','睡前选主题，醒后先写下记得的片段，再回看当晚的选择。网页版仅模拟夜间状态。','Choose a theme, record what you remember on waking, then revisit your choice. The web prototype simulates overnight states.'],
      ['AI',concept,'内容与分析','Content and analysis','拟将醒后记录整理成可编辑的创作草稿，保留原文。睡眠分析独立研究，语言模型不控制设备。','Planned tools preserve original notes alongside editable drafts. Sleep analysis is separate and language models do not control devices.'],
      ['Link',research,'梦境通信','Dream communication','从模拟信号的发送、识别和回执开始，研究有限问答。尚未实现梦者之间的通信。','Starting with simulated messages and acknowledgements to study simple exchanges. Communication between dreamers has yet to be demonstrated by Dremuvo.']
    ]],
    ['worlds',t('三个体验世界','Three worlds to explore'),[
      ['Academy',demo,'梦境学堂','Learning','用词汇卡练习，再做一次即时回测。成绩只反映清醒时的练习表现。','Practise with vocabulary cards and a short quiz. Scores reflect waking practice only.'],
      ['Meet',demo,'全息会客厅','Conversation','选一位模拟人物，带着问题进入书房。当前对话由预写脚本驱动。','Visit a simulated character in a study and explore a question through scripted dialogue.'],
      ['Universe',demo,'沉浸式宇宙','Exploration','在屏幕上穿越星海、深海与记忆庭院，选一个场景作为睡前故事的起点。','Explore stars, ocean depths and a memory garden on screen. Pick a setting for a bedtime story.']
    ]],
    ['care',t('独立研究方向','Independent research'),[
      ['Care',research,'梦境与情绪','Dreams and emotions','探索醒后叙事与情绪记录如何帮助理解梦境困扰。该方向独立于消费套装，尚未提供诊疗服务。','Exploring how reflection and mood notes might illuminate distressing dreams. Separate from both packages, with no diagnostic or treatment service.']
    ]]
  ];
  return `<section id="family" aria-labelledby="family-title">
    <p class="eyebrow">DREMUVO / COLLECTION</p>
    <h2 id="family-title">${t('探索产品系列','Explore the collection')}</h2>
    <p class="family-intro">${t('从睡前选题到醒后记录，了解两款套装背后的设计与研究。以下为概念图，界面与信号均为示意。各模块尚未单独发售，也未全部纳入套装。','From bedtime themes to morning notes, explore the designs and research behind both editions. Images, interfaces and signals are illustrative. These modules are not sold separately and package configurations remain open.')}</p>
    <nav aria-label="${t('产品系列分类','Collection categories')}">${groups.map(([id,label])=>`<a href="#family-${id}">${label} ↓</a>`).join('')}</nav>
    ${groups.map(([id,label,rows],i)=>`<section id="family-${id}"><h3><small>0${i+1}</small> ${label}</h3><div class="family-grid">${rows.map(([name,status,zh,en,cn,eng])=>`<article><a class="family-picture" href="./${name.toLowerCase()}-${t('zh','en')}.html"><img loading="lazy" width="762" height="506" src="./assets/family/${name.toLowerCase()}.webp" alt="Dremuvo ${name} · ${t(zh+'概念图',en+' concept')}"><span>↗</span></a><div><small>${status}</small><h4>Dremuvo ${name}</h4><strong>${t(zh,en)}</strong><div class="family-rate">${offer(name,t("zh","en")).price} <small>${offer(name,t("zh","en")).label}</small></div><p>${t(cn,eng)}</p></div></article>`).join('')}</div></section>`).join('')}
  </section>`;
}

// Mainland China planning prices, in CNY. No checkout or billing.
const offers = {
  One: [1999,'kit','超声头带与床头单元 · 三场景基础内容 · 单主题回顾','Band and bedside unit · Three starter worlds · Single-theme review'],
  Studio: [3999,'kit','One 计划功能 · 多主题编排 · 个人素材库与版本管理','One features · Multiple themes · Personal library and version history'],
  Light: [599,'item','遮光眼罩 · 柔光呼吸引导 · 可选音频','Light blocking · Paced light cues · Optional audio'],
  Sense: [1299,'item','感知头带 · 接触质量检查 · 运动干扰标记','Sensor band · Contact checks · Motion flags'],
  Patch: [899,'kit','可复用采集舱与首片额贴 · 贴合变化记录 · 信号质量回顾','Reusable pod and first patch · Fit changes · Signal quality review'],
  Ultra: [1699,'item','研究头带 · 换能组件 · 台架评估与安全审查','Research band · Transducer assembly · Bench evaluation and safety review'],
  Station: [699,'item','床头柔光 · 主题声景 · 旋钮调节与停止','Bedside lighting · Soundscapes · Physical playback controls'],
  App: [99,'year','睡前选题 · 梦境日记 · 本地导出与删除','Theme selection · Dream journal · Local export and deletion'],
  AI: [299,'year','片段整理 · 创作草稿 · 原文对照与版本保存','Organise excerpts · Draft stories · Compare and save versions'],
  Link: [1499,'kit','单人端耳机与感知带 · 模拟消息中继 · 回执核对','Earpieces and band for one participant · Simulated relay · Receipt checks'],
  Academy: [149,'year','词汇卡 · 清醒态练习 · 即时回测','Vocabulary cards · Waking practice · Instant quizzes'],
  Meet: [249,'year','人物卡 · 脚本对话 · 知识卡回看','Character profiles · Scripted dialogue · Knowledge cards'],
  Universe: [199,'year','三维世界 · 场景探索 · 故事主题选择','3D worlds · Scene exploration · Story prompts'],
  Care: [199,'year','自愿情绪记录 · 私人笔记 · 讨论提纲，不含诊疗','Optional mood logs · Private notes · Discussion prompts, no clinical services']
};
export function offer(name,lang){
  const [amount,unit,zh,en]=offers[name], english=lang==='en';
  const research=['Ultra','Link','Care'].includes(name);
  const label=research?(english?'Research target price':'研发目标价'):(english?'Planned price':'计划售价');
  const suffix=english?{kit:' / kit',item:' / unit',year:' / year'}:{kit:'/套',item:'/件',year:'/年'};
  return {price:(english?'CNY ':'')+'¥'+amount.toLocaleString('en-US')+suffix[unit],label,features:english?en:zh};
}
export function priceGuide(lang){
  const en=lang==='en';
  return `<section class="dark" id="pricing" aria-labelledby="rate-title"><h2 id="rate-title">${en?'Pricing and planned features':'全系列定价与计划功能'}</h2>
  <p>${en?'All figures are indicative CNY prices. No orders or subscriptions are open. Hardware is priced per unit or kit. Annual prices are for standalone software and are not automatic charges on top of One or Studio. Bundle terms, usage limits and replacement supplies remain open.':'均为人民币规划价格，暂不接受下单或订阅。硬件按件或套计价，软件年价仅供单独使用时参考，不在 One 或 Studio 套装价上自动叠加。套装服务期限、用量及替换耗材费用待定。'}</p>
  <div class="rate-tools">
    <div role="group" aria-label="${en?'Filter by category':'按类别筛选'}">${[['all','全部','All'],['bundle','套装','Bundles'],['hardware','硬件','Hardware'],['annual','软件年费','Annual plans'],['selected','只看已选','Selected']].map(([key,zh,label])=>`<button type="button" data-filter="${key}" aria-pressed="${key==='all'}">${en?label:zh}</button>`).join('')}</div>
    <select aria-label="${en?'Sort prices':'价格排序'}"><option value="default">${en?'Default order':'默认排序'}</option><option value="asc">${en?'Price: low to high':'价格从低到高'}</option><option value="desc">${en?'Price: high to low':'价格从高到低'}</option></select>
  </div>
  <div class="rate-meta"><span role="status"></span><button type="button" data-reset>${en?'Reset':'重置'}</button></div>
  <div class="rate-list">${Object.keys(offers).map(name=>{
    const {price,label,features}=offer(name,lang);
    const [amount,unit]=offers[name];
    const category=['One','Studio'].includes(name)?'bundle':unit==='year'?'annual':'hardware';
    const slug=name.toLowerCase();
    const art=category==='bundle'?slug+'-product-services':'family/'+slug;
    return `<div class="rate-entry" data-name="${slug}" data-amount="${amount}" data-category="${category}"><label><input type="checkbox" aria-label="${en?'Select':'选择'} ${name}"></label><a class="rate-row" href="./${slug}-${lang}.html"><b><img loading="lazy" src="./assets/${art}.webp" width="66" height="44" alt="">${name} ↗</b><span>${features}</span><strong>${price}<small>${label}</small></strong></a></div>`;
  }).join('')}</div>
  <div class="rate-end"><a href="#family">↑ ${en?'Explore products':'浏览产品系列'}</a><a href="#top">↑ ${en?'Back to top':'返回顶部'}</a></div></section>`;
}
