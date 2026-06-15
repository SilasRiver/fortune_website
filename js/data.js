/* ============================================
   梅花易数算命网站 - 详细命理数据
   ============================================ */

// 64卦详细数据
const GUA_64_DETAIL = {
  '11': {
    name: '乾为天',
    fullName: '乾卦',
    symbol: '☰☰',
    nature: '纯阳',
    element: '金',
    direction: '西北',
    season: '秋冬之间',
    number: 1,
    guaCi: '乾：元亨利贞。',
    tuanCi: '大哉乾元，万物资始，乃统天。云行雨施，品物流形。大明终始，六位时成，时乘六龙以御天。乾道变化，各正性命，保合太和，乃利贞。首出庶物，万国咸宁。',
    xiangCi: '天行健，君子以自强不息。',
    personality: {
      strengths: ['刚健有力', '领导才能', '果断决策', '积极进取', '胸怀大志', '光明磊落'],
      weaknesses: ['过于刚强', '缺乏耐心', '独断专行', '不善妥协', '高傲自大'],
      temperament: '刚强果断，有王者风范，做事雷厉风行，不喜欢拖泥带水。',
      ideal: '追求卓越，渴望成功，有强烈的事业心和责任感。'
    },
    career: {
      description: '适合创业、管理、领导岗位，具有开拓精神和决策能力。在事业上容易取得成功，但要注意刚柔并济。',
      bestJobs: ['企业家', '高管', '政治家', '军事家', '运动员', '法官'],
      workStyle: '雷厉风行，决策果断，善于把握机遇，但需要学会授权和信任团队。',
      advice: '保持积极进取的精神，同时学会倾听他人意见，团队合作将使事业更上一层楼。'
    },
    wealth: {
      description: '财运亨通，正财运旺盛，偏财运也不错。但要注意理财，避免过于大方导致破财。',
      luckyDirection: '西北',
      luckyNumber: [1, 6, 9],
      luckyColor: ['金色', '白色', '银色'],
      advice: '适合投资和创业，但要谨慎决策，不可冲动。'
    },
    love: {
      description: '感情上比较主动，有魅力，容易吸引异性。但要注意不要过于强势，需要学会温柔体贴。',
      bestMatch: [2, 8], // 兑、坤
      worstMatch: [3], // 离
      advice: '在感情中要学会示弱和妥协，给对方足够的空间和尊重。'
    },
    health: {
      description: '身体素质较好，精力充沛。但要注意头部、骨骼和心脏方面的健康。',
      weakParts: ['头部', '骨骼', '心脏', '血压'],
      advice: '保持规律作息，避免过度劳累，注意控制情绪，适当进行有氧运动。'
    },
    yearly: {
      goodYears: '龙年、猴年、鼠年、马年',
      badYears: '兔年、狗年',
      advice: '逢龙年、猴年运势最佳，可把握机遇大展宏图。'
    }
  },
  '22': {
    name: '兑为泽',
    fullName: '兑卦',
    symbol: '☱☱',
    nature: '纯阴',
    element: '金',
    direction: '西',
    season: '秋季',
    number: 2,
    guaCi: '兑：亨，利贞。',
    tuanCi: '兑，说也。刚中而柔外，说以利贞，是以顺乎天而应乎人。说以先民，民忘其劳。说以犯难，民忘其死。说之大，民劝矣哉。',
    xiangCi: '丽泽，兑。君子以朋友讲习。',
    personality: {
      strengths: ['口才出众', '人缘极佳', '乐观开朗', '善于交际', '温柔体贴', '富有魅力'],
      weaknesses: ['过于感性', '容易轻信', '缺乏定力', '优柔寡断', '虚荣心强'],
      temperament: '性格温和，善于表达，喜欢与人交往，是天生的社交高手。',
      ideal: '追求和谐美好的生活，喜欢被认可和赞美。'
    },
    career: {
      description: '适合销售、公关、演艺、教育等需要与人打交道的工作。在服务行业容易取得成功。',
      bestJobs: ['销售', '公关', '演员', '教师', '主持人', '心理咨询师'],
      workStyle: '善于沟通协调，能够营造良好的工作氛围，但需要提高执行力。',
      advice: '发挥沟通优势，建立广泛的人脉关系，同时要注意提高专业能力。'
    },
    wealth: {
      description: '财运不错，正财运平稳，偏财运较好。但要注意控制消费欲望，避免冲动消费。',
      luckyDirection: '西',
      luckyNumber: [2, 7],
      luckyColor: ['白色', '银色', '粉色'],
      advice: '适合从事与人相关的行业，通过人际关系获取财富。'
    },
    love: {
      description: '桃花运旺盛，异性缘好。但要注意不要过于花心，需要专一认真对待感情。',
      bestMatch: [1, 7], // 乾、艮
      worstMatch: [4], // 震
      advice: '在感情中要保持真诚和专一，不要玩弄感情。'
    },
    health: {
      description: '身体素质一般，要注意口腔、呼吸系统和皮肤方面的健康。',
      weakParts: ['口腔', '呼吸系统', '皮肤', '肺部'],
      advice: '注意饮食卫生，保持口腔清洁，避免吸烟，多做深呼吸练习。'
    },
    yearly: {
      goodYears: '牛年、蛇年、鸡年',
      badYears: '兔年、马年',
      advice: '逢鸡年运势最佳，适合发展人际关系和感情。'
    }
  },
  '33': {
    name: '离为火',
    fullName: '离卦',
    symbol: '☲☲',
    nature: '纯阳',
    element: '火',
    direction: '南',
    season: '夏季',
    number: 3,
    guaCi: '离：利贞，亨。畜牝牛，吉。',
    tuanCi: '离，丽也。日月丽乎天，百谷草木丽乎土。重明以丽乎正，乃化成天下。柔丽乎中正，故亨。是以畜牝牛吉也。',
    xiangCi: '明两作，离。大人以继明照于四方。',
    personality: {
      strengths: ['聪明智慧', '文采出众', '热情洋溢', '洞察力强', '创造力强', '正义感强'],
      weaknesses: ['急躁易怒', '虚荣心强', '缺乏耐心', '过于理想化', '情绪波动'],
      temperament: '热情奔放，富有创造力，喜欢追求美好事物，但情绪容易波动。',
      ideal: '追求光明和真理，渴望被认可，有强烈的表现欲。'
    },
    career: {
      description: '适合文化、艺术、传媒、教育等需要创造力的工作。在创意行业容易取得成功。',
      bestJobs: ['作家', '艺术家', '设计师', '记者', '教师', '演员'],
      workStyle: '富有创意和激情，能够感染他人，但需要提高耐心和细致度。',
      advice: '发挥创造力优势，同时要学会控制情绪，保持耐心。'
    },
    wealth: {
      description: '财运起伏较大，正财运一般，偏财运不稳定。要注意理财，避免冲动投资。',
      luckyDirection: '南',
      luckyNumber: [3, 8],
      luckyColor: ['红色', '紫色', '橙色'],
      advice: '适合从事创意和文化相关行业，通过才华获取财富。'
    },
    love: {
      description: '感情丰富，容易陷入热恋，但也容易冷却。需要学会保持感情的温度。',
      bestMatch: [6, 4], // 坎、震
      worstMatch: [7], // 艮
      advice: '在感情中要学会控制情绪，保持稳定和专一。'
    },
    health: {
      description: '身体素质一般，要注意眼睛、心脏和血液循环方面的健康。',
      weakParts: ['眼睛', '心脏', '血液循环', '小肠'],
      advice: '注意保护视力，避免熬夜，保持情绪稳定，多吃护眼食物。'
    },
    yearly: {
      goodYears: '虎年、狗年、马年',
      badYears: '鼠年、猪年',
      advice: '逢马年运势最佳，适合展示才华和创意。'
    }
  },
  '44': {
    name: '震为雷',
    fullName: '震卦',
    symbol: '☳☳',
    nature: '纯阳',
    element: '木',
    direction: '东',
    season: '春季',
    number: 4,
    guaCi: '震：亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯。',
    tuanCi: '震，亨。震来虩虩，恐致福也。笑言哑哑，后有则也。震惊百里，惊远而惧迩也。不丧匕鬯，出可以守宗庙社稷，以为祭主也。',
    xiangCi: '洊雷，震。君子以恐惧修省。',
    personality: {
      strengths: ['行动力强', '勇于开拓', '充满活力', '敢于创新', '果断坚决', '有魄力'],
      weaknesses: ['过于冲动', '缺乏持久力', '容易急躁', '不够细心', '脾气暴躁'],
      temperament: '充满活力，行动迅速，喜欢挑战和冒险，但容易冲动。',
      ideal: '追求刺激和变化，渴望突破和创新。'
    },
    career: {
      description: '适合销售、市场、运动、冒险等需要行动力的工作。在开拓性行业容易取得成功。',
      bestJobs: ['运动员', '销售', '创业者', '军人', '探险家', '记者'],
      workStyle: '行动迅速，敢于冒险，能够把握机遇，但需要提高耐心和细致度。',
      advice: '发挥行动力优势，同时要学会深思熟虑，避免冲动决策。'
    },
    wealth: {
      description: '财运起伏较大，正财运不稳定，偏财运一般。要注意理财，避免冲动投资。',
      luckyDirection: '东',
      luckyNumber: [3, 8],
      luckyColor: ['绿色', '青色', '蓝色'],
      advice: '适合从事开拓性和挑战性工作，通过行动获取财富。'
    },
    love: {
      description: '感情热烈，容易一见钟情，但也容易冲动分手。需要学会控制情绪。',
      bestMatch: [5, 6], // 巽、坎
      worstMatch: [2], // 兑
      advice: '在感情中要学会控制冲动，多一些耐心和包容。'
    },
    health: {
      description: '身体素质较好，精力充沛。但要注意肝脏、足部和神经系统的健康。',
      weakParts: ['肝脏', '足部', '神经系统', '胆'],
      advice: '保持规律作息，避免过度劳累，注意控制情绪，适当进行户外运动。'
    },
    yearly: {
      goodYears: '龙年、鼠年、猴年',
      badYears: '鸡年、兔年',
      advice: '逢龙年运势最佳，适合开拓新事业。'
    }
  },
  '55': {
    name: '巽为风',
    fullName: '巽卦',
    symbol: '☴☴',
    nature: '纯阴',
    element: '木',
    direction: '东南',
    season: '春夏之间',
    number: 5,
    guaCi: '巽：小亨，利有攸往，利见大人。',
    tuanCi: '重巽以申命，刚巽乎中正而志行。柔皆顺乎刚，是以小亨，利有攸往，利见大人。',
    xiangCi: '随风，巽。君子以申命行事。',
    personality: {
      strengths: ['温和谦逊', '善于沟通', '灵活变通', '适应力强', '有亲和力', '善于协调'],
      weaknesses: ['优柔寡断', '缺乏主见', '过于随和', '容易妥协', '不够果断'],
      temperament: '温和谦逊，善于与人相处，喜欢和谐的环境，但容易缺乏主见。',
      ideal: '追求和谐稳定的生活，喜欢帮助他人，有服务精神。'
    },
    career: {
      description: '适合文职、服务、咨询、外交等需要协调能力的工作。在服务行业容易取得成功。',
      bestJobs: ['秘书', '咨询师', '外交官', '服务员', '教师', '社工'],
      workStyle: '善于协调沟通，能够营造和谐的工作氛围，但需要提高决策能力。',
      advice: '发挥协调优势，同时要学会坚持原则，提高决策能力。'
    },
    wealth: {
      description: '财运平稳，正财运稳定，偏财运一般。适合稳定积累财富。',
      luckyDirection: '东南',
      luckyNumber: [3, 8],
      luckyColor: ['绿色', '青色', '浅蓝色'],
      advice: '适合从事服务和协调相关工作，通过稳定工作获取财富。'
    },
    love: {
      description: '感情温和，善于体贴照顾人，但容易优柔寡断，需要果断一些。',
      bestMatch: [4, 1], // 震、乾
      worstMatch: [7], // 艮
      advice: '在感情中要学会果断决策，不要总是犹豫不决。'
    },
    health: {
      description: '身体素质一般，要注意大腿、神经系统和呼吸系统的健康。',
      weakParts: ['大腿', '神经系统', '呼吸系统', '胆'],
      advice: '注意保暖，避免受风，多做舒缓运动，保持心情愉快。'
    },
    yearly: {
      goodYears: '兔年、羊年、猪年',
      badYears: '狗年、龙年',
      advice: '逢兔年运势最佳，适合发展人际关系。'
    }
  },
  '66': {
    name: '坎为水',
    fullName: '坎卦',
    symbol: '☵☵',
    nature: '纯阳',
    element: '水',
    direction: '北',
    season: '冬季',
    number: 6,
    guaCi: '坎：习坎，有孚，维心亨，行有尚。',
    tuanCi: '习坎，重险也。水流而不盈，行险而不失其信。维心亨，乃以刚中也。行有尚，往有功也。天险不可升也，地险山川丘陵也。王公设险以守其国。险之时用大矣哉。',
    xiangCi: '水洊至，习坎。君子以常德行，习教事。',
    personality: {
      strengths: ['深思熟虑', '智慧过人', '坚韧不拔', '洞察力强', '有毅力', '善于谋略'],
      weaknesses: ['过于多疑', '情绪波动', '缺乏安全感', '过于谨慎', '悲观消极'],
      temperament: '内敛深沉，善于思考，有很强的洞察力，但容易多疑和悲观。',
      ideal: '追求安全感和稳定，渴望被理解和信任。'
    },
    career: {
      description: '适合研究、金融、法律、心理等需要深思熟虑的工作。在专业领域容易取得成功。',
      bestJobs: ['研究员', '金融分析师', '律师', '心理咨询师', '侦探', '哲学家'],
      workStyle: '深思熟虑，善于分析，能够发现别人忽略的问题，但需要提高行动力。',
      advice: '发挥分析优势，同时要增加自信，减少疑虑，勇于行动。'
    },
    wealth: {
      description: '财运平稳，正财运稳定，偏财运一般。适合长期投资和稳健理财。',
      luckyDirection: '北',
      luckyNumber: [1, 6],
      luckyColor: ['黑色', '深蓝色', '深灰色'],
      advice: '适合从事金融和研究相关工作，通过专业能力获取财富。'
    },
    love: {
      description: '感情深沉，专一认真，但容易多疑和缺乏安全感。需要学会信任。',
      bestMatch: [3, 4], // 离、震
      worstMatch: [8], // 坤
      advice: '在感情中要学会信任对方，减少猜疑，增加安全感。'
    },
    health: {
      description: '身体素质一般，要注意肾脏、泌尿系统和耳朵的健康。',
      weakParts: ['肾脏', '泌尿系统', '耳朵', '血液'],
      advice: '注意保暖，避免受寒，多喝水，保护肾脏健康。'
    },
    yearly: {
      goodYears: '猴年、鼠年、龙年',
      badYears: '马年、羊年',
      advice: '逢鼠年运势最佳，适合深入研究和学习。'
    }
  },
  '77': {
    name: '艮为山',
    fullName: '艮卦',
    symbol: '☶☶',
    nature: '纯阳',
    element: '土',
    direction: '东北',
    season: '冬春之间',
    number: 7,
    guaCi: '艮其背，不获其身，行其庭，不见其人，无咎。',
    tuanCi: '艮，止也。时止则止，时行则行，动静不失其时，其道光明。艮其止，止其所也。上下敌应，不相与也。是以不获其身，行其庭不见其人，无咎也。',
    xiangCi: '兼山，艮。君子以思不出其位。',
    personality: {
      strengths: ['稳重踏实', '意志坚定', '诚实守信', '有始有终', '可靠稳当', '有耐心'],
      weaknesses: ['固执己见', '缺乏变通', '过于保守', '反应较慢', '不够灵活'],
      temperament: '稳重踏实，做事有始有终，不喜欢冒险，但容易固执。',
      ideal: '追求稳定和安全，喜欢按部就班，有强烈的责任感。'
    },
    career: {
      description: '适合技术、工程、农业、建筑等需要稳定和耐心的工作。在传统行业容易取得成功。',
      bestJobs: ['工程师', '技术员', '建筑师', '会计', '公务员', '农民'],
      workStyle: '踏实认真，有始有终，能够完成高质量的工作，但需要提高灵活性。',
      advice: '发挥稳定优势，同时要学会变通，接受新事物。'
    },
    wealth: {
      description: '财运平稳，正财运稳定，偏财运一般。适合长期积累财富。',
      luckyDirection: '东北',
      luckyNumber: [5, 10],
      luckyColor: ['黄色', '棕色', '咖啡色'],
      advice: '适合从事稳定和传统行业，通过踏实工作获取财富。'
    },
    love: {
      description: '感情专一，忠诚可靠，但缺乏浪漫，需要学会表达爱意。',
      bestMatch: [2, 8], // 兑、坤
      worstMatch: [5], // 巽
      advice: '在感情中要学会表达爱意，增加浪漫和惊喜。'
    },
    health: {
      description: '身体素质较好，但要注意背部、关节和脾胃的健康。',
      weakParts: ['背部', '关节', '脾胃', '手指'],
      advice: '注意保暖，避免受寒，多做伸展运动，保护关节健康。'
    },
    yearly: {
      goodYears: '狗年、牛年、龙年',
      badYears: '猴年、蛇年',
      advice: '逢狗年运势最佳，适合稳定发展。'
    }
  },
  '88': {
    name: '坤为地',
    fullName: '坤卦',
    symbol: '☷☷',
    nature: '纯阴',
    element: '土',
    direction: '西南',
    season: '夏秋之间',
    number: 8,
    guaCi: '坤：元亨，利牝马之贞。君子有攸往，先迷后得主。利西南得朋，东北丧朋。安贞吉。',
    tuanCi: '至哉坤元，万物资生，乃顺承天。坤厚载物，德合无疆。含弘光大，品物咸亨。牝马地类，行地无疆，柔顺利贞。君子攸行，先迷失道，后顺得常。西南得朋，乃与类行。东北丧朋，乃终有庆。安贞之吉，应地无疆。',
    xiangCi: '地势坤，君子以厚德载物。',
    personality: {
      strengths: ['温柔贤淑', '包容大度', '勤劳朴实', '任劳任怨', '有耐心', '善于照顾人'],
      weaknesses: ['过于依赖', '缺乏自信', '容易受骗', '过于软弱', '缺乏主见'],
      temperament: '温柔贤淑，善于照顾人，有很强的包容心，但容易缺乏自信。',
      ideal: '追求和谐稳定的生活，喜欢照顾他人，有强烈的责任感。'
    },
    career: {
      description: '适合服务、护理、教育、农业等需要耐心和细心的工作。在服务行业容易取得成功。',
      bestJobs: ['护士', '教师', '社工', '保姆', '农民', '服务员'],
      workStyle: '认真负责，任劳任怨，能够照顾好每一个人，但需要提高自信。',
      advice: '发挥细心优势，同时要增加自信，勇于表达自己的想法。'
    },
    wealth: {
      description: '财运平稳，正财运稳定，偏财运一般。适合稳定积累财富。',
      luckyDirection: '西南',
      luckyNumber: [5, 10],
      luckyColor: ['黄色', '米色', '浅棕色'],
      advice: '适合从事服务和教育相关工作，通过细心工作获取财富。'
    },
    love: {
      description: '感情专一，温柔体贴，但容易过于依赖对方，需要保持独立。',
      bestMatch: [1, 7], // 乾、艮
      worstMatch: [6], // 坎
      advice: '在感情中要保持独立性，不要过于依赖对方。'
    },
    health: {
      description: '身体素质一般，要注意脾胃、消化系统和腹部的健康。',
      weakParts: ['脾胃', '消化系统', '腹部', '肌肉'],
      advice: '注意饮食规律，避免暴饮暴食，多吃易消化的食物，保持心情愉快。'
    },
    yearly: {
      goodYears: '牛年、龙年、鸡年',
      badYears: '鼠年、虎年',
      advice: '逢牛年运势最佳，适合稳定发展和积累。'
    }
  }
};

