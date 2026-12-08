// Default copy per app type and language. Field shape is what film.js reads.
// Reviews are marked as samples on purpose: they must be replaced with real ones before publishing.

const BASE = {
  zh: {
    tagline: 'PLAN · TRACK · GROW',
    words: [
      { word: 'PLAN', sub: '想做的事，三十秒排好' },
      { word: 'TRACK', sub: '打個勾就記下' },
      { word: 'SHARE', sub: '跟朋友互相打氣' },
      { word: 'GROW', sub: '比昨天更好一點' },
    ],
    features: [
      { tag: 'PLAN — 計畫', l1: 'YOUR DAY,', l2: 'SORTED.', sub: '早上三十秒，排好今天。', chips: ['提醒', '重複', '優先順序'] },
      { tag: 'TRACK — 追蹤', l1: 'EVERY STREAK,', l2: 'COUNTED.', sub: '連續幾天，一眼就看到。', chips: ['連續天數', '週報', '桌面小工具'] },
      { tag: 'FRIENDS — 朋友', l1: 'BETTER', l2: 'TOGETHER.', sub: '找朋友一起，比較不會放棄。', chips: ['好友動態', '加油', '挑戰'] },
    ],
    dataTitle: 'ONE APP. EVERY DAY.',
    dataSub: '計畫 · 追蹤 · 週報 · 朋友 · 挑戰',
    cards: [
      { label: '完成率 · 12 週', value: '+38', unit: '%', caption: '52% → 90%' },
      { label: '每週目標', caption: '連續達標', value: '6 週' },
      { label: '新紀錄', value: '42', unit: '天', caption: '最長連續', badge: 'BEST', delta: '+5 天' },
      { label: '本週', value: '5', unit: '天' },
      { label: '朋友', line1: '一起', line2: '變更好。', value: '+12' },
      { label: '習慣日曆', value: '28', unit: '天', caption: '做到的每一天都在這裡' },
    ],
    rating: '4.9',
    ratingSub: '來自 2,000+ 則評價（範例）',
    reviews: [
      { quote: '用了兩個月，第一次連續打卡超過 30 天。', name: '範例評價 · 小安' },
      { quote: '介面很乾淨，打開就知道今天要做什麼。', name: '範例評價 · Ken' },
      { quote: '跟朋友一起用，誰偷懶一眼就看到。', name: '範例評價 · 美琪' },
      { quote: '週報做得很好看，會想截圖分享。', name: '範例評價 · Leo' },
    ],
    tiles: [
      { title: '每日提醒', sub: '準時提醒你今天該做的事' },
      { title: '連續天數', sub: '快斷掉之前會先提醒你' },
      { title: '週報', sub: '每週日自動整理成果' },
      { title: '好友動態', sub: '看朋友今天做了什麼' },
      { title: '桌面小工具', sub: '不用打開也看得到進度' },
      { title: '資料匯出', sub: '隨時帶走你的紀錄' },
    ],
    lineCap: 'EVERY DAY COUNTS.',
    line1: '每一天，都',
    line2: '算數。',
    slogan: '排好今天、記下進度、跟朋友一起。',
    url: 'NOVA.APP',
    badge1: 'App Store',
    badge2: 'Google Play',
    qrCaption: '掃描下載',
    recruit: '封測招募中',
    recruitSub: 'iPhone · TestFlight',
  },
  en: {
    tagline: 'PLAN · TRACK · GROW',
    words: [
      { word: 'PLAN', sub: 'Your day, sorted in thirty seconds' },
      { word: 'TRACK', sub: 'One tap and it’s logged' },
      { word: 'SHARE', sub: 'Cheer each other on' },
      { word: 'GROW', sub: 'A little better than yesterday' },
    ],
    features: [
      { tag: 'PLAN', l1: 'YOUR DAY,', l2: 'SORTED.', sub: 'Thirty seconds each morning. Done.', chips: ['Reminders', 'Repeats', 'Priorities'] },
      { tag: 'TRACK', l1: 'EVERY STREAK,', l2: 'COUNTED.', sub: 'See how far you’ve come at a glance.', chips: ['Streaks', 'Weekly report', 'Widgets'] },
      { tag: 'FRIENDS', l1: 'BETTER', l2: 'TOGETHER.', sub: 'Do it with friends. Quit less.', chips: ['Friend feed', 'Cheers', 'Challenges'] },
    ],
    dataTitle: 'ONE APP. EVERY DAY.',
    dataSub: 'Plans · Streaks · Reports · Friends · Challenges',
    cards: [
      { label: 'Completion · 12 wks', value: '+38', unit: '%', caption: '52% → 90%' },
      { label: 'Weekly goal', caption: 'Streak', value: '6 wks' },
      { label: 'New best', value: '42', unit: 'days', caption: 'Longest streak', badge: 'BEST', delta: '+5 days' },
      { label: 'This week', value: '5', unit: 'days' },
      { label: 'Friends', line1: 'Better,', line2: 'together.', value: '+12' },
      { label: 'Habit calendar', value: '28', unit: 'days', caption: 'Every day you showed up' },
    ],
    rating: '4.9',
    ratingSub: 'From 2,000+ reviews (sample)',
    reviews: [
      { quote: 'Two months in and my first 30-day streak ever.', name: 'Sample review · Ann' },
      { quote: 'So clean. I open it and know what today looks like.', name: 'Sample review · Ken' },
      { quote: 'Using it with friends keeps me honest.', name: 'Sample review · Maya' },
      { quote: 'The weekly report is pretty enough to share.', name: 'Sample review · Leo' },
    ],
    tiles: [
      { title: 'Daily reminders', sub: 'A nudge at the right time' },
      { title: 'Streaks', sub: 'A heads-up before one breaks' },
      { title: 'Weekly report', sub: 'Your week, summed up on Sunday' },
      { title: 'Friend feed', sub: 'See what friends got done' },
      { title: 'Widgets', sub: 'Progress without opening the app' },
      { title: 'Export', sub: 'Your data goes where you go' },
    ],
    lineCap: 'SHOW UP. IT ADDS UP.',
    line1: 'EVERY DAY',
    line2: 'COUNTS.',
    slogan: 'Plan the day. Track the streak. Bring a friend.',
    url: 'NOVA.APP',
    badge1: 'App Store',
    badge2: 'Google Play',
    qrCaption: 'Scan to download',
    recruit: 'BETA NOW OPEN',
    recruitSub: 'iPhone · TestFlight',
  },
};

const TYPES = {
  habit: { zh: {}, en: {} },
  ai: {
    zh: {
      tagline: 'ASK · CREATE · DONE',
      words: [{ word: 'ASK', sub: '想到什麼就問' }, { word: 'WRITE', sub: '草稿三秒就好' }, { word: 'SUM UP', sub: '長文一鍵整理重點' }, { word: 'DONE', sub: '剩下的時間是你的' }],
      features: [
        { tag: 'CHAT — 對話', l1: 'JUST ASK,', l2: 'GET IT.', sub: '用說的就好，它聽得懂。', chips: ['語音輸入', '上傳檔案', '記得上下文'] },
        { tag: 'WRITE — 寫作', l1: 'FIRST DRAFT,', l2: 'IN SECONDS.', sub: '信件、貼文、企劃，先給你一版。', chips: ['改語氣', '縮短', '翻譯'] },
        { tag: 'SUMMARY — 整理', l1: 'LONG READ,', l2: 'THREE POINTS.', sub: '會議、文章、影片，重點一次看。', chips: ['會議紀錄', '網頁摘要', '待辦清單'] },
      ],
      dataTitle: 'WORK, BUT FASTER.', dataSub: '對話 · 寫作 · 整理 · 翻譯 · 檔案',
      cards: [
        { label: '對話', i1: '幫我把會議紀錄整理成三點', i2: '好的：1. 週一交初稿 2. 預算再砍一成 3. 週三再開會', i3: '再幫我寫一封給客戶的信', i4: '沒問題，這是草稿：感謝您昨天撥空…', caption: '平均 3 秒回覆' },
        { label: '每週使用 · 12 週', value: '+64', unit: '%', caption: '越用越順手' },
        { label: '省下時間', value: '9.5', unit: '小時', caption: '這週', badge: 'SMART', delta: '+2 小時' },
        { label: '每日提問', value: '38', unit: '次' },
        { label: '今日額度', value: '65%', caption: '還能問 35 次', delta: '明天重置' },
        { label: '回答滿意度', value: '4.9', caption: '10,000+ 則評價' },
      ],
      reviews: [
        { quote: '寫信從半小時變三分鐘。', name: '範例評價 · 小安' }, { quote: '會議紀錄終於不用熬夜整理。', name: '範例評價 · Ken' },
        { quote: '翻譯很自然，客戶看不出來。', name: '範例評價 · 美琪' }, { quote: '問什麼都答得出重點。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '自然對話', sub: '用說的就好' }, { title: '三秒草稿', sub: '信件貼文企劃都行' }, { title: '重點整理', sub: '長文變三點' },
        { title: '翻譯', sub: '語氣自然不生硬' }, { title: '讀檔案', sub: 'PDF 表格直接問' }, { title: '記得上下文', sub: '不用每次重講' },
      ],
      lineCap: 'LESS TYPING. MORE DOING.', line1: '少打一點字，', line2: '多做一點事。',
      slogan: '問它、讓它寫、讓它整理。',
    },
    en: {
      tagline: 'ASK · CREATE · DONE',
      words: [{ word: 'ASK', sub: 'Anything, any time' }, { word: 'WRITE', sub: 'A draft in seconds' }, { word: 'SUM UP', sub: 'Long reads, three points' }, { word: 'DONE', sub: 'The rest of the day is yours' }],
      features: [
        { tag: 'CHAT', l1: 'JUST ASK,', l2: 'GET IT.', sub: 'Talk like you talk. It gets it.', chips: ['Voice', 'Files', 'Remembers context'] },
        { tag: 'WRITE', l1: 'FIRST DRAFT,', l2: 'IN SECONDS.', sub: 'Emails, posts, plans. A first pass, fast.', chips: ['Tone', 'Shorten', 'Translate'] },
        { tag: 'SUMMARY', l1: 'LONG READ,', l2: 'THREE POINTS.', sub: 'Meetings, articles, videos, distilled.', chips: ['Meeting notes', 'Web pages', 'To-dos'] },
      ],
      dataTitle: 'WORK, BUT FASTER.', dataSub: 'Chat · Write · Summarise · Translate · Files',
      cards: [
        { label: 'Chat', i1: 'Turn these meeting notes into three points', i2: 'Sure: 1. Draft by Monday 2. Cut budget 10% 3. Meet again Wednesday', i3: 'Now write the client an email', i4: 'Here’s a draft: Thanks for your time yesterday…', caption: '3-second average reply' },
        { label: 'Weekly use · 12 wks', value: '+64', unit: '%', caption: 'Smoother every week' },
        { label: 'Time saved', value: '9.5', unit: 'hrs', caption: 'This week', badge: 'SMART', delta: '+2 hrs' },
        { label: 'Questions a day', value: '38', unit: '' },
        { label: 'Today’s quota', value: '65%', caption: '35 questions left', delta: 'Resets tomorrow' },
        { label: 'Answer rating', value: '4.9', caption: '10,000+ reviews' },
      ],
      reviews: [
        { quote: 'Emails went from 30 minutes to 3.', name: 'Sample review · Ann' }, { quote: 'No more late nights on meeting notes.', name: 'Sample review · Ken' },
        { quote: 'Translations read like a native wrote them.', name: 'Sample review · Maya' }, { quote: 'Always gets to the point.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Natural chat', sub: 'Just talk' }, { title: 'Instant drafts', sub: 'Emails, posts, plans' }, { title: 'Summaries', sub: 'Long reads in three points' },
        { title: 'Translation', sub: 'Sounds natural' }, { title: 'Files', sub: 'Ask your PDFs' }, { title: 'Memory', sub: 'Never repeat yourself' },
      ],
      lineCap: 'LESS TYPING. MORE DOING.', line1: 'LESS TYPING,', line2: 'MORE DOING.',
      slogan: 'Ask it. Let it write. Let it sum up.',
    },
  },
  education: {
    zh: {
      tagline: 'LEARN · PRACTICE · MASTER',
      words: [{ word: 'LEARN', sub: '每天五分鐘就好' }, { word: 'PLAY', sub: '像遊戲一樣闖關' }, { word: 'REVIEW', sub: '快忘記時剛好複習' }, { word: 'MASTER', sub: '真的記住了' }],
      features: [
        { tag: 'LESSONS — 課程', l1: 'FIVE MINUTES,', l2: 'EVERY DAY.', sub: '一小段一小段，通勤就能學。', chips: ['短課程', '發音', '離線'] },
        { tag: 'QUIZ — 測驗', l1: 'LEARN IT,', l2: 'PROVE IT.', sub: '馬上考一下，錯的會再出現。', chips: ['小測驗', '錯題本', '提示'] },
        { tag: 'STREAKS — 連續', l1: 'KEEP THE', l2: 'STREAK.', sub: '連續學習天數，跟朋友比一比。', chips: ['排行榜', '徽章', '每日提醒'] },
      ],
      dataTitle: 'SMARTER EVERY DAY.', dataSub: '課程 · 測驗 · 複習 · 排行 · 徽章',
      cards: [
        { label: '今日小測驗', line1: '「apple」的中文是？', i1: '香蕉', i2: '蘋果', i3: '葡萄', i4: '橘子', value: '2', caption: '第 3 / 10 題 · 連對 5 題' },
        { label: '今日目標', caption: '連續學習', value: '21 天' },
        { label: '單字量', value: '1,860', unit: '個', caption: '這個月新學', badge: 'LEVEL UP', delta: '+240' },
        { label: '學習日曆', value: '64', unit: '天', caption: '每一天的努力都在這裡' },
      ],
      reviews: [
        { quote: '第一次背單字背超過一個月。', name: '範例評價 · 小安' }, { quote: '通勤五分鐘剛剛好。', name: '範例評價 · Ken' },
        { quote: '錯題會再出現，真的記住了。', name: '範例評價 · 美琪' }, { quote: '跟朋友比連續天數停不下來。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '五分鐘課程', sub: '通勤就能學' }, { title: '小測驗', sub: '學完馬上考' }, { title: '錯題本', sub: '錯的會再出現' },
        { title: '發音練習', sub: '跟著唸、馬上評分' }, { title: '連續天數', sub: '每天都有進度' }, { title: '排行榜', sub: '跟朋友比一比' },
      ],
      lineCap: 'A LITTLE EVERY DAY.', line1: '每天一點點，', line2: '都記得。',
      slogan: '每天五分鐘，學了就記得。',
    },
    en: {
      tagline: 'LEARN · PRACTICE · MASTER',
      words: [{ word: 'LEARN', sub: 'Five minutes a day' }, { word: 'PLAY', sub: 'Levels, not lectures' }, { word: 'REVIEW', sub: 'Right before you forget' }, { word: 'MASTER', sub: 'It actually sticks' }],
      features: [
        { tag: 'LESSONS', l1: 'FIVE MINUTES,', l2: 'EVERY DAY.', sub: 'Bite-sized lessons for the commute.', chips: ['Short lessons', 'Pronunciation', 'Offline'] },
        { tag: 'QUIZ', l1: 'LEARN IT,', l2: 'PROVE IT.', sub: 'A quick quiz. Misses come back.', chips: ['Quizzes', 'Mistake list', 'Hints'] },
        { tag: 'STREAKS', l1: 'KEEP THE', l2: 'STREAK.', sub: 'Daily streaks, friendly rivals.', chips: ['Leaderboard', 'Badges', 'Reminders'] },
      ],
      dataTitle: 'SMARTER EVERY DAY.', dataSub: 'Lessons · Quizzes · Review · Leagues · Badges',
      cards: [
        { label: 'Today’s quiz', line1: 'What is “manzana” in English?', i1: 'Banana', i2: 'Apple', i3: 'Grape', i4: 'Orange', value: '2', caption: 'Question 3 of 10 · 5 in a row' },
        { label: 'Daily goal', caption: 'Streak', value: '21 days' },
        { label: 'Words learned', value: '1,860', unit: '', caption: 'New this month', badge: 'LEVEL UP', delta: '+240' },
        { label: 'Study calendar', value: '64', unit: 'days', caption: 'Every day you showed up' },
      ],
      reviews: [
        { quote: 'First time I kept at vocab for a month.', name: 'Sample review · Ann' }, { quote: 'Five minutes fits my commute.', name: 'Sample review · Ken' },
        { quote: 'Misses come back until they stick.', name: 'Sample review · Maya' }, { quote: 'Streak battles with friends are addictive.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Short lessons', sub: 'Fits a commute' }, { title: 'Quizzes', sub: 'Test right away' }, { title: 'Mistake list', sub: 'Misses come back' },
        { title: 'Pronunciation', sub: 'Speak and get scored' }, { title: 'Streaks', sub: 'Progress every day' }, { title: 'Leagues', sub: 'Compete with friends' },
      ],
      lineCap: 'A LITTLE EVERY DAY.', line1: 'A LITTLE DAILY,', line2: 'REMEMBERED.',
      slogan: 'Five minutes a day. It sticks.',
    },
  },
  social: {
    zh: {
      tagline: 'MEET · SHARE · BELONG',
      words: [{ word: 'MEET', sub: '附近的同好一下就找到' }, { word: 'SHARE', sub: '生活隨手分享' }, { word: 'CHAT', sub: '聊得來就約' }, { word: 'BELONG', sub: '找到你的圈子' }],
      features: [
        { tag: 'DISCOVER — 探索', l1: 'YOUR PEOPLE,', l2: 'NEARBY.', sub: '依興趣和距離，推薦合得來的人。', chips: ['興趣標籤', '附近的人', '社團'] },
        { tag: 'FEED — 動態', l1: 'SHARE', l2: 'THE MOMENT.', sub: '照片、心情、活動，朋友馬上看到。', chips: ['照片', '限時動態', '活動'] },
        { tag: 'CHAT — 聊天', l1: 'SAY HI,', l2: 'MEET UP.', sub: '聊得來就約出來見面。', chips: ['群組聊天', '語音', '約見面'] },
      ],
      dataTitle: 'FIND YOUR PEOPLE.', dataSub: '探索 · 動態 · 聊天 · 社團 · 活動',
      cards: [
        { label: '動態', v1: '小安', i1: '今天終於爬上合歡山！', v2: 'Ken', i2: '週末一起去吃這家？', v3: '美琪', i3: '新作品完成，大家覺得呢', value: '1,284' },
        { label: '追蹤人數 · 12 週', value: '+3,200', unit: '人', caption: '每週穩定成長' },
        { label: '本週新朋友', value: '48', unit: '位', caption: '來自同好社團', badge: 'NEW', delta: '+12' },
        { label: '共同好友', line1: '一起', line2: '更好玩。', value: '+36' },
        { label: '通知', i1: 'Ken 按讚了你的貼文', v1: '剛剛', i2: '美琪開始追蹤你', v2: '3 分鐘', i3: '小安留言：好美！', v3: '10 分鐘' },
      ],
      reviews: [
        { quote: '終於找到一起爬山的朋友。', name: '範例評價 · 小安' }, { quote: '社團活動不會再錯過。', name: '範例評價 · Ken' },
        { quote: '推薦的人真的聊得來。', name: '範例評價 · 美琪' }, { quote: '動態牆很乾淨，不會洗版。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '興趣配對', sub: '找到聊得來的人' }, { title: '附近的人', sub: '同好就在身邊' }, { title: '社團', sub: '加入你的圈子' },
        { title: '動態牆', sub: '只看你在乎的' }, { title: '群組聊天', sub: '揪團一句話' }, { title: '活動提醒', sub: '不再錯過聚會' },
      ],
      lineCap: 'BETTER WITH FRIENDS.', line1: '有朋友，', line2: '更好玩。',
      slogan: '找到同好、分享生活、約出來見面。',
    },
    en: {
      tagline: 'MEET · SHARE · BELONG',
      words: [{ word: 'MEET', sub: 'Your kind of people, nearby' }, { word: 'SHARE', sub: 'Life, as it happens' }, { word: 'CHAT', sub: 'Click? Meet up' }, { word: 'BELONG', sub: 'Find your crowd' }],
      features: [
        { tag: 'DISCOVER', l1: 'YOUR PEOPLE,', l2: 'NEARBY.', sub: 'Matched by interests and distance.', chips: ['Interests', 'Nearby', 'Clubs'] },
        { tag: 'FEED', l1: 'SHARE', l2: 'THE MOMENT.', sub: 'Photos, moods, plans. Friends see it now.', chips: ['Photos', 'Stories', 'Events'] },
        { tag: 'CHAT', l1: 'SAY HI,', l2: 'MEET UP.', sub: 'Get along? Go meet.', chips: ['Group chat', 'Voice', 'Meetups'] },
      ],
      dataTitle: 'FIND YOUR PEOPLE.', dataSub: 'Discover · Feed · Chat · Clubs · Events',
      cards: [
        { label: 'Feed', v1: 'Ann', i1: 'Made it to the summit today!', v2: 'Ken', i2: 'Dinner here this weekend?', v3: 'Maya', i3: 'New piece finished, thoughts?', value: '1,284' },
        { label: 'Followers · 12 wks', value: '+3,200', unit: '', caption: 'Steady growth every week' },
        { label: 'New friends', value: '48', unit: '', caption: 'From your clubs', badge: 'NEW', delta: '+12' },
        { label: 'Mutual friends', line1: 'More fun,', line2: 'together.', value: '+36' },
        { label: 'Notifications', i1: 'Ken liked your post', v1: 'now', i2: 'Maya followed you', v2: '3m', i3: 'Ann: so pretty!', v3: '10m' },
      ],
      reviews: [
        { quote: 'Finally found hiking buddies.', name: 'Sample review · Ann' }, { quote: 'Never miss a club meetup now.', name: 'Sample review · Ken' },
        { quote: 'The matches actually get me.', name: 'Sample review · Maya' }, { quote: 'Clean feed, zero spam.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Interest match', sub: 'People who get you' }, { title: 'Nearby', sub: 'Your crowd, close by' }, { title: 'Clubs', sub: 'Join your circle' },
        { title: 'Feed', sub: 'Only what you care about' }, { title: 'Group chat', sub: 'Plans in one line' }, { title: 'Event alerts', sub: 'Never miss a meetup' },
      ],
      lineCap: 'BETTER WITH FRIENDS.', line1: 'WITH FRIENDS,', line2: 'BETTER.',
      slogan: 'Find your people. Share your life. Meet up.',
    },
  },
  travel: {
    zh: {
      tagline: 'PLAN · GO · REMEMBER',
      words: [{ word: 'PLAN', sub: '行程五分鐘排好' }, { word: 'ROUTE', sub: '順路自動排' }, { word: 'GO', sub: '出發，什麼都在手機裡' }, { word: 'REMEMBER', sub: '每一站都記下來' }],
      features: [
        { tag: 'PLAN — 規劃', l1: 'YOUR TRIP,', l2: 'SORTED.', sub: '景點、餐廳、住宿，拖一拖就排好。', chips: ['拖拉排程', '收藏景點', '共同編輯'] },
        { tag: 'MAP — 地圖', l1: 'THE BEST', l2: 'ROUTE.', sub: '自動排出最順的路線和交通時間。', chips: ['路線最佳化', '離線地圖', '交通時間'] },
        { tag: 'BUDGET — 旅費', l1: 'EVERY DOLLAR,', l2: 'TRACKED.', sub: '一起出遊的花費，自動算好分帳。', chips: ['分帳', '多幣別', '預算提醒'] },
      ],
      dataTitle: 'TRAVEL, SORTED.', dataSub: '規劃 · 地圖 · 旅費 · 分帳 · 回憶',
      cards: [
        { label: '行程路線', value: '4 天 3 夜', i1: '台北', i2: '九份', i3: '花蓮', i4: '台東', caption: '全程 386 公里' },
        { label: '出發倒數', value: '12', unit: '天', caption: '12/20 出發', badge: 'TRIP', delta: '機票已訂' },
        { label: '旅費預算', value: '68%', caption: 'NT$20,400 / 30,000', delta: '還剩 9,600' },
        { label: '第一天', i1: '九份老街', v1: '10:00', i2: '阿妹茶樓', v2: '13:30', i3: '夜宿瑞芳', v3: '20:00' },
      ],
      reviews: [
        { quote: '第一次出國行程排得這麼順。', name: '範例評價 · 小安' }, { quote: '分帳功能救了我們的友情。', name: '範例評價 · Ken' },
        { quote: '離線地圖在山上超好用。', name: '範例評價 · 美琪' }, { quote: '回來還能看整趟路線，很有回憶。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '拖拉排程', sub: '五分鐘排好行程' }, { title: '路線最佳化', sub: '自動排最順' }, { title: '離線地圖', sub: '沒網路也能用' },
        { title: '分帳', sub: '誰欠誰一目了然' }, { title: '共同編輯', sub: '朋友一起排' }, { title: '旅行回憶', sub: '每一站都記下來' },
      ],
      lineCap: 'GO FURTHER.', line1: '說走，', line2: '就走。',
      slogan: '排行程、找路線、算旅費，一個 App。',
    },
    en: {
      tagline: 'PLAN · GO · REMEMBER',
      words: [{ word: 'PLAN', sub: 'A trip planned in minutes' }, { word: 'ROUTE', sub: 'The smart way around' }, { word: 'GO', sub: 'Everything in your pocket' }, { word: 'REMEMBER', sub: 'Every stop, saved' }],
      features: [
        { tag: 'PLAN', l1: 'YOUR TRIP,', l2: 'SORTED.', sub: 'Sights, food, stays. Drag and done.', chips: ['Drag & drop', 'Saved places', 'Plan together'] },
        { tag: 'MAP', l1: 'THE BEST', l2: 'ROUTE.', sub: 'The smoothest route and travel times.', chips: ['Route optimiser', 'Offline maps', 'Travel times'] },
        { tag: 'BUDGET', l1: 'EVERY DOLLAR,', l2: 'TRACKED.', sub: 'Group costs split for you.', chips: ['Split costs', 'Currencies', 'Budget alerts'] },
      ],
      dataTitle: 'TRAVEL, SORTED.', dataSub: 'Plan · Map · Budget · Split · Memories',
      cards: [
        { label: 'Your route', value: '4 days', i1: 'Lisbon', i2: 'Sintra', i3: 'Évora', i4: 'Lagos', caption: '386 km in total' },
        { label: 'Countdown', value: '12', unit: 'days', caption: 'Leaving Dec 20', badge: 'TRIP', delta: 'Flights booked' },
        { label: 'Budget', value: '68%', caption: '$2,040 of $3,000', delta: '$960 left' },
        { label: 'Day one', i1: 'Old town walk', v1: '10:00', i2: 'Lunch by the river', v2: '13:30', i3: 'Hotel check-in', v3: '20:00' },
      ],
      reviews: [
        { quote: 'Smoothest trip I have ever planned.', name: 'Sample review · Ann' }, { quote: 'Splitting costs saved our friendship.', name: 'Sample review · Ken' },
        { quote: 'Offline maps were a lifesaver.', name: 'Sample review · Maya' }, { quote: 'Love seeing the whole route afterwards.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Drag & drop', sub: 'A plan in minutes' }, { title: 'Route optimiser', sub: 'The smoothest way' }, { title: 'Offline maps', sub: 'No signal, no problem' },
        { title: 'Split costs', sub: 'Who owes who' }, { title: 'Plan together', sub: 'Friends edit too' }, { title: 'Memories', sub: 'Every stop, saved' },
      ],
      lineCap: 'GO FURTHER.', line1: 'JUST', line2: 'GO.',
      slogan: 'Plan it, route it, budget it. One app.',
    },
  },

  productivity: {
    zh: {
      tagline: 'FOCUS · FINISH · REPEAT',
      words: [{ word: 'FOCUS', sub: '一次只做一件事' }, { word: 'SORT', sub: '待辦自動排好順序' }, { word: 'FINISH', sub: '做完就打勾' }, { word: 'REPEAT', sub: '每天都比昨天快' }],
      features: [
        { tag: 'TASKS — 待辦', l1: 'ONE LIST,', l2: 'ZERO MESS.', sub: '所有待辦收在同一個地方。', chips: ['智慧排序', '提醒', '標籤'] },
        { tag: 'FOCUS — 專注', l1: 'DEEP WORK,', l2: 'ON TAP.', sub: '一鍵開始專注，通知先擋掉。', chips: ['番茄鐘', '白噪音', '勿擾'] },
        { tag: 'SYNC — 同步', l1: 'EVERY DEVICE,', l2: 'IN SYNC.', sub: '手機、平板、電腦即時同步。', chips: ['雲端同步', '小工具', '捷徑'] },
      ],
      dataTitle: 'GET MORE DONE.', dataSub: '待辦 · 專注 · 同步 · 週報 · 小工具',
      cards: [
        { label: '今天的待辦', i1: '回覆客戶信', v1: '09:30', i2: '寫週報', v2: '11:00', i3: '設計審稿', v3: '14:00', i4: '團隊站會', v4: '16:00', i5: '健身', v5: '19:30', caption: '5 件做完 3 件' },
        { label: '本週完成任務', value: '+42', unit: '件', caption: '比上週多 18%' },
        { label: '今日目標', caption: '連續達標', value: '9 天' },
        { label: '專注時數', value: '14', unit: '小時' },
        { label: '專案進度', value: '72%', caption: '網站改版', delta: '還剩 3 天' },
        { label: '省下時間', value: '6.5', unit: '小時', caption: '這週比上週', badge: 'FOCUS', delta: '+1.2 小時' },
      ],
      reviews: [
        { quote: '終於有一個不會讓我更焦慮的待辦 App。', name: '範例評價 · 小安' },
        { quote: '專注模式救了我的期末。', name: '範例評價 · Ken' },
        { quote: '手機加完，電腦馬上就有，超順。', name: '範例評價 · 美琪' },
        { quote: '小工具很好看，放在主畫面剛好。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '智慧排序', sub: '最重要的事排在最前面' }, { title: '專注模式', sub: '計時並擋掉通知' }, { title: '跨裝置同步', sub: '手機電腦即時同步' },
        { title: '重複任務', sub: '每天每週自動出現' }, { title: '桌面小工具', sub: '不打開也看得到' }, { title: '週報', sub: '每週自動整理成果' },
      ],
      lineCap: 'LESS NOISE. MORE DONE.', line1: '雜事少一點，', line2: '做完更多。',
      slogan: '待辦、專注、同步，一個 App 搞定。',
    },
    en: {
      tagline: 'FOCUS · FINISH · REPEAT',
      words: [{ word: 'FOCUS', sub: 'One thing at a time' }, { word: 'SORT', sub: 'Your list, ordered for you' }, { word: 'FINISH', sub: 'Tick it off' }, { word: 'REPEAT', sub: 'A little faster every day' }],
      features: [
        { tag: 'TASKS', l1: 'ONE LIST,', l2: 'ZERO MESS.', sub: 'Every to-do in one place.', chips: ['Smart order', 'Reminders', 'Tags'] },
        { tag: 'FOCUS', l1: 'DEEP WORK,', l2: 'ON TAP.', sub: 'One tap to focus. Notifications wait.', chips: ['Pomodoro', 'White noise', 'Do not disturb'] },
        { tag: 'SYNC', l1: 'EVERY DEVICE,', l2: 'IN SYNC.', sub: 'Phone, tablet and laptop, instantly.', chips: ['Cloud sync', 'Widgets', 'Shortcuts'] },
      ],
      dataTitle: 'GET MORE DONE.', dataSub: 'Tasks · Focus · Sync · Reports · Widgets',
      cards: [
        { label: 'Today', i1: 'Reply to client', v1: '09:30', i2: 'Weekly report', v2: '11:00', i3: 'Design review', v3: '14:00', i4: 'Team stand-up', v4: '16:00', i5: 'Gym', v5: '19:30', caption: '3 of 5 done' },
        { label: 'Tasks done this week', value: '+42', unit: '', caption: '18% more than last week' },
        { label: 'Today’s goal', caption: 'Streak', value: '9 days' },
        { label: 'Focus hours', value: '14', unit: 'hrs' },
        { label: 'Project', value: '72%', caption: 'Website redesign', delta: '3 days left' },
        { label: 'Time saved', value: '6.5', unit: 'hrs', caption: 'This week vs last', badge: 'FOCUS', delta: '+1.2 hrs' },
      ],
      reviews: [
        { quote: 'Finally a to-do app that lowers my stress.', name: 'Sample review · Ann' },
        { quote: 'Focus mode got me through finals.', name: 'Sample review · Ken' },
        { quote: 'Add it on my phone, it’s on my laptop. Smooth.', name: 'Sample review · Maya' },
        { quote: 'The widget looks great on my home screen.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Smart order', sub: 'What matters most comes first' }, { title: 'Focus mode', sub: 'A timer that silences the noise' }, { title: 'Sync', sub: 'Every device, instantly' },
        { title: 'Repeats', sub: 'Daily and weekly, on their own' }, { title: 'Widgets', sub: 'See it without opening it' }, { title: 'Weekly report', sub: 'Your wins, summed up' },
      ],
      lineCap: 'LESS NOISE. MORE DONE.', line1: 'LESS NOISE,', line2: 'MORE DONE.',
      slogan: 'Tasks, focus and sync. One app.',
    },
  },
  commerce: {
    zh: {
      tagline: 'SHOP · TRACK · SAVE',
      words: [{ word: 'FIND', sub: '想要的一下就找到' }, { word: 'ORDER', sub: '兩步完成下單' }, { word: 'TRACK', sub: '包裹到哪看得到' }, { word: 'SAVE', sub: '會員越買越省' }],
      features: [
        { tag: 'SHOP — 逛', l1: 'FIND IT', l2: 'FAST.', sub: '搜尋、篩選、收藏，一次到位。', chips: ['以圖搜尋', '收藏', '到貨通知'] },
        { tag: 'CHECKOUT — 結帳', l1: 'TWO TAPS,', l2: 'DONE.', sub: '常用付款與地址，自動帶入。', chips: ['快速付款', '分期', '優惠券'] },
        { tag: 'MEMBERS — 會員', l1: 'BUY MORE,', l2: 'SAVE MORE.', sub: '點數、免運、生日禮，自動累積。', chips: ['點數', '免運', '專屬價'] },
      ],
      dataTitle: 'SHOP SMARTER.', dataSub: '搜尋 · 結帳 · 物流 · 會員 · 評價',
      cards: [
        { label: '本月訂單', value: '1,280', unit: '筆', caption: '比上個月多 18%，會員回購率 +27%', badge: 'NEW', delta: '+18%' },
        { label: '商品評價', value: '4.8', caption: '12,000+ 則評價' },
        { label: '免運門檻', value: '80%', caption: '再買 NT$200 免運', delta: '快到了' },
        { label: '訂單進度', i1: '已下單', i2: '已出貨', i3: '配送中', i4: '已送達', caption: '每一步都即時通知' },
      ],
      reviews: [
        { quote: '結帳真的超快，兩下就買好了。', name: '範例評價 · 小安' },
        { quote: '物流追蹤很清楚，不用一直問客服。', name: '範例評價 · Ken' },
        { quote: '點數回饋很實在，已經推坑朋友。', name: '範例評價 · 美琪' },
        { quote: '到貨通知很準，搶到限量款。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '以圖搜尋', sub: '拍照就找到同款' }, { title: '快速結帳', sub: '付款地址自動帶入' }, { title: '即時物流', sub: '包裹到哪一目了然' },
        { title: '會員點數', sub: '每筆消費自動累積' }, { title: '到貨通知', sub: '補貨第一時間知道' }, { title: '線上退換', sub: '線上申請，不用排隊' },
      ],
      lineCap: 'FIND IT. GET IT.', line1: '想要的，', line2: '馬上到。',
      slogan: '找得快、結帳快、到貨也快。',
    },
    en: {
      tagline: 'SHOP · TRACK · SAVE',
      words: [{ word: 'FIND', sub: 'What you want, in seconds' }, { word: 'ORDER', sub: 'Checkout in two taps' }, { word: 'TRACK', sub: 'Know where it is' }, { word: 'SAVE', sub: 'Members save more' }],
      features: [
        { tag: 'SHOP', l1: 'FIND IT', l2: 'FAST.', sub: 'Search, filter and save in one go.', chips: ['Photo search', 'Wishlist', 'Restock alerts'] },
        { tag: 'CHECKOUT', l1: 'TWO TAPS,', l2: 'DONE.', sub: 'Payment and address, filled in.', chips: ['Fast pay', 'Instalments', 'Coupons'] },
        { tag: 'MEMBERS', l1: 'BUY MORE,', l2: 'SAVE MORE.', sub: 'Points, free shipping, birthday gifts.', chips: ['Points', 'Free shipping', 'Member prices'] },
      ],
      dataTitle: 'SHOP SMARTER.', dataSub: 'Search · Checkout · Delivery · Members · Reviews',
      cards: [
        { label: 'Orders this month', value: '1,280', unit: 'orders', caption: '18% more than last month, repeat buyers +27%', badge: 'NEW', delta: '+18%' },
        { label: 'Product rating', value: '4.8', caption: '12,000+ reviews' },
        { label: 'Free shipping', value: '80%', caption: '$7 more for free shipping', delta: 'Almost there' },
        { label: 'Your order', i1: 'Ordered', i2: 'Shipped', i3: 'On the way', i4: 'Delivered', caption: 'Notified at every step' },
      ],
      reviews: [
        { quote: 'Checkout is ridiculously fast.', name: 'Sample review · Ann' },
        { quote: 'Tracking is so clear I never call support.', name: 'Sample review · Ken' },
        { quote: 'The points actually add up.', name: 'Sample review · Maya' },
        { quote: 'Restock alerts got me the limited drop.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Photo search', sub: 'Snap it, find it' }, { title: 'Fast checkout', sub: 'Details filled in for you' }, { title: 'Live tracking', sub: 'Every parcel, every step' },
        { title: 'Points', sub: 'Earned on every order' }, { title: 'Restock alerts', sub: 'First to know' }, { title: 'Easy returns', sub: 'Start one from the app' },
      ],
      lineCap: 'FIND IT. GET IT.', line1: 'WANT IT?', line2: 'GOT IT.',
      slogan: 'Find it fast. Check out fast. Get it fast.',
    },
  },
  finance: {
    zh: {
      tagline: 'TRACK · BUDGET · SAVE',
      words: [{ word: 'LOG', sub: '一筆花費三秒記好' }, { word: 'SEE', sub: '錢花去哪一眼看懂' }, { word: 'PLAN', sub: '預算自動幫你分' }, { word: 'SAVE', sub: '每個月多存一點' }],
      features: [
        { tag: 'LOG — 記帳', l1: 'THREE SECONDS,', l2: 'LOGGED.', sub: '金額、分類、帳戶，一次記好。', chips: ['快速記帳', '發票載具', '多帳戶'] },
        { tag: 'INSIGHTS — 分析', l1: 'SEE WHERE', l2: 'IT GOES.', sub: '每月支出自動分類成圖表。', chips: ['分類圖表', '趨勢', '月報'] },
        { tag: 'GOALS — 存錢', l1: 'SAVE', l2: 'ON PURPOSE.', sub: '設定目標，每天看著它長大。', chips: ['存錢目標', '預算提醒', '訂閱管理'] },
      ],
      dataTitle: 'MONEY, MADE CLEAR.', dataSub: '記帳 · 預算 · 圖表 · 存錢 · 訂閱',
      cards: [
        { label: '本月支出', value: '18,600', caption: '餐飲占 42%', i1: '餐飲', i2: '交通', i3: '購物', i4: '其他' },
        { label: '存款 · 12 週', value: '+12,400', unit: '元', caption: '比去年同期多 23%' },
        { label: '本月還能花', value: '8,600', unit: '元', caption: '預算剩下 32%', badge: 'SAFE', delta: '還有 12 天' },
        { label: '本週支出', value: '4,320', unit: '元' },
        { label: '訂閱扣款', i1: '影音串流', v1: 'NT$390', i2: '雲端空間', v2: 'NT$90', i3: '健身房', v3: 'NT$1,299' },
      ],
      reviews: [
        { quote: '第一次記帳記超過一個月。', name: '範例評價 · 小安' },
        { quote: '圓餅圖一看就知道錢都花在吃。', name: '範例評價 · Ken' },
        { quote: '訂閱提醒幫我省下一個沒在用的方案。', name: '範例評價 · 美琪' },
        { quote: '存錢目標很有成就感。', name: '範例評價 · Leo' },
      ],
      tiles: [
        { title: '三秒記帳', sub: '金額分類一次記好' }, { title: '發票載具', sub: '消費自動匯入' }, { title: '支出圖表', sub: '每月自動分類' },
        { title: '預算提醒', sub: '快超支先提醒你' }, { title: '存錢目標', sub: '看著目標一天天長大' }, { title: '訂閱管理', sub: '每月扣款不再漏看' },
      ],
      lineCap: 'EVERY DOLLAR, ACCOUNTED.', line1: '每一塊錢，都', line2: '有去處。',
      slogan: '記帳、預算、存錢，一次看清楚。',
    },
    en: {
      tagline: 'TRACK · BUDGET · SAVE',
      words: [{ word: 'LOG', sub: 'Three seconds per expense' }, { word: 'SEE', sub: 'Where it all goes' }, { word: 'PLAN', sub: 'A budget that sets itself up' }, { word: 'SAVE', sub: 'A little more every month' }],
      features: [
        { tag: 'LOG', l1: 'THREE SECONDS,', l2: 'LOGGED.', sub: 'Amount, category, account. Done.', chips: ['Quick add', 'Receipts', 'Accounts'] },
        { tag: 'INSIGHTS', l1: 'SEE WHERE', l2: 'IT GOES.', sub: 'Spending sorted into charts, monthly.', chips: ['Categories', 'Trends', 'Monthly report'] },
        { tag: 'GOALS', l1: 'SAVE', l2: 'ON PURPOSE.', sub: 'Set a goal and watch it grow.', chips: ['Savings goals', 'Budget alerts', 'Subscriptions'] },
      ],
      dataTitle: 'MONEY, MADE CLEAR.', dataSub: 'Expenses · Budgets · Charts · Goals · Subscriptions',
      cards: [
        { label: 'Spent this month', value: '$1,860', caption: 'Food is 42%', i1: 'Food', i2: 'Transport', i3: 'Shopping', i4: 'Other' },
        { label: 'Savings · 12 wks', value: '+$3,400', unit: '', caption: '23% more than last year' },
        { label: 'Left to spend', value: '$860', unit: '', caption: '32% of budget left', badge: 'SAFE', delta: '12 days left' },
        { label: 'This week', value: '$432', unit: '' },
        { label: 'Subscriptions', i1: 'Streaming', v1: '$12.99', i2: 'Cloud storage', v2: '$2.99', i3: 'Gym', v3: '$39' },
      ],
      reviews: [
        { quote: 'First budgeting app I stuck with past a month.', name: 'Sample review · Ann' },
        { quote: 'One look at the pie chart: it’s all food.', name: 'Sample review · Ken' },
        { quote: 'Caught a subscription I forgot I had.', name: 'Sample review · Maya' },
        { quote: 'Watching the goal fill up is addictive.', name: 'Sample review · Leo' },
      ],
      tiles: [
        { title: 'Quick add', sub: 'Three seconds per expense' }, { title: 'Receipts', sub: 'Imported for you' }, { title: 'Charts', sub: 'Sorted every month' },
        { title: 'Budget alerts', sub: 'A heads-up before you overspend' }, { title: 'Savings goals', sub: 'Watch them grow' }, { title: 'Subscriptions', sub: 'Never miss a charge' },
      ],
      lineCap: 'EVERY DOLLAR, ACCOUNTED.', line1: 'EVERY DOLLAR,', line2: 'COUNTED.',
      slogan: 'Expenses, budgets and savings, made clear.',
    },
  },
};


// The opening question (typewriter intro) and the before/after split, per type.
const EXTRA = {
  habit: { zh: ['每天都說要開始，結果呢？', ['想到才做', '三天就放棄', '不知道自己進步多少'], ['每天準時提醒', '連續 42 天', '每週看得到成果']],
           en: ['Starting tomorrow… again?', ['Only when you remember', 'Quit by day three', 'No idea if it’s working'], ['A nudge every day', '42 days in a row', 'Progress you can see']] },
  productivity: { zh: ['待辦清單又爆了嗎？', ['便利貼貼滿桌', '重要的事忘記做', '一直被通知打斷'], ['一份清單全收好', '重要的排最前面', '專注模式擋掉干擾']],
                  en: ['To-do list on fire again?', ['Sticky notes everywhere', 'The big thing slips', 'Pinged every minute'], ['One list for everything', 'What matters comes first', 'Focus mode, no noise']] },
  commerce: { zh: ['想買的東西總是找不到？', ['翻好幾頁找不到', '結帳要填一堆', '包裹不知道到哪'], ['拍照就找到同款', '兩步完成結帳', '每一步即時通知']],
              en: ['Can’t find what you want?', ['Pages of scrolling', 'Forms at checkout', 'Where is my parcel?'], ['Snap it, find it', 'Two-tap checkout', 'Live tracking']] },
  finance: { zh: ['錢都花到哪裡去了？', ['月底才發現超支', '發票塞滿錢包', '訂閱忘了取消'], ['每筆三秒記好', '發票自動匯入', '扣款前先提醒']],
             en: ['Where did the money go?', ['Over budget, again', 'Receipts everywhere', 'Forgotten subscriptions'], ['Three seconds per expense', 'Receipts imported', 'Alerts before charges']] },
  ai: { zh: ['還在一個字一個字自己寫？', ['一封信寫半小時', '會議紀錄整理到半夜', '資料東查西查'], ['三秒產生草稿', '自動整理重點', '一句話問到答案']],
        en: ['Still writing everything yourself?', ['30 minutes per email', 'Meeting notes at midnight', 'Tabs and tabs of research'], ['Drafts in seconds', 'Key points, sorted', 'Answers in one line']] },
  education: { zh: ['單字背了又忘？', ['背了又忘', '不知道自己程度', '一個人讀很無聊'], ['間隔複習記得牢', '每天看到進步', '跟朋友一起比賽']],
               en: ['Learn it, forget it, repeat?', ['Gone by next week', 'No idea of your level', 'Studying alone is dull'], ['Reviews that stick', 'Progress every day', 'Compete with friends']] },
  social: { zh: ['想認識同好，卻不知道去哪找？', ['興趣找不到同伴', '群組訊息洗版', '活動總是錯過'], ['附近同好一鍵找到', '只看你在乎的', '活動前自動提醒']],
            en: ['Where are your people?', ['No one shares your hobby', 'Group chats on overdrive', 'Always missing events'], ['Your crowd, one tap away', 'Only what you care about', 'Reminders before events']] },
  travel: { zh: ['旅行計畫還寫在筆記本？', ['行程寫在筆記本', '景點順序亂排', '花費算不清楚'], ['行程一次排好', '路線自動最順', '旅費即時記帳']],
            en: ['Trip plans still on a napkin?', ['Plans on a napkin', 'Zig-zag routes', 'Who paid for what?'], ['One clear plan', 'The smoothest route', 'Costs split live']] },
};

export function copyFor(type = 'habit', lang = 'zh') {
  const [hook, before, after] = (EXTRA[type] || EXTRA.habit)[lang];
  return structuredClone({ ...BASE[lang], ...(TYPES[type] || TYPES.habit)[lang], hook, beforeTitle: lang === 'zh' ? '以前' : 'BEFORE', afterTitle: lang === 'zh' ? '現在' : 'AFTER', before, after });
}

export const DEFAULT_TPL = { intro: 0, words: 0, features: 0, data: 0, line: 0, end: 0 };

export const defaultConfig = (lang = 'zh') => ({
  lang,
  theme: 'dark',
  accent: '#FF5A24',
  accent2: null,
  appName: 'NOVA',
  appType: 'habit',
  tpl: { ...DEFAULT_TPL },
  logo: null,
  logoMono: false,
  shots: [null, null, null],
  hud: true,
  copy: copyFor('habit', lang),
});

// When the language or app type changes, replace only the fields the user hasn't touched.
export function swapDefaults(copy, from, to) {
  const walk = (cur, oa, ob) => {
    if (Array.isArray(ob)) return ob.map((v, i) => walk(cur?.[i], oa?.[i], v));
    if (ob && typeof ob === 'object') { const o = {}; for (const k of new Set([...Object.keys(ob), ...Object.keys(cur || {})])) o[k] = walk(cur?.[k], oa?.[k], ob[k]); return o; }
    return cur === undefined || cur === oa ? ob : cur;
  };
  return walk(copy, from, to);
}
