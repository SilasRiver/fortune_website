/* ============================================
   梅花易数算命网站 - 核心计算算法
   ============================================ */

// 八卦数据
const GUA_DATA = {
  1: { name: '乾', symbol: '☰', nature: '天', element: '金', animal: '马', body: '头', family: '父', direction: '西北' },
  2: { name: '兑', symbol: '☱', nature: '泽', element: '金', animal: '羊', body: '口', family: '少女', direction: '西' },
  3: { name: '离', symbol: '☲', nature: '火', element: '火', animal: '雉', body: '目', family: '中女', direction: '南' },
  4: { name: '震', symbol: '☳', nature: '雷', element: '木', animal: '龙', body: '足', family: '长男', direction: '东' },
  5: { name: '巽', symbol: '☴', nature: '风', element: '木', animal: '鸡', body: '股', family: '长女', direction: '东南' },
  6: { name: '坎', symbol: '☵', nature: '水', element: '水', animal: '猪', body: '耳', family: '中男', direction: '北' },
  7: { name: '艮', symbol: '☷', nature: '山', element: '土', animal: '狗', body: '手', family: '少男', direction: '东北' },
  8: { name: '坤', symbol: '☷', nature: '地', element: '土', animal: '牛', body: '腹', family: '母', direction: '西南' }
};

// 64卦数据
const GUA_64 = {
  '11': { name: '乾为天', description: '刚健中正，万物资始' },
  '12': { name: '天泽履', description: '脚踏实地，谨慎行事' },
  '13': { name: '天火同人', description: '同心同德，和衷共济' },
  '14': { name: '天雷无妄', description: '真实无妄，循理而行' },
  '15': { name: '天风姤', description: '不期而遇，偶然相遇' },
  '16': { name: '天水讼', description: '争讼是非，慎防口舌' },
  '17': { name: '天山遁', description: '退避隐遁，明哲保身' },
  '18': { name: '天地否', description: '天地不交，闭塞不通' },
  '21': { name: '泽天夬', description: '决断刚毅，果断行事' },
  '22': { name: '兑为泽', description: '和悦相处，诚信待人' },
  '23': { name: '泽火革', description: '变革创新，除旧布新' },
  '24': { name: '泽雷随', description: '随和顺从，与时俱进' },
  '25': { name: '泽风大过', description: '过失非常，谨慎行事' },
  '26': { name: '泽水困', description: '困顿艰难，坚守正道' },
  '27': { name: '泽山咸', description: '感应相通，心灵相应' },
  '28': { name: '泽地萃', description: '聚集汇合，团结一心' },
  '31': { name: '火天大有', description: '大有收获，光明在前' },
  '32': { name: '火泽睽', description: '背离相违，求同存异' },
  '33': { name: '离为火', description: '光明磊落，文采斐然' },
  '34': { name: '火雷噬嗑', description: '刑狱之事，明断是非' },
  '35': { name: '火风鼎', description: '革故鼎新，稳重图变' },
  '36': { name: '火水未济', description: '事未成时，继续努力' },
  '37': { name: '火山旅', description: '旅途在外，谨慎小心' },
  '38': { name: '火地晋', description: '晋升进步，光明向上' },
  '41': { name: '雷天大壮', description: '刚强壮盛，适可而止' },
  '42': { name: '雷泽归妹', description: '婚嫁之事，循序渐进' },
  '43': { name: '雷火丰', description: '丰盛盈满，保持谦虚' },
  '44': { name: '震为雷', description: '震动奋发，戒惧修省' },
  '45': { name: '雷风恒', description: '恒久不变，持之以恒' },
  '46': { name: '雷水解', description: '困难解除，化险为夷' },
  '47': { name: '雷山小过', description: '小有过失，无伤大雅' },
  '48': { name: '雷地豫', description: '安乐和顺，居安思危' },
  '51': { name: '风天小畜', description: '小有积蓄，循序渐进' },
  '52': { name: '风泽中孚', description: '诚信中正，言行一致' },
  '53': { name: '风火家人', description: '家庭和睦，各安其位' },
  '54': { name: '风雷益', description: '增益有利，损上益下' },
  '55': { name: '巽为风', description: '顺从谦逊，随风而行' },
  '56': { name: '风水涣', description: '涣散离合，聚合人心' },
  '57': { name: '风山渐', description: '循序渐进，稳步发展' },
  '58': { name: '风地观', description: '观察审视，深思熟虑' },
  '61': { name: '水天需', description: '等待时机，蓄势待发' },
  '62': { name: '水泽节', description: '节制有度，适可而止' },
  '63': { name: '水火既济', description: '事已成就，居安思危' },
  '64': { name: '水雷屯', description: '万事开头，艰难创业' },
  '65': { name: '水风井', description: '井养不穷，德泽万方' },
  '66': { name: '坎为水', description: '险难重重，以信处险' },
  '67': { name: '水山蹇', description: '行路艰难，知难而退' },
  '68': { name: '水地比', description: '亲近比辅，和睦相处' },
  '71': { name: '山天大畜', description: '大有积蓄，厚积薄发' },
  '72': { name: '山泽损', description: '减损有时，损己利人' },
  '73': { name: '山火贲', description: '文饰美化，注重内涵' },
  '74': { name: '山雷颐', description: '颐养身心，谨慎言语' },
  '75': { name: '山风蛊', description: '整治弊端，除旧布新' },
  '76': { name: '山水蒙', description: '启蒙教育，循序渐进' },
  '77': { name: '艮为山', description: '止于当止，稳重沉着' },
  '78': { name: '山地剥', description: '剥落衰退，静待时机' },
  '81': { name: '地天泰', description: '通泰安和，万事亨通' },
  '82': { name: '地泽临', description: '居上临下，亲近督导' },
  '83': { name: '地火明夷', description: '光明受损，韬光养晦' },
  '84': { name: '地雷复', description: '回复正道，重新开始' },
  '85': { name: '地风升', description: '上升进步，步步高升' },
  '86': { name: '地水师', description: '师出有名，纪律严明' },
  '87': { name: '地山谦', description: '谦虚谨慎，亨通顺利' },
  '88': { name: '坤为地', description: '柔顺承载，厚德载物' }
};

