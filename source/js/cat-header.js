/**
 * 首页顶图：用猫咪骑行动画替换静态图片
 * ------------------------------------------------------------
 * 原理：在首页的顶图容器 (#page-header) 里插入一个 iframe，
 *       iframe 加载 /cat/rain.html（即 source/cat/rain.html）。
 * 想撤销：删除本文件，并去掉 _config.butterfly.yml 里 inject.bottom 的对应一行即可。
 */
(function () {
  function mount() {
    // 只有首页的顶图才有 full_page 这个类，文章页、归档页等不会匹配，
    // 所以动画只会出现在首页
    var header = document.querySelector('#page-header.full_page');

    // 找不到顶图容器（不是首页），或者已经插入过动画，就直接退出，避免重复插入
    if (!header || header.querySelector('.cat-bg')) return;

    // 手机屏幕（宽度小于 768px）不加载动画，省电省流量，
    // 这时仍然显示 _config.butterfly.yml 里 index_img 设置的随机图
    // 想让手机也显示动画：把下面这一行删掉
    // if (window.innerWidth < 768) return;

    // 系统开启了"减少动态效果"（无障碍设置）时，也不播放动画
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 创建 iframe 并设置属性
    var f = document.createElement('iframe');
    f.className = 'cat-bg';            // 样式在 source/css/custom.css 里，靠这个类名匹配
    f.src = '/cat/rain.html';          // 动画页面的网站地址（注意：不带 source/）
    f.setAttribute('aria-hidden', 'true'); // 告诉读屏软件这是装饰，不用朗读
    f.tabIndex = -1;                   // 键盘 Tab 键不会聚焦到它
    f.loading = 'lazy';                // 延迟加载，不拖慢首页其他内容

    // 插到顶图容器的最前面，这样它在最底层，标题等文字会显示在它上面
    header.insertBefore(f, header.firstChild);
  }

  // 页面第一次加载时执行
  mount();

  // Butterfly 开了 PJAX（无刷新跳转）时，从别的页面点回首页不会重新加载脚本，
  // 所以要在每次 PJAX 切换完成后再执行一次，动画才会重新出现
  document.addEventListener('pjax:complete', mount);
})();