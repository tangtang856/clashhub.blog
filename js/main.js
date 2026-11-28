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

  var selectedSlugs = ["breezenet", "yinxingren", "feiv", "lingmao"]; // 默认对比代表性品牌

  function render() {
    var tableContainer = document.getElementById("compare-table-area");

    if (selectContainer) {
      var html = '<div class="compare-pills">';
      selectedSlugs.forEach(function (slug) {
        var ap = rawData.find(function (item) { return item.slug === slug; });
        if (ap) {
          html += '<span class="compare-pill">' + ap.name +
                  ' <button type="button" data-remove="' + slug + '" title="移除此项">✕</button></span>';
        }
      });
      html += '</div>';

      if (selectedSlugs.length < 4) {
        html += '<div style="margin-top:1rem; display:flex; gap:0.5rem; align-items:center;">';
        html += '<select id="add-airport-select" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.9rem;">';
        html += '<option value="">+ 添加对比机场 (最多4家)...</option>';
        rawData.forEach(function (ap) {
          if (selectedSlugs.indexOf(ap.slug) === -1) {
            html += '<option value="' + ap.slug + '">' + ap.name + '</option>';
          }
        });
        html += '</select></div>';
      }
      selectContainer.innerHTML = html;

      // 绑定移除按钮
      var removeBtns = selectContainer.querySelectorAll("button[data-remove]");
      removeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var slugToRemove = this.getAttribute("data-remove");
          selectedSlugs = selectedSlugs.filter(function (s) { return s !== slugToRemove; });
          render();
        });
      });

      // 绑定添加下拉框
      var addSelect = document.getElementById("add-airport-select");
      if (addSelect) {
        addSelect.addEventListener("change", function () {
          if (this.value) {
            selectedSlugs.push(this.value);
            render();
          }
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