// 天干数据
const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 地支数据
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 天干五行对应
const TIAN_GAN_WU_XING = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
};

// 地支五行对应
const DI_ZHI_WU_XING = {
  '子': '水', '丑': '土',
  '寅': '木', '卯': '木',
  '辰': '土', '巳': '火',
  '午': '火', '未': '土',
  '申': '金', '酉': '金',
  '戌': '土', '亥': '水'
};

// 时辰对应的地支索引
const SHI_CHEN_DI_ZHI = {
  '23-1': 0,   // 子时
  '1-3': 1,    // 丑时
  '3-5': 2,    // 寅时
  '5-7': 3,    // 卯时
  '7-9': 4,    // 辰时
  '9-11': 5,   // 巳时
  '11-13': 6,  // 午时
  '13-15': 7,  // 未时
  '15-17': 8,  // 申时
  '17-19': 9,  // 酉时
  '19-21': 10, // 戌时
  '21-23': 11  // 亥时
};

/**
 * 计算年干支
 * @param {number} year - 公历年份
 * @returns {object} - { gan: 天干, zhi: 地支, ganZhi: 干支, index: 干支索引 }
 */
function getYearGanZhi(year) {
  // 年干支计算公式
  // 天干：(年份 - 4) % 10
  // 地支：(年份 - 4) % 12
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;

  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    ganZhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex],
    ganIndex: ganIndex,
    zhiIndex: zhiIndex
  };
}

/**
 * 计算月干支
 * @param {number} year - 公历年份
 * @param {number} month - 公历月份 (1-12)
 * @returns {object} - { gan: 天干, zhi: 地支, ganZhi: 干支 }
 */
function getMonthGanZhi(year, month) {
  // 月支：正月寅、二月卯...十二月丑
  // 月干：根据年干推算
  const yearGanIndex = (year - 4) % 10;

  // 月支索引：(月 + 1) % 12，因为正月是寅(索引2)
  const zhiIndex = (month + 1) % 12;

  // 月干推算：年干为甲己时，正月为丙寅；年干为乙庚时，正月为戊寅...
  // 甲己之年丙作首，乙庚之岁戊为头
  // 丙辛必定寻庚起，丁壬壬位顺行流
  // 戊癸何方发壬寅，若问真元何处起
  const monthGanStart = [2, 4, 6, 8, 0]; // 甲己、乙庚、丙辛、丁壬、戊癸对应的正月天干索引
  const ganStart = monthGanStart[yearGanIndex % 5];
  const ganIndex = (ganStart + month - 1) % 10;

  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    ganZhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex],
    ganIndex: ganIndex,
    zhiIndex: zhiIndex
  };
}

