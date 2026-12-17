import type { NpcStoryEpisode } from './storyTypes';

export const GRIMM_STORIES_B: NpcStoryEpisode[] = [
  // =========================================================================
  // EPISODE 4: EMMA (BEAR) — HANSEL & GRETEL (糖果屋)
  // =========================================================================
  {
    id: 'story_emma',
    npcType: 'bear',
    npcName: 'Emma',
    npcRoleZh: '小熊茶屋旅人',
    fairytaleTagZh: '糖果屋',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'The Candy House',
    titleZh: '糖果屋',
    synopsisZh: '與小熊 Emma 在黑森林遇見迷路的兄妹，拆穿糖果屋女巫用英美用語設下的陷阱！',
    genreTag: '智取女巫',
    backdrop: 'london_tearoom',
    accentColor: '#a855f7',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'hg_01',
    totalPathSteps: 19,
    nodes: {
      hg_01: {
        id: 'hg_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'Lost in the Pine Forest',
          titleZh: '第一幕：迷失在松林裡',
          subtitleZh: '黑森林深處飄來甜甜的肉桂烤餅乾香',
        },
        textEn:
          'Cold evening fog filled the dark pine forest. Kind Bear Emma held up her warm yellow lantern and saw two scared children looking at the ground.',
        textZh:
          '冰冷的夜霧瀰漫黑松林。溫柔的小熊 Emma 舉起暖黃提燈，看見兩個害怕的小孩正看著地面。',
        nextNodeId: 'hg_02',
      },
      hg_02: {
        id: 'hg_02',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Oh dear! Hungry little birds ate all the bread pieces Hansel and Gretel dropped on the path! Now none of us have a map home.',
        textZh:
          '天哪！飢餓的小鳥把漢賽爾與葛麗特丟在路上的麵包屑吃光了！現在我們都沒有回家的地圖了。',
        nextNodeId: 'hg_03',
      },
      hg_03: {
        id: 'hg_03',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'hero',
        textEn:
          'Wait—do you smell sweet warm butter and sugar? Behind the tall black trees stands a glowing little house made of cookies and candy!',
        textZh:
          '等等——你們聞到香甜的奶油和糖味了嗎？高大的黑樹後面，竟然有一座用餅乾和糖果蓋起來的小屋！',
        nextNodeId: 'hg_04',
      },
      hg_04: {
        id: 'hg_04',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'closeup',
        textEn:
          'Look at the sign by the gate! It says: "Free biscuits on the ground floor! Take the lift upstairs for strawberry cake." Wait—something feels strange!',
        textZh:
          '看門口的牌子！上面寫著：「一樓（ground floor）免費吃餅乾（biscuits）！搭電梯（lift）上樓還有草莓蛋糕。」等等——總覺得有點怪怪的！',
        choices: [
          {
            id: 'hg_c1_inspect',
            labelEn: '"Check the back window quietly first—why does a forest house have a lift and ground floor?"',
            labelZh: '「先悄悄去後面窗戶偷看——森林小屋怎麼會有電梯和英式一樓？」',
            toneHintZh: '冷靜觀察',
            nextNodeId: 'hg_05a',
          },
          {
            id: 'hg_c1_eat',
            labelEn: '"The children are too hungry—break one piece of sweet roof candy and knock on the door!"',
            labelZh: '「兄妹倆太餓了——先掰一片甜屋頂吃，再直接敲門吧！」',
            toneHintZh: '誤入陷阱',
            nextNodeId: 'hg_05b',
          },
        ],
      },
      hg_05a: {
        id: 'hg_05a',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'hero',
        textEn:
          'Good catch! Looking through the candy glass window, we saw a giant black oven burning inside—and an iron cage next to the kitchen! This sweet bakery is a trap!',
        textZh:
          '太機警了！從糖玻璃窗往裡面看，我們看見一座巨大的黑烤爐正在燒火——廚房旁邊還有一個鐵籠！這間糖果屋根本是陷阱！',
        nextNodeId: 'hg_06',
      },
      hg_05b: {
        id: 'hg_05b',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'dramatic',
        textEn:
          'The moment Gretel broke a cookie roof tile, the door creaked open! A sweet-voiced old woman invited us inside to eat cookies, chips, and warm tea.',
        textZh:
          '葛麗特剛掰下一片餅乾屋瓦，大門便吱呀打開！一位聲音甜膩的老婆婆招呼我們進去吃餅乾、炸薯片和熱茶。',
        nextNodeId: 'hg_06',
      },
      hg_06: {
        id: 'hg_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'Behind the Sugar Door',
          titleZh: '第二幕：糖果大門背後的真相',
          subtitleZh: '老婆婆突然鎖上大門，露出可怕眼神',
        },
        textEn:
          'BANG! The old witch locked the heavy door and laughed coldly: "In London people say biscuits, in New York people say cookies—but tonight, all three of you stay with me!"',
        textZh:
          '砰！老巫婆鎖上沉重大門並冷笑著說：「倫敦人叫 biscuits，紐約人叫 cookies——但今晚，你們三個都要留在這兒陪我！」',
        nextNodeId: 'hg_07',
      },
      hg_07: {
        id: 'hg_07',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Don’t cry, Hansel and Gretel! Remember, the witch has very bad eyes—she cannot tell a finger from a thin chicken bone! Let’s find a smart way to beat her.',
        textZh:
          '別哭，漢賽爾與葛麗特！記住，巫婆眼睛很差——她分不出手指頭和細雞骨頭！我們一定有聰明辦法反制她。',
        nextNodeId: 'hg_07b',
      },
      hg_07b: {
        id: 'hg_07b',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'When the witch walked close to feel Hansel’s arm, the smart boy held out an old dry bone instead—tricking her into waiting one more day!',
        textZh:
          '當巫婆走近想捏漢賽爾的手臂時，聰明的男孩伸出一截乾骨頭代替——成功騙過她的眼睛，又多拖延了一天！',
        nextNodeId: 'hg_07c',
      },
      hg_07c: {
        id: 'hg_07c',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'closeup',
        textEn:
          'Nice trick! Look—she is getting angry and putting more wood into the big iron oven. That oven door is our only chance!',
        textZh:
          '好聰明！看——她生氣了，正往大鐵烤爐裡加更多柴火。那扇烤爐門就是我們唯一的機會！',
        nextNodeId: 'hg_08',
      },
      hg_08: {
        id: 'hg_08',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'closeup',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'In Front of the Hot Oven',
          titleZh: '第三幕：大火爐前的對決',
          subtitleZh: '女巫想把我們騙去檢查烤爐溫度',
        },
        textEn:
          'The witch points at the hot fire: "Little bear, climb inside and see if the oven is hot enough to bake biscuits on the ground floor!" How can we trick her?',
        textZh:
          '巫婆指著大火爐：「小熊，爬進去看看溫度夠不夠把一樓的餅乾烤熟！」我們該怎麼反過來騙她？',
        choices: [
          {
            id: 'hg_c2_feign',
            labelEn: '"Act confused and say politely: ‘Excuse me, I’m too big—could you show me how to climb in?’"',
            labelZh: '「假裝聽不懂並禮貌問：『不好意思，我太大隻了——您能示範怎麼進去嗎？』」',
            toneHintZh: '引君入甕',
            nextNodeId: 'hg_09_smart',
          },
          {
            id: 'hg_c2_charge',
            labelEn: '"Throw a pan of hard cookies at the witch and run straight for the locked door!"',
            labelZh: '「拿起整盤硬餅乾砸向巫婆，直接衝向被鎖住的大門！」',
            toneHintZh: '正面硬拚',
            nextNodeId: 'hg_09_clash',
          },
        ],
      },
      hg_09_smart: {
        id: 'hg_09_smart',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'hero',
        textEn:
          'She fell right into our trap! Grumbling at us, the foolish witch leaned her head and shoulders right inside the hot iron oven!',
        textZh:
          '她完全上當了！笨巫婆一邊抱怨我們笨，一邊把頭和肩膀伸進熱呼呼的鐵烤爐裡面做示範！',
        nextNodeId: 'hg_10_climax',
      },
      hg_10_climax: {
        id: 'hg_10_climax',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Leaving the Candy House',
          titleZh: '第四幕：逃離糖果屋',
          subtitleZh: '屋裡堆滿珍珠寶箱，但黑煙正冒出來',
        },
        textEn:
          'Click! We locked the witch’s oven and opened the front door! In the next room sit boxes of pearls—but thick smoke is rising fast. What do we do?',
        textZh:
          '喀噠！我們鎖住巫婆的烤爐並打開前門！隔壁房間擺滿珍珠箱——但濃煙越冒越大了。接下來怎麼辦？',
        choices: [
          {
            id: 'hg_c3_home',
            labelEn: '"Take just one small bag of pearls, cross the lake, and walk straight home to their dad!"',
            labelZh: '「只拿一小袋珍珠當旅費，渡過湖泊筆直走回爸爸身邊！」',
            toneHintZh: '平安團圓',
            nextNodeId: 'hg_end_good',
          },
          {
            id: 'hg_c3_greed',
            labelEn: '"Stay inside longer to grab the witch’s magic book and every heavy box of gold!"',
            labelZh: '「留在屋裡久一點，想搬走巫婆的魔法書和每一箱黃金！」',
            toneHintZh: '貪心受困',
            nextNodeId: 'hg_end_bad',
          },
        ],
      },
      hg_09_clash: {
        id: 'hg_09_clash',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Oh no! The witch dodged the tray and waved her dark spoon! Hot sticky sugar spilled across the floor and froze Gretel’s shoes to the ground!',
        textZh:
          '糟了！巫婆閃開烤盤並揮動黑湯匙！滾燙黏稠的糖漿灑滿地板，瞬間凝固把葛麗特的鞋子死死黏住了！',
        nextNodeId: 'hg_10_crisis',
      },
      hg_10_crisis: {
        id: 'hg_10_crisis',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Stuck in Dark Sugar',
          titleZh: '第四幕：黏在黑糖霜上的危機',
          subtitleZh: '鐵籠正從天花板緩緩降下來',
        },
        textEn:
          'My heavy brass lantern can smash the hard sugar on Gretel’s shoes! Should we fight back with courage and push the children out the back door, or freeze in fear?',
        textZh:
          '我的厚實銅提燈可以敲碎黏住葛麗特鞋子的硬糖！我們要鼓起勇氣把孩子推出後門，還是嚇呆在原地？',
        choices: [
          {
            id: 'hg_c3_sacrifice',
            labelEn: '"Smash the hard sugar and push Hansel and Gretel out the back door, even if Emma gets caught!"',
            labelZh: '「敲碎硬糖並把漢賽爾兄妹推出後門逃生，就算自己被抓也沒關係！」',
            toneHintZh: '捨己救人',
            nextNodeId: 'hg_end_bad',
          },
          {
            id: 'hg_c3_freeze',
            labelEn: '"Drop the lantern in panic as the dark iron sugar cage locks around everyone..."',
            labelZh: '「在黑鐵糖籠降下時嚇得弄掉提燈，被關進黑暗之中……」',
            toneHintZh: '糖籠終局',
            nextNodeId: 'hg_end_death',
          },
        ],
      },
      hg_end_good: {
        id: 'hg_end_good',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'A kind white duck helped us cross the bright lake! The children ran happily to their father, and Emma opened a warm tea shop where biscuits and cookies make everyone smile.',
        textZh:
          '友善的白鴨帶我們渡過閃亮的湖泊！兄妹倆開心地跑回爸爸身邊，而 Emma 也開了一間溫暖茶屋，用 biscuits 和 cookies 讓大家露出笑容。',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · Out of the Dark Woods',
          titleZh: '好結局：走出黑森林的溫暖茶香',
          cgSubtitleEn: 'Clever thinking saved the children and brought everyone home.',
          summaryZh: '你仔細分辨線索並用計騙倒女巫，平安帶回兄妹倆，完成最溫暖的結局！',
          keyExpression: 'Ground floor vs. first floor / Biscuits vs. cookies',
          atmosphere: 'golden_dawn',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      hg_end_bad: {
        id: 'hg_end_bad',
        speakerEn: 'Emma',
        speakerZh: '小熊 Emma',
        speakerSpecies: 'bear',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'The dark woods grew cold at twilight. Escaping cost too much—heavy smoke and burnt sugar still cover our coats under the misty pine trees.',
        textZh:
          '黃昏的黑森林變得冰冷。逃離糖果屋付出了沉重代價——濃煙與焦糖的味道依然沾在我們的衣角上。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Smoke in the Pine Woods',
          titleZh: '壞結局：松林霧氣中的焦糖餘煙',
          cgSubtitleEn: 'Escape left bitter smoke and shadows behind the dark pine trees.',
          summaryZh: '因為貪心或正面衝突而付出代價，在陰暗松林裡留下帶點遺憾的結局。',
          keyExpression: 'Bitter cost / Dark pine woods',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      hg_end_death: {
        id: 'hg_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'CLANG! The dark iron cage closed forever, and the yellow lantern went out. Outside the candy window, red eyes blinked silently inside the black trees.',
        textZh:
          '鏗鏘！黑鐵籠永遠鎖死了，提燈也熄滅了。糖果窗外，一雙雙紅眼睛在黑樹林裡無聲閃爍。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · Locked in the Sugar Cage',
          titleZh: '死亡結局：糖果屋裡的黑暗鐵籠',
          cgSubtitleEn: 'The witch’s dark cage closed forever while red eyes watched from the woods.',
          summaryZh: '慌亂之下落入黑鐵糖籠與女巫的控制。點擊「回到抉擇」重新挑戰吧！',
          keyExpression: 'Went out / Locked forever',
          atmosphere: 'crimson_abyss',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },

  // =========================================================================
  // EPISODE 5: PIP (MOUSE) — THE LITTLE MERMAID (小美人魚)
  // =========================================================================
  {
    id: 'story_pip',
    npcType: 'mouse',
    npcName: 'Pip',
    npcRoleZh: '暖心學伴小鼠',
    fairytaleTagZh: '小美人魚',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'The Little Mermaid',
    titleZh: '小美人魚',
    synopsisZh: '與小老鼠 Pip 在港邊遇見想上岸的小美人魚，鼓勵她守住聲音、勇敢說出真相！',
    genreTag: '海潮勇氣',
    backdrop: 'bellflower_garden',
    accentColor: '#f43f5e',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'lm_01',
    totalPathSteps: 19,
    nodes: {
      lm_01: {
        id: 'lm_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'A Song by the Sea',
          titleZh: '第一幕：月光海港的歌聲',
          subtitleZh: '銀白月光照亮古老的石頭碼頭',
        },
        textEn:
          'Under silver moonlight at the harbor, little Mouse Pip sat quietly and heard a gentle mermaid singing beside shining sea shells.',
        textZh:
          '銀白月光照在港口碼頭上，小老鼠 Pip 靜靜坐著，聽見一位溫柔的小美人魚在發光貝殼旁輕輕唱歌。',
        nextNodeId: 'lm_02',
      },
      lm_02: {
        id: 'lm_02',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'shy',
        cameraShot: 'hero',
        textEn:
          'Squeak... hello, Mermaid Princess! Why are you looking so sadly at the lighthouse and the stone streets where people ride bikes and take buses?',
        textZh:
          '吱……妳好，人魚公主！妳為什麼這麼難過地看著燈塔，還有大家騎腳踏車與搭公車的石頭街道呢？',
        nextNodeId: 'lm_03',
      },
      lm_03: {
        id: 'lm_03',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'The mermaid whispered softly, "Last night, a terrible storm broke a big ship. I saved the prince before sunrise—but I don’t know how to walk or ask directions on land."',
        textZh:
          '小美人魚輕聲說：「昨夜一場大風暴打翻了一艘大船。我在日出前救了王子——但我不知道怎麼在陸地上走路和問路。」',
        nextNodeId: 'lm_04',
      },
      lm_04: {
        id: 'lm_04',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Watch out! The dark Sea Witch rose from the black waves! She wants to trade human legs for the mermaid’s beautiful voice! What should we tell her?',
        textZh:
          '小心！可怕的海巫婆從黑浪裡浮出來了！她想用人類的雙腿交換小美人魚好聽的聲音！我們該怎麼勸她？',
        choices: [
          {
            id: 'lm_c1_keepvoice',
            labelEn: '"Never give away your voice! Keep your voice and ask the Moon Shell for help!"',
            labelZh: '「絕對不能交出聲音！守住自己的嗓音，請月之貝殼幫忙吧！」',
            toneHintZh: '守住自我',
            nextNodeId: 'lm_05a',
          },
          {
            id: 'lm_c1_bargain',
            labelEn: '"Drink the Sea Witch’s potion—even without a voice, you can reach the prince faster!"',
            labelZh: '「喝下海巫婆的藥水——就算不能說話，也能更快見到王子！」',
            toneHintZh: '失去聲音',
            nextNodeId: 'lm_05b',
          },
        ],
      },
      lm_05a: {
        id: 'lm_05a',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'hero',
        textEn:
          'Brave decision! Because she kept her voice, the kind Moon Shell gave her warm shoes until sunrise—so she can walk AND speak English bravely!',
        textZh:
          '好勇敢的決定！因為她守住了自己的聲音，善良的月之貝殼送給她直到日出的雙腳——讓她既能走路又能勇敢說英文！',
        nextNodeId: 'lm_06',
      },
      lm_05b: {
        id: 'lm_05b',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        textEn:
          'Oh no... the Sea Witch locked her voice inside a dark shell! Now every step hurts like sharp stones, and only Pip can speak for her!',
        textZh:
          '糟糕……海巫婆把她的聲音鎖進黑貝殼裡了！現在她每走一步都像踩在尖石頭上，只能靠 Pip 替她開口說話！',
        nextNodeId: 'lm_06',
      },
      lm_06: {
        id: 'lm_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'Up the Lighthouse Road',
          titleZh: '第二幕：通往燈塔的山坡路',
          subtitleZh: '踏上陌生的街道，尋找受傷的王子',
        },
        textEn:
          'Warm street lamps lit the harbor road. Friendly sailors pointed uphill toward the stone castle where the prince was resting.',
        textZh:
          '溫暖的路燈照亮港灣街道。熱心的水手們指著山坡上的石頭城堡——獲救的王子就在那裡休息。',
        nextNodeId: 'lm_07',
      },
      lm_07: {
        id: 'lm_07',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'Don’t be shy! Look—the castle is just two blocks up the hill, right across from the old lighthouse. Let’s go together before sunrise!',
        textZh:
          '別害羞！看——城堡就在上坡兩個街區處，舊燈塔的對面。我們在日出前一起上去吧！',
        nextNodeId: 'lm_07b',
      },
      lm_07b: {
        id: 'lm_07b',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Side by side, they walked up the quiet stone stairs while soft music floated down from the castle garden.',
        textZh:
          '他們並肩走上安靜的石頭階梯，城堡花園裡正傳來輕柔的音樂聲。',
        nextNodeId: 'lm_07c',
      },
      lm_07c: {
        id: 'lm_07c',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'closeup',
        textEn:
          'Look up at the balcony! The prince is standing near the lights—but another girl is holding his arm and saying SHE saved him from the sea!',
        textZh:
          '往陽台上看！王子站在燈光旁邊——但有另一個女生牽著他的手，說「是她」從海裡救了王子！',
        nextNodeId: 'lm_08',
      },
      lm_08: {
        id: 'lm_08',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'closeup',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'Mistake on the Balcony',
          titleZh: '第三幕：陽台上的誤會',
          subtitleZh: '黎明倒數中，王子認錯了救命恩人',
        },
        textEn:
          'Oh no! Because that girl found him on the beach after you swam away, the prince thinks SHE saved his life! What do we do before sunrise?',
        textZh:
          '不好了！因為那女生在妳游走後才在沙灘發現他，王子誤以為是她救了自己！日出前我們該怎麼辦？',
        choices: [
          {
            id: 'lm_c2_confess',
            labelEn: '"Step up bravely and tell him about the storm, the lighthouse light, and the reef!"',
            labelZh: '「勇敢走上前，清楚說出昨晚的風暴、燈塔光束與礁石位置！」',
            toneHintZh: '澄清誤會',
            nextNodeId: 'lm_09_truth',
          },
          {
            id: 'lm_c2_retreat',
            labelEn: '"Stay quiet behind the wall—it is better not to make him sad."',
            labelZh: '「躲在牆後保持安靜——不要讓他難過比較好。」',
            toneHintZh: '沉默退讓',
            nextNodeId: 'lm_09_foam',
          },
        ],
      },
      lm_09_truth: {
        id: 'lm_09_truth',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'dramatic',
        textEn:
          'Your honest words touched his heart! When the prince heard about Silver Reef, he knew YOU saved him—but dark storm waves rose to pull us back into the sea!',
        textZh:
          '妳真誠的話語打動了他！聽到銀礁石的細節後，王子終於認出是妳救了他——但黑潮大浪突然湧上來要把我們拖回海裡！',
        nextNodeId: 'lm_10_truth',
      },
      lm_10_truth: {
        id: 'lm_10_truth',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Light Over the Harbor',
          titleZh: '第四幕：燈塔前的選擇',
          subtitleZh: '黑浪撲向石階，第一道陽光正要出現',
        },
        textEn:
          'Hold my paw tightly! Will you stand together under the bright lighthouse beam to break the witch’s spell, or jump back into the cold waves alone?',
        textZh:
          '緊緊牽好我的手！妳要並肩站在明亮的燈塔光下打破女巫咒語，還是獨自跳回冰冷的大海？',
        choices: [
          {
            id: 'lm_c3_dawn',
            labelEn: '"Hold hands under the sunrise and choose truth, friendship, and freedom!"',
            labelZh: '「在朝陽下緊牽彼此的手，選擇真相、友誼與自由！」',
            toneHintZh: '迎向曙光',
            nextNodeId: 'lm_end_good',
          },
          {
            id: 'lm_c3_appease',
            labelEn: '"Step back into the cold dark waves alone so the storm won’t hurt the town..."',
            labelZh: '「獨自退回冰冷黑浪之中，讓風暴不要傷害這座小鎮……」',
            toneHintZh: '化為泡沫',
            nextNodeId: 'lm_end_bad',
          },
        ],
      },
      lm_09_foam: {
        id: 'lm_09_foam',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        textEn:
          'The eastern sky turned pale gray. Without her voice, the sand in the witch’s clock almost ran out; her sea sisters rose up holding a cold silver knife.',
        textZh:
          '東方天空泛白。沒有聲音也沒說出真相，巫婆沙漏的沙快流光了；人魚姊姊們浮出海面，遞來一把冰冷的銀匕首。',
        nextNodeId: 'lm_10_foam',
      },
      lm_10_foam: {
        id: 'lm_10_foam',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Before First Sunlight',
          titleZh: '第四幕：第一道日光之前',
          subtitleZh: '黑浪捲上碼頭，最後一秒的抉擇',
        },
        textEn:
          'Pip cries by the sea wall: "Never hurt a kind person! Throw that knife into the sea and float into the morning wind—or sink into the dark deep ocean..."',
        textZh:
          'Pip 在海堤邊哭著喊：「絕不能傷害善良的人！把匕首丟進海裡化作晨風吧——還是沉入漆黑的海底深淵……」',
        choices: [
          {
            id: 'lm_c3_foam_sky',
            labelEn: '"Throw the knife away kindly and turn gently into bright sea foam at sunrise."',
            labelZh: '「懷著善良丟棄匕首，在日出時溫柔地化為潔白海沫。」',
            toneHintZh: '化為泡沫',
            nextNodeId: 'lm_end_bad',
          },
          {
            id: 'lm_c3_abyss',
            labelEn: '"Sink quietly into the freezing black ocean as the witch’s glass clock breaks..."',
            labelZh: '「在海巫婆沙漏碎裂時，無聲沉入冰冷漆黑的深海……」',
            toneHintZh: '深海結局',
            nextNodeId: 'lm_end_death',
          },
        ],
      },
      lm_end_good: {
        id: 'lm_end_good',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'Bright sunshine chased the black waves away! The Sea Witch’s spell vanished, and Pip walked with the mermaid along the happy harbor street every evening.',
        textZh:
          '燦爛的陽光趕走了黑浪！海巫婆的咒語消散了，Pip 每天傍晚都陪著小美人魚在熱鬧的港邊散步練英文。',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · Voice at Sunrise',
          titleZh: '好結局：金輝港灣的自由歌聲',
          cgSubtitleEn: 'Courage broke the dark sea spell and united sea and shore.',
          summaryZh: '你鼓勵她守住聲音並說出真相，成功打破海巫婆的契約，迎來光明重逢！',
          keyExpression: 'Across from the lighthouse / Speak bravely',
          atmosphere: 'golden_dawn',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      lm_end_bad: {
        id: 'lm_end_bad',
        speakerEn: 'Pip',
        speakerZh: '小老鼠 Pip',
        speakerSpecies: 'mouse',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'When sunrise touched the wet pier, she quietly turned into white sea foam—leaving one small pearl beside Pip under the stormy sky.',
        textZh:
          '當日出照亮潮濕碼頭時，她安靜地化為白雪海沫消失了——只在風雨天空下的 Pip 身旁留下一顆小小珍珠。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Pearl on the Wet Pier',
          titleZh: '壞結局：化為朝露海沫的嘆息',
          cgSubtitleEn: 'Kind silence left only one pearl beside the stormy harbor.',
          summaryZh: '因為沉默退讓沒能傳達心意，最後化為海沫，留下溫柔卻心痛的結局。',
          keyExpression: 'Sea foam / Silent goodbye',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      lm_end_death: {
        id: 'lm_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'The witch’s hourglass cracked in two, and freezing black waves swallowed the stone pier. Beneath the dark midnight sea, her dream disappeared forever.',
        textZh:
          '海巫婆的沙漏碎成兩半，冰冷黑浪吞沒了石頭碼頭。在漆黑的午夜海面下，她的夢想永遠消失了。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · Swallowed by Dark Waves',
          titleZh: '死亡結局：沉入午夜黑海的微光',
          cgSubtitleEn: 'The shattered hourglass pulled every hope beneath the freezing black sea.',
          summaryZh: '失去聲音又錯過解釋機會，讓她被黑海吞沒。點擊「回到抉擇」救回她吧！',
          keyExpression: 'Swallowed by waves / Freezing sea',
          atmosphere: 'crimson_abyss',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },

  // =========================================================================
  // EPISODE 6: PIPPIN & CHIRPY (BIRD) — RAPUNZEL (長髮公主)
  // =========================================================================
  {
    id: 'story_pippin',
    npcType: 'bird',
    npcName: 'Pippin & Chirpy',
    npcRoleZh: '天空雙子信使',
    fairytaleTagZh: '長髮公主',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'Rapunzel’s Tower',
    titleZh: '長髮公主',
    synopsisZh: '與藍鳥雙子 Pippin & Chirpy 從空中指引路線，救出被巫婆鎖在無門高塔裡的長髮公主！',
    genreTag: '高塔救援',
    backdrop: 'sky_clouds',
    accentColor: '#0284c7',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'rap_01',
    totalPathSteps: 19,
    nodes: {
      rap_01: {
        id: 'rap_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'A Song Above the Clouds',
          titleZh: '第一幕：雲端上的高塔歌聲',
          subtitleZh: '沒有門也沒有樓梯的古老石頭高塔',
        },
        textEn:
          'High above the morning clouds stood an old stone tower covered in green leaves. It had no door at the bottom, yet a lonely girl sang softly inside.',
        textZh:
          '清晨的雲海上方聳立著一座長滿綠葉的石頭高塔。塔底沒有任何大門，高處卻傳來孤單少女輕柔的歌聲。',
        nextNodeId: 'rap_02',
      },
      rap_02: {
        id: 'rap_02',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'Chirp-chirp! Look at that high window! A mean witch locked Rapunzel inside for years—and only climbs up by calling for her long golden hair!',
        textZh:
          '啾啾！看那扇高高的窗戶！壞巫婆把樂佩關在裡面好多年了——每次都是叫她垂下金色長髮才爬上去的！',
        nextNodeId: 'rap_03',
      },
      rap_03: {
        id: 'rap_03',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Down in the valley, a young traveler heard her song and wants to help! Thick dark thorns block the woods—how should we guide him from the sky?',
        textZh:
          '下面山谷裡有位年輕旅人聽見歌聲想來幫忙！樹林裡長滿黑荊棘——我們要怎麼從空中替他指路？',
        nextNodeId: 'rap_04',
      },
      rap_04: {
        id: 'rap_04',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'closeup',
        textEn:
          'We have a small paper map! Should we fly low and give clear street directions on foot, or wave him across the old broken cliff bridge?',
        textZh:
          '我們帶了一張紙地圖！要飛低一點替他指明步行安全路線，還是叫他直接衝過搖晃的舊斷崖繩橋？',
        choices: [
          {
            id: 'rap_c1_guide',
            labelEn: '"Drop the map and call out: ‘Cross the stone bridge, go straight past two parks, and turn right!’"',
            labelZh: '「丟下地圖並大喊：『過石橋、直行穿過兩座公園，然後右轉！』」',
            toneHintZh: '空中導航',
            nextNodeId: 'rap_05a',
          },
          {
            id: 'rap_c1_cliff',
            labelEn: '"Wave quickly toward the old broken cliff bridge—hurry up!"',
            labelZh: '「急忙比手畫腳叫他直接衝過舊斷崖繩橋——快點！」',
            toneHintZh: '驚動巫婆',
            nextNodeId: 'rap_05b',
          },
        ],
      },
      rap_05a: {
        id: 'rap_05a',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'hero',
        textEn:
          'Awesome directions! He walked safely past all the thorns without waking the witch’s black birds and arrived right under the stone tower!',
        textZh:
          '指路太準了！他安全繞過所有荊棘，沒驚動巫婆的黑鳥，順利抵達石塔下方！',
        nextNodeId: 'rap_06',
      },
      rap_05b: {
        id: 'rap_05b',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Squawk! Two wooden boards broke under his feet! He caught a rope just in time, yet the loud noise woke up the witch in the dark woods!',
        textZh:
          '嘎啊！他腳下的木板斷了兩塊！雖然及時抓住繩子沒掉下去，但巨響已經驚動樹林裡的巫婆了！',
        nextNodeId: 'rap_06',
      },
      rap_06: {
        id: 'rap_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'happy',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'Making a Silk Rope',
          titleZh: '第二幕：編織逃脫的絲繩',
          subtitleZh: '每天一點一滴準備離開高塔',
        },
        textEn:
          'Rapunzel let down her golden hair so the traveler could climb up. Together with Pippin & Chirpy, they started weaving a strong silk rope to escape.',
        textZh:
          '樂佩垂下金色長髮讓旅人爬上來。在 Pippin 與 Chirpy 幫助下，他們開始合力編織一條結實的逃脫絲繩。',
        nextNodeId: 'rap_07',
      },
      rap_07: {
        id: 'rap_07',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Wait—look at the big clock! The witch is walking back early up the hill, and the silk escape rope is not long enough yet!',
        textZh:
          '等等——看大時鐘！巫婆提早走上山坡了，但這條逃脫絲繩還差一點點才編夠長！',
        nextNodeId: 'rap_07b',
      },
      rap_07b: {
        id: 'rap_07b',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Rapunzel gasped softly, "Hurry! When she yells ‘Rapunzel, let down your hair,’ she cannot see anyone else inside this room!"',
        textZh:
          '樂佩驚慌地說：「快點！當她大喊『樂佩，放下妳的頭髮』時，絕對不能讓她看見房裡有別人！」',
        nextNodeId: 'rap_07c',
      },
      rap_07c: {
        id: 'rap_07c',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'closeup',
        textEn:
          'Leave the sky to us! Chirpy and I know every tree and river below—we can lead the witch away before she reaches the wall!',
        textZh:
          '天空交給我們！Chirpy 跟我看熟了底下每棵樹和小河——我們能在她走到塔牆前把她引開！',
        nextNodeId: 'rap_08',
      },
      rap_08: {
        id: 'rap_08',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'closeup',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'Footsteps Under the Tower',
          titleZh: '第三幕：高塔下的腳步聲',
          subtitleZh: '巫婆快走到塔底了，該怎麼保護公主？',
        },
        textEn:
          'The witch’s sharp eyes are looking across the grass! Should we fly down to trick her onto the wrong river path, or hide behind the big clock gears?',
        textZh:
          '巫婆銳利的眼睛正掃視草地！我們要俯衝下去假裝聲音把她引去錯的河邊小路，還是躲到大時鐘齒輪後面？',
        choices: [
          {
            id: 'rap_c2_decoy',
            labelEn: '"Fly down and make fake echo sounds on the West Road to give Rapunzel more time!"',
            labelZh: '「雙鳥飛下去，在西邊路製造假回音引開她，替樂佩爭取時間！」',
            toneHintZh: '機智誘敵',
            nextNodeId: 'rap_09_clear',
          },
          {
            id: 'rap_c2_hide',
            labelEn: '"Hide quietly behind the clock and hope the witch doesn’t notice the rope!"',
            labelZh: '「安靜躲在時鐘後面，祈禱巫婆沒看見地上的絲繩！」',
            toneHintZh: '容易敗露',
            nextNodeId: 'rap_09_found',
          },
        ],
      },
      rap_09_clear: {
        id: 'rap_09_clear',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'dramatic',
        textEn:
          'Bullseye! The angry witch chased our fake voices for half an hour! Now the silk rope is finished, yet she just ran back under the tower with dark thorns!',
        textZh:
          '成功了！氣呼呼的巫婆追著假聲音跑了半小時！現在絲繩終於編好了，但她正揮著黑荊棘衝回高塔底下！',
        nextNodeId: 'rap_10_clear',
      },
      rap_10_clear: {
        id: 'rap_10_clear',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Out the High Window',
          titleZh: '第四幕：飛越窗外的自由之路',
          subtitleZh: '黑荊棘爬上石牆，絲繩就在手上',
        },
        textEn:
          'Dark thorns climb up the stone wall! Rapunzel holds the silk rope at the window. Do we peck the thorns away and climb down together, or stay to talk with the witch?',
        textZh:
          '黑荊棘沿著石牆爬上來了！樂佩在窗邊抓緊絲繩。我們要啄斷荊棘一起順繩下去，還是留在房裡跟巫婆講道理？',
        choices: [
          {
            id: 'rap_c3_soar',
            labelEn: '"Peck the thorns apart, climb safely down the silk rope, and walk home by the river!"',
            labelZh: '「啄斷荊棘藤蔓，沿絲繩安全降落並順著河邊走回家！」',
            toneHintZh: '自由降落',
            nextNodeId: 'rap_end_good',
          },
          {
            id: 'rap_c3_confront',
            labelEn: '"Stay inside the tower and ask the angry witch to open a secret door nicely."',
            labelZh: '「留在高塔裡，拜託生氣的巫婆開門放我們走。」',
            toneHintZh: '天真受困',
            nextNodeId: 'rap_end_bad',
          },
        ],
      },
      rap_09_found: {
        id: 'rap_09_found',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'dramatic',
        textEn:
          'The witch spotted the red silk rope immediately! SNIP! With cold iron scissors, she cut off Rapunzel’s golden hair and sent her away into a dark desert!',
        textZh:
          '巫婆一眼就看見了紅色絲繩！喀擦！她拿冰冷的鐵剪刀剪斷樂佩的金色長髮，並把她流放到漆黑荒原！',
        nextNodeId: 'rap_10_found',
      },
      rap_10_found: {
        id: 'rap_10_found',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Thorns Below the Window',
          titleZh: '第四幕：窗外深不見底的荊棘',
          subtitleZh: '鐘樓高高在上，巫婆已經擋住後方',
        },
        textEn:
          'With the rope cut and thorns waiting far below, the tower window is the only way out! Will you jump into the sharp bushes to survive, or slip off the broken stone?',
        textZh:
          '絲繩斷了、下方全是刺人荊棘，窗外已是唯一出口！你要冒險跳進荊棘叢求生，還是在崩落的石邊失足？',
        choices: [
          {
            id: 'rap_c3_wander',
            labelEn: '"Jump into the thorns—hurt your eyes yet live to search for Rapunzel’s voice across the hills."',
            labelZh: '「跳進荊棘叢求生——眼睛受傷卻活了下來，在荒原尋找樂佩的歌聲。」',
            toneHintZh: '苦難求生',
            nextNodeId: 'rap_end_bad',
          },
          {
            id: 'rap_c3_fall',
            labelEn: '"Slip off the broken stone edge as midnight thunder shakes the old clocktower..."',
            labelZh: '「在午夜雷聲震動高塔時，從碎裂石邊滑落深谷……」',
            toneHintZh: '墜落終局',
            nextNodeId: 'rap_end_death',
          },
        ],
      },
      rap_end_good: {
        id: 'rap_end_good',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'Together we soared over sunlit flower fields! Free from the dark tower, Rapunzel walked happily along the river road while Pippin & Chirpy sang overhead!',
        textZh:
          '我們一同飛越陽光燦爛的花田！離開黑塔的樂佩開心地沿著河邊大道前行，天空雙子也在藍天上為她歌唱！',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · Flying Free',
          titleZh: '好結局：飛越陽光山谷的自由雙翼',
          cgSubtitleEn: 'Clear sky directions set Rapunzel free into the morning light.',
          summaryZh: '你從空中精準指路並智取巫婆，順利幫長髮公主順著絲繩重獲自由！',
          keyExpression: 'Go straight / Turn right / Walk home',
          atmosphere: 'starlight_ascension',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      rap_end_bad: {
        id: 'rap_end_bad',
        speakerEn: 'Pippin & Chirpy',
        speakerZh: '天空雙子 Pippin & Chirpy',
        speakerSpecies: 'bird',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'Hurt wings and thorn scars turned hope into long lonely years on empty hills. Far in the wind, Rapunzel’s sad song still echoes through the rain.',
        textZh:
          '受傷的翅膀與荊棘傷痕，讓逃脫變成荒原上孤單的漫長歲月。遠方的風雨裡，仍傳來樂佩寂寞的歌聲。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Lost in the Thorns',
          titleZh: '壞結局：荊棘彼端的漫長流離',
          cgSubtitleEn: 'They survived the thorns, yet walked apart across dark empty hills.',
          summaryZh: '雖然逃出高塔，但計畫敗露造成分離與傷痕，在荒野中留下了遺憾。',
          keyExpression: 'Lonely years / Sad song in the wind',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      rap_end_death: {
        id: 'rap_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'Midnight lightning broke the stone edge, and the tower clock stopped forever at twelve. Only one blue feather fell silently into the dark thorns below.',
        textZh:
          '午夜閃電劈碎了石牆邊緣，高塔大鐘永遠停在十二點。只有一片藍色羽毛無聲飄落漆黑的荊棘叢中。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · Stopped Clock at Twelve',
          titleZh: '死亡結局：停擺鐘樓下的墜落羽毛',
          cgSubtitleEn: 'The clock stopped at midnight as shadows wrapped the broken tower.',
          summaryZh: '高塔上的失誤讓救援徹底失敗。點擊「回到抉擇」重新改寫長髮公主的命運吧！',
          keyExpression: 'Stopped forever / Dark thorns',
          atmosphere: 'crimson_abyss',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },
];
