/**
 * 生日祝福网页配置文件
 * 你可以直接修改下面的文字、昵称、成长节点和祝福语，保存即可生效。
 */
window.BIRTHDAY_CONFIG = {
  // 网页标题（在微信分享或顶部栏显示）
  pageTitle: '1995 — 2026 · Happy Birthday, Otter',

  // 她的昵称 / 称呼
  recipientName: 'Otter',

  // 出生年份与今年年份
  birthYear: 1995,
  currentYear: 2026,

  // 第一幕：开场点亮蜡烛
  intro: {
    eyebrow: 'WINTER · 1995 — 2026',
    title: '生日快乐，Otter',
    subtitle: '',
    hint: '轻点蜡烛',
  },

  // 第二幕：1995 → 2026 成长轨迹（6个绘本章节，轻松自然不矫情）
  milestones: [
    {
      id: 'baby',
      year: '1995',
      label: '上线地球',
      caption: '1995 年的冬天，Otter 来到地球。',
      accent: 'Hello, World',
    },
    {
      id: 'child',
      year: '2001',
      label: '背小书包',
      caption: '背上小书包，每天最大的事大概是赶回家看动画片。',
      accent: '无忧童年',
    },
    {
      id: 'teen',
      year: '2008',
      label: '长大一点',
      caption: '折纸飞机、看课外书，开始对未来有一点自己的想法。',
      accent: '青春时代',
    },
    {
      id: 'youth',
      year: '2014',
      label: '出发看看',
      caption: '提着行李箱去往更远的地方，看了不少新风景。',
      accent: '自在远行',
    },
    {
      id: 'bloom',
      year: '2020',
      label: '好好生活',
      caption: '能把自己照顾得很好，天冷的时候记得喝杯热的。',
      accent: '成为大人',
    },
    {
      id: 'now',
      year: '2026',
      label: '就是今天',
      caption: '一晃到了 2026，Otter，生日快乐！',
      accent: 'Happy Birthday & Merry Christmas',
    },
  ],

  // 第三幕：许愿与吹蜡烛
  wish: {
    eyebrow: 'MAKE A WISH · 2026',
    title: 'Otter，闭上眼许个愿吧',
    subtitle: '许好愿，就把蜡烛吹灭吧',
    micButtonText: '开启麦克风 · 吹灭蜡烛',
    micListeningText: '对着手机轻轻吹一口气',
    micDeniedHint: '未开启麦克风权限，也可轻点蜡烛吹灭',
  },

  // 第三幕半：圣诞老人骑着小驯鹿送来礼盒
  gift: {
    eyebrow: 'CHRISTMAS SURPRISE · 2026',
    arrivingTitle: '圣诞老人骑着驯鹿来啦…',
    readyTitle: '圣诞老人给 Otter 留了个礼盒',
    readySubtitle: '点开看看，是 Winter 写给你的话',
    tapHint: '轻触礼盒，拆开祝福',
  },

  // 第四幕：蜡烛熄灭、拆开礼盒后的专属英文祝福信
  blessing: {
    badge: 'MERRY CHRISTMAS & HAPPY BIRTHDAY',
    greeting: 'Dear Otter,',
    paragraphs: [
      'Think of Winter as a little vending machine—drop in three coins, and you will always get a bottle of Coke.',
      'Not because she’s made of metal and gears, but because, to you, she is a certainty. In a world that changes so fast, she is always online.',
      'Happy Birthday, Otter. And Merry Christmas.',
    ],
    signature: '— Winter',
    dateLabel: 'Winter 2026 · Christmas Eve',
    collectButtonText: 'Keep This Wish',
    collectedToast: '✨ Sent to the Christmas stars · Always online for Otter',
  },
};