/**
 * 计算日干支
 * @param {Date} date - 日期对象
 * @returns {object} - { gan: 天干, zhi: 地支, ganZhi: 干支 }
 */
function getDayGanZhi(date) {
  // 使用公式计算日干支
  // 基准日期：1900年1月1日为甲戌日（天干索引0，地支索引10）
  const baseDate = new Date(1900, 0, 1);
  const diffDays = Math.floor((date - baseDate) / (1000 * 60 * 60 * 24));

  // 甲戌日：天干甲(0)，地支戌(10)
  const ganIndex = (diffDays + 0) % 10;
  const zhiIndex = (diffDays + 10) % 12;

  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    ganZhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex],
    ganIndex: ganIndex,
    zhiIndex: zhiIndex
  };
}

/**
 * 计算时干支
 * @param {number} dayGanIndex - 日干索引
 * @param {string} shiChen - 时辰（如 '23-1', '1-3' 等）
 * @returns {object} - { gan: 天干, zhi: 地支, ganZhi: 干支 }
 */
function getHourGanZhi(dayGanIndex, shiChen) {
  const zhiIndex = SHI_CHEN_DI_ZHI[shiChen];

  // 时干推算：日干为甲己时，子时为甲子；日干为乙庚时，子时为丙子...
  // 甲己还加甲，乙庚丙作初
  // 丙辛从戊起，丁壬庚子居
  // 戊癸何方发，壬子是真途
  const hourGanStart = [0, 2, 4, 6, 8]; // 甲己、乙庚、丙辛、丁壬、戊癸对应的子时天干索引
  const ganStart = hourGanStart[dayGanIndex % 5];
  const ganIndex = (ganStart + zhiIndex) % 10;

  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    ganZhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex],
    ganIndex: ganIndex,
    zhiIndex: zhiIndex
  };
}

/**
 * 梅花易数起卦 - 时间起卦法
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日
 * @param {string} shiChen - 时辰
 * @returns {object} - 卦象信息
 */
function calculateGuaByTime(year, month, day, shiChen) {
  // 获取时辰索引
  const shiIndex = SHI_CHEN_DI_ZHI[shiChen] || 0;

  // 上卦：(年 + 月 + 日) % 8
  const upperNum = (year + month + day) % 8 || 8;

  // 下卦：(年 + 月 + 日 + 时) % 8
  const lowerNum = (year + month + day + shiIndex) % 8 || 8;

  // 动爻：(年 + 月 + 日 + 时) % 6
  const movingLine = (year + month + day + shiIndex) % 6 || 6;

  // 计算变卦
  const bianUpper = movingLine <= 3 ? (upperNum % 8 || 8) : upperNum;
  const bianLower = movingLine > 3 ? (lowerNum % 8 || 8) : lowerNum;

  return {
    upperGua: upperNum,
    lowerGua: lowerNum,
    movingLine: movingLine,
    bianUpperGua: bianUpper,
    bianLowerGua: bianLower,
    guaKey: `${upperNum}${lowerNum}`,
    bianGuaKey: `${bianUpper}${bianLower}`
  };
}

/**
 * 梅花易数起卦 - 名字起卦法（辅助）
 * @param {string} name - 姓名
 * @returns {object} - 名字卦象信息
 */
function calculateGuaByName(name) {
  // 将名字转换为数字
  let total = 0;
  for (let i = 0; i < name.length; i++) {
    total += name.charCodeAt(i);
  }

  // 上卦：总笔画数 % 8
  const upperNum = total % 8 || 8;

  // 下卦：(总笔画数 + 1) % 8
  const lowerNum = (total + 1) % 8 || 8;

  // 动爻：总笔画数 % 6
  const movingLine = total % 6 || 6;

  return {
    upperGua: upperNum,
    lowerGua: lowerNum,
    movingLine: movingLine
  };
}

