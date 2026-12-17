import type { NpcStoryEpisode } from './storyTypes';

export const GRIMM_STORIES_A: NpcStoryEpisode[] = [
  // =========================================================================
  // EPISODE 1: YUKI (RABBIT) — SNOW WHITE (白雪公主)
  // =========================================================================
  {
    id: 'story_yuki',
    npcType: 'rabbit',
    npcName: 'Yuki',
    npcRoleZh: '小兔導航員',
    fairytaleTagZh: '白雪公主',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'Snow White and the Dark Mirror',
    titleZh: '白雪公主',
    synopsisZh: '與小兔 Yuki 走進黑森林，用英文指路拯救被壞皇后追捕的白雪公主。',
    genreTag: '森林救援',
    backdrop: 'clockwork_street',
    accentColor: '#10b981',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'sw_01',
    totalPathSteps: 19,
    nodes: {
      sw_01: {
        id: 'sw_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'Whispers in the Dark Woods',
          titleZh: '第一幕：黑森林裡的低語',
          subtitleZh: '白雪公主逃出皇宮，遠方的魔鏡卻悄悄裂開了',
        },
        textEn:
          'Late at night, cold mist covered the kingdom. A small magic compass began to glow in Yuki’s hand, pointing straight toward the dark forest.',
        textZh:
          '深夜裡，冰冷的霧氣籠罩著王國。Yuki 手上的小小魔法指南針開始發亮，指針筆直指向漆黑的森林。',
        nextNodeId: 'sw_02',
      },
      sw_02: {
        id: 'sw_02',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Look at this broken mirror! The angry Queen sent Snow White out of the castle, and someone turned every street sign the wrong way.',
        textZh:
          '快看這面碎掉的鏡子！生氣的皇后把白雪公主趕出了城堡，而且有人把森林裡每個路牌都轉成錯的方向了。',
        nextNodeId: 'sw_03',
      },
      sw_03: {
        id: 'sw_03',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'We must find her before the Queen’s dark crows catch up! Snow White is trying to walk on foot to the seven dwarfs’ wooden house.',
        textZh:
          '我們得在皇后的黑烏鴉追上之前找到她！白雪公主現在正試著步行前往七個小矮人的木屋。',
        nextNodeId: 'sw_04',
      },
      sw_04: {
        id: 'sw_04',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'closeup',
        textEn:
          'Two paths lie in front of us. One sign says "Go straight on Silver Street," while strange red footprints turn left into a deep valley. Which way do we go?',
        textZh:
          '前面有兩條路。一塊牌子寫著「沿著銀街直走」，但地上卻有奇怪的紅色腳印左轉進深谷。我們要走哪一邊？',
        choices: [
          {
            id: 'sw_c1_lane',
            labelEn: '"Let’s follow the compass and go straight on Silver Street on foot."',
            labelZh: '「相信指南針，沿著銀街直走去木屋。」',
            toneHintZh: '穩健前行',
            nextNodeId: 'sw_05a',
          },
          {
            id: 'sw_c1_ravine',
            labelEn: '"Maybe those footprints are hers—let’s turn left into the valley!"',
            labelZh: '「也許那是她的腳印，左轉進山谷看看！」',
            toneHintZh: '誤入陷阱',
            nextNodeId: 'sw_05b',
          },
        ],
      },
      sw_05a: {
        id: 'sw_05a',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'hero',
        textEn:
          'Good choice! We walked straight for two blocks under the tall trees. Look! Warm yellow light is shining through a little wooden window!',
        textZh:
          '選得好！我們沿著大樹底下直走了兩個街區。看！一扇小小木窗裡正透出溫暖的黃色燈光！',
        nextNodeId: 'sw_06',
      },
      sw_05b: {
        id: 'sw_05b',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Oh no! The footprints suddenly end near a black tree—two red eyes are watching us in the fog! Run back up the hill and turn right across the bridge!',
        textZh:
          '糟糕！腳印在一棵黑樹旁突然消失了——霧裡有一雙紅眼睛在盯著我們！快跑回山坡，右轉過橋！',
        nextNodeId: 'sw_06',
      },
      sw_06: {
        id: 'sw_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'happy',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'The Little Wooden House',
          titleZh: '第二幕：林間的小木屋',
          subtitleZh: '穿過黑夜，終於找到躲藏在深處的白雪公主',
        },
        textEn:
          'Hidden behind mossy rocks stood the dwarfs’ small house. Inside, Snow White sat beside a warm fireplace, holding a tiny candle.',
        textZh:
          '藏在長滿青苔的石頭後面，正是小矮人們的小屋。屋子裡，白雪公主坐在溫暖的壁爐旁，手裡拿著一根小蠟燭。',
        nextNodeId: 'sw_07',
      },
      sw_07: {
        id: 'sw_07',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'happy',
        cameraShot: 'hero',
        textEn:
          'Snow White, we found you! The seven dwarfs already walked to the mountain mine, so you are all alone here tonight.',
        textZh:
          '白雪公主，我們找到妳了！七個小矮人已經走去山上的礦坑了，所以今晚只有妳一個人在這兒。',
        nextNodeId: 'sw_08',
      },
      sw_08: {
        id: 'sw_08',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Snow White whispered softly, "The Queen’s magic mirror knows everything. I am afraid she knows this house is across from the quiet river."',
        textZh:
          '白雪公主輕聲說：「皇后的魔鏡什麼都知道。我好怕她已經知道這間屋子就在靜靜的小河對面。」',
        nextNodeId: 'sw_08b',
      },
      sw_08b: {
        id: 'sw_08b',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Let’s check outside the door! Even small clues on the grass can tell us if the Queen’s dark magic is already near.',
        textZh:
          '我們去門外檢查一下！就算草地上只有小小的線索，也能告訴我們皇后的黑魔法是不是已經靠近了。',
        nextNodeId: 'sw_08c',
      },
      sw_08c: {
        id: 'sw_08c',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Under the street lamp lay three black crow feathers pointing right at the door. Suddenly, the wind turned freezing cold.',
        textZh:
          '路燈底下躺著三根黑烏鴉羽毛，羽尖筆直指著大門。突然之間，吹來的風變得刺骨冰冷。',
        nextNodeId: 'sw_09',
      },
      sw_09: {
        id: 'sw_09',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Lock the door right now! Knock, knock, knock! An old woman in a black coat stands outside, selling bright red apples.',
        textZh:
          '快把門鎖起來！叩、叩、叩！一個穿著黑大衣的老婆婆站在門外，說她在賣鮮紅的蘋果。',
        nextNodeId: 'sw_10',
      },
      sw_10: {
        id: 'sw_10',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Wait a minute! Look at her shadow on the window—her shadow is wearing a sharp crown! That’s the Queen in disguise!',
        textZh:
          '等一下！看她映在窗戶上的影子——她的影子頭上戴著尖尖的皇冠！那是皇后喬裝的！',
        nextNodeId: 'sw_11',
      },
      sw_11: {
        id: 'sw_11',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'The Red Apple at the Door',
          titleZh: '第三幕：門口的紅蘋果',
          subtitleZh: '黑影站在門外輕聲誘惑，一句話就能決定命運',
        },
        textEn:
          'The old woman smiles darkly through the window: "Just take one bite, dear child, and you will feel warm again." What should we tell Snow White?',
        textZh:
          '老婆婆隔著窗戶露出詭異的微笑：「只要咬一口就好，孩子，妳就會覺得暖和了。」我們該對白雪公主說什麼？',
        choices: [
          {
            id: 'sw_c2_trap',
            labelEn: '"Keep the door locked! Ask her which street she took from town to catch her lie!"',
            labelZh: '「鎖緊大門！問她是走哪條路從鎮上來的，拆穿她的謊言！」',
            toneHintZh: '機智識破',
            nextNodeId: 'sw_12_wise',
          },
          {
            id: 'sw_c2_mercy',
            labelEn: '"She looks very cold—open the window just a little and take the basket."',
            labelZh: '「她看起來好冷——把窗戶開一點點，收下籃子吧。」',
            toneHintZh: '危機降臨',
            nextNodeId: 'sw_12_danger',
          },
        ],
      },
      sw_12_wise: {
        id: 'sw_12_wise',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'closeup',
        textEn:
          'Smart move! I shouted through the door: "Excuse me! Did you turn left on Apple Street or cross the bridge?" She screamed angrily—she didn’t know the village roads at all!',
        textZh:
          '太聰明了！我隔著門大喊：「不好意思！請問妳在蘋果街有左轉還是過橋？」她氣得大叫——她根本不知道村裡的路！',
        nextNodeId: 'sw_13_wise',
      },
      sw_13_wise: {
        id: 'sw_13_wise',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'Poof! Black smoke covered the yard as the Queen ran away, dropping a piece of her magic mirror on the grass just as the seven dwarfs came home!',
        textZh:
          '砰！黑煙籠罩院子，皇后逃走了，一塊魔鏡碎片掉在草地上，七個小矮人正好提著燈回來！',
        nextNodeId: 'sw_13b_wise',
      },
      sw_13b_wise: {
        id: 'sw_13b_wise',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'happy',
        cameraShot: 'wide',
        textEn:
          'The oldest dwarf smiled brightly: "You stopped the witch with just a polite street question! You saved our princess without getting hurt!"',
        textZh:
          '最年長的小矮人笑著說：「你們只用一句禮貌的問路問題就嚇跑了巫婆！沒受傷就救了我們的公主！」',
        nextNodeId: 'sw_13c_wise',
      },
      sw_13c_wise: {
        id: 'sw_13c_wise',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Look inside the dark mirror piece on the ground. It still whispers quietly, showing the road back to the royal castle.',
        textZh:
          '看地上那塊黑黑的魔鏡碎片。它還在輕輕發出聲音，裡面映出通往皇宮城堡的路。',
        nextNodeId: 'sw_14_wise',
      },
      sw_14_wise: {
        id: 'sw_14_wise',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'curious',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Before the Magic Mirror',
          titleZh: '第四幕：魔鏡前的選擇',
          subtitleZh: '黑鏡還在低語，我們該如何處理它？',
        },
        textEn:
          'Tomorrow morning, we can lead Snow White back to the castle. What should we do with the Queen’s dark mirror piece first?',
        textZh:
          '明天一早，我們就能帶白雪公主回城堡。在此之前，我們要怎麼處理皇后的黑魔鏡碎片？',
        choices: [
          {
            id: 'sw_c3_shatter',
            labelEn: '"Break the dark mirror under the sun and walk Snow White back to the castle!"',
            labelZh: '「在陽光下敲碎黑魔鏡，護送白雪公主回城堡！」',
            toneHintZh: '光明結局',
            nextNodeId: 'sw_end_good',
          },
          {
            id: 'sw_c3_seal',
            labelEn: '"Keep the mirror hidden in your pocket to watch everyone in the kingdom."',
            labelZh: '「把魔鏡偷偷收進口袋，用來監視王國裡的每個人。」',
            toneHintZh: '暗影代價',
            nextNodeId: 'sw_end_bad',
          },
        ],
      },
      sw_12_danger: {
        id: 'sw_12_danger',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        textEn:
          'The moment the window opened, freezing wind rushed inside. The old woman smiled with cold red eyes and pushed the dark red apple into Snow White’s hand.',
        textZh:
          '窗戶打開的那一秒，刺骨寒風湧進屋裡。老婆婆露出冰冷的紅眼睛微笑著，把那顆暗紅蘋果塞進白雪公主手裡。',
        nextNodeId: 'sw_13_danger',
      },
      sw_13_danger: {
        id: 'sw_13_danger',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Stop! Snow White is lifting the apple to her mouth! Wait—our compass rings loudly and makes her stop for one second! Do something right now!',
        textZh:
          '住手！白雪公主把蘋果舉到嘴邊了！等一下——我們的指南針大聲響起，讓她停頓了一秒鐘！快做點什麼！',
        nextNodeId: 'sw_14_danger',
      },
      sw_14_danger: {
        id: 'sw_14_danger',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'One Second Left',
          titleZh: '第四幕：最後一秒',
          subtitleZh: '毒蘋果就在唇邊，黑影正從窗外伸進來',
        },
        textEn:
          'Black shadows creep through the window! Will you knock the poisoned apple into the fire right now, or wait to see if it is really dangerous?',
        textZh:
          '黑影從窗外爬進屋子了！你要立刻把毒蘋果拍進火爐裡，還是再觀察一下確認它是不是真的有毒？',
        choices: [
          {
            id: 'sw_c3_knock',
            labelEn: '"Knock the apple into the fireplace and slam the wooden window shut!"',
            labelZh: '「把蘋果拍進壁爐火堆，用力關上木窗！」',
            toneHintZh: '驚險生還',
            nextNodeId: 'sw_end_bad',
          },
          {
            id: 'sw_c3_hesitate',
            labelEn: '"Wait a second to check the apple carefully first..."',
            labelZh: '「先等一秒，想看清楚那顆蘋果再說……」',
            toneHintZh: '錯失時機',
            nextNodeId: 'sw_end_death',
          },
        ],
      },
      sw_end_good: {
        id: 'sw_end_good',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'Warm morning sun broke the dark spell! The magic mirror turned into bright dust, and Snow White walked safely back to the castle with Yuki beside her.',
        textZh:
          '溫暖的晨光打破了黑暗魔法！魔鏡化作閃亮星塵，白雪公主在 Yuki 陪伴下平安走回城堡。',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · Morning at the Castle',
          titleZh: '好結局：陽光下的城堡重逢',
          cgSubtitleEn: 'Clear directions and brave hearts brought Snow White safely home.',
          summaryZh: '你用英文問路細節拆穿了皇后的謊言，並敲碎魔鏡，迎來溫暖的晨曦結局！',
          keyExpression: 'Go straight for two blocks / Turn left on ...',
          atmosphere: 'golden_dawn',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      sw_end_bad: {
        id: 'sw_end_bad',
        speakerEn: 'Yuki',
        speakerZh: '小兔 Yuki',
        speakerSpecies: 'rabbit',
        voiceGender: 'female',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'Snow White is safe for tonight, yet cold rain falls outside the dark trees. In the shadows, the Queen’s broken mirror still glows faintly under the moon.',
        textZh:
          '白雪公主今晚平安無事，但黑森林外卻下起冷雨。在陰影之中，皇后碎裂的魔鏡依然在月光下泛著微光。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Cold Rain in the Woods',
          titleZh: '壞結局：冷雨與未消散的鏡影',
          cgSubtitleEn: 'She escaped danger, but dark eyes still watch from the rainy woods.',
          summaryZh: '雖然救出了白雪公主，但魔鏡陰影仍留在暗夜裡，成為有點不安的結局。',
          keyExpression: 'Watch out / Across from the river',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      sw_end_death: {
        id: 'sw_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'female',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'Too late! Snow White took one quiet bite. Ice crept across the glass, black thorns wrapped the door, and red eyes laughed inside the cracked mirror.',
        textZh:
          '太遲了！白雪公主輕輕咬下那一口。寒冰爬滿玻璃窗，黑荊棘纏住大門，碎裂的魔鏡裡傳出一雙紅眼睛的低笑聲。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · The Frozen Glass Sleep',
          titleZh: '死亡結局：碎鏡與毒蘋果的永眠',
          cgSubtitleEn: 'Red eyes gleamed in the cracked mirror as frost sealed the silent woods.',
          summaryZh: '猶豫的一秒鐘讓毒蘋果的寒霜吞噬了小屋與森林。點擊「回到抉擇」改寫故事吧！',
          keyExpression: 'Too late / One quiet bite',
          atmosphere: 'crimson_abyss',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },

  // =========================================================================
  // EPISODE 2: TOBY (DOG) — CINDERELLA (灰姑娘)
  // =========================================================================
  {
    id: 'story_toby',
    npcType: 'dog',
    npcName: 'Toby',
    npcRoleZh: '小狗禮貌官',
    fairytaleTagZh: '灰姑娘',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'Cinderella and Midnight',
    titleZh: '灰姑娘',
    synopsisZh: '跟著小狗衛兵 Toby 護送灰姑娘前往皇宮舞會，在午夜十二點前逃出鎖住的大門！',
    genreTag: '午夜逃脫',
    backdrop: 'royal_parade',
    accentColor: '#f59e0b',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'cin_01',
    totalPathSteps: 19,
    nodes: {
      cin_01: {
        id: 'cin_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'The Pumpkin Carriage',
          titleZh: '第一幕：黃昏的南瓜馬車',
          subtitleZh: '距離皇家舞會只剩最後半小時',
        },
        textEn:
          'Warm lights glowed in the castle yard. Guard Toby checked his pocket watch while waiting for the big royal party to begin.',
        textZh:
          '城堡庭院點亮了溫暖的燈火。衛兵 Toby 一邊看懷錶，一邊等待盛大的皇家舞會開始。',
        nextNodeId: 'cin_02',
      },
      cin_02: {
        id: 'cin_02',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'hero',
        textEn:
          'Hey, look over there! Cinderella’s two mean sisters gave her carriage driver the wrong directions! Poor Cinderella is stuck in a small dark street!',
        textZh:
          '嘿，看那邊！灰姑娘的兩個壞心姊姊給車夫指錯了路！可憐的灰姑娘被困在暗暗的小巷子裡了！',
        nextNodeId: 'cin_03',
      },
      cin_03: {
        id: 'cin_03',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Her magic dress and carriage only last until 12:00 midnight! We have to show her the fastest way to the castle gate.',
        textZh:
          '她的魔法禮服和馬車只會維持到半夜十二點！我們得告訴她前往城堡大門最快的那條路。',
        nextNodeId: 'cin_04',
      },
      cin_04: {
        id: 'cin_04',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'closeup',
        textEn:
          'A guard is blocking the bridge because of heavy traffic. How should we ask him to let Cinderella’s carriage pass?',
        textZh:
          '有位衛兵因為路很擠而擋住了橋。我們應該怎麼有禮貌地請他讓灰姑娘的馬車過去？',
        choices: [
          {
            id: 'cin_c1_polite',
            labelEn: '"Excuse me, sir. How do we get to the castle? Could we turn right on King Street?"',
            labelZh: '「不好意思，先生。請問去城堡怎麼走？我們可以在國王街右轉嗎？」',
            toneHintZh: '禮貌開路',
            nextNodeId: 'cin_05a',
          },
          {
            id: 'cin_c1_rush',
            labelEn: '"Don’t ask! Just drive fast through the busy market street right now!"',
            labelZh: '「別問了！直接開快車衝過擁擠的市集街道吧！」',
            toneHintZh: '危險強闖',
            nextNodeId: 'cin_05b',
          },
        ],
      },
      cin_05a: {
        id: 'cin_05a',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'hero',
        textEn:
          'Nice manners! The guard smiled and moved the gate open. We turned right on King Street and arrived right in front of the palace stairs!',
        textZh:
          '真有禮貌！衛兵笑著拉開了路障。我們在國王街右轉，順利抵達皇宮大階梯前面！',
        nextNodeId: 'cin_06',
      },
      cin_05b: {
        id: 'cin_05b',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Watch out! Apples rolled all over the road! One glass wheel cracked on a stone, though we still made it to the palace door!',
        textZh:
          '小心！蘋果推車翻得滿地都是！其中一個玻璃車輪撞到石頭裂了一條縫，幸好還是趕到了皇宮門口！',
        nextNodeId: 'cin_06',
      },
      cin_06: {
        id: 'cin_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'happy',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'Dancing Under the Lights',
          titleZh: '第二幕：大廳裡的舞會',
          subtitleZh: '灰姑娘走進舞廳，所有人都停下來看著她',
        },
        textEn:
          'Under golden lights, Cinderella danced happily with the Prince. Everyone in the hall smiled and watched them.',
        textZh:
          '在金色燈光下，灰姑娘開心地與王子共舞。大廳裡的每個人都微笑著看著他們。',
        nextNodeId: 'cin_07',
      },
      cin_07: {
        id: 'cin_07',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'happy',
        cameraShot: 'hero',
        textEn:
          'They look so happy! Wait—look up on the second floor! Her mean stepmother is whispering to two guards with big iron locks!',
        textZh:
          '他們看起來好開心！等等——看二樓！她的壞繼母正對著拿大鐵鎖的兩個衛兵咬耳朵！',
        nextNodeId: 'cin_08',
      },
      cin_08: {
        id: 'cin_08',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Look at my watch: it is 11:57 PM! Only three minutes left before her dress turns back into old gray clothes!',
        textZh:
          '看我的懷錶：現在晚上十一點五十七分！距離她的禮服變回破舊衣服只剩三分鐘了！',
        nextNodeId: 'cin_08b',
      },
      cin_08b: {
        id: 'cin_08b',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'The Prince held Cinderella’s hand and asked gently, "Where do you live? Please tell me your address before you go!"',
        textZh:
          '王子握住灰姑娘的手輕聲問：「妳住在什麼地方？在妳離開前請告訴我妳家的地址！」',
        nextNodeId: 'cin_08c',
      },
      cin_08c: {
        id: 'cin_08c',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'Before she could answer, the lights went dark! Heavy chains locked the front door, and the big clocktower began to shake!',
        textZh:
          '她還沒來得及回答，燈火突然變暗！沉重鐵鍊鎖住了大門，高高的鐘樓也開始震動！',
        nextNodeId: 'cin_09',
      },
      cin_09: {
        id: 'cin_09',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'Twelve Midnight Chimes',
          titleZh: '第三幕：午夜十二點的鐘聲',
          subtitleZh: '大門已經鎖上，一隻玻璃鞋掉在台階上',
        },
        textEn:
          'BONG! BONG! Midnight struck! Cinderella ran quickly down the stairs, and one shining glass shoe fell off her foot!',
        textZh:
          '噹——！噹——！午夜鐘聲響起！灰姑娘急忙跑下階梯，一隻閃亮的玻璃鞋從腳上滑落了！',
        nextNodeId: 'cin_10',
      },
      cin_10: {
        id: 'cin_10',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'dramatic',
        textEn:
          'The front door is locked! We only have five seconds before the pumpkin magic breaks. What should we shout to Cinderella?',
        textZh:
          '大門被鎖起來了！魔法只剩最後五秒就會消失。我們要對灰姑娘大喊哪一條逃生路線？',
        choices: [
          {
            id: 'cin_c2_arch',
            labelEn: '"Run down the stairs and turn left across from the park—the side door is open!"',
            labelZh: '「跑下階梯，在花園對面左轉——旁邊小門還開著！」',
            toneHintZh: '冷靜脫身',
            nextNodeId: 'cin_11_escape',
          },
          {
            id: 'cin_c2_linger',
            labelEn: '"Go back up the stairs to pick up your glass shoe right now!"',
            labelZh: '「立刻跑回樓梯上撿回那隻玻璃鞋！」',
            toneHintZh: '浪費時間',
            nextNodeId: 'cin_11_caught',
          },
        ],
      },
      cin_11_escape: {
        id: 'cin_11_escape',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'She made it out just in time! The next morning, the Prince visited every house on the street with that one glass shoe!',
        textZh:
          '她正好及時跑出去了！隔天早上，王子帶著那隻孤單的玻璃鞋拜訪街上每一戶人家！',
        nextNodeId: 'cin_12_trial',
      },
      cin_12_trial: {
        id: 'cin_12_trial',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'The Locked Attic',
          titleZh: '第四幕：鎖住的閣樓',
          subtitleZh: '繼母把灰姑娘鎖在樓上，想搶走玻璃鞋',
        },
        textEn:
          'Look! The stepmother locked Cinderella inside the dark top room! She wants her own daughter to try the shoe. What will you do?',
        textZh:
          '看！繼母把灰姑娘關進漆黑的樓上房間！她想叫自己的女兒試穿玻璃鞋。你要怎麼辦？',
        choices: [
          {
            id: 'cin_c3_reveal',
            labelEn: '"Unlock the room, let Cinderella show the other glass shoe, and tell the truth!"',
            labelZh: '「打開房間鎖，讓灰姑娘拿出另一隻玻璃鞋並說出真相！」',
            toneHintZh: '真相大白',
            nextNodeId: 'cin_end_good',
          },
          {
            id: 'cin_c3_silent',
            labelEn: '"Follow the house rules and walk quietly away without checking upstairs."',
            labelZh: '「尊重屋主規定，不再檢查樓上便安靜離開。」',
            toneHintZh: '錯過真相',
            nextNodeId: 'cin_end_bad',
          },
        ],
      },
      cin_11_caught: {
        id: 'cin_11_caught',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'dramatic',
        textEn:
          'Oh no! Going back took too long! Twelve o’clock rang, her dress turned to gray rags, and angry guards surrounded the steps!',
        textZh:
          '糟了！折返太慢了！十二點鐘聲敲完，禮服變回破衣服，生氣的衛兵已經包圍階梯了！',
        nextNodeId: 'cin_12_crisis',
      },
      cin_12_crisis: {
        id: 'cin_12_crisis',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Shadow on the Stairs',
          titleZh: '第四幕：階梯上的黑影',
          subtitleZh: '繼母冷笑著走上前，想把她帶回暗室',
        },
        textEn:
          'Her stepmother points at Cinderella and yells, "Lock her in the cellar!" Will you protect Cinderella with your guard badge or follow her cold order?',
        textZh:
          '繼母指著灰姑娘大喊：「把她關進地下室！」你要拿衛兵徽章護住灰姑娘，還是聽從她的冷酷命令？',
        choices: [
          {
            id: 'cin_c3_defend',
            labelEn: '"Stand in front of Cinderella and protect her, even if you lose your guard job!"',
            labelZh: '「擋在灰姑娘面前保護她，就算丟掉衛兵工作也沒關係！」',
            toneHintZh: '勇敢護主',
            nextNodeId: 'cin_end_bad',
          },
          {
            id: 'cin_c3_detain',
            labelEn: '"Obey the strict rules and hand Cinderella back to her cruel stepmother..."',
            labelZh: '「遵守規定，把灰姑娘交回給冷酷的繼母看管……」',
            toneHintZh: '黑暗結局',
            nextNodeId: 'cin_end_death',
          },
        ],
      },
      cin_end_good: {
        id: 'cin_end_good',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'Both glass shoes shined together! The Prince smiled warmly at Cinderella under the morning sun, and Toby got a bright gold medal for being polite and brave.',
        textZh:
          '兩隻玻璃鞋完美合為一雙！王子在朝陽下溫柔地向灰姑娘微笑，Toby 也因禮貌與勇氣獲得金色勳章！',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · A Shining Pair',
          titleZh: '好結局：陽光下的水晶盛典',
          cgSubtitleEn: 'Polite words and honesty led Cinderella out of the shadows.',
          summaryZh: '你以禮貌贏得衛兵協助，並在關鍵時刻揭露閣樓真相，迎來幸福婚禮！',
          keyExpression: 'Excuse me / Turn right on ... / Across from',
          atmosphere: 'golden_dawn',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      cin_end_bad: {
        id: 'cin_end_bad',
        speakerEn: 'Toby',
        speakerZh: '小狗 Toby',
        speakerSpecies: 'dog',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'Cinderella stayed out of jail, yet the rain kept falling on the stone streets. Only one cold glass shoe sat alone inside a dusty box.',
        textZh:
          '灰姑娘逃過了牢房，但雨不停落在石頭街道上。只有一隻冰冷的玻璃鞋孤單地躺在積灰的盒子裡。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Rain on Midnight Steps',
          titleZh: '壞結局：雨夜裡孤單的玻璃鞋',
          cgSubtitleEn: 'Only one lonely shoe remained in the dark rainy street.',
          summaryZh: '雖然沒有被抓走，卻錯過了讓王子認出她的機會，留下淡淡遺憾。',
          keyExpression: 'Follow the rules / One lonely shoe',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      cin_end_death: {
        id: 'cin_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'The dark iron door slammed shut forever. Inside the midnight storm, the clocktower hands broke off, and the glass shoe shattered into sharp dust on the snow.',
        textZh:
          '漆黑的鐵門永遠關上了。在午夜風暴中，鐘樓指針斷裂掉落，那隻玻璃鞋在雪地上碎成冰冷的玻璃粉塵。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · Broken Glass at Midnight',
          titleZh: '死亡結局：午夜碎裂的玻璃鞋',
          cgSubtitleEn: 'The clock stopped at twelve, and broken glass froze in the dark snow.',
          summaryZh: '冰冷的規定害她被鎖進暗黑地下室，在風雪中迎來無聲終局。試著「回到抉擇」拯救她吧！',
          keyExpression: 'Slammed shut / Broken glass',
          atmosphere: 'crystal_shatter',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },

  // =========================================================================
  // EPISODE 3: LEO (CAT) — THE BREMEN MUSICIANS (不來梅樂隊)
  // =========================================================================
  {
    id: 'story_leo',
    npcType: 'cat',
    npcName: 'Leo',
    npcRoleZh: '貓咪快遞員',
    fairytaleTagZh: '不來梅樂隊',
    cefrLevel: '國中二年級 · A2–B1',
    estimatedMinutes: 5,
    titleEn: 'The Bremen Band',
    titleZh: '不來梅樂隊',
    synopsisZh: '跟著快遞貓 Leo 和動物樂手搭夜車前往不來梅，用巧妙合奏趕走森林酒館的壞強盜！',
    genreTag: '交通與智取',
    backdrop: 'starlight_rail',
    accentColor: '#0ea5e9',
    rewardCoins: 120,
    rewardProsperity: 45,
    startNodeId: 'br_01',
    totalPathSteps: 19,
    nodes: {
      br_01: {
        id: 'br_01',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act I',
          titleEn: 'Four Animal Friends',
          titleZh: '第一幕：月光下的四位樂手',
          subtitleZh: '通往不來梅音樂廳的夜晚冒險',
        },
        textEn:
          'At sunset, Courier Cat Leo carried his little guitar and met three tired animals—an old donkey, a friendly dog, and a loud rooster.',
        textZh:
          '夕陽西下時，快遞貓 Leo 背著小吉他，遇見了三隻疲憊的動物——老驢子、友善的獵犬，還有一隻大嗓門的公雞。',
        nextNodeId: 'br_02',
      },
      br_02: {
        id: 'br_02',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'Listen up, friends! Nobody wants us at the farm anymore, so let’s travel to Bremen and play music together as a band!',
        textZh:
          '大夥聽好！農場已經不需要我們了，不如我們一起去不來梅組一支動物樂團吧！',
        nextNodeId: 'br_03',
      },
      br_03: {
        id: 'br_03',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'Bremen is still very far away, and the old donkey’s feet really hurt. Here at the train station, how should our band travel tonight?',
        textZh:
          '不來梅還離我們很遠，老驢子的腳也走痛了。在車站這裡，我們今晚要用什麼交通方式過去呢？',
        nextNodeId: 'br_04',
      },
      br_04: {
        id: 'br_04',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'closeup',
        textEn:
          'The last metro leaves in two minutes! Taking the metro costs a few coins, while walking on foot is free but very cold and dark.',
        textZh:
          '末班地鐵兩分鐘後就要開了！搭地鐵需要花幾枚金幣，而步行雖然免費，但森林裡又黑又冷。',
        choices: [
          {
            id: 'br_c1_metro',
            labelEn: '"Let’s share our coins and take the metro to Pine Station, then walk one block!"',
            labelZh: '「湊出大家的金幣搭地鐵到松樹站，再走一個街區！」',
            toneHintZh: '節省體力',
            nextNodeId: 'br_05a',
          },
          {
            id: 'br_c1_foot',
            labelEn: '"Save our coins and walk on foot through the dark forest road!"',
            labelZh: '「把錢省下來，全隊用步行走過黑森林道路！」',
            toneHintZh: '體力耗盡',
            nextNodeId: 'br_05b',
          },
        ],
      },
      br_05a: {
        id: 'br_05a',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'happy',
        cameraShot: 'hero',
        textEn:
          'Great plan! Taking the metro kept everyone warm and strong. Outside Pine Station, we saw a cozy yellow light inside a forest house!',
        textZh:
          '好主意！搭地鐵讓大家都保持溫暖又有精神。走出松樹站後，我們看見森林裡有間屋子透出黃色燈光！',
        nextNodeId: 'br_06',
      },
      br_05b: {
        id: 'br_05b',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'hero',
        textEn:
          'Meow... after three hours on foot in the cold rain, our paws are freezing and our stomachs are noisy! Wait—there is a small wooden house ahead!',
        textZh:
          '喵嗚……在冷雨中步行三個小時後，大家的爪子都凍僵了，肚子也餓得咕嚕叫！等等——前面有間木頭房子！',
        nextNodeId: 'br_06',
      },
      br_06: {
        id: 'br_06',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'wide',
        actBanner: {
          actNumber: 'Act II',
          titleEn: 'The Robbers in the House',
          titleZh: '第二幕：小屋裡的強盜',
          subtitleZh: '溫暖燈光後面，竟然坐著四個壞強盜',
        },
        textEn:
          'Leo climbed a tree and looked through the window. Four scary robbers were eating dinner beside big bags of stolen silver coins!',
        textZh:
          'Leo 爬上樹往窗戶裡看。四個凶惡的強盜正在吃大餐，旁邊放著幾大袋搶來的銀幣！',
        nextNodeId: 'br_07',
      },
      br_07: {
        id: 'br_07',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'excited',
        cameraShot: 'hero',
        textEn:
          'Hey! They stole those coins from the Bremen Music Hall! If we scare those robbers away, we can save the concert and enjoy a warm meal!',
        textZh:
          '嘿！他們把不來梅音樂廳的銀幣偷走了！如果能把強盜嚇跑，就能救下音樂會，還能吃一頓熱騰騰的晚餐！',
        nextNodeId: 'br_07b',
      },
      br_07b: {
        id: 'br_07b',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'hero',
        textEn:
          'The donkey nodded slowly: "My legs are tired, yet I can still kick open any wooden door!" Meanwhile, the rooster watched silently from a tree.',
        textZh:
          '老驢子慢慢點頭：「我的腳雖然累了，但踢開木門還是沒問題！」同時，公雞靜靜在樹枝上把風。',
        nextNodeId: 'br_07c',
      },
      br_07c: {
        id: 'br_07c',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'happy',
        cameraShot: 'closeup',
        textEn:
          'And the dog smelled a small back door next to the kitchen! Every one of us has a special skill tonight.',
        textZh:
          '獵犬也聞出廚房旁邊有一扇小小的後門！今晚我們四個每隻都有特別的本領。',
        nextNodeId: 'br_08',
      },
      br_08: {
        id: 'br_08',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'curious',
        cameraShot: 'closeup',
        textEn:
          'Four animals cannot fight armed robbers face to face, so we need a clever trick! Should we stand on each other’s backs outside the window and sing loudly?',
        textZh:
          '我們四隻動物正面打不過拿武器的強盜，所以要用聰明的計謀！我們要在窗外疊羅漢一起大吼嚇唬他們，還是偷偷溜進後門？',
        choices: [
          {
            id: 'br_c2_stack',
            labelEn: '"Stand tall by the window like a giant monster and play the loudest song together!"',
            labelZh: '「在窗邊疊成巨人怪物的影子，一起奏出最大聲的合奏！」',
            toneHintZh: '經典疊羅漢',
            nextNodeId: 'br_09_stack',
          },
          {
            id: 'br_c2_sneak',
            labelEn: '"Quietly slip into the dark basement alone and hide behind the boxes."',
            labelZh: '「分頭偷偷溜進漆黑的地下室，躲在箱子後面。」',
            toneHintZh: '容易被圍捕',
            nextNodeId: 'br_09_ambush',
          },
        ],
      },
      br_09_stack: {
        id: 'br_09_stack',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'The Midnight Monster Song',
          titleZh: '第三幕：震懾黑夜的怪物合唱',
          subtitleZh: '驢叫、狗吠、貓叫與雞啼同時衝進屋內',
        },
        textEn:
          'One, two, three—HEE-HAW, WOOF, MEOW, COCK-A-DOODLE-DOO! We crashed through the window! Thinking we were a four-headed monster, the robbers ran into the woods in fear!',
        textZh:
          '一、二、三——驢叫、狗吠、貓叫、雞啼！我們撞破窗戶跳進去！強盜以為遇到四頭大怪物，嚇得逃進黑森林裡！',
        nextNodeId: 'br_10_climax',
      },
      br_10_climax: {
        id: 'br_10_climax',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'A Shadow Returns at 3 AM',
          titleZh: '第四幕：凌晨三點回頭的黑影',
          subtitleZh: '一名強盜偷偷摸回門邊查看',
        },
        textEn:
          'At three in the morning, the fireplace goes dark and one robber creeps back inside to look! Quick—what do we do?',
        textZh:
          '凌晨三點，壁爐火光變暗了，有一名強盜偷偷溜回來察看！快——我們怎麼辦？',
        choices: [
          {
            id: 'br_c3_encore',
            labelEn: '"Work as one team in the dark—scratch, kick, bark, and crow all at once!"',
            labelZh: '「在黑暗中團結出擊——貓抓、驢踢、狗咬、雞叫一起上！」',
            toneHintZh: '團結勝利',
            nextNodeId: 'br_end_good',
          },
          {
            id: 'br_c3_quarrel',
            labelEn: '"Argue over who gets more silver coins before fighting him."',
            labelZh: '「在趕走他之前，先為了誰拿比較多銀幣吵起來。」',
            toneHintZh: '內部分裂',
            nextNodeId: 'br_end_bad',
          },
        ],
      },
      br_09_ambush: {
        id: 'br_09_ambush',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'surprised',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act III',
          titleEn: 'Trapped in the Dark Cellar',
          titleZh: '第三幕：黑地窖裡的危機',
          subtitleZh: '頭頂的木門突然被重重甩上',
        },
        textEn:
          'Bad idea! Heavy boots slammed the cellar door shut above us! The angry robbers hold lanterns and surround our tired band in the dark!',
        textZh:
          '糟糕了！沉重的靴子把頭頂的地窖門用力關上！生氣的強盜拿著提燈，將疲累的我們團團圍在黑暗中！',
        nextNodeId: 'br_10_crisis',
      },
      br_10_crisis: {
        id: 'br_10_crisis',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'dramatic',
        actBanner: {
          actNumber: 'Act IV · Climax',
          titleEn: 'Last Song in the Dark',
          titleZh: '第四幕：黑暗裡的最後樂章',
          subtitleZh: '火爐就在旁邊，強盜逼我們交出樂器',
        },
        textEn:
          'The robber leader threatens to burn our instruments in the fire! Do we break the back door with our guitar or drop our music and beg for mercy?',
        textZh:
          '強盜老大威脅要把我們的樂器丟進火裡燒掉！我們要用吉他撞斷後門逃跑，還是放下樂器求饒？',
        choices: [
          {
            id: 'br_c3_breakout',
            labelEn: '"Smash your guitar against the lock and run out into the cold rain!"',
            labelZh: '「用吉他撞開門鎖，冒著冷雨逃進森林！」',
            toneHintZh: '琴毀逃生',
            nextNodeId: 'br_end_bad',
          },
          {
            id: 'br_c3_surrender',
            labelEn: '"Drop your instruments and hope the angry robbers will let you go..."',
            labelZh: '「放下樂器，希望凶狠的強盜會放過我們……」',
            toneHintZh: '黑暗結局',
            nextNodeId: 'br_end_death',
          },
        ],
      },
      br_end_good: {
        id: 'br_end_good',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'proud',
        cameraShot: 'ending',
        textEn:
          'The scared robbers never came back! We returned the silver coins to Bremen and played the happiest concert under the morning sun!',
        textZh:
          '嚇破膽的強盜再也不敢回來了！我們把銀幣還給不來梅，並在清晨的陽光下舉辦了最開心的音樂會！',
        ending: {
          code: 'GOOD',
          category: 'good',
          titleEn: 'True Ending · Music in the Sun',
          titleZh: '好結局：不來梅星夜的音樂會',
          cgSubtitleEn: 'Teamwork turned four lonely friends into heroes of Bremen.',
          summaryZh: '你搭地鐵保存體力並靠團隊疊羅漢趕走強盜，讓動物樂隊登上夢寐以求的舞台！',
          keyExpression: 'Take the metro / Walk one block / Work as a team',
          atmosphere: 'golden_dawn',
          bonusCoins: 35,
          bonusProsperity: 15,
        },
      },
      br_end_bad: {
        id: 'br_end_bad',
        speakerEn: 'Leo',
        speakerZh: '貓咪 Leo',
        speakerSpecies: 'cat',
        voiceGender: 'male',
        mood: 'worried',
        cameraShot: 'ending',
        textEn:
          'Cold rain washed over our broken guitar strings on the muddy road. We escaped alive, yet without teamwork our Bremen dream slipped away.',
        textZh:
          '冷雨淋濕了泥路上的斷裂吉他弦。我們雖然逃了出來，但失去默契的不來梅夢想也悄悄溜走了。',
        ending: {
          code: 'BAD',
          category: 'bad',
          titleEn: 'Shadow Ending · Broken Strings in Rain',
          titleZh: '壞結局：雨夜裡斷裂的琴弦',
          cgSubtitleEn: 'They survived the night, yet their music faded into the dark rain.',
          summaryZh: '雖然平安逃離酒館，但因為分歧或樂器損毀，最後沒能一起站上舞台。',
          keyExpression: 'Broken strings / Cold rain',
          atmosphere: 'moonlit_sorrow',
          bonusCoins: 10,
          bonusProsperity: 5,
        },
      },
      br_end_death: {
        id: 'br_end_death',
        speakerEn: 'Storyteller',
        speakerZh: '說書人',
        speakerSpecies: 'narrator',
        voiceGender: 'male',
        mood: 'tragic',
        cameraShot: 'ending',
        textEn:
          'Cruel robbers never show kindness. Red fire ate the wooden guitar inside the dark basement, and the woods never heard the four friends sing again.',
        textZh:
          '冷酷的強盜從不講仁慈。暗紅火光在漆黑地下室吞掉了木吉他，森林從此再也沒聽見四位朋友的歌聲。',
        ending: {
          code: 'DEATH',
          category: 'death',
          titleEn: 'Dark Ending · Ashes in the Cellar',
          titleZh: '死亡結局：地窖火光中的靜默',
          cgSubtitleEn: 'Dark shadows silenced the band inside the locked cellar.',
          summaryZh: '向強盜低頭讓樂隊葬身於黑暗地窖。點擊「回到抉擇」再試一次吧！',
          keyExpression: 'In the dark / Never heard again',
          atmosphere: 'crimson_abyss',
          bonusCoins: 0,
          bonusProsperity: 0,
        },
      },
    },
  },
];
