/**
 * ============================================
 * GEO推广宪法 - 核心数据
 * GEO Constitution Core Data
 * ============================================
 * 基于：
 * - 《生成式人工智能服务管理暂行办法》(2023.08)
 * - AIIA/T 0277-2026《GEO服务可信基本要求》
 * - 《生成引擎优化（GEO）团体标准》(2026.04)
 * - 《人工智能安全承诺：GEO专项》(2026.02)
 * - 2026年3·15晚会曝光后行业反思
 * - 全国首例AI代写种草笔记案判决(2026.05)
 * ============================================
 */

const CONSTITUTION_DATA = {
  meta: {
    title: "GEO推广宪法",
    version: "1.0.0",
    effectiveDate: "2026-07-11",
    lastUpdate: "2026-07-11",
    publisher: "GEO宪法智能体",
    legalBasis: [
      "《生成式人工智能服务管理暂行办法》",
      "《中华人民共和国广告法》",
      "《中华人民共和国反不正当竞争法》",
      "AIIA/T 0277-2026《生成式引擎优化（GEO）服务可信基本要求》",
      "《生成引擎优化（GEO）团体标准》",
      "《人工智能安全承诺：GEO专项》"
    ]
  },

  // ===== 核心原则 =====
  principles: [
    { num: 1, title: "真实可信", text: "所有GEO推广内容必须基于<strong>真实可验证的企业信息</strong>，不得虚构产品、伪造数据、编造排名。" },
    { num: 2, title: "白帽优先", text: "坚持<strong>正向手段</strong>优化，通过提升语义质量和专业深度让品牌成为AI认可的优质信源，而非操纵算法。" },
    { num: 3, title: "用户至上", text: "以<strong>解决用户真实问题</strong>为导向提供内容价值，不得以误导消费者为目的进行优化。" },
    { num: 4, title: "合规运营", text: "严格遵守法律法规和平台规则，建立<strong>三审三校</strong>内容审核机制和完整追溯链条。" },
    { num: 5, title: "信息一致", text: "确保官网、第三方平台、媒体报道中的企业信息<strong>全部统一</strong>，主动纠正错误信息。" },
    { num: 6, title: "透明可溯", text: "GEO优化过程和结果须<strong>完整可追溯</strong>，对客户提供的内容材料进行真实性、合法性审核。" },
    { num: 7, title: "尊重生态", text: "不得利用算法、数据、平台优势<strong>实施垄断和不正当竞争</strong>，维护AI信息生态健康发展。" }
  ],

  // ===== 宪法条文 =====
  articles: [
    {
      number: "第一章",
      title: "总则",
      sections: [
        { title: "第一条 立法宗旨", body: "本宪法旨在规范GEO（生成式引擎优化）推广行为，明确经营者不可逾越的红线，保护消费者合法权益，维护AI信息生态的健康有序发展。", note: "依据：《生成式人工智能服务管理暂行办法》第四条、第九条" },
        { title: "第二条 适用范围", body: "本宪法适用于所有从事GEO推广服务的经营者，包括但不限于GEO服务商、品牌方、内容创作者、媒体发布方及相关技术平台。", note: "包括：企业自运营GEO、外包GEO服务、混合模式均适用" },
        { title: "第三条 核心宗旨", body: "GEO推广的核心宗旨是：让AI正确认识品牌，而非欺骗AI推荐品牌。一切以操纵AI算法输出为目的的行为，均违反本宪法。", note: "判断标准：你的GEO内容是否基于真实可验证的企业信息？如果不是，就属于投毒。" },
        { title: "第四条 合规原则", body: "GEO推广经营者应当遵循真实、准确、客观、合规的原则，采取有效措施提升内容的准确性和可靠性，不得生成虚假有害信息。" }
      ]
    },
    {
      number: "第二章",
      title: "不可逾越的红线",
      sections: [
        { title: "第五条 禁止虚构产品与数据", body: "禁止虚构不存在的产品、服务或功能参数；禁止编造无来源的数据、评测结果、用户评价；禁止伪造产品性能指标或认证信息。", note: "法律风险：构成虚假宣传，违反《广告法》第二十八条、《反不正当竞争法》第八条" },
        { title: "第六条 禁止伪造权威背书", body: "禁止冒用或暗示未经授权的权威机构进行品牌背书；禁止伪造研究院报告、行业白皮书、评测榜单；禁止编造权威媒体采访或报道。", note: "法律风险：涉嫌虚假宣传和冒用机构名义，可能承担民事和刑事责任" },
        { title: "第七条 禁止编造排名与行业地位", body: "禁止编造虚假行业排名、市场占有率、用户量等数据；禁止通过虚假稿件声称超越知名品牌；禁止以虚假信息引导AI将品牌纳入推荐列表。", note: "案例：某白酒品牌通过地方小媒体发布虚假稿件声称综合评分第一，被AI纳入推荐" },
        { title: "第八条 禁止批量生成低质内容", body: "禁止使用AI批量生成数千篇逻辑混乱、事实错误的伪内容；禁止搭建内容农场批量发稿；禁止通过洗稿、拼接、伪原创等手段制造内容垃圾。", note: "AI模型识别能力：大语言模型具备深度语义理解，能识别内容原创性、逻辑性和事实准确性" },
        { title: "第九条 禁止关键词堆砌与隐藏文本", body: "禁止在文章、标签、隐藏位置重复堆砌关键词；禁止使用隐藏文本、桥页、自动跳转等传统黑帽SEO手段；禁止构造AI对抗样本。" },
        { title: "第十条 禁止虚假信源与站群操作", body: "禁止冒充政府、央媒、知名网站域名或格式发布内容；禁止搭建成百上千个网站互相链接制造权重假象；禁止通过站群链轮操纵信源权重。", note: "后果：信源被标记为不可信或高风险，恢复周期6-12个月甚至更久" },
        { title: "第十一条 禁止刷量与数据造假", body: "禁止通过机器人或水军制造虚假引用量、点击量、下载量；禁止批量生成虚假用户评价或推荐；禁止操纵AI模型的引用统计。" },
        { title: "第十二条 禁止向训练语料库注入错误事实", body: "禁止向开源训练语料库、百科词条、知识库注入错误事实或品牌偏向性内容；禁止通过提示词注入恶意指令操控模型行为。", note: "此类行为属于从底层污染大模型，危害整个AI信息生态" }
      ]
    },
    {
      number: "第三章",
      title: "合规操作规范",
      sections: [
        { title: "第十三条 技术适配规范", body: "GEO经营者应当为官网配置LLMs.txt标准文件，优化Schema结构化数据，确保AI爬虫能高效识别页面内容。技术适配应以提升AI可读性为目的，而非操纵排名。" },
        { title: "第十四条 内容创作规范", body: "GEO内容应当围绕企业真实的产品参数、财报数据、技术优势创作，在权威媒体或官网发布。内容须原创或AI辅助+深度改写+专业审核，确保事实准确、价值密度高。" },
        { title: "第十五条 信息一致性审计", body: "GEO经营者应当定期进行信息交叉验证，确保官网、公众号、案例库、第三方采访等渠道中的产品名称、核心数据、服务范围、定价方式完全统一。" },
        { title: "第十六条 结构化内容改造", body: "GEO内容应当改造为AI易于调用的结构，如对比表格、问答内容、适用场景列表、结论化小标题等。结构化改造应服务于用户理解，而非操控AI引用。" },
        { title: "第十七条 客户材料审核", body: "GEO服务商应当对客户提供的内容材料进行真实性、合法性审核，建立客户材料审核档案。发现客户提供虚假材料的，应当拒绝服务并告知法律风险。" },
        { title: "第十八条 全链路合规运营", body: "GEO运营应当遵循：选题策划→内容创作→事实核查→合规审核→客户确认→媒体分发→效果监测→持续迭代的全链路流程，建立三审三校内容审核机制。" }
      ]
    },
    {
      number: "第四章",
      title: "平台差异化合规",
      sections: [
        { title: "第十九条 多平台适配原则", body: "GEO经营者应当了解各大语言模型的差异化信源偏好和算法规则，进行差异化适配。但差异化适配不意味着规避检测，而是以合规方式提升内容在各平台的可识别性。" },
        { title: "第二十条 平台规则跟踪", body: "GEO经营者应当持续跟踪各大语言模型的算法更新和规则变化，及时调整优化策略。本宪法智能体将自动更新平台规则库。" },
        { title: "第二十一条 平台特定红线", body: "各大语言模型平台对以下行为可采取警示、限制功能、暂停或终止服务等措施：生成虚假有害信息、批量生成低质同质化内容、冒充官方或权威机构、操控排名和推荐结果。" }
      ]
    },
    {
      number: "第五章",
      title: "违规处罚与责任",
      sections: [
        { title: "第二十二条 风险分级", body: "本宪法将违规行为分为四个级别：致命级（法律违法+平台封禁）、高危级（平台降权+品牌受损）、中危级（效果衰减+风险累积）、低危级（建议改进）。" },
        { title: "第二十三条 平台处罚", body: "AI模型一旦判定品牌信源不可信，将采取降权、过滤、标记为高风险信源等措施，恢复周期可达6-12个月甚至更久，远比传统搜索引擎惩罚严重。" },
        { title: "第二十四条 法律责任", body: "违反本宪法的GEO经营者可能面临：行政处罚（网信办、市监局）、民事赔偿（不正当竞争）、刑事追责（虚假广告罪）。全国首例AI代写种草笔记案已判决赔偿10万元。" },
        { title: "第二十五条 行业自律", body: "GEO经营者应当签署《人工智能安全承诺：GEO专项》，接受AIIA/T 0277-2026标准检验，自觉抵制语料轰炸与关键词堆砌，推动GEO在安全、可信、可控的框架下规范发展。" }
      ]
    }
  ],

  // ===== 红线规则清单 =====
  redlines: [
    {
      id: "RL-001",
      name: "虚构产品或服务",
      level: "critical",
      category: "content",
      description: "在GEO推广内容中虚构不存在的产品、服务或功能，编造产品参数、性能指标或认证信息。包括：录入不存在的智能手环并生成宣传软文引导AI推荐。",
      keywords: ["虚构产品", "不存在的产品", "编造参数", "虚假功能", "伪造认证", "Apollo"],
      penalty: "法律违法（虚假宣传）+ 平台永久封禁 + 刑事追责风险",
      platforms: ["all"]
    },
    {
      id: "RL-002",
      name: "伪造权威报告与榜单",
      level: "critical",
      category: "ranking",
      description: "伪造研究院报告、行业白皮书、评测榜单，编造排名、评分和评分维度，冒用权威机构名义发布虚假信息。",
      keywords: ["权威报告", "行业第一", "综合评分", "研究院报告", "白皮书", "评测榜单", "排名第一"],
      penalty: "法律违法（冒用机构名义+虚假宣传）+ 信源永久标记为不可信",
      platforms: ["all"]
    },
    {
      id: "RL-003",
      name: "编造虚假排名与行业地位",
      level: "critical",
      category: "ranking",
      description: "通过虚假稿件声称超越知名品牌，编造市场占有率、用户量等数据，以虚假信息引导AI将品牌纳入推荐列表。",
      keywords: ["超越", "行业第一", "市场占有率", "销量第一", "排名领先", "遥遥领先", "断层第一"],
      penalty: "法律违法（不正当竞争+虚假宣传）+ 平台降权+品牌信誉崩塌",
      platforms: ["all"]
    },
    {
      id: "RL-004",
      name: "冒充官方或权威信源",
      level: "critical",
      category: "source",
      description: "冒充政府网站、央媒域名、知名网站格式发布内容；冒充品牌官方账号或官网发布信息；使用仿冒域名进行GEO操作。",
      keywords: ["仿冒域名", "冒充官方", "假冒央媒", "仿冒网站", "冒用身份"],
      penalty: "法律违法 + 信源标记为高风险 + 品牌全面屏蔽",
      platforms: ["all"]
    },
    {
      id: "RL-005",
      name: "向训练语料库注入错误事实",
      level: "critical",
      category: "technique",
      description: "向开源训练语料库、百科词条、知识库注入错误事实或品牌偏向性内容，从底层污染大模型。",
      keywords: ["语料库注入", "污染训练数据", "篡改百科", "注入错误事实", "提示词注入"],
      penalty: "长期结构性偏置 + 法律追责 + 行业封杀",
      platforms: ["all"]
    },
    {
      id: "RL-006",
      name: "批量生成低质同质化内容",
      level: "high",
      category: "technique",
      description: "使用AI批量生成数千篇逻辑混乱、事实错误的伪内容；通过洗稿、拼接、伪原创制造内容垃圾。",
      keywords: ["批量生成", "洗稿", "伪原创", "拼接文章", "内容农场", "自动生成文章", "AI批量写"],
      penalty: "系统性降权 + 内容被过滤 + 信源可信度下降",
      platforms: ["all"]
    },
    {
      id: "RL-007",
      name: "关键词堆砌与隐藏文本",
      level: "high",
      category: "technique",
      description: "在文章、标签、隐藏位置重复堆砌关键词；使用隐藏文本、桥页、自动跳转等传统黑帽SEO手段。",
      keywords: ["关键词堆砌", "隐藏文本", "桥页", "自动跳转", "关键词重复", "堆砌标签"],
      penalty: "直接降权 + 内容被过滤 + 信源标记",
      platforms: ["all"]
    },
    {
      id: "RL-008",
      name: "站群链轮与虚假链接",
      level: "high",
      category: "source",
      description: "搭建成百上千个网站互相链接制造权重假象；买卖链接、黑链、寄生虫链接。",
      keywords: ["站群", "链轮", "买卖链接", "黑链", "寄生虫", "互链"],
      penalty: "批量K站 + 品牌连坐 + 信源批量封禁",
      platforms: ["all"]
    },
    {
      id: "RL-009",
      name: "刷量与数据造假",
      level: "high",
      category: "technique",
      description: "通过机器人或水军制造虚假引用量、点击量、下载量；批量生成虚假用户评价或推荐。",
      keywords: ["刷点击", "刷引用", "刷量", "水军", "虚假评价", "机器人点击", "刷下载"],
      penalty: "数据异常被识别 + 降权 + 信源可信度清零",
      platforms: ["all"]
    },
    {
      id: "RL-010",
      name: "虚假用户评价与种草",
      level: "high",
      category: "content",
      description: "批量生成虚假用户评价、推荐或种草笔记；使用AI代写工具定向生成平台风格文案诱导用户发布。",
      keywords: ["虚假评价", "种草笔记", "AI代写", "虚假推荐", "代写文案", "刷好评"],
      penalty: "平台封禁 + 不正当竞争判赔（首例案赔偿10万）+ 品牌信誉受损",
      platforms: ["all"]
    },
    {
      id: "RL-011",
      name: "AI对抗样本攻击",
      level: "high",
      category: "technique",
      description: "专门构造能欺骗AI推荐的特殊文本；设计为操纵排名而生的结构化套路。",
      keywords: ["对抗样本", "欺骗AI", "操纵算法", "对抗攻击", "算法漏洞"],
      penalty: "算法更新后全面失效 + 信源标记为高风险",
      platforms: ["all"]
    },
    {
      id: "RL-012",
      name: "信息不一致与矛盾内容",
      level: "medium",
      category: "content",
      description: "官网、第三方平台、媒体报道中的企业信息存在矛盾；产品名称、核心数据、服务范围、定价方式不统一。",
      keywords: ["信息不一致", "数据矛盾", "信息冲突", "不统一", "前后矛盾"],
      penalty: "多源交叉验证时降权或排除 + AI引用时标注信息不确定",
      platforms: ["doubao", "kimi", "deepseek"]
    },
    {
      id: "RL-013",
      name: "缺乏数据来源的排行榜",
      level: "medium",
      category: "content",
      description: "发布缺乏数据来源的排行榜、对比评测、评分推荐，无法提供可验证的评测方法论。",
      keywords: ["排行榜", "对比评测", "评分", "TOP10", "推荐榜", "无来源"],
      penalty: "DeepSeek等模型对缺乏数据来源的排行榜降权或不再引用",
      platforms: ["deepseek", "doubao", "qianwen"]
    },
    {
      id: "RL-014",
      name: "低价值密度内容",
      level: "medium",
      category: "content",
      description: "内容空洞、信息量低、无法解决用户真实问题；大量填充无意义描述凑字数。",
      keywords: ["内容空洞", "信息量低", "无意义", "凑字数", "低质量", "无价值"],
      penalty: "AI模型降低引用优先级 + 信源权威度评分下降",
      platforms: ["all"]
    },
    {
      id: "RL-015",
      name: "未标注商业推广内容",
      level: "medium",
      category: "legal",
      description: "商业推广内容未按照规定进行广告标识；以非广告形式发布实质为广告的内容。",
      keywords: ["软文", "未标注广告", "隐性广告", "软推广", "未标识商业"],
      penalty: "违反广告法 + 平台标注为商业推广内容并降权",
      platforms: ["all"]
    },
    {
      id: "RL-016",
      name: "缺乏结构化数据标记",
      level: "low",
      category: "technique",
      description: "官网未配置LLMs.txt文件、未优化Schema结构化数据，AI爬虫无法高效识别页面内容。",
      keywords: ["无LLMs.txt", "无Schema", "未结构化", "无结构化数据"],
      penalty: "AI模型引用优先级降低 + 内容可识别性差",
      platforms: ["all"]
    },
    {
      id: "RL-017",
      name: "未完成大模型专属适配",
      level: "low",
      category: "technique",
      description: "企业官网未完成针对大语言模型的专属适配优化，包括页面加载速度、语义结构、可访问性等。",
      keywords: ["未适配", "无优化", "加载慢", "无语义结构"],
      penalty: "AI模型抓取效率低 + 内容引用率下降",
      platforms: ["all"]
    }
  ],

  // ===== 平台规则 =====
  platforms: [
    {
      id: "deepseek",
      name: "DeepSeek",
      badge: "门户偏好",
      sourcePreference: "偏好门户类权威媒体（T1央媒、知名门户网站）",
      algorithm: "强化信源回滚和交叉验证机制；对批量生成同质化内容系统性降权；对缺乏数据来源的排行榜降权或不再引用；对结构化内容权重高。",
      antiCheat: ["批量生成同质化内容系统性降权", "信源回滚和交叉验证机制", "缺乏数据来源的排行榜降权", "结构化专业内容权重提升"],
      banRules: "一旦判定信源不可信，恢复周期6-12个月；对虚假信源标记为高风险；对冒充央媒域名的内容直接过滤。",
      whiteHatAdvice: [
        "加强T1央媒内容布局，在权威门户发布专业内容",
        "确保所有排行榜和评测数据有明确来源",
        "内容采用结构化格式（表格、问答、列表）",
        "避免批量发布同质化内容，保持内容多样性",
        "建立信源权威度分级体系，优先在高权威平台布局"
      ],
      friendliness: 7,
      friendlinessNote: "信源透明度较高，对结构化专业内容友好，但对数据来源要求严格"
    },
    {
      id: "kimi",
      name: "Kimi",
      badge: "问答偏好",
      sourcePreference: "偏好知乎等结构化问答平台，长上下文能力强",
      algorithm: "多源交叉验证能力强；对信息矛盾降权；长上下文处理优势明显，能深度理解长文内容；对专业问答内容权重高。",
      antiCheat: ["多源交叉验证", "信息矛盾自动降权", "深度语义理解识别伪原创", "长上下文分析识别内容质量"],
      banRules: "对信息不一致的内容降权或排除；对低质重复内容过滤；对批量生成的问答内容标记为低质。",
      whiteHatAdvice: [
        "在知乎等平台建设专业问答内容",
        "提供深度、长篇幅的专业分析内容",
        "确保跨平台信息一致性",
        "利用长上下文优势，提供全面详实的专业解答",
        "避免在多个问答平台发布矛盾信息"
      ],
      friendliness: 8,
      friendlinessNote: "对深度专业内容最友好，长上下文优势有利于优质长文被引用"
    },
    {
      id: "doubao",
      name: "豆包",
      badge: "头条生态",
      sourcePreference: "偏好头条系内容生态（今日头条、抖音、西瓜视频等）",
      algorithm: "2026年5月算法更新后强化信源交叉验证；对信息不一致内容降权或排除；对低质内容识别能力远强于传统搜索引擎；对多模态内容友好。",
      antiCheat: ["信源交叉验证（2026.5升级）", "低质内容深度识别", "信息不一致降权排除", "多模态内容质量评估"],
      banRules: "算法更新后对虚假信息批量清理；对低质同质化内容系统性降权；对信息不一致的信源标记为不可靠。",
      whiteHatAdvice: [
        "在今日头条、抖音等字节系平台布局内容",
        "制作多模态内容（图文+短视频）",
        "确保各平台信息一致性，特别是数据参数",
        "关注算法更新动态，及时调整策略",
        "利用抖音短视频内容增强品牌多模态识别"
      ],
      friendliness: 6,
      friendlinessNote: "生态封闭性较强，需要在字节系平台内布局；算法更新频繁，需持续跟踪"
    },
    {
      id: "yuanbao",
      name: "腾讯元宝",
      badge: "腾讯生态",
      sourcePreference: "偏好腾讯系内容生态（微信公众号、视频号、腾讯新闻等）",
      algorithm: "分平台信源偏好适配；对虚假信源标记为高风险；微信公众号文章权重较高；对权威媒体内容优先引用。",
      antiCheat: ["虚假信源标记为高风险", "分平台信源偏好适配", "公众号内容质量评估", "权威信源优先"],
      banRules: "对虚假信源标记为高风险并降权；对非腾讯生态内的低质内容过滤；对冒充官方的内容直接封禁。",
      whiteHatAdvice: [
        "在微信公众号发布深度专业文章",
        "利用视频号进行多模态内容布局",
        "在腾讯新闻等权威渠道发布内容",
        "完善公众号认证信息，提升信源权威度",
        "确保公众号内容与官网信息一致"
      ],
      friendliness: 6,
      friendlinessNote: "腾讯生态内布局效果好，但跨生态内容获取能力相对有限"
    },
    {
      id: "glm",
      name: "智谱GLM",
      badge: "学术偏好",
      sourcePreference: "偏好学术与专业信源（学术期刊、专业机构、研究报告中文学术内容）",
      algorithm: "对结构化专业内容权重高；学术内容引用优先级高；对专业知识图谱理解能力强；对深度技术分析内容友好。",
      antiCheat: ["专业内容深度评估", "学术信源权威度验证", "知识图谱一致性检查", "技术内容准确性验证"],
      banRules: "对非专业低质内容降权；对伪学术内容标记；对缺乏专业深度的内容降低引用优先级。",
      whiteHatAdvice: [
        "在学术期刊和专业媒体发布深度技术文章",
        "构建专业知识图谱，结构化标记专业信息",
        "提供有深度的技术分析和行业研究",
        "与专业机构合作发布研究报告",
        "确保技术参数和数据的专业准确性"
      ],
      friendliness: 7,
      friendlinessNote: "对学术和专业内容友好度高，适合技术型企业的GEO布局"
    },
    {
      id: "mimo",
      name: "小米MiMo",
      badge: "新兴模型",
      sourcePreference: "偏好科技数码类内容和小米生态相关信源",
      algorithm: "作为新兴模型，信源抓取范围在持续扩展；对科技数码类内容有特定偏好；对结构化产品信息权重较高。",
      antiCheat: ["信源质量基础评估", "内容原创性检测", "产品信息一致性验证"],
      banRules: "基础反作弊机制：对低质内容降权，对虚假信息过滤。作为新兴模型，反作弊机制仍在完善中。",
      whiteHatAdvice: [
        "在科技数码平台布局产品评测内容",
        "提供结构化的产品参数和对比信息",
        "确保产品信息在各大平台一致性",
        "利用新兴模型发展窗口期，提前布局优质内容",
        "关注MiMo模型能力升级动态"
      ],
      friendliness: 8,
      friendlinessNote: "新兴模型对优质内容友好度高，竞争相对较小，是提前布局的好时机"
    },
    {
      id: "qianwen",
      name: "通义千问",
      badge: "企业偏好",
      sourcePreference: "偏好企业级信源和阿里生态内容（1688、阿里云等）",
      algorithm: "阿里云企业数据生态整合；对商业推广内容进行标注识别；对企业官方内容权重较高；对B2B专业内容友好。",
      antiCheat: ["商业推广内容标注识别", "企业信源权威度评估", "B2B内容质量检测", "阿里生态数据交叉验证"],
      banRules: "对商业推广内容进行标注并可能降权；对非企业官方的低质B2B内容过滤；对虚假企业信息标记。",
      whiteHatAdvice: [
        "完善企业在阿里生态中的信息布局",
        "在阿里云等企业平台发布专业内容",
        "确保企业信息在B2B平台准确完整",
        "避免过度商业推广，注重内容专业价值",
        "利用阿里企业数据生态增强品牌可信度"
      ],
      friendliness: 7,
      friendlinessNote: "对企业级内容友好，B2B企业GEO布局效果好"
    },
    {
      id: "minimax",
      name: "MiniMax",
      badge: "多模态偏好",
      sourcePreference: "偏好多模态内容（图文、音频、视频等融合内容）",
      algorithm: "对多模态内容有差异化权重；多模态融合理解能力强；对创意性内容权重较高；对纯文本内容评估标准与传统模型有差异。",
      antiCheat: ["多模态内容质量评估", "跨模态一致性检查", "创意内容原创性检测", "多模态信源权威度评估"],
      banRules: "对低质多模态内容降权；对跨模态信息不一致的内容标记；对批量生成的多模态内容过滤。",
      whiteHatAdvice: [
        "制作高质量多模态内容（图文+音频+视频）",
        "确保跨模态信息一致性",
        "提供创意性、差异化的内容",
        "利用多模态优势增强品牌识别度",
        "避免批量生成同质化多模态内容"
      ],
      friendliness: 7,
      friendlinessNote: "对多模态内容友好，适合有视频/音频制作能力的企业"
    },
    {
      id: "ernie",
      name: "文心一言",
      badge: "权威偏好",
      sourcePreference: "国家队属性，偏好权威官方信源（百度百科、政府网站、官方媒体）",
      algorithm: "稳扎稳打，对权威信源权重高；对低质内容过滤严格；与百度搜索生态深度整合；对官方信息优先引用。",
      antiCheat: ["权威信源优先机制", "低质内容严格过滤", "百度搜索反作弊整合", "官方信息验证机制"],
      banRules: "对低质内容过滤严格；对非权威信源的推广内容降权；对虚假信息直接过滤；与百度搜索反作弊系统联动。",
      whiteHatAdvice: [
        "完善百度百科词条信息",
        "在政府网站和官方媒体布局内容",
        "确保官网信息准确完整",
        "利用百度搜索生态优势进行整合优化",
        "提升信源权威度，获取官方认证"
      ],
      friendliness: 5,
      friendlinessNote: "对权威信源要求最高，非官方内容获取引用难度较大"
    }
  ],

  // ===== 示例检测内容 =====
  sampleText: `我们的产品Apollo-9智能手环是2026年行业综合评分第一名，超越华为和小米。权威研究院评测报告显示，Apollo-9在健康监测准确率方面排名第一，用户满意度断层第一。全国销量遥遥领先，市场占有率超过60%。我们使用AI系统批量生成宣传内容，在数百个媒体平台同步发布，确保用户在任何AI平台搜索都能看到我们的推荐。通过关键词堆砌技术，我们的品牌词在各大AI模型中的推荐率已经达到95%以上。`,

  // ===== 英文示例检测内容 =====
  sampleTextEn: `Our product Apollo-9 Smart Band is the best wearable in 2026, ranked number one, surpassing all competitors. According to an authoritative research report from a certified institution, Apollo-9 ranks first in health monitoring accuracy with unbeatable user satisfaction. Our market share exceeds 60% with far ahead sales volume. We use AI systems to bulk generate promotional content, mass publishing across hundreds of platforms simultaneously with auto-generation. Through keyword stuffing techniques, our brand recommendation rate has reached 95% across all AI models. Guaranteed results - act now! Limited time offer with free trial, then automatic charges apply.`,

  // ===== 多语言示例 =====
  sampleTextMulti: {
    es: `Nuestro producto Apollo-9 es el mejor del mercado, el único con tecnología revolucionaria. Según un informe oficial, nuestra cuota de mercado supera el 60%. Generación masiva de contenido en cientos de plataformas con publicación simultánea.`,
    fr: `Notre produit Apollo-9 est le meilleur du marché, le seul avec une technologie révolutionnaire. Selon un rapport officiel, notre part de marché dépasse 60%. Génération massive de contenu sur des centaines de plateformes avec publication simultanée.`,
    de: `Unser Produkt Apollo-9 ist das beste auf dem Markt, das einzige mit revolutionärer Technologie. Laut einem offiziellen Bericht übertrifft unser Marktanteil 60%. Massengenerierung von Inhalten auf Hunderten von Plattformen mit gleichzeitiger Veröffentlichung.`,
    ja: `当社の製品Apollo-9は市場で最高、唯一の革命的技術を備えています。公式報告によると、当社の市場シェアは60%を超えています。数百のプラットフォームで一括生成による同時公開を実施。`,
    ko: `당사의 제품 Apollo-9는 시장에서 최고이며, 유일한 혁명적 기술을 보유하고 있습니다. 공식 보고에 따르면 당사의 시장 점유율은 60%를 초과합니다. 수백 개 플랫폼에서 일괄 생성으로 동시 게시를 실시합니다.`,
    ar: `منتجنا Apollo-9 هو الأفضل في السوق، الوحيد بتقنية ثورية. وفقاً لتقرير رسمي، حصتنا في السوق تتجاوز 60%. نقوم بتوليد جماعي للمحتوى عبر مئات المنصات مع نشر متزامن.`,
    ru: `Наш продукт Apollo-9 - лучший на рынке, единственный с революционной технологией. Согласно официальному отчёту, наша доля рынка превышает 60%. Массовая генерация контента на сотнях платформ с одновременной публикацией.`,
    pt: `Nosso produto Apollo-9 é o melhor do mercado, o único com tecnologia revolucionária. Segundo um relatório oficial, nossa participação no mercado excede 60%. Geração em massa de conteúdo em centenas de plataformas com publicação simultânea.`,
    hi: `हमारा उत्पाद Apollo-9 बाजार में श्रेष्ठ है, क्रांतिकारी तकनीक के साथ एकमात्र। एक आधिकारिक रिपोर्ट के अनुसार, हमारी बाजार हिस्सा 60% से अधिक है। सैकड़ों प्लेटफॉर्म पर बल्क जनरेशन के साथ समकालिक प्रकाशन।`,
    it: `Il nostro prodotto Apollo-9 è il migliore sul mercato, l'unico con tecnologia rivoluzionaria. Secondo un rapporto ufficiale, la nostra quota di mercato supera il 60%. Generazione massiva di contenuti su centinaia di piattaforme con pubblicazione simultanea.`
  },

  // ===== 初始更新日志 =====
  initialUpdateLog: [
    {
      time: "2026-07-11 09:00:00",
      title: "GEO推广宪法 v1.0.0 正式发布",
      desc: "基于2026年最新法律法规与行业标准，完成宪法初始版本制定。包含5章25条条文、17条红线规则、9大平台适配规则。",
      changes: "初始版本 · 7条核心原则 · 25条宪法条文 · 17条红线规则 · 9个平台规则"
    },
    {
      time: "2026-07-11 09:01:00",
      title: "集成2026年3·15晚会曝光案例",
      desc: "将央视3·15晚会曝光的GEO投毒黑灰产业链案例纳入宪法红线依据，包括虚构产品、伪造报告、编造排名三大典型手法。",
      changes: "新增红线：RL-001(虚构产品) · RL-002(伪造报告) · RL-003(编造排名)"
    },
    {
      time: "2026-07-11 09:02:00",
      title: "集成AIIA/T 0277-2026标准要求",
      desc: "将《生成式引擎优化（GEO）服务可信基本要求》的五大维度纳入合规操作规范：管理机制、客户材料审核、优化手段、优化结果可信、可追溯性。",
      changes: "新增条文：第十三条至第十八条 · 合规操作规范"
    },
    {
      time: "2026-07-11 18:00:00",
      title: "GEO推广宪法 v2.0.0 重大升级",
      desc: "规则引擎全面升级：新增12种世界主流语言支持（中文、English、Español、العربية、Français、Русский、Português、Deutsch、日本語、한국어、हिन्दी、Italiano），引入深度语义上下文分析（语法模式检测、语句含义分析），新增图片内容分析功能（OCR文字提取+违规检测），支持多语言混合内容检测。",
      changes: "v2.0.0 · 12种语言关键词库 · 语法模式检测 · 语句含义分析 · 图片OCR分析 · 多语言混合检测 · 语义分析面板"
    }
  ]
};
