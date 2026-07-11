/**
 * ============================================
 * GEO宪法智能体 - 通义千问 API 代理服务器
 * Proxy Server for Qwen Vision API (DashScope)
 * ============================================
 * 用途：
 * 1. 解决浏览器CORS跨域限制
 * 2. 安全保管千问API Key（不在前端暴露）
 * 3. 转发图片分析请求到通义千问 DashScope API
 * 4. 同时提供静态文件服务
 *
 * 使用方式：
 *   QWEN_API_KEY=你的API Key node server.js
 *   或创建 .env 文件写入 QWEN_API_KEY=你的Key
 *
 * 无需安装任何依赖，纯Node.js内置模块
 * ============================================
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// ===== 配置 =====
const PORT = process.env.PORT || 3000;
const QWEN_API_URL = 'dashscope.aliyuncs.com';
const QWEN_API_PATH = '/compatible-mode/v1/chat/completions';
const QWEN_MODEL = 'qwen-vl-max';

// ===== 尝试加载.env文件 =====
function loadEnvFile() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    const lines = content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.substring(0, eqIdx).trim();
      const value = trimmed.substring(eqIdx + 1).trim();
      if (key === 'QWEN_API_KEY' && !process.env.QWEN_API_KEY) {
        process.env.QWEN_API_KEY = value;
      }
    }
  }
}
loadEnvFile();

const API_KEY = process.env.QWEN_API_KEY || '';

// ===== MIME类型映射 =====
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.md': 'text/markdown; charset=utf-8'
};

// ===== 静态文件服务 =====
function serveStatic(req, res) {
  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(__dirname, filePath);

  // 安全检查：防止目录遍历
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(data);
  });
}

// ===== 千问API代理 =====
function proxyToQwen(req, res) {
  if (!API_KEY) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      error: '千问API Key未配置',
      message: '请在server.js同目录下创建.env文件，写入 QWEN_API_KEY=你的Key，或通过环境变量 QWEN_API_KEY 传入'
    }));
    return;
  }

  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    try {
      const requestData = JSON.parse(body);
      const { image_base64, mime_type, target_lang } = requestData;

      if (!image_base64) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '缺少image_base64参数' }));
        return;
      }

      // 构建千问API请求（OpenAI兼容格式）
      const systemPrompt = buildSystemPrompt(target_lang);
      const dataUrl = `data:${mime_type || 'image/jpeg'};base64,${image_base64}`;

      const payload = JSON.stringify({
        model: QWEN_MODEL,
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: '请分析这张图片中是否存在GEO推广违规内容，按照系统提示的JSON格式返回结果。'
              },
              {
                type: 'image_url',
                image_url: { url: dataUrl }
              }
            ]
          }
        ],
        max_tokens: 4096,
        temperature: 0.1
      });

      const options = {
        hostname: QWEN_API_URL,
        port: 443,
        path: QWEN_API_PATH,
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      };

      const proxyReq = https.request(options, proxyRes => {
        let responseData = '';
        proxyRes.on('data', chunk => { responseData += chunk; });
        proxyRes.on('end', () => {
          // 设置CORS头
          res.writeHead(proxyRes.statusCode, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          });

          // 检查千问API返回的错误
          try {
            const parsed = JSON.parse(responseData);

            // DashScope OpenAI兼容格式的错误返回
            if (parsed.error) {
              const errorObj = parsed.error;
              const errorCode = errorObj.code || '';
              const errorMsg = errorObj.message || '';

              // 访问被拒绝
              if (errorCode === 'access_denied' || proxyRes.statusCode === 403) {
                res.end(JSON.stringify({
                  error: '千问API访问被拒绝',
                  status_code: 403,
                  message: `访问被拒绝：${errorMsg}`,
                  suggestion: '请检查API Key是否有效，以及是否有权限使用 qwen-vl-max 模型。'
                }));
                return;
              }

              // 配额用尽
              if (errorMsg.includes('quota') || errorMsg.includes('余额') || errorMsg.includes('配额') || proxyRes.statusCode === 429) {
                res.end(JSON.stringify({
                  error: '千问API配额不足',
                  status_code: 429,
                  message: `API配额不足：${errorMsg}`,
                  suggestion: '请前往阿里云控制台查看DashScope用量并充值：https://dashscope.console.aliyun.com/',
                  fallback_available: true
                }));
                return;
              }

              // 其他API错误
              res.end(JSON.stringify({
                error: '千问API错误',
                status_code: proxyRes.statusCode,
                message: errorMsg,
                code: errorCode,
                suggestion: '请检查API Key和请求参数是否正确。'
              }));
              return;
            }
          } catch (e) {
            // JSON解析失败，直接返回原始数据
          }

          res.end(responseData);
        });
      });

      proxyReq.on('error', err => {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          error: '千问API请求失败',
          message: err.message
        }));
      });

      proxyReq.write(payload);
      proxyReq.end();

    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        error: '请求解析失败',
        message: err.message
      }));
    }
  });
}

// ===== 构建系统提示词 =====
function buildSystemPrompt(targetLang) {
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

// ===== 健康检查 =====
function healthCheck(req, res) {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: 'ok',
    qwen_configured: !!API_KEY,
    model: QWEN_MODEL,
    timestamp: new Date().toISOString()
  }));
}

// ===== 主服务器 =====
const server = http.createServer((req, res) => {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 处理OPTIONS预检请求
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  // API路由
  if (url.pathname === '/api/analyze-image' && req.method === 'POST') {
    proxyToQwen(req, res);
    return;
  }

  if (url.pathname === '/api/health' && req.method === 'GET') {
    healthCheck(req, res);
    return;
  }

  // 静态文件
  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log('========================================');
  console.log('  GEO宪法智能体 - 代理服务器已启动');
  console.log('========================================');
  console.log(`  访问地址: http://localhost:${PORT}`);
  console.log(`  千问API: ${API_KEY ? '已配置' : '未配置'}`);
  console.log(`  使用模型: ${QWEN_MODEL}`);
  if (!API_KEY) {
    console.log('');
    console.log('  ⚠️  千问API Key未配置！');
    console.log('  请在当前目录创建 .env 文件，写入:');
    console.log('  QWEN_API_KEY=你的API Key');
    console.log('  或通过环境变量启动:');
    console.log('  QWEN_API_KEY=你的API Key node server.js');
  }
  console.log('========================================');
});
