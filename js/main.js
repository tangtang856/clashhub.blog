/**
 * ClashHub.blog 客户端轻量交互脚本
 * 零框架依赖 · 原生纯JS · 秒开响应
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. 移动端菜单切换
  var toggleBtn = document.querySelector(".mobile-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", function () {
      var isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", !isExpanded);
      mobileMenu.classList.toggle("open");
    });
  }

  // 2. FAQ 手风琴展开与收起
  var faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var answer = this.nextElementSibling;
      if (answer && answer.classList.contains("faq-answer")) {
        var isHidden = answer.style.display === "none";
        answer.style.display = isHidden ? "block" : "none";
        var arrow = this.querySelector(".faq-arrow");
        if (arrow) {
          arrow.textContent = isHidden ? "▲" : "▼";
        }
      }
    });
  });

  // 3. 优惠券一键点击复制
  document.querySelectorAll("[data-copy-coupon]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = this.getAttribute("data-copy-coupon");
      if (code && navigator.clipboard) {
        navigator.clipboard.writeText(code).then(function () {
          alert("优惠码已成功复制到剪贴板：" + code);
        }).catch(function () {
          prompt("请手动复制专属优惠码：", code);
        });
      } else if (code) {
        prompt("请手动复制专属优惠码：", code);
      }
    });
  });

  // 4. 机场横向对比工具交互引擎
  initCompareTool();

  // 5. 悬浮回到顶部便捷控制条
  var floatingBar = document.createElement("div");
  floatingBar.className = "floating-bar";
  floatingBar.innerHTML = '<button type="button" class="floating-btn" id="back-to-top" title="回到顶部">▲</button>';
  document.body.appendChild(floatingBar);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      floatingBar.classList.add("show");
    } else {
      floatingBar.classList.remove("show");
    }
  });

  var topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 6. 联络我们下拉面板交互
  var contactWrap = document.getElementById("headerContactWrap");
  var contactBtn = document.getElementById("contactDropdownBtn");
  var contactPanel = document.getElementById("contactDropdownPanel");

  if (contactWrap && contactBtn) {
    contactBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = contactWrap.classList.contains("is-open");
      if (isOpen) {
        contactWrap.classList.remove("is-open");
        contactBtn.setAttribute("aria-expanded", "false");
      } else {
        contactWrap.classList.add("is-open");
        contactBtn.setAttribute("aria-expanded", "true");
      }
    });

    if (contactPanel) {
      contactPanel.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }

    document.addEventListener("click", function (e) {
      if (contactWrap.classList.contains("is-open") && !contactWrap.contains(e.target)) {
        contactWrap.classList.remove("is-open");
        contactBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contactWrap.classList.contains("is-open")) {
        contactWrap.classList.remove("is-open");
        contactBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
});

function initCompareTool() {
  var compareRoot = document.getElementById("compare-app");
  var selectContainer = document.getElementById("compare-selectors");
  if (!selectContainer) return;

  // 读取挂载的数据
  var rawData = window.AIRPORT_DATA || [];
  if (!rawData.length) return;

  var selectedSlugs = ["breezenet", "yinxingren", "feiv", "feimaoyun"]; // 默认对比4家

  function render() {
    var tableContainer = document.getElementById("compare-table-area");

    if (selectContainer) {
      var html = '<div class="compare-selector-box">';
      
      // 头部说明与快捷按钮
      html += '<div class="compare-selector-header">';
      html += '<span class="selector-title">点击下方任意机场标签可自由增减对比（已选 <strong>' + selectedSlugs.length + '</strong> / 4 家）：</span>';
      html += '<div class="selector-actions">';
      html += '<button type="button" class="btn-pill-action" id="btn-reset-compare">重置推荐</button>';
      html += '<button type="button" class="btn-pill-action" id="btn-clear-compare">清空重选</button>';
      html += '</div>';
      html += '</div>';

      // 全部 14 个品牌平铺显示供用户直选
      html += '<div class="brand-chips-grid">';
      rawData.forEach(function (ap, i) {
        var isSelected = selectedSlugs.indexOf(ap.slug) !== -1;
        html += '<button type="button" class="brand-chip ' + (isSelected ? 'is-selected' : '') + '" data-slug="' + ap.slug + '" title="' + (isSelected ? '点击移出对比' : '点击加入对比') + '">';
        html += '<span class="chip-rank">No.' + (i + 1) + '</span>';
        html += '<span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + ap.name + '</span>';
        html += '<span class="chip-price">¥' + ap.startingPrice + '</span>';
        html += '<span class="chip-action">' + (isSelected ? '✓' : '+') + '</span>';
        html += '</button>';
      });
      html += '</div>';

      if (selectedSlugs.length === 4) {
        html += '<div style="font-size:0.8rem; color:var(--color-text-secondary); background:var(--color-surface-alt); padding:0.4rem 0.75rem; border-radius:var(--radius-sm); border:1px solid var(--color-border); margin-top:0.5rem;">' +
                '💡 提示：已达到最大对比上限（4家）。若要对比其他品牌，只需再次点击上方任意已选中的蓝色标签即可移出。</div>';
      } else if (selectedSlugs.length === 0) {
        html += '<div style="font-size:0.8rem; color:var(--color-danger); background:#fef2f2; padding:0.4rem 0.75rem; border-radius:var(--radius-sm); border:1px solid #fecaca; margin-top:0.5rem;">' +
                '⚠️ 当前尚未选择任何机场，请点击上方品牌标签加入对比。</div>';
      }

      html += '</div>';
      selectContainer.innerHTML = html;

      // 绑定标签点击交互
      selectContainer.querySelectorAll(".brand-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var slug = this.getAttribute("data-slug");
          var idx = selectedSlugs.indexOf(slug);
          if (idx !== -1) {
            // 已选中，点击移出
            selectedSlugs.splice(idx, 1);
            render();
          } else {
            // 未选中，点击加入
            if (selectedSlugs.length >= 4) {
              alert("对比栏位已满 (最多支持4家同屏对比)，请先点击移出一项已选品牌后再添加。");
              return;
            }
            selectedSlugs.push(slug);
            render();
          }
        });
      });

      // 绑定重置按钮
      var resetBtn = document.getElementById("btn-reset-compare");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          selectedSlugs = ["breezenet", "yinxingren", "feiv", "feimaoyun"];
          render();
        });
      }

      // 绑定清空按钮
      var clearBtn = document.getElementById("btn-clear-compare");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          selectedSlugs = [];
          render();
        });
      }
    }

    if (tableContainer) {
      if (selectedSlugs.length === 0) {
        tableContainer.innerHTML = '<div class="callout callout-info">请在上方至少选择 1 家机场加入对比。</div>';
        return;
      }

      var items = selectedSlugs.map(function (slug) {
        return rawData.find(function (ap) { return ap.slug === slug; });
      }).filter(Boolean);

      var tbl = '<div class="table-wrapper"><table class="data-table">';
      tbl += '<thead><tr><th style="width:140px;">比较维度</th>';
      items.forEach(function (item) {
        tbl += '<th>' + item.name + '</th>';
      });
      tbl += '</tr></thead><tbody>';

      // 起步价格
      tbl += '<tr><td><strong>起步价格</strong></td>';
      items.forEach(function (item) {
        tbl += '<td><span class="price-amount" style="font-size:1.2rem;">¥' + item.startingPrice + '</span> / ' + item.billingCycle + '</td>';
      });
      tbl += '</tr>';

      // 专属优惠券
      tbl += '<tr><td><strong>专属优惠券</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + (item.coupon ? '<span style="color:var(--color-danger); font-weight:700; background:var(--color-danger-bg); padding:2px 6px; border-radius:4px;">券: ' + item.coupon + '</span>' : '直购无券') + '</td>';
      });
      tbl += '</tr>';

      // 线路架构
      tbl += '<tr><td><strong>线路架构</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.lineType + '</td>';
      });
      tbl += '</tr>';

      // 稳定性评分
      tbl += '<tr><td><strong>SLA稳定性</strong></td>';
      items.forEach(function (item) {
        tbl += '<td><strong style="color:var(--color-primary);">' + item.stabilityScore + '</strong></td>';
      });
      tbl += '</tr>';

      // 支持协议
      tbl += '<tr><td><strong>支持协议</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.protocols.join(", ") + '</td>';
      });
      tbl += '</tr>';

      // 覆盖地区
      tbl += '<tr><td><strong>覆盖节点</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.regions.slice(0, 5).join("、") + (item.regions.length > 5 ? " 等" : "") + '</td>';
      });
      tbl += '</tr>';

      // 在线设备数
      tbl += '<tr><td><strong>设备并发</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.deviceLimit + '</td>';
      });
      tbl += '</tr>';

      // AI 解锁支持
      tbl += '<tr><td><strong>AI服务支持</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.aiSupport.join("<br>") + '</td>';
      });
      tbl += '</tr>';

      // 流媒体解锁
      tbl += '<tr><td><strong>流媒体解锁</strong></td>';
      items.forEach(function (item) {
        tbl += '<td>' + item.streamingSupport.join("<br>") + '</td>';
      });
      tbl += '</tr>';

      // 核心优势
      tbl += '<tr><td><strong>核心优势</strong></td>';
      items.forEach(function (item) {
        tbl += '<td><ul style="padding-left:1rem; font-size:0.85rem; margin:0;">';
        item.advantages.forEach(function (adv) {
          tbl += '<li>' + adv + '</li>';
        });
        tbl += '</ul></td>';
      });
      tbl += '</tr>';

      // 缺点提示
      tbl += '<tr><td><strong>注意事项</strong></td>';
      items.forEach(function (item) {
        tbl += '<td><ul style="padding-left:1rem; font-size:0.85rem; color:var(--color-danger); margin:0;">';
        item.disadvantages.forEach(function (dis) {
          tbl += '<li>' + dis + '</li>';
        });
        tbl += '</ul></td>';
      });
      tbl += '</tr>';

      // 操作直达
      tbl += '<tr><td><strong>官网直达与评测</strong></td>';
      items.forEach(function (item) {
        tbl += '<td><div style="display:flex; flex-direction:column; gap:0.4rem;">' +
               '<a href="' + item.affiliateUrl + '" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="padding:0.35rem 0.6rem; font-size:0.8rem;">直达官网 ↗</a>' +
               '<a href="../review/' + item.slug + '.html" class="btn btn-secondary" style="padding:0.35rem 0.6rem; font-size:0.8rem;">查看评测</a>' +
               '</div></td>';
      });
      tbl += '</tr>';

      tbl += '</tbody></table></div>';
      tableContainer.innerHTML = tbl;
    }
  }

  render();
}
