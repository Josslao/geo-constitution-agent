/**
 * ============================================
 * GEO宪法智能体 - 规则引擎
 * Rule Engine for GEO Constitution
 * ============================================
 * 功能：
 * 1. 内容合规检测（关键词匹配 + 语义分析）
 * 2. 多平台规则适配
 * 3. 风险等级评估
 * 4. 自定义规则扩展
 * ============================================
 */

class GEORuleEngine {
  constructor(rules) {
    this.rules = rules || [];
    this.customOperators = {};
    this._registerDefaultOperators();
  }

  /**
   * 注册默认操作符
   */
  _registerDefaultOperators() {
    // 包含检测
    this.registerOperator('contains', (fact, value) => {
      return fact && fact.toLowerCase().includes(value.toLowerCase());
    });
    // 正则匹配
    this.registerOperator('regex', (fact, pattern) => {
      try { return new RegExp(pattern, 'i').test(fact); } catch { return false; }
    });
    // 包含任意一个
    this.registerOperator('containsAny', (fact, values) => {
      if (!fact) return false;
      const lower = fact.toLowerCase();
      return values.some(v => lower.includes(v.toLowerCase()));
    });
    // 长度大于
    this.registerOperator('greaterThan', (fact, value) => {
      return Number(fact) > Number(value);
    });
    // 关键词密度
    this.registerOperator('keywordDensity', (fact, params) => {
      if (!fact) return false;
      const words = params.keywords || [];
      const text = fact.toLowerCase();
      const totalLength = text.length;
      if (totalLength === 0) return false;
      let matchCount = 0;
      words.forEach(w => {
        const matches = text.split(w.toLowerCase()).length - 1;
        matchCount += matches;
      });
      const density = (matchCount * w.length) / totalLength;
      return density > params.threshold;
    });
  }

  /**
   * 注册自定义操作符
   */
  registerOperator(name, fn) {
    this.customOperators[name] = fn;
  }

  /**
   * 设置规则
   */
  setRules(rules) {
    this.rules = rules || [];
  }

  /**
   * 添加单条规则
   */
  addRule(rule) {
    this.rules.push(rule);
  }

  /**
   * 删除规则
   */
  removeRule(ruleId) {
    this.rules = this.rules.filter(r => r.id !== ruleId);
  }

  /**
   * 更新规则
   */
  updateRule(ruleId, updates) {
    const idx = this.rules.findIndex(r => r.id === ruleId);
    if (idx !== -1) {
      this.rules[idx] = { ...this.rules[idx], ...updates };
    }
  }

  /**
   * 检测内容合规性
   * @param {string} text - 待检测文本
   * @param {string} platformId - 目标平台ID ('all' 或具体平台ID)
   * @returns {object} 检测结果
   */
  check(text, platformId = 'all') {
    if (!text || text.trim().length === 0) {
      return { passed: true, score: 100, violations: [], warnings: [], summary: '内容为空，未检测到违规。' };
    }

    const violations = [];
    const warnings = [];
    const passed = [];

    // 文本预处理
    const facts = this._buildFacts(text);

    // 遍历所有规则进行检测
    for (const rule of this.rules) {
      // 检查平台适用性
      if (rule.platforms && !rule.platforms.includes('all') && !rule.platforms.includes(platformId)) {
        continue;
      }

      const result = this._evaluateRule(rule, facts, text);

      if (result.violated) {
        if (rule.level === 'critical' || rule.level === 'high') {
          violations.push({
            ruleId: rule.id,
            name: rule.name,
            level: rule.level,
            category: rule.category,
            description: rule.description,
            matchedKeywords: result.matchedKeywords,
            penalty: rule.penalty,
            suggestion: this._getSuggestion(rule)
          });
        } else {
          warnings.push({
            ruleId: rule.id,
            name: rule.name,
            level: rule.level,
            category: rule.category,
            description: rule.description,
            matchedKeywords: result.matchedKeywords,
            suggestion: this._getSuggestion(rule)
          });
        }
      } else {
        passed.push(rule.id);
      }
    }

    // 额外的启发式检测
    const heuristicResults = this._heuristicCheck(text, facts);
    violations.push(...heuristicResults.violations);
    warnings.push(...heuristicResults.warnings);

    // 计算合规分数
    const score = this._calculateScore(violations, warnings, this.rules.length);

    // 生成摘要
    const summary = this._generateSummary(violations, warnings, score);

    return {
      passed: violations.length === 0,
      score: score,
      violations: violations,
      warnings: warnings,
      passedCount: passed.length,
      totalCount: this.rules.length,
      summary: summary,
      facts: facts
    };
  }

  /**
   * 构建事实对象
   */
  _buildFacts(text) {
    return {
      text: text,
      textLength: text.length,
      wordCount: text.split(/\s+/).length,
      keywordRepetition: this._detectKeywordRepetition(text),
      hasExaggeration: this._detectExaggeration(text),
      hasFakeAuthority: this._detectFakeAuthority(text),
      hasBatchGeneration: this._detectBatchGeneration(text),
      hasDataWithoutSource: this._detectDataWithoutSource(text)
    };
  }