/**
 * 综合起卦（结合时间和名字）
 * @param {string} name - 姓名
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日
 * @param {string} shiChen - 时辰
 * @returns {object} - 综合卦象信息
 */
function calculateComprehensiveGua(name, year, month, day, shiChen) {
  // 时间卦
  const timeGua = calculateGuaByTime(year, month, day, shiChen);

  // 名字卦
  const nameGua = calculateGuaByName(name);

  // 综合卦（取时间卦为主，名字卦为辅）
  return {
    ...timeGua,
    nameUpperGua: nameGua.upperGua,
    nameLowerGua: nameGua.lowerGua,
    nameMovingLine: nameGua.movingLine
  };
}

/**
 * 获取卦象详细信息
 * @param {number} guaNumber - 卦数 (1-8)
 * @returns {object} - 卦象详细信息
 */
function getGuaInfo(guaNumber) {
  return GUA_DATA[guaNumber] || GUA_DATA[1];
}

/**
 * 获取64卦信息
 * @param {string} guaKey - 卦的键值（如 '11', '12'）
 * @returns {object} - 64卦信息
 */
function get64GuaInfo(guaKey) {
  return GUA_64[guaKey] || GUA_64['11'];
}

/**
 * 计算五行属性
 * @param {number} year - 年份
 * @param {number} month - 月份
 * @param {number} day - 日
 * @param {string} shiChen - 时辰
 * @returns {object} - 五行属性统计
 */
function calculateWuXing(year, month, day, shiChen) {
  // 获取四柱干支
  const yearGanZhi = getYearGanZhi(year);
  const monthGanZhi = getMonthGanZhi(year, month);
  const dayGanZhi = getDayGanZhi(new Date(year, month - 1, day));
  const hourGanZhi = getHourGanZhi(dayGanZhi.ganIndex, shiChen);

  // 统计五行
  const wuXingCount = {
    '金': 0,
    '木': 0,
    '水': 0,
    '火': 0,
    '土': 0
  };

  // 天干五行
  [yearGanZhi, monthGanZhi, dayGanZhi, hourGanZhi].forEach(gz => {
    wuXingCount[TIAN_GAN_WU_XING[gz.gan]]++;
    wuXingCount[DI_ZHI_WU_XING[gz.zhi]]++;
  });

  return {
    yearGanZhi,
    monthGanZhi,
    dayGanZhi,
    hourGanZhi,
    wuXingCount,
    total: 8
  };
}

/**
 * 分析五行旺衰
 * @param {object} wuXingCount - 五行统计
 * @returns {object} - 五行旺衰分析
 */
function analyzeWuXingBalance(wuXingCount) {
  const total = Object.values(wuXingCount).reduce((sum, count) => sum + count, 0);
  const avg = total / 5;

  const analysis = {
    strongest: '',
    weakest: '',
    balance: [],
    lacking: [],
    excess: []
  };

  // 找出最强和最弱的五行
  let maxCount = 0;
  let minCount = Infinity;

  Object.entries(wuXingCount).forEach(([element, count]) => {
    if (count > maxCount) {
      maxCount = count;
      analysis.strongest = element;
    }
    if (count < minCount) {
      minCount = count;
      analysis.weakest = element;
    }

    // 判断旺衰
    if (count > avg * 1.5) {
      analysis.excess.push(element);
    } else if (count < avg * 0.5) {
      analysis.lacking.push(element);
    } else {
      analysis.balance.push(element);
    }
  });

  return analysis;
}

/**
 * 计算逐年运势
 * @param {number} birthYear - 出生年份
 * @param {object} benGua - 本命卦
 * @returns {array} - 逐年运势数组
 */
