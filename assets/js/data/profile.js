/* ============================================================
 *  个人资料 —— 想改名字 / 学校 / 联系方式 / 技能，只改这个文件
 * ------------------------------------------------------------
 *  ⚠ 下面全部是示例内容，请替换成你自己的信息。
 *  改完保存、刷新浏览器即可，不需要重新构建。
 * ============================================================ */

window.BIO_PROFILE = {
  /* ---------- 基本信息 ---------- */
  name: "刘铭哲",
  nameEn: "Mingzhe Liu",
  eyebrow: "Bioinformatics · 生物信息学",
  headline: "把测序数据变成可复现、可解释的结论",
  lead:
    "生物工程专业本科生",

  // 首页终端卡片里 $ echo $STATUS 的输出
  status: "2025",

  // 研究方向，会渲染成一行一行的 mono 文本
  focus: [
    "单细胞与空间转录组",
    "基因组变异与家系分析",
    "宏基因组与耐药基因",
    "机器学习 / 深度学习 + 组学",
  ],

  // 简历文件：把 PDF 放到 assets/resume.pdf，首页就会显示"下载简历"按钮。
  // 如果换了文件名，改下面这一行即可。
  cv: "assets/resume.pdf",
  cvLabel: "下载简历 / CV",

  /* ---------- 联系方式：首页"联系"区块 ---------- */
  contacts: [
    { label: "Email", value: "limo.bio@example.com", href: "mailto:qflmz2007@163.com", copy: true },
    { label: "GitHub", value: "github.com/limo-bio", href: "https://github.com/biolmz" },
    { label: "Google Scholar", value: "scholar.google.com/…", href: "https://scholar.google.com/" },
    { label: "ORCID", value: "0000-0002-0000-0000", href: "https://orcid.org/0009-0001-9655-2330" },
  ],

  /* ---------- 技能矩阵：key 是分组名，value 是条目 ---------- */
  skills: [
  
    {
      group: "语言",
      items: ["Python", "R", "Bash", "一点 C++"],
    },
	    {
      group: "工具",
      items: ["git"],
    },
  
  
  ],

  /* ---------- 关于：教育 + 经历时间线 ---------- */
  about: [
    "生物工程专业本科生，自学生物信息学。",
    "对深度学习、机器学习感兴趣。",
  ],

  timeline: [
    {
      period: "2025.09 — 2029.06",
      title: "生物工程 · 本科",
      org: "某某大学 · 生命科学学院",
      desc: "方向：-",
    },
	
  ],



 

  footerNote: "biolmz.cn",
};