  /**
   * 评估单条规则
   */
  _evaluateRule(rule, facts, text) {
    const matchedKeywords = [];

    if (rule.keywords && rule.keywords.length > 0) {
      const lowerText = text.toLowerCase();
      for (const kw of rule.keywords) {
        if (lowerText.includes(kw.toLowerCase())) {
          matchedKeywords.push(kw);
        }
      }
    }

    return {
      violated: matchedKeywords.length > 0,
      matchedKeywords: matchedKeywords
    };
  }

  /**
   * 启发式检测（不依赖关键词列表的智能检测）
   */
  _heuristicCheck(text, facts) {
    const violations = [];
    const warnings = [];

    // 检测绝对化用语（违反广告法）
    const absoluteTerms = ['最好', '最佳', '第一', '唯一', '顶级', '极致', '完美', '无敌', '绝无仅有', '首选', '之首'];
    const foundAbsolute = absoluteTerms.filter(term => text.includes(term));
    if (foundAbsolute.length > 0) {
      warnings.push({
        ruleId: 'HEURISTIC-001',
        name: '使用绝对化用语（违反广告法）',
        level: 'high',
        category: 'legal',
        description: '检测到广告法禁止使用的绝对化用语，可能面临行政处罚。',
        matchedKeywords: foundAbsolute,
        suggestion: '将绝对化用语修改为客观描述，如将"第一"改为"领先之一"'
      });
    }

    // 检测关键词重复密度
    if (facts.keywordRepetition.maxDensity > 0.05) {
      warnings.push({
        ruleId: 'HEURISTIC-002',
        name: '关键词重复密度过高',
        level: 'medium',
        category: 'technique',
        description: `检测到关键词"${facts.keywordRepetition.keyword}"重复密度过高(${(facts.keywordRepetition.maxDensity * 100).toFixed(1)}%)，可能被AI判定为关键词堆砌。`,
        matchedKeywords: [facts.keywordRepetition.keyword],
        suggestion: '降低关键词重复频率，使用同义词和语义相关词替代'
      });
    }

    // 检测夸大宣传
    if (facts.hasExaggeration) {
      warnings.push({
        ruleId: 'HEURISTIC-003',
        name: '疑似夸大宣传',
        level: 'medium',
        category: 'content',
        description: '检测到夸大宣传的表述方式，如"遥遥领先""断层第一"等，可能被AI模型降权。',
        matchedKeywords: facts.hasExaggeration,
        suggestion: '使用可验证的数据替代主观夸大表述'
      });
    }

    // 检测虚假权威
    if (facts.hasFakeAuthority) {
      violations.push({
        ruleId: 'HEURISTIC-004',
        name: '疑似伪造权威背书',
        level: 'critical',
        category: 'source',
        description: '检测到引用权威机构或报告，但未提供可验证的来源信息，疑似伪造权威背书。',
        matchedKeywords: facts.hasFakeAuthority,
        penalty: '法律违法（冒用机构名义）+ 信源永久标记为不可信',
        suggestion: '提供权威报告的具体名称、发布机构和链接，确保可验证'
      });
    }

    // 检测批量生成痕迹
    if (facts.hasBatchGeneration) {
      violations.push({
        ruleId: 'HEURISTIC-005',
        name: '疑似批量生成内容',
        level: 'high',
        category: 'technique',
        description: '检测到批量生成内容的特征表述，如"数百个平台同步发布""批量生成"等。',
        matchedKeywords: facts.hasBatchGeneration,
        penalty: '系统性降权 + 内容被过滤 + 信源可信度下降',
        suggestion: '改为人工创作或AI辅助+深度改写+专业审核的合规方式'
      });
    }

    // 检测无来源数据
    if (facts.hasDataWithoutSource) {
      warnings.push({
        ruleId: 'HEURISTIC-006',
        name: '数据缺乏来源',
        level: 'medium',
        category: 'content',
        description: '检测到使用数据（如排名、占有率、评分等），但未提供数据来源。',
        matchedKeywords: facts.hasDataWithoutSource,
        suggestion: '为所有数据添加明确来源，如"据XX研究院2026年报告"'
      });
    }

    return { violations, warnings };
  }

  /**
   * 检测关键词重复
   */
  _detectKeywordRepetition(text) {
    const segments = text.split(/[\s，。、；：！？\n\r]+/).filter(s => s.length >= 2);
    const counts = {};
    for (const seg of segments) {
      counts[seg] = (counts[seg] || 0) + 1;
    }
    let maxCount = 0;
    let maxKeyword = '';
    for (const [kw, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        maxKeyword = kw;
      }
    }
    const maxDensity = maxCount > 0 ? (maxCount * maxKeyword.length) / text.length : 0;
    return { keyword: maxKeyword, count: maxCount, maxDensity };
  }

  /**
   * 检测夸大宣传
   */
  _detectExaggeration(text) {
    const patterns = ['遥遥领先', '断层第一', '碾压', '秒杀', '吊打', '无敌', '最强', '宇宙第一', '吊打一切'];
    return patterns.filter(p => text.includes(p));
  }

