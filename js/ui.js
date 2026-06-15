/* ============================================
   梅花易数算命网站 - 界面交互处理（增强版）
   ============================================ */

/**
 * 界面管理类
 */
class UIManager {
  constructor() {
    this.loading = document.getElementById('loading');
    this.inputSection = document.getElementById('input-section');
    this.resultSection = document.getElementById('result-section');
    this.form = document.getElementById('fortune-form');
    this.backBtn = document.getElementById('back-btn');

    this.fortuneAnalyzer = new FortuneAnalyzer();
    this.yearlyChart = new YearlyFortuneChart('yearly-canvas');
    this.wuxingChart = new WuXingChart('wuxing-canvas');

    this.currentData = null;

    this.init();
  }

  /**
   * 初始化
   */
  init() {
    this.bindEvents();
    this.hideLoading();
    this.initParticles();
    this.initScrollAnimations();
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    // 表单提交
    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }

    // 返回按钮
    if (this.backBtn) {
      this.backBtn.addEventListener('click', () => {
        this.showInputSection();
      });
    }

    // 分享按钮
    const shareBtn = document.getElementById('share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        this.shareResult();
      });
    }
  }

  /**
   * 处理表单提交
   */
  handleFormSubmit() {
    const name = document.getElementById('name').value.trim();
    const birthday = document.getElementById('birthday').value;
    const birthtime = document.getElementById('birthtime').value;

    // 验证输入
    if (!name || !birthday || !birthtime) {
      this.showToast('请填写完整信息');
      return;
    }

    // 解析日期
    const date = new Date(birthday);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    // 验证日期
    if (isNaN(year) || isNaN(month) || isNaN(day)) {
      this.showToast('请输入有效的日期');
      return;
    }

    // 显示加载动画
    this.showLoading();

    // 模拟计算延迟（实际计算很快，这里是为了展示动画）
    setTimeout(() => {
      this.calculateAndShowResult(name, year, month, day, birthtime);
    }, 1500);
  }

  /**
   * 计算并显示结果
   */
  calculateAndShowResult(name, year, month, day, birthtime) {
    try {
      // 计算卦象
      const guaResult = calculateComprehensiveGua(name, year, month, day, birthtime);

      // 计算五行
      const wuXingResult = calculateWuXing(year, month, day, birthtime);
      const wuXingAnalysis = analyzeWuXingBalance(wuXingResult.wuXingCount);

      // 计算逐年运势
      const yearlyFortune = calculateYearlyFortune(year, guaResult.upperGua);

      // 获取卦象信息
      const upperGuaInfo = getGuaInfo(guaResult.upperGua);
      const lowerGuaInfo = getGuaInfo(guaResult.lowerGua);
      const benGua64 = get64GuaInfo(guaResult.guaKey);
      const bianGua64 = get64GuaInfo(guaResult.bianGuaKey);

      // 获取详细卦象信息
      const benGuaDetail = GUA_64_DETAIL[guaResult.guaKey] || GUA_64_DETAIL['11'];
      const bianGuaDetail = GUA_64_DETAIL[guaResult.bianGuaKey] || GUA_64_DETAIL['11'];

      // 获取性格分析
      const personality = getPersonalityAnalysis(guaResult.upperGua);

      // 获取开运建议
      const advices = getAdvice(wuXingAnalysis, guaResult.upperGua);

      // 保存当前数据
      this.currentData = {
        name,
        year,
        month,
        day,
        birthtime,
        guaResult,
        wuXingResult,
        wuXingAnalysis,
        yearlyFortune,
        upperGuaInfo,
        lowerGuaInfo,
        benGua64,
        bianGua64,
        benGuaDetail,
        bianGuaDetail,
        personality,
        advices,
        benGua: guaResult.upperGua
      };

      // 显示结果
      this.showResult();

    } catch (error) {
      console.error('计算出错:', error);
      this.showToast('计算出错，请重试');
      this.hideLoading();
    }
  }

  /**
   * 显示结果页面
   */
  showResult() {
    // 更新四柱八字
    this.updateBaZhuDisplay();

    // 更新卦象显示
    this.updateGuaDisplay();

    // 更新五行显示
    this.updateWuXingDisplay();

    // 更新性格分析
    this.updatePersonalityDisplay();

    // 更新运势分析
    this.updateFortuneDisplay();

    // 更新幸运指南
    this.updateLuckyDisplay();

    // 更新逐年运势
    this.updateYearlyFortuneDisplay();

    // 更新婚姻配对
    this.updateMarriageDisplay();

    // 更新健康养生
    this.updateHealthDisplay();

    // 更新开运建议
    this.updateAdviceDisplay();

    // 更新详细总结
    this.updateSummaryDisplay();

    // 更新用户信息
    this.updateUserInfo();

    // 切换页面
    this.inputSection.style.display = 'none';
    this.resultSection.style.display = 'block';

    // 隐藏加载动画
    this.hideLoading();

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 添加入场动画
    this.addEntryAnimations();
  }

  /**
   * 更新用户信息
   */
  updateUserInfo() {
    const nameEl = document.getElementById('result-name');
    const birthdayEl = document.getElementById('result-birthday');

    if (nameEl) {
      nameEl.textContent = `${this.currentData.name} 的命理分析`;
    }

    if (birthdayEl) {
      const { year, month, day, birthtime } = this.currentData;
      const timeMap = {
        '23-1': '子时', '1-3': '丑时', '3-5': '寅时', '5-7': '卯时',
        '7-9': '辰时', '9-11': '巳时', '11-13': '午时', '13-15': '未时',
        '15-17': '申时', '17-19': '酉时', '19-21': '戌时', '21-23': '亥时'
      };
      birthdayEl.textContent = `公历 ${year}年${month}月${day}日 ${timeMap[birthtime] || ''}`;
    }
  }

  /**
   * 更新四柱八字显示
   */
  updateBaZhuDisplay() {
    const { wuXingResult } = this.currentData;

    // 年柱
    const yearGanzhi = document.getElementById('year-ganzhi');
    const yearElement = document.getElementById('year-element');
    if (yearGanzhi) yearGanzhi.textContent = wuXingResult.yearGanZhi.ganZhi;
    if (yearElement) yearElement.textContent = TIAN_GAN_DETAIL[wuXingResult.yearGanZhi.gan].element;

    // 月柱
    const monthGanzhi = document.getElementById('month-ganzhi');
    const monthElement = document.getElementById('month-element');
    if (monthGanzhi) monthGanzhi.textContent = wuXingResult.monthGanZhi.ganZhi;
    if (monthElement) monthElement.textContent = TIAN_GAN_DETAIL[wuXingResult.monthGanZhi.gan].element;

    // 日柱
    const dayGanzhi = document.getElementById('day-ganzhi');
    const dayElement = document.getElementById('day-element');
    if (dayGanzhi) dayGanzhi.textContent = wuXingResult.dayGanZhi.ganZhi;
    if (dayElement) dayElement.textContent = TIAN_GAN_DETAIL[wuXingResult.dayGanZhi.gan].element;

    // 时柱
    const hourGanzhi = document.getElementById('hour-ganzhi');
    const hourElement = document.getElementById('hour-element');
    if (hourGanzhi) hourGanzhi.textContent = wuXingResult.hourGanZhi.ganZhi;
    if (hourElement) hourElement.textContent = TIAN_GAN_DETAIL[wuXingResult.hourGanZhi.gan].element;

    // 纳音
    const nayinContent = document.getElementById('nayin-content');
    if (nayinContent) {
      const yearNayin = NA_YIN[wuXingResult.yearGanZhi.ganZhi] || '未知';
      const dayNayin = NA_YIN[wuXingResult.dayGanZhi.ganZhi] || '未知';
      nayinContent.innerHTML = `
        <p><strong>年柱纳音：</strong>${yearNayin}</p>
        <p><strong>日柱纳音：</strong>${dayNayin}</p>
      `;
    }
  }

  /**
   * 更新卦象显示
   */
  updateGuaDisplay() {
    const { guaResult, upperGuaInfo, lowerGuaInfo, benGua64, bianGua64, benGuaDetail, bianGuaDetail } = this.currentData;

    // 本命卦
    const benGuaSymbol = document.getElementById('ben-gua');
    const benGuaName = document.getElementById('ben-gua-name');
    const benGuaCi = document.getElementById('ben-gua-ci');
    const benGuaXiang = document.getElementById('ben-gua-xiang');

    if (benGuaSymbol) {
      benGuaSymbol.innerHTML = `
        <div class="gua-lines">
          ${this.generateGuaLines(guaResult.upperGua, guaResult.lowerGua)}
        </div>
      `;
    }
    if (benGuaName) benGuaName.textContent = benGua64.name;
    if (benGuaCi) benGuaCi.textContent = benGuaDetail.guaCi;
    if (benGuaXiang) benGuaXiang.textContent = benGuaDetail.xiangCi;

    // 动爻
    const movingLine = document.getElementById('moving-line');
    const movingDesc = document.getElementById('moving-desc');

    if (movingLine) {
      movingLine.innerHTML = this.generateMovingLineDisplay(guaResult.movingLine);
    }
    if (movingDesc) {
      movingDesc.textContent = `第${guaResult.movingLine}爻动，主变化之意`;
    }

    // 变卦
    const bianGuaSymbol = document.getElementById('bian-gua');
    const bianGuaName = document.getElementById('bian-gua-name');
    const bianGuaCi = document.getElementById('bian-gua-ci');
    const bianGuaXiang = document.getElementById('bian-gua-xiang');

    if (bianGuaSymbol) {
      bianGuaSymbol.innerHTML = `
        <div class="gua-lines">
          ${this.generateGuaLines(guaResult.bianUpperGua, guaResult.bianLowerGua)}
        </div>
      `;
    }
    if (bianGuaName) bianGuaName.textContent = bianGua64.name;
    if (bianGuaCi) bianGuaCi.textContent = bianGuaDetail.guaCi;
    if (bianGuaXiang) bianGuaXiang.textContent = bianGuaDetail.xiangCi;

    // 卦象详情
    const guaDetail = document.getElementById('gua-detail');
    if (guaDetail) {
      guaDetail.innerHTML = `
        <h4>卦象详解</h4>
        <p><strong>卦辞：</strong>${benGuaDetail.guaCi}</p>
        <p><strong>彖辞：</strong>${benGuaDetail.tuanCi}</p>
        <p><strong>象辞：</strong>${benGuaDetail.xiangCi}</p>
        <p><strong>卦象性质：</strong>${benGuaDetail.nature}</p>
        <p><strong>对应方位：</strong>${benGuaDetail.direction}</p>
        <p><strong>对应季节：</strong>${benGuaDetail.season}</p>
      `;
    }
  }

  /**
   * 生成卦象线条
   */
  generateGuaLines(upperGua, lowerGua) {
    const lines = [];

    // 上卦（从上到下）
    for (let i = 2; i >= 0; i--) {
      const isYang = this.isYangLine(upperGua, i);
      lines.push(`<div class="gua-line ${isYang ? 'yang' : 'yin'}"></div>`);
    }

    // 下卦（从上到下）
    for (let i = 2; i >= 0; i--) {
      const isYang = this.isYangLine(lowerGua, i);
      lines.push(`<div class="gua-line ${isYang ? 'yang' : 'yin'}"></div>`);
    }

    return lines.join('');
  }

  /**
   * 判断是否为阳爻
   */
  isYangLine(guaNumber, position) {
    // 八卦的二进制表示
    const guaBinary = {
      1: [1, 1, 1], // 乾
      2: [1, 1, 0], // 兑
      3: [1, 0, 1], // 离
      4: [1, 0, 0], // 震
      5: [0, 1, 1], // 巽
      6: [0, 1, 0], // 坎
      7: [0, 0, 1], // 艮
      8: [0, 0, 0]  // 坤
    };

    return guaBinary[guaNumber] && guaBinary[guaNumber][position] === 1;
  }

  /**
   * 生成动爻显示
   */
  generateMovingLineDisplay(movingLine) {
    let html = '';
    for (let i = 6; i >= 1; i--) {
      const isMoving = i === movingLine;
      const isYang = i % 2 === 1;
      html += `<div class="line-segment ${isYang ? '' : 'broken'} ${isMoving ? 'moving' : ''}"></div>`;
    }
    return html;
  }

  /**
   * 更新五行显示
   */
  updateWuXingDisplay() {
    const { wuXingResult, wuXingAnalysis, benGuaDetail } = this.currentData;

    // 绘制五行图表
    this.wuxingChart.draw(wuXingResult.wuXingCount);

    // 更新五行条形图
    const barsContainer = document.getElementById('wuxing-bars');
    if (barsContainer) {
      const elements = ['金', '木', '水', '火', '土'];
      const colors = { '金': 'jin', '木': 'mu', '水': 'shui', '火': 'huo', '土': 'tu' };
      const maxCount = Math.max(...Object.values(wuXingResult.wuXingCount));

      barsContainer.innerHTML = elements.map(element => {
        const count = wuXingResult.wuXingCount[element] || 0;
        const percentage = (count / maxCount) * 100;

        return `
          <div class="wuxing-bar-item">
            <span class="wuxing-label">${element}</span>
            <div class="wuxing-bar">
              <div class="wuxing-bar-fill ${colors[element]}" style="width: ${percentage}%"></div>
            </div>
            <span class="wuxing-bar-value">${count}</span>
          </div>
        `;
      }).join('');
    }

    // 更新五行分析文字
    const analysisContainer = document.getElementById('wuxing-analysis');
    if (analysisContainer) {
      let analysisText = '';

      if (wuXingAnalysis.strongest) {
        analysisText += `<p>五行最旺：<strong>${wuXingAnalysis.strongest}</strong></p>`;
      }
      if (wuXingAnalysis.weakest) {
        analysisText += `<p>五行最弱：<strong>${wuXingAnalysis.weakest}</strong></p>`;
      }
      if (wuXingAnalysis.lacking.length > 0) {
        analysisText += `<p>五行缺失：${wuXingAnalysis.lacking.join('、')}</p>`;
      }

      analysisContainer.innerHTML = analysisText || '<p>五行相对平衡</p>';
    }

    // 更新五行建议
    const wuxingAdvice = document.getElementById('wuxing-advice');
    if (wuxingAdvice) {
      const mainElement = benGuaDetail.element;
      const elementInfo = WUXING_PROPERTIES[mainElement];

      wuxingAdvice.innerHTML = `
        <h4>五行养生建议</h4>
        <p><strong>您的本命卦五行属${mainElement}，${WUXING_RELATIONS[mainElement].shengBy}生${mainElement}，${mainElement}生${WUXING_RELATIONS[mainElement].sheng}。</strong></p>
        <p>• 方位：宜往${elementInfo.direction}方发展</p>
        <p>• 颜色：多穿${elementInfo.color.join('、')}系衣物</p>
        <p>• 数字：幸运数字为${elementInfo.number.join('、')}</p>
        <p>• 季节：${elementInfo.season}季运势较旺</p>
        <p>• 口味：适当食用${elementInfo.taste}味食物</p>
        <p>• 脏腑：注意保养${elementInfo.organ}</p>
      `;
    }
  }

  /**
   * 更新性格分析显示
   */
  updatePersonalityDisplay() {
    const { benGuaDetail } = this.currentData;
    const personality = benGuaDetail.personality;
    const container = document.getElementById('personality-content');

    if (container) {
      container.innerHTML = `
        <div class="personality-card">
          <h4>✨ 性格优势</h4>
          <p>${personality.strengths.join('、')}</p>
        </div>
        <div class="personality-card">
          <h4>⚠️ 注意事项</h4>
          <p>${personality.weaknesses.join('、')}</p>
        </div>
        <div class="personality-card">
          <h4>🎭 气质特点</h4>
          <p>${personality.temperament}</p>
        </div>
        <div class="personality-card">
          <h4>💫 人生追求</h4>
          <p>${personality.ideal}</p>
        </div>
      `;
    }
  }

  /**
   * 更新运势分析显示
   */
  updateFortuneDisplay() {
    this.fortuneAnalyzer.init(this.currentData);
  }

  /**
   * 更新幸运指南显示
   */
  updateLuckyDisplay() {
    const { benGuaDetail } = this.currentData;
    const mainElement = benGuaDetail.element;
    const elementInfo = WUXING_PROPERTIES[mainElement];

    // 吉方
    const luckyDirection = document.getElementById('lucky-direction');
    if (luckyDirection) {
      luckyDirection.textContent = elementInfo.direction;
    }

    // 吉数
    const luckyNumber = document.getElementById('lucky-number');
    if (luckyNumber) {
      luckyNumber.textContent = elementInfo.number.join('、');
    }

    // 吉色
    const luckyColor = document.getElementById('lucky-color');
    if (luckyColor) {
      luckyColor.textContent = elementInfo.color[0];
    }

    // 吉味
    const luckyTaste = document.getElementById('lucky-taste');
    if (luckyTaste) {
      luckyTaste.textContent = elementInfo.taste;
    }
  }

  /**
   * 更新逐年运势显示
   */
  updateYearlyFortuneDisplay() {
    const { yearlyFortune } = this.currentData;

    // 绘制逐年运势图表
    this.yearlyChart.draw(yearlyFortune);

    // 更新逐年运势详情
    const detailsContainer = document.getElementById('yearly-details');
    if (detailsContainer) {
      // 只显示未来10年和过去5年的运势
      const currentYear = new Date().getFullYear();
      const filteredFortune = yearlyFortune.filter(item =>
        item.year >= currentYear - 5 && item.year <= currentYear + 10
      );

      detailsContainer.innerHTML = filteredFortune.map(item => `
        <div class="yearly-card year-${item.level}">
          <div class="yearly-year">
            <span>${item.year}年</span>
            <span class="yearly-ganzhi">${item.ganZhi}年</span>
          </div>
          <span class="yearly-level ${item.level}">${this.getFortuneLevelText(item.level)}</span>
          <div class="yearly-desc">${item.description}</div>
        </div>
      `).join('');
    }
  }

  /**
   * 更新婚姻配对显示
   */
  updateMarriageDisplay() {
    const { benGuaDetail, benGua } = this.currentData;
    const container = document.getElementById('marriage-content');

    if (container) {
      const bestMatch = benGuaDetail.love.bestMatch || [];
      const worstMatch = benGuaDetail.love.worstMatch || [];

      const bestMatchNames = bestMatch.map(num => GUA_DATA[num] ? GUA_DATA[num].name + '卦' : '').filter(Boolean);
      const worstMatchNames = worstMatch.map(num => GUA_DATA[num] ? GUA_DATA[num].name + '卦' : '').filter(Boolean);

      container.innerHTML = `
        <div class="marriage-card">
          <h4>💕 感情特点</h4>
          <p>${benGuaDetail.love.description}</p>
        </div>
        <div class="marriage-card">
          <h4>💑 最佳配对</h4>
          <p>${bestMatchNames.length > 0 ? bestMatchNames.map(name => `<span class="match-item good">${name}</span>`).join('') : '暂无数据'}</p>
          <p style="margin-top: 10px; font-size: 0.9rem;">${benGuaDetail.love.advice}</p>
        </div>
        <div class="marriage-card">
          <h4>⚠️ 需要注意</h4>
          <p>${worstMatchNames.length > 0 ? worstMatchNames.map(name => `<span class="match-item bad">${name}</span>`).join('') : '暂无数据'}</p>
          <p style="margin-top: 10px; font-size: 0.9rem;">与这些卦象的人相处需要更多包容和理解</p>
        </div>
      `;
    }
  }

  /**
   * 更新健康养生显示
   */
  updateHealthDisplay() {
    const { benGuaDetail } = this.currentData;
    const container = document.getElementById('health-content');

    if (container) {
      container.innerHTML = `
        <div class="health-card">
          <h4>🏥 健康概况</h4>
          <p>${benGuaDetail.health.description}</p>
        </div>
        <div class="health-card">
          <h4>⚠️ 薄弱部位</h4>
          <ul>
            ${benGuaDetail.health.weakParts.map(part => `<li>${part}</li>`).join('')}
          </ul>
        </div>
        <div class="health-card">
          <h4>💪 养生建议</h4>
          <p>${benGuaDetail.health.advice}</p>
        </div>
        <div class="health-card">
          <h4>🍽️ 饮食建议</h4>
          <p>根据五行属性，建议多食用${WUXING_PROPERTIES[benGuaDetail.element].taste}味食物，有助于补益${benGuaDetail.element}行能量。</p>
        </div>
      `;
    }
  }

  /**
   * 更新开运建议显示
   */
  updateAdviceDisplay() {
    const { advices } = this.currentData;
    const container = document.getElementById('advice-content');

    if (container) {
      container.innerHTML = advices.map(advice => `
        <div class="advice-card">
          <div class="advice-icon">${advice.icon}</div>
          <h4>${advice.title}</h4>
          <p>${advice.content}</p>
        </div>
      `).join('');
    }
  }

  /**
   * 更新详细总结显示
   */
  updateSummaryDisplay() {
    const container = document.getElementById('summary-content');

    if (container) {
      // 生成详细总结
      const summaryText = fortuneSummary.generate(this.currentData);

      // 将文本转换为 HTML 格式
      const summaryHtml = summaryText.split('\n\n').map(section => {
        if (section.startsWith('【') && section.includes('】')) {
          const titleEnd = section.indexOf('】') + 1;
          const title = section.substring(0, titleEnd);
          const content = section.substring(titleEnd).trim();
          return `<div class="summary-block">
            <h4 class="summary-title">${title}</h4>
            <div class="summary-text">${content.replace(/\n/g, '<br>')}</div>
          </div>`;
        }
        return `<div class="summary-block">
          <div class="summary-text">${section.replace(/\n/g, '<br>')}</div>
        </div>`;
      }).join('');

      container.innerHTML = summaryHtml;
    }
  }

  /**
   * 获取运势等级文字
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

  /**
   * 显示输入页面
   */
  showInputSection() {
    this.resultSection.style.display = 'none';
    this.inputSection.style.display = 'flex';

    // 清空表单
    if (this.form) {
      this.form.reset();
    }

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * 显示加载动画
   */
  showLoading() {
    if (this.loading) {
      this.loading.classList.remove('hidden');
    }
  }

  /**
   * 隐藏加载动画
   */
  hideLoading() {
    if (this.loading) {
      this.loading.classList.add('hidden');
    }
  }

  /**
   * 显示提示消息
   */
  showToast(message) {
    // 创建提示元素
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 10000;
      animation: fadeInDown 0.3s ease;
    `;

    document.body.appendChild(toast);

    // 3秒后移除
    setTimeout(() => {
      toast.style.animation = 'fadeInUp 0.3s ease reverse';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  }

  /**
   * 分享结果
   */
  shareResult() {
    if (!this.currentData) return;

    const { name, benGua64, wuXingAnalysis } = this.currentData;

    // 构建分享文本
    const shareText = `我用梅花易数算命网站测算了我的命理！

姓名：${name}
本命卦：${benGua64.name}
五行旺衰：${wuXingAnalysis.strongest || '平衡'}

你也来试试吧！`;

    // 尝试使用 Web Share API
    if (navigator.share) {
      navigator.share({
        title: '梅花易数 · 命理测算',
        text: shareText,
        url: window.location.href
      }).catch(err => {
        console.log('分享失败:', err);
        this.copyToClipboard(shareText);
      });
    } else {
      this.copyToClipboard(shareText);
    }
  }

  /**
   * 复制到剪贴板
   */
  copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      this.showToast('已复制到剪贴板，可以分享给朋友');
    }).catch(() => {
      this.showToast('复制失败，请手动复制');
    });
  }

  /**
   * 初始化粒子效果
   */
  initParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);

    // 创建粒子
    for (let i = 0; i < 10; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particlesContainer.appendChild(particle);
    }
  }

  /**
   * 初始化滚动动画
   */
  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // 观察所有需要动画的元素
    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });
  }

  /**
   * 添加入场动画
   */
  addEntryAnimations() {
    const sections = this.resultSection.querySelectorAll('.section-card');

    sections.forEach((section, index) => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(30px)';
      section.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;

      setTimeout(() => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }, 100);
    });
  }
}

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    UIManager
  };
}
