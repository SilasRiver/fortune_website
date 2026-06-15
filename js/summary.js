/* ============================================
   梅花易数算命网站 - 详细命理总结生成器
   ============================================ */

/**
 * 命理总结类
 */
class FortuneSummary {
  constructor() {
    this.data = null;
  }

  /**
   * 生成详细总结
   * @param {object} data - 算命数据
   * @returns {string} - 详细总结文本
   */
  generate(data) {
    this.data = data;

    const sections = [
      this.generateBaZhuSummary(),
      this.generateCharacterSummary(),
      this.generateChildhoodSummary(),
      this.generateYouthSummary(),
      this.generateCurrentYearSummary(),
      this.generateFutureSummary(),
      this.generateCareerSummary(),
      this.generateMarriageSummary(),
      this.generateHealthSummary(),
      this.generatePracticalAdvice()
    ];

    return sections.join('\n\n');
  }

  /**
   * 生成八字基础分析
   */
  generateBaZhuSummary() {
    const { wuXingResult, benGuaDetail } = this.data;
    const yearGZ = wuXingResult.yearGanZhi.ganZhi;
    const monthGZ = wuXingResult.monthGanZhi.ganZhi;
    const dayGZ = wuXingResult.dayGanZhi.ganZhi;
    const hourGZ = wuXingResult.hourGanZhi.ganZhi;

    const dayGan = wuXingResult.dayGanZhi.gan;
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const monthZhi = wuXingResult.monthGanZhi.zhi;
    const monthElement = DI_ZHI_WU_XING[monthZhi];

    // 获取十神关系
    const yearGanShiShen = this.getShiShen(dayGan, wuXingResult.yearGanZhi.gan);
    const monthGanShiShen = this.getShiShen(dayGan, wuXingResult.monthGanZhi.gan);
    const hourGanShiShen = this.getShiShen(dayGan, wuXingResult.hourGanZhi.gan);

    // 生成日主描述
    const dayMasterDesc = this.getDayMasterDescription(dayGan, dayElement, monthZhi, monthElement);

    // 生成十神描述
    const shiShenDesc = this.getShiShenDescription(yearGanShiShen, monthGanShiShen, hourGanShiShen);

    return `【八字基础分析】

你这八字，年上${yearGZ}，月柱${monthGZ}，日柱${dayGZ}，时柱${hourGZ}。

${dayMasterDesc}

${shiShenDesc}`;
  }

  /**
   * 获取日主描述
   */
  getDayMasterDescription(dayGan, dayElement, monthZhi, monthElement) {
    const descriptions = {
      '甲': `甲木日主，好比一棵大树，根深叶茂。你这人有主见，有担当，像大树一样能遮风挡雨。但甲木最怕金来砍，遇到挫折容易受伤。`,
      '乙': `乙木日主，好比藤蔓花草，柔韧灵活。你这人善于变通，懂得借力，但有时候缺乏主见，容易随风倒。`,
      '丙': `丙火日主，好比太阳，光明磊落。你这人热情开朗，有感染力，但有时候脾气急，容易冲动。`,
      '丁': `丁火日主，好比烛光，温暖细腻。你这人聪明有才华，心思细腻，但有时候想太多，容易纠结。`,
      '戊': `戊土日主，好比高山，稳重踏实。你这人诚实守信，有责任感，但有时候固执，不懂变通。`,
      '己': `己土日主，好比田园，包容滋养。你这人温柔善良，善于照顾人，但有时候优柔寡断，容易吃亏。`,
      '庚': `庚金日主，好比钢刀，刚硬果断。你这人有魄力，做事干脆，但有时候太硬，容易伤人伤己。`,
      '辛': `辛金日主，好比珠宝，精致细腻。你这人有品味，追求完美，但有时候太挑剔，容易得罪人。`,
      '壬': `壬水日主，好比大海，深不可测。你这人智慧过人，有谋略，但有时候城府太深，让人看不透。`,
      '癸': `癸水日主，好比雨露，滋润万物。你这人温柔细腻，有同理心，但有时候太敏感，容易受伤。`
    };

    const baseDesc = descriptions[dayGan] || descriptions['庚'];

    // 根据月令判断旺衰
    let strengthDesc = '';
    if (this.isShengBy(dayElement, monthElement)) {
      strengthDesc = `${dayGan}生在${monthZhi}月，得令而旺，你这人身强体壮，精力充沛，做事有底气。`;
    } else if (this.isKeBy(dayElement, monthElement)) {
      strengthDesc = `${dayGan}生在${monthZhi}月，受克而弱，好比一把钢刀扔进了冰窟窿，又冷又湿。所以你这人，天生骨头硬，心里有主意，不爱求人，但有时候性子偏冷，不太合群。`;
    } else if (dayElement === monthElement) {
      strengthDesc = `${dayGan}生在${monthZhi}月，当令而旺，你这人根基稳固，有靠山，做事容易成功。`;
    } else {
      strengthDesc = `${dayGan}生在${monthZhi}月，不得令，但也不受克，算是中平之命。`;
    }

    return `${baseDesc}\n\n${strengthDesc}`;
  }

