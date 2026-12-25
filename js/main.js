/* ==========================================================================
   main.js — DOMContentLoaded 编排
   <script defer> 已按文档顺序执行并保证 DOM 就绪，这里再加 DOMContentLoaded 保险
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  renderStats();
  initFilterCounts();
  // 数据随脚本就绪，初始显示也遵循浏览器恢复的搜索内容。
  searchBox.classList.toggle("has-value", !!siteSearch.value);
  applyFilter(currentFilter, siteSearch.value);
  setTimeout(typeWriter, 400);
  // Hero 卡片入场
  const heroReveal = document.querySelector(".hero-card.reveal");
  if (heroReveal) setTimeout(() => heroReveal.classList.add("in"), 100);
});