// 天干详细数据
const TIAN_GAN_DETAIL = {
  '甲': {
    element: '木',
    nature: '阳木',
    direction: '东',
    season: '春',
    color: '绿色',
    number: [3, 8],
    body: '头、胆',
    personality: '刚正不阿，有领导才能，但有时过于固执。',
    career: '适合领导、管理、教育等岗位。',
    health: '注意肝胆、头部健康。'
  },
  '乙': {
    element: '木',
    nature: '阴木',
    direction: '东',
    season: '春',
    color: '绿色',
    number: [3, 8],
    body: '颈、肝',
    personality: '温和谦逊，善于变通，但有时优柔寡断。',
    career: '适合文职、服务、艺术等岗位。',
    health: '注意肝胆、颈部健康。'
  },
  '丙': {
    element: '火',
    nature: '阳火',
    direction: '南',
    season: '夏',
    color: '红色',
    number: [2, 7],
    body: '肩、小肠',
    personality: '热情开朗，有感染力，但有时急躁冲动。',
    career: '适合演艺、销售、公关等岗位。',
    health: '注意心脏、小肠健康。'
  },
  '丁': {
    element: '火',
    nature: '阴火',
    direction: '南',
    season: '夏',
    color: '红色',
    number: [2, 7],
    body: '心胸、心脏',
    personality: '聪明细腻，有创造力，但有时情绪化。',
    career: '适合艺术、设计、文化等岗位。',
    health: '注意心脏、血液循环健康。'
  },
  '戊': {
    element: '土',
    nature: '阳土',
    direction: '中',
    season: '四季',
    color: '黄色',
    number: [5, 10],
    body: '胃、肋骨',
    personality: '稳重踏实，诚实守信，但有时固执保守。',
    career: '适合房地产、建筑、农业等岗位。',
    health: '注意脾胃、消化系统健康。'
  },
  '己': {
    element: '土',
    nature: '阴土',
    direction: '中',
    season: '四季',
    color: '黄色',
    number: [5, 10],
    body: '脾、腹部',
    personality: '温柔包容，善于照顾人，但有时缺乏主见。',
    career: '适合服务、护理、教育等岗位。',
    health: '注意脾胃、腹部健康。'
  },
  '庚': {
    element: '金',
    nature: '阳金',
    direction: '西',
    season: '秋',
    color: '白色',
    number: [4, 9],
    body: '大肠、脐',
    personality: '果断坚决，有魄力，但有时过于强硬。',
    career: '适合金融、法律、军警等岗位。',
    health: '注意呼吸系统、大肠健康。'
  },
  '辛': {
    element: '金',
    nature: '阴金',
    direction: '西',
    season: '秋',
    color: '白色',
    number: [4, 9],
    body: '肺、胸',
    personality: '精致细腻，有品味，但有时过于挑剔。',
    career: '适合金融、珠宝、时尚等岗位。',
    health: '注意呼吸系统、肺部健康。'
  },
  '壬': {
    element: '水',
    nature: '阳水',
    direction: '北',
    season: '冬',
    color: '黑色',
    number: [1, 6],
    body: '膀胱、胫',
    personality: '智慧过人，有谋略，但有时过于多疑。',
    career: '适合研究、金融、法律等岗位。',
    health: '注意泌尿系统、膀胱健康。'
  },
  '癸': {
    element: '水',
    nature: '阴水',
    direction: '北',
    season: '冬',
    color: '黑色',
    number: [1, 6],
    body: '肾、足',
    personality: '温柔细腻，有洞察力，但有时情绪化。',
    career: '适合心理、艺术、服务等岗位。',
    health: '注意肾脏、泌尿系统健康。'
  }
};