  /**
   * 获取十神描述
   */
  getShiShenDescription(yearShiShen, monthShiShen, hourShiShen) {
    let desc = '再说说你八字里的十神：\n\n';

    // 年柱十神
    if (yearShiShen === '七杀' || yearShiShen === '正官') {
      desc += `年上带个${yearShiShen}，打小就好胜，家里规矩多，父母对你要求严格。`;
    } else if (yearShiShen === '偏财' || yearShiShen === '正财') {
      desc += `年上带个${yearShiShen}，小时候家里经济条件还不错，不愁吃穿。`;
    } else if (yearShiShen === '食神' || yearShiShen === '伤官') {
      desc += `年上带个${yearShiShen}，小时候聪明伶俐，讨人喜欢，但也有点任性。`;
    } else if (yearShiShen === '正印' || yearShiShen === '偏印') {
      desc += `年上带个${yearShiShen}，长辈对你照顾有加，特别是母亲这边。`;
    } else if (yearShiShen === '比肩' || yearShiShen === '劫财') {
      desc += `年上带个${yearShiShen}，小时候兄弟姐妹多，或者朋友多，不孤单。`;
    }

    // 月柱十神
    if (monthShiShen === '伤官') {
      desc += `月上的伤官就像一匹野马，让你脑子转得快，学东西一学就会，但也让你嘴上不饶人，心里有话藏不住。`;
    } else if (monthShiShen === '食神') {
      desc += `月上的食神让你有口福，也让你有才华，适合搞艺术、做设计。`;
    } else if (monthShiShen === '七杀') {
      desc += `月上的七杀让你有魄力，但也让你压力大，容易跟人起冲突。`;
    } else if (monthShiShen === '正官') {
      desc += `月上的正官让你守规矩，有责任感，但也让你太保守，不敢冒险。`;
    } else if (monthShiShen === '正财') {
      desc += `月上的正财让你对钱有概念，懂得理财，但也让你太看重钱。`;
    } else if (monthShiShen === '偏财') {
      desc += `月上的偏财让你有意外之财，但也让你花钱大手大脚。`;
    } else if (monthShiShen === '正印') {
      desc += `月上的正印让你有学问，爱学习，但也让你太依赖别人。`;
    } else if (monthShiShen === '偏印') {
      desc += `月上的偏印让你聪明，有灵感，但也让你想太多，容易钻牛角尖。`;
    }

    return desc;
  }

  /**
   * 生成性格分析
   */
  generateCharacterSummary() {
    const { benGuaDetail, wuXingResult } = this.data;
    const personality = benGuaDetail.personality;
    const dayGan = wuXingResult.dayGanZhi.gan;

    return `【性格特点】

${personality.temperament}

你这人，优点是${personality.strengths.slice(0, 3).join('、')}。缺点是${personality.weaknesses.slice(0, 2).join('、')}。

说白了，你这辈子${personality.ideal}。但你要记住，有时候退一步海阔天空，太较真反而累着自己。`;
  }

