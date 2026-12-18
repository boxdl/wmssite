---
layout: home
title: WMSMC服务器
hero:
  name: WMSMC服务器
  text: 十二层剧情副本 · 熔炉工坊锻造 · 1.26.3 客户端直连
  tagline: 三周目｜面向 1.26.3 客户端的长期服：13 张剧情副本地图、12 层专属 BOSS、完整锻造与经济循环，每局还有随机刷新的隐藏内容。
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
  - title: 十二层剧情副本
    details: 13 张地图逐层推进，每层都有专属 BOSS、专属材料与成长曲线。
    link: /features#副本
  - title: 熔炉工坊锻造
    details: 配方书 + 自动取料锻造，100 条配方覆盖层级装备、升级链与材料精炼。
    link: /features#锻造
  - title: 金典商会经济
    details: 双向金币商店、回收台与纸钞兑换，材料与装备都有稳定行情。
    link: /features#经济
  - title: BOSS 专属技能
    details: 12 层 BOSS 各自拥有独立技能组与阶段表现，越高层越考验走位与配合。
    link: /features#boss
  - title: 每局随机的彩蛋
    details: 隐藏内容每局随机刷新位置与关卡，不阻塞主线，探索全靠自己。
    link: /features#副本
  - title: 完整资料库
    details: 装备图鉴、升级路线、BOSS 图鉴、机制说明与 FAQ 都在独立 Wiki 站。
    link: https://wiki.wanys.xyz/
---

<div class="site-section">

## 服务器地址

<div class="cta-panel">
  <div class="cta-panel-title">点击右侧「复制」直接贴进启动器</div>
</div>

<ServerIp domain="mc.wanys.xyz" ip="222.242.112.73" port="25565" />

<StatRow :items='[{"value": "12", "label": "剧情层级", "desc": "T0 ~ T11"}, {"value": "13", "label": "副本地图", "desc": "每局随机隐藏内容"}, {"value": "100", "label": "锻造配方", "desc": "装备 / 升级 / 精炼"}, {"value": "1.26.3", "label": "客户端", "desc": "原版客户端直连"}, {"value": "100", "label": "等级上限", "desc": "每周经验 12000"}]' />

</div>

<div class="site-section">

## 三步开玩

<Steps :steps='[{"title": "准备客户端", "desc": "用 1.26.3 版本启动器（HMCL / PCL / 官方 1.26.3）连服，不需要装 Geyser，也不需要任何模组。", "code": "mc.wanys.xyz"}, {"title": "进服注册", "desc": "首次进入自动完成注册，出生点在主城。领好新手装备、吃完新手补给。", "code": "/wmshelp"}, {"title": "开副本", "desc": "在「副本菜单」选本层副本进入，击杀 BOSS 拿本层核心材料，回城用熔炉工坊锻第一套层级装备。", "code": "/forge"}]' />

</div>

<div class="site-section">

## 副本概览

<p class="site-section-sub">共 13 张地图、12 个层级。点击卡片查看完整副本资料（Wiki 站）。</p>

<div class="map-grid">
<a class="map-card" href="https://wiki.wanys.xyz/maps/t0_ash" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T0</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">序章 · 灰烬旷野</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.1</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t0_deep" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T0</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">序章 · 灰烬旷野 · 深处</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.1</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/klc" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T1</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">铁匠铺 · 熔岩矿洞</div>
<div class="map-card-meta">6 关 · Lv.6</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t2_forest" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T2</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">森林 · 翠影之森</div>
<div class="map-card-meta">6 关 · S ≤ 220 秒 · Lv.13</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t3_church" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T3</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">教堂 · 圣光回廊</div>
<div class="map-card-meta">6 关 · S ≤ 260 秒 · Lv.19</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t4_shadow" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T4</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">暗影街 · 混沌裂隙</div>
<div class="map-card-meta">6 关 · S ≤ 280 秒 · Lv.26</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t5_priest" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T5</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">牧师塔 · 白烛镇</div>
<div class="map-card-meta">6 关 · S ≤ 300 秒 · Lv.33</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t6_mayor" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T6</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">镇长府 · 深渊回廊</div>
<div class="map-card-meta">6 关 · S ≤ 320 秒 · Lv.41</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t7_skeletonking" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T7</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">骷髅王座 · 冥界之门</div>
<div class="map-card-meta">6 关 · S ≤ 340 秒 · Lv.49</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t8_undying" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T8</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">亡者之地 · 不朽王座</div>
<div class="map-card-meta">6 关 · S ≤ 360 秒 · Lv.57</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t9_mythfront" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T9</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">神话前线 · 龙脊</div>
<div class="map-card-meta">6 关 · S ≤ 380 秒 · Lv.65</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t10_divine" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T10</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">神域 · 诸神黄昏</div>
<div class="map-card-meta">6 关 · S ≤ 400 秒 · Lv.73</div>
</a>
<a class="map-card" href="https://wiki.wanys.xyz/maps/t11_endgame" target="_blank" rel="noopener">
<div class="map-card-head"><span class="tier-badge">T11</span><span class="map-card-arrow">→</span></div>
<div class="map-card-title">终末 · 虚渊王座</div>
<div class="map-card-meta">6 关 · S ≤ 420 秒 · Lv.85</div>
</a>
</div>

</div>

<div class="site-section">

## 玩法一览

<div class="mini-grid">
<div class="mini-card">
<h4>熔炉工坊</h4>
<p>配方书分 5 类：全部、层级装备、升级链、特殊锻造、材料精炼；支持自动取料一键锻造与配方详情查询。</p>
</div>
<div class="mini-card">
<h4>层级专属材料</h4>
<p>T2~T11 每层 5 个专属材料：3 原材料 + 1 精炼 + 1 核心，只在对应副本产出。</p>
</div>
<div class="mini-card">
<h4>金典商会</h4>
<p>材料、图纸、装备都有买卖价；回收台按行情折算，纸钞与商城物品 1 元 = 200 金币。</p>
</div>
<div class="mini-card">
<h4>等级与门槛</h4>
<p>冒险等级最高 100 级，每周经验上限 12000；副本与锻造都按层级卡等级。</p>
</div>
<div class="mini-card">
<h4>冥界抽奖</h4>
<p>通关骷髅王座获得抽奖钥匙，在熔炉工坊开盲盒，奖池以原版矿物为主。</p>
</div>
<div class="mini-card">
<h4>领地与社交</h4>
<p>Residence 领地保护、跑酷副本、跑酷与试炼场，适合长期养老与组队。</p>
</div>
</div>

</div>

<div class="site-section">

## 资料库

<p class="site-section-sub">装备属性、升级消耗、副本机制等细节都在 Wiki 站，不需要下载任何客户端资源。</p>

<div class="link-grid">
<a class="link-card" href="https://wiki.wanys.xyz/equipment" target="_blank" rel="noopener">
<div class="link-title">装备图鉴</div>
<div class="link-desc">全部装备与材料，悬停查看 Minecraft 风格 Tooltip。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/upgrade" target="_blank" rel="noopener">
<div class="link-title">升级路线</div>
<div class="link-desc">T0→T11 锻造、铁匠之刃四段链、骷髅王双路线。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/maps/" target="_blank" rel="noopener">
<div class="link-title">副本图鉴</div>
<div class="link-desc">每张地图的层级、关卡数、S 基准与入场条件。</div>
</a>
<a class="link-card" href="https://wiki.wanys.xyz/bosses/" target="_blank" rel="noopener">
<div class="link-title">BOSS 图鉴</div>
<div class="link-desc">12 层 BOSS 的生命、伤害与专属技能类型。</div>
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
QQ 群 681752696 —— 活动通知、组队招募、问题反馈都在群里，管理员也会在群内答疑。
</div>
