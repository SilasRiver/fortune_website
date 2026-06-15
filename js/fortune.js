/* ============================================
   梅花易数算命网站 - 运势分析模块
   ============================================ */

/**
 * 运势分析类
 */
class FortuneAnalyzer {
  constructor() {
    this.currentTab = 'career';
    this.fortuneData = null;
  }

  /**
   * 初始化运势分析
   * @param {object} data - 算命数据
   */
  init(data) {
    this.fortuneData = data;
    this.bindEvents();
    this.showFortune('career');
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const type = e.target.dataset.tab;
        this.switchTab(type);
      });
    });
  }

  /**
   * 切换标签
   * @param {string} type - 标签类型
   */
  switchTab(type) {
    // 更新标签样式
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${type}"]`).classList.add('active');

    // 显示对应运势
    this.showFortune(type);
    this.currentTab = type;
  }

  /**
   * 显示运势
   * @param {string} type - 运势类型
   */
  showFortune(type) {
    const content = document.getElementById('fortune-content');
    if (!content || !this.fortuneData) return;

    const guaNumber = this.fortuneData.benGua;
    const fortune = getFortuneAnalysis(guaNumber, type);

    content.innerHTML = `
      <div class="fortune-detail animate-fade-in">
        <h4>${fortune.title}</h4>
        <p class="fortune-text">${fortune.content}</p>
        <div class="fortune-suggestion">
          <strong>💡 建议：</strong>
          <p>${fortune.suggestion}</p>
        </div>
      </div>
    `;
  }

  /**
   * 获取运势等级颜色
   * @param {string} level - 运势等级
   * @returns {string} - 颜色值
   */
  getFortuneColor(level) {
    const colors = {
      'excellent': '#4caf50',
      'good': '#8bc34a',
      'normal': '#2196f3',
      'bad': '#f44336'
    };
    return colors[level] || colors['normal'];
  }

  /**
   * 获取运势等级文字
   * @param {string} level - 运势等级
   * @returns {string} - 等级文字
   */
  getFortuneLevelText(level) {
    const texts = {
      'excellent': '大吉',
      'good': '吉',
      'normal': '平',
      'bad': '凶'
    };
    return texts[level] || '平';
  }
}

/**
 * 逐年运势图表类
 */
class YearlyFortuneChart {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.data = [];
    this.animationProgress = 0;
  }

  /**
   * 绘制图表
   * @param {array} data - 逐年运势数据
   */
  draw(data) {
    this.data = data;
    this.animationProgress = 0;
    this.animate();
  }

  /**
   * 动画绘制
   */
  animate() {
    if (this.animationProgress >= 1) return;

    this.animationProgress += 0.02;
    if (this.animationProgress > 1) this.animationProgress = 1;

    this.render();

    requestAnimationFrame(() => this.animate());
  }

  /**
   * 渲染图表
   */
  render() {
    if (!this.ctx || !this.data.length) return;

    const ctx = this.ctx;
    const canvas = this.canvas;
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // 清空画布
    ctx.clearRect(0, 0, width, height);

    // 绘制背景
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, width, height);

    // 绘制网格线
    this.drawGrid(ctx, padding, chartWidth, chartHeight);

    // 绘制运势曲线
    this.drawLine(ctx, padding, chartWidth, chartHeight);

    // 绘制数据点
    this.drawPoints(ctx, padding, chartWidth, chartHeight);

    // 绘制标签
    this.drawLabels(ctx, padding, chartWidth, chartHeight);
  }

  /**
   * 绘制网格
   */
  drawGrid(ctx, padding, chartWidth, chartHeight) {
    ctx.strokeStyle = '#e0d5c0';
    ctx.lineWidth = 1;

    // 水平网格线
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(padding + chartWidth, y);
      ctx.stroke();
    }

    // 垂直网格线
    const step = chartWidth / (this.data.length - 1);
    for (let i = 0; i < this.data.length; i++) {
      const x = padding + step * i;
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, padding + chartHeight);
      ctx.stroke();
    }
  }

  /**
   * 绘制运势曲线
   */
  drawLine(ctx, padding, chartWidth, chartHeight) {
    if (this.data.length < 2) return;

    const step = chartWidth / (this.data.length - 1);
    const points = this.data.map((item, index) => ({
      x: padding + step * index,
      y: padding + chartHeight - (this.getFortuneValue(item.level) / 4) * chartHeight * this.animationProgress
    }));

    // 绘制曲线
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
      const prevPoint = points[i - 1];
      const currPoint = points[i];
      const cpx = (prevPoint.x + currPoint.x) / 2;
      ctx.quadraticCurveTo(prevPoint.x + step / 2, prevPoint.y, cpx, (prevPoint.y + currPoint.y) / 2);
    }

    ctx.strokeStyle = '#c41a16';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 绘制填充区域
    ctx.lineTo(points[points.length - 1].x, padding + chartHeight);
    ctx.lineTo(points[0].x, padding + chartHeight);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, padding + chartHeight);
    gradient.addColorStop(0, 'rgba(196, 26, 22, 0.3)');
    gradient.addColorStop(1, 'rgba(196, 26, 22, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();
  }

  /**
   * 绘制数据点
   */
  drawPoints(ctx, padding, chartWidth, chartHeight) {
    const step = chartWidth / (this.data.length - 1);

    this.data.forEach((item, index) => {
      const x = padding + step * index;
      const y = padding + chartHeight - (this.getFortuneValue(item.level) / 4) * chartHeight * this.animationProgress;

      // 绘制外圈
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#c41a16';
      ctx.lineWidth = 2;
      ctx.stroke();

      // 绘制内圈
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.getFortuneColor(item.level);
      ctx.fill();
    });
  }

  /**
   * 绘制标签
   */
  drawLabels(ctx, padding, chartWidth, chartHeight) {
    ctx.font = '12px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#666666';

    // 绘制年份标签
    const step = chartWidth / (this.data.length - 1);
    this.data.forEach((item, index) => {
      if (index % Math.ceil(this.data.length / 10) === 0 || index === this.data.length - 1) {
        const x = padding + step * index;
        ctx.fillText(item.year + '年', x, padding + chartHeight + 20);
      }
    });

    // 绘制运势等级标签
    ctx.textAlign = 'right';
    const levels = ['大吉', '吉', '平', '凶'];
    levels.forEach((level, index) => {
      const y = padding + (chartHeight / 4) * index;
      ctx.fillText(level, padding - 10, y + 5);
    });
  }

  /**
   * 获取运势数值
   * @param {string} level - 运势等级
   * @returns {number} - 数值
   */
  getFortuneValue(level) {
    const values = {
      'excellent': 4,
      'good': 3,
      'normal': 2,
      'bad': 1
    };
    return values[level] || 2;
  }

  /**
   * 获取运势颜色
   * @param {string} level - 运势等级
   * @returns {string} - 颜色值
   */
  getFortuneColor(level) {
    const colors = {
      'excellent': '#4caf50',
      'good': '#8bc34a',
      'normal': '#2196f3',
      'bad': '#f44336'
    };
    return colors[level] || colors['normal'];
  }
}