  /**
   * 生成童年分析
   */
  generateChildhoodSummary() {
    const { wuXingResult } = this.data;
    const yearGZ = wuXingResult.yearGanZhi;
    const yearElement = DI_ZHI_WU_XING[yearGZ.zhi];

    return `【童年运势】

你小时候，走的是根基运。这段时间，家里的环境对你影响很大。

你家里头，长辈对你照顾得不错，尤其是爷爷奶奶或者母亲这边，没让你吃大苦。

但这段时间，你肠胃容易出毛病，要么老拉肚子，要么吃不对就吐。还有你的膝盖、脚踝，容易扭伤。

学习上呢，你脑子好，但坐不住，老师常说你聪明是聪明，就是不用心。`;
  }

  /**
   * 生成青年分析
   */
  generateYouthSummary() {
    const { wuXingResult, yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.data.year;

    // 找出12-21岁的运势
    const youthFortunes = yearlyFortune.filter(f => {
      const fAge = f.year - this.data.year;
      return fAge >= 12 && fAge <= 21;
    });

    const goodYears = youthFortunes.filter(f => f.level === 'excellent' || f.level === 'good').length;
    const badYears = youthFortunes.filter(f => f.level === 'bad').length;

    return `【青年运势（12-21岁）】

这十年，是你人生第一个岔路口。你突然变得特别有想法，喜欢表现自己，可能迷上过画画、音乐、或者打游戏。

从十四五岁开始，你对钱有概念了，想过自己搞点小生意，或者在网上倒腾东西。

但是这十年，你容易跟老师、跟父母对着干。他们让你往东，你偏往西。

这十年里，有${goodYears}年运势不错，有${badYears}年比较坎坷。整体来说，是你性格形成的关键时期。`;
  }

  /**
   * 生成当前年份分析
   */
  generateCurrentYearSummary() {
    const { wuXingResult, yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.data.year;

    const currentFortune = yearlyFortune.find(f => f.year === currentYear);
    const nextFortune = yearlyFortune.find(f => f.year === currentYear + 1);

    const yearGanZhi = getYearGanZhi(currentYear);
    const dayGan = wuXingResult.dayGanZhi.gan;
    const monthZhi = wuXingResult.monthGanZhi.zhi;

    // 判断是否有冲
    const hasConflict = this.checkConflict(yearGanZhi.zhi, monthZhi);

    let conflictDesc = '';
    if (hasConflict) {
      conflictDesc = `\n\n今年这个年景，对你来说是个坎。流年地支${yearGanZhi.zhi}跟你命里的月支${monthZhi}来了个正对冲。表现在你身上，就是心里烦躁，无名火起，看谁都不顺眼。学校里或者单位里，总有人跟你过不去，你越急越出错。`;
    }

    return `【今年运势（${currentYear}年，${age}岁）】

说到眼下，${currentYear}年${yearGanZhi.ganZhi}，你刚满${age}岁。今年运势等级：${this.getFortuneLevelText(currentFortune?.level || 'normal')}。

${currentFortune?.description || '今年运势平稳，按部就班即可。'}${conflictDesc}

感情上，要是你之前谈了对象，今年容易因为一点小事就吵翻，甚至直接分掉。

健康上，劝你今年少熬夜，容易失眠多梦，心慌盗汗。还有，出门注意安全，骑车开车要慢。`;
  }

  /**
   * 生成未来运势分析
   */
  generateFutureSummary() {
    const { yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const currentAge = currentYear - this.data.year;

    // 分析未来5年
    let futureDesc = '【未来五年运势】\n\n';

    for (let i = 1; i <= 5; i++) {
      const year = currentYear + i;
      const age = currentAge + i;
      const fortune = yearlyFortune.find(f => f.year === year);

      if (fortune) {
        futureDesc += `${year}年（${age}岁）：${this.getFortuneLevelText(fortune.level)}。${fortune.description}\n\n`;
      }
    }

    // 大运分析
    futureDesc += this.generateDaYunSummary();

    return futureDesc;
  }

  /**
   * 生成大运分析
   */
  generateDaYunSummary() {
    const { wuXingResult } = this.data;
    const currentYear = new Date().getFullYear();
    const currentAge = currentYear - this.data.year;

    // 简化的大运计算（实际应该更复杂）
    const daYunStartAge = Math.floor(currentAge / 10) * 10;
    const daYunPeriods = [
      { start: daYunStartAge, end: daYunStartAge + 10, name: '当前大运' },
      { start: daYunStartAge + 10, end: daYunStartAge + 20, name: '下一步大运' },
      { start: daYunStartAge + 20, end: daYunStartAge + 30, name: '未来大运' }
    ];

    let desc = '【大运分析】\n\n';

    daYunPeriods.forEach((period, index) => {
      const startYear = this.data.year + period.start;
      const endYear = this.data.year + period.end;

      if (index === 0) {
        desc += `你目前${period.name}（${period.start}-${period.end}岁，${startYear}-${endYear}年）：\n`;
        desc += `这步运是你当前的人生阶段，把握好时机，稳扎稳打。\n\n`;
      } else if (index === 1) {
        desc += `下一步大运（${period.start}-${period.end}岁，${startYear}-${endYear}年）：\n`;
        desc += `这步运是你人生的重要转折点，可能会有大的变化，提前做好准备。\n\n`;
      } else {
        desc += `未来大运（${period.start}-${period.end}岁，${startYear}-${endYear}年）：\n`;
        desc += `这步运是你收获的时期，之前的努力会得到回报。\n`;
      }
    });

    return desc;
  }

  /**
   * 生成事业分析
   */
  generateCareerSummary() {
    const { benGuaDetail, wuXingResult } = this.data;
    const career = benGuaDetail.career;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];

    return `【事业建议】

${career.description}

你最适合的职业：${career.bestJobs.join('、')}。

你的工作风格：${career.workStyle}

具体建议：${career.advice}

根据你的五行属性（${dayElement}），你适合从事跟${this.getRelatedIndustries(dayElement)}有关的行当。你要是能沉下心干到三十岁，后面就有好日子了。`;
  }

  /**
   * 生成婚姻分析
   */
  generateMarriageSummary() {
    const { benGuaDetail } = this.data;
    const love = benGuaDetail.love;

    const bestMatch = love.bestMatch.map(num => GUA_DATA[num] ? GUA_DATA[num].name + '卦' : '').filter(Boolean);

    return `【婚姻感情】

${love.description}

你最佳的配偶类型：${bestMatch.join('、')}之人。

${love.advice}

说句实在话，你婚姻最好晚点，二十八岁以后结婚，能白头。要是在二十五岁前结了，那三年内必有反复。

记住，感情里不要掏心掏肺，留三分给自己。`;
  }

  /**
   * 生成健康分析
   */
  generateHealthSummary() {
    const { benGuaDetail, wuXingResult } = this.data;
    const health = benGuaDetail.health;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];

    return `【健康提醒】

${health.description}

你薄弱的部位：${health.weakParts.join('、')}。

${health.advice}

根据你的五行属性，你${this.getHealthAdvice(dayElement)}`;

  }

  /**
   * 生成实用建议
   */
  generatePracticalAdvice() {
    const { wuXingResult, benGuaDetail } = this.data;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.data.year;

    let advice = '【最后几句实在话】\n\n';

    // 根据年龄给出建议
    if (age < 30) {
      advice += '第一，你这命晚发，三十岁前不要想着发大财，攒钱不如攒本事。\n\n';
    } else if (age < 40) {
      advice += '第一，你现在正是上升期，抓住机会，但不要冒进。\n\n';
    } else {
      advice += '第一，你已经过了最难的时候，现在是收获期，稳住就行。\n\n';
    }

    // 健康建议
    advice += `第二，你${this.getHealthTip(dayElement)}\n\n`;

    // 性格建议
    advice += '第三，你脾气要改，遇到事忍三分钟再开口，能省去一半麻烦。\n\n';

    // 婚姻建议
    advice += '第四，你婚姻最好晚点，二十八岁以后结婚，能白头。要是在二十五岁前结了，那三年内必有反复。\n\n';

    // 五行建议
    advice += `第五，你五行${dayElement}旺，平时多穿${WUXING_PROPERTIES[dayElement].color[0]}的衣服，往${WUXING_PROPERTIES[dayElement].direction}方发展，数字${WUXING_PROPERTIES[dayElement].number[0]}是你的幸运数字。`;

    return advice;
  }

  // ==================== 辅助方法 ====================

  /**
   * 获取十神
   */
  getShiShen(dayGan, otherGan) {
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const otherElement = TIAN_GAN_WU_XING[otherGan];

    if (dayGan === otherGan) return '比肩';

    // 同类
    if (dayElement === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '比肩' : '劫财';
    }

    // 我生
    if (WUXING_RELATIONS[dayElement].sheng === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '食神' : '伤官';
    }

    // 我克
    if (WUXING_RELATIONS[dayElement].ke === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '偏财' : '正财';
    }

    // 生我
    if (WUXING_RELATIONS[dayElement].shengBy === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '偏印' : '正印';
    }

    // 克我
    if (WUXING_RELATIONS[dayElement].keBy === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '七杀' : '正官';
    }

    return '未知';
  }

  /**
   * 判断是否同阴阳
   */
  isSameYinYang(gan1, gan2) {
    const yangGans = ['甲', '丙', '戊', '庚', '壬'];
    const yinGans = ['乙', '丁', '己', '辛', '癸'];

    return (yangGans.includes(gan1) && yangGans.includes(gan2)) ||
           (yinGans.includes(gan1) && yinGans.includes(gan2));
  }

  /**
   * 判断是否相生
   */
  isShengBy(element1, element2) {
    return WUXING_RELATIONS[element2] && WUXING_RELATIONS[element2].sheng === element1;
  }

  /**
   * 判断是否相克
   */
  isKeBy(element1, element2) {
    return WUXING_RELATIONS[element2] && WUXING_RELATIONS[element2].ke === element1;
  }

  /**
   * 检查是否有冲
   */
  checkConflict(zhi1, zhi2) {
    const conflicts = [
      ['子', '午'], ['丑', '未'], ['寅', '申'], ['卯', '酉'],
      ['辰', '戌'], ['巳', '亥']
    ];

    return conflicts.some(([a, b]) =>
      (zhi1 === a && zhi2 === b) || (zhi1 === b && zhi2 === a)
    );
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
   * 获取相关行业
   */
  getRelatedIndustries(element) {
    const industries = {
      '金': '金融、机械、五金、珠宝、汽车',
      '木': '文化、教育、林业、家具、服装',
      '水': '物流、旅游、渔业、饮料、传媒',
      '火': '能源、电力、餐饮、娱乐、美容',
      '土': '建筑、房地产、农业、矿业、陶瓷'
    };
    return industries[element] || '各行各业';
  }

  /**
   * 获取健康建议
   */
  getHealthAdvice(element) {
    const advice = {
      '金': '肺和大肠比较弱，少吃辛辣，多吃白色食物如梨、银耳、百合。',
      '木': '肝胆比较弱，少喝酒，多吃绿色蔬菜，保持心情舒畅。',
      '水': '肾和膀胱比较弱，少吃咸的，多吃黑色食物如黑豆、黑芝麻。',
      '火': '心脏和小肠比较弱，少熬夜，多吃红色食物如红枣、枸杞。',
      '土': '脾胃比较弱，少吃凉的，多吃黄色食物如小米、南瓜、红薯。'
    };
    return advice[element] || '';
  }

  /**
   * 获取健康小贴士
   */
  getHealthTip(element) {
    const tips = {
      '金': '肺天生弱，少吃凉的，多吃梨、银耳这些润肺的。',
      '木': '肝天生弱，少喝酒，多吃绿色蔬菜，保持心情舒畅。',
      '水': '肾天生弱，少吃咸的，多吃黑豆、黑芝麻这些补肾的。',
      '火': '心天生弱，少熬夜，多吃红枣、枸杞这些养心的。',
      '土': '脾胃天生弱，少吃凉的，多吃面食、红薯、南瓜这些养胃的。'
    };
    return tips[element] || '注意规律作息，健康饮食。';
  }
}

// 创建全局实例
const fortuneSummary = new FortuneSummary();

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FortuneSummary,
    fortuneSummary
  };
}