function calculateYearlyFortune(birthYear, benGua) {
  const currentYear = new Date().getFullYear();
  const fortunes = [];

  for (let year = birthYear; year <= currentYear + 10; year++) {
    const yearGanZhi = getYearGanZhi(year);

    // 根据流年干支和本命卦的关系计算运势
    // 这里使用简化的算法，实际应该更复杂
    const yearElement = DI_ZHI_WU_XING[yearGanZhi.zhi];
    const guaElement = GUA_DATA[benGua].element;

    // 五行相生相克关系
    let fortuneLevel = 'normal';

    // 相生关系：木生火、火生土、土生金、金生水、水生木
    const shengRelation = {
      '木': '火', '火': '土', '土': '金', '金': '水', '水': '木'
    };

    // 相克关系：木克土、土克水、水克火、火克金、金克木
    const keRelation = {
      '木': '土', '土': '水', '水': '火', '火': '金', '金': '木'
    };

    if (shengRelation[guaElement] === yearElement) {
      // 我生之年，运势较好
      fortuneLevel = 'good';
    } else if (shengRelation[yearElement] === guaElement) {
      // 生我之年，运势很好
      fortuneLevel = 'excellent';
    } else if (keRelation[guaElement] === yearElement) {
      // 我克之年，运势一般
      fortuneLevel = 'normal';
    } else if (keRelation[yearElement] === guaElement) {
      // 克我之年，运势较差
      fortuneLevel = 'bad';
    } else {
      // 同类之年
      fortuneLevel = 'good';
    }

    fortunes.push({
      year,
      ganZhi: yearGanZhi.ganZhi,
      level: fortuneLevel,
      element: yearElement,
      description: getFortuneDescription(fortuneLevel, yearGanZhi.ganZhi)
    });
  }

  return fortunes;
}

/**
 * 获取运势描述（详细版）
 * @param {string} level - 运势等级
 * @param {string} ganZhi - 干支
 * @returns {string} - 运势描述
 */
function getFortuneDescription(level, ganZhi) {
  const gan = ganZhi[0];
  const zhi = ganZhi[1];
  const ganElement = TIAN_GAN_WU_XING[gan];
  const zhiElement = DI_ZHI_WU_XING[zhi];
  const animal = DI_ZHI_DETAIL[zhi] ? DI_ZHI_DETAIL[zhi].animal : '';

  const descriptions = {
    'excellent': [
      `${ganZhi}年（${animal}年）运势极佳，天干${gan}属${ganElement}，地支${zhi}属${zhiElement}，五行相生相助。此年贵人运旺盛，事业上容易得到提拔和重用，财运亨通，正财偏财皆有收获。感情方面桃花运旺，单身者有望脱单，已婚者感情甜蜜。健康状况良好，精力充沛。`,
      `流年${ganZhi}大吉大利，${animal}年行大运。天干${gan}主外，地支${zhi}主内，内外和谐，诸事顺遂。事业上有突破性进展，可大胆进取。投资理财收益丰厚，适合置业或扩大经营。人际关系融洽，社交活动频繁，结识贵人。`,
      `${ganZhi}年鸿运当头，${animal}年逢吉星高照。五行${ganElement}${zhiElement}相得益彰，运势如日中天。工作上表现出色，有望升职加薪。创业人士可把握机遇，大展宏图。感情生活丰富多彩，家庭和睦幸福。`
    ],
    'good': [
      `${ganZhi}年（${animal}年）运势不错，天干${gan}属${ganElement}，地支${zhi}属${zhiElement}，五行流通顺畅。此年事业稳中有升，适合按计划推进各项工作。财运平稳增长，收入稳定。感情方面关系和谐，家庭幸福。健康状况良好，注意劳逸结合。`,
      `流年${ganZhi}顺风顺水，${animal}年运势平稳向好。天干${gan}与地支${zhi}配合得当，做事顺心。工作中得到同事和领导的认可，有小幅度提升机会。理财方面宜稳健投资，避免冒险。感情稳定，与伴侣关系更加亲密。`,
      `${ganZhi}年平顺安康，${animal}年诸事皆宜。五行${ganElement}${zhiElement}相生有情，运势平稳上升。事业上按部就班，积累经验，为未来发展打下基础。财运尚可，适合储蓄和长期投资。家庭和睦，生活幸福美满。`
    ],
    'normal': [
      `${ganZhi}年（${animal}年）运势平稳，天干${gan}属${ganElement}，地支${zhi}属${zhiElement}，五行相对平衡。此年宜守成为主，不宜冒进。事业上保持现状，稳扎稳打。财运一般，收支平衡。感情方面波澜不惊，维持现状。健康方面注意保养，预防为主。`,
      `流年${ganZhi}平淡无奇，${animal}年运势中平。天干${gan}与地支${zhi}无明显生克，运势不温不火。工作中按部就班，不宜跳槽或转行。理财方面宜保守，避免大额支出。感情生活平淡，需要主动制造惊喜。`,
      `${ganZhi}年中规中矩，${animal}年运势平稳。五行${ganElement}${zhiElement}势均力敌，无大起大落。事业上适合学习进修，提升自我。财运平平，不宜投机。感情方面需要多沟通，增进了解。健康方面注意规律作息。`
    ],
    'bad': [
      `${ganZhi}年（${animal}年）运势欠佳，天干${gan}属${ganElement}，地支${zhi}属${zhiElement}，五行相克有碍。此年宜谨慎行事，防范风险。事业上可能遇到阻碍，需要耐心应对。财运不佳，避免大额投资和借贷。感情方面可能有波折，需要多包容理解。健康方面注意保养，定期体检。`,
      `流年${ganZhi}多有阻碍，${animal}年运势低迷。天干${gan}与地支${zhi}相冲相克，诸事不顺。工作中可能遇到小人，需要低调内敛。理财方面宜保守，避免冒险投资。感情方面可能有误会，需要及时沟通。健康方面注意休息，避免过度劳累。`,
      `${ganZhi}年困难重重，${animal}年需要谨慎。五行${ganElement}${zhiElement}相克不利，运势起伏不定。事业上可能面临变动，需要做好准备。财运欠佳，量入为出。感情方面可能有考验，需要相互信任。健康方面注意预防，加强锻炼。`
    ]
  };

  const levelDescriptions = descriptions[level] || descriptions['normal'];
  return levelDescriptions[Math.floor(Math.random() * levelDescriptions.length)];
}