/**
 * 五行图表类
 */
class WuXingChart {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.data = null;
    this.animationProgress = 0;
  }

  /**
   * 绘制图表
   * @param {object} data - 五行数据
   */
  draw(data) {
    this.data = data;
    this.animationProgress = 0;
    this.animate();
  }

  /**
   * 动画绘制
   */
  animate() {
    if (this.animationProgress >= 1) return;

    this.animationProgress += 0.02;
    if (this.animationProgress > 1) this.animationProgress = 1;

    this.render();

    requestAnimationFrame(() => this.animate());
  }

  /**
   * 渲染图表
   */
  render() {
    if (!this.ctx || !this.data) return;

    const ctx = this.ctx;
    const canvas = this.canvas;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制背景
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制五角星
    this.drawPentagon(ctx, centerX, centerY, radius);

    // 绘制五行属性
    this.drawWuXing(ctx, centerX, centerY, radius);

    // 绘制标签
    this.drawLabels(ctx, centerX, centerY, radius);
  }

  /**
   * 绘制五角星
   */
  drawPentagon(ctx, centerX, centerY, radius) {
    const points = this.getPentagonPoints(centerX, centerY, radius);

    // 绘制外框
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < 5; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();
    ctx.strokeStyle = '#d4a843';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 绘制内部连线
    ctx.strokeStyle = 'rgba(212, 168, 67, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      for (let j = i + 1; j < 5; j++) {
        ctx.beginPath();
        ctx.moveTo(points[i].x, points[i].y);
        ctx.lineTo(points[j].x, points[j].y);
        ctx.stroke();
      }
    }
  }

  /**
   * 绘制五行属性
   */
  drawWuXing(ctx, centerX, centerY, radius) {
    const points = this.getPentagonPoints(centerX, centerY, radius * 0.8);
    const wuXing = ['金', '木', '水', '火', '土'];
    const colors = ['#d4a843', '#4a8c6f', '#2c6fbb', '#c41a16', '#8b7355'];

    wuXing.forEach((element, index) => {
      const point = points[index];
      const value = this.data[element] || 0;
      const maxValue = Math.max(...Object.values(this.data));
      const normalizedValue = (value / maxValue) * this.animationProgress;

      // 绘制填充区域
      const innerRadius = radius * 0.8 * normalizedValue;
      const innerPoints = this.getPentagonPoints(centerX, centerY, innerRadius);

      ctx.beginPath();
      ctx.moveTo(innerPoints[0].x, innerPoints[0].y);
      for (let i = 1; i < 5; i++) {
        ctx.lineTo(innerPoints[i].x, innerPoints[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = colors[index] + '40';
      ctx.fill();
      ctx.strokeStyle = colors[index];
      ctx.lineWidth = 2;
      ctx.stroke();

      // 绘制数值
      ctx.font = '14px "Noto Serif SC", serif';
      ctx.fillStyle = colors[index];
      ctx.textAlign = 'center';
      ctx.fillText(`${element}: ${value}`, point.x, point.y + 20);
    });
  }

  /**
   * 绘制标签
   */
  drawLabels(ctx, centerX, centerY, radius) {
    const points = this.getPentagonPoints(centerX, centerY, radius + 20);
    const labels = ['金', '木', '水', '火', '土'];

    ctx.font = '16px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    labels.forEach((label, index) => {
      ctx.fillStyle = '#333333';
      ctx.fillText(label, points[index].x, points[index].y);
    });
  }

  /**
   * 获取五角星顶点坐标
   */
  getPentagonPoints(centerX, centerY, radius) {
    const points = [];
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
      points.push({
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      });
    }
    return points;
  }
}

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FortuneAnalyzer,
    YearlyFortuneChart,
    WuXingChart
  };
}