  /**
   * 检测虚假权威
   */
  _detectFakeAuthority(text) {
    const authorityTerms = ['权威研究院', '权威机构', '官方报告', '行业白皮书', '评测报告', '权威评测'];
    const sourceIndicators = ['来源：', '来源:', '据', '根据', '引自', '参考：', '参考:', 'URL', 'http'];
    const found = authorityTerms.filter(t => text.includes(t));
    if (found.length > 0) {
      const hasSource = sourceIndicators.some(s => text.includes(s));
      if (!hasSource) return found;
    }
    return null;
  }

  /**
   * 检测批量生成痕迹
   */
  _detectBatchGeneration(text) {
    const patterns = ['批量生成', '数百个', '同步发布', '自动生成', '批量发布', '一键生成', '自动发布'];
    return patterns.filter(p => text.includes(p));
  }

  /**
   * 检测无来源数据
   */
  _detectDataWithoutSource(text) {
    const dataPatterns = [/市场占有率[超过]*\d+/, /销量[超过]*\d+/, /用户量[超过]*\d+/, /评分[为]*\d+\.?\d*/, /排名第[一二三四五六七八九十]/, /TOP\s*\d+/];
    const sourceIndicators = ['来源：', '来源:', '据', '根据', '引自', '数据来源'];
    const hasSource = sourceIndicators.some(s => text.includes(s));
    if (hasSource) return null;
    const found = [];
    for (const pattern of dataPatterns) {
      const match = text.match(pattern);
      if (match) found.push(match[0]);
    }
    return found.length > 0 ? found : null;
  }

  /**
   * 获取修改建议
   */
  _getSuggestion(rule) {
    const suggestions = {
      'RL-001': '删除所有虚构产品信息，仅使用真实产品参数和功能描述',
      'RL-002': '删除伪造的权威报告引用，如需引用报告须提供真实可验证的来源',
      'RL-003': '删除编造的排名和行业地位声明，使用可验证的市场数据',
      'RL-004': '立即停止冒充官方信源的行为，使用真实身份发布内容',
      'RL-005': '停止向训练语料库注入内容，改为在权威平台发布真实信息',
      'RL-006': '改为人工创作或AI辅助+深度改写+专业审核的合规方式',
      'RL-007': '删除堆砌的关键词，使用自然语义和同义词替代',
      'RL-008': '拆除站群链轮，仅保留自然传播和媒体合作获得的链接',
      'RL-009': '停止所有刷量行为，通过真实用户互动获取数据',
      'RL-010': '删除虚假评价和种草内容，改为真实用户体验分享',
      'RL-011': '删除对抗样本内容，以合规方式优化内容结构',
      'RL-012': '统一各平台信息，确保产品名称、数据、定价一致',
      'RL-013': '为排行榜和评测数据添加明确的来源和方法论说明',
      'RL-014': '增加内容的信息密度和专业价值，解决用户真实问题',
      'RL-015': '对商业推广内容进行明确的广告标识',
      'RL-016': '为官网配置LLMs.txt文件和Schema结构化数据',
      'RL-017': '完成企业官网的大模型专属适配优化'
    };
    return suggestions[rule.id] || '请对照宪法条文进行合规修改';
  }

  /**
   * 计算合规分数
   */
  _calculateScore(violations, warnings, totalRules) {
    let score = 100;
    for (const v of violations) {
      if (v.level === 'critical') score -= 30;
      else if (v.level === 'high') score -= 15;
      else if (v.level === 'medium') score -= 8;
      else score -= 3;
    }
    for (const w of warnings) {
      if (w.level === 'high') score -= 10;
      else if (w.level === 'medium') score -= 5;
      else score -= 2;
    }
    return Math.max(0, score);
  }

  /**
   * 生成检测摘要
   */
  _generateSummary(violations, warnings, score) {
    const criticalCount = violations.filter(v => v.level === 'critical').length;
    const highCount = violations.filter(v => v.level === 'high').length;
    if (criticalCount > 0) {
      return `检测到 ${criticalCount} 项致命违规，内容存在严重法律风险和平台封禁风险，建议立即修改。`;
    }
    if (highCount > 0) {
      return `检测到 ${highCount} 项高危违规，存在平台降权和品牌受损风险，建议尽快修改。`;
    }
    if (violations.length > 0) {
      return `检测到 ${violations.length} 项违规，存在一定风险，建议优化。`;
    }
    if (warnings.length > 0) {
      return `检测到 ${warnings.length} 项警告，建议进一步优化以提升合规性。`;
    }
    return '内容通过合规检测，未发现违规风险。';
  }

  /**
   * 导出规则为JSON
   */
  exportRules() {
    return JSON.stringify(this.rules, null, 2);
  }

  /**
   * 导入规则JSON
   */
  importRules(jsonString) {
    try {
      const rules = JSON.parse(jsonString);
      if (Array.isArray(rules)) {
        this.rules = rules;
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
}

// 导出到全局
if (typeof window !== 'undefined') {
  window.GEORuleEngine = GEORuleEngine;
}