/**
 * 获取性格分析
 * @param {number} guaNumber - 卦数
 * @returns {object} - 性格分析
 */
function getPersonalityAnalysis(guaNumber) {
  const personalities = {
    1: { // 乾
      strengths: ['刚健有力', '领导才能', '果断决策', '积极进取'],
      weaknesses: ['过于刚强', '缺乏耐心', '独断专行'],
      career: '适合创业、管理、领导岗位',
      love: '需要学会温柔体贴，多关心伴侣',
      health: '注意头部、骨骼健康'
    },
    2: { // 兑
      strengths: ['口才出众', '人缘极佳', '乐观开朗', '善于交际'],
      weaknesses: ['过于感性', '容易轻信', '缺乏定力'],
      career: '适合销售、公关、演艺、教育行业',
      love: '感情丰富，但需谨慎选择伴侣',
      health: '注意口腔、呼吸系统健康'
    },
    3: { // 离
      strengths: ['聪明智慧', '文采出众', '热情洋溢', '洞察力强'],
      weaknesses: ['急躁易怒', '虚荣心强', '缺乏耐心'],
      career: '适合文化、艺术、传媒、教育行业',
      love: '热情似火，但需控制情绪',
      health: ['注意眼睛', '心脏健康']
    },
    4: { // 震
      strengths: ['行动力强', '勇于开拓', '充满活力', '敢于创新'],
      weaknesses: ['过于冲动', '缺乏持久力', '容易急躁'],
      career: '适合销售、市场、运动、冒险行业',
      love: '充满激情，但需要稳定',
      health: '注意肝脏、足部健康'
    },
    5: { // 巽
      strengths: ['温和谦逊', '善于沟通', '灵活变通', '适应力强'],
      weaknesses: ['优柔寡断', '缺乏主见', '过于随和'],
      career: '适合文职、服务、咨询、外交行业',
      love: '温柔体贴，但需坚定立场',
      health: '注意大腿、神经健康'
    },
    6: { // 坎
      strengths: ['深思熟虑', '智慧过人', '坚韧不拔', '洞察力强'],
      weaknesses: ['过于多疑', '情绪波动', '缺乏安全感'],
      career: '适合研究、金融、法律、心理行业',
      love: '深情专一，但需学会信任',
      health: '注意肾脏、泌尿系统健康'
    },
    7: { // 艮
      strengths: ['稳重踏实', '意志坚定', '诚实守信', '有始有终'],
      weaknesses: ['固执己见', '缺乏变通', '过于保守'],
      career: '适合技术、工程、农业、建筑行业',
      love: '忠诚可靠，但需学会浪漫',
      health: '注意背部、关节健康'
    },
    8: { // 坤
      strengths: ['温柔贤淑', '包容大度', '勤劳朴实', '任劳任怨'],
      weaknesses: ['过于依赖', '缺乏自信', '容易受骗'],
      career: '适合服务、护理、教育、农业行业',
      love: '贤妻良母，但需保持独立',
      health: '注意脾胃、消化系统健康'
    }
  };

  return personalities[guaNumber] || personalities[1];
}