// 地支详细数据
const DI_ZHI_DETAIL = {
  '子': {
    element: '水',
    nature: '阳水',
    direction: '北',
    season: '冬',
    time: '23:00-01:00',
    month: 11,
    animal: '鼠',
    color: '黑色',
    number: [1, 6],
    body: '肾、耳',
    personality: '聪明机智，善于交际，但有时过于精明。',
    career: '适合商业、金融、研究等岗位。',
    health: '注意肾脏、耳朵健康。'
  },
  '丑': {
    element: '土',
    nature: '阴土',
    direction: '东北',
    season: '冬',
    time: '01:00-03:00',
    month: 12,
    animal: '牛',
    color: '黄色',
    number: [5, 10],
    body: '脾、腹',
    personality: '勤劳踏实，诚实守信，但有时固执保守。',
    career: '适合农业、建筑、服务等岗位。',
    health: '注意脾胃、腹部健康。'
  },
  '寅': {
    element: '木',
    nature: '阳木',
    direction: '东北',
    season: '春',
    time: '03:00-05:00',
    month: 1,
    animal: '虎',
    color: '绿色',
    number: [3, 8],
    body: '胆、手',
    personality: '勇敢果断，有领导才能，但有时过于冲动。',
    career: '适合管理、军警、运动等岗位。',
    health: '注意肝胆、手部健康。'
  },
  '卯': {
    element: '木',
    nature: '阴木',
    direction: '东',
    season: '春',
    time: '05:00-07:00',
    month: 2,
    animal: '兔',
    color: '绿色',
    number: [3, 8],
    body: '肝、指',
    personality: '温和谦逊，善于变通，但有时优柔寡断。',
    career: '适合文职、服务、艺术等岗位。',
    health: '注意肝胆、手指健康。'
  },
  '辰': {
    element: '土',
    nature: '阳土',
    direction: '东南',
    season: '春',
    time: '07:00-09:00',
    month: 3,
    animal: '龙',
    color: '黄色',
    number: [5, 10],
    body: '胃、肩',
    personality: '刚正不阿，有领导才能，但有时过于固执。',
    career: '适合管理、政治、企业等岗位。',
    health: '注意脾胃、肩部健康。'
  },
  '巳': {
    element: '火',
    nature: '阴火',
    direction: '东南',
    season: '夏',
    time: '09:00-11:00',
    month: 4,
    animal: '蛇',
    color: '红色',
    number: [2, 7],
    body: '心、面',
    personality: '聪明细腻，有创造力，但有时情绪化。',
    career: '适合艺术、设计、文化等岗位。',
    health: '注意心脏、面部健康。'
  },
  '午': {
    element: '火',
    nature: '阳火',
    direction: '南',
    season: '夏',
    time: '11:00-13:00',
    month: 5,
    animal: '马',
    color: '红色',
    number: [2, 7],
    body: '小肠、眼',
    personality: '热情开朗，有感染力，但有时急躁冲动。',
    career: '适合演艺、销售、公关等岗位。',
    health: '注意心脏、眼睛健康。'
  },
  '未': {
    element: '土',
    nature: '阴土',
    direction: '西南',
    season: '夏',
    time: '13:00-15:00',
    month: 6,
    animal: '羊',
    color: '黄色',
    number: [5, 10],
    body: '脾、腹',
    personality: '温柔包容，善于照顾人，但有时缺乏主见。',
    career: '适合服务、护理、教育等岗位。',
    health: '注意脾胃、腹部健康。'
  },
  '申': {
    element: '金',
    nature: '阳金',
    direction: '西南',
    season: '秋',
    time: '15:00-17:00',
    month: 7,
    animal: '猴',
    color: '白色',
    number: [4, 9],
    body: '大肠、筋',
    personality: '聪明机智，善于变通，但有时过于精明。',
    career: '适合商业、金融、技术等岗位。',
    health: '注意呼吸系统、大肠健康。'
  },
  '酉': {
    element: '金',
    nature: '阴金',
    direction: '西',
    season: '秋',
    time: '17:00-19:00',
    month: 8,
    animal: '鸡',
    color: '白色',
    number: [4, 9],
    body: '肺、血',
    personality: '精致细腻，有品味，但有时过于挑剔。',
    career: '适合金融、珠宝、时尚等岗位。',
    health: '注意呼吸系统、肺部健康。'
  },
  '戌': {
    element: '土',
    nature: '阳土',
    direction: '西北',
    season: '秋',
    time: '19:00-21:00',
    month: 9,
    animal: '狗',
    color: '黄色',
    number: [5, 10],
    body: '胃、命门',
    personality: '忠诚可靠，诚实守信，但有时固执保守。',
    career: '适合服务、技术、管理等岗位。',
    health: '注意脾胃、命门健康。'
  },
  '亥': {
    element: '水',
    nature: '阴水',
    direction: '西北',
    season: '冬',
    time: '21:00-23:00',
    month: 10,
    animal: '猪',
    color: '黑色',
    number: [1, 6],
    body: '肾、头',
    personality: '温柔细腻，有洞察力，但有时情绪化。',
    career: '适合心理、艺术、服务等岗位。',
    health: '注意肾脏、头部健康。'
  }
};

