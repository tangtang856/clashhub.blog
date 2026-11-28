/**
 * 站内链接连通性与相对路径完整性检查脚本
 * 确保全站每一个 <a href> 和 <link / script src> 在本地文件系统上真实存在，支持 file:// 直接点击
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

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

function checkLinks() {
  console.log('=== [QA 2/3] 开始全站内部链接与本地可访问性死链测试 ===');
  const files = getAllHtmlFiles(ROOT_DIR);
  let brokenLinks = [];
  let checkedCount = 0;

  files.forEach(filePath => {
    const currentFileDir = path.dirname(filePath);
    const relHtmlPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf8');

    // 正则提取所有 href 和 src
    const linkRegex = /(?:href|src)=["']([^"']+)["']/gi;
    let match;

    while ((match = linkRegex.exec(content)) !== null) {
      const rawUrl = match[1];

      // 跳过外链、锚点、邮件、javascript和schema
      if (
        rawUrl.startsWith('http://') ||
        rawUrl.startsWith('https://') ||
        rawUrl.startsWith('//') ||
        rawUrl.startsWith('mailto:') ||
        rawUrl.startsWith('javascript:') ||
        rawUrl.startsWith('#') ||
        rawUrl.includes('schema.org')
      ) {
        continue;
      }

      checkedCount++;
      // 分离 hash 与 query
      const cleanUrl = rawUrl.split('#')[0].split('?')[0];
      if (!cleanUrl) continue;

      // 解析目标文件的绝对路径
      const resolvedTarget = path.resolve(currentFileDir, cleanUrl);

      if (!fs.existsSync(resolvedTarget)) {
        brokenLinks.push({
          source: relHtmlPath,
          rawLink: rawUrl,
          expectedPath: path.relative(ROOT_DIR, resolvedTarget).replace(/\\/g, '/')
        });
      }
    }
  });

  console.log(`检查完成！共校验内部资源链接: ${checkedCount} 处`);
  if (brokenLinks.length > 0) {
    console.error(`发现死链/不可达链接 ${brokenLinks.length} 处:`);
    brokenLinks.forEach(b => {
      console.error(`  - 在 [${b.source}] 中指向 [${b.rawLink}]，对应本地文件不存在: [${b.expectedPath}]`);
    });
  } else {
    console.log(`[PASS] 全站所有站内链接与资源文件 100% 存在，本地直接双击打开畅通无阻！`);
  }

  return { pass: brokenLinks.length === 0, count: brokenLinks.length, brokenLinks };
}

if (require.main === module) {
  const res = checkLinks();
  if (!res.pass) process.exit(1);
}

module.exports = { checkLinks };
