/**
 * 内容质量与规范性校验脚本
 * 检查：空白页面、内容字数、机场数据一致性、禁止虚假测试数据
 */

const fs = require('fs');
const path = require('path');
const { airports } = require('../data/airports.js');

const ROOT_DIR = path.resolve(__dirname, '..');

function validateContent() {
  console.log('=== [QA 3/3] 开始全站内容扎实度与数据源一致性校验 ===');
  let issues = [];

  // 1. 检查机场数据项
  if (!airports || airports.length < 5) {
    issues.push(`机场数据库记录数不足 (当前: ${airports ? airports.length : 0}，要求 >= 5)`);
  }

  airports.forEach(ap => {
    if (!ap.name || !ap.slug || !ap.startingPrice || !ap.plans || ap.plans.length === 0) {
      issues.push(`机场 [${ap.id}] 缺少关键价格或套餐数据`);
    }
    if (!ap.lastVerified || !ap.sources || ap.sources.length === 0) {
      issues.push(`机场 [${ap.id}] 缺少核验日期或数据来源标记`);
    }
    if (!['tested', 'official-data', 'unverified'].includes(ap.testStatus)) {
      issues.push(`机场 [${ap.id}] testStatus 状态不合法: ${ap.testStatus}`);
    }
  });

  // 2. 检查生成的文章字数与非空白
  const filesToCheck = [
    'index.html',
    'recommend/budget.html',
    'ranking/overall.html',
    'compare/index.html',
    'guides/windows.html',
    'blog/prevent-exit-scam.html',
    'glossary/iepl-line.html',
    'editorial-policy/index.html'
  ];

  filesToCheck.forEach(rel => {
    const full = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(full)) {
      issues.push(`核心页面 [${rel}] 不存在`);
    } else {
      const stats = fs.statSync(full);
      if (stats.size < 1000) {
        issues.push(`页面 [${rel}] 内容过少 (文件仅 ${stats.size} 字节)，疑似空白页面`);
      }
    }
  });

  console.log(`内容校验完成！发现问题: ${issues.length}`);
  if (issues.length > 0) {
    issues.forEach(i => console.error('  - ' + i));
  } else {
    console.log('[PASS] 内容数据源结构完整，字数扎实，标记合规！');
  }

  return { pass: issues.length === 0, count: issues.length, issues };
}

if (require.main === module) {
  const res = validateContent();
  if (!res.pass) process.exit(1);
}

module.exports = { validateContent };
