---
layout: home
title: WMSMC服务器
hero:
  name: WMSMC服务器
  text: 从灰烬到虚渊，十二层深渊等你到底
  tagline: 一个不赶进度、不卖数值的长期服。13 张地图串成一条向下的路，每层都有独属于它的故事与终焉；装备从一根木棍到虚渊权杖，全靠自己一锤一锤锻出来。
  actions:
    - theme: brand
      text: 立即加入
      link: /join
    - theme: alt
      text: 玩法介绍
      link: /features
    - theme: alt
      text: 新手指南
      link: /guide
features:
  - title: 十二层深渊，一路向下
    details: 从灰烬旷野到虚渊王座，十三张地图串成一条完整的下行路线，每层都有独属于它的故事与终焉。
    link: /features#副本
  - title: 每一件装备都是自己锻的
    details: 100 条锻造配方、五个分类的配方书、缺什么就明明白白告诉你 —— 从一根铁棍到虚渊权杖，全靠你自己。
    link: /features#锻造
  - title: BOSS 不是木桩
    details: 十二层 BOSS 各自一套专属技能与阶段表现，越往下越需要走位、配合和脑子。
    link: /features#boss
  - title: 一个能长期待下去的服
    details: 等级上限 100 级、每周经验有上限 —— 慢，但每一步都算数，不用担心上线就满级。
    link: /features#成长
  - title: 每局都有新东西
    details: 隐藏内容每局随机刷新位置与关卡，不卡主线、不剧透，惊喜全靠自己找。
    link: /features#副本
  - title: 资料齐全，不怕迷路
    details: 装备图鉴、升级路线、故事线、怪物掉落连线图与全层级材料速查都在 Wiki，新人也能一步不踩坑。
    link: https://wiki.wanys.xyz/mobs
---
<div class="site-section" style="margin-top: 0; padding-top: 0;">

<QQGroup qq="681752696" />

## 服务器地址

<div class="cta-panel">
  <div class="cta-panel-title">点击右侧「复制」直接贴进启动器</div>
</div>

<ServerIp domain="mc.wanys.xyz" port="25565" />

<StatRow :items='[{"value": "12", "label": "剧情层级", "desc": "T0 ~ T11 一路向下"}, {"value": "13", "label": "副本地图", "desc": "每局随机隐藏内容"}, {"value": "100", "label": "锻造配方", "desc": "装备 / 升级 / 精炼"}, {"value": "1.26.3", "label": "客户端", "desc": "原版客户端直连"}, {"value": "100", "label": "等级上限", "desc": "每周经验 12000"}]' />

</div>

<div class="site-section">

## 三步开玩

<Steps :steps='[{"title": "加群申请白名单", "desc": "先进 QQ 群看群公告申请白名单，群里也有活动通知和固定队招人。", "code": "QQ 681752696"}, {"title": "准备客户端", "desc": "用 1.26.3 客户端启动器（HMCL / PCL）连服，不用装 Geyser，也不需要任何模组。", "code": "mc.wanys.xyz"}, {"title": "进服开打", "desc": "自动注册 → 主城时钟菜单领新手装 → 副本菜单选本层副本 → 打 BOSS 拿核心 → 熔炉工坊锻造。", "code": "/forge"}]' />

</div>

<div class="site-section">

## 十二层路线图

<p class="site-section-sub">灰烬 → 骷髅 → 森林 → 教堂 → 裂隙 → 白烛 → 府邸 → 冥界 → 不朽 → 神前 → 黄昏 → 虚渊。<br>点击卡片查看完整副本资料（Wiki 站）。</p>

<div class="map-grid">
<a class="map-card" href="https://wiki.wanys.xyz/maps/t0_ash" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T0</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">序章 · 灰烬旷野</div>
<div class="map-card-desc">一切从灰烬开始 —— 火已经灭了，路还留着。</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.1</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t0_deep" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T0</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">序章 · 灰烬旷野 · 深处</div>
<div class="map-card-desc">旷野之下，还有一层没被风吹散的灰。</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.1</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/klc" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T1</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">铁匠铺 · 熔岩矿洞</div>
<div class="map-card-desc">炉火不熄，铁砧上还留着上一任主人的锤印。</div>
<div class="map-card-meta">6 关 · Lv.6</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t2_forest" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T2</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">森林 · 翠影之森</div>
<div class="map-card-desc">蜜里有毒，蜂群却从不单独行动。</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.13</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t3_church" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T3</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">教堂 · 圣光回廊</div>
<div class="map-card-desc">圣光之下，影子反而最诚实。</div>
<div class="map-card-meta">6 关 · S ≤ 260 秒 · Lv.19</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t4_shadow" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T4</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">暗影街 · 混沌裂隙</div>
<div class="map-card-desc">裂隙深处，秩序只是一层皮。</div>
<div class="map-card-meta">6 关 · S ≤ 280 秒 · Lv.26</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t5_priest" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T5</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">牧师塔 · 白烛镇</div>
<div class="map-card-desc">白烛不灭，是因为没人敢让它灭。</div>
<div class="map-card-meta">6 关 · S ≤ 300 秒 · Lv.33</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t6_mayor" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T6</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">镇长府 · 深渊回廊</div>
<div class="map-card-desc">镇长的走廊很长，回声更多。</div>
<div class="map-card-meta">6 关 · S ≤ 320 秒 · Lv.41</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t7_skeletonking" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T7</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">骷髅王座 · 冥界之门</div>
<div class="map-card-desc">王座空了，骑士还在等命令。</div>
<div class="map-card-meta">6 关 · S ≤ 340 秒 · Lv.49</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t8_undying" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T8</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">亡者之地 · 不朽王座</div>
<div class="map-card-desc">不朽是种惩罚，不是不朽。</div>
<div class="map-card-meta">6 关 · S ≤ 360 秒 · Lv.57</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t9_mythfront" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T9</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">神话前线 · 龙脊</div>
<div class="map-card-desc">神话的战场从来不讲道理。</div>
<div class="map-card-meta">6 关 · S ≤ 380 秒 · Lv.65</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t10_divine" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T10</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">神域 · 诸神黄昏</div>
<div class="map-card-desc">黄昏之后，神也会疲惫。</div>
<div class="map-card-meta">6 关 · S ≤ 400 秒 · Lv.73</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t11_endgame" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T11</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">终末 · 虚渊王座</div>
<div class="map-card-desc">一切终将归于虚渊 —— 除了你手里的东西。</div>
<div class="map-card-meta">6 关 · S ≤ 420 秒 · Lv.85</div>
</a>
</div>

