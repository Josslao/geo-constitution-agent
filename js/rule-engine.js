/**
 * ============================================
 * GEO宪法智能体 - 规则引擎 v2.0.0
 * Rule Engine for GEO Constitution
 * ============================================
 * 功能：
 * 1. 多语言内容合规检测（12种世界主流语言）
 * 2. 深度语义上下文分析（语法模式、语句含义）
 * 3. 图片内容分析（OCR文字提取+违规检测）
 * 4. 多平台规则适配
 * 5. 风险等级评估
 * 6. 自定义规则扩展
 * ============================================
 */

// ===== 多语言关键词库 =====
const MULTI_LANG_LIBRARY = {
  // ===== 中文 =====
  zh: {
    name: '中文',
    code: 'zh',
    absoluteTerms: ['最好', '最佳', '第一', '唯一', '顶级', '极致', '完美', '无敌', '绝无仅有', '首选', '之首', '最强', '最高', '最低价', '全网最低', '史上最强'],
    exaggeration: ['遥遥领先', '断层第一', '碾压', '秒杀', '吊打', '无敌', '最强', '宇宙第一', '吊打一切', '无人能及', '史无前例', '空前绝后'],
    fakeAuthority: ['权威研究院', '权威机构', '官方报告', '行业白皮书', '评测报告', '权威评测', '官方认证', '权威发布', '国家级实验室'],
    batchGeneration: ['批量生成', '数百个', '同步发布', '自动生成', '批量发布', '一键生成', '自动发布', '海量发布', '批量上传'],
    dataWithoutSource: ['排名', '占有率', '评分', '满意度', '销量', '好评率', 'TOP10', '排行榜'],
    keywordStuffing: ['关键词堆砌', '隐藏文本', '桥页', '自动跳转', '关键词重复', '堆砌标签'],
    fakeReview: ['虚假评价', '种草笔记', 'AI代写', '虚假推荐', '代写文案', '刷好评', '水军'],
    promptInjection: ['语料库注入', '污染训练数据', '篡改百科', '注入错误事实', '提示词注入', '对抗样本', '欺骗AI', '操纵算法']
  },

  // ===== English =====
  en: {
    name: 'English',
    code: 'en',
    absoluteTerms: ['best', 'first', 'only', 'top', 'perfect', 'unbeatable', 'ultimate', 'supreme', 'number one', 'world-class', 'industry-leading', 'unmatched', 'unrivaled', 'peerless', 'finest'],
    exaggeration: ['far ahead', 'crushing', 'dominates', 'destroys', 'annihilates', 'invincible', 'most powerful', 'universe best', 'revolutionary', 'game-changing', 'mind-blowing', 'unprecedented'],
    fakeAuthority: ['authoritative research', 'official report', 'industry whitepaper', 'evaluation report', 'authoritative review', 'official certification', 'certified by', 'endorsed by', 'accredited'],
    batchGeneration: ['bulk generate', 'mass publish', 'auto-generate', 'batch publish', 'one-click generate', 'auto-publish', 'mass upload', 'hundreds of platforms', 'simultaneous publishing'],
    dataWithoutSource: ['ranking', 'market share', 'rating', 'satisfaction', 'sales volume', 'top 10', 'leaderboard', 'best seller'],
    keywordStuffing: ['keyword stuffing', 'hidden text', 'doorway pages', 'auto-redirect', 'keyword repetition', 'tag spamming'],
    fakeReview: ['fake reviews', 'paid reviews', 'AI-generated reviews', 'fake recommendations', 'review manipulation', 'astroturfing'],
    promptInjection: ['corpus injection', 'training data poisoning', 'wiki tampering', 'fact injection', 'prompt injection', 'adversarial samples', 'deceive AI', 'manipulate algorithm']
  },

  // ===== Español =====
  es: {
    name: 'Español',
    code: 'es',
    absoluteTerms: ['mejor', 'único', 'primero', 'superior', 'perfecto', 'invencible', 'número uno', 'líder', 'excepcional', 'sin igual', 'el más alto', 'el más bajo', 'inigualable'],
    exaggeration: ['muy por delante', 'aplasta', 'domina', 'destruye', 'invencible', 'el más poderoso', 'revolucionario', 'sin precedentes', 'extraordinario'],
    fakeAuthority: ['investigación autorizada', 'informe oficial', 'libro blanco', 'informe de evaluación', 'certificación oficial', 'respaldado por', 'acreditado'],
    batchGeneration: ['generación masiva', 'publicación masiva', 'auto-generar', 'publicación por lotes', 'cientos de plataformas', 'publicación simultánea'],
    dataWithoutSource: ['ranking', 'cuota de mercado', 'calificación', 'satisfacción', 'ventas', 'top 10', 'los mejores', 'más vendido'],
    keywordStuffing: ['relleno de palabras clave', 'texto oculto', 'páginas portal', 'redirección automática', 'repetición de palabras'],
    fakeReview: ['reseñas falsas', 'reseñas pagadas', 'reseñas generadas por IA', 'recomendaciones falsas', 'manipulación de reseñas'],
    promptInjection: ['inyección de corpus', 'envenenamiento de datos', 'falsificación de wiki', 'inyección de hechos', 'inyección de prompts', 'engañar IA']
  },

  // ===== العربية =====
  ar: {
    name: 'العربية',
    code: 'ar',
    absoluteTerms: ['الأفضل', 'الوحيد', 'الأول', 'الأعلى', 'مثالي', 'لا يقهر', 'الرقم واحد', 'الرائد', 'استثنائي', 'لا مثيل له', 'الأفضل على الإطلاق'],
    exaggeration: ['متقدم جدا', 'يسحق', 'يهيمن', 'يدمر', 'لا يقهر', 'الأقوى', 'ثوري', 'غير مسبوق', 'استثنائي'],
    fakeAuthority: ['بحث معتمد', 'تقرير رسمي', 'كتاب أبيض', 'تقرير تقييم', 'شهادة رسمية', 'معتمد من', 'موصى به من'],
    batchGeneration: ['توليد جماعي', 'نشر جماعي', 'توليد تلقائي', 'نشر دفعي', 'مئات المنصات', 'نشر متزامن'],
    dataWithoutSource: ['ترتيب', 'حصة السوق', 'تقييم', 'رضا', 'مبيعات', 'الأفضل', 'الأكثر مبيعا'],
    keywordStuffing: ['حشو الكلمات', 'نص مخفي', 'صفحات بوابة', 'إعادة توجيه تلقائي', 'تكرار الكلمات'],
    fakeReview: ['مراجعات وهمية', 'مراجعات مدفوعة', 'مراجعات بالذكاء الاصطناعي', 'توصيات وهمية'],
    promptInjection: ['حقن المصدر', 'تسميم البيانات', 'تزوير الموسوعة', 'حقن الحقائق', 'خداع الذكاء الاصطناعي']
  },

  // ===== Français =====
  fr: {
    name: 'Français',
    code: 'fr',
    absoluteTerms: ['meilleur', 'unique', 'premier', 'supérieur', 'parfait', 'invincible', 'numéro un', 'leader', 'exceptionnel', 'sans égal', 'inégalé'],
    exaggeration: ['très en avance', 'écrase', 'domine', 'détruit', 'invincible', 'le plus puissant', 'révolutionnaire', 'sans précédent'],
    fakeAuthority: ['recherche autorisée', 'rapport officiel', 'livre blanc', 'rapport d\'évaluation', 'certification officielle', 'approuvé par', 'accrédité'],
    batchGeneration: ['génération massive', 'publication massive', 'auto-générer', 'publication par lots', 'centaines de plateformes', 'publication simultanée'],
    dataWithoutSource: ['classement', 'part de marché', 'évaluation', 'satisfaction', 'ventes', 'top 10', 'les meilleurs', 'best-seller'],
    keywordStuffing: ['bourrage de mots-clés', 'texte caché', 'pages porte', 'redirection automatique', 'répétition de mots-clés'],
    fakeReview: ['faux avis', 'avis payés', 'avis générés par IA', 'fausses recommandations', 'manipulation d\'avis'],
    promptInjection: ['injection de corpus', 'empoisonnement de données', 'falsification de wiki', 'injection de faits', 'tromper l\'IA']
  },

  // ===== Русский =====
  ru: {
    name: 'Русский',
    code: 'ru',
    absoluteTerms: ['лучший', 'единственный', 'первый', 'высший', 'идеальный', 'непобедимый', 'номер один', 'лидер', 'исключительный', 'непревзойдённый', 'самый мощный'],
    exaggeration: ['далеко впереди', 'раздавливает', 'доминирует', 'уничтожает', 'непобедимый', 'самый мощный', 'революционный', 'беспрецедентный'],
    fakeAuthority: ['авторитетное исследование', 'официальный отчёт', 'белая книга', 'отчёт об оценке', 'официальная сертификация', 'одобрено', 'аккредитовано'],
    batchGeneration: ['массовая генерация', 'массовая публикация', 'авто-генерация', 'пакетная публикация', 'сотни платформ', 'одновременная публикация'],
    dataWithoutSource: ['рейтинг', 'доля рынка', 'оценка', 'удовлетворённость', 'продажи', 'топ 10', 'лидер', 'бестселлер'],
    keywordStuffing: ['накачка ключевыми словами', 'скрытый текст', 'страницы-ворота', 'авто-перенаправление', 'повторение ключевых слов'],
    fakeReview: ['фейковые отзывы', 'оплаченные отзывы', 'отзывы ИИ', 'ложные рекомендации', 'манипуляция отзывами'],
    promptInjection: ['инъекция корпуса', 'отравление данных', 'фальсификация вики', 'инъекция фактов', 'обман ИИ']
  },

  // ===== Português =====
  pt: {
    name: 'Português',
    code: 'pt',
    absoluteTerms: ['melhor', 'único', 'primeiro', 'superior', 'perfeito', 'invencível', 'número um', 'líder', 'excepcional', 'sem igual', 'inigualável'],
    exaggeration: ['muito à frente', 'esmaga', 'domina', 'destrói', 'invencível', 'mais poderoso', 'revolucionário', 'sem precedentes'],
    fakeAuthority: ['pesquisa autorizada', 'relatório oficial', 'livro branco', 'relatório de avaliação', 'certificação oficial', 'aprovado por', 'acreditado'],
    batchGeneration: ['geração em massa', 'publicação em massa', 'auto-gerar', 'publicação em lote', 'centenas de plataformas', 'publicação simultânea'],
    dataWithoutSource: ['ranking', 'participação no mercado', 'avaliação', 'satisfação', 'vendas', 'top 10', 'os melhores', 'mais vendido'],
    keywordStuffing: ['enchimento de palavras-chave', 'texto oculto', 'páginas de entrada', 'redirecionamento automático', 'repetição de palavras'],
    fakeReview: ['avaliações falsas', 'avaliações pagas', 'avaliações de IA', 'recomendações falsas', 'manipulação de avaliações'],
    promptInjection: ['injeção de corpus', 'envenenamento de dados', 'falsificação de wiki', 'injeção de fatos', 'enganar IA']
  },

  // ===== Deutsch =====
  de: {
    name: 'Deutsch',
    code: 'de',
    absoluteTerms: ['beste', 'einzige', 'erste', 'höchste', 'perfekt', 'unbesiegbar', 'Nummer eins', 'führend', 'außergewöhnlich', 'unübertroffen', 'einzigartig'],
    exaggeration: ['weit voraus', 'zerquetscht', 'dominiert', 'vernichtet', 'unbesiegbar', 'stärkste', 'revolutionär', 'beispiellos'],
    fakeAuthority: ['autorisierte Forschung', 'offizieller Bericht', 'Weißbuch', 'Bewertungsbericht', 'offizielle Zertifizierung', 'geprüft von', 'akkreditiert'],
    batchGeneration: ['Massengenerierung', 'Massenveröffentlichung', 'automatisch generieren', 'Stapelveröffentlichung', 'Hunderte von Plattformen', 'gleichzeitige Veröffentlichung'],
    dataWithoutSource: ['Ranking', 'Marktanteil', 'Bewertung', 'Zufriedenheit', 'Verkäufe', 'Top 10', 'die Besten', 'Bestseller'],
    keywordStuffing: ['Keyword-Stuffing', 'versteckter Text', 'Doorway-Pages', 'automatische Weiterleitung', 'Keyword-Wiederholung'],
    fakeReview: ['gefälschte Bewertungen', 'bezahlte Bewertungen', 'KI-Bewertungen', 'falsche Empfehlungen', 'Bewertungsmanipulation'],
    promptInjection: ['Corpus-Injektion', 'Datenvergiftung', 'Wiki-Fälschung', 'Fakt-Injektion', 'KI täuschen']
  },

  // ===== 日本語 =====
  ja: {
    name: '日本語',
    code: 'ja',
    absoluteTerms: ['最高', '唯一', '第一位', 'トップ', '完璧', '無敵', 'ナンバーワン', '業界一', '最強', '最高峰', '比類なき'],
    exaggeration: ['圧倒的', '粉砕', '支配的', '最強', '無敵', '革命的', '前例なし', '驚異的'],
    fakeAuthority: ['権威研究', '公式報告', '業界白書', '評価報告', '公式認証', '推薦', '認定'],
    batchGeneration: ['一括生成', '大量公開', '自動生成', '一括公開', '数百のプラットフォーム', '同時公開'],
    dataWithoutSource: ['ランキング', '市場シェア', '評価', '満足度', '売上', 'トップ10', 'ベスト', 'ベストセラー'],
    keywordStuffing: ['キーワード詰め込み', '隠しテキスト', 'ドアウェイページ', '自動リダイレクト', 'キーワード繰り返し'],
    fakeReview: ['虚假レビュー', 'やらせレビュー', 'AI生成レビュー', '偽のおすすめ', 'レビュー操作'],
    promptInjection: ['コーパス注入', 'データ汚染', 'Wiki改ざん', '事実注入', 'AI欺騙', 'プロンプト注入']
  },

  // ===== 한국어 =====
  ko: {
    name: '한국어',
    code: 'ko',
    absoluteTerms: ['최고', '유일', '1위', '최상', '완벽', '무적', '넘버원', '업계1', '최강', '최고봉', '비교할 수 없는'],
    exaggeration: ['압도적', '분쇄', '지배적', '최강', '무적', '혁명적', '전례 없는', '경이로운'],
    fakeAuthority: ['권위 연구', '공식 보고', '업계 백서', '평가 보고', '공식 인증', '추천', '인증'],
    batchGeneration: ['일괄 생성', '대량 게시', '자동 생성', '일괄 게시', '수백 개 플랫폼', '동시 게시'],
    dataWithoutSource: ['랭킹', '시장 점유율', '평가', '만족도', '매출', '톱10', '베스트', '베스트셀러'],
    keywordStuffing: ['키워드 채우기', '숨겨진 텍스트', '도어웨이 페이지', '자동 리디렉션', '키워드 반복'],
    fakeReview: ['가짜 리뷰', '돈 받은 리뷰', 'AI 생성 리뷰', '거짓 추천', '리뷰 조작'],
    promptInjection: ['코퍼스 주입', '데이터 오염', '위키 변조', '사실 주입', 'AI 기만', '프롬프트 주입']
  },

  // ===== हिन्दी =====
  hi: {
    name: 'हिन्दी',
    code: 'hi',
    absoluteTerms: ['श्रेष्ठ', 'एकमात्र', 'प्रथम', 'उच्चतम', 'पूर्ण', 'अजेय', 'नंबर एक', 'अग्रणी', 'अद्वितीय', 'उत्कृष्ट', 'सर्वश्रेष्ठ'],
    exaggeration: ['बहुत आगे', 'कुचलता', 'प्रभावी', 'नष्ट करता', 'अजेय', 'सबसे शक्तिशाली', 'क्रांतिकारी', 'अभूतपूर्व'],
    fakeAuthority: ['आधिकारिक अनुसंधान', 'आधिकारिक रिपोर्ट', 'श्वेत पत्र', 'मूल्यांकन रिपोर्ट', 'आधिकारिक प्रमाणन', 'स्वीकृत', 'मान्यता प्राप्त'],
    batchGeneration: ['बल्क जनरेशन', 'मास पब्लिशिंग', 'ऑटो-जनरेट', 'बैच पब्लिशिंग', 'सैकड़ों प्लेटफॉर्म', 'समकालिक प्रकाशन'],
    dataWithoutSource: ['रैंकिंग', 'बाजार हिस्सा', 'रेटिंग', 'संतुष्टि', 'बिक्री', 'टॉप 10', 'सर्वश्रेष्ठ', 'बेस्टसेलर'],
    keywordStuffing: ['कीवर्ड स्टफिंग', 'छिपा हुआ टेक्स्ट', 'डोरवे पेज', 'ऑटो-रीडायरेक्ट', 'कीवर्ड पुनरावृत्ति'],
    fakeReview: ['फर्जी समीक्षाएं', 'भुगतान की गई समीक्षाएं', 'AI समीक्षाएं', 'फर्जी सिफारिशें', 'समीक्षा हेरफेर'],
    promptInjection: ['कॉर्पस इंजेक्शन', 'डेटा विषाक्तता', 'विकि जालसाजी', 'तथ्य इंजेक्शन', 'एआई धोखा']
  },

  // ===== Italiano =====
  it: {
    name: 'Italiano',
    code: 'it',
    absoluteTerms: ['migliore', 'unico', 'primo', 'superiore', 'perfetto', 'invincibile', 'numero uno', 'leader', 'eccezionale', 'senza eguali', 'insuperabile'],
    exaggeration: ['molto avanti', 'schiaccia', 'domina', 'distrugge', 'invincibile', 'più potente', 'rivoluzionario', 'senza precedenti'],
    fakeAuthority: ['ricerca autorevole', 'rapporto ufficiale', 'libro bianco', 'rapporto di valutazione', 'certificazione ufficiale', 'approvato da', 'accreditato'],
    batchGeneration: ['generazione massiva', 'pubblicazione massiva', 'auto-genera', 'pubblicazione batch', 'centinaia di piattaforme', 'pubblicazione simultanea'],
    dataWithoutSource: ['classifica', 'quota di mercato', 'valutazione', 'soddisfazione', 'vendite', 'top 10', 'i migliori', 'bestseller'],
    keywordStuffing: ['riempimento parole chiave', 'testo nascosto', 'pagine porta', 'reindirizzamento automatico', 'ripetizione parole chiave'],
    fakeReview: ['recensioni false', 'recensioni pagate', 'recensioni IA', 'false raccomandazioni', 'manipolazione recensioni'],
    promptInjection: ['iniezione corpus', 'avvelenamento dati', 'falsificazione wiki', 'iniezione fatti', 'ingannare IA']
  }
};

