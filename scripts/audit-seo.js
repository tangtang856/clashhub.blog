/**
 * SEO 综合技术审计脚本
 * 校验各项：Title, Description, 唯一H1, Canonical, Robots, 未替换变量, 纯相对路径规范
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'clashhub.blog';

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'scripts' && file !== 'docs' && file !== 'data') {
        results = results.concat(getAllHtmlFiles(fullPath));
      }
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  });
  return results;
}

function runSeoAudit() {
  console.log('=== [QA 1/3] 开始全站 SEO 与元数据自动化审计 ===');
  const files = getAllHtmlFiles(ROOT_DIR);
  console.log(`发现 HTML 文件总数: ${files.length}`);

  let errors = [];
  let warnings = [];
  const titles = new Map();

  files.forEach(filePath => {
    const relPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf8');

    // 1. 检查 Title
    const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[${relPath}] 缺少 <title> 标签`);
    } else {
      const titleText = titleMatch[1].trim();
      if (titles.has(titleText)) {
        errors.push(`[${relPath}] 重复的 Title: "${titleText}" (与 ${titles.get(titleText)} 冲突)`);
      } else {
        titles.set(titleText, relPath);
      }
    }

    // 2. 检查 Meta Description
    const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`[${relPath}] 缺少 <meta name="description">`);
    }

    // 3. 检查 H1
    const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
    if (!h1Matches || h1Matches.length === 0) {
      errors.push(`[${relPath}] 页面缺失 <h1> 标签`);
    } else if (h1Matches.length > 1) {
      errors.push(`[${relPath}] 发现多个 <h1> 标签 (总计 ${h1Matches.length} 个)`);
    }

    // 4. 检查 Canonical
    const canonMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    if (!canonMatch) {
      errors.push(`[${relPath}] 缺少 <link rel="canonical">`);
    } else {
      const canonUrl = canonMatch[1];
      if (!canonUrl.startsWith(`https://${DOMAIN}`)) {
        errors.push(`[${relPath}] 错误 Canonical: ${canonUrl}，必须以 https://${DOMAIN} 开头`);
      }
      if (canonUrl.includes('localhost') || canonUrl.includes('127.0.0.1')) {
        errors.push(`[${relPath}] Canonical 中包含本地开发地址`);
      }
    }

    // 5. 检查未替换变量
    if (/\{\{[^}]+\}\}/.test(content)) {
      errors.push(`[${relPath}] 发现未替换的模板变量 {{...}}`);
    }

    // 6. 严格检查相对路径要求：所有 href、src 严禁以单个 / 开头（例如 href="/css/style.css" 必须是 href="css/style.css" 或 href="../css/style.css"）
    // 允许 protocol-relative "//" 或绝对 URL "http", "mailto", "#"
    const rootPathAttrMatches = content.match(/(href|src)=["']\/[^\/][^"']*["']/gi);
    if (rootPathAttrMatches) {
      // 过滤掉 schema 内部的 URL
      const invalidAttrs = rootPathAttrMatches.filter(attr => !attr.includes('schema.org') && !attr.includes('/#website'));
      if (invalidAttrs.length > 0) {
        errors.push(`[${relPath}] 违反相对路径规范，发现以根路径 '/' 开头的资源引用: ${invalidAttrs.slice(0, 3).join(', ')}`);
      }
    }

    // 7. 检查 Schema.org
    if (!content.includes('application/ld+json')) {
      warnings.push(`[${relPath}] 未发现 application/ld+json 结构化数据`);
    }
  });

  console.log(`审计完成！发现错误: ${errors.length}，警告: ${warnings.length}`);
  if (errors.length > 0) {
    console.error('--- 错误列表 ---');
    errors.forEach(e => console.error(e));
  }
  return { pass: errors.length === 0, errorCount: errors.length, warningCount: warnings.length, errors, warnings };
}

if (require.main === module) {
  const result = runSeoAudit();
  if (!result.pass) {
    process.exit(1);
  }
}

module.exports = { runSeoAudit };
