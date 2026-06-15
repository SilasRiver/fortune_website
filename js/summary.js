/* ============================================
   梅花易数算命网站 - 智能命理总结生成器
   每个人的分析都是独一无二的
   ============================================ */

/**
 * 智能命理总结类
 */
class FortuneSummary {
  constructor() {
    this.data = null;
    this.analysisId = ''; // 用于生成唯一性
  }

  /**
   * 生成详细总结
   * @param {object} data - 算命数据
   * @returns {string} - 详细总结文本
   */
  generate(data) {
    this.data = data;
    this.analysisId = `${data.year}${data.month}${data.day}${data.birthtime}`;

    const sections = [
      this.generateOpening(),
      this.generateBaZhuAnalysis(),
      this.generateDayMasterDeep(),
      this.generateShiShenCombination(),
      this.generatePersonalityDeep(),
      this.generateLifePhases(),
      this.generateCurrentYearDeep(),
      this.generateFutureInsight(),
      this.generateCareerPath(),
      this.generateRelationshipAnalysis(),
      this.generateHealthGuide(),
      this.generateClosingAdvice()
    ];

    return sections.filter(s => s).join('\n\n');
  }

  /**
   * 生成开场白
   */
  generateOpening() {
    const { wuXingResult, name } = this.data;
    const dayGan = wuXingResult.dayGanZhi.gan;
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const monthZhi = wuXingResult.monthGanZhi.zhi;

    const openings = [
      `${name}，看了你的八字，我有几句话想跟你说。`,
      `${name}，你这八字挺有意思，让我慢慢给你道来。`,
      `${name}，排开你的八字，有些话我得跟你说说。`,
      `${name}，你这命局有些特点，我仔细给你讲讲。`
    ];

    return openings[this.getHash() % openings.length];
  }

  /**
   * 生成八字分析
   */
  generateBaZhuAnalysis() {
    const { wuXingResult } = this.data;
    const yearGZ = wuXingResult.yearGanZhi;
    const monthGZ = wuXingResult.monthGanZhi;
    const dayGZ = wuXingResult.dayGanZhi;
    const hourGZ = wuXingResult.hourGanZhi;

    const yearNaYin = NA_YIN[yearGZ.ganZhi] || '';
    const dayNaYin = NA_YIN[dayGZ.ganZhi] || '';

    // 分析四柱特点
    const yearShiShen = this.getShiShen(dayGZ.gan, yearGZ.gan);
    const monthShiShen = this.getShiShen(dayGZ.gan, monthGZ.gan);
    const hourShiShen = this.getShiShen(dayGZ.gan, hourGZ.gan);

    let analysis = `【八字排盘】\n\n`;
    analysis += `你这八字，年上${yearGZ.ganZhi}，月柱${monthGZ.ganZhi}，日柱${dayGZ.ganZhi}，时柱${hourGZ.ganZhi}。\n\n`;

    // 年柱分析
    analysis += `年柱${yearGZ.ganZhi}`;
    if (yearNaYin) {
      analysis += `，纳音${yearNaYin}`;
    }
    analysis += `，代表你的祖上和童年。年上带${yearShiShen}，${this.getYearPillarEffect(yearShiShen, yearGZ)}。\n\n`;

    // 月柱分析
    analysis += `月柱${monthGZ.ganZhi}，代表你的父母和青年时期。月上带${monthShiShen}，${this.getMonthPillarEffect(monthShiShen, monthGZ)}。\n\n`;

    // 日柱分析
    analysis += `日柱${dayGZ.ganZhi}`;
    if (dayNaYin) {
      analysis += `，纳音${dayNaYin}`;
    }
    analysis += `，代表你自己。日主${dayGZ.gan}，${this.getDayMasterNature(dayGZ.gan)}。\n\n`;

    // 时柱分析
    analysis += `时柱${hourGZ.ganZhi}，代表你的子女和晚年。时上带${hourShiShen}，${this.getHourPillarEffect(hourShiShen, hourGZ)}。`;

    return analysis;
  }