</div>

<div class="site-section">

## 玩法一览

<div class="mini-grid">
<div class="mini-card">
<h4>熔炉工坊</h4>
<p>配方书分 5 类：全部、层级装备、升级链、特殊锻造、材料精炼；缺什么会直接点名，自动取料一键开锻。</p>
</div>
<div class="mini-card">
<h4>层级专属材料</h4>
<p>T2~T11 每层 5 个专属材料：3 原材料 + 1 精炼 + 1 核心，只在对应副本产出，别的地方买不到。</p>
</div>
<div class="mini-card">
<h4>金典商会</h4>
<p>材料、图纸、装备都有买卖价；回收台按行情折算，纸钞与商城物品 1 元 = 200 金币。</p>
</div>
<div class="mini-card">
<h4>等级与门槛</h4>
<p>冒险等级最高 100 级，每周经验上限 12000；慢，但是实打实练出来的。</p>
</div>
<div class="mini-card">
<h4>冥界抽奖</h4>
<p>通关骷髅王座拿抽奖钥匙，熔炉工坊开盲盒，奖池以原版矿物为主。</p>
</div>
<div class="mini-card">
<h4>领地与社交</h4>
<p>Residence 领地保护、跑酷副本、试炼场，适合长期养老与固定队开荒。</p>
</div>
</div>

</div>

<div class="site-section">

## 资料库

<p class="site-section-sub">装备属性、升级消耗、掉落连线图与全层级反查、副本背景故事等细节都在 Wiki 站，不需要下载任何客户端资源。</p>

<div class="link-grid">
<a class="link-card" href="https://wiki.wanys.xyz/equipment" target="_blank" rel="noopener">
<div class="link-title">装备图鉴</div>
<div class="link-desc">全部装备与材料，悬停查看 Minecraft 风格 Tooltip。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/upgrade" target="_blank" rel="noopener">
<div class="link-title">升级路线</div>
<div class="link-desc">T0→T11 锻造、铁匠之刃四段链、骷髅王双路线。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/maps" target="_blank" rel="noopener">
<div class="link-title">副本图鉴</div>
<div class="link-desc">每张地图的背景故事、区域志、BOSS、怪物、材料与套装。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/storyline" target="_blank" rel="noopener">
<div class="link-title">十二层故事线</div>
<div class="link-desc">从灰烬旷野到虚渊王座，把 13 张地图串成一条完整时间线。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/mobs" target="_blank" rel="noopener">
<div class="link-title">怪物图鉴 · 掉落连线图</div>
<div class="link-desc">可交互掉落连线图、全层级掉落反查，以及完整掉落概率。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/materials" target="_blank" rel="noopener">
<div class="link-title">材料速查</div>
<div class="link-desc">T2~T11 每层 5 个专属材料：掉落怪物、概率、精炼配方与用途。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/sets" target="_blank" rel="noopener">
<div class="link-title">套装志</div>
<div class="link-desc">十二套层级装备的来历、寄语与全套属性摘要。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/bosses" target="_blank" rel="noopener">
<div class="link-title">BOSS 图鉴</div>
<div class="link-desc">12 层 BOSS 的生命、护甲、技能类型与完整掉落表。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/lottery" target="_blank" rel="noopener">
<div class="link-title">冥界抽奖</div>
<div class="link-desc">钥匙来源、奖池构成与使用方式。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/faq" target="_blank" rel="noopener">
<div class="link-title">常见问题</div>
<div class="link-desc">进服、客户端、经济、副本机制的答疑。</div>
</a>
</div>

</div>

<div class="site-note">
群公告里有**白名单申请方式**、活动通知与组队招募；有问题直接在群里问，管理员也会在群内答疑。
</div>