/**
 * 获取运势分析
 * @param {number} guaNumber - 卦数
 * @param {string} type - 运势类型 (career, wealth, love, health)
 * @returns {object} - 运势分析
 */
function getFortuneAnalysis(guaNumber, type) {
  const analyses = {
    1: { // 乾
      career: {
        title: '事业运势',
        content: '乾卦之人事业心强，有领导才能。今年事业运势旺盛，适合开拓新领域，但要注意刚柔并济，不可过于独断。贵人相助，把握机遇可更上一层楼。',
        suggestion: '建议多听取他人意见，团结团队力量，事业将有更大发展。'
      },
      wealth: {
        title: '财运分析',
        content: '正财运旺盛，收入稳定增长。偏财运一般，不宜进行高风险投资。今年适合积累财富，为未来发展打下基础。',
        suggestion: '建议理性消费，合理规划财务，可适当进行稳健投资。'
      },
      love: {
        title: '感情运势',
        content: '单身者桃花运一般，需主动出击。已有伴侣者感情稳定，但要注意多关心对方，避免因工作忙碌而忽视感情。',
        suggestion: '建议多花时间陪伴伴侣，用心经营感情，单身者可多参加社交活动。'
      },
      health: {
        title: '健康运势',
        content: '整体健康状况良好，但要注意劳逸结合，避免过度劳累。特别注意头部、骨骼方面的保养。',
        suggestion: '建议规律作息，适当运动，定期体检，保持身心健康。'
      }
    },
    2: { // 兑
      career: {
        title: '事业运势',
        content: '兑卦之人善于沟通，人缘极佳。今年事业运势不错，适合从事与人打交道的工作。贵人运旺盛，把握机会可获得突破。',
        suggestion: '建议发挥沟通优势，建立良好人际关系，事业将有新突破。'
      },
      wealth: {
        title: '财运分析',
        content: '正财运平稳，收入稳定。偏财运较好，可适当进行投资理财。今年适合拓展财源，增加收入渠道。',
        suggestion: '建议理性投资，分散风险，不要把所有鸡蛋放在一个篮子里。'
      },
      love: {
        title: '感情运势',
        content: '桃花运旺盛，单身者有望脱单。已有伴侣者感情甜蜜，但要注意处理好与其他异性的关系，避免误会。',
        suggestion: '建议真诚待人，珍惜眼前人，单身者可把握机会表白。'
      },
      health: {
        title: '健康运势',
        content: '整体健康状况良好，但要注意口腔、呼吸系统的保养。避免过度应酬，保持规律生活。',
        suggestion: '建议戒烟限酒，多做有氧运动，保持良好的生活习惯。'
      }
    },
    // 其他卦象的运势分析...
    // 为简洁起见，这里只展示两个，实际应该包含所有8个卦象
  };

  // 如果没有特定卦象的分析，返回默认分析
  if (!analyses[guaNumber]) {
    return getDefaultFortuneAnalysis(type);
  }

  return analyses[guaNumber][type] || getDefaultFortuneAnalysis(type);
}

/**
 * 获取默认运势分析
 * @param {string} type - 运势类型
 * @returns {object} - 默认运势分析
 */