  /**
   * 生成日主深度分析
   */
  generateDayMasterDeep() {
    const { wuXingResult } = this.data;
    const dayGan = wuXingResult.dayGanZhi.gan;
    const monthZhi = wuXingResult.monthGanZhi.zhi;
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const monthElement = DI_ZHI_WU_XING[monthZhi];

    // 判断旺衰
    const isSheng = WUXING_RELATIONS[monthElement] && WUXING_RELATIONS[monthElement].sheng === dayElement;
    const isKe = WUXING_RELATIONS[monthElement] && WUXING_RELATIONS[monthElement].ke === dayElement;
    const isSame = dayElement === monthElement;

    let analysis = `【日主分析】\n\n`;

    // 旺衰分析
    if (isSheng || isSame) {
      const strongDescs = [
        `${dayGan}生在${monthZhi}月，得令而旺。你这人身强体壮，精力充沛，做事有底气。`,
        `${dayGan}生在${monthZhi}月，当令而旺。你这人根基稳固，有靠山，做事容易成功。`,
        `${dayGan}生在${monthZhi}月，得月令之助。你这人有主见，有担当，不容易被别人左右。`
      ];
      analysis += strongDescs[this.getHash(1) % strongDescs.length];
    } else if (isKe) {
      const weakDescs = [
        `${dayGan}生在${monthZhi}月，受克而弱。你这人天生骨头硬，心里有主意，不爱求人，但有时候性子偏冷。`,
        `${dayGan}生在${monthZhi}月，不得令而受制。你这人外表看着柔，内心其实很倔，认定的事九头牛拉不回。`,
        `${dayGan}生在${monthZhi}月，失令而弱。你这人善于观察，懂得审时度势，但有时候想太多。`
      ];
      analysis += weakDescs[this.getHash(2) % weakDescs.length];
    } else {
      const neutralDescs = [
        `${dayGan}生在${monthZhi}月，不得令但也不受克，算是中平之命。你这人性格比较平衡，不偏不倚。`,
        `${dayGan}生在${monthZhi}月，五行流通尚可。你这人适应能力强，能屈能伸。`
      ];
      analysis += neutralDescs[this.getHash(3) % neutralDescs.length];
    }

    // 日主特性
    analysis += '\n\n' + this.getDeepDayMasterTraits(dayGan, dayElement);

    return analysis;
  }

  /**
   * 生成十神组合分析
   */
  generateShiShenCombination() {
    const { wuXingResult } = this.data;
    const dayGan = wuXingResult.dayGanZhi.gan;

    const yearShiShen = this.getShiShen(dayGan, wuXingResult.yearGanZhi.gan);
    const monthShiShen = this.getShiShen(dayGan, wuXingResult.monthGanZhi.gan);
    const hourShiShen = this.getShiShen(dayGan, wuXingResult.hourGanZhi.gan);

    let analysis = `【十神组合】\n\n`;

    // 分析十神组合特点
    const combination = `${yearShiShen}-${monthShiShen}-${hourShiShen}`;
    analysis += this.getShiShenCombinationDesc(combination, yearShiShen, monthShiShen, hourShiShen);

    return analysis;
  }

  /**
   * 生成深度性格分析
   */
  generatePersonalityDeep() {
    const { benGuaDetail, wuXingResult } = this.data;
    const personality = benGuaDetail.personality;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const wuXingBalance = this.data.wuXingAnalysis;

    let analysis = `【性格深度分析】\n\n`;

    // 根据五行旺衰分析性格
    if (wuXingBalance.strongest) {
      analysis += `你八字${wuXingBalance.strongest}旺，${this.getWuXingStrongEffect(wuXingBalance.strongest)}。\n\n`;
    }

    if (wuXingBalance.lacking && wuXingBalance.lacking.length > 0) {
      analysis += `你八字缺${wuXingBalance.lacking.join('、')}，${this.getWuXingLackingEffect(wuXingBalance.lacking)}。\n\n`;
    }

    // 结合卦象分析
    analysis += `${personality.temperament}\n\n`;

    // 优缺点
    analysis += `你的优点是${this.shuffleArray(personality.strengths).slice(0, 3).join('、')}。`;
    analysis += `你的缺点是${this.shuffleArray(personality.weaknesses).slice(0, 2).join('、')}。`;

    return analysis;
  }