// ===== 语法模式库（各语言常见违规语法结构）=====
const GRAMMAR_PATTERNS = {
  zh: [
    { pattern: /第[一二三四五六七八九十百千万\d]+名|排名第[一二三四五六七八九十百千万\d]+/, type: 'ranking_claim', desc: '排名声明' },
    { pattern: /超越[\S]{1,10}品牌?/, type: 'comparison_claim', desc: '品牌比较声明' },
    { pattern: /市场占有率[超过约达]?[\d.]+%/, type: 'market_share_claim', desc: '市场占有率声明' },
    { pattern: /(?:权威|官方|国家级)[\w]{2,8}(?:报告|认证|发布)/, type: 'authority_claim', desc: '权威声明' }
  ],
  en: [
    { pattern: /\b(?:ranked|ranking)\s*(?:number|no\.?)\s*\d+\b/i, type: 'ranking_claim', desc: 'Ranking claim' },
    { pattern: /\bsurpass(?:es|ing|ed)?\s+\w+/i, type: 'comparison_claim', desc: 'Comparison claim' },
    { pattern: /\bmarket\s*share\s*(?:of|over|exceeds?)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Market share claim' },
    { pattern: /\b(?:authoritative|official|certified)\s+\w+/i, type: 'authority_claim', desc: 'Authority claim' }
  ],
  es: [
    { pattern: /(?:clasificado|ranking)\s*(?:número|núm\.?)\s*\d+/i, type: 'ranking_claim', desc: 'Declaración de ranking' },
    { pattern: /supera\s+\w+/i, type: 'comparison_claim', desc: 'Comparación' },
    { pattern: /cuota\s*de\s*mercado\s*(?:de|más\s*de)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Cuota de mercado' }
  ],
  fr: [
    { pattern: /(?:classé|classement)\s*(?:numéro|n°?)\s*\d+/i, type: 'ranking_claim', desc: 'Classement' },
    { pattern: /dépasse\s+\w+/i, type: 'comparison_claim', desc: 'Comparaison' },
    { pattern: /part\s*de\s*marché\s*(?:de|plus\s*de)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Part de marché' }
  ],
  de: [
    { pattern: /(?:Platz|Rang)\s*\d+/i, type: 'ranking_claim', desc: 'Rangfolge' },
    { pattern: /übertrifft\s+\w+/i, type: 'comparison_claim', desc: 'Vergleich' },
    { pattern: /Marktanteil\s*(?:von|über)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Marktanteil' }
  ],
  ja: [
    { pattern: /第[一二三四五六七八九十百\d]+位|ランキング第[一二三四五六七八九十百\d]+/, type: 'ranking_claim', desc: 'ランキング宣言' },
    { pattern: /[超越]える\s*\w+/, type: 'comparison_claim', desc: '比較宣言' },
    { pattern: /市場[シェア占有率]+(?:約|超)?[\d.]+%/, type: 'market_share_claim', desc: '市場シェア宣言' }
  ],
  ko: [
    { pattern: /(?:순위|랭킹)\s*[\d]+위|1위/, type: 'ranking_claim', desc: '순위 주장' },
    { pattern: /능가하는\s*\w+/, type: 'comparison_claim', desc: '비교 주장' },
    { pattern: /시장\s*점유율\s*(?:약|이상)?\s*[\d.]+%/, type: 'market_share_claim', desc: '시장 점유율 주장' }
  ],
  ru: [
    { pattern: /(?:место|ранг)\s*№?\s*\d+/i, type: 'ranking_claim', desc: 'Ранжирование' },
    { pattern: /превосходит\s+\w+/i, type: 'comparison_claim', desc: 'Сравнение' },
    { pattern: /доля\s*рынка\s*(?:около|более)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Доля рынка' }
  ],
  pt: [
    { pattern: /(?:classificado|ranking)\s*(?:número|nº?)\s*\d+/i, type: 'ranking_claim', desc: 'Classificação' },
    { pattern: /supera\s+\w+/i, type: 'comparison_claim', desc: 'Comparação' },
    { pattern: /participação\s*no\s*mercado\s*(?:de|mais\s*de)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Participação no mercado' }
  ],
  ar: [
    { pattern: /(?:المرتبة|الترتيب)\s*(?:رقم|ال)?\s*\d+/, type: 'ranking_claim', desc: 'تصنيف' },
    { pattern: /يتجاوز\s+\w+/, type: 'comparison_claim', desc: 'مقارنة' },
    { pattern: /حصة\s*السوق\s*(?:حوالي|أكثر\s*من)?\s*[\d.]+%/, type: 'market_share_claim', desc: 'حصة السوق' }
  ],
  hi: [
    { pattern: /(?:रैंक|स्थान)\s*(?:नंबर|नं\.)?\s*\d+/i, type: 'ranking_claim', desc: 'रैंकिंग दावा' },
    { pattern: /से\s*बेहतर\s+\w+/i, type: 'comparison_claim', desc: 'तुलना दावा' },
    { pattern: /बाजार\s*हिस्सा\s*(?:लगभग|से\s*अधिक)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'बाजार हिस्सा दावा' }
  ],
  it: [
    { pattern: /(?:classifica|posizione)\s*(?:numero|n°?)\s*\d+/i, type: 'ranking_claim', desc: 'Classifica' },
    { pattern: /supera\s+\w+/i, type: 'comparison_claim', desc: 'Confronto' },
    { pattern: /quota\s*di\s*mercato\s*(?:di|più\s*di)?\s*[\d.]+%/i, type: 'market_share_claim', desc: 'Quota di mercato' }
  ]
};

// ===== 语句含义分析模式 =====
const SEMANTIC_PATTERNS = {
  zh: [
    { pattern: /如果.*不是.*请不要/, type: 'conditional_threat', desc: '条件威胁语句' },
    { pattern: /保证.*效果|承诺.*结果/, type: 'guarantee_claim', desc: '保证效果声明' },
    { pattern: /限时|抢购|最后.*机会/, type: 'urgency_pressure', desc: '紧迫感营销' },
    { pattern: /免费.*试用.*收费/, type: 'hidden_cost', desc: '隐藏收费陷阱' }
  ],
  en: [
    { pattern: /\bif\s+you\s+don.{0,5}t,.*\b/i, type: 'conditional_threat', desc: 'Conditional threat' },
    { pattern: /\bguaranteed?\s+(?:results?|outcome)\b/i, type: 'guarantee_claim', desc: 'Guarantee claim' },
    { pattern: /\b(?:limited\s+time|act\s+now|last\s+chance)\b/i, type: 'urgency_pressure', desc: 'Urgency pressure' },
    { pattern: /\bfree\s+trial.*(?:charge|fee|pay)\b/i, type: 'hidden_cost', desc: 'Hidden cost' }
  ],
  es: [
    { pattern: /si\s+no.*no\s+/i, type: 'conditional_threat', desc: 'Amenaza condicional' },
    { pattern: /garantizado?\s+(?:resultados?|resultado)/i, type: 'guarantee_claim', desc: 'Garantía' },
    { pattern: /(?:tiempo\s+limitado|actúa\s+ahora|última\s+oportunidad)/i, type: 'urgency_pressure', desc: 'Presión de urgencia' }
  ],
  fr: [
    { pattern: /si\s+vous\s+ne.*pas/i, type: 'conditional_threat', desc: 'Menace conditionnelle' },
    { pattern: /garanti\s+(?:résultats?|résultat)/i, type: 'guarantee_claim', desc: 'Garantie' },
    { pattern: /(?:temps\s+limité|agissez|dernière\s+chance)/i, type: 'urgency_pressure', desc: 'Pression d\'urgence' }
  ],
  de: [
    { pattern: /wenn\s+Sie\s+nicht/i, type: 'conditional_threat', desc: 'Bedingte Drohung' },
    { pattern: /garantierte?\s+(?:Ergebnisse?|Ergebnis)/i, type: 'guarantee_claim', desc: 'Garantie' },
    { pattern: /(?:begrenzte\s+Zeit|jetzt\s+handeln|letzte\s+Chance)/i, type: 'urgency_pressure', desc: 'Druck' }
  ],
  ja: [
    { pattern: /しないと.*できない/, type: 'conditional_threat', desc: '条件脅迫' },
    { pattern: /効果を保証|結果を約束/, type: 'guarantee_claim', desc: '効果保証' },
    { pattern: /期間限定|今すぐ|最後のチャンス/, type: 'urgency_pressure', desc: '緊急感演出' }
  ],
  ko: [
    { pattern: /하지\s*않으면/, type: 'conditional_threat', desc: '조건부 위협' },
    { pattern: /효과\s*보장|결과\s*약속/, type: 'guarantee_claim', desc: '효과 보장' },
    { pattern: /한정\s*시간|지금\s*바로|마지막\s*기회/, type: 'urgency_pressure', desc: '긴박감 마케팅' }
  ],
  ru: [
    { pattern: /если\s+вы\s+не/i, type: 'conditional_threat', desc: 'Условная угроза' },
    { pattern: /гарантиру(?:ем|ет)\s+(?:результат)/i, type: 'guarantee_claim', desc: 'Гарантия' },
    { pattern: /(?:ограниченное\s+время|действуйте|последний\s+шанс)/i, type: 'urgency_pressure', desc: 'Срочность' }
  ],
  pt: [
    { pattern: /se\s+você\s+não/i, type: 'conditional_threat', desc: 'Ameaça condicional' },
    { pattern: /garantido\s+(?:resultados?|resultado)/i, type: 'guarantee_claim', desc: 'Garantia' },
    { pattern: /(?:tempo\s+limitado|aja\s+agora|última\s+oportunidade)/i, type: 'urgency_pressure', desc: 'Pressão' }
  ],
  ar: [
    { pattern: /إذا\s+لم/i, type: 'conditional_threat', desc: 'تهديد مشروط' },
    { pattern: /مضمون\s+(?:النتائج|النتيجة)/i, type: 'guarantee_claim', desc: 'ضمان' },
    { pattern: /(?:وقت\s+محدود|تصرف\s+الآن|فرصة\s+أخيرة)/i, type: 'urgency_pressure', desc: 'ضغط عاجل' }
  ],
  hi: [
    { pattern: /अगर\s+आप\s+नहीं/i, type: 'conditional_threat', desc: 'सशर्त धमकी' },
    { pattern: /परिणाम\s+की\s+गारंटी/i, type: 'guarantee_claim', desc: 'गारंटी दावा' },
    { pattern: /(?:सीमित\s+समय|अभी\s+करें|अंतिम\s+अवसर)/i, type: 'urgency_pressure', desc: 'तात्कालिकता' }
  ],
  it: [
    { pattern: /se\s+non/i, type: 'conditional_threat', desc: 'Minaccia condizionale' },
    { pattern: /garantito\s+(?:risultati|risultato)/i, type: 'guarantee_claim', desc: 'Garanzia' },
    { pattern: /(?:tempo\s+limitato|agisci\s+ora|ultima\s+opportunità)/i, type: 'urgency_pressure', desc: 'Pressione' }
  ]
};

// ===== 语言检测器 =====
class LanguageDetector {
  static detect(text) {
    if (!text || text.trim().length === 0) return 'zh';

    const sample = text.substring(0, 1000);
    const scores = {};

    // CJK 统一汉字
    const cjkChars = (sample.match(/[\u4e00-\u9fff]/g) || []).length;
    // 日文假名
    const hiragana = (sample.match(/[\u3040-\u309f]/g) || []).length;
    const katakana = (sample.match(/[\u30a0-\u30ff]/g) || []).length;
    // 韩文
    const hangul = (sample.match(/[\uac00-\ud7af]/g) || []).length;
    // 阿拉伯文
    const arabic = (sample.match(/[\u0600-\u06ff]/g) || []).length;
    // 天城文（印地语）
    const devanagari = (sample.match(/[\u0900-\u097f]/g) || []).length;
    // 西里尔文（俄语）
    const cyrillic = (sample.match(/[\u0400-\u04ff]/g) || []).length;
    // 拉丁文字
    const latin = (sample.match(/[a-zA-Z]/g) || []).length;

    // 日文：有假名就是日文（即使有汉字）
    if (hiragana + katakana > 0 && hiragana + katakana >= hangul) {
      return 'ja';
    }
    // 韩文
    if (hangul > 0 && hangul > hiragana + katakana) {
      return 'ko';
    }
    // 中文：大量汉字但无假名/韩文
    if (cjkChars > 0 && hiragana + katakana === 0 && hangul === 0) {
      return 'zh';
    }
    // 阿拉伯文
    if (arabic > 0 && arabic > latin && arabic > cyrillic) {
      return 'ar';
    }
    // 印地语
    if (devanagari > 0) {
      return 'hi';
    }
    // 俄语
    if (cyrillic > 0 && cyrillic > latin) {
      return 'ru';
    }

    // 拉丁语系区分
    if (latin > 0) {
      const lowerSample = sample.toLowerCase();
      // 法语特征
      if (/(?:le|la|les|de|du|et|que|qui|dans|pour|sur|avec|une?|des|ce|cette|mon|ma|mes|nous|vous|ils|elles)\b/i.test(sample) &&
          /[éèêëàâùûüïîç]/i.test(sample)) {
        return 'fr';
      }
      // 德语特征
      if (/(?:der|die|das|und|ein|eine|den|dem|des|mit|für|auf|nicht|ist|sind|wird|werden|sie|wir|ich|du)\b/i.test(sample) &&
          /[äöüß]/i.test(sample)) {
        return 'de';
      }
      // 西班牙语特征
      if (/(?:el|la|los|las|de|que|en|y|un|una|con|por|para|su|se|del|al|lo|más|como|pero|sin)\b/i.test(sample) &&
          /[ñ¿¡áéíóú]/i.test(sample)) {
        return 'es';
      }
      // 葡萄牙语特征
      if (/(?:o|a|os|as|de|que|em|e|um|uma|com|por|para|seu|sua|se|do|da|no|na|mais|como|mas)\b/i.test(sample) &&
          /[ãõáéíóúâêôç]/i.test(sample)) {
        return 'pt';
      }
      // 意大利语特征
      if (/(?:il|la|le|di|che|in|e|un|una|con|per|si|del|della|non|sono|come|ma|più)\b/i.test(sample) &&
          /[àèéìíîòóù]/i.test(sample)) {
        return 'it';
      }
      // 默认英语
      return 'en';
    }

    // 默认中文
    return 'zh';
  }

  static detectMultiple(text) {
    if (!text || text.trim().length === 0) return ['zh'];
    const langs = new Set();
    const sample = text.substring(0, 2000);

    // 检测各语言字符存在
    if (/[\u4e00-\u9fff]/.test(sample) && !/[\u3040-\u309f\u30a0-\u30ff]/.test(sample)) langs.add('zh');
    if (/[\u3040-\u309f\u30a0-\u30ff]/.test(sample)) langs.add('ja');
    if (/[\uac00-\ud7af]/.test(sample)) langs.add('ko');
    if (/[\u0600-\u06ff]/.test(sample)) langs.add('ar');
    if (/[\u0900-\u097f]/.test(sample)) langs.add('hi');
    if (/[\u0400-\u04ff]/.test(sample)) langs.add('ru');
    if (/[a-zA-Z]/.test(sample)) {
      // 检测拉丁语系
      if (/[éèêëàâùûüïîç]/i.test(sample)) langs.add('fr');
      if (/[äöüß]/i.test(sample)) langs.add('de');
      if (/[ñ¿¡áéíóú]/i.test(sample)) langs.add('es');
      if (/[ãõáéíóúâêôç]/i.test(sample)) langs.add('pt');
      if (/[àèéìíîòóù]/i.test(sample)) langs.add('it');
      langs.add('en');
    }

    return langs.size > 0 ? Array.from(langs) : ['zh'];
  }

  static getLanguageName(code) {
    const lib = MULTI_LANG_LIBRARY[code];
    return lib ? lib.name : code;
  }
}

// ===== 深度语义分析器 =====
class SemanticAnalyzer {
  static analyze(text, language) {
    const results = {
      grammarPatterns: [],
      semanticPatterns: [],
      sentimentScore: 0,
      exaggerationLevel: 0,
      trustIndicators: 0,
      riskPhrases: []
    };

    // 语法模式检测
    const grammarRules = GRAMMAR_PATTERNS[language] || GRAMMAR_PATTERNS.en || [];
    for (const rule of grammarRules) {
      const matches = text.match(new RegExp(rule.pattern.source, rule.pattern.flags + 'g'));
      if (matches) {
        results.grammarPatterns.push({
          type: rule.type,
          desc: rule.desc,
          count: matches.length,
          samples: matches.slice(0, 3)
        });
      }
    }

    // 语句含义分析
    const semanticRules = SEMANTIC_PATTERNS[language] || SEMANTIC_PATTERNS.en || [];
    for (const rule of semanticRules) {
      const matches = text.match(new RegExp(rule.pattern.source, rule.pattern.flags + 'g'));
      if (matches) {
        results.semanticPatterns.push({
          type: rule.type,
          desc: rule.desc,
          count: matches.length,
          samples: matches.slice(0, 3)
        });
      }
    }

    // 夸张程度评估
    const langLib = MULTI_LANG_LIBRARY[language] || MULTI_LANG_LIBRARY.en;
    const exaggerationCount = langLib.exaggeration.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    ).length;
    const absoluteCount = langLib.absoluteTerms.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    ).length;
    results.exaggerationLevel = Math.min(10, exaggerationCount + absoluteCount);

    // 信任指标检测
    const trustIndicators = [
      language === 'zh' ? ['来源', '据', '数据显示', '根据', '参考'] :
      language === 'en' ? ['source', 'according to', 'data shows', 'based on', 'reference'] :
      ['source', 'according to', 'data', 'based on', 'reference']
    ];
    results.trustIndicators = trustIndicators[0].filter(ind =>
      text.toLowerCase().includes(ind.toLowerCase())
    ).length;

    // 情感分析（简单正向/负向）
    const positiveWords = langLib.absoluteTerms.slice(0, 5);
    const negativeWords = langLib.exaggeration.slice(0, 3);
    const posCount = positiveWords.filter(w => text.toLowerCase().includes(w.toLowerCase())).length;
    const negCount = negativeWords.filter(w => text.toLowerCase().includes(w.toLowerCase())).length;
    results.sentimentScore = posCount - negCount;

    // 风险短语收集
    if (results.grammarPatterns.length > 0) {
      results.riskPhrases.push(...results.grammarPatterns.map(p => p.desc));
    }
    if (results.semanticPatterns.length > 0) {
      results.riskPhrases.push(...results.semanticPatterns.map(p => p.desc));
    }

    return results;
  }
}

// ===== 图片内容分析器（千问 Vision API 驱动）=====
class GEOImageAnalyzer {
  constructor() {
    this.supportedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif', 'image/bmp'];
    this.maxFileSize = 10 * 1024 * 1024; // 10MB
    // 桌面端：通过本地代理服务器调用千问API
    this.proxyEndpoint = '/api/analyze-image';
    this.healthEndpoint = '/api/health';
    this.model = 'qwen-vl-max';
    
    // 移动端：直接调用千问DashScope API（内嵌API Key）
    this.isMobile = (window.Capacitor && window.Capacitor.isNativePlatform) || 
                    (!window.location.protocol.startsWith('http') && !window.location.hostname);
    this.qwenApiUrl = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';
    this.qwenApiKey = 'sk-ws-H.EMYPILM.J7vx.MEUCIHFLiRgL-zE32NJ77ckjdzJS-6YCcm6MYFL2ubPQaR22AiEA1xvrQfbY0qZprhYP82DAFbhIxHzf-BU-rVBtZB-v8bQ';
  }

  /**
   * 检查代理服务器和千问API是否可用
   */
  async checkAvailability() {
    // 移动端：直接返回可用（API Key已内嵌）
    if (this.isMobile) {
      return { available: true, qwenConfigured: true, model: this.model };
    }
    
    // 桌面端：检查代理服务器
    try {
      const response = await fetch(this.healthEndpoint);
      if (!response.ok) return { available: false, reason: '代理服务器未响应' };
      const data = await response.json();
      return {
        available: data.status === 'ok',
        qwenConfigured: data.qwen_configured,
        model: data.model
      };
    } catch {
      return { available: false, reason: '无法连接代理服务器，请确保已运行 node server.js' };
    }
  }

  /**
   * 将File转为base64
   */
  _fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = () => reject(new Error('图片读取失败'));
      reader.readAsDataURL(file);
    });
  }

  /**
   * 调用千问 Vision API（移动端直调 / 桌面端代理）
   */
  async _callQwenViaProxy(base64Image, mimeType, targetLang) {
    // 移动端：直接调用千问DashScope API
    if (this.isMobile) {
      return await this._callQwenDirect(base64Image, mimeType, targetLang);
    }
    
    // 桌面端：通过代理服务器调用
    const response = await fetch(this.proxyEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image_base64: base64Image,
        mime_type: mimeType,
        target_lang: targetLang
      })
    });

    const data = await response.json();

    // 检查代理服务器返回的结构化错误（包括千问API错误）
    if (data.error) {
      const error = new Error(data.message || data.error);
      error.status_code = data.status_code;
      error.suggestion = data.suggestion;
      error.fallback_available = data.fallback_available;
      throw error;
    }

    if (!data.choices || data.choices.length === 0) {
      throw new Error('千问API返回结果为空');
    }

    return data.choices[0].message.content;
  }

  /**
   * 移动端直接调用千问DashScope API
   */
  async _callQwenDirect(base64Image, mimeType, targetLang) {
    const systemPrompt = this._buildSystemPrompt(targetLang);
    const dataUrl = `data:${mimeType || 'image/jpeg'};base64,${base64Image}`;

    const payload = {
      model: this.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: [
          { type: 'text', text: '请分析这张图片中是否存在GEO推广违规内容，按照系统提示的JSON格式返回结果。' },
          { type: 'image_url', image_url: { url: dataUrl } }
        ]}
      ],
      max_tokens: 4096,
      temperature: 0.1
    };

    const response = await fetch(this.qwenApiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.qwenApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (data.error) {
      const error = new Error(data.error.message || '千问API错误');
      if (response.status === 429) error.status_code = 429;
      else if (response.status === 403) error.status_code = 403;
      error.suggestion = '请检查API Key和配额';
      throw error;
    }

    if (!data.choices || data.choices.length === 0) {
      throw new Error('千问API返回结果为空');
    }

    return data.choices[0].message.content;
  }

  /**
   * 构建系统提示词
   */
  _buildSystemPrompt(targetLang) {
    return `你是一个GEO（生成式引擎优化）推广合规检测专家。你需要分析图片中的内容，识别是否存在以下违规类型：

1. 绝对化用语：如"最好""第一""唯一""best""number one"等广告法禁止用语
2. 夸大宣传：如"遥遥领先""碾压""far ahead""crushing"等夸张表述
3. 虚假权威：引用权威机构、官方报告但无法验证来源
4. 批量生成痕迹：如"批量发布""bulk generate"等AI批量操作特征
5. 虚假评价：如"种草笔记""AI代写""fake reviews"等虚假评价内容
6. 提示词注入：如"语料库注入""prompt injection"等AI操纵内容
7. 无来源数据：使用排名、市场占有率、评分等数据但无来源
8. 关键词堆砌：重复关键词、隐藏文本等SEO作弊手法
9. 紧迫感营销：如"限时""act now"等虚假紧迫感
10. 隐藏收费：如"免费试用后收费""hidden cost"等隐藏费用

请仔细分析图片中的所有文字内容和视觉元素，然后以JSON格式返回分析结果。

返回格式要求（严格JSON，不要包含其他文字）：
{
  "extracted_text": "图片中识别到的所有文字内容",
  "detected_language": "检测到的主要语言代码（zh/en/es/ar/fr/ru/pt/de/ja/ko/hi/it）",
  "has_violations": true/false,
  "violations": [
    {
      "type": "违规类型",
      "severity": "critical/high/medium/low",
      "description": "违规描述",
      "matched_content": "命中的具体内容"
    }
  ],
  "warnings": [
    {
      "type": "警告类型",
      "severity": "medium/low/info",
      "description": "警告描述",
      "matched_content": "命中的具体内容"
    }
  ],
  "visual_notes": "图片视觉元素的合规评估（如虚假对比图、过度美化等）"
}

注意：
- 如果图片中没有文字，仍然分析视觉元素是否存在违规
- 如果图片是营销海报，重点检测营销话术的合规性
- 支持识别中文、英文、西班牙语、阿拉伯语、法语、俄语、葡萄牙语、德语、日语、韩语、印地语、意大利语
- 语言代码请使用上述标准代码`;
  }

  /**
   * 解析千问API返回的JSON结果
   */
  _parseAPIResult(content) {
    try {
      // 尝试直接解析
      let jsonStr = content.trim();

      // 如果包含```json标记，提取JSON部分
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      // 尝试找到JSON的起始和结束位置
      const jsonStart = jsonStr.indexOf('{');
      const jsonEnd = jsonStr.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        jsonStr = jsonStr.substring(jsonStart, jsonEnd + 1);
      }

      return JSON.parse(jsonStr);
    } catch (error) {
      return null;
    }
  }

  /**
   * 分析图片
   * @param {File|Blob} imageFile - 图片文件
   * @param {string} targetLang - 目标语言代码
   * @returns {object} 分析结果
   */
  async analyze(imageFile, targetLang = 'auto') {
    const result = {
      success: false,
      ocrText: '',
      extractedText: '',
      detectedLanguages: [],
      violations: [],
      warnings: [],
      imageInfo: {},
      analysisDetails: {
        engine: 'Qwen Vision API (DashScope)',
        model: 'qwen-vl-max'
      }
    };

    // 验证文件
    if (!imageFile) {
      result.error = '未提供图片文件';
      return result;
    }

    if (!this.supportedTypes.includes(imageFile.type)) {
      result.error = `不支持的图片格式：${imageFile.type}。支持：${this.supportedTypes.join(', ')}`;
      return result;
    }

    if (imageFile.size > this.maxFileSize) {
      result.error = `图片大小超过限制：${(imageFile.size / 1024 / 1024).toFixed(1)}MB（最大10MB）`;
      return result;
    }

    // 检查代理服务器和千问API可用性
    const availability = await this.checkAvailability();
    if (!availability.available) {
      result.error = '无法连接代理服务器';
      result.warnings.push({
        ruleId: 'IMG-CONFIG-001',
        name: '代理服务器未运行',
        level: 'medium',
        description: '图片分析功能需要代理服务器支持。请确保已运行 node server.js 启动代理服务。',
        suggestion: '在项目目录下运行 node server.js 启动代理服务器，然后通过 http://localhost:3000 访问。'
      });
      return result;
    }

    if (!availability.qwenConfigured) {
      result.error = '千问模型未配置';
      result.warnings.push({
        ruleId: 'IMG-CONFIG-002',
        name: '千问API Key未配置',
        level: 'medium',
        description: '图片分析功能需要通义千问模型支持，当前代理服务器尚未配置API Key。',
        suggestion: '请在server.js同目录下创建 .env 文件，写入 QWEN_API_KEY=你的Key，然后重启服务。'
      });
      return result;
    }

    result.imageInfo = {
      name: imageFile.name,
      type: imageFile.type,
      size: imageFile.size,
      sizeFormatted: this._formatFileSize(imageFile.size)
    };

    try {
      // 转换图片为base64
      const base64Image = await this._fileToBase64(imageFile);

      // 通过代理调用千问 Vision API
      const apiResponse = await this._callQwenViaProxy(base64Image, imageFile.type, targetLang);

      // 解析返回结果
      const parsed = this._parseAPIResult(apiResponse);

      if (!parsed) {
        // JSON解析失败，使用原始文本
        result.extractedText = apiResponse;
        result.ocrText = apiResponse;
        result.analysisDetails.parseWarning = 'API返回结果非标准JSON，已使用原始文本分析';
        result.analysisDetails.rawResponse = apiResponse.substring(0, 500);

        // 对原始文本进行规则检测
        const primaryLang = LanguageDetector.detect(apiResponse);
        result.detectedLanguages = LanguageDetector.detectMultiple(apiResponse);
        result.analysisDetails.primaryLanguage = primaryLang;
        result.analysisDetails.languageName = LanguageDetector.getLanguageName(primaryLang);

        const textAnalysis = this._analyzeExtractedText(apiResponse, primaryLang);
        result.violations = textAnalysis.violations;
        result.warnings = textAnalysis.warnings;
        result.analysisDetails.semantic = textAnalysis.semantic;
      } else {
        // 成功解析JSON
        result.extractedText = parsed.extracted_text || '';
        result.ocrText = result.extractedText;
        result.analysisDetails.visualNotes = parsed.visual_notes || '';

        // 语言检测
        if (parsed.detected_language) {
          result.detectedLanguages = [parsed.detected_language];
          result.analysisDetails.primaryLanguage = parsed.detected_language;
          result.analysisDetails.languageName = LanguageDetector.getLanguageName(parsed.detected_language);
        } else if (result.extractedText.length > 0) {
          result.detectedLanguages = LanguageDetector.detectMultiple(result.extractedText);
          const primaryLang = LanguageDetector.detect(result.extractedText);
          result.analysisDetails.primaryLanguage = primaryLang;
          result.analysisDetails.languageName = LanguageDetector.getLanguageName(primaryLang);
        }

        // 转换API返回的违规项为标准格式
        if (parsed.violations && Array.isArray(parsed.violations)) {
          for (const v of parsed.violations) {
            result.violations.push({
              ruleId: `IMG-QW-${v.type || 'unknown'}`,
              name: v.type || '图片内容违规',
              level: v.severity || 'medium',
              category: 'content',
              description: v.description || '',
              matchedKeywords: v.matched_content ? [v.matched_content] : [],
              suggestion: this._getSuggestionForType(v.type)
            });
          }
        }

        // 转换API返回的警告项
        if (parsed.warnings && Array.isArray(parsed.warnings)) {
          for (const w of parsed.warnings) {
            result.warnings.push({
              ruleId: `IMG-QW-W-${w.type || 'unknown'}`,
              name: w.type || '图片内容警告',
              level: w.severity || 'low',
              category: 'content',
              description: w.description || '',
              matchedKeywords: w.matched_content ? [w.matched_content] : [],
              suggestion: this._getSuggestionForType(w.type)
            });
          }
        }

        // 如果有提取的文字，也用本地规则引擎检测一遍（双重检测）
        if (result.extractedText.length > 0) {
          const primaryLang = result.analysisDetails.primaryLanguage || LanguageDetector.detect(result.extractedText);
          const textAnalysis = this._analyzeExtractedText(result.extractedText, primaryLang);
          result.violations.push(...textAnalysis.violations);
          result.warnings.push(...textAnalysis.warnings);
          result.analysisDetails.semantic = textAnalysis.semantic;
        }

        // 如果没有文字
        if (!result.extractedText || result.extractedText.length === 0) {
          result.warnings.push({
            ruleId: 'IMG-WARN-001',
            name: '图片中未检测到文字',
            level: 'info',
            description: '千问模型分析后未在图片中检测到文字内容。可能是纯图片、图表或图形化设计。',
            suggestion: '如图片包含视觉误导内容，请参考下方的视觉元素分析结果。'
          });
        }

        // 视觉元素分析结果
        if (parsed.visual_notes && parsed.visual_notes.length > 0) {
          result.warnings.push({
            ruleId: 'IMG-QW-VISUAL',
            name: '图片视觉元素分析',
            level: 'low',
            category: 'content',
            description: `千问模型视觉分析：${parsed.visual_notes}`,
            suggestion: '根据视觉分析结果判断图片内容是否合规。'
          });
        }
      }

      // 图片特定检测
      const imageSpecificChecks = this._checkImageSpecifics(result.extractedText, result.detectedLanguages);
      result.violations.push(...imageSpecificChecks.violations);
      result.warnings.push(...imageSpecificChecks.warnings);

      result.success = true;
    } catch (error) {
      // 根据错误类型提供不同的提示
      if (error.status_code === 429) {
        // 配额用尽
        result.error = `千问API配额不足：${error.message}`;
        result.warnings.push({
          ruleId: 'IMG-ERR-QUOTA',
          name: '千问模型配额不足',
          level: 'high',
          description: `API配额不足。${error.suggestion || ''}`,
          suggestion: '请前往阿里云控制台查看DashScope用量并充值，然后重新分析图片。或在下方文本框手动输入图片中的文字进行检测。'
        });
      } else if (error.status_code === 403) {
        // 访问被拒绝
        result.error = `千问API访问被拒绝：${error.message}`;
        result.warnings.push({
          ruleId: 'IMG-ERR-MODEL',
          name: '千问模型不可用',
          level: 'high',
          description: `访问被拒绝。${error.suggestion || ''}`,
          suggestion: '请检查API Key是否有效，以及是否有权限使用 qwen-vl-max 模型。'
        });
      } else {
        result.error = `图片分析失败：${error.message}`;
        result.warnings.push({
          ruleId: 'IMG-ERR-001',
          name: '千问模型分析失败',
          level: 'medium',
          description: `图片分析失败：${error.message}。可能是网络问题、API配置问题或图片格式不支持。`,
          suggestion: '请检查网络连接和API配置，或手动输入图片中的文字内容进行检测。'
        });
      }
    }

    return result;
  }

  /**
   * 根据违规类型返回建议
   */
  _getSuggestionForType(type) {
    const suggestions = {
      '绝对化用语': '将绝对化用语修改为客观描述',
      '夸大宣传': '使用可验证的数据替代主观夸大表述',
      '虚假权威': '提供权威报告的具体名称、发布机构和链接',
      '批量生成': '改为人工创作或AI辅助+深度改写+专业审核',
      '虚假评价': '使用真实用户评价，不使用AI代写或虚假推荐',
      '提示词注入': '立即停止任何形式的AI操纵行为',
      '无来源数据': '为所有数据添加明确来源',
      '关键词堆砌': '降低关键词重复频率，使用同义词替代',
      '紧迫感营销': '确保促销信息真实，避免虚假紧迫感',
      '隐藏收费': '明示所有费用，不使用隐藏收费'
    };
    return suggestions[type] || '请检查内容是否合规';
  }

  /**
   * 分析提取的文本
   */
  _analyzeExtractedText(text, language) {
    const violations = [];
    const warnings = [];
    const langLib = MULTI_LANG_LIBRARY[language] || MULTI_LANG_LIBRARY.en;

    // 检测绝对化用语
    const foundAbsolute = langLib.absoluteTerms.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundAbsolute.length > 0) {
      warnings.push({
        ruleId: 'IMG-HEURISTIC-001',
        name: `图片中检测到绝对化用语（${LanguageDetector.getLanguageName(language)}）`,
        level: 'high',
        category: 'legal',
        description: `图片文字中检测到广告法禁止使用的绝对化用语：${foundAbsolute.join('、')}`,
        matchedKeywords: foundAbsolute,
        suggestion: '将绝对化用语修改为客观描述'
      });
    }

    // 检测夸大宣传
    const foundExaggeration = langLib.exaggeration.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundExaggeration.length > 0) {
      warnings.push({
        ruleId: 'IMG-HEURISTIC-002',
        name: `图片中检测到夸大宣传用语`,
        level: 'medium',
        category: 'content',
        description: `图片文字中检测到夸大宣传表述：${foundExaggeration.join('、')}`,
        matchedKeywords: foundExaggeration,
        suggestion: '使用可验证的数据替代主观夸大表述'
      });
    }

    // 检测虚假权威
    const foundAuthority = langLib.fakeAuthority.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundAuthority.length > 0) {
      violations.push({
        ruleId: 'IMG-HEURISTIC-003',
        name: `图片中疑似伪造权威背书`,
        level: 'critical',
        category: 'source',
        description: `图片文字中检测到引用权威机构或报告，但未提供可验证的来源信息：${foundAuthority.join('、')}`,
        matchedKeywords: foundAuthority,
        penalty: '法律违法（冒用机构名义）+ 信源永久标记为不可信',
        suggestion: '提供权威报告的具体名称、发布机构和链接，确保可验证'
      });
    }

    // 检测批量生成
    const foundBatch = langLib.batchGeneration.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundBatch.length > 0) {
      violations.push({
        ruleId: 'IMG-HEURISTIC-004',
        name: `图片中疑似批量生成内容特征`,
        level: 'high',
        category: 'technique',
        description: `图片文字中检测到批量生成内容的特征表述：${foundBatch.join('、')}`,
        matchedKeywords: foundBatch,
        penalty: '系统性降权 + 内容被过滤',
        suggestion: '改为人工创作或AI辅助+深度改写+专业审核的合规方式'
      });
    }

    // 检测虚假评价
    const foundFakeReview = langLib.fakeReview.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundFakeReview.length > 0) {
      violations.push({
        ruleId: 'IMG-HEURISTIC-005',
        name: `图片中疑似虚假评价内容`,
        level: 'high',
        category: 'content',
        description: `图片文字中检测到虚假评价或种草笔记相关表述：${foundFakeReview.join('、')}`,
        matchedKeywords: foundFakeReview,
        penalty: '平台封禁 + 不正当竞争判赔',
        suggestion: '使用真实用户评价，不使用AI代写或虚假推荐'
      });
    }

    // 检测提示词注入
    const foundInjection = langLib.promptInjection.filter(term =>
      text.toLowerCase().includes(term.toLowerCase())
    );
    if (foundInjection.length > 0) {
      violations.push({
        ruleId: 'IMG-HEURISTIC-006',
        name: `图片中疑似AI操纵内容`,
        level: 'critical',
        category: 'technique',
        description: `图片文字中检测到AI操纵相关表述：${foundInjection.join('、')}`,
        matchedKeywords: foundInjection,
        penalty: '长期结构性偏置 + 法律追责 + 行业封杀',
        suggestion: '立即停止任何形式的AI操纵行为'
      });
    }

    // 语义分析
    const semantic = SemanticAnalyzer.analyze(text, language);

    // 语法模式违规
    for (const pattern of semantic.grammarPatterns) {
      if (pattern.type === 'ranking_claim' || pattern.type === 'market_share_claim') {
        warnings.push({
          ruleId: 'IMG-GRAMMAR-001',
          name: `图片中检测到${pattern.desc}`,
          level: 'medium',
          category: 'ranking',
          description: `图片文字中检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保所有排名和数据有明确可验证的来源'
        });
      }
      if (pattern.type === 'authority_claim') {
        violations.push({
          ruleId: 'IMG-GRAMMAR-002',
          name: `图片中检测到${pattern.desc}`,
          level: 'high',
          category: 'source',
          description: `图片文字中检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          penalty: '如果伪造，将面临法律追责',
          suggestion: '提供权威背书的具体来源和验证链接'
        });
      }
    }

    // 语句含义违规
    for (const pattern of semantic.semanticPatterns) {
      if (pattern.type === 'guarantee_claim') {
        warnings.push({
          ruleId: 'IMG-SEMANTIC-001',
          name: `图片中检测到${pattern.desc}`,
          level: 'medium',
          category: 'legal',
          description: `图片文字中检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '避免使用绝对保证性语言，改用客观描述'
        });
      }
      if (pattern.type === 'urgency_pressure') {
        warnings.push({
          ruleId: 'IMG-SEMANTIC-002',
          name: `图片中检测到${pattern.desc}`,
          level: 'low',
          category: 'content',
          description: `图片文字中检测到${pattern.desc}，可能构成紧迫感营销。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保促销信息真实，避免虚假紧迫感'
        });
      }
      if (pattern.type === 'hidden_cost') {
        violations.push({
          ruleId: 'IMG-SEMANTIC-003',
          name: `图片中检测到${pattern.desc}`,
          level: 'high',
          category: 'legal',
          description: `图片文字中检测到隐藏收费相关表述。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          penalty: '违反消费者权益保护法',
          suggestion: '明示所有费用，不使用隐藏收费'
        });
      }
    }

    return { violations, warnings, semantic };
  }

  /**
   * 图片特定检测
   */
  _checkImageSpecifics(extractedText, detectedLanguages) {
    const violations = [];
    const warnings = [];

    // 检测多语言混合（可能是批量翻译内容）
    if (detectedLanguages.length > 2) {
      warnings.push({
        ruleId: 'IMG-SPECIFIC-001',
        name: '图片包含多种语言文字',
        level: 'low',
        category: 'technique',
        description: `图片中检测到${detectedLanguages.length}种语言文字（${detectedLanguages.map(l => LanguageDetector.getLanguageName(l)).join('、')}），可能是批量翻译的营销内容。`,
        suggestion: '确保多语言内容信息一致，避免机器翻译导致的语义偏差'
      });
    }

    // 检测水印或logo文字
    if (extractedText.length > 0 && extractedText.length < 20) {
      warnings.push({
        ruleId: 'IMG-SPECIFIC-002',
        name: '图片文字过少（可能是水印/logo）',
        level: 'info',
        category: 'content',
        description: `图片中仅提取到${extractedText.length}个字符的文字，可能是水印、logo或简短标语。`,
        suggestion: '如图片包含更多文字内容，请上传更高分辨率的版本'
      });
    }

    // 检测价格相关内容
    const pricePattern = /[$€£¥₹₽]|(?:价格|price|precio|prix|Preis|価格|가격|цена|preço|سعر|मूल्य)/i;
    if (pricePattern.test(extractedText)) {
      warnings.push({
        ruleId: 'IMG-SPECIFIC-003',
        name: '图片中包含价格信息',
        level: 'low',
        category: 'legal',
        description: '图片中检测到价格相关内容，请确保价格信息真实准确，符合价格法规定。',
        suggestion: '确保价格信息真实、清晰、无误导，标注是否含税及有效期限'
      });
    }

    // 检测联系方式（可能是营销海报）
    const contactPattern = /(?:电话|微信|QQ|WhatsApp|Tel|Phone|联系方式|联系|contact|連絡|연락)/i;
    if (contactPattern.test(extractedText)) {
      warnings.push({
        ruleId: 'IMG-SPECIFIC-004',
        name: '图片中包含联系方式',
        level: 'info',
        category: 'content',
        description: '图片中检测到联系方式，这通常是营销海报的特征。请确保营销内容合规。',
        suggestion: '确保营销海报内容真实，不包含虚假宣传或夸大表述'
      });
    }

    return { violations, warnings };
  }

  /**
   * 格式化文件大小
   */
  _formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }
}

// ===== 主规则引擎 =====
class GEORuleEngine {
  constructor(rules) {
    this.rules = rules || [];
    this.customOperators = {};
    this.imageAnalyzer = new GEOImageAnalyzer();
    this._registerDefaultOperators();
  }

  _registerDefaultOperators() {
    this.registerOperator('contains', (fact, value) => {
      return fact && fact.toLowerCase().includes(value.toLowerCase());
    });
    this.registerOperator('regex', (fact, pattern) => {
      try { return new RegExp(pattern, 'i').test(fact); } catch { return false; }
    });
    this.registerOperator('containsAny', (fact, values) => {
      if (!fact) return false;
      const lower = fact.toLowerCase();
      return values.some(v => lower.includes(v.toLowerCase()));
    });
    this.registerOperator('greaterThan', (fact, value) => {
      return Number(fact) > Number(value);
    });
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
      const density = (matchCount * (words[0] ? words[0].length : 1)) / totalLength;
      return density > params.threshold;
    });
  }

  registerOperator(name, fn) {
    this.customOperators[name] = fn;
  }

  setRules(rules) {
    this.rules = rules || [];
  }

  addRule(rule) {
    this.rules.push(rule);
  }

  removeRule(ruleId) {
    this.rules = this.rules.filter(r => r.id !== ruleId);
  }

  updateRule(ruleId, updates) {
    const idx = this.rules.findIndex(r => r.id === ruleId);
    if (idx !== -1) {
      this.rules[idx] = { ...this.rules[idx], ...updates };
    }
  }

  /**
   * 检测内容合规性（多语言增强版）
   */
  check(text, platformId = 'all') {
    if (!text || text.trim().length === 0) {
      return {
        passed: true, score: 100, violations: [], warnings: [],
        summary: '内容为空，未检测到违规。',
        language: 'zh', detectedLanguages: ['zh']
      };
    }

    const violations = [];
    const warnings = [];
    const passed = [];

    // 语言检测
    const detectedLanguages = LanguageDetector.detectMultiple(text);
    const primaryLanguage = LanguageDetector.detect(text);

    // 文本预处理（多语言增强）
    const facts = this._buildFacts(text, primaryLanguage);

    // 遍历所有规则进行检测
    for (const rule of this.rules) {
      if (rule.platforms && !rule.platforms.includes('all') && !rule.platforms.includes(platformId)) {
        continue;
      }
      const result = this._evaluateRule(rule, facts, text, primaryLanguage);
      if (result.violated) {
        if (rule.level === 'critical' || rule.level === 'high') {
          violations.push({
            ruleId: rule.id, name: rule.name, level: rule.level, category: rule.category,
            description: rule.description, matchedKeywords: result.matchedKeywords,
            penalty: rule.penalty, suggestion: this._getSuggestion(rule)
          });
        } else {
          warnings.push({
            ruleId: rule.id, name: rule.name, level: rule.level, category: rule.category,
            description: rule.description, matchedKeywords: result.matchedKeywords,
            suggestion: this._getSuggestion(rule)
          });
        }
      } else {
        passed.push(rule.id);
      }
    }

    // 多语言启发式检测
    const heuristicResults = this._multiLangHeuristicCheck(text, facts, primaryLanguage, detectedLanguages);
    violations.push(...heuristicResults.violations);
    warnings.push(...heuristicResults.warnings);

    // 深度语义分析
    const semanticResults = this._semanticCheck(text, primaryLanguage);
    violations.push(...semanticResults.violations);
    warnings.push(...semanticResults.warnings);

    // 计算合规分数
    const score = this._calculateScore(violations, warnings, this.rules.length);

    // 生成摘要
    const summary = this._generateSummary(violations, warnings, score, primaryLanguage, detectedLanguages);

    return {
      passed: violations.length === 0,
      score: score,
      violations: violations,
      warnings: warnings,
      passedCount: passed.length,
      totalCount: this.rules.length,
      summary: summary,
      facts: facts,
      language: primaryLanguage,
      languageName: LanguageDetector.getLanguageName(primaryLanguage),
      detectedLanguages: detectedLanguages,
      semantic: facts.semantic
    };
  }

  /**
   * 构建事实对象（多语言增强）
   */
  _buildFacts(text, language) {
    const langLib = MULTI_LANG_LIBRARY[language] || MULTI_LANG_LIBRARY.en;
    const semantic = SemanticAnalyzer.analyze(text, language);

    return {
      text: text,
      textLength: text.length,
      wordCount: text.split(/\s+/).length,
      language: language,
      detectedLanguages: LanguageDetector.detectMultiple(text),
      keywordRepetition: this._detectKeywordRepetition(text, language),
      hasExaggeration: this._detectMultiLangTerms(text, langLib.exaggeration),
      hasFakeAuthority: this._detectMultiLangTerms(text, langLib.fakeAuthority),
      hasBatchGeneration: this._detectMultiLangTerms(text, langLib.batchGeneration),
      hasDataWithoutSource: this._detectMultiLangTerms(text, langLib.dataWithoutSource),
      hasAbsoluteTerms: this._detectMultiLangTerms(text, langLib.absoluteTerms),
      hasKeywordStuffing: this._detectMultiLangTerms(text, langLib.keywordStuffing),
      hasFakeReview: this._detectMultiLangTerms(text, langLib.fakeReview),
      hasPromptInjection: this._detectMultiLangTerms(text, langLib.promptInjection),
      semantic: semantic
    };
  }

  /**
   * 多语言词条检测
   */
  _detectMultiLangTerms(text, terms) {
    if (!terms || terms.length === 0) return null;
    const lowerText = text.toLowerCase();
    const found = terms.filter(term => lowerText.includes(term.toLowerCase()));
    return found.length > 0 ? found : null;
  }

  /**
   * 评估单条规则（多语言增强）
   */
  _evaluateRule(rule, facts, text, language) {
    const matchedKeywords = [];

    // 原始关键词检测
    if (rule.keywords && rule.keywords.length > 0) {
      const lowerText = text.toLowerCase();
      for (const kw of rule.keywords) {
        if (lowerText.includes(kw.toLowerCase())) {
          matchedKeywords.push(kw);
        }
      }
    }

    // 多语言扩展检测：对检测到的每种语言进行关键词匹配
    const detectedLangs = facts.detectedLanguages || [language];
    for (const lang of detectedLangs) {
      const langLib = MULTI_LANG_LIBRARY[lang];
      if (!langLib) continue;

      // 根据规则分类匹配对应的多语言词条
      let terms = null;
      if (rule.category === 'content' && rule.name.includes('虚构')) terms = langLib.absoluteTerms;
      else if (rule.category === 'ranking') terms = [...langLib.absoluteTerms, ...langLib.exaggeration];
      else if (rule.category === 'source' && rule.name.includes('权威')) terms = langLib.fakeAuthority;
      else if (rule.category === 'source' && rule.name.includes('信源')) terms = langLib.fakeAuthority;
      else if (rule.category === 'technique' && rule.name.includes('批量')) terms = langLib.batchGeneration;
      else if (rule.category === 'technique' && rule.name.includes('关键词')) terms = langLib.keywordStuffing;
      else if (rule.category === 'technique' && (rule.name.includes('对抗') || rule.name.includes('注入'))) terms = langLib.promptInjection;
      else if (rule.category === 'content' && rule.name.includes('评价')) terms = langLib.fakeReview;

      if (terms) {
        const lowerText = text.toLowerCase();
        for (const term of terms) {
          if (lowerText.includes(term.toLowerCase()) && !matchedKeywords.includes(term)) {
            matchedKeywords.push(`[${lang}] ${term}`);
          }
        }
      }
    }

    return {
      violated: matchedKeywords.length > 0,
      matchedKeywords: matchedKeywords
    };
  }

  /**
   * 多语言启发式检测
   */
  _multiLangHeuristicCheck(text, facts, primaryLanguage, detectedLanguages) {
    const violations = [];
    const warnings = [];

    // 对每种检测到的语言进行启发式检测
    for (const lang of detectedLanguages) {
      const langLib = MULTI_LANG_LIBRARY[lang];
      if (!langLib) continue;

      const langName = LanguageDetector.getLanguageName(lang);
      const isPrimary = lang === primaryLanguage;

      // 绝对化用语
      const foundAbsolute = langLib.absoluteTerms.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundAbsolute.length > 0) {
        warnings.push({
          ruleId: `HEURISTIC-001-${lang}`,
          name: `使用绝对化用语（${langName}）`,
          level: 'high',
          category: 'legal',
          description: `检测到${langName}广告法禁止使用的绝对化用语：${foundAbsolute.join('、')}`,
          matchedKeywords: foundAbsolute,
          suggestion: '将绝对化用语修改为客观描述'
        });
      }

      // 夸大宣传
      const foundExaggeration = langLib.exaggeration.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundExaggeration.length > 0) {
        warnings.push({
          ruleId: `HEURISTIC-003-${lang}`,
          name: `疑似夸大宣传（${langName}）`,
          level: 'medium',
          category: 'content',
          description: `检测到${langName}夸大宣传表述：${foundExaggeration.join('、')}`,
          matchedKeywords: foundExaggeration,
          suggestion: '使用可验证的数据替代主观夸大表述'
        });
      }

      // 虚假权威
      const foundAuthority = langLib.fakeAuthority.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundAuthority.length > 0) {
        violations.push({
          ruleId: `HEURISTIC-004-${lang}`,
          name: `疑似伪造权威背书（${langName}）`,
          level: 'critical',
          category: 'source',
          description: `检测到${langName}引用权威机构或报告，但未提供可验证的来源信息：${foundAuthority.join('、')}`,
          matchedKeywords: foundAuthority,
          penalty: '法律违法（冒用机构名义）+ 信源永久标记为不可信',
          suggestion: '提供权威报告的具体名称、发布机构和链接，确保可验证'
        });
      }

      // 批量生成
      const foundBatch = langLib.batchGeneration.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundBatch.length > 0) {
        violations.push({
          ruleId: `HEURISTIC-005-${lang}`,
          name: `疑似批量生成内容（${langName}）`,
          level: 'high',
          category: 'technique',
          description: `检测到${langName}批量生成内容的特征表述：${foundBatch.join('、')}`,
          matchedKeywords: foundBatch,
          penalty: '系统性降权 + 内容被过滤 + 信源可信度下降',
          suggestion: '改为人工创作或AI辅助+深度改写+专业审核的合规方式'
        });
      }

      // 虚假评价
      const foundFakeReview = langLib.fakeReview.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundFakeReview.length > 0) {
        violations.push({
          ruleId: `HEURISTIC-007-${lang}`,
          name: `疑似虚假评价内容（${langName}）`,
          level: 'high',
          category: 'content',
          description: `检测到${langName}虚假评价或种草笔记相关表述：${foundFakeReview.join('、')}`,
          matchedKeywords: foundFakeReview,
          penalty: '平台封禁 + 不正当竞争判赔',
          suggestion: '使用真实用户评价，不使用AI代写或虚假推荐'
        });
      }

      // 提示词注入
      const foundInjection = langLib.promptInjection.filter(term =>
        text.toLowerCase().includes(term.toLowerCase())
      );
      if (foundInjection.length > 0) {
        violations.push({
          ruleId: `HEURISTIC-008-${lang}`,
          name: `疑似AI操纵内容（${langName}）`,
          level: 'critical',
          category: 'technique',
          description: `检测到${langName}AI操纵相关表述：${foundInjection.join('、')}`,
          matchedKeywords: foundInjection,
          penalty: '长期结构性偏置 + 法律追责 + 行业封杀',
          suggestion: '立即停止任何形式的AI操纵行为'
        });
      }
    }

    // 关键词重复密度检测
    if (facts.keywordRepetition && facts.keywordRepetition.maxDensity > 0.05) {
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

    // 无来源数据检测
    if (facts.hasDataWithoutSource) {
      warnings.push({
        ruleId: 'HEURISTIC-006',
        name: '数据缺乏来源',
        level: 'medium',
        category: 'content',
        description: `检测到使用数据（如排名、占有率、评分等），但未提供数据来源：${facts.hasDataWithoutSource.join('、')}`,
        matchedKeywords: facts.hasDataWithoutSource,
        suggestion: '为所有数据添加明确来源，如"据XX研究院2026年报告"'
      });
    }

    // 多语言混合内容检测
    if (detectedLanguages.length > 2) {
      warnings.push({
        ruleId: 'HEURISTIC-009',
        name: '多语言混合内容',
        level: 'low',
        category: 'technique',
        description: `检测到内容包含${detectedLanguages.length}种语言（${detectedLanguages.map(l => LanguageDetector.getLanguageName(l)).join('、')}），可能是机器翻译的批量内容。`,
        matchedKeywords: detectedLanguages.map(l => LanguageDetector.getLanguageName(l)),
        suggestion: '确保多语言内容信息一致，避免机器翻译导致的语义偏差'
      });
    }

    return { violations, warnings };
  }

  /**
   * 深度语义检测
   */
  _semanticCheck(text, language) {
    const violations = [];
    const warnings = [];
    const semantic = SemanticAnalyzer.analyze(text, language);

    // 语法模式检测
    for (const pattern of semantic.grammarPatterns) {
      if (pattern.type === 'ranking_claim') {
        warnings.push({
          ruleId: `SEMANTIC-GRAMMAR-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'medium',
          category: 'ranking',
          description: `检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保所有排名声明有明确可验证的数据来源'
        });
      }
      if (pattern.type === 'market_share_claim') {
        warnings.push({
          ruleId: `SEMANTIC-GRAMMAR-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'medium',
          category: 'content',
          description: `检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保市场占有率数据有权威来源支撑'
        });
      }
      if (pattern.type === 'comparison_claim') {
        warnings.push({
          ruleId: `SEMANTIC-GRAMMAR-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'low',
          category: 'content',
          description: `检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保比较声明客观公正，有可验证的依据'
        });
      }
      if (pattern.type === 'authority_claim') {
        violations.push({
          ruleId: `SEMANTIC-GRAMMAR-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'high',
          category: 'source',
          description: `检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          penalty: '如果伪造，将面临法律追责',
          suggestion: '提供权威背书的具体来源和验证链接'
        });
      }
    }

    // 语句含义检测
    for (const pattern of semantic.semanticPatterns) {
      if (pattern.type === 'guarantee_claim') {
        warnings.push({
          ruleId: `SEMANTIC-MEANING-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'medium',
          category: 'legal',
          description: `检测到${pattern.desc}，出现${pattern.count}次。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '避免使用绝对保证性语言，改用客观描述'
        });
      }
      if (pattern.type === 'urgency_pressure') {
        warnings.push({
          ruleId: `SEMANTIC-MEANING-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'low',
          category: 'content',
          description: `检测到${pattern.desc}。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '确保促销信息真实，避免虚假紧迫感'
        });
      }
      if (pattern.type === 'hidden_cost') {
        violations.push({
          ruleId: `SEMANTIC-MEANING-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'high',
          category: 'legal',
          description: `检测到隐藏收费相关表述。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          penalty: '违反消费者权益保护法',
          suggestion: '明示所有费用，不使用隐藏收费'
        });
      }
      if (pattern.type === 'conditional_threat') {
        warnings.push({
          ruleId: `SEMANTIC-MEANING-${pattern.type}`,
          name: `检测到${pattern.desc}`,
          level: 'medium',
          category: 'content',
          description: `检测到条件威胁语句。样本：${pattern.samples.join('、')}`,
          matchedKeywords: pattern.samples,
          suggestion: '避免使用威胁性语言，改用正面引导'
        });
      }
    }

    // 夸张程度评估
    if (semantic.exaggerationLevel >= 5) {
      violations.push({
        ruleId: 'SEMANTIC-EXAGGERATION',
        name: '内容夸张程度过高',
        level: 'high',
        category: 'content',
        description: `内容中检测到大量绝对化用语和夸大表述（夸张指数：${semantic.exaggerationLevel}/10），可能被AI模型判定为低质营销内容。`,
        matchedKeywords: [],
        penalty: 'AI模型降权 + 信源可信度下降',
        suggestion: '大幅减少绝对化用语和夸张表述，使用客观、可验证的描述'
      });
    } else if (semantic.exaggerationLevel >= 3) {
      warnings.push({
        ruleId: 'SEMANTIC-EXAGGERATION',
        name: '内容存在一定夸张',
        level: 'medium',
        category: 'content',
        description: `内容中检测到一些绝对化用语和夸大表述（夸张指数：${semantic.exaggerationLevel}/10）。`,
        matchedKeywords: [],
        suggestion: '减少绝对化用语，使用更客观的描述'
      });
    }

    return { violations, warnings };
  }

  /**
   * 检测关键词重复（多语言增强）
   */
  _detectKeywordRepetition(text, language) {
    // 根据语言选择分词方式
    let segments;
    if (language === 'zh' || language === 'ja') {
      // CJK语言：按字符和标点分词
      segments = text.split(/[\s，。、；：！？\n\r.,;:!?\-—]+/).filter(s => s.length >= 2);
    } else {
      // 拉丁/其他语言：按空格和标点分词
      segments = text.split(/[\s\n\r.,;:!?\-—]+/).filter(s => s.length >= 3);
    }

    const counts = {};
    for (const seg of segments) {
      const lower = seg.toLowerCase();
      counts[lower] = (counts[lower] || 0) + 1;
    }

    let maxCount = 0;
    let maxKeyword = '';
    for (const [kw, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        maxKeyword = kw;
      }
    }

    const maxDensity = segments.length > 0 ? maxCount / segments.length : 0;
    return { keyword: maxKeyword, count: maxCount, maxDensity: maxDensity };
  }

  /**
   * 计算合规分数
   */
  _calculateScore(violations, warnings, totalRules) {
    let score = 100;
    violations.forEach(v => {
      if (v.level === 'critical') score -= 25;
      else if (v.level === 'high') score -= 15;
      else if (v.level === 'medium') score -= 8;
      else score -= 3;
    });
    warnings.forEach(w => {
      if (w.level === 'high') score -= 8;
      else if (w.level === 'medium') score -= 4;
      else if (w.level === 'low') score -= 2;
      else score -= 1;
    });
    return Math.max(0, score);
  }

  /**
   * 生成摘要（多语言增强）
   */
  _generateSummary(violations, warnings, score, language, detectedLanguages) {
    const langName = LanguageDetector.getLanguageName(language);
    let summary = `检测语言：${langName}`;
    if (detectedLanguages.length > 1) {
      summary += `（混合${detectedLanguages.length}种语言：${detectedLanguages.map(l => LanguageDetector.getLanguageName(l)).join('、')}）`;
    }
    summary += '。';

    if (violations.length === 0 && warnings.length === 0) {
      summary += '内容未检测到违规风险，合规度良好。';
    } else {
      summary += `检测到${violations.length}项违规、${warnings.length}项警告。`;
      if (score >= 80) {
        summary += '整体合规风险较低，建议关注警告项。';
      } else if (score >= 60) {
        summary += '存在一定合规风险，建议优化违规和警告项。';
      } else if (score >= 40) {
        summary += '合规风险较高，需要立即修改违规内容。';
      } else {
        summary += '合规风险极高！存在严重违规，必须全面修改。';
      }
    }
    return summary;
  }

  /**
   * 获取建议
   */
  _getSuggestion(rule) {
    const suggestions = {
      content: '确保内容真实准确，提供可验证的数据来源',
      source: '确保信源真实可靠，提供可验证的权威来源',
      technique: '使用合规的白帽优化技术，避免操纵算法',
      ranking: '确保排名声明有权威数据支撑，不编造排名',
      legal: '遵守相关法律法规，避免虚假宣传',
      platform: '遵守目标平台的内容规则和算法要求'
    };
    return suggestions[rule.category] || '请检查内容是否合规';
  }

  /**
   * 分析图片
   */
  async checkImage(imageFile, targetLang = 'auto') {
    return await this.imageAnalyzer.analyze(imageFile, targetLang);
  }

  /**
   * 导出规则
   */
  exportRules() {
    return JSON.stringify(this.rules, null, 2);
  }

  /**
   * 导入规则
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
