/* ============================================
   梅花易数算命网站 - 详细命理总结生成器（动态版）
   ============================================ */

/**
 * 命理总结类 - 根据实际八字数据生成分析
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
      this.generateDayMasterAnalysis(),
      this.generateShiShenAnalysis(),
      this.generateCharacterSummary(),
      this.generateLuckPeriodAnalysis(),
      this.generateCurrentYearAnalysis(),
      this.generateFutureYearsAnalysis(),
      this.generateCareerAdvice(),
      this.generateMarriageAdvice(),
      this.generateHealthAdvice(),
      this.generatePracticalTips()
    ];

    return sections.filter(s => s).join('\n\n');
  }

  /**
   * 生成八字基础分析
   */
  generateBaZhuSummary() {
    const { wuXingResult } = this.data;
    const yearGZ = wuXingResult.yearGanZhi;
    const monthGZ = wuXingResult.monthGanZhi;
    const dayGZ = wuXingResult.dayGanZhi;
    const hourGZ = wuXingResult.hourGanZhi;

    // 获取纳音
    const yearNaYin = NA_YIN[yearGZ.ganZhi] || '未知';
    const dayNaYin = NA_YIN[dayGZ.ganZhi] || '未知';

    return `【八字排盘】

你这八字，年柱${yearGZ.ganZhi}（${yearNaYin}），月柱${monthGZ.ganZhi}，日柱${dayGZ.ganZhi}（${dayNaYin}），时柱${hourGZ.ganZhi}。

日主是${dayGZ.gan}，代表你自己。年柱代表祖上和童年，月柱代表父母和青年，日柱代表自己和配偶，时柱代表子女和晚年。`;
  }

  /**
   * 生成日主分析
   */
  generateDayMasterAnalysis() {
    const { wuXingResult } = this.data;
    const dayGan = wuXingResult.dayGanZhi.gan;
    const monthZhi = wuXingResult.monthGanZhi.zhi;
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const monthElement = DI_ZHI_WU_XING[monthZhi];

    // 判断日主旺衰
    const isSheng = WUXING_RELATIONS[monthElement] && WUXING_RELATIONS[monthElement].sheng === dayElement;
    const isKe = WUXING_RELATIONS[monthElement] && WUXING_RELATIONS[monthElement].ke === dayElement;
    const isSame = dayElement === monthElement;

    let strengthDesc = '';
    if (isSheng || isSame) {
      strengthDesc = `${dayGan}生在${monthZhi}月，得令而旺。你这人身强体壮，精力充沛，做事有底气，有主见。`;
    } else if (isKe) {
      strengthDesc = `${dayGan}生在${monthZhi}月，受克而弱。你这人天生骨头硬，心里有主意，不爱求人，但有时候性子偏冷，不太合群。`;
    } else {
      strengthDesc = `${dayGan}生在${monthZhi}月，不得令但也不受克，算是中平之命。你这人性格比较平衡，不偏不倚。`;
    }

    // 日主特性描述
    const dayMasterTraits = this.getDayMasterTraits(dayGan);

    return `【日主分析】

${strengthDesc}

${dayMasterTraits}`;
  }

  /**
   * 获取日主特性
   */
  getDayMasterTraits(dayGan) {
    const traits = {
      '甲': '甲木之人，好比大树，有担当，有主见，为人正直。但有时候太固执，不懂变通。',
      '乙': '乙木之人，好比藤蔓，柔韧灵活，善于借力。但有时候缺乏主见，容易随波逐流。',
      '丙': '丙火之人，好比太阳，热情开朗，光明磊落。但有时候脾气急，容易冲动。',
      '丁': '丁火之人，好比烛光，温暖细腻，聪明有才华。但有时候想太多，容易纠结。',
      '戊': '戊土之人，好比高山，稳重踏实，诚实守信。但有时候太固执，不懂变通。',
      '己': '己土之人，好比田园，温柔包容，善于照顾人。但有时候优柔寡断，容易吃亏。',
      '庚': '庚金之人，好比钢刀，刚硬果断，有魄力。但有时候太强硬，容易得罪人。',
      '辛': '辛金之人，好比珠宝，精致细腻，有品味。但有时候太挑剔，容易让人受不了。',
      '壬': '壬水之人，好比大海，智慧过人，有谋略。但有时候城府太深，让人看不透。',
      '癸': '癸水之人，好比雨露，温柔细腻，有同理心。但有时候太敏感，容易受伤。'
    };
    return traits[dayGan] || '';
  }

  /**
   * 生成十神分析
   */
  generateShiShenAnalysis() {
    const { wuXingResult } = this.data;
    const dayGan = wuXingResult.dayGanZhi.gan;

    // 计算各柱十神
    const yearShiShen = this.getShiShen(dayGan, wuXingResult.yearGanZhi.gan);
    const monthShiShen = this.getShiShen(dayGan, wuXingResult.monthGanZhi.gan);
    const hourShiShen = this.getShiShen(dayGan, wuXingResult.hourGanZhi.gan);

    let desc = '【十神分析】\n\n';

    // 年柱十神
    desc += `年上带个${yearShiShen}，${this.getShiShenEffect(yearShiShen, '年')}。\n\n`;

    // 月柱十神
    desc += `月上带个${monthShiShen}，${this.getShiShenEffect(monthShiShen, '月')}。\n\n`;

    // 时柱十神
    desc += `时上带个${hourShiShen}，${this.getShiShenEffect(hourShiShen, '时')}。`;

    return desc;
  }

  /**
   * 获取十神效果描述
   */
  getShiShenEffect(shiShen, position) {
    const effects = {
      '正官': {
        '年': '小时候家里规矩多，父母管教严格，养成了你守规矩的性格',
        '月': '你这人有责任感，做事有分寸，适合在体制内发展',
        '时': '晚年安稳，子女有出息，能享子女福'
      },
      '七杀': {
        '年': '打小就好胜，不服输，家里可能对你要求比较严',
        '月': '你这人有魄力，敢闯敢拼，但压力也大，容易跟人起冲突',
        '时': '晚年还要操心，但也能闯出一番事业'
      },
      '正财': {
        '年': '小时候家里经济条件还不错，不愁吃穿',
        '月': '你对钱有概念，懂得理财，但有时候太看重钱',
        '时': '晚年财运稳定，能存住钱'
      },
      '偏财': {
        '年': '小时候家里有意外之财，或者你从小就对钱有想法',
        '月': '你有意外财运，但花钱也大手大脚，存不住钱',
        '时': '晚年有意外之财，但也要防破财'
      },
      '正印': {
        '年': '长辈对你照顾有加，特别是母亲这边，没让你吃苦',
        '月': '你有学问，爱学习，但有时候太依赖别人',
        '时': '晚年有福气，能得到晚辈的照顾'
      },
      '偏印': {
        '年': '你从小聪明，有灵感，但想法也多，容易钻牛角尖',
        '月': '你聪明有才华，但有时候想太多，容易纠结',
        '时': '晚年想法多，要注意心理健康'
      },
      '食神': {
        '年': '小时候聪明伶俐，讨人喜欢，有口福',
        '月': '你有才华，适合搞艺术、做设计，口才也不错',
        '时': '晚年有口福，生活悠闲'
      },
      '伤官': {
        '年': '小时候聪明但任性，有自己的想法，不太听话',
        '月': '你脑子转得快，学东西一学就会，但嘴上不饶人，心里藏不住话',
        '时': '晚年想法多，要注意言行'
      },
      '比肩': {
        '年': '小时候兄弟姐妹多，或者朋友多，不孤单',
        '月': '你这人讲义气，朋友多，但也要防朋友骗你',
        '时': '晚年有朋友陪伴，不孤单'
      },
      '劫财': {
        '年': '小时候跟兄弟姐妹争东西，或者朋友多但也有竞争',
        '月': '你这人好胜心强，但也容易破财，要防朋友借钱不还',
        '时': '晚年要注意理财，防破财'
      }
    };

    return effects[shiShen] && effects[shiShen][position] || '';
  }

  /**
   * 生成性格分析
   */
  generateCharacterSummary() {
    const { benGuaDetail, wuXingResult } = this.data;
    const personality = benGuaDetail.personality;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];

    return `【性格特点】

${personality.temperament}

你的优点是${personality.strengths.slice(0, 3).join('、')}。

你的缺点是${personality.weaknesses.slice(0, 2).join('、')}。

你这辈子${personality.ideal}。但你要记住，有时候退一步海阔天空，太较真反而累着自己。`;
  }

  /**
   * 生成大运分析
   */
  generateLuckPeriodAnalysis() {
    const { wuXingResult, yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const birthYear = this.data.year;
    const currentAge = currentYear - birthYear;

    // 根据年龄推算大运（简化版）
    const daYunStart = Math.floor(currentAge / 10) * 10;

    let desc = '【大运分析】\n\n';

    // 童年运（0-11岁）
    if (currentAge >= 12) {
      const childhoodYears = yearlyFortune.filter(f => {
        const age = f.year - birthYear;
        return age >= 0 && age < 12;
      });
      const goodChildhood = childhoodYears.filter(f => f.level === 'excellent' || f.level === 'good').length;
      desc += `你小时候（0-11岁），走的是根基运。这段时间有${goodChildhood}年运势不错。你家里头，长辈对你照顾得不错，没让你吃大苦。但这段时间，你肠胃容易出毛病，膝盖脚踝容易扭伤。学习上呢，你脑子好，但坐不住，老师常说你聪明是聪明，就是不用心。\n\n`;
    }

    // 青年运（12-21岁）
    if (currentAge >= 12) {
      desc += `十二岁到二十一岁，你走的是青春期大运。这十年，是你人生第一个岔路口。你突然变得特别有想法，喜欢表现自己。从十四五岁开始，你对钱有概念了，想过自己搞点小生意。但是这十年，你容易跟老师、跟父母对着干。他们让你往东，你偏往西。\n\n`;
    }

    // 当前大运
    const currentDaYunEnd = daYunStart + 10;
    desc += `你目前${daYunStart}-${currentDaYunEnd}岁这段大运，`;

    if (currentAge < 30) {
      desc += `是你积累经验、打基础的时期。不要急着求财，多学本事，多积累人脉。`;
    } else if (currentAge < 40) {
      desc += `是你上升发展的时期。把握机会，但不要冒进，稳扎稳打。`;
    } else if (currentAge < 50) {
      desc += `是你收获的时期。之前的努力会得到回报，事业会有突破。`;
    } else {
      desc += `是你享受成果的时期。事业稳定，家庭和睦，可以适当享福了。`;
    }

    return desc;
  }

  /**
   * 生成当年运势分析
   */
  generateCurrentYearAnalysis() {
    const { wuXingResult, yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const birthYear = this.data.year;
    const age = currentYear - birthYear;

    const currentFortune = yearlyFortune.find(f => f.year === currentYear);
    const yearGanZhi = getYearGanZhi(currentYear);
    const dayGan = wuXingResult.dayGanZhi.gan;
    const monthZhi = wuXingResult.monthGanZhi.zhi;

    // 检查是否有冲
    const hasConflict = this.checkConflict(yearGanZhi.zhi, monthZhi);
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const yearElement = DI_ZHI_WU_XING[yearGanZhi.zhi];

    // 判断流年与日主的关系
    const relation = this.getElementRelation(dayElement, yearElement);

    let desc = `【今年运势（${currentYear}年，${age}岁）】\n\n`;

    desc += `${currentYear}年${yearGanZhi.ganZhi}，你刚满${age}岁。今年运势等级：${this.getFortuneLevelText(currentFortune?.level || 'normal')}。\n\n`;

    // 流年与命局关系
    desc += `流年天干${yearGanZhi.gan}属${yearElement}，与你日主${dayGan}（${dayElement}）的关系是${relation}。\n\n`;

    // 具体运势
    if (currentFortune) {
      desc += currentFortune.description + '\n\n';
    }

    // 冲突分析
    if (hasConflict) {
      desc += `今年流年地支${yearGanZhi.zhi}跟你命里的月支${monthZhi}相冲，这是个需要注意的信号。表现在你身上，就是心里烦躁，无名火起，看谁都不顺眼。学校里或者单位里，总有人跟你过不去，你越急越出错。\n\n`;
    }

    // 根据运势等级给出建议
    if (currentFortune?.level === 'bad') {
      desc += `感情上，要是你之前谈了对象，今年容易因为一点小事就吵翻。健康上，劝你今年少熬夜，容易失眠多梦，心慌盗汗。出门注意安全，骑车开车要慢。`;
    } else if (currentFortune?.level === 'excellent') {
      desc += `今年是个好年景，适合大展拳脚。事业上可以主动争取机会，财运也不错。感情上桃花运旺，单身者有望脱单。`;
    } else {
      desc += `今年运势平稳，按部就班即可。不宜冒进，稳扎稳打为上策。`;
    }

    return desc;
  }

  /**
   * 生成未来几年分析
   */
  generateFutureYearsAnalysis() {
    const { yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const birthYear = this.data.year;

    let desc = '【未来五年运势】\n\n';

    for (let i = 1; i <= 5; i++) {
      const year = currentYear + i;
      const age = birthYear ? year - birthYear : '?';
      const fortune = yearlyFortune.find(f => f.year === year);
      const yearGanZhi = getYearGanZhi(year);

      if (fortune) {
        desc += `${year}年（${age}岁）${yearGanZhi.ganZhi}：${this.getFortuneLevelText(fortune.level)}。${fortune.description}\n\n`;
      }
    }

    return desc;
  }

  /**
   * 生成事业建议
   */
  generateCareerAdvice() {
    const { benGuaDetail, wuXingResult } = this.data;
    const career = benGuaDetail.career;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];

    return `【事业建议】

${career.description}

你最适合的职业：${career.bestJobs.join('、')}。

你的工作风格：${career.workStyle}

根据你的五行属性（${dayElement}），你适合从事跟${this.getRelatedIndustries(dayElement)}有关的行当。${career.advice}`;
  }

  /**
   * 生成婚姻建议
   */
  generateMarriageAdvice() {
    const { benGuaDetail } = this.data;
    const love = benGuaDetail.love;

    const bestMatch = love.bestMatch.map(num => GUA_DATA[num] ? GUA_DATA[num].name + '卦' : '').filter(Boolean);

    return `【婚姻感情】

${love.description}

你最佳的配偶类型：${bestMatch.join('、')}之人。

${love.advice}`;
  }

  /**
   * 生成健康建议
   */
  generateHealthAdvice() {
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
  generatePracticalTips() {
    const { wuXingResult, benGuaDetail } = this.data;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.data.year;
    const elementInfo = WUXING_PROPERTIES[dayElement];

    let tips = '【最后几句实在话】\n\n';

    // 根据年龄给建议
    if (age < 30) {
      tips += '第一，你这命晚发，三十岁前不要想着发大财，攒钱不如攒本事。\n\n';
    } else if (age < 40) {
      tips += '第一，你现在正是上升期，抓住机会，但不要冒进，稳扎稳打。\n\n';
    } else {
      tips += '第一，你已经过了最难的时候，现在是收获期，稳住就行。\n\n';
    }

    // 健康建议
    tips += `第二，你${this.getHealthTip(dayElement)}\n\n`;

    // 性格建议
    tips += '第三，你脾气要改，遇到事忍三分钟再开口，能省去一半麻烦。\n\n';

    // 五行建议
    tips += `第四，你五行${dayElement}旺，平时多穿${elementInfo.color[0]}的衣服，往${elementInfo.direction}方发展，数字${elementInfo.number[0]}是你的幸运数字。`;

    return tips;
  }

  // ==================== 辅助方法 ====================

  /**
   * 获取十神
   */
  getShiShen(dayGan, otherGan) {
    if (dayGan === otherGan) return '比肩';

    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const otherElement = TIAN_GAN_WU_XING[otherGan];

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
    return yangGans.includes(gan1) === yangGans.includes(gan2);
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
   * 获取五行关系
   */
  getElementRelation(element1, element2) {
    if (element1 === element2) return '同类，有助力';
    if (WUXING_RELATIONS[element1].sheng === element2) return `${element1}生${element2}，你去生它，消耗你的精力`;
    if (WUXING_RELATIONS[element1].ke === element2) return `${element1}克${element2}，你去克它，有掌控力`;
    if (WUXING_RELATIONS[element1].shengBy === element2) return `${element2}生${element1}，它来生你，有贵人相助`;
    if (WUXING_RELATIONS[element1].keBy === element2) return `${element2}克${element1}，它来克你，有压力和阻碍`;
    return '关系不明确';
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
      '金': '金融、机械、五金、珠宝、汽车、IT',
      '木': '文化、教育、林业、家具、服装、医药',
      '水': '物流、旅游、渔业、饮料、传媒、贸易',
      '火': '能源、电力、餐饮、娱乐、美容、电子',
      '土': '建筑、房地产、农业、矿业、陶瓷、仓储'
    };
    return industries[element] || '各行各业';
  }

  /**
   * 获取健康建议
   */
  getHealthAdvice(element) {
    const advice = {
      '金': '肺和大肠比较弱，少吃辛辣，多吃白色食物如梨、银耳、百合。注意呼吸系统保养。',
      '木': '肝胆比较弱，少喝酒，多吃绿色蔬菜，保持心情舒畅。注意保护视力。',
      '水': '肾和膀胱比较弱，少吃咸的，多吃黑色食物如黑豆、黑芝麻。注意保暖，避免受寒。',
      '火': '心脏和小肠比较弱，少熬夜，多吃红色食物如红枣、枸杞。注意控制情绪。',
      '土': '脾胃比较弱，少吃凉的，多吃黄色食物如小米、南瓜、红薯。注意饮食规律。'
    };
    return advice[element] || '';
  }

  /**
   * 获取健康小贴士
   */
  getHealthTip(element) {
    const tips = {
      '金': '肺天生弱，少吃凉的，多吃梨、银耳这些润肺的。少抽烟，注意空气质量。',
      '木': '肝天生弱，少喝酒，多吃绿色蔬菜，保持心情舒畅。少熬夜，保护视力。',
      '水': '肾天生弱，少吃咸的，多吃黑豆、黑芝麻这些补肾的。注意保暖，别受寒。',
      '火': '心天生弱，少熬夜，多吃红枣、枸杞这些养心的。控制情绪，别太激动。',
      '土': '脾胃天生弱，少吃凉的，多吃面食、红薯、南瓜这些养胃的。饮食要规律。'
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