  /**
   * 生成人生阶段分析
   */
  generateLifePhases() {
    const { yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const birthYear = this.data.year;
    const currentAge = currentYear - birthYear;

    let analysis = `【人生阶段分析】\n\n`;

    // 童年（0-11岁）
    if (currentAge > 11) {
      analysis += this.getChildhoodAnalysis();
      analysis += '\n\n';
    }

    // 青年（12-21岁）
    if (currentAge > 21) {
      analysis += this.getYouthAnalysis();
      analysis += '\n\n';
    }

    // 壮年（22-35岁）
    if (currentAge > 22) {
      analysis += this.getAdultAnalysis();
    }

    return analysis;
  }

  /**
   * 生成当年运势深度分析
   */
  generateCurrentYearDeep() {
    const { wuXingResult, yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.data.year;

    const currentFortune = yearlyFortune.find(f => f.year === currentYear);
    const yearGanZhi = getYearGanZhi(currentYear);
    const dayGan = wuXingResult.dayGanZhi.gan;
    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const yearElement = DI_ZHI_WU_XING[yearGanZhi.zhi];
    const monthZhi = wuXingResult.monthGanZhi.zhi;

    let analysis = `【今年运势（${currentYear}年，${age}岁）】\n\n`;

    // 流年与日主关系
    const relation = this.getDetailedRelation(dayElement, yearElement);
    analysis += `${currentYear}年${yearGanZhi.ganZhi}，流年天干${yearGanZhi.gan}属${yearElement}，${relation}。\n\n`;

    // 运势等级
    analysis += `今年运势：${this.getFortuneLevelText(currentFortune?.level || 'normal')}。\n\n`;

    // 具体分析
    if (currentFortune) {
      analysis += currentFortune.description + '\n\n';
    }

    // 冲突分析
    if (this.checkConflict(yearGanZhi.zhi, monthZhi)) {
      analysis += this.getConflictAnalysis(yearGanZhi.zhi, monthZhi);
    }

    return analysis;
  }

  /**
   * 生成未来洞察
   */
  generateFutureInsight() {
    const { yearlyFortune } = this.data;
    const currentYear = new Date().getFullYear();
    const birthYear = this.data.year;

    let analysis = `【未来运势】\n\n`;

    // 未来3年详细分析
    for (let i = 1; i <= 3; i++) {
      const year = currentYear + i;
      const age = birthYear ? year - birthYear : '?';
      const fortune = yearlyFortune.find(f => f.year === year);
      const yearGanZhi = getYearGanZhi(year);

      if (fortune) {
        const yearElement = DI_ZHI_WU_XING[yearGanZhi.zhi];
        const dayElement = TIAN_GAN_WU_XING[this.data.wuXingResult.dayGanZhi.gan];
        const relation = this.getDetailedRelation(dayElement, yearElement);

        analysis += `${year}年（${age}岁）${yearGanZhi.ganZhi}：${this.getFortuneLevelText(fortune.level)}。${relation}。${fortune.description}\n\n`;
      }
    }

    return analysis;
  }

  /**
   * 生成事业路径
   */
  generateCareerPath() {
    const { benGuaDetail, wuXingResult } = this.data;
    const career = benGuaDetail.career;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const currentAge = new Date().getFullYear() - this.data.year;

    let analysis = `【事业方向】\n\n`;

    // 根据年龄给建议
    if (currentAge < 25) {
      analysis += `你现在还年轻，正是学本事的时候。`;
    } else if (currentAge < 35) {
      analysis += `你现在正是事业上升期，要把握好机会。`;
    } else if (currentAge < 45) {
      analysis += `你现在正是收获期，之前的努力会有回报。`;
    } else {
      analysis += `你现在已经稳定了，可以考虑培养后辈。`;
    }

    analysis += '\n\n';

    // 适合的行业
    analysis += `你最适合干跟${dayElement}有关的行当，比如${this.getRelatedIndustries(dayElement)}。\n\n`;

    // 工作风格
    analysis += `你的工作风格是${career.workStyle}\n\n`;

    // 具体建议
    analysis += career.advice;

    return analysis;
  }

  /**
   * 生成感情分析
   */
  generateRelationshipAnalysis() {
    const { benGuaDetail, wuXingResult } = this.data;
    const love = benGuaDetail.love;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const currentAge = new Date().getFullYear() - this.data.year;

    let analysis = `【感情婚姻】\n\n`;

    // 感情特点
    analysis += love.description + '\n\n';

    // 最佳配偶
    const bestMatch = love.bestMatch.map(num => GUA_DATA[num] ? GUA_DATA[num].name : '').filter(Boolean);
    if (bestMatch.length > 0) {
      analysis += `你最佳的配偶是${bestMatch.join('、')}卦之人。\n\n`;
    }

    // 根据年龄给建议
    if (currentAge < 25) {
      analysis += `你现在还年轻，感情上不要太着急，多了解自己想要什么样的人。`;
    } else if (currentAge < 30) {
      analysis += `你现在正是谈婚论嫁的年纪，遇到合适的就认真对待。`;
    } else {
      analysis += `你现在已经成熟了，感情上要找能过日子的人。`;
    }

    return analysis;
  }

  /**
   * 生成健康指南
   */
  generateHealthGuide() {
    const { benGuaDetail, wuXingResult } = this.data;
    const health = benGuaDetail.health;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];

    let analysis = `【健康指南】\n\n`;

    // 薄弱部位
    analysis += `你先天薄弱的地方是${health.weakParts.join('、')}。\n\n`;

    // 五行养生
    analysis += `你五行${dayElement}旺，${this.getHealthAdvice(dayElement)}\n\n`;

    // 具体建议
    analysis += health.advice;

    return analysis;
  }

  /**
   * 生成结尾建议
   */
  generateClosingAdvice() {
    const { wuXingResult } = this.data;
    const dayElement = TIAN_GAN_WU_XING[wuXingResult.dayGanZhi.gan];
    const currentAge = new Date().getFullYear() - this.data.year;
    const elementInfo = WUXING_PROPERTIES[dayElement];

    let advice = `【真心话】\n\n`;

    // 根据年龄给建议
    if (currentAge < 30) {
      const youngAdvice = [
        `你这命晚发，三十岁前不要想着发大财，攒钱不如攒本事。`,
        `你还年轻，现在最重要的是学本事、攒经验，别急着求财。`,
        `三十岁前是你打基础的时候，把本事学到手，后面才有好日子。`
      ];
      advice += youngAdvice[this.getHash(10) % youngAdvice.length] + '\n\n';
    } else if (currentAge < 40) {
      const midAdvice = [
        `你现在正是上升期，抓住机会，但不要冒进。`,
        `你这个年纪，稳扎稳打比什么都重要。`,
        `现在是你事业的关键期，一步一个脚印，别想一步登天。`
      ];
      advice += midAdvice[this.getHash(11) % midAdvice.length] + '\n\n';
    } else {
      const oldAdvice = [
        `你已经过了最难的时候，现在是收获期，稳住就行。`,
        `你这个年纪，该有的都会有，别太着急。`,
        `现在是你享受成果的时候，保持平常心就好。`
      ];
      advice += oldAdvice[this.getHash(12) % oldAdvice.length] + '\n\n';
    }

    // 性格建议
    const temperAdvice = [
      `你脾气要改，遇到事忍三分钟再开口，能省去一半麻烦。`,
      `你性格太直，有时候要学会拐弯，别什么话都往外说。`,
      `你心太软，要学会拒绝别人，别什么都往自己身上揽。`
    ];
    advice += temperAdvice[this.getHash(13) % temperAdvice.length] + '\n\n';

    // 五行建议
    advice += `你五行${dayElement}，平时多穿${elementInfo.color[0]}的衣服，往${elementInfo.direction}方走，数字${elementInfo.number[0]}是你的幸运数字。`;

    return advice;
  }

  // ==================== 辅助方法 ====================

  /**
   * 获取哈希值（用于生成变化）
   */
  getHash(offset = 0) {
    const str = this.analysisId + offset;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }

  /**
   * 打乱数组
   */
  shuffleArray(arr) {
    const newArr = [...arr];
    const hash = this.getHash(99);
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = (hash + i) % (i + 1);
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  }

  /**
   * 获取日主性质
   */
  getDayMasterNature(dayGan) {
    const natures = {
      '甲': '甲木参天，是大树之木。你这人有担当，有主见，像大树一样能遮风挡雨',
      '乙': '乙木柔韧，是藤蔓之木。你这人善于变通，懂得借力，但有时候缺乏主见',
      '丙': '丙火炎上，是太阳之火。你这人热情开朗，有感染力，但有时候脾气急',
      '丁': '丁火温暖，是灯烛之火。你这人聪明有才华，心思细腻，但有时候想太多',
      '戊': '戊土厚重，是高山之土。你这人稳重踏实，诚实守信，但有时候太固执',
      '己': '己土包容，是田园之土。你这人温柔善良，善于照顾人，但有时候优柔寡断',
      '庚': '庚金刚硬，是刀剑之金。你这人有魄力，做事干脆，但有时候太强硬',
      '辛': '辛金精致，是珠宝之金。你这人有品味，追求完美，但有时候太挑剔',
      '壬': '壬水浩瀚，是大海之水。你这人智慧过人，有谋略，但有时候城府太深',
      '癸': '癸水细腻，是雨露之水。你这人温柔细腻，有同理心，但有时候太敏感'
    };
    return natures[dayGan] || '';
  }

  /**
   * 获取深度日主特性
   */
  getDeepDayMasterTraits(dayGan, dayElement) {
    const hash = this.getHash(20);
    const traits = [];

    // 根据日干添加特性
    switch(dayGan) {
      case '甲':
        traits.push('你这人有股子傲气，不愿意低头求人');
        traits.push('你做事喜欢大刀阔斧，不喜欢小打小闹');
        traits.push('你有领导才能，但有时候太独断');
        break;
      case '乙':
        traits.push('你这人看着柔弱，其实内心很坚强');
        traits.push('你善于察言观色，懂得进退');
        traits.push('你有艺术天赋，适合搞创意');
        break;
      case '丙':
        traits.push('你这人热情似火，走到哪里都是焦点');
        traits.push('你心直口快，藏不住话');
        traits.push('你有表演天赋，适合站在台前');
        break;
      case '丁':
        traits.push('你这人心思细腻，善于观察');
        traits.push('你有才华，但不太喜欢表现自己');
        traits.push('你容易想太多，有时候会钻牛角尖');
        break;
      case '戊':
        traits.push('你这人稳如泰山，值得信赖');
        traits.push('你做事有始有终，但有时候太慢');
        traits.push('你有财运，但要学会理财');
        break;
      case '己':
        traits.push('你这人温柔体贴，善于照顾人');
        traits.push('你有包容心，但有时候太委屈自己');
        traits.push('你适合做服务行业，能照顾好每一个人');
        break;
      case '庚':
        traits.push('你这人性格刚强，说一不二');
        traits.push('你有魄力，但有时候太强硬得罪人');
        traits.push('你适合干需要决断的事，比如管理、执法');
        break;
      case '辛':
        traits.push('你这人追求完美，眼光高');
        traits.push('你有品味，但有时候太挑剔');
        traits.push('你适合干精细活，比如设计、珠宝');
        break;
      case '壬':
        traits.push('你这人聪明过人，点子多');
        traits.push('你有谋略，但有时候城府太深');
        traits.push('你适合干需要动脑子的事，比如策划、投资');
        break;
      case '癸':
        traits.push('你这人温柔细腻，善解人意');
        traits.push('你有同理心，但有时候太敏感');
        traits.push('你适合干需要耐心的事，比如教育、心理');
        break;
    }

    return traits[hash % traits.length];
  }

  /**
   * 获取年柱效果
   */
  getYearPillarEffect(shiShen, ganZhi) {
    const effects = {
      '正官': '小时候家里规矩多，父母管教严格',
      '七杀': '打小就好胜，不服输，家里管得严',
      '正财': '小时候家里条件不错，不愁吃穿',
      '偏财': '小时候家里有意外之财，或者你从小就对钱有想法',
      '正印': '长辈对你照顾有加，特别是母亲这边',
      '偏印': '你从小聪明，有灵感，但想法也多',
      '食神': '小时候聪明伶俐，讨人喜欢',
      '伤官': '小时候聪明但任性，有自己的想法',
      '比肩': '小时候兄弟姐妹多，或者朋友多',
      '劫财': '小时候跟兄弟姐妹争东西，或者朋友多但也有竞争'
    };
    return effects[shiShen] || '童年过得还算平稳';
  }

  /**
   * 获取月柱效果
   */
  getMonthPillarEffect(shiShen, ganZhi) {
    const effects = {
      '正官': '你这人有责任感，做事有分寸',
      '七杀': '你这人有魄力，但压力也大',
      '正财': '你对钱有概念，懂得理财',
      '偏财': '你有意外财运，但花钱也大手大脚',
      '正印': '你有学问，爱学习',
      '偏印': '你聪明有才华，但有时候想太多',
      '食神': '你有才华，适合搞艺术',
      '伤官': '你脑子转得快，但嘴上不饶人',
      '比肩': '你讲义气，朋友多',
      '劫财': '你好胜心强，但也容易破财'
    };
    return effects[shiShen] || '青年时期比较平稳';
  }

  /**
   * 获取时柱效果
   */
  getHourPillarEffect(shiShen, ganZhi) {
    const effects = {
      '正官': '晚年安稳，子女有出息',
      '七杀': '晚年还要操心，但也能闯出一番事业',
      '正财': '晚年财运稳定，能存住钱',
      '偏财': '晚年有意外之财，但也要防破财',
      '正印': '晚年有福气，能得到晚辈的照顾',
      '偏印': '晚年想法多，要注意心理健康',
      '食神': '晚年有口福，生活悠闲',
      '伤官': '晚年想法多，要注意言行',
      '比肩': '晚年有朋友陪伴，不孤单',
      '劫财': '晚年要注意理财，防破财'
    };
    return effects[shiShen] || '晚年生活平稳';
  }

  /**
   * 获取十神组合描述
   */
  getShiShenCombinationDesc(combination, year, month, hour) {
    let desc = '';

    // 月柱是关键
    if (month === '伤官') {
      desc += `你月上伤官，这伤官就像一匹野马，让你脑子转得快，学东西一学就会，但也让你嘴上不饶人，心里有话藏不住。`;
    } else if (month === '食神') {
      desc += `你月上食神，这食神让你有才华，有口福，适合搞艺术、做设计。`;
    } else if (month === '七杀') {
      desc += `你月上七杀，这七杀让你有魄力，敢闯敢拼，但压力也大，容易跟人起冲突。`;
    } else if (month === '正官') {
      desc += `你月上正官，这正官让你守规矩，有责任感，但也让你太保守，不敢冒险。`;
    } else if (month === '正财') {
      desc += `你月上正财，这正财让你对钱有概念，懂得理财，但也让你太看重钱。`;
    } else if (month === '偏财') {
      desc += `你月上偏财，这偏财让你有意外之财，但也让你花钱大手大脚。`;
    } else if (month === '正印') {
      desc += `你月上正印，这正印让你有学问，爱学习，但也让你太依赖别人。`;
    } else if (month === '偏印') {
      desc += `你月上偏印，这偏印让你聪明，有灵感，但也让你想太多，容易钻牛角尖。`;
    }

    return desc;
  }

  /**
   * 获取五行旺的影响
   */
  getWuXingStrongEffect(element) {
    const effects = {
      '金': '你这人性格刚强，做事果断，但有时候太强硬',
      '木': '你这人有主见，有担当，但有时候太固执',
      '水': '你这人聪明过人，有谋略，但有时候城府太深',
      '火': '你这人热情开朗，有感染力，但有时候脾气急',
      '土': '你这人稳重踏实，诚实守信，但有时候太保守'
    };
    return effects[element] || '';
  }

  /**
   * 获取五行缺的影响
   */
  getWuXingLackingEffect(lacking) {
    const effects = {
      '金': '做事容易优柔寡断，需要培养决断力',
      '木': '容易缺乏主见，需要多培养自己的想法',
      '水': '容易缺乏智慧，需要多学习多思考',
      '火': '容易缺乏热情，需要多接触积极的人和事',
      '土': '容易缺乏稳重，需要多沉淀自己'
    };
    return lacking.map(e => effects[e]).filter(Boolean).join('，');
  }

  /**
   * 获取五行关系详细描述
   */
  getDetailedRelation(element1, element2) {
    if (element1 === element2) {
      return `与你日主同类，今年有助力，做事顺手`;
    }
    if (WUXING_RELATIONS[element1].sheng === element2) {
      return `${element1}生${element2}，你去生它，今年消耗精力多，要注意休息`;
    }
    if (WUXING_RELATIONS[element1].ke === element2) {
      return `${element1}克${element2}，你去克它，今年有掌控力，适合主动出击`;
    }
    if (WUXING_RELATIONS[element1].shengBy === element2) {
      return `${element2}生${element1}，它来生你，今年有贵人相助`;
    }
    if (WUXING_RELATIONS[element1].keBy === element2) {
      return `${element2}克${element1}，它来克你，今年有压力，要低调行事`;
    }
    return '';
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
   * 获取冲突分析
   */
  getConflictAnalysis(zhi1, zhi2) {
    const analyses = {
      '子午': '子午冲，水火相战。表现在你身上，就是心里烦躁，无名火起，看谁都不顺眼。感情上容易吵架，健康上要注意心脏和肾脏。',
      '丑未': '丑未冲，土土相战。表现在你身上，就是脾胃不舒服，消化容易出问题。工作上容易跟同事起摩擦。',
      '寅申': '寅申冲，木金相战。表现在你身上，就是容易受伤，特别是四肢。出门要注意安全。',
      '卯酉': '卯酉冲，木金相战。表现在你身上，就是容易跟人起冲突，特别是口舌之争。要管住自己的嘴。',
      '辰戌': '辰戌冲，土土相战。表现在你身上，就是容易破财，投资要谨慎。工作上容易有变动。',
      '巳亥': '巳亥冲，火水相战。表现在你身上，就是容易失眠多梦，心慌盗汗。要注意休息。'
    };

    const key1 = `${zhi1}${zhi2}`;
    const key2 = `${zhi2}${zhi1}`;

    return analyses[key1] || analyses[key2] || '';
  }

  /**
   * 获取童年分析
   */
  getChildhoodAnalysis() {
    const hash = this.getHash(30);
    const analyses = [
      '你小时候，家里的环境对你影响很大。长辈对你照顾得不错，没让你吃大苦。但这段时间，你肠胃容易出毛病，膝盖脚踝容易扭伤。学习上呢，你脑子好，但坐不住。',
      '你童年过得还算平稳，家里人对你不错。不过你小时候体质弱，容易生病，特别是肠胃方面。学习上你聪明，但不太用功。',
      '你小时候家里操心的事多，但也没让你受委屈。你小时候调皮，容易磕磕碰碰，膝盖上老有伤。学习上你反应快，但静不下心来。'
    ];
    return analyses[hash % analyses.length];
  }

  /**
   * 获取青年分析
   */
  getYouthAnalysis() {
    const hash = this.getHash(31);
    const analyses = [
      '十二岁到二十一岁，是你人生第一个岔路口。你突然变得特别有想法，喜欢表现自己。从十四五岁开始，你对钱有概念了。但这十年，你容易跟老师、跟父母对着干。',
      '青春期那十年，你叛逆得厉害。你有自己的想法，不想听大人的话。你可能迷上过什么爱好，比如画画、音乐、或者打游戏。你开始对钱有想法，想过自己搞点小生意。',
      '那十年是你性格形成的关键期。你变得有主见，但也容易跟人起冲突。你开始思考自己想要什么样的生活，但有时候想太多反而迷茫。'
    ];
    return analyses[hash % analyses.length];
  }

  /**
   * 获取成年分析
   */
  getAdultAnalysis() {
    const hash = this.getHash(32);
    const currentAge = new Date().getFullYear() - this.data.year;

    if (currentAge < 30) {
      const analyses = [
        '二十多岁这几年，你开始真正面对社会。你会发现，学校里学的东西，跟社会上用的不太一样。你要学会适应，学会变通。',
        '这几年是你打基础的时候。你可能换过工作，或者换过城市。每一次变化都是成长，别怕折腾。',
        '这几年你开始明白，光有想法不行，还得有本事。你要沉下心来，学一门手艺，攒一些经验。'
      ];
      return analyses[hash % analyses.length];
    } else if (currentAge < 40) {
      const analyses = [
        '三十岁左右，你开始稳定下来。事业上有了方向，感情上也有了着落。但你要注意，别太安逸，要继续学习。',
        '这几年是你上升的关键期。你可能升职了，或者自己创业了。但你要记住，稳扎稳打比什么都重要。',
        '这几年你开始收获了。之前的努力有了回报，但你要保持谦虚，别得意忘形。'
      ];
      return analyses[hash % analyses.length];
    } else {
      const analyses = [
        '四十岁左右，你已经成熟了。事业上稳定了，家庭也和睦了。你要做的是保持健康，享受生活。',
        '这几年是你人生的黄金期。你有经验，有人脉，有资源。你要做的是帮助后辈，传承经验。',
        '这几年你开始思考人生的意义。你会发现，健康和家庭比什么都重要。'
      ];
      return analyses[hash % analyses.length];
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
   * 获取相关行业
   */
  getRelatedIndustries(element) {
    const industries = {
      '金': '金融、机械、五金、珠宝、汽车、IT、法律',
      '木': '文化、教育、林业、家具、服装、医药、出版',
      '水': '物流、旅游、渔业、饮料、传媒、贸易、航运',
      '火': '能源、电力、餐饮、娱乐、美容、电子、影视',
      '土': '建筑、房地产、农业、矿业、陶瓷、仓储、畜牧'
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
   * 获取十神
   */
  getShiShen(dayGan, otherGan) {
    if (dayGan === otherGan) return '比肩';

    const dayElement = TIAN_GAN_WU_XING[dayGan];
    const otherElement = TIAN_GAN_WU_XING[otherGan];

    if (dayElement === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '比肩' : '劫财';
    }
    if (WUXING_RELATIONS[dayElement].sheng === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '食神' : '伤官';
    }
    if (WUXING_RELATIONS[dayElement].ke === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '偏财' : '正财';
    }
    if (WUXING_RELATIONS[dayElement].shengBy === otherElement) {
      return this.isSameYinYang(dayGan, otherGan) ? '偏印' : '正印';
    }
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