// 五行相生相克关系
const WUXING_RELATIONS = {
  '金': { sheng: '水', ke: '木', shengBy: '土', keBy: '火' },
  '木': { sheng: '火', ke: '土', shengBy: '水', keBy: '金' },
  '水': { sheng: '木', ke: '火', shengBy: '金', keBy: '土' },
  '火': { sheng: '土', ke: '金', shengBy: '木', keBy: '水' },
  '土': { sheng: '金', ke: '水', shengBy: '火', keBy: '木' }
};

// 五行方位颜色数字
const WUXING_PROPERTIES = {
  '金': {
    direction: '西',
    color: ['白色', '银色', '金色'],
    number: [4, 9],
    season: '秋',
    taste: '辛',
    organ: '肺、大肠',
    emotion: '悲',
    shape: '圆形'
  },
  '木': {
    direction: '东',
    color: ['绿色', '青色'],
    number: [3, 8],
    season: '春',
    taste: '酸',
    organ: '肝、胆',
    emotion: '怒',
    shape: '长形'
  },
  '水': {
    direction: '北',
    color: ['黑色', '深蓝色'],
    number: [1, 6],
    season: '冬',
    taste: '咸',
    organ: '肾、膀胱',
    emotion: '恐',
    shape: '波浪形'
  },
  '火': {
    direction: '南',
    color: ['红色', '紫色', '橙色'],
    number: [2, 7],
    season: '夏',
    taste: '苦',
    organ: '心、小肠',
    emotion: '喜',
    shape: '尖形'
  },
  '土': {
    direction: '中',
    color: ['黄色', '棕色', '咖啡色'],
    number: [5, 10],
    season: '四季',
    taste: '甘',
    organ: '脾、胃',
    emotion: '思',
    shape: '方形'
  }
};

