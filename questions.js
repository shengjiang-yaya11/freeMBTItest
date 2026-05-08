// MBTI测试题目数据
// 题目分为四个维度：E/I（外向/内向）、S/N（感觉/直觉）、T/F（思考/情感）、J/P（判断/知觉）
// 支持不同题量：28题、50题、93题

// 完整题目库
const allQuestions = [
    // -------------------------- 28题版本（基础版） --------------------------
    // E/I维度（外向/内向）
    {
        id: 1,
        dimension: 'EI',
        text: '当你要外出一整天，你会：',
        options: {
            A: { text: '计划要做什么和什么时候做', value: 'I' },
            B: { text: '说去就去', value: 'E' }
        }
    },
    {
        id: 2,
        dimension: 'EI',
        text: '你是否：',
        options: {
            A: { text: '容易让人了解', value: 'E' },
            B: { text: '难以让人了解', value: 'I' }
        }
    },
    {
        id: 3,
        dimension: 'EI',
        text: '你认为自己是一个：',
        options: {
            A: { text: '较为随兴所至的人', value: 'E' },
            B: { text: '较为有条理的人', value: 'I' }
        }
    },
    {
        id: 4,
        dimension: 'EI',
        text: '当你参加社交聚会时，你会：',
        options: {
            A: { text: '在夜色很深时，一旦你开始投入，也许就是最晚离开的那一个', value: 'E' },
            B: { text: '在夜晚刚开始的时候，我就疲倦了并且想回家', value: 'I' }
        }
    },
    {
        id: 5,
        dimension: 'EI',
        text: '你倾向于：',
        options: {
            A: { text: '与少数人建立深厚的关系', value: 'I' },
            B: { text: '与许多人保持广泛的关系', value: 'E' }
        }
    },
    {
        id: 6,
        dimension: 'EI',
        text: '当你遇到新朋友时，你会：',
        options: {
            A: { text: '说话的时间与聆听的时间相当', value: 'E' },
            B: { text: '聆听的时间会比说话的时间多', value: 'I' }
        }
    },
    {
        id: 7,
        dimension: 'EI',
        text: '你认为别人一般：',
        options: {
            A: { text: '要花很长的时间才认识你', value: 'I' },
            B: { text: '用很短的时间便认识你', value: 'E' }
        }
    },

    // S/N维度（感觉/直觉）
    {
        id: 8,
        dimension: 'SN',
        text: '你倾向从何处得到力量：',
        options: {
            A: { text: '别人', value: 'S' },
            B: { text: '自己的想法', value: 'N' }
        }
    },
    {
        id: 9,
        dimension: 'SN',
        text: '你通常：',
        options: {
            A: { text: '偏向于去想像一大堆关于即将来临的约会的事情', value: 'N' },
            B: { text: '偏向于拘谨地想像即将来临的约会，只期待让它自然地发生', value: 'S' }
        }
    },
    {
        id: 10,
        dimension: 'SN',
        text: '你倾向如此做决定：',
        options: {
            A: { text: '首先依你的心意，然后依你的逻辑', value: 'N' },
            B: { text: '首先依你的逻辑，然后依你的心意', value: 'S' }
        }
    },
    {
        id: 11,
        dimension: 'SN',
        text: '你倾向比较能够察觉到：',
        options: {
            A: { text: '当人们不合逻辑时', value: 'S' },
            B: { text: '当人们需要情感上的支持时', value: 'N' }
        }
    },
    {
        id: 12,
        dimension: 'SN',
        text: '当与某人分手时：',
        options: {
            A: { text: '你通常让自己的情绪深陷其中，很难抽身出来', value: 'N' },
            B: { text: '虽然你觉得受伤，但一旦下定决心，你会直截了当地将过去恋人的影子甩开', value: 'S' }
        }
    },
    {
        id: 13,
        dimension: 'SN',
        text: '当与一个人交往时，你倾向于看重：',
        options: {
            A: { text: '情感上的相容性：表达爱意和对另一半的需求很敏感', value: 'N' },
            B: { text: '智慧上的相容性：沟通重要的想法；客观地讨论和辩论事情', value: 'S' }
        }
    },
    {
        id: 14,
        dimension: 'SN',
        text: '你倾向拥有：',
        options: {
            A: { text: '很多认识的人和很亲密的朋友', value: 'S' },
            B: { text: '一些很亲密的朋友和一些认识的人', value: 'N' }
        }
    },

    // T/F维度（思考/情感）
    {
        id: 15,
        dimension: 'TF',
        text: '你倾向于：',
        options: {
            A: { text: '重视感情多于逻辑', value: 'F' },
            B: { text: '重视逻辑多于感情', value: 'T' }
        }
    },
    {
        id: 16,
        dimension: 'TF',
        text: '当你不同意别人的想法时：',
        options: {
            A: { text: '你尽可能地避免伤害对方的感情；若是会对对方造成伤害，你就不会说', value: 'F' },
            B: { text: '你通常毫无保留地说话，并且对对方直言不讳，因为对的就是对的', value: 'T' }
        }
    },
    {
        id: 17,
        dimension: 'TF',
        text: '你倾向比较能够：',
        options: {
            A: { text: '看到到处都有可能性', value: 'F' },
            B: { text: '看到当下的实际情况', value: 'T' }
        }
    },
    {
        id: 18,
        dimension: 'TF',
        text: '你更愿意被人认为是：',
        options: {
            A: { text: '一个感性的人', value: 'F' },
            B: { text: '一个理性的人', value: 'T' }
        }
    },
    {
        id: 19,
        dimension: 'TF',
        text: '你认为一个好的决策应该是：',
        options: {
            A: { text: '考虑所有人的情感和意见', value: 'F' },
            B: { text: '符合逻辑和客观事实', value: 'T' }
        }
    },
    {
        id: 20,
        dimension: 'TF',
        text: '你会更容易相信：',
        options: {
            A: { text: '你的直觉', value: 'F' },
            B: { text: '你直接的观察和现成的经验', value: 'T' }
        }
    },
    {
        id: 21,
        dimension: 'TF',
        text: '在与朋友交往中，你更看重：',
        options: {
            A: { text: '情感上的支持和理解', value: 'F' },
            B: { text: '智慧上的启发和理性的讨论', value: 'T' }
        }
    },

    // J/P维度（判断/知觉）
    {
        id: 22,
        dimension: 'JP',
        text: '你喜欢：',
        options: {
            A: { text: '事先知道约会的行程：要去哪里、有谁参加、你会在那里多久', value: 'J' },
            B: { text: '让约会自然地发生，不做太多事先的计划', value: 'P' }
        }
    },
    {
        id: 23,
        dimension: 'JP',
        text: '你选择的生活充满着：',
        options: {
            A: { text: '日程表和组织', value: 'J' },
            B: { text: '自然发生和弹性', value: 'P' }
        }
    },
    {
        id: 24,
        dimension: 'JP',
        text: '你是这种人：',
        options: {
            A: { text: '喜欢在一段时间里专心于一件事情直到完成', value: 'J' },
            B: { text: '享受同时进行好几件事情', value: 'P' }
        }
    },
    {
        id: 25,
        dimension: 'JP',
        text: '在大多数情况下，你会选择：',
        options: {
            A: { text: '按计划行事', value: 'J' },
            B: { text: '即兴发挥', value: 'P' }
        }
    },
    {
        id: 26,
        dimension: 'JP',
        text: '你倾向于：',
        options: {
            A: { text: '提前计划好事情', value: 'J' },
            B: { text: '随着事情的发展而调整计划', value: 'P' }
        }
    },
    {
        id: 27,
        dimension: 'JP',
        text: '你更喜欢：',
        options: {
            A: { text: '有组织、有结构的工作环境', value: 'J' },
            B: { text: '灵活、自由的工作环境', value: 'P' }
        }
    },
    {
        id: 28,
        dimension: 'JP',
        text: '当你有一个重要的决定要做时，你会：',
        options: {
            A: { text: '仔细考虑所有可能的选择，然后做出决定', value: 'J' },
            B: { text: '收集一些信息，然后凭直觉做出决定', value: 'P' }
        }
    },

    // -------------------------- 50题版本（进阶版） --------------------------
    // E/I维度（外向/内向）
    {
        id: 29,
        dimension: 'EI',
        text: '在社交场合中，你通常：',
        options: {
            A: { text: '主动与他人交流', value: 'E' },
            B: { text: '等待他人与你交流', value: 'I' }
        }
    },
    {
        id: 30,
        dimension: 'EI',
        text: '你更喜欢：',
        options: {
            A: { text: '参加大型聚会', value: 'E' },
            B: { text: '参加小型聚会或一对一交流', value: 'I' }
        }
    },
    {
        id: 31,
        dimension: 'EI',
        text: '当你有空闲时间时，你通常：',
        options: {
            A: { text: '寻找活动或与人交往', value: 'E' },
            B: { text: '享受独处时光', value: 'I' }
        }
    },
    {
        id: 32,
        dimension: 'EI',
        text: '你倾向于：',
        options: {
            A: { text: '边想边说', value: 'E' },
            B: { text: '先想后说', value: 'I' }
        }
    },
    {
        id: 33,
        dimension: 'EI',
        text: '你认为自己是一个：',
        options: {
            A: { text: '充满活力的人', value: 'E' },
            B: { text: '平静的人', value: 'I' }
        }
    },

    // S/N维度（感觉/直觉）
    {
        id: 34,
        dimension: 'SN',
        text: '你更关注：',
        options: {
            A: { text: '当前的现实情况', value: 'S' },
            B: { text: '未来的可能性', value: 'N' }
        }
    },
    {
        id: 35,
        dimension: 'SN',
        text: '你倾向于：',
        options: {
            A: { text: '相信经验和事实', value: 'S' },
            B: { text: '相信灵感和预感', value: 'N' }
        }
    },
    {
        id: 36,
        dimension: 'SN',
        text: '你更擅长：',
        options: {
            A: { text: '处理具体的细节', value: 'S' },
            B: { text: '看到整体的格局', value: 'N' }
        }
    },
    {
        id: 37,
        dimension: 'SN',
        text: '你更喜欢：',
        options: {
            A: { text: '实际的、可触摸的事物', value: 'S' },
            B: { text: '抽象的、概念性的事物', value: 'N' }
        }
    },
    {
        id: 38,
        dimension: 'SN',
        text: '当学习新事物时，你更喜欢：',
        options: {
            A: { text: '通过实践学习', value: 'S' },
            B: { text: '通过理论学习', value: 'N' }
        }
    },

    // T/F维度（思考/情感）
    {
        id: 39,
        dimension: 'TF',
        text: '当你批评他人时，你倾向于：',
        options: {
            A: { text: '客观地指出问题', value: 'T' },
            B: { text: '考虑对方的感受', value: 'F' }
        }
    },
    {
        id: 40,
        dimension: 'TF',
        text: '你更看重：',
        options: {
            A: { text: '公平和公正', value: 'T' },
            B: { text: '和谐和理解', value: 'F' }
        }
    },
    {
        id: 41,
        dimension: 'TF',
        text: '你倾向于：',
        options: {
            A: { text: '用逻辑分析问题', value: 'T' },
            B: { text: '用情感分析问题', value: 'F' }
        }
    },
    {
        id: 42,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '说实话，即使会伤害他人', value: 'T' },
            B: { text: '说善意的谎言，避免伤害他人', value: 'F' }
        }
    },
    {
        id: 43,
        dimension: 'TF',
        text: '你认为自己是一个：',
        options: {
            A: { text: '理性的人', value: 'T' },
            B: { text: '感性的人', value: 'F' }
        }
    },

    // J/P维度（判断/知觉）
    {
        id: 44,
        dimension: 'JP',
        text: '你更喜欢：',
        options: {
            A: { text: '有计划地做事', value: 'J' },
            B: { text: '灵活地做事', value: 'P' }
        }
    },
    {
        id: 45,
        dimension: 'JP',
        text: '当计划被打乱时，你通常：',
        options: {
            A: { text: '感到不安', value: 'J' },
            B: { text: '感到兴奋，看到新的可能性', value: 'P' }
        }
    },
    {
        id: 46,
        dimension: 'JP',
        text: '你倾向于：',
        options: {
            A: { text: '提前完成任务', value: 'J' },
            B: { text: '在最后期限前完成任务', value: 'P' }
        }
    },
    {
        id: 47,
        dimension: 'JP',
        text: '你更喜欢：',
        options: {
            A: { text: '有明确的规则和结构', value: 'J' },
            B: { text: '有灵活的规则和结构', value: 'P' }
        }
    },
    {
        id: 48,
        dimension: 'JP',
        text: '当你完成一个项目时，你通常：',
        options: {
            A: { text: '立即开始下一个项目', value: 'J' },
            B: { text: '先放松一下，再考虑下一个项目', value: 'P' }
        }
    },
    {
        id: 49,
        dimension: 'JP',
        text: '你更关注：',
        options: {
            A: { text: '完成任务', value: 'J' },
            B: { text: '享受过程', value: 'P' }
        }
    },
    {
        id: 50,
        dimension: 'JP',
        text: '你认为自己是一个：',
        options: {
            A: { text: '有条理的人', value: 'J' },
            B: { text: '随遇而安的人', value: 'P' }
        }
    },

    // -------------------------- 93题版本（专业版） --------------------------
    // E/I维度（外向/内向）
    {
        id: 51,
        dimension: 'EI',
        text: '你通常：',
        options: {
            A: { text: '容易与陌生人建立联系', value: 'E' },
            B: { text: '难以与陌生人建立联系', value: 'I' }
        }
    },
    {
        id: 52,
        dimension: 'EI',
        text: '你更愿意：',
        options: {
            A: { text: '与人合作完成任务', value: 'E' },
            B: { text: '独立完成任务', value: 'I' }
        }
    },
    {
        id: 53,
        dimension: 'EI',
        text: '当你遇到问题时，你通常：',
        options: {
            A: { text: '与他人讨论', value: 'E' },
            B: { text: '独自思考', value: 'I' }
        }
    },
    {
        id: 54,
        dimension: 'EI',
        text: '你更喜欢：',
        options: {
            A: { text: '快节奏的生活', value: 'E' },
            B: { text: '慢节奏的生活', value: 'I' }
        }
    },
    {
        id: 55,
        dimension: 'EI',
        text: '你认为自己是一个：',
        options: {
            A: { text: '外向的人', value: 'E' },
            B: { text: '内向的人', value: 'I' }
        }
    },
    {
        id: 56,
        dimension: 'EI',
        text: '在会议中，你通常：',
        options: {
            A: { text: '积极参与讨论', value: 'E' },
            B: { text: '倾听他人的意见', value: 'I' }
        }
    },
    {
        id: 57,
        dimension: 'EI',
        text: '你更愿意：',
        options: {
            A: { text: '成为关注的焦点', value: 'E' },
            B: { text: '避免成为关注的焦点', value: 'I' }
        }
    },
    {
        id: 58,
        dimension: 'EI',
        text: '你通常：',
        options: {
            A: { text: '充满热情地表达自己', value: 'E' },
            B: { text: '冷静地表达自己', value: 'I' }
        }
    },
    {
        id: 59,
        dimension: 'EI',
        text: '你更喜欢：',
        options: {
            A: { text: '多样化的活动', value: 'E' },
            B: { text: '单一的活动', value: 'I' }
        }
    },
    {
        id: 60,
        dimension: 'EI',
        text: '当你感到压力时，你通常：',
        options: {
            A: { text: '寻求他人的支持', value: 'E' },
            B: { text: '独自应对', value: 'I' }
        }
    },

    // S/N维度（感觉/直觉）
    {
        id: 61,
        dimension: 'SN',
        text: '你更关注：',
        options: {
            A: { text: '具体的事实', value: 'S' },
            B: { text: '抽象的概念', value: 'N' }
        }
    },
    {
        id: 62,
        dimension: 'SN',
        text: '你更擅长：',
        options: {
            A: { text: '记住细节', value: 'S' },
            B: { text: '记住整体', value: 'N' }
        }
    },
    {
        id: 63,
        dimension: 'SN',
        text: '你更喜欢：',
        options: {
            A: { text: '已知的事物', value: 'S' },
            B: { text: '未知的事物', value: 'N' }
        }
    },
    {
        id: 64,
        dimension: 'SN',
        text: '当你解决问题时，你倾向于：',
        options: {
            A: { text: '使用已有的方法', value: 'S' },
            B: { text: '寻找新的方法', value: 'N' }
        }
    },
    {
        id: 65,
        dimension: 'SN',
        text: '你更相信：',
        options: {
            A: { text: '自己的感官', value: 'S' },
            B: { text: '自己的直觉', value: 'N' }
        }
    },
    {
        id: 66,
        dimension: 'SN',
        text: '你更喜欢：',
        options: {
            A: { text: '具体的任务', value: 'S' },
            B: { text: '抽象的任务', value: 'N' }
        }
    },
    {
        id: 67,
        dimension: 'SN',
        text: '你更关注：',
        options: {
            A: { text: '现在', value: 'S' },
            B: { text: '未来', value: 'N' }
        }
    },
    {
        id: 68,
        dimension: 'SN',
        text: '你更擅长：',
        options: {
            A: { text: '处理实际问题', value: 'S' },
            B: { text: '处理理论问题', value: 'N' }
        }
    },
    {
        id: 69,
        dimension: 'SN',
        text: '你更喜欢：',
        options: {
            A: { text: '明确的指示', value: 'S' },
            B: { text: '灵活的指示', value: 'N' }
        }
    },
    {
        id: 70,
        dimension: 'SN',
        text: '你更关注：',
        options: {
            A: { text: '细节', value: 'S' },
            B: { text: '整体', value: 'N' }
        }
    },

    // T/F维度（思考/情感）
    {
        id: 71,
        dimension: 'TF',
        text: '当你做决定时，你更看重：',
        options: {
            A: { text: '逻辑和理性', value: 'T' },
            B: { text: '情感和价值观', value: 'F' }
        }
    },
    {
        id: 72,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '分析问题', value: 'T' },
            B: { text: '理解问题', value: 'F' }
        }
    },
    {
        id: 73,
        dimension: 'TF',
        text: '你更关注：',
        options: {
            A: { text: '原则', value: 'T' },
            B: { text: '人情', value: 'F' }
        }
    },
    {
        id: 74,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '批评他人的观点', value: 'T' },
            B: { text: '支持他人的观点', value: 'F' }
        }
    },
    {
        id: 75,
        dimension: 'TF',
        text: '你更看重：',
        options: {
            A: { text: '效率', value: 'T' },
            B: { text: '和谐', value: 'F' }
        }
    },
    {
        id: 76,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '解决问题', value: 'T' },
            B: { text: '安慰他人', value: 'F' }
        }
    },
    {
        id: 77,
        dimension: 'TF',
        text: '你更关注：',
        options: {
            A: { text: '客观事实', value: 'T' },
            B: { text: '主观感受', value: 'F' }
        }
    },
    {
        id: 78,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '说实话', value: 'T' },
            B: { text: '说好听的话', value: 'F' }
        }
    },
    {
        id: 79,
        dimension: 'TF',
        text: '你更看重：',
        options: {
            A: { text: '公平', value: 'T' },
            B: { text: '仁慈', value: 'F' }
        }
    },
    {
        id: 80,
        dimension: 'TF',
        text: '你更愿意：',
        options: {
            A: { text: '逻辑思考', value: 'T' },
            B: { text: '情感思考', value: 'F' }
        }
    },

    // J/P维度（判断/知觉）
    {
        id: 81,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '提前计划', value: 'J' },
            B: { text: '即兴发挥', value: 'P' }
        }
    },
    {
        id: 82,
        dimension: 'JP',
        text: '你更关注：',
        options: {
            A: { text: '结果', value: 'J' },
            B: { text: '过程', value: 'P' }
        }
    },
    {
        id: 83,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '完成任务后再休息', value: 'J' },
            B: { text: '在任务中间休息', value: 'P' }
        }
    },
    {
        id: 84,
        dimension: 'JP',
        text: '你更看重：',
        options: {
            A: { text: '确定性', value: 'J' },
            B: { text: '灵活性', value: 'P' }
        }
    },
    {
        id: 85,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '有明确的目标', value: 'J' },
            B: { text: '没有明确的目标', value: 'P' }
        }
    },
    {
        id: 86,
        dimension: 'JP',
        text: '你更关注：',
        options: {
            A: { text: '未完成的任务', value: 'J' },
            B: { text: '已完成的任务', value: 'P' }
        }
    },
    {
        id: 87,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '遵循规则', value: 'J' },
            B: { text: '打破规则', value: 'P' }
        }
    },
    {
        id: 88,
        dimension: 'JP',
        text: '你更看重：',
        options: {
            A: { text: '秩序', value: 'J' },
            B: { text: '自由', value: 'P' }
        }
    },
    {
        id: 89,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '做出决定', value: 'J' },
            B: { text: '保持开放', value: 'P' }
        }
    },
    {
        id: 90,
        dimension: 'JP',
        text: '你更关注：',
        options: {
            A: { text: '截止日期', value: 'J' },
            B: { text: '无限可能', value: 'P' }
        }
    },
    {
        id: 91,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '一次只做一件事', value: 'J' },
            B: { text: '同时做几件事', value: 'P' }
        }
    },
    {
        id: 92,
        dimension: 'JP',
        text: '你更看重：',
        options: {
            A: { text: '结构', value: 'J' },
            B: { text: '即兴', value: 'P' }
        }
    },
    {
        id: 93,
        dimension: 'JP',
        text: '你更愿意：',
        options: {
            A: { text: '提前准备', value: 'J' },
            B: { text: '临时准备', value: 'P' }
        }
    }
];

// 根据选择的测试长度返回相应数量的题目
function getQuestionsByLength(length) {
    switch (length) {
        case 28:
            return allQuestions.slice(0, 28);
        case 50:
            return allQuestions.slice(0, 50);
        case 93:
            return allQuestions;
        default:
            return allQuestions.slice(0, 28); // 默认返回28题
    }
}

// 导出函数（如果使用模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { allQuestions, getQuestionsByLength };
}
