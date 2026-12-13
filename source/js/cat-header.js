/**
 * 首页顶图：随机选一个猫咪动画
 * ------------------------------------------------------------
 * 原理：在首页顶图容器 (#page-header) 里插入 iframe，
 *       从 SCENES 列表里随机挑一个页面加载。
 * 加新动画：把文件放进 source/cat/，再把路径加进下面的 SCENES 即可。
 * 想撤销：删除本文件，并去掉 _config.butterfly.yml 里 inject.bottom 的对应一行。
 */
(function () {
  // ① 动画列表：想增删动画，只改这里
  var SCENES = [
    '/cat/rain.html',   // 雨中猫咪骑行
    '/cat/desk.html',    // 雨夜值班室
  //注释  '/cat/新文件名.html' //以后添加新的文件名称放这里
  ];

  // ② 选一个：尽量避开"上次刚看过的"，这样连续刷新也不会总是同一个
  function pick() {
    var last = null;
    try { last = localStorage.getItem('cat-scene'); } catch (e) {}  // 隐私模式下 localStorage 可能不可用，忽略即可
    var pool = SCENES.filter(function (s) { return s !== last; });
    if (!pool.length) pool = SCENES;                                // 只有一个动画时，直接用它
    var chosen = pool[Math.floor(Math.random() * pool.length)];
    try { localStorage.setItem('cat-scene', chosen); } catch (e) {}
    return chosen;
  }

  function mount() {
    // 只有首页的顶图才有 full_page 这个类，其他页面不会匹配
    var header = document.querySelector('#page-header.full_page');

    // 不是首页，或者已经插入过动画，就退出，避免重复插入
    if (!header || header.querySelector('.cat-bg')) return;

    // 系统开启了"减少动态效果"（无障碍设置）时不播放动画
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 想让手机不加载动画（省电），把下面这一行前面的 // 去掉：
    // if (window.innerWidth < 768) return;

    var f = document.createElement('iframe');
    f.className = 'cat-bg';                // 样式在 custom.css 里，靠这个类名匹配
    f.src = pick();                        // 随机选出的动画页面
    f.setAttribute('aria-hidden', 'true'); // 告诉读屏软件这是装饰
    f.tabIndex = -1;                       // 键盘 Tab 不会聚焦到它
    f.loading = 'lazy';                    // 延迟加载，不拖慢首页其他内容

    // 插到顶图容器最前面，位于最底层，标题文字显示在它上面
    header.insertBefore(f, header.firstChild);
  }

  mount();

  // 开了 PJAX（无刷新跳转）时，每次切回首页都重新执行一次
  document.addEventListener('pjax:complete', mount);
})();