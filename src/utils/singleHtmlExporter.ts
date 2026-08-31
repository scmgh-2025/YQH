import { INVITATION_CONFIG } from '../config';

/**
 * Generates a completely standalone single HTML file with embedded CSS, JS, SVG assets,
 * zero external dependencies, ready to double-click and run in any mobile/WeChat browser.
 */
export function generateSingleHtmlContent(): string {
  const configJson = JSON.stringify(INVITATION_CONFIG, null, 2);

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>智赋文旅・数启新局 — 酒店场景 AI 智能体创新实践交流大会邀请函</title>
  <meta name="description" content="诚挚邀请您莅临本次智赋文旅・数启新局 — 文旅场景 AI 智能体创新实践交流大会，共探 AI 赋能文旅产业实践路径。">
  
  <!-- 微信与社交分享元信息 -->
  <meta property="og:title" content="智赋文旅・数启新局 — 酒店场景 AI 智能体创新实践交流大会邀请函">
  <meta property="og:description" content="2026 贵阳东景希尔顿酒店 · 诚挚邀请您莅临">
  <meta property="og:type" content="website">
  <meta name="format-detection" content="telephone=no,email=no,address=no">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">

  <style>
    /* ==========================================================================
       1. 基础重置与微信字体防错乱
       ========================================================================== */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      background-color: #DFF4FF;
      color: #1F2933;
      -webkit-text-size-adjust: 100% !important;
      text-size-adjust: 100% !important;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      overscroll-behavior-y: none;
    }

    input, textarea, button {
      user-select: auto;
      -webkit-user-select: auto;
      font-family: inherit;
    }

    /* ==========================================================================
       2. 背景底色与柔光粒子、网格纹理
       ========================================================================== */
    #bg-layer {
      position: fixed;
      inset: 0;
      z-index: 0;
      background: linear-gradient(180deg, #DFF4FF 0%, #E6F8F3 50%, #E3F7EF 100%);
      pointer-events: none;
      overflow: hidden;
    }

    .bg-grid {
      position: absolute;
      inset: 0;
      opacity: 0.06;
      background-image: 
        linear-gradient(to right, rgba(74, 144, 226, 0.4) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(86, 197, 150, 0.4) 1px, transparent 1px);
      background-size: 24px 24px;
    }

    .glow-orb-1 {
      position: absolute;
      top: -40px;
      left: -40px;
      width: 280px;
      height: 280px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(74, 144, 226, 0.15), transparent 70%);
      filter: blur(40px);
    }

    .glow-orb-2 {
      position: absolute;
      bottom: -40px;
      right: -40px;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(86, 197, 150, 0.18), transparent 70%);
      filter: blur(45px);
    }

    .hotel-silhouette {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 160px;
      opacity: 0.11;
      pointer-events: none;
    }

    /* ==========================================================================
       3. 页面全屏滑动容器与动画过渡
       ========================================================================== */
    #h5-container {
      position: relative;
      width: 100%;
      height: 100%;
      z-index: 10;
      overflow: hidden;
    }

    .h5-page-wrapper {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transition: transform 0.65s cubic-bezier(0.25, 1, 0.5, 1);
    }

    .h5-page {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 32px 20px;
      max-width: 480px;
      margin: 0 auto;
      opacity: 0;
      visibility: hidden;
      transform: translateY(20px);
      transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.25, 1, 0.5, 1);
      box-sizing: border-box;
    }

    .h5-page.active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    /* 错峰入场动画 (Staggered Entrance) */
    .h5-page.active .stagger-1 {
      animation: fadeInUp 0.6s ease 0.1s both;
    }
    .h5-page.active .stagger-2 {
      animation: fadeInUp 0.65s ease 0.22s both;
    }
    .h5-page.active .stagger-3 {
      animation: fadeInUp 0.7s ease 0.35s both;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* ==========================================================================
       4. 白色圆角卡片与通用组件样式
       ========================================================================== */
    .white-card {
      background: #FFFFFF;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
      border: 1px solid #F0F2F5;
      padding: 24px;
      position: relative;
    }

    .section-title {
      font-size: 24px;
      font-weight: 800;
      color: #1F2933;
      letter-spacing: -0.5px;
      margin-top: 4px;
    }

    .section-subtitle {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #4A90E2;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .sub-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #56C596;
    }

    .btn-gradient {
      background: linear-gradient(90deg, #56C596 0%, #4A90E2 100%);
      color: #FFFFFF;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.2s ease;
      box-shadow: 0 4px 14px rgba(86, 197, 150, 0.25);
    }
    .btn-gradient:active {
      transform: scale(0.97);
      opacity: 0.95;
    }

    .btn-outline {
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid #DFF4FF;
      color: #4A90E2;
      border-radius: 999px;
      padding: 10px 22px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
      transition: all 0.2s ease;
    }
    .btn-outline:active {
      transform: scale(0.96);
      background: #FFFFFF;
    }

    /* ==========================================================================
       5. 开场信封动画模块
       ========================================================================== */
    #envelope-screen {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(180deg, #DFF4FF 0%, #E6F8F3 50%, #E3F7EF 100%);
      cursor: pointer;
      transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .envelope-box {
      position: relative;
      width: 290px;
      height: 380px;
      perspective: 1000px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .letter-sheet {
      position: absolute;
      z-index: 10;
      width: 260px;
      height: 330px;
      background: #FFFFFF;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 8px 30px rgba(74, 144, 226, 0.12);
      border: 1px solid #F0F2F5;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transform: translateY(20px);
      transition: transform 0.9s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.6s ease;
    }

    .envelope-body {
      position: absolute;
      inset: 0;
      z-index: 5;
      border-radius: 16px;
      background: linear-gradient(180deg, #F8FAFC, #EDF2F7);
      border: 1px solid rgba(255, 255, 255, 0.8);
      box-shadow: 0 16px 40px -10px rgba(31, 41, 51, 0.12);
    }

    .envelope-pocket {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 210px;
      z-index: 20;
      border-radius: 0 0 16px 16px;
      background: linear-gradient(to top, #FFFFFF, #F1F5F9);
      clip-path: polygon(0% 0%, 50% 38%, 100% 0%, 100% 100%, 0% 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding-bottom: 24px;
    }

    .envelope-flap {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 180px;
      z-index: 25;
      transform-origin: top center;
      transform-style: preserve-3d;
      transition: transform 0.8s cubic-bezier(0.45, 0.05, 0.55, 0.95);
      clip-path: polygon(0% 0%, 100% 0%, 50% 85%);
      background: linear-gradient(to bottom, #FFFFFF, #E2E8F0);
    }

    /* ==========================================================================
       6. 底部指示器与悬浮控件
       ========================================================================== */
    #page-indicator {
      position: fixed;
      bottom: 12px;
      left: 0;
      right: 0;
      z-index: 40;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      pointer-events: auto;
    }

    .dot-item {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: rgba(31, 41, 51, 0.2);
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .dot-item.active {
      width: 22px;
      background: linear-gradient(90deg, #4A90E2, #56C596);
    }

    #gesture-hint {
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 11px;
      color: #6B7280;
      pointer-events: none;
      animation: bounceSwipe 2s infinite;
      transition: opacity 0.5s ease;
    }

    @keyframes bounceSwipe {
      0%, 20%, 50%, 80%, 100% { transform: translate(-50%, 0); }
      40% { transform: translate(-50%, 7px); }
      60% { transform: translate(-50%, 3px); }
    }

    /* 表单输入框聚焦效果 */
    .form-input {
      width: 100%;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 9px 12px;
      font-size: 13px;
      color: #1F2933;
      outline: none;
      transition: all 0.2s ease;
    }
    .form-input:focus {
      border-color: #4A90E2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.15);
    }

    .error-tip {
      font-size: 11px;
      color: #EF4444;
      margin-top: 4px;
      display: none;
    }
    .error-tip.show {
      display: block;
    }
  </style>
</head>
<body>

  <!-- 1. 背景层 -->
  <div id="bg-layer">
    <div class="bg-grid"></div>
    <div class="glow-orb-1"></div>
    <div class="glow-orb-2"></div>
    <!-- 酒店建筑剪影 -->
    <svg class="hotel-silhouette" viewBox="0 0 1200 300" preserveAspectRatio="none" fill="none" stroke="#1F2933" stroke-width="1.2">
      <line x1="0" y1="290" x2="1200" y2="290" stroke-width="1.5" />
      <path d="M100,290 L100,230 L160,230 L160,200 L220,200 L220,290" />
      <path d="M240,290 L240,160 L330,160 L330,290" />
      <path d="M350,290 L350,110 L480,110 L480,80 L520,50 L560,80 L560,110 L690,110 L690,290" />
      <path d="M710,290 L710,170 L800,170 L800,290" />
      <path d="M820,290 L820,210 L890,210 L890,190 L950,190 L950,290" />
      <path d="M970,290 L970,240 L1060,240 L1060,290" />
    </svg>
  </div>

  <!-- 2. 开场信封拆信模块 -->
  <div id="envelope-screen" onclick="skipEnvelopeAnimation()">
    <div style="position:absolute; top:20px; right:20px; background:rgba(255,255,255,0.75); padding:6px 12px; border-radius:99px; font-size:12px; color:#6B7280; border:1px solid rgba(255,255,255,0.6);">
      轻触跳过 ❯
    </div>

    <div style="text-align:center; margin-bottom:24px;">
      <span style="display:inline-block; padding:4px 12px; background:rgba(255,255,255,0.8); border-radius:99px; font-size:12px; color:#4A90E2; font-weight:600; border:1px solid #DFF4FF;">
        AI 智能体创新实践交流大会
      </span>
      <p style="font-size:12px; color:#9CA3AF; margin-top:6px;">您有一封来自贵阳的诚挚邀请</p>
    </div>

    <div class="envelope-box">
      <!-- 抽出信纸 -->
      <div id="letter-sheet" class="letter-sheet">
        <div style="text-align:center; border-bottom:1px solid #F0F2F5; padding-bottom:10px;">
          <div style="font-size:10px; color:#9CA3AF; letter-spacing:2px;">OFFICIAL INVITATION</div>
          <div style="font-size:13px; font-weight:700; color:#1F2933; margin-top:2px;">智赋文旅・数启新局</div>
        </div>
        <div style="font-size:13px; line-height:1.7; color:#6B7280; text-align:justify; text-indent:1.5em;">
          尊敬的贵宾：诚挚邀请您莅临贵阳，共探 AI 智能体赋能酒店与文旅产业新格局。
        </div>
        <div style="text-align:center; font-size:11px; color:#9CA3AF; border-top:1px solid #F0F2F5; padding-top:8px;">
          贵旅数网科技有限公司 敬邀
        </div>
      </div>

      <!-- 信封主体 -->
      <div class="envelope-body"></div>

      <!-- 信封前口袋 -->
      <div class="envelope-pocket">
        <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #DFF4FF, #E3F7EF); display:flex; align-items:center; justify-content:center; color:#4A90E2; font-weight:bold; font-size:13px; margin-bottom:6px; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
          邀
        </div>
        <div style="font-size:13px; font-weight:600; letter-spacing:4px; color:#1F2933;">邀请函</div>
      </div>

      <!-- 信封翻盖 -->
      <div id="envelope-flap" class="envelope-flap"></div>
    </div>

    <div style="margin-top:28px; font-size:12px; color:#4A90E2; font-weight:500;">
      点击任意位置即刻开启
    </div>
  </div>

  <!-- 3. H5 主滑动页面容器 -->
  <div id="h5-container">
    
    <!-- 页面 1: 封面模块 -->
    <div id="page-1" class="h5-page active">
      <!-- 顶部 Logo 预留区 -->
      <div class="stagger-1" style="text-align:center; padding-top:8px;">
        <span style="display:inline-flex; align-items:center; gap:6px; padding:6px 14px; background:rgba(255,255,255,0.85); border-radius:99px; border:1px solid #DFF4FF; font-size:12px; color:#1F2933; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <strong style="color:#4A90E2;">文旅 AI 创新论坛</strong>
          <span style="color:#9CA3AF; border-left:1px solid #E2E8F0; padding-left:6px;">替换 Logo</span>
        </span>
      </div>

      <!-- 中部主标题与副标题 -->
      <div class="stagger-2" style="text-align:center; margin:auto 0; padding:20px 0;">
        <div style="display:inline-block; padding:4px 12px; background:rgba(74,144,226,0.1); border-radius:99px; color:#4A90E2; font-size:11px; font-weight:700; margin-bottom:16px;">
          2026 行业首发 · 实践峰会
        </div>
        <h1 style="font-size:24px; font-weight:800; color:#1F2933; line-height:1.35; margin-bottom:8px;">
          智赋文旅・数启新局
          <span style="display:block; font-size:19px; font-weight:600; color:#1F2933; opacity:0.9; margin-top:6px;">
            酒店场景 AI 智能体创新实践交流大会
          </span>
        </h1>
        <div style="width:40px; height:3px; border-radius:99px; background:linear-gradient(90deg, #4A90E2, #56C596); margin:14px auto;"></div>
        
        <p style="font-size:14px; font-weight:600; color:#4A90E2; margin-bottom:6px;">
          贵阳东景希尔顿酒店 ——B2 贵阳宴会厅 1
        </p>
        <p style="font-size:12px; color:#6B7280;">2026年9月18日 (周五) 13:30 - 18:00</p>
      </div>

      <!-- 底部主办/承办方 -->
      <div class="stagger-3" style="text-align:center; font-size:12px; color:#6B7280; padding-bottom:20px; line-height:1.7;">
        <div>主办：<strong style="color:#1F2933; font-weight:600;">贵旅数网科技有限公司</strong></div>
        <div>承办：<strong style="color:#1F2933; font-weight:600;">云码通数据运营股份有限公司</strong></div>
      </div>
    </div>

    <!-- 页面 2: 诚挚邀请模块 -->
    <div id="page-2" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> INVITATION LETTER</div>
        <h2 class="section-title">诚挚邀请</h2>
      </div>

      <div class="white-card stagger-2" style="margin:auto 0;">
        <div style="font-size:14px; font-weight:700; color:#1F2933; margin-bottom:12px;">
          尊敬的行业贵宾 / 合作伙伴：
        </div>
        <p style="font-size:14.5px; line-height:1.85; color:#6B7280; text-align:justify; text-indent:2em;">
          衷心邀请您莅临本次智赋文旅・数启新局 — 文旅场景 AI 智能体创新实践交流大会，期盼与您相聚贵阳，共探 AI 赋能文旅产业的实践路径，携手开启文旅数字化崭新格局。
        </p>
        <div style="margin-top:20px; padding-top:16px; border-top:1px solid #F0F2F5; font-size:12px; color:#6B7280; line-height:1.7;">
          <div>• <strong>会议地点：</strong>贵阳东景希尔顿酒店（B2 贵阳宴会厅 1）</div>
          <div>• <strong>主办单位：</strong>贵旅数网科技有限公司</div>
        </div>
      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(2)">
          查看大会介绍 ❯
        </button>
      </div>
    </div>

    <!-- 页面 3: 大会介绍模块 -->
    <div id="page-3" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> ABOUT CONFERENCE</div>
        <h2 class="section-title">大会介绍</h2>
      </div>

      <div class="white-card stagger-2" style="margin:auto 0;">
        <p style="font-size:14px; line-height:1.85; color:#6B7280; text-align:justify;">
          当前 AI 技术加速赋能文旅产业变革，为酒店、景区带来全新发展机遇。本次大会聚焦文旅 AI 落地实践，邀请行业领导、协会、酒店、景区、合作伙伴及媒体齐聚现场，分享行业前沿观点，发布酒店、景区智能体核心方案，与各位嘉宾共探产业升级新机遇。
        </p>

        <div style="margin-top:16px; display:grid; gap:8px;">
          <div style="padding:10px 12px; background:#F8FAFC; border-radius:10px; border:1px solid #F0F2F5; display:flex; align-items:center; gap:10px;">
            <div style="width:28px; height:28px; border-radius:6px; background:#DFF4FF; display:flex; align-items:center; justify-content:center; color:#4A90E2; font-size:12px; font-weight:bold;">酒</div>
            <div style="font-size:12px; font-weight:600; color:#1F2933;">酒旅实践 · 方案首发</div>
          </div>
          <div style="padding:10px 12px; background:#F8FAFC; border-radius:10px; border:1px solid #F0F2F5; display:flex; align-items:center; gap:10px;">
            <div style="width:28px; height:28px; border-radius:6px; background:#E3F7EF; display:flex; align-items:center; justify-content:center; color:#56C596; font-size:12px; font-weight:bold;">智</div>
            <div style="font-size:12px; font-weight:600; color:#1F2933;">B/C 端智能体协同落地</div>
          </div>
        </div>
      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(3)">
          查看特邀嘉宾 ❯
        </button>
      </div>
    </div>

    <!-- 页面 4: 特邀嘉宾模块 -->
    <div id="page-4" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> HONORABLE GUESTS</div>
        <h2 class="section-title">特邀嘉宾</h2>
      </div>

      <div class="stagger-2" style="margin:auto 0; display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        
        <!-- 嘉宾 1 (特邀专家 - 带极淡蓝绿描边) -->
        <div class="white-card" style="padding:14px; text-align:center; border:2px solid rgba(86,197,150,0.3);">
          <span style="display:inline-block; font-size:10px; font-weight:700; color:#4A90E2; background:#DFF4FF; padding:2px 8px; border-radius:99px; margin-bottom:8px;">
            特邀专家
          </span>
          <div style="width:52px; height:52px; border-radius:50%; background:#EBF7FF; margin:0 auto 6px; display:flex; align-items:center; justify-content:center; color:#9CA3AF; font-size:10px; border:2px solid #FFF;">
            替换照片
          </div>
          <div style="font-size:14px; font-weight:700; color:#1F2933;">龙丛</div>
          <div style="font-size:11px; color:#4A90E2; margin-top:2px;">贵旅集团副董事长</div>
          <p style="font-size:10px; color:#6B7280; margin-top:4px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            主导文旅产业数字化转型与创新生态战略部署。
          </p>
        </div>

        <!-- 嘉宾 2 (特邀专家 - 带极淡蓝绿描边) -->
        <div class="white-card" style="padding:14px; text-align:center; border:2px solid rgba(86,197,150,0.3);">
          <span style="display:inline-block; font-size:10px; font-weight:700; color:#4A90E2; background:#DFF4FF; padding:2px 8px; border-radius:99px; margin-bottom:8px;">
            特邀专家
          </span>
          <div style="width:52px; height:52px; border-radius:50%; background:#EDFAF4; margin:0 auto 6px; display:flex; align-items:center; justify-content:center; color:#9CA3AF; font-size:10px; border:2px solid #FFF;">
            替换照片
          </div>
          <div style="font-size:14px; font-weight:700; color:#1F2933;">张明远 博士</div>
          <div style="font-size:11px; color:#4A90E2; margin-top:2px;">首席 AI 架构专家</div>
          <p style="font-size:10px; color:#6B7280; margin-top:4px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            大模型与垂直智能体在文旅场景工程化演进。
          </p>
        </div>

        <!-- 嘉宾 3 (特邀嘉宾) -->
        <div class="white-card" style="padding:14px; text-align:center;">
          <span style="display:inline-block; font-size:10px; font-weight:600; color:#6B7280; background:#F0F2F5; padding:2px 8px; border-radius:99px; margin-bottom:8px;">
            特邀嘉宾
          </span>
          <div style="width:52px; height:52px; border-radius:50%; background:#F0F7FE; margin:0 auto 6px; display:flex; align-items:center; justify-content:center; color:#9CA3AF; font-size:10px; border:2px solid #FFF;">
            替换照片
          </div>
          <div style="font-size:14px; font-weight:700; color:#1F2933;">陈清华</div>
          <div style="font-size:11px; color:#4A90E2; margin-top:2px;">饭店协会高级顾问</div>
          <p style="font-size:10px; color:#6B7280; margin-top:4px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            高星级酒店中台智能化运营与数字化升级。
          </p>
        </div>

        <!-- 嘉宾 4 (特邀嘉宾) -->
        <div class="white-card" style="padding:14px; text-align:center;">
          <span style="display:inline-block; font-size:10px; font-weight:600; color:#6B7280; background:#F0F2F5; padding:2px 8px; border-radius:99px; margin-bottom:8px;">
            特邀嘉宾
          </span>
          <div style="width:52px; height:52px; border-radius:50%; background:#F3FBF7; margin:0 auto 6px; display:flex; align-items:center; justify-content:center; color:#9CA3AF; font-size:10px; border:2px solid #FFF;">
            替换照片
          </div>
          <div style="font-size:14px; font-weight:700; color:#1F2933;">李雅琳</div>
          <div style="font-size:11px; color:#4A90E2; margin-top:2px;">文旅科技副总裁</div>
          <p style="font-size:10px; color:#6B7280; margin-top:4px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            文旅场景线上线下一体化流量运营与 AI 互动。
          </p>
        </div>

      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(4)">
          查看会议议程 ❯
        </button>
      </div>
    </div>

    <!-- 页面 5: 会议议程模块 -->
    <div id="page-5" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> CONFERENCE AGENDA</div>
        <h2 class="section-title">会议议程</h2>
      </div>

      <div class="stagger-2" style="margin:auto 0; max-height:60vh; overflow-y:auto; padding-right:4px;">
        <div style="display:flex; flex-direction:column; gap:12px;">
          
          <div class="white-card" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">主持人开场并介绍到场嘉宾</strong>
              <span style="font-size:10px; font-weight:700; color:#4A90E2; background:#DFF4FF; padding:2px 8px; border-radius:99px;">5 分钟</span>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px; border-left:4px solid #4A90E2;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">贵旅集团领导致辞</strong>
              <span style="font-size:10px; font-weight:700; color:#4A90E2; background:#DFF4FF; padding:2px 8px; border-radius:99px;">5 分钟</span>
            </div>
            <div style="margin-top:6px; padding-left:8px; border-left:2px solid #E3F7EF; font-size:11px; color:#6B7280;">
              贵州省旅游产业发展集团有限公司副董事长、总经理 <strong>龙丛</strong>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">专家演讲</strong>
              <span style="font-size:10px; font-weight:700; color:#56C596; background:#E3F7EF; padding:2px 8px; border-radius:99px;">40 分钟</span>
            </div>
            <div style="margin-top:6px; font-size:11px; color:#6B7280; line-height:1.6; padding-left:6px;">
              <div>・酒店行业现状与困难分析 (20 分钟) <span style="color:#4A90E2;">主讲人：酒店行业专家</span></div>
              <div>・AI 趋势下的各行业变革 (20 分钟) <span style="color:#4A90E2;">主讲人：人工智能协会 AI 专家</span></div>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px; border-left:4px solid #56C596;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">酒店智能体整体方案发布</strong>
              <span style="font-size:10px; font-weight:700; color:#56C596; background:#E3F7EF; padding:2px 8px; border-radius:99px;">40 分钟</span>
            </div>
            <div style="margin-top:6px; font-size:11px; color:#6B7280; line-height:1.6; padding-left:6px;">
              <div>・酒店智能体 C 端产品 (20 分钟)</div>
              <div>・酒店智能体 B 端产品 (20 分钟)</div>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">合作签约仪式</strong>
              <span style="font-size:10px; font-weight:700; color:#4A90E2; background:#DFF4FF; padding:2px 8px; border-radius:99px;">10 分钟</span>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">圆桌座谈</strong>
              <span style="font-size:10px; font-weight:700; color:#56C596; background:#E3F7EF; padding:2px 8px; border-radius:99px;">40 分钟</span>
            </div>
          </div>

          <div class="white-card" style="padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:#1F2933;">领导嘉宾上台合影，会议圆满结束</strong>
              <span style="font-size:10px; color:#9CA3AF;">合影留念</span>
            </div>
          </div>

        </div>
      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(5)">
          填写参会回执 ❯
        </button>
      </div>
    </div>

    <!-- 页面 6: 参会回执模块 -->
    <div id="page-6" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> RSVP REGISTRATION</div>
        <h2 class="section-title">参会回执</h2>
        <p style="font-size:11px; color:#6B7280; margin-top:2px;">请填写以下信息完成报名，我们将为您预留席位</p>
      </div>

      <div class="white-card stagger-2" style="margin:auto 0; padding:18px;">
        <form id="rsvp-form" onsubmit="handleFormSubmit(event)">
          <div style="margin-bottom:10px;">
            <label style="display:block; font-size:11.5px; font-weight:600; color:#1F2933; margin-bottom:4px;">
              <span style="color:#4A90E2;">*</span> 参会方名称
            </label>
            <input type="text" id="companyName" class="form-input" placeholder="请输入单位 / 机构 / 酒店名称" required>
            <div id="err-companyName" class="error-tip">请填写参会方名称</div>
          </div>

          <div style="margin-bottom:10px;">
            <label style="display:block; font-size:11.5px; font-weight:600; color:#1F2933; margin-bottom:4px;">
              <span style="color:#4A90E2;">*</span> 参会人姓名
            </label>
            <input type="text" id="attendeeName" class="form-input" placeholder="请输入参会嘉宾姓名" required>
            <div id="err-attendeeName" class="error-tip">请填写参会人姓名</div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:10px; margin-bottom:10px;">
            <div>
              <label style="display:block; font-size:11.5px; font-weight:600; color:#1F2933; margin-bottom:4px;">
                <span style="color:#4A90E2;">*</span> 参会人数
              </label>
              <input type="number" id="attendeeCount" min="1" max="20" value="1" class="form-input" required>
            </div>
            <div>
              <label style="display:block; font-size:11.5px; font-weight:600; color:#1F2933; margin-bottom:4px;">
                <span style="color:#4A90E2;">*</span> 联系电话
              </label>
              <input type="tel" id="phone" maxlength="11" class="form-input" placeholder="11位手机号" required>
            </div>
          </div>
          <div id="err-phone" class="error-tip" style="margin-top:-6px; margin-bottom:8px;">请输入正确的11位手机号</div>

          <div style="margin-bottom:14px;">
            <label style="display:block; font-size:11.5px; font-weight:600; color:#1F2933; margin-bottom:4px;">
              备注（选填）
            </label>
            <textarea id="remark" rows="2" class="form-input" style="resize:none;" placeholder="如有特殊需求请注明..."></textarea>
          </div>

          <button type="submit" class="btn-gradient" style="width:100%; padding:12px; font-size:14px;">
            提交报名
          </button>
        </form>
      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(6)">
          查看参会指南 ❯
        </button>
      </div>
    </div>

    <!-- 页面 7: 参会指南模块 -->
    <div id="page-7" class="h5-page">
      <div class="stagger-1">
        <div class="section-subtitle"><span class="sub-dot"></span> ATTENDANCE GUIDE</div>
        <h2 class="section-title">参会指南</h2>
      </div>

      <div class="stagger-2" style="margin:auto 0; display:flex; flex-direction:column; gap:12px;">
        
        <!-- 地址卡片 -->
        <div class="white-card" style="padding:18px;">
          <div style="font-size:14px; font-weight:700; color:#1F2933; margin-bottom:6px;">📍 参会地址</div>
          <p style="font-size:13px; color:#6B7280; line-height:1.6; margin-bottom:12px;">
            贵州省贵阳市观山湖区金阳北路 277 号，贵阳东景希尔顿酒店 ——B2 贵阳宴会厅 1
          </p>
          <div style="display:flex; gap:8px;">
            <button onclick="window.open(CONFIG.theme.mapUrl, '_blank')" style="flex:1; padding:9px; background:#DFF4FF; color:#4A90E2; border:none; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer;">
              一键导航
            </button>
            <button onclick="copyAddress()" style="padding:9px 14px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; font-size:12px; color:#6B7280; cursor:pointer;">
              复制地址
            </button>
          </div>
        </div>

        <!-- 联系卡片 -->
        <div class="white-card" style="padding:18px;">
          <div style="font-size:14px; font-weight:700; color:#1F2933; margin-bottom:6px;">📞 联系咨询</div>
          <p style="font-size:14px; font-weight:700; color:#1F2933; margin-bottom:12px;">
            19985754909 <span style="font-size:12px; font-weight:normal; color:#6B7280;">（刘彬）</span>
          </p>
          <button onclick="window.location.href='tel:19985754909'" style="width:100%; padding:10px; background:#E3F7EF; color:#2E7D5D; border:none; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer;">
            拨打电话
          </button>
        </div>

      </div>

      <div class="stagger-3" style="text-align:center; padding-bottom:16px;">
        <button class="btn-outline" onclick="goToPage(0)">
          返回封面
        </button>
      </div>
    </div>

  </div>

  <!-- 4. 底部页面指示器 -->
  <div id="page-indicator">
    <div class="dot-item active" onclick="goToPage(0)"></div>
    <div class="dot-item" onclick="goToPage(1)"></div>
    <div class="dot-item" onclick="goToPage(2)"></div>
    <div class="dot-item" onclick="goToPage(3)"></div>
    <div class="dot-item" onclick="goToPage(4)"></div>
    <div class="dot-item" onclick="goToPage(5)"></div>
    <div class="dot-item" onclick="goToPage(6)"></div>
  </div>

  <!-- 5. 向下滑动手势引导 -->
  <div id="gesture-hint">
    <span>向下滑动翻页</span>
    <span style="font-size:16px; margin-top:2px;">⌄</span>
  </div>

  <!-- ==========================================================================
       7. 集中式配置对象与业务逻辑 JavaScript
       ========================================================================== -->
  <script>
    /**
     * 集中式配置对象 (Centralized Configuration)
     * 非技术人员可直接在此修改会议数据与样式
     */
    const CONFIG = ${configJson};

    // 全局页面状态
    let currentPageIndex = 0;
    const totalPages = 7;
    let isAnimating = false;
    let touchStartY = 0;

    // 页面加载完成后自动触发拆信动画
    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => {
        const flap = document.getElementById('envelope-flap');
        if (flap) flap.style.transform = 'rotateX(180deg)';
      }, 400);

      setTimeout(() => {
        const sheet = document.getElementById('letter-sheet');
        if (sheet) sheet.style.transform = 'translateY(-130px)';
      }, 1100);

      setTimeout(() => {
        skipEnvelopeAnimation();
      }, 2400);

      // 3秒后自动隐藏手势提示
      setTimeout(() => {
        const hint = document.getElementById('gesture-hint');
        if (hint) hint.style.opacity = '0';
      }, 3500);
    });

    // 跳过拆信动画
    function skipEnvelopeAnimation() {
      const screen = document.getElementById('envelope-screen');
      if (screen) {
        screen.style.opacity = '0';
        screen.style.pointerEvents = 'none';
        setTimeout(() => screen.remove(), 600);
      }
    }

    // 页面跳转函数
    function goToPage(index) {
      if (index < 0 || index >= totalPages || isAnimating) return;
      isAnimating = true;

      const pages = document.querySelectorAll('.h5-page');
      const dots = document.querySelectorAll('.dot-item');

      pages.forEach((p, i) => {
        p.classList.toggle('active', i === index);
      });

      dots.forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });

      currentPageIndex = index;

      setTimeout(() => {
        isAnimating = false;
      }, 550);
    }

    // 触控滑动手势监听
    window.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diffY = touchStartY - touchEndY;

      // 阈值判断：向上滑动 -> 下一页；向下滑动 -> 上一页
      if (diffY > 40) {
        goToPage(currentPageIndex + 1);
      } else if (diffY < -40) {
        goToPage(currentPageIndex - 1);
      }
    }, { passive: true });

    // 鼠标滚轮支持
    window.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) < 30) return;
      if (e.deltaY > 0) {
        goToPage(currentPageIndex + 1);
      } else {
        goToPage(currentPageIndex - 1);
      }
    }, { passive: true });

    // 键盘上下键支持
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        goToPage(currentPageIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        goToPage(currentPageIndex - 1);
      }
    });

    // 复制地址
    function copyAddress() {
      navigator.clipboard.writeText(CONFIG.theme.address).then(() => {
        alert('参会地址已成功复制到剪贴板');
      }).catch(() => {
        alert('地址：' + CONFIG.theme.address);
      });
    }

    // 表单提交处理
    function handleFormSubmit(e) {
      e.preventDefault();
      const company = document.getElementById('companyName').value.trim();
      const name = document.getElementById('attendeeName').value.trim();
      const count = document.getElementById('attendeeCount').value;
      const phone = document.getElementById('phone').value.trim();
      const remark = document.getElementById('remark').value.trim();

      const phoneErr = document.getElementById('err-phone');
      if (!/^1[3-9]\\d{9}$/.test(phone)) {
        if (phoneErr) phoneErr.classList.add('show');
        return;
      } else {
        if (phoneErr) phoneErr.classList.remove('show');
      }

      const ticketCode = 'VIP-' + Math.floor(100000 + Math.random() * 900000);
      const data = { company, name, count, phone, remark, ticketCode, time: new Date().toLocaleString() };

      // 本地存储兜底
      try {
        localStorage.setItem('h5_invitation_rsvp_data', JSON.stringify(data));
      } catch (err) {}

      alert('报名成功，感谢您的莅临！\\n您的专属入场参会码为：' + ticketCode);
    }
  </script>
</body>
</html>`;
}
