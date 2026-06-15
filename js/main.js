/* ============================================
   梅花易数算命网站 - 主入口文件
   ============================================ */

// 全局变量
let uiManager = null;

/**
 * 页面加载完成后初始化
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('梅花易数算命网站开始初始化...');

  // 初始化界面管理器
  uiManager = new UIManager();

  // 设置页面标题
  document.title = '梅花易数 · 命理测算';

  // 添加一些额外的样式
  addExtraStyles();

  // 初始化完成
  console.log('梅花易数算命网站初始化完成！');
});

/**
 * 添加额外的样式
 */
function addExtraStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* 卦象线条样式 */
    .gua-lines {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      margin: 20px 0;
    }

    .gua-line {
      width: 60px;
      height: 8px;
      position: relative;
    }

    .gua-line.yang {
      background: #2c2c2c;
      border-radius: 4px;
    }

    .gua-line.yin {
      background: transparent;
    }

    .gua-line.yin::before,
    .gua-line.yin::after {
      content: '';
      position: absolute;
      top: 0;
      width: 25px;
      height: 8px;
      background: #2c2c2c;
      border-radius: 4px;
    }

    .gua-line.yin::before {
      left: 0;
    }

    .gua-line.yin::after {
      right: 0;
    }

    /* 运势详情样式 */
    .fortune-detail {
      line-height: 1.8;
    }

    .fortune-detail h4 {
      font-family: var(--font-title);
      color: var(--primary-color);
      margin-bottom: 15px;
      font-size: 1.3rem;
    }

    .fortune-text {
      color: var(--gray);
      margin-bottom: 20px;
    }

    .fortune-suggestion {
      background: rgba(212, 168, 67, 0.1);
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid var(--gold-color);
    }

    .fortune-suggestion strong {
      color: var(--primary-color);
      display: block;
      margin-bottom: 8px;
    }

    .fortune-suggestion p {
      color: var(--gray);
      margin: 0;
    }

    /* 年运势等级颜色 */
    .yearly-level.excellent {
      background: #e8f5e9;
      color: #2e7d32;
    }

    .yearly-level.good {
      background: #fff8e1;
      color: #f57f17;
    }

    .yearly-level.normal {
      background: #e3f2fd;
      color: #1565c0;
    }

    .yearly-level.bad {
      background: #fce4ec;
      color: #c62828;
    }

    /* 年运势卡片边框颜色 */
    .yearly-card.year-excellent {
      border-left-color: #4caf50;
    }

    .yearly-card.year-good {
      border-left-color: #8bc34a;
    }

    .yearly-card.year-normal {
      border-left-color: #2196f3;
    }

    .yearly-card.year-bad {
      border-left-color: #f44336;
    }

    /* 性格卡片样式 */
    .personality-card h4 {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* 建议卡片样式 */
    .advice-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .advice-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    /* 表单输入框焦点效果 */
    .form-group input:focus,
    .form-group select:focus {
      background: rgba(255, 255, 255, 0.15);
    }

    /* 日期选择器样式 */
    input[type="date"]::-webkit-calendar-picker-indicator {
      filter: invert(1);
      cursor: pointer;
    }

    /* 下拉选择框样式 */
    select {
      appearance: none;
      -webkit-appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 12px center;
      background-size: 20px;
      padding-right: 40px;
    }

    /* 滚动条样式 */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb {
      background: rgba(212, 168, 67, 0.5);
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: rgba(212, 168, 67, 0.8);
    }

    /* 选择文本颜色 */
    ::selection {
      background: rgba(212, 168, 67, 0.3);
      color: var(--gold-color);
    }

    /* 加载动画完成后淡出 */
    .loading.fade-out {
      opacity: 0;
      transition: opacity 0.5s ease;
    }

    /* 响应式调整 */
    @media (max-width: 768px) {
      .gua-lines {
        gap: 6px;
      }

      .gua-line {
        width: 50px;
        height: 6px;
      }

      .gua-line.yin::before,
      .gua-line.yin::after {
        width: 20px;
        height: 6px;
      }
    }

    @media (max-width: 480px) {
      .gua-lines {
        gap: 5px;
      }

      .gua-line {
        width: 40px;
        height: 5px;
      }

      .gua-line.yin::before,
      .gua-line.yin::after {
        width: 16px;
        height: 5px;
      }
    }
  `;

  document.head.appendChild(style);
}

/**
 * 全局错误处理
 */
window.onerror = function(message, source, lineno, colno, error) {
  console.error('页面错误:', { message, source, lineno, colno, error });

  // 隐藏加载动画
  if (uiManager) {
    uiManager.hideLoading();
  }

  return false;
};

/**
 * 未处理的 Promise 错误
 */
window.addEventListener('unhandledrejection', function(event) {
  console.error('未处理的 Promise 错误:', event.reason);

  // 隐藏加载动画
  if (uiManager) {
    uiManager.hideLoading();
  }
});

/**
 * 页面可见性变化处理
 */
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    console.log('页面隐藏');
  } else {
    console.log('页面显示');
  }
});

/**
 * 页面加载完成处理
 */
window.addEventListener('load', function() {
  console.log('页面完全加载完成');

  // 预加载一些资源
  preloadResources();
});

/**
 * 预加载资源
 */
function preloadResources() {
  // 预加载字体
  if ('fonts' in document) {
    Promise.all([
      document.fonts.load('1rem "Noto Serif SC"'),
      document.fonts.load('1rem "ZCOOL XiaoWei"')
    ]).then(() => {
      console.log('字体加载完成');
    }).catch(err => {
      console.log('字体加载失败:', err);
    });
  }
}

/**
 * 页面离开前处理
 */
window.addEventListener('beforeunload', function(event) {
  // 如果用户正在填写表单，提示是否离开
  if (uiManager && uiManager.form) {
    const name = document.getElementById('name').value;
    const birthday = document.getElementById('birthday').value;
    const birthtime = document.getElementById('birthtime').value;

    if (name || birthday || birthtime) {
      event.preventDefault();
      event.returnValue = '您正在填写命理测算信息，确定要离开吗？';
      return event.returnValue;
    }
  }
});

/**
 * 键盘快捷键处理
 */
document.addEventListener('keydown', function(event) {
  // Ctrl + Enter 提交表单
  if (event.ctrlKey && event.key === 'Enter') {
    if (uiManager && uiManager.form) {
      uiManager.form.dispatchEvent(new Event('submit'));
    }
  }

  // Escape 返回
  if (event.key === 'Escape') {
    if (uiManager && uiManager.resultSection.style.display !== 'none') {
      uiManager.showInputSection();
    }
  }
});

/**
 * 触摸设备优化
 */
if ('ontouchstart' in window) {
  document.body.classList.add('touch-device');

  // 添加触摸设备特定样式
  const touchStyle = document.createElement('style');
  touchStyle.textContent = `
    .touch-device .submit-btn:active {
      transform: scale(0.98);
    }

    .touch-device .tab-btn:active {
      background: var(--gold-light);
      color: var(--black);
    }

    .touch-device .advice-card:active {
      transform: scale(0.98);
    }
  `;
  document.head.appendChild(touchStyle);
}

/**
 * 性能监控
 */
if ('performance' in window) {
  window.addEventListener('load', function() {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0];
      if (perfData) {
        console.log('页面加载性能:', {
          总加载时间: Math.round(perfData.loadEventEnd - perfData.startTime) + 'ms',
          DOM解析时间: Math.round(perfData.domContentLoadedEventEnd - perfData.startTime) + 'ms',
          首次渲染时间: Math.round(perfData.firstPaint - perfData.startTime) + 'ms'
        });
      }
    }, 0);
  });
}

/**
 * Service Worker 注册（用于离线访问）
 */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // 这里可以注册 Service Worker 实现离线访问
    // 目前先不实现，保持简单
    console.log('Service Worker 支持检测：支持');
  });
}

/**
 * 控制台输出美化
 */
console.log(
  '%c☯ 梅花易数 · 命理测算 ☯',
  'color: #d4a843; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);'
);

console.log(
  '%c基于宋代邵雍梅花易数，以数起卦，以卦断事',
  'color: #666; font-size: 14px;'
);

console.log(
  '%c提示：按 Ctrl+Enter 可快速提交，按 Escape 可返回',
  'color: #999; font-size: 12px;'
);
