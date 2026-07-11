/**
 * ============================================
 * GEO宪法智能体 - 主应用逻辑
 * Main Application Logic
 * ============================================
 */

(function() {
  'use strict';

  // ===== 状态管理 =====
  const state = {
    rules: [],
    updateLog: [],
    contributors: [],
    currentView: 'dashboard',
    currentPlatform: 'deepseek',
    editingRuleId: null,
    redlineFilter: 'all',
    publicIP: null,
    ipFetching: false,
    pendingRuleData: null
  };

  // ===== 本地存储键名 =====
  const STORAGE_KEYS = {
    rules: 'geo_constitution_rules',
    updateLog: 'geo_constitution_updatelog',
    contributors: 'geo_constitution_contributors',
    version: 'geo_constitution_version'
  };

  // ===== 初始化 =====
  function init() {
    loadState();
    initRuleEngine();
    renderAll();
    bindEvents();
    showToast('GEO宪法智能体已启动', 'success');
  }

  // ===== 状态持久化 =====
  function loadState() {
    // 加载规则
    const storedRules = localStorage.getItem(STORAGE_KEYS.rules);
    if (storedRules) {
      try {
        state.rules = JSON.parse(storedRules);
      } catch {
        state.rules = JSON.parse(JSON.stringify(CONSTITUTION_DATA.redlines));
      }
    } else {
      state.rules = JSON.parse(JSON.stringify(CONSTITUTION_DATA.redlines));
      saveRules();
    }

    // 加载更新日志
    const storedLog = localStorage.getItem(STORAGE_KEYS.updateLog);
    if (storedLog) {
      try {
        state.updateLog = JSON.parse(storedLog);
      } catch {
        state.updateLog = JSON.parse(JSON.stringify(CONSTITUTION_DATA.initialUpdateLog));
      }
    } else {
      state.updateLog = JSON.parse(JSON.stringify(CONSTITUTION_DATA.initialUpdateLog));
      saveUpdateLog();
    }

    // 加载修改者记录
    const storedContributors = localStorage.getItem(STORAGE_KEYS.contributors);
    if (storedContributors) {
      try {
        state.contributors = JSON.parse(storedContributors);
      } catch {
        state.contributors = [];
      }
    } else {
      state.contributors = [];
      saveContributors();
    }
  }

  function saveRules() {
    localStorage.setItem(STORAGE_KEYS.rules, JSON.stringify(state.rules));
  }

  function saveUpdateLog() {
    localStorage.setItem(STORAGE_KEYS.updateLog, JSON.stringify(state.updateLog));
  }

  function saveContributors() {
    localStorage.setItem(STORAGE_KEYS.contributors, JSON.stringify(state.contributors));
  }

  // ===== 规则引擎 =====
  let engine = null;
  function initRuleEngine() {
    engine = new GEORuleEngine(state.rules);
  }

  // ===== 渲染 =====
  function renderAll() {
    renderDashboard();
    renderConstitution();
    renderRedlines();
    renderPlatforms();
    renderRulesTable();
    renderUpdateLog();
    renderContributors();
    updateSidebarStats();
  }

  // ===== 仪表盘 =====
  function renderDashboard() {
    document.getElementById('stat-total-rules').textContent = state.rules.length;
    document.getElementById('stat-redlines').textContent = state.rules.filter(r => r.level === 'critical').length;
    document.getElementById('stat-platforms').textContent = CONSTITUTION_DATA.platforms.length;
    document.getElementById('stat-updates').textContent = state.updateLog.length;

    // 核心原则
    const principleList = document.getElementById('principleList');
    principleList.innerHTML = CONSTITUTION_DATA.principles.map(p => `
      <div class="principle-item">
        <div class="principle-num">${p.num}</div>
        <div class="principle-text"><strong>${p.title}</strong>：${p.text}</div>
      </div>
    `).join('');

    // 近期更新
    const recentUpdates = document.getElementById('recentUpdates');
    const recent = state.updateLog.slice(0, 5);
    recentUpdates.innerHTML = recent.map(u => `
      <div class="update-item">
        <div class="update-time">${u.time}</div>
        <div class="update-title">${u.title}</div>
        <div class="update-desc">${u.desc}</div>
      </div>
    `).join('');
    document.getElementById('recentUpdateBadge').textContent = state.updateLog.length + '次更新';

    // 风险等级分布
    const riskChart = document.getElementById('riskChart');
    const levels = ['critical', 'high', 'medium', 'low', 'info'];
    const levelLabels = { critical: '致命级', high: '高危级', medium: '中危级', low: '低危级', info: '建议级' };
    const levelCounts = levels.map(l => ({ level: l, label: levelLabels[l], count: state.rules.filter(r => r.level === l).length }));
    const maxCount = Math.max(...levelCounts.map(l => l.count), 1);
    riskChart.innerHTML = levelCounts.map(l => `
      <div class="risk-bar-row">
        <div class="risk-bar-label">${l.label}</div>
        <div class="risk-bar-track">
          <div class="risk-bar-fill ${l.level}" style="width: ${(l.count / maxCount * 100)}%">
            <span class="risk-bar-count">${l.count}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ===== 宪法条文 =====
  function renderConstitution() {
    const container = document.getElementById('constitutionArticles');
    container.innerHTML = CONSTITUTION_DATA.articles.map(article => `
      <div class="constitution-article">
        <div class="article-header">
          <div class="article-number">${article.number.replace('第', '').replace('章', '')}</div>
          <div class="article-title">${article.number} ${article.title}</div>
        </div>
        <div class="article-body">
          ${article.sections.map(s => `
            <p><strong>${s.title}</strong>：${s.body}</p>
            ${s.note ? `<div class="article-note"><strong>依据/说明：</strong>${s.note}</div>` : ''}
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // ===== 红线清单 =====
  function renderRedlines() {
    const container = document.getElementById('redlineList');
    const filtered = state.redlineFilter === 'all'
      ? state.rules
      : state.rules.filter(r => r.level === state.redlineFilter);

    const levelLabels = { critical: '致命级', high: '高危级', medium: '中危级', low: '低危级', info: '建议级' };

    container.innerHTML = filtered.map(r => `
      <div class="redline-card ${r.level}">
        <div class="redline-level ${r.level}">
          <div class="level-text">${levelLabels[r.level] || r.level}</div>
        </div>
        <div class="redline-body">
          <h3>${r.name} <span style="font-size:11px;color:var(--muted)">(${r.id})</span></h3>
          <div class="redline-desc">${r.description}</div>
          ${r.keywords && r.keywords.length > 0 ? `
            <div class="redline-keywords">
              ${r.keywords.map(k => `<span class="keyword-tag">${k}</span>`).join('')}
            </div>
          ` : ''}
          ${r.penalty ? `<div class="redline-penalty"><strong>违规后果：</strong>${r.penalty}</div>` : ''}
        </div>
      </div>
    `).join('');
  }

  // ===== 平台规则 =====
  function renderPlatforms() {
    const tabs = document.getElementById('platformTabs');
    tabs.innerHTML = CONSTITUTION_DATA.platforms.map(p => `
      <div class="platform-tab ${p.id === state.currentPlatform ? 'active' : ''}" data-platform="${p.id}">
        ${p.name}
      </div>
    `).join('');

    renderPlatformContent(state.currentPlatform);
  }

  function renderPlatformContent(platformId) {
    const platform = CONSTITUTION_DATA.platforms.find(p => p.id === platformId);
    if (!platform) return;

    const container = document.getElementById('platformContent');
    const friendlinessStars = Array.from({length: 10}, (_, i) => i < platform.friendliness ? '★' : '☆').join('');

    container.innerHTML = `
      <div class="platform-info-header">
        <h2>${platform.name}</h2>
        <span class="platform-badge">${platform.badge}</span>
        <span style="color: var(--warn); font-size: 16px;">${friendlinessStars}</span>
        <span style="color: var(--muted); font-size: 13px;">GEO友好度 ${platform.friendliness}/10</span>
      </div>

      <div class="platform-section">
        <h3>信源偏好</h3>
        <p>${platform.sourcePreference}</p>
      </div>

      <div class="platform-section">
        <h3>算法特征</h3>
        <p>${platform.algorithm}</p>
      </div>

      <div class="platform-section">
        <h3>反作弊机制</h3>
        <ul>
          ${platform.antiCheat.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>

      <div class="platform-section">
        <h3>封禁规则</h3>
        <p>${platform.banRules}</p>
      </div>

      <div class="platform-section">
        <h3>白帽操作建议</h3>
        <ul>
          ${platform.whiteHatAdvice.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>

      <div class="platform-section">
        <h3>友好度评价</h3>
        <p>${platform.friendlinessNote}</p>
      </div>
    `;
  }

  // ===== 规则管理表格 =====
  function renderRulesTable() {
    const tbody = document.getElementById('rulesTableBody');
    const levelLabels = { critical: '致命级', high: '高危级', medium: '中危级', low: '低危级', info: '建议级' };
    const categoryLabels = {
      content: '内容真实性', source: '信源合规', technique: '技术手段',
      ranking: '排名操控', legal: '法律合规', platform: '平台特定'
    };

    tbody.innerHTML = state.rules.map(r => `
      <tr>
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td><span class="level-badge ${r.level}">${levelLabels[r.level] || r.level}</span></td>
        <td><span class="category-tag">${categoryLabels[r.category] || r.category}</span></td>
        <td>${r.description.substring(0, 80)}${r.description.length > 80 ? '...' : ''}</td>
        <td>
          <button class="action-btn edit" onclick="editRule('${r.id}')">编辑</button>
          <button class="action-btn delete" onclick="deleteRule('${r.id}')">删除</button>
        </td>
      </tr>
    `).join('');
  }

  // ===== 更新日志 =====
  function renderUpdateLog() {
    const container = document.getElementById('updateLogTimeline');
    container.innerHTML = state.updateLog.map(log => `
      <div class="log-entry">
        <div class="log-time">${log.time}</div>
        <div class="log-title">${log.title}</div>
        <div class="log-desc">${log.desc}</div>
        ${log.changes ? `<div class="log-changes">${log.changes}</div>` : ''}
      </div>
    `).join('');
    // 如果修改者记录也有数据，也在更新日志中显示
    if (state.contributors.length > 0) {
      const contributorLogs = state.contributors.map(c => `
        <div class="log-entry">
          <div class="log-time">${c.time}</div>
          <div class="log-title">修改者：${escapeHtml(c.name)} <span style="color:var(--accent2);font-size:12px;font-family:monospace;">[${escapeHtml(c.ip)}]</span></div>
          <div class="log-desc">${escapeHtml(c.action)} - ${escapeHtml(c.ruleName)}</div>
          ${c.note ? `<div class="log-changes">${escapeHtml(c.note)}</div>` : ''}
        </div>
      `).join('');
      container.innerHTML = container.innerHTML + '<div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--rule);"><h3 style="font-size:14px;color:var(--accent2);margin-bottom:12px;">修改者操作记录</h3>' + contributorLogs + '</div>';
    }
  }

  // ===== 侧边栏统计 =====
  function updateSidebarStats() {
    document.getElementById('totalRules').textContent = state.rules.length;
    document.getElementById('totalRedlines').textContent = state.rules.filter(r => r.level === 'critical').length;
  }

  // ===== 合规检测器 =====
  function runCheck() {
    const text = document.getElementById('checkerInput').value;
    const platform = document.getElementById('checkerPlatform').value;

    if (!text.trim()) {
      showToast('请输入待检测内容', 'warn');
      return;
    }

    const result = engine.check(text, platform);
    displayCheckResult(result);
  }

  function displayCheckResult(result, isImageAnalysis) {
    const container = document.getElementById('checkerResult');

    let resultClass = 'pass';
    let resultIcon = '✓';
    let resultTitle = '通过检测';
    if (result.violations.some(v => v.level === 'critical')) {
      resultClass = 'fail';
      resultIcon = '✗';
      resultTitle = '存在严重违规';
    } else if (result.violations.length > 0) {
      resultClass = 'warn';
      resultIcon = '!';
      resultTitle = '存在违规风险';
    } else if (result.warnings.length > 0) {
      resultClass = 'warn';
      resultIcon = '!';
      resultTitle = '存在警告';
    }

    const levelLabels = { critical: '致命', high: '高危', medium: '中危', low: '低危', info: '建议' };

    // 语言检测结果
    let langBadge = '';
    if (result.language) {
      const isMulti = result.detectedLanguages && result.detectedLanguages.length > 1;
      langBadge = `<span class="language-badge ${isMulti ? 'multi' : ''}">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1"/><path d="M2 6h8M6 2c1.5 1.5 1.5 6.5 0 8M6 2c-1.5 1.5-1.5 6.5 0 8" stroke="currentColor" stroke-width="0.8"/></svg>
        ${result.languageName || result.language}${isMulti ? '（混合' + result.detectedLanguages.length + '种语言）' : ''}
      </span>`;
    }

    let html = `
      <div class="result-summary ${resultClass}">
        <div class="result-icon">${resultIcon}</div>
        <div class="result-title">${resultTitle}</div>
        <div class="result-score">合规分数：${result.score}分 · 通过${result.passedCount || 0}/${result.totalCount || 0}条规则</div>
      </div>
      <div style="font-size:13px;color:var(--muted);padding:12px;background:var(--bg3);border-radius:6px;">${result.summary}</div>
      ${langBadge ? `<div style="margin-top:8px;">${langBadge}</div>` : ''}
    `;

    // 语义分析信息
    if (result.semantic || (result.analysisDetails && result.analysisDetails.semantic)) {
      const semantic = result.semantic || result.analysisDetails.semantic;
      if (semantic && (semantic.grammarPatterns.length > 0 || semantic.semanticPatterns.length > 0 || semantic.exaggerationLevel > 0)) {
        html += `
          <div class="semantic-info-panel">
            <h4>深度语义分析</h4>
            <div class="semantic-stats">
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.exaggerationLevel}</div>
                <div class="semantic-stat-label">夸张指数</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.grammarPatterns.length}</div>
                <div class="semantic-stat-label">语法模式</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.semanticPatterns.length}</div>
                <div class="semantic-stat-label">语句含义</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.trustIndicators}</div>
                <div class="semantic-stat-label">信任指标</div>
              </div>
            </div>
            ${semantic.grammarPatterns.length > 0 ? `
              <div style="font-size:12px;color:var(--muted);margin-top:8px;">语法模式：</div>
              <div class="semantic-pattern-list">
                ${semantic.grammarPatterns.map(p => `<span class="semantic-pattern-tag">${p.desc} (${p.count})</span>`).join('')}
              </div>
            ` : ''}
            ${semantic.semanticPatterns.length > 0 ? `
              <div style="font-size:12px;color:var(--muted);margin-top:8px;">语句含义：</div>
              <div class="semantic-pattern-list">
                ${semantic.semanticPatterns.map(p => `<span class="semantic-pattern-tag">${p.desc} (${p.count})</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    if (result.violations.length > 0) {
      html += '<div style="font-size:14px;font-weight:600;margin-top:4px;">违规项 (' + result.violations.length + ')</div>';
      html += '<div class="result-violations">';
      result.violations.forEach(v => {
        html += `
          <div class="violation-item ${v.level}">
            <div class="violation-header">
              <span class="violation-name">${v.name}</span>
              <span class="violation-level">${levelLabels[v.level]}</span>
            </div>
            <div class="violation-desc">${v.description}</div>
            ${v.matchedKeywords && v.matchedKeywords.length > 0 ? `<div class="violation-match">命中关键词：${v.matchedKeywords.join('、')}</div>` : ''}
            ${v.penalty ? `<div class="violation-match" style="color:var(--danger);">后果：${v.penalty}</div>` : ''}
            ${v.suggestion ? `<div class="violation-match" style="color:var(--success);">建议：${v.suggestion}</div>` : ''}
          </div>
        `;
      });
      html += '</div>';
    }

    if (result.warnings.length > 0) {
      html += '<div style="font-size:14px;font-weight:600;margin-top:12px;">警告项 (' + result.warnings.length + ')</div>';
      html += '<div class="result-violations">';
      result.warnings.forEach(w => {
        html += `
          <div class="violation-item ${w.level}">
            <div class="violation-header">
              <span class="violation-name">${w.name}</span>
              <span class="violation-level">${levelLabels[w.level]}</span>
            </div>
            <div class="violation-desc">${w.description}</div>
            ${w.matchedKeywords && w.matchedKeywords.length > 0 ? `<div class="violation-match">命中关键词：${w.matchedKeywords.join('、')}</div>` : ''}
            ${w.suggestion ? `<div class="violation-match" style="color:var(--success);">建议：${w.suggestion}</div>` : ''}
          </div>
        `;
      });
      html += '</div>';
    }

    if (result.violations.length === 0 && result.warnings.length === 0) {
      html += '<div style="text-align:center;padding:32px;color:var(--success);font-size:14px;">内容完全合规，未检测到任何风险。</div>';
    }

    // 如果是图片分析，显示OCR提取的文字
    if (isImageAnalysis && result.extractedText !== undefined) {
      html += `
        <div class="image-analysis-result">
          <div class="image-analysis-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/><circle cx="6" cy="7" r="1.5" stroke="currentColor" stroke-width="1"/><path d="M2 10L6 7L10 10L14 6" stroke="currentColor" stroke-width="1.5"/></svg>
            OCR提取文字
          </div>
          ${result.extractedText ? `
            <div class="ocr-text-display">${escapeHtml(result.extractedText)}</div>
            <div class="ocr-meta">
              ${result.analysisDetails && result.analysisDetails.ocrConfidence !== undefined ? `<span>识别置信度：${result.analysisDetails.ocrConfidence}%</span>` : ''}
              ${result.analysisDetails && result.analysisDetails.ocrWords !== undefined ? `<span>识别词数：${result.analysisDetails.ocrWords}</span>` : ''}
              ${result.detectedLanguages && result.detectedLanguages.length > 0 ? `<span>检测语言：${result.detectedLanguages.map(l => MULTI_LANG_LIBRARY[l] ? MULTI_LANG_LIBRARY[l].name : l).join('、')}</span>` : ''}
            </div>
          ` : '<div style="padding:16px;text-align:center;color:var(--muted);">图片中未提取到文字内容</div>'}
        </div>
      `;
    }

    container.innerHTML = html;
  }

  // ===== 图片内容分析 =====
  let uploadedImageFile = null;

  function handleImageUpload(file) {
    if (!file) return;

    const supportedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif', 'image/bmp'];
    if (!supportedTypes.includes(file.type)) {
      showToast('不支持的图片格式，请上传PNG/JPG/WEBP/GIF/BMP格式', 'warn');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('图片大小超过10MB限制', 'warn');
      return;
    }

    uploadedImageFile = file;

    // 显示预览
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('imagePreview').src = e.target.result;
      document.getElementById('imagePreviewContainer').style.display = 'block';
      document.getElementById('imageAnalyzeActions').style.display = 'flex';
      document.getElementById('imageUploadArea').style.display = 'none';

      // 显示图片信息
      const sizeKB = (file.size / 1024).toFixed(1);
      const sizeMB = (file.size / 1024 / 1024).toFixed(1);
      const sizeStr = file.size > 1024 * 1024 ? sizeMB + ' MB' : sizeKB + ' KB';
      document.getElementById('imageInfo').innerHTML = `
        <span>文件名：${escapeHtml(file.name)}</span>
        <span>类型：${file.type}</span>
        <span>大小：${sizeStr}</span>
      `;
    };
    reader.readAsDataURL(file);

    showToast('图片已加载，点击"分析图片内容"开始检测', 'info');
  }

  function removeImage() {
    uploadedImageFile = null;
    document.getElementById('imageFileInput').value = '';
    document.getElementById('imagePreviewContainer').style.display = 'none';
    document.getElementById('imageAnalyzeActions').style.display = 'none';
    document.getElementById('imageUploadArea').style.display = 'block';
    document.getElementById('ocrProgress').style.display = 'none';
  }

  async function analyzeImage() {
    if (!uploadedImageFile) {
      showToast('请先上传图片', 'warn');
      return;
    }

    const langSelect = document.getElementById('checkerLanguage').value;
    const targetLang = langSelect === 'auto' ? 'auto' : langSelect;

    // 显示进度条
    document.getElementById('ocrProgress').style.display = 'flex';
    document.getElementById('ocrProgressFill').style.width = '10%';
    document.getElementById('ocrProgressText').textContent = 'MiniMax模型正在分析图片...';
    document.getElementById('btnAnalyzeImage').disabled = true;

    try {
      // 更新进度
      document.getElementById('ocrProgressFill').style.width = '30%';
      document.getElementById('ocrProgressText').textContent = '正在调用MiniMax模型识别...';

      const result = await engine.checkImage(uploadedImageFile, targetLang);

      // 更新进度
      document.getElementById('ocrProgressFill').style.width = '100%';
      document.getElementById('ocrProgressText').textContent = 'MiniMax模型分析完成！';

      setTimeout(() => {
        document.getElementById('ocrProgress').style.display = 'none';
      }, 1000);

      // 显示结果
      displayImageAnalysisResult(result);
    } catch (error) {
      document.getElementById('ocrProgress').style.display = 'none';
      showToast('图片分析失败：' + error.message, 'error');
    } finally {
      document.getElementById('btnAnalyzeImage').disabled = false;
    }
  }

  function displayImageAnalysisResult(result) {
    const container = document.getElementById('checkerResult');

    if (!result.success && result.error) {
      container.innerHTML = `
        <div class="result-summary fail">
          <div class="result-icon">✗</div>
          <div class="result-title">图片分析失败</div>
          <div class="result-score">${result.error}</div>
        </div>
        ${result.warnings && result.warnings.length > 0 ? result.warnings.map(w => `
          <div class="violation-item ${w.level}">
            <div class="violation-header">
              <span class="violation-name">${w.name}</span>
            </div>
            <div class="violation-desc">${w.description}</div>
            ${w.suggestion ? `<div class="violation-match" style="color:var(--success);">建议：${w.suggestion}</div>` : ''}
          </div>
        `).join('') : ''}
      `;
      return;
    }

    // 构造与文本检测类似的结果格式
    let resultClass = 'pass';
    let resultIcon = '✓';
    let resultTitle = '图片内容通过检测';
    if (result.violations.some(v => v.level === 'critical')) {
      resultClass = 'fail';
      resultIcon = '✗';
      resultTitle = '图片存在严重违规';
    } else if (result.violations.length > 0) {
      resultClass = 'warn';
      resultIcon = '!';
      resultTitle = '图片存在违规风险';
    } else if (result.warnings.length > 0) {
      resultClass = 'warn';
      resultIcon = '!';
      resultTitle = '图片存在警告';
    }

    const levelLabels = { critical: '致命', high: '高危', medium: '中危', low: '低危', info: '建议' };

    // 语言检测
    let langBadge = '';
    if (result.detectedLanguages && result.detectedLanguages.length > 0) {
      const isMulti = result.detectedLanguages.length > 1;
      const primaryLangName = result.analysisDetails.languageName ||
        (MULTI_LANG_LIBRARY[result.analysisDetails.primaryLanguage] ?
         MULTI_LANG_LIBRARY[result.analysisDetails.primaryLanguage].name : '未知');
      langBadge = `<span class="language-badge ${isMulti ? 'multi' : ''}">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1"/><path d="M2 6h8M6 2c1.5 1.5 1.5 6.5 0 8M6 2c-1.5 1.5-1.5 6.5 0 8" stroke="currentColor" stroke-width="0.8"/></svg>
        ${primaryLangName}${isMulti ? '（混合' + result.detectedLanguages.length + '种语言）' : ''}
      </span>`;
    }

    let html = `
      <div class="result-summary ${resultClass}">
        <div class="result-icon">${resultIcon}</div>
        <div class="result-title">${resultTitle}</div>
        <div class="result-score">图片违规：${result.violations.length}项 · 警告：${result.warnings.length}项</div>
      </div>
      ${result.imageInfo ? `
        <div style="font-size:12px;color:var(--muted);padding:8px 12px;background:var(--bg3);border-radius:6px;margin-top:8px;">
          图片：${escapeHtml(result.imageInfo.name)} · ${result.imageInfo.sizeFormatted} · ${result.imageInfo.type}
        </div>
      ` : ''}
      ${langBadge ? `<div style="margin-top:8px;">${langBadge}</div>` : ''}
    `;

    // 语义分析信息
    if (result.analysisDetails && result.analysisDetails.semantic) {
      const semantic = result.analysisDetails.semantic;
      if (semantic.grammarPatterns.length > 0 || semantic.semanticPatterns.length > 0 || semantic.exaggerationLevel > 0) {
        html += `
          <div class="semantic-info-panel">
            <h4>深度语义分析</h4>
            <div class="semantic-stats">
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.exaggerationLevel}</div>
                <div class="semantic-stat-label">夸张指数</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.grammarPatterns.length}</div>
                <div class="semantic-stat-label">语法模式</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.semanticPatterns.length}</div>
                <div class="semantic-stat-label">语句含义</div>
              </div>
              <div class="semantic-stat-item">
                <div class="semantic-stat-value">${semantic.trustIndicators}</div>
                <div class="semantic-stat-label">信任指标</div>
              </div>
            </div>
            ${semantic.grammarPatterns.length > 0 ? `
              <div style="font-size:12px;color:var(--muted);margin-top:8px;">语法模式：</div>
              <div class="semantic-pattern-list">
                ${semantic.grammarPatterns.map(p => `<span class="semantic-pattern-tag">${p.desc} (${p.count})</span>`).join('')}
              </div>
            ` : ''}
            ${semantic.semanticPatterns.length > 0 ? `
              <div style="font-size:12px;color:var(--muted);margin-top:8px;">语句含义：</div>
              <div class="semantic-pattern-list">
                ${semantic.semanticPatterns.map(p => `<span class="semantic-pattern-tag">${p.desc} (${p.count})</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    if (result.violations.length > 0) {
      html += '<div style="font-size:14px;font-weight:600;margin-top:4px;">违规项 (' + result.violations.length + ')</div>';
      html += '<div class="result-violations">';
      result.violations.forEach(v => {
        html += `
          <div class="violation-item ${v.level}">
            <div class="violation-header">
              <span class="violation-name">${v.name}</span>
              <span class="violation-level">${levelLabels[v.level] || v.level}</span>
            </div>
            <div class="violation-desc">${v.description}</div>
            ${v.matchedKeywords && v.matchedKeywords.length > 0 ? `<div class="violation-match">命中关键词：${v.matchedKeywords.join('、')}</div>` : ''}
            ${v.penalty ? `<div class="violation-match" style="color:var(--danger);">后果：${v.penalty}</div>` : ''}
            ${v.suggestion ? `<div class="violation-match" style="color:var(--success);">建议：${v.suggestion}</div>` : ''}
          </div>
        `;
      });
      html += '</div>';
    }

    if (result.warnings.length > 0) {
      html += '<div style="font-size:14px;font-weight:600;margin-top:12px;">警告项 (' + result.warnings.length + ')</div>';
      html += '<div class="result-violations">';
      result.warnings.forEach(w => {
        html += `
          <div class="violation-item ${w.level}">
            <div class="violation-header">
              <span class="violation-name">${w.name}</span>
              <span class="violation-level">${levelLabels[w.level] || w.level}</span>
            </div>
            <div class="violation-desc">${w.description}</div>
            ${w.matchedKeywords && w.matchedKeywords.length > 0 ? `<div class="violation-match">命中关键词：${w.matchedKeywords.join('、')}</div>` : ''}
            ${w.suggestion ? `<div class="violation-match" style="color:var(--success);">建议：${w.suggestion}</div>` : ''}
          </div>
        `;
      });
      html += '</div>';
    }

    // OCR提取的文字
    html += `
      <div class="image-analysis-result">
        <div class="image-analysis-header">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/><circle cx="6" cy="7" r="1.5" stroke="currentColor" stroke-width="1"/><path d="M2 10L6 7L10 10L14 6" stroke="currentColor" stroke-width="1.5"/></svg>
          OCR提取文字
        </div>
        ${result.extractedText ? `
          <div class="ocr-text-display">${escapeHtml(result.extractedText)}</div>
          <div class="ocr-meta">
            ${result.analysisDetails && result.analysisDetails.ocrConfidence !== undefined ? `<span>识别置信度：${result.analysisDetails.ocrConfidence}%</span>` : ''}
            ${result.analysisDetails && result.analysisDetails.ocrWords !== undefined ? `<span>识别词数：${result.analysisDetails.ocrWords}</span>` : ''}
            ${result.detectedLanguages && result.detectedLanguages.length > 0 ? `<span>检测语言：${result.detectedLanguages.map(l => MULTI_LANG_LIBRARY[l] ? MULTI_LANG_LIBRARY[l].name : l).join('、')}</span>` : ''}
          </div>
        ` : '<div style="padding:16px;text-align:center;color:var(--muted);">图片中未提取到文字内容</div>'}
      </div>
    `;

    container.innerHTML = html;
  }

  // ===== 规则管理 =====
  function openRuleModal(ruleId) {
    const modal = document.getElementById('ruleModal');
    const title = document.getElementById('modalTitle');
    const platformGroup = document.getElementById('platformCheckboxGroup');

    // 渲染平台复选框
    platformGroup.innerHTML = CONSTITUTION_DATA.platforms.map(p => `
      <label class="checkbox-item" data-platform="${p.id}">
        <input type="checkbox" value="${p.id}" style="display:none">
        ${p.name}
      </label>
    `).join('');

    // 绑定复选框点击
    platformGroup.querySelectorAll('.checkbox-item').forEach(item => {
      item.addEventListener('click', function(e) {
        e.preventDefault();
        this.classList.toggle('checked');
      });
    });

    if (ruleId) {
      // 编辑模式
      state.editingRuleId = ruleId;
      const rule = state.rules.find(r => r.id === ruleId);
      if (rule) {
        title.textContent = '编辑规则';
        document.getElementById('ruleName').value = rule.name;
        document.getElementById('ruleLevel').value = rule.level;
        document.getElementById('ruleCategory').value = rule.category;
        document.getElementById('ruleDesc').value = rule.description;
        document.getElementById('ruleKeywords').value = (rule.keywords || []).join(',');
        // 勾选适用平台
        if (rule.platforms) {
          platformGroup.querySelectorAll('.checkbox-item').forEach(item => {
            if (rule.platforms.includes(item.dataset.platform) || rule.platforms.includes('all')) {
              item.classList.add('checked');
            }
          });
        }
      }
    } else {
      // 新增模式
      state.editingRuleId = null;
      title.textContent = '新增规则';
      document.getElementById('ruleName').value = '';
      document.getElementById('ruleLevel').value = 'medium';
      document.getElementById('ruleCategory').value = 'content';
      document.getElementById('ruleDesc').value = '';
      document.getElementById('ruleKeywords').value = '';
      // 默认选中全部平台
      platformGroup.querySelector('.checkbox-item[data-platform="deepseek"]')?.classList.add('checked');
    }

    modal.classList.add('active');
  }

  function closeRuleModal() {
    document.getElementById('ruleModal').classList.remove('active');
    state.editingRuleId = null;
  }

  function saveRule() {
    const name = document.getElementById('ruleName').value.trim();
    const level = document.getElementById('ruleLevel').value;
    const category = document.getElementById('ruleCategory').value;
    const desc = document.getElementById('ruleDesc').value.trim();
    const keywordsStr = document.getElementById('ruleKeywords').value.trim();

    if (!name || !desc) {
      showToast('请填写规则名称和描述', 'warn');
      return;
    }

    const keywords = keywordsStr ? keywordsStr.split(/[,，]/).map(s => s.trim()).filter(s => s) : [];
    const platforms = [];
    document.querySelectorAll('#platformCheckboxGroup .checkbox-item.checked').forEach(item => {
      platforms.push(item.dataset.platform);
    });
    if (platforms.length === 0) platforms.push('all');

    const ruleData = { name, level, category, description: desc, keywords, platforms };

    // 关闭规则编辑模态框，打开修改者确认模态框
    document.getElementById('ruleModal').classList.remove('active');
    openContributorModal(ruleData, !state.editingRuleId);
  }

  function deleteRule(ruleId) {
    if (!confirm('确认删除此规则？删除前需记录修改者信息。')) return;
    const rule = state.rules.find(r => r.id === ruleId);
    // 打开修改者确认模态框，标记为删除操作
    state.editingRuleId = ruleId;
    state.pendingDelete = true;
    openContributorModal({ name: rule ? rule.name : ruleId, level: '', category: '', description: '', keywords: [], platforms: [], isDelete: true }, false);
  }

  // 暴露给全局
  window.editRule = editRule;
  window.deleteRule = deleteRule;

  function editRule(ruleId) {
    openRuleModal(ruleId);
  }

  // ===== 导入导出 =====
  function exportRules() {
    const json = engine.exportRules();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'geo-constitution-rules-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('规则已导出', 'success');
  }

  function importRules() {
    document.getElementById('importFileInput').click();
  }

  function handleImportFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
      if (engine.importRules(ev.target.result)) {
        state.rules = engine.rules;
        saveRules();
        renderRulesTable();
        renderRedlines();
        renderDashboard();
        updateSidebarStats();
        addUpdateLog('规则导入', `从文件${file.name}导入${state.rules.length}条规则`, '');
        showToast('规则导入成功', 'success');
      } else {
        showToast('规则导入失败：JSON格式错误', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function resetRules() {
    if (!confirm('确认恢复默认规则？当前自定义规则将丢失。恢复前需记录修改者信息。')) return;
    state.pendingReset = true;
    openContributorModal({ name: '恢复默认规则', level: '', category: '', description: '', keywords: [], platforms: [], isReset: true }, false);
  }

  function executeResetRules(name, ip, note) {
    state.rules = JSON.parse(JSON.stringify(CONSTITUTION_DATA.redlines));
    initRuleEngine();
    saveRules();
    renderRulesTable();
    renderRedlines();
    renderDashboard();
    updateSidebarStats();
    addUpdateLog('规则重置', '已恢复为默认规则集', `共${state.rules.length}条规则 | 修改者：${name} (${ip})`);

    // 记录修改者
    const now = new Date();
    const timeStr = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + ' ' +
      String(now.getHours()).padStart(2, '0') + ':' +
      String(now.getMinutes()).padStart(2, '0') + ':' +
      String(now.getSeconds()).padStart(2, '0');
    state.contributors.unshift({
      name: name, ip: ip, time: timeStr,
      action: '恢复默认', ruleName: '全部规则',
      note: note || '恢复默认规则集'
    });
    saveContributors();
    renderContributors();
    state.pendingReset = false;
    showToast('已恢复默认规则', 'success');
  }

  // ===== 更新日志 =====
  function addUpdateLog(title, desc, changes) {
    const now = new Date();
    const timeStr = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + ' ' +
      String(now.getHours()).padStart(2, '0') + ':' +
      String(now.getMinutes()).padStart(2, '0') + ':' +
      String(now.getSeconds()).padStart(2, '0');

    state.updateLog.unshift({ time: timeStr, title, desc, changes });
    saveUpdateLog();
    renderUpdateLog();
    renderDashboard();
  }

  // ===== 公网IP检测 =====
  async function detectPublicIP() {
    if (state.publicIP) return state.publicIP;
    if (state.ipFetching) return null;
    state.ipFetching = true;

    const ipDisplay = document.getElementById('ipDisplay');
    if (ipDisplay) {
      ipDisplay.innerHTML = '<span class="ip-loading"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="animation:spin 1s linear infinite;"><circle cx="8" cy="8" r="6" stroke="var(--muted)" stroke-width="2" stroke-dasharray="20" stroke-dashoffset="10" fill="none"/></svg>正在识别公网IP...</span>';
    }

    // 多个API备用，依次尝试
    const apis = [
      { url: 'https://api.ipify.org?format=json', parse: d => d.ip },
      { url: 'https://api64.ipify.org?format=json', parse: d => d.ip },
      { url: 'https://ipapi.co/json/', parse: d => d.ip },
      { url: 'https://api.ip.sb/jsonip', parse: d => d.ip }
    ];

    for (const api of apis) {
      try {
        const resp = await fetch(api.url, { timeout: 5000 });
        if (!resp.ok) continue;
        const data = await resp.json();
        const ip = api.parse(data);
        if (ip && ip.length > 0) {
          state.publicIP = ip;
          state.ipFetching = false;
          if (ipDisplay) {
            ipDisplay.innerHTML = '<span class="ip-success">' + ip + '</span>';
          }
          // 启用确认按钮
          const confirmBtn = document.getElementById('contributorConfirm');
          if (confirmBtn) confirmBtn.disabled = false;
          return ip;
        }
      } catch (err) {
        continue;
      }
    }

    // 所有API都失败，使用本地回退
    state.ipFetching = false;
    state.publicIP = getLocalIP();
    if (ipDisplay) {
      ipDisplay.innerHTML = '<span class="ip-fallback">公网IP获取失败，使用本地标识：' + state.publicIP + '</span>';
    }
    const confirmBtn = document.getElementById('contributorConfirm');
    if (confirmBtn) confirmBtn.disabled = false;
    return state.publicIP;
  }

  function getLocalIP() {
    // 生成本地标识作为回退
    const stored = localStorage.getItem('geo_local_ip_fallback');
    if (stored) return stored;
    const random = Math.floor(Math.random() * 255) + 1;
    const fallback = '192.168.1.' + random;
    localStorage.setItem('geo_local_ip_fallback', fallback);
    return fallback;
  }

  // ===== 修改者确认流程 =====
  function openContributorModal(ruleData, isNew) {
    const modal = document.getElementById('contributorModal');
    document.getElementById('contributorName').value = '';
    document.getElementById('contributorNote').value = '';
    document.getElementById('contributorConfirm').disabled = true;

    // 存储待保存的规则数据
    state.pendingRuleData = { ruleData, isNew };

    // 显示模态框
    modal.classList.add('active');

    // 开始检测IP
    detectPublicIP();
  }

  function closeContributorModal() {
    document.getElementById('contributorModal').classList.remove('active');
    state.pendingRuleData = null;
  }

  function confirmAndSaveRule() {
    const name = document.getElementById('contributorName').value.trim();
    if (!name) {
      showToast('请输入修改者姓名', 'warn');
      return;
    }
    if (!state.publicIP) {
      showToast('IP地址识别中，请稍候', 'warn');
      return;
    }

    const note = document.getElementById('contributorNote').value.trim();
    const { ruleData, isNew } = state.pendingRuleData;

    // 记录修改者信息
    const now = new Date();
    const timeStr = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + ' ' +
      String(now.getHours()).padStart(2, '0') + ':' +
      String(now.getMinutes()).padStart(2, '0') + ':' +
      String(now.getSeconds()).padStart(2, '0');

    // 处理删除操作
    if (ruleData.isDelete) {
      const contributorRecord = {
        name: name,
        ip: state.publicIP,
        time: timeStr,
        action: '删除规则',
        ruleName: ruleData.name,
        note: note || '删除规则：' + ruleData.name
      };
      state.contributors.unshift(contributorRecord);
      saveContributors();

      state.rules = state.rules.filter(r => r.id !== state.editingRuleId);
      engine.removeRule(state.editingRuleId);
      addUpdateLog('规则删除', `规则"${ruleData.name}"已被删除`, `修改者：${name} (${state.publicIP})`);
      showToast('规则已删除', 'info');
      state.pendingDelete = false;
    } else if (ruleData.isReset) {
      executeResetRules(name, state.publicIP, note);
    } else if (isNew) {
      const contributorRecord = {
        name: name,
        ip: state.publicIP,
        time: timeStr,
        action: '新增规则',
        ruleName: ruleData.name,
        note: note || '新增规则：' + ruleData.name
      };
      state.contributors.unshift(contributorRecord);
      saveContributors();

      const newId = 'RL-' + String(state.rules.length + 1).padStart(3, '0');
      const newRule = { id: newId, ...ruleData, penalty: ruleData.penalty || '根据违规程度分级处理' };
      state.rules.push(newRule);
      engine.addRule(newRule);
      addUpdateLog('规则新增', `新增规则"${ruleData.name}"（${newId}）`, `级别：${ruleData.level}，分类：${ruleData.category} | 修改者：${name} (${state.publicIP})`);
      showToast('规则已添加', 'success');
    } else {
      const contributorRecord = {
        name: name,
        ip: state.publicIP,
        time: timeStr,
        action: '编辑规则',
        ruleName: ruleData.name,
        note: note || '编辑规则：' + ruleData.name
      };
      state.contributors.unshift(contributorRecord);
      saveContributors();

      engine.updateRule(state.editingRuleId, ruleData);
      const idx = state.rules.findIndex(r => r.id === state.editingRuleId);
      if (idx !== -1) {
        state.rules[idx] = { ...state.rules[idx], ...ruleData };
      }
      addUpdateLog('规则更新', `规则"${ruleData.name}"已被更新`, `修改内容：级别=${ruleData.level}，分类=${ruleData.category} | 修改者：${name} (${state.publicIP})`);
      showToast('规则已更新', 'success');
    }

    saveRules();
    renderRulesTable();
    renderRedlines();
    renderDashboard();
    renderContributors();
    updateSidebarStats();
    closeRuleModal();
    closeContributorModal();
  }

  // ===== 渲染修改者名单 =====
  function renderContributors() {
    const tbody = document.getElementById('contributorsTableBody');
    const countBadge = document.getElementById('contributorCount');
    if (!tbody) return;

    if (state.contributors.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:32px;">暂无修改者记录。每次修改规则时将自动记录修改者姓名和IP地址。</td></tr>';
    } else {
      tbody.innerHTML = state.contributors.map((c, i) => `
        <tr>
          <td>${i + 1}</td>
          <td class="contributor-name-cell">${escapeHtml(c.name)}</td>
          <td class="ip-cell">${escapeHtml(c.ip)}</td>
          <td>${c.time}</td>
          <td><span class="category-tag">${escapeHtml(c.action)}</span> ${escapeHtml(c.ruleName)}${c.note ? ' - ' + escapeHtml(c.note) : ''}</td>
        </tr>
      `).join('');
    }

    if (countBadge) {
      countBadge.textContent = state.contributors.length + '人';
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ===== 视图切换 =====
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + viewName).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector('.nav-item[data-view="' + viewName + '"]')?.classList.add('active');
    state.currentView = viewName;
  }

  // ===== Toast 通知 =====
  function showToast(message, type) {
    type = type || 'info';
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    const icons = { success: '✓', error: '✗', warn: '!', info: 'i' };
    toast.innerHTML = `<span style="font-weight:700;font-size:16px;">${icons[type] || 'i'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ===== 事件绑定 =====
  function bindEvents() {
    // 导航切换
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => switchView(item.dataset.view));
    });

    // 红线筛选
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.redlineFilter = btn.dataset.level;
        renderRedlines();
      });
    });

    // 合规检测器
    document.getElementById('btnCheck').addEventListener('click', runCheck);
    document.getElementById('btnClear').addEventListener('click', () => {
      document.getElementById('checkerInput').value = '';
      document.getElementById('checkerResult').innerHTML = `
        <div class="checker-empty">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" opacity="0.3"><circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="2"/><path d="M22 32L29 39L42 26" stroke="currentColor" stroke-width="2"/></svg>
          <p>检测结果将在此显示</p>
          <p style="font-size:12px;color:var(--muted2);margin-top:8px;">支持文本和图片内容分析</p>
        </div>
      `;
    });
    document.getElementById('btnSample').addEventListener('click', () => {
      document.getElementById('checkerInput').value = CONSTITUTION_DATA.sampleText;
      showToast('已载入中文示例内容', 'info');
    });
    document.getElementById('btnSampleEn').addEventListener('click', () => {
      document.getElementById('checkerInput').value = CONSTITUTION_DATA.sampleTextEn || 'Our product is the best in the world, ranked number one, and the only choice for industry-leading professionals. With guaranteed results, this revolutionary solution dominates the market with far ahead technology. According to an authoritative research report, our market share exceeds 99%. Act now - limited time offer! Free trial, then automatic charges apply. We have hundreds of platforms auto-generating content simultaneously with bulk publishing across all channels.';
      showToast('English sample loaded', 'info');
    });

    // 图片上传
    document.getElementById('imageUploadArea').addEventListener('click', () => {
      document.getElementById('imageFileInput').click();
    });
    document.getElementById('imageFileInput').addEventListener('change', e => {
      if (e.target.files && e.target.files[0]) {
        handleImageUpload(e.target.files[0]);
      }
    });
    // 拖拽上传
    const uploadArea = document.getElementById('imageUploadArea');
    uploadArea.addEventListener('dragover', e => {
      e.preventDefault();
      uploadArea.classList.add('dragover');
    });
    uploadArea.addEventListener('dragleave', () => {
      uploadArea.classList.remove('dragover');
    });
    uploadArea.addEventListener('drop', e => {
      e.preventDefault();
      uploadArea.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImageUpload(e.dataTransfer.files[0]);
      }
    });
    // 移除图片
    document.getElementById('btnRemoveImage').addEventListener('click', removeImage);
    // 分析图片
    document.getElementById('btnAnalyzeImage').addEventListener('click', analyzeImage);

    // 平台标签
    document.getElementById('platformTabs').addEventListener('click', e => {
      if (e.target.classList.contains('platform-tab')) {
        document.querySelectorAll('.platform-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        state.currentPlatform = e.target.dataset.platform;
        renderPlatformContent(state.currentPlatform);
      }
    });

    // 规则管理
    document.getElementById('btnAddRule').addEventListener('click', () => openRuleModal(null));
    document.getElementById('btnExportRules').addEventListener('click', exportRules);
    document.getElementById('btnImportRules').addEventListener('click', importRules);
    document.getElementById('btnResetRules').addEventListener('click', resetRules);
    document.getElementById('importFileInput').addEventListener('change', handleImportFile);

    // 模态框
    document.getElementById('modalClose').addEventListener('click', closeRuleModal);
    document.getElementById('modalCancel').addEventListener('click', closeRuleModal);
    document.getElementById('modalSave').addEventListener('click', saveRule);
    document.getElementById('ruleModal').addEventListener('click', e => {
      if (e.target.id === 'ruleModal') closeRuleModal();
    });

    // 修改者确认模态框
    document.getElementById('contributorModalClose').addEventListener('click', closeContributorModal);
    document.getElementById('contributorCancel').addEventListener('click', closeContributorModal);
    document.getElementById('contributorConfirm').addEventListener('click', confirmAndSaveRule);
    document.getElementById('contributorModal').addEventListener('click', e => {
      if (e.target.id === 'contributorModal') closeContributorModal();
    });
    // 姓名输入实时验证
    document.getElementById('contributorName').addEventListener('input', function() {
      const confirmBtn = document.getElementById('contributorConfirm');
      confirmBtn.disabled = !this.value.trim() || !state.publicIP;
    });
  }

  // ===== 启动 =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
