/**
 * ClashHub.blog - IndexNow 自动化提交脚本
 * 支持 Bing 与 Yandex 即时收录通知
 * 
 * 用法:
 * 1. 提交全部/最新变更: node scripts/indexnow.js
 * 2. 提交单个 URL: node scripts/indexnow.js --url=https://clashhub.blog/ranking/overall.html
 * 3. 试运行模式(不发HTTP请求): node scripts/indexnow.js --dry-run
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const HOST = 'clashhub.blog';
const KEY = 'c9f32b8e4a7144e5902b1c8e9f5d3a12';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

// 获取命令行参数
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const singleUrlArg = args.find(a => a.startsWith('--url='));
const targetSingleUrl = singleUrlArg ? singleUrlArg.split('=')[1] : null;

// 从 sitemap.xml 提取或默认主要页面
function getUrlsToSubmit() {
  if (targetSingleUrl) {
    return [targetSingleUrl];
  }

  // 默认提交核心重要更新页面，杜绝无差别高频全量提交被限频
  return [
    `https://${HOST}/`,
    `https://${HOST}/recommend/budget.html`,
    `https://${HOST}/recommend/premium.html`,
    `https://${HOST}/recommend/stable.html`,
    `https://${HOST}/ranking/overall.html`,
    `https://${HOST}/ranking/value.html`,
    `https://${HOST}/compare/index.html`,
    `https://${HOST}/guides/windows.html`,
    `https://${HOST}/blog/prevent-exit-scam.html`
  ];
}

async function sendIndexNow(urlList) {
  console.log('==============================================');
  console.log(`[IndexNow] 准备向 Bing / IndexNow 提交 URL 列表`);
  console.log(`[Host] ${HOST}`);
  console.log(`[Key Location] ${KEY_LOCATION}`);
  console.log(`[URL Count] ${urlList.length} 个页面`);
  console.log('==============================================');

  const payload = JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList
  });

  if (isDryRun) {
    console.log('[Dry Run] 试运行模式开启，待发送载荷：');
    console.log(payload);
    console.log('[Dry Run] 操作模拟完成，未向外部发起请求。');
    return;
  }

  const options = {
    hostname: 'api.indexnow.org',
    port: 443,
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        console.log(`[HTTP Status] ${res.statusCode} ${res.statusMessage}`);
        if (res.statusCode === 200 || res.statusCode === 202) {
          console.log('[Success] IndexNow 接收成功！Bing 将排队调度搜索引擎爬虫进行抓取。');
          console.log('提示：IndexNow 接收成功代表通知送达，实际收录与索引仍取决于 Bing 搜索算法与内容质量。');
          resolve(true);
        } else if (res.statusCode === 422) {
          console.error('[Error 422] 提交的 URL 与 Host 不匹配或 Key 格式无效。');
          resolve(false);
        } else if (res.statusCode === 429) {
          console.warn('[Warning 429] 提交过于频繁，已被频率限制，请稍后再试。');
          resolve(false);
        } else {
          console.warn(`[Response Body] ${body || '(empty)'}`);
          resolve(false);
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[Network Error] 无法连接 api.indexnow.org: ${err.message}`);
      console.log('提示：国内网络环境下直接访问 IndexNow API 可能会出现网络超时或重置，部署到海外 Cloudflare/服务器后可直接正常调用。');
      resolve(false);
    });

    req.write(payload);
    req.end();
  });
}

const urls = getUrlsToSubmit();
sendIndexNow(urls);