// 大运数据
const DA_YUN = {
  '阳男阴女': ['顺行', '逆行'],
  '阴男阳女': ['逆行', '顺行']
};

// 纳音五行
const NA_YIN = {
  '甲子': '海中金', '乙丑': '海中金',
  '丙寅': '炉中火', '丁卯': '炉中火',
  '戊辰': '大林木', '己巳': '大林木',
  '庚午': '路旁土', '辛未': '路旁土',
  '壬申': '剑锋金', '癸酉': '剑锋金',
  '甲戌': '山头火', '乙亥': '山头火',
  '丙子': '涧下水', '丁丑': '涧下水',
  '戊寅': '城头土', '己卯': '城头土',
  '庚辰': '白蜡金', '辛巳': '白蜡金',
  '壬午': '杨柳木', '癸未': '杨柳木',
  '甲申': '泉中水', '乙酉': '泉中水',
  '丙戌': '屋上土', '丁亥': '屋上土',
  '戊子': '霹雳火', '己丑': '霹雳火',
  '庚寅': '松柏木', '辛卯': '松柏木',
  '壬辰': '长流水', '癸巳': '长流水',
  '甲午': '砂中金', '乙未': '砂中金',
  '丙申': '山下火', '丁酉': '山下火',
  '戊戌': '平地木', '己亥': '平地木',
  '庚子': '壁上土', '辛丑': '壁上土',
  '壬寅': '金箔金', '癸卯': '金箔金',
  '甲辰': '覆灯火', '乙巳': '覆灯火',
  '丙午': '天河水', '丁未': '天河水',
  '戊申': '大驿土', '己酉': '大驿土',
  '庚戌': '钗钏金', '辛亥': '钗钏金',
  '壬子': '桑柘木', '癸丑': '桑柘木',
  '甲寅': '大溪水', '乙卯': '大溪水',
  '丙辰': '沙中土', '丁巳': '沙中土',
  '戊午': '天上火', '己未': '天上火',
  '庚申': '石榴木', '辛酉': '石榴木',
  '壬戌': '大海水', '癸亥': '大海水'
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    GUA_64_DETAIL,
    TIAN_GAN_DETAIL,
    DI_ZHI_DETAIL,
    WUXING_RELATIONS,
    WUXING_PROPERTIES,
    NA_YIN
  };
}