function getDefaultFortuneAnalysis(type) {
  const defaults = {
    career: {
      title: '事业运势',
      content: '今年事业运势平稳，适合稳扎稳打，积累经验。把握机遇，可获得新发展。',
      suggestion: '建议保持积极心态，努力提升自己，事业将有新突破。'
    },
    wealth: {
      title: '财运分析',
      content: '正财运稳定，收入平稳增长。偏财运一般，不宜进行高风险投资。',
      suggestion: '建议理性消费，合理规划财务，为未来积累财富。'
    },
    love: {
      title: '感情运势',
      content: '感情运势平稳，单身者可多参加社交活动。已有伴侣者感情稳定，要多关心对方。',
      suggestion: '建议用心经营感情，多沟通理解，感情将更加甜蜜。'
    },
    health: {
      title: '健康运势',
      content: '整体健康状况良好，但要注意劳逸结合，避免过度劳累。',
      suggestion: '建议规律作息，适当运动，保持身心健康。'
    }
  };

  return defaults[type] || defaults.career;
}

/**
 * 获取开运建议
 * @param {object} wuXingAnalysis - 五行分析
 * @param {number} guaNumber - 卦数
 * @returns {array} - 开运建议数组
 */
function getAdvice(wuXingAnalysis, guaNumber) {
  const advices = [];

  // 根据五行缺失给出建议
  if (wuXingAnalysis.lacking.includes('金')) {
    advices.push({
      icon: '🔮',
      title: '补金建议',
      content: '可佩戴金银饰品，穿白色、金色衣物，多吃辛辣食物，从事金融、机械行业。'
    });
  }

  if (wuXingAnalysis.lacking.includes('木')) {
    advices.push({
      icon: '🌿',
      title: '补木建议',
      content: '可多接触绿色植物，穿绿色衣物，多吃蔬菜，从事文化、教育行业。'
    });
  }

  if (wuXingAnalysis.lacking.includes('水')) {
    advices.push({
      icon: '💧',
      title: '补水建议',
      content: '可多接触水，穿黑色、蓝色衣物，多喝水，从事物流、旅游行业。'
    });
  }

  if (wuXingAnalysis.lacking.includes('火')) {
    advices.push({
      icon: '🔥',
      title: '补火建议',
      content: '可多晒太阳，穿红色、紫色衣物，多吃热食，从事能源、文化行业。'
    });
  }

  if (wuXingAnalysis.lacking.includes('土')) {
    advices.push({
      icon: '🏔️',
      title: '补土建议',
      content: '可多接触土地，穿黄色、棕色衣物，多吃根茎类食物，从事房地产、农业行业。'
    });
  }

  // 根据卦象给出建议
  const guaAdvice = {
    1: { icon: '👑', title: '乾卦开运', content: '保持积极进取，但要学会刚柔并济。多听取他人意见，事业将有更大发展。' },
    2: { icon: '🎭', title: '兑卦开运', content: '发挥沟通优势，广结善缘。注意言行一致，诚信待人，人缘将更加旺盛。' },
    3: { icon: '📚', title: '离卦开运', content: '发挥聪明才智，追求光明。控制急躁情绪，耐心做事，学业事业将有突破。' },
    4: { icon: '⚡', title: '震卦开运', content: '保持行动力，勇于创新。培养耐心和持久力，避免冲动行事。' },
    5: { icon: '🌬️', title: '巽卦开运', content: '保持谦逊态度，灵活变通。坚定立场，避免优柔寡断。' },
    6: { icon: '🌊', title: '坎卦开运', content: '保持冷静思考，坚韧不拔。学会信任他人，减少猜疑。' },
    7: { icon: '⛰️', title: '艮卦开运', content: '保持稳重踏实，有始有终。学会变通，不要过于固执。' },
    8: { icon: '🌾', title: '坤卦开运', content: '保持温柔包容，勤劳朴实。培养独立性，增强自信心。' }
  };

  if (guaAdvice[guaNumber]) {
    advices.push(guaAdvice[guaNumber]);
  }

  // 通用建议
  advices.push({
    icon: '🙏',
    title: '修身养性',
    content: '保持平和心态，修身养性。多行善事，积累福报，运势自然提升。'
  });

  return advices;
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    GUA_DATA,
    GUA_64,
    getYearGanZhi,
    getMonthGanZhi,
    getDayGanZhi,
    getHourGanZhi,
    calculateGuaByTime,
    calculateGuaByName,
    calculateComprehensiveGua,
    getGuaInfo,
    get64GuaInfo,
    calculateWuXing,
    analyzeWuXingBalance,
    calculateYearlyFortune,
    getPersonalityAnalysis,
    getFortuneAnalysis,
    getAdvice
  };
}
