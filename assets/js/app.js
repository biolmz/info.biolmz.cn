/* ============================================================
 *  bioinfoweb 交互逻辑（原生 JS，无依赖）
 *  数据来源：assets/js/data/profile.js 与 projects.js
 *  需要改结构时才动这个文件。
 * ============================================================ */

(function () {
  "use strict";

  const P = window.BIO_PROFILE || {};
  const PROJECTS = Array.isArray(window.BIO_PROJECTS) ? window.BIO_PROJECTS : [];

  /* ---------------- 小工具 ---------------- */
  const qs = (sel, root) => (root || document).querySelector(sel);

  function h(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach((k) => {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "text") node.textContent = v;
      else if (k.indexOf("on") === 0 && typeof v === "function") {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else node.setAttribute(k, v);
    });
    const list = Array.isArray(children) ? children : children ? [children] : [];
    list.forEach((c) => {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5a8.6 8.6 0 1 0 10.8 10.8z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    up: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  };

  /* ---------------- 主题切换 ---------------- */
  const THEME_KEY = "bioinfoweb-theme";

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* 隐私模式下忽略 */
    }
    const btn = qs("#theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICON.sun : ICON.moon;
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    setTheme(saved === "light" ? "light" : "dark");
    qs("#theme-toggle").addEventListener("click", () => {
      const now = document.documentElement.getAttribute("data-theme");
      setTheme(now === "dark" ? "light" : "dark");
    });
  }

  /* ---------------- 首页：Hero ---------------- */
  function renderHero() {
    qs("#brand-name").textContent = P.name || "Bioinfo";
    qs("#brand-sub").textContent = P.nameEn || "";
    document.title = (P.name || "Bioinfo") + " · 生物信息学项目集";

    qs("#hero-eyebrow").textContent = P.eyebrow || "Bioinformatics";
    qs("#hero-title").textContent = P.headline || "";
    qs("#hero-lead").textContent = P.lead || "";

    const focus = qs("#hero-focus");
    (P.focus || []).forEach((f) => focus.appendChild(h("li", { class: "mono" }, f)));

    const cv = qs("#hero-cv");
    if (P.cv) {
      cv.href = P.cv;
      cv.target = "_blank";
      cv.rel = "noopener";
      cv.hidden = false;
    } else {
      cv.hidden = true;
    }
    if (P.cvLabel) cv.textContent = P.cvLabel;

    renderTerminal();
  }

  function renderTerminal() {
    const term = qs("#hero-term");
    const body = h("div", { class: "term-body" });

    const edu = (P.timeline && P.timeline[0] && P.timeline[0].title) || "Bioinformatics";
    const lines = [
      ["whoami", [[P.name, edu].filter(Boolean).join(" · ")]],
      ["cat ~/.focus", (P.focus || []).map((f) => "· " + f)],
      ["ls ~/projects", [PROJECTS.length + " 个项目，可按方向筛选"]],
      ["echo $STATUS", [P.status || "开放机会"]],
    ];

    lines.forEach(([cmd, out]) => {
      body.appendChild(h("div", {}, [h("span", { class: "p" }, "$ "), h("span", { class: "cmd" }, cmd)]));
      out.forEach((line) => body.appendChild(h("div", { class: "out" }, line)));
    });
    body.appendChild(
      h("div", { class: "dim" }, [
        h("span", { class: "p" }, "$ "),
        h("span", { class: "cmd caret" }, "_"),
      ])
    );

    term.appendChild(
      h("div", { class: "term-bar" }, [
        h("span", { class: "term-dot" }),
        h("span", { class: "term-dot" }),
        h("span", { class: "term-dot" }),
        h("span", { class: "term-title" }, "~/bioinfo — zsh"),
      ])
    );
    term.appendChild(body);
  }

  /* ---------------- 首页：项目筛选 + 列表 ---------------- */
  const state = { tag: "全部", query: "" };

  function allTags() {
    const seen = [];
    PROJECTS.forEach((p) => {
      (p.tags || []).forEach((t) => {
        if (seen.indexOf(t) === -1) seen.push(t);
      });
    });
    return seen;
  }

  function renderChips() {
    const box = qs("#filter-chips");
    box.innerHTML = "";
    ["全部"].concat(allTags()).forEach((tag) => {
      box.appendChild(
        h(
          "button",
          {
            class: "chip",
            type: "button",
            "aria-pressed": String(state.tag === tag),
            onclick: () => {
              state.tag = tag;
              renderChips();
              renderGrid();
            },
          },
          tag
        )
      );
    });
  }

  function haystack(p) {
    return [p.title, p.subtitle, p.summary, p.dataset, (p.tags || []).join(" "), (p.stack || []).join(" ")]
      .join(" ")
      .toLowerCase();
  }

  function visibleProjects() {
    const q = state.query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const tagOk = state.tag === "全部" || (p.tags || []).indexOf(state.tag) !== -1;
      const qOk = !q || haystack(p).indexOf(q) !== -1;
      return tagOk && qOk;
    });
  }

  function projectCard(p) {
    return h("a", { class: "card", href: "#/project/" + p.id }, [
      h("div", { class: "card-top" }, [
        h("span", { class: "card-year" }, p.year || ""),
        p.status ? h("span", { class: "card-status", "data-status": p.status }, p.status) : null,
      ]),
      h("h3", {}, p.title),
      p.subtitle ? h("p", { class: "card-sub" }, p.subtitle) : null,
      h("p", { class: "card-summary" }, p.summary || ""),
      h("div", { class: "card-foot" }, [
        h(
          "div",
          { class: "tags" },
          (p.tags || []).map((t) => h("span", { class: "tag" }, t))
        ),
        h("span", { class: "card-go" }, "详情 →"),
      ]),
    ]);
  }

  function renderGrid() {
    const grid = qs("#project-grid");
    const list = visibleProjects();
    grid.innerHTML = "";
    list.forEach((p) => grid.appendChild(projectCard(p)));

    const empty = qs("#empty-state");
    empty.hidden = list.length !== 0;
    empty.textContent = PROJECTS.length
      ? "没有匹配的项目，试试换个关键词或点「全部」。"
      : "项目正在整理中，稍后补充。";

    qs("#result-count").textContent =
      "显示 " + list.length + " / " + PROJECTS.length + " 个项目" +
      (state.tag !== "全部" ? " · 方向：" + state.tag : "") +
      (state.query ? " · 关键词：" + state.query : "");
  }

  /* ---------------- 首页：技能 / 关于 / 联系 ---------------- */
  function renderSkills() {
    const box = qs("#skills-list");
    (P.skills || []).forEach((g) => {
      box.appendChild(
        h("div", { class: "skill-row" }, [
          h("div", { class: "skill-key mono" }, g.group),
          h(
            "div",
            { class: "skill-val" },
            (g.items || []).map((i) => h("span", {}, i))
          ),
        ])
      );
    });
  }

  function renderAbout() {
    const text = qs("#about-text");
    (P.about || []).forEach((p) => text.appendChild(h("p", {}, p)));

    const tl = qs("#timeline");
    (P.timeline || []).forEach((it) => {
      tl.appendChild(
        h("div", { class: "tl-item" }, [
          h("div", { class: "tl-period" }, it.period),
          h("h4", {}, it.title),
          h("div", { class: "tl-org" }, it.org),
          it.desc ? h("p", { class: "tl-desc" }, it.desc) : null,
        ])
      );
    });

    const pubBox = qs("#pubs");
    const pubs = P.publications || [];
    if (!pubs.length) {
      pubBox.hidden = true;
    } else {
      pubBox.appendChild(h("h3", {}, "论文 / 成果"));
      pubs.forEach((pub) => {
        const inner = [
          h("div", { class: "pub-title" }, pub.title),
          h("div", { class: "pub-meta" }, [pub.authors, pub.venue, pub.note].filter(Boolean).join(" · ")),
        ];
        pubBox.appendChild(
          pub.href
            ? h("a", { class: "pub", href: pub.href, target: "_blank", rel: "noopener" }, inner)
            : h("div", { class: "pub" }, inner)
        );
      });
    }

    const awards = qs("#awards");
    (P.awards || []).forEach((a) => awards.appendChild(h("span", { class: "award" }, a)));
  }

  function renderContact() {
    const box = qs("#contact-list");
    (P.contacts || []).forEach((c) => {
      const target = c.href && c.href.indexOf("mailto:") === 0 ? null : "_blank";
      const link = h("a", { href: c.href || "#", target: target, rel: "noopener" }, c.value);

      const value = h("span", { class: "contact-value" }, [link]);
      if (c.copy) {
        value.appendChild(
          h(
            "button",
            {
              class: "copy-btn",
              type: "button",
              onclick: (e) => {
                const btn = e.currentTarget;
                const done = () => {
                  btn.textContent = "已复制";
                  setTimeout(() => (btn.textContent = "复制"), 1400);
                };
                if (navigator.clipboard) navigator.clipboard.writeText(c.value).then(done, done);
                else done();
              },
            },
            "复制"
          )
        );
      }

      box.appendChild(
        h("div", { class: "contact-item" }, [
          h("span", { class: "contact-label" }, c.label),
          value,
        ])
      );
    });
  }

  /* ---------------- 项目详情 ---------------- */
  function section(title, children) {
    return h("section", { class: "detail-block" }, [h("h2", {}, title)].concat(children));
  }

  function renderDetail(p) {
    const idx = PROJECTS.indexOf(p);
    const view = qs("#project-view");
    view.innerHTML = "";

    const meta = [];
    if (p.year) meta.push(["年份", p.year]);
    if (p.role) meta.push(["角色", p.role]);
    if (p.status) meta.push(["状态", p.status]);
    if ((p.tags || []).length) meta.push(["方向", p.tags.join(" / ")]);

    const nodes = [
      h("a", { class: "back-link", href: "#projects" }, "← 返回项目列表"),
      h("header", { class: "detail-head" }, [
        h("h1", {}, p.title),
        p.subtitle ? h("p", { class: "detail-sub" }, p.subtitle) : null,
        p.summary ? h("p", { class: "detail-lead" }, p.summary) : null,
        h(
          "div",
          { class: "detail-meta" },
          meta.map(([k, v]) => h("span", {}, [k + "  ", h("b", {}, v)]))
        ),
      ]),
    ];

    const stats = p.highlight || [];
    if (stats.length) {
      nodes.push(
        h(
          "div",
          { class: "stats" },
          stats.map((s) => h("div", { class: "stat" }, [h("b", {}, s.value), h("span", {}, s.label)]))
        )
      );
    }

    if ((p.problem || []).length) nodes.push(section("背景与问题", (p.problem || []).map((t) => h("p", {}, t))));
    if (p.dataset) nodes.push(section("数据", [h("p", {}, p.dataset)]));
    if ((p.methods || []).length) {
      nodes.push(section("方法", [h("ol", { class: "steps" }, p.methods.map((m) => h("li", {}, m)))]));
    }
    if ((p.results || []).length) {
      nodes.push(section("结果", [h("ul", { class: "bullets" }, p.results.map((r) => h("li", {}, r)))]));
    }
    if ((p.stack || []).length) {
      nodes.push(
        section("技术栈", [h("ul", { class: "stack-list" }, p.stack.map((s) => h("li", {}, s)))])
      );
    }
    if ((p.links || []).length) {
      nodes.push(
        section(
          "链接",
          [
            h(
              "div",
              { class: "link-list" },
              p.links.map((l) =>
                h("a", { href: l.url, target: "_blank", rel: "noopener" }, [
                  h("span", { html: ICON.external }),
                  l.label,
                ])
              )
            ),
          ]
        )
      );
    }

    // 上一个 / 下一个
    const pagerLinks = [];
    if (idx > 0) {
      const prev = PROJECTS[idx - 1];
      pagerLinks.push(
        h("a", { href: "#/project/" + prev.id }, [h("span", {}, "← 上一个"), h("b", {}, prev.title)])
      );
    }
    if (idx < PROJECTS.length - 1) {
      const next = PROJECTS[idx + 1];
      pagerLinks.push(
        h("a", { class: "next", href: "#/project/" + next.id }, [h("span", {}, "下一个 →"), h("b", {}, next.title)])
      );
    }
    if (pagerLinks.length) nodes.push(h("nav", { class: "pager" }, pagerLinks));

    nodes.forEach((n) => view.appendChild(n));
  }

  /* ---------------- 路由 ---------------- */
  function showHome() {
    qs("#home-view").hidden = false;
    qs("#project-view").hidden = true;
    document.title = (P.name || "Bioinfo") + " · 生物信息学项目集";
  }

  function showDetail(id) {
    const p = PROJECTS.filter((x) => x.id === id)[0];
    if (!p) {
      showHome();
      return;
    }
    renderDetail(p);
    qs("#home-view").hidden = true;
    qs("#project-view").hidden = false;
    document.title = p.title + " · " + (P.name || "Bioinfo");
    Array.prototype.forEach.call(document.querySelectorAll(".site-nav a[aria-current]"), (a) =>
      a.removeAttribute("aria-current")
    );
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function route() {
    const hash = location.hash || "";
    const m = hash.match(/^#\/project\/([\w-]+)$/);
    if (m) {
      showDetail(m[1]);
      return;
    }
    showHome();
    if (hash.length > 1 && hash.indexOf("#/") !== 0) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    } else if (hash === "" || hash === "#/") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* ---------------- 其他交互 ---------------- */
  // 滚动到某个区块时，导航高亮对应项
  function initScrollSpy() {
    const links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
    const pairs = [];
    links.forEach((a) => {
      const el = document.querySelector(a.getAttribute("href"));
      if (el) pairs.push([el, a]);
    });
    if (!("IntersectionObserver" in window) || !pairs.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.removeAttribute("aria-current"));
          pairs.forEach(([el, a]) => {
            if (el === entry.target) a.setAttribute("aria-current", "true");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    pairs.forEach(([el]) => io.observe(el));
  }

  function initMisc() {
    const search = qs("#search");
    search.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderGrid();
    });

    // 按 "/" 快速聚焦搜索
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea") {
        e.preventDefault();
        if (qs("#home-view").hidden) {
          location.hash = "#projects";
        }
        setTimeout(() => search.focus(), 60);
      }
      if (e.key === "Escape" && document.activeElement === search) {
        search.value = "";
        state.query = "";
        renderGrid();
        search.blur();
      }
    });

    // 回到顶部
    const toTop = qs("#to-top");
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("show", window.scrollY > 600);
    });
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // 页脚年份
    qs("#year").textContent = new Date().getFullYear();
    qs("#footer-note").textContent = P.footerNote || "";
    qs("#footer-name").textContent = P.name || "";
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    initTheme();
    renderHero();
    renderChips();
    renderGrid();
    renderSkills();
    renderAbout();
    renderContact();
    initMisc();
    initScrollSpy();

    window.addEventListener("hashchange", route);
    route();
  }

  init();
})();
