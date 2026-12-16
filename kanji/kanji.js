
var DECKS={"Day 1": [{"w": "配る", "r": "くばる", "m": "ဝေငှသည်", "e": ""}, {"w": "気を配る", "r": "きをくばる", "m": "သတိထားသည်", "e": ""}, {"w": "心配する", "r": "しんぱいする", "m": "စိတ်ပူသည်", "e": ""}, {"w": "配分する", "r": "はいぶんする", "m": "ခွဲဝေသည်", "e": ""}, {"w": "渡る", "r": "わたる", "m": "ဖြတ်ကူးသည်", "e": ""}, {"w": "渡り鳥", "r": "わたりどり", "m": "ရွှေ့ပြောင်းငှက်", "e": ""}, {"w": "渡す", "r": "わたす", "m": "လက်ဆင့်ကမ်းသည်", "e": ""}, {"w": "渡し舟", "r": "わたしぶね", "m": "ကူးတို့လှေ", "e": ""}, {"w": "渡航", "r": "とこう", "m": "ရေကြောင်း/လေကြောင်းဖြင့် ခရီးထွက်ခြင်း", "e": ""}, {"w": "招く", "r": "まねく", "m": "ဖိတ်ကြားသည်", "e": ""}, {"w": "手招き", "r": "てまねき", "m": "လက်ယပ်ခေါ်သည်", "e": ""}, {"w": "招待する", "r": "しょうたいする", "m": "ဖိတ်ကြားသည်", "e": ""}, {"w": "招待状", "r": "しょうたいじょう", "m": "ဖိတ်စာ", "e": ""}, {"w": "招集する", "r": "しょうしゅうする", "m": "စည်းဝေးခေါ်ယူသည်", "e": ""}, {"w": "届く", "r": "とどく", "m": "ရောက်ရှိသည်", "e": ""}, {"w": "届ける", "r": "とどける", "m": "ပို့ဆောင်သည်", "e": ""}, {"w": "欠席届", "r": "けっせきとどけ", "m": "ပျက်ကွက်အကြောင်း ကြားစာ", "e": ""}, {"w": "乗車券", "r": "じょうしゃけん", "m": "ယာဉ်လက်မှတ်", "e": ""}, {"w": "入場券", "r": "にゅうじょうけん", "m": "ဝင်ခွင့်လက်မှတ်", "e": ""}, {"w": "定期券", "r": "ていきけん", "m": "သတ်မှတ်ကာလအတွင်း စီးခွင့်ရတဲ့ ရထားလက်မှတ်", "e": ""}, {"w": "旅券", "r": "りょけん", "m": "ပတ်စပို့", "e": ""}, {"w": "株券", "r": "かぶけん", "m": "အစုရှယ်ယာရှင်လက်မှတ်", "e": ""}, {"w": "証券会社", "r": "しょうけんがいしゃ", "m": "စတော့ကုမ္ပဏီ", "e": ""}, {"w": "贈る", "r": "おくる", "m": "ပေးပို့သည်", "e": ""}, {"w": "贈り物", "r": "おくりもの", "m": "လက်ဆောင်", "e": ""}, {"w": "贈答品売り場", "r": "ぞうとうひんうりば", "m": "လက်ဆောင်အရောင်းကောင်တာ", "e": ""}, {"w": "寄贈", "r": "きぞう / きそう", "m": "ပေးပို့ လှူဒါန်းခြင်း", "e": ""}, {"w": "含む", "r": "ふくむ", "m": "ပါဝင်သည်", "e": ""}, {"w": "含める", "r": "ふくめる", "m": "ထည့်သည်", "e": ""}, {"w": "含有量", "r": "がんゆうりょう", "m": "ပါဝင်ပမာဏ", "e": ""}, {"w": "溶ける", "r": "とける", "m": "အရည်ပျော်သည်", "e": ""}, {"w": "溶け込む", "r": "とけこむ", "m": "ပါဝင်အသားကျသည်", "e": ""}, {"w": "溶かす", "r": "とかす", "m": "အရည်ဖျော်သည်", "e": ""}, {"w": "溶く", "r": "とく", "m": "ဖျော်သည်", "e": ""}, {"w": "溶岩", "r": "ようがん", "m": "မီးတောင်ချော်ရည်", "e": ""}, {"w": "丼", "r": "どんぶり", "m": "ပန်းကန်လုံး", "e": ""}, {"w": "天丼", "r": "てんどん", "m": "ထမင်းနှင့် တန်ပုရာဟင်းပွဲ", "e": ""}, {"w": "カツ丼", "r": "カツどん", "m": "ထမင်းနှင့် အသားကြော်ဟင်းပွဲ", "e": ""}, {"w": "うな丼", "r": "うなドン", "m": "ထမင်းနှင့် ငါးရှဉ့်ဟင်းပွဲ", "e": ""}, {"w": "混じる", "r": "まじる", "m": "ရောနှောသည်", "e": ""}, {"w": "混ざる", "r": "まざる", "m": "ရောနှောသည်", "e": ""}, {"w": "混ぜる", "r": "まぜる", "m": "ရောနှောသည်", "e": ""}, {"w": "混む", "r": "こむ", "m": "ကြပ်သည်", "e": ""}, {"w": "混雑", "r": "こんざつ", "m": "ရှုပ်ထွေးခြင်း", "e": ""}, {"w": "混乱", "r": "こんらん", "m": "ရိုဟ်ရော့ဖြစ်ခြင်း", "e": ""}, {"w": "汁", "r": "しる", "m": "ဟင်းရည်၊ စွပ်ပြုတ်", "e": ""}, {"w": "みそ汁", "r": "みそしる", "m": "မီဆိုဟင်းရည်", "e": ""}, {"w": "果汁", "r": "かじゅう", "m": "သစ်သီးဖျော်ရည်", "e": ""}, {"w": "盛る", "r": "もる", "m": "ပြည့်လျှံအောင်ထည့်သည်", "e": ""}, {"w": "大盛", "r": "おおもり", "m": "ပွဲကြီး", "e": ""}, {"w": "盛る", "r": "さかる", "m": "စည်ပင်ထွန်းကားသည်", "e": ""}, {"w": "育ち盛り", "r": "そだちざかり", "m": "ကြီးထွားဖွံ့ဖြိုးဆဲ ကလေး", "e": ""}, {"w": "盛んな", "r": "さかんな", "m": "များပြားသော", "e": ""}, {"w": "盛大な", "r": "せいだいな", "m": "ခမ်းနားထည်ဝါသော", "e": ""}, {"w": "契る", "r": "ちぎる", "m": "ကတိပြုသည်", "e": ""}, {"w": "契約", "r": "けいやく", "m": "စာချုပ်ချုပ်ခြင်း", "e": ""}, {"w": "契約書", "r": "けいやくしょ", "m": "စာချုပ်", "e": ""}, {"w": "契機", "r": "けいき", "m": "အကြောင်းရင်းခံ", "e": ""}, {"w": "家賃", "r": "やちん", "m": "အိမ်လခ", "e": ""}, {"w": "運賃", "r": "うんちん", "m": "သွားလာစရိတ်", "e": ""}, {"w": "賃金", "r": "ちんぎん", "m": "လုပ်ခ၊ လစာ", "e": ""}, {"w": "賃貸", "r": "ちんたい", "m": "အငှား", "e": ""}, {"w": "証明", "r": "しょうめい", "m": "သက်သေပြခြင်း", "e": ""}, {"w": "証言", "r": "しょうげん", "m": "သက်သေထွက်ဆိုခြင်း", "e": ""}, {"w": "保証人", "r": "ほしょうにん", "m": "အာမခံပေးသူ", "e": ""}, {"w": "身分証明書", "r": "みぶんしょうめいしょ", "m": "ကိုယ်ရေးအထောက်အထား သက်သေခံကတ်ပြား", "e": ""}, {"w": "免許証", "r": "めんきょしょう", "m": "လိုင်စင်", "e": ""}, {"w": "越す", "r": "こす", "m": "ကျော်လွန်သည်", "e": ""}, {"w": "年越しそば", "r": "としこしそば", "m": "နှစ်သစ်ကူးတွင် စားသုံးသော သက်ရည်ခေါက်ဆွဲ", "e": ""}, {"w": "追い越す", "r": "おいこす", "m": "ကျော်တက်သည်", "e": ""}, {"w": "越える", "r": "こえる", "m": "ကျော်လွန်သည်", "e": ""}, {"w": "優越感", "r": "ゆうえつかん", "m": "မိမိသည် သူများထက် သာလွန်ကြောင်း လွှမ်းယူကြည့်ခြင်း", "e": ""}, {"w": "仮の住まい", "r": "かりのすまい", "m": "ယာယီနေစရာ", "e": ""}, {"w": "仮免許", "r": "かりめんきょ", "m": "ယာယီလိုင်စင်", "e": ""}, {"w": "仮名", "r": "かな", "m": "စာလုံး", "e": ""}, {"w": "仮定する", "r": "かていする", "m": "ယူဆသည်", "e": ""}, {"w": "仮説", "r": "かせつ", "m": "ယူဆချက်", "e": ""}, {"w": "仮病", "r": "けびょう", "m": "နေမကောင်းဟန်ဆောင်ခြင်း", "e": ""}, {"w": "地域", "r": "ちいき", "m": "ဒေသ", "e": ""}, {"w": "区域", "r": "くいき", "m": "နေရာအပိုင်းအခြား", "e": ""}, {"w": "領域", "r": "りょういき", "m": "ပိုင်နက်", "e": ""}, {"w": "流域", "r": "りゅういき", "m": "(မြစ်) ရေစီးနေရာအပိုင်းအခြား", "e": ""}, {"w": "方針", "r": "ほうしん", "m": "လမ်းစဉ်", "e": ""}, {"w": "沸かす", "r": "わかす", "m": "ဆူပွက်စေသည်", "e": ""}, {"w": "触れる", "r": "ふれる", "m": "ထိတွေ့သည်၊ ပါဝင်ပတ်သက်သည်", "e": ""}, {"w": "帽子", "r": "ぼうし", "m": "ဦးထုပ်", "e": ""}, {"w": "移動", "r": "いどう", "m": "ရွှေ့ပြောင်းသွားလာခြင်း", "e": ""}, {"w": "郊外", "r": "こうがい", "m": "မြို့ပြင်ဝေးရာအရပ်", "e": ""}, {"w": "鈍い", "r": "にぶい", "m": "တုံးသော", "e": ""}, {"w": "鋭い", "r": "するどい", "m": "ချွန်သော", "e": ""}, {"w": "詰める", "r": "つめる", "m": "အပြည့်အသိပ်ထည့်သည်", "e": ""}, {"w": "詰まる", "r": "つまる", "m": "ပိတ်ဆို့နေသည်", "e": ""}, {"w": "在庫", "r": "ざいこ", "m": "ဂိုဒေါင်လက်ကျန်", "e": ""}, {"w": "倉庫", "r": "そうこ", "m": "ဂိုဒေါင်", "e": ""}, {"w": "栄養", "r": "えいよう", "m": "အာဟာရ", "e": ""}], "Day 2": [{"w": "雑音", "r": "ざつおん", "m": "ဆူညံသံ", "e": ""}, {"w": "雑談", "r": "ざつだん", "m": "ပေါ့ပေါ့ပါးပါး စကားပြောခြင်း", "e": ""}, {"w": "複雑な", "r": "ふくざつな", "m": "ရှုပ်ထွေးသော", "e": ""}, {"w": "雑巾", "r": "ぞうきん", "m": "လက်နီဝတ်", "e": ""}, {"w": "お雑煮", "r": "おぞうに", "m": "နှစ်သစ်ကူးတွင် စားသော ဟင်းရည်", "e": ""}, {"w": "雑誌", "r": "ざっし", "m": "မဂ္ဂဇင်း", "e": ""}, {"w": "ファッション誌", "r": "ファッションし", "m": "ဖက်ရှင်မဂ္ဂဇင်း", "e": ""}, {"w": "日誌", "r": "にっし", "m": "နေ့စဉ်ဂျာနယ်", "e": ""}, {"w": "文芸誌", "r": "ぶんげいし", "m": "စာပေမဂ္ဂဇင်း", "e": ""}, {"w": "刊行", "r": "かんこう", "m": "စာအုပ်ထုတ်ဝေခြင်း", "e": ""}, {"w": "朝刊", "r": "ちょうかん", "m": "နံနက်ခင်းသတင်းစာ", "e": ""}, {"w": "夕刊", "r": "ゆうかん", "m": "ညနေသတင်းစာ", "e": ""}, {"w": "日刊紙", "r": "にっかんし", "m": "နေ့စဉ်သတင်းစာ", "e": ""}, {"w": "週刊誌", "r": "しゅうかんし", "m": "အပတ်စဉ်သတင်းစာ", "e": ""}, {"w": "創刊号", "r": "そうかんごう", "m": "ပထမဆုံးထုတ်ဝေခြင်း", "e": ""}, {"w": "並ぶ", "r": "ならぶ", "m": "တန်းစီသည်", "e": ""}, {"w": "並べる", "r": "ならべる", "m": "တန်းစီထားသည်၊ စီချထားသည်", "e": ""}, {"w": "並びに", "r": "ならびに", "m": "နှင့်", "e": ""}, {"w": "並", "r": "なみ", "m": "သာမန်၊ ပျမ်းမျှ", "e": ""}, {"w": "人並", "r": "ひとなみ", "m": "သာမန်လူအဆင့်", "e": ""}, {"w": "並列", "r": "へいれつ", "m": "တန်းစီခြင်း", "e": ""}, {"w": "巻く", "r": "まく", "m": "ပတ်သည်၊ လိပ်သည်", "e": ""}, {"w": "のり巻き", "r": "のりまき", "m": "ရေညှိထမင်းလိပ်", "e": ""}, {"w": "右巻き", "r": "みぎまき", "m": "နာရီလက်တံအတိုင်း လည်ခြင်း", "e": ""}, {"w": "虎の巻", "r": "とらのまき", "m": "လျှို့ဝှက်လမ်းညွှန်စာအုပ်", "e": ""}, {"w": "上巻", "r": "じょうかん", "m": "ပထမတွဲ", "e": ""}, {"w": "全巻", "r": "ぜんかん", "m": "စာအုပ်အတွဲအားလုံး", "e": ""}, {"w": "著す", "r": "あらわす", "m": "ရေးသားသည်", "e": ""}, {"w": "著しい", "r": "いちじるしい", "m": "ထင်ရှားသော", "e": ""}, {"w": "著名人", "r": "ちょめいじん", "m": "နာမည်ကြီးသူ", "e": ""}, {"w": "著書", "r": "ちょしょ", "m": "စာအုပ်စာပေ", "e": ""}, {"w": "著者", "r": "ちょしゃ", "m": "စာရေးဆရာ", "e": ""}, {"w": "名著", "r": "めいちょ", "m": "နာမည်ကြီးစာအုပ်", "e": ""}, {"w": "居る", "r": "いる", "m": "နေထိုင်သည်", "e": ""}, {"w": "居間", "r": "いま", "m": "ဧည့်ခန်း", "e": ""}, {"w": "居留守", "r": "いるす", "m": "အိမ်တွင်မရှိဟန်ဆောင်ခြင်း", "e": ""}, {"w": "芝居", "r": "しばい", "m": "ပြဇာတ်", "e": ""}, {"w": "居酒屋", "r": "いざかや", "m": "အရက်ဆိုင်၊ ဘား", "e": ""}, {"w": "住居", "r": "じゅうきょ", "m": "နေအိမ်", "e": ""}, {"w": "同居", "r": "どうきょ", "m": "အတူနေထိုင်ခြင်း", "e": ""}, {"w": "皇居", "r": "こうきょ", "m": "နန်းတော်", "e": ""}, {"w": "庭", "r": "にわ", "m": "ခြံဝန်း", "e": ""}, {"w": "校庭", "r": "こうてい", "m": "ကျောင်းဝန်း", "e": ""}, {"w": "日本庭園", "r": "にほんていえん", "m": "ဂျပန်စတိုင်ပန်းခြံ", "e": ""}, {"w": "家庭", "r": "かてい", "m": "အိမ်ထောင်စု", "e": ""}, {"w": "清い", "r": "きよい", "m": "ကြည်လင်စင်ကြယ်သော", "e": ""}, {"w": "清まる", "r": "きよまる", "m": "စင်ကြယ်သွားသည်", "e": ""}, {"w": "清める", "r": "きよめる", "m": "စင်ကြယ်အောင်လုပ်သည်၊ သန့်စင်သည်", "e": ""}, {"w": "清書", "r": "せいしょ", "m": "အချောပြန်ရေးခြင်း", "e": ""}, {"w": "掃く", "r": "はく", "m": "လှဲကျင်းသည်", "e": ""}, {"w": "掃除", "r": "そうじ", "m": "သန့်ရှင်းရေး", "e": ""}, {"w": "清掃", "r": "せいそう", "m": "သန့်ရှင်းရေးလုပ်ခြင်း", "e": ""}, {"w": "一掃", "r": "いっそう", "m": "ဖယ်ရှားရှင်းလင်းခြင်း", "e": ""}, {"w": "整える", "r": "ととのえる", "m": "ပြင်ဆင်စီစဉ်သည်", "e": ""}, {"w": "整う", "r": "ととのう", "m": "ပြင်ဆင်ပြီးဖြစ်သည်၊ အဆင်သင့်ဖြစ်သည်", "e": ""}, {"w": "整理", "r": "せいり", "m": "သပ်သပ်ရပ်ရပ်ဖြစ်အောင် လုပ်ခြင်း", "e": ""}, {"w": "整理整頓", "r": "せいりせいとん", "m": "စနစ်တကျ စီစဉ်ပြီး ဖြစ်အောင်လုပ်ခြင်း", "e": ""}, {"w": "汚す", "r": "よごす", "m": "ညစ်ပတ်အောင်လုပ်သည်", "e": ""}, {"w": "汚れる", "r": "よごれる", "m": "ညစ်ပတ်သွားသည်", "e": ""}, {"w": "汚い", "r": "きたない", "m": "ညစ်ပတ်သော", "e": ""}, {"w": "汚す", "r": "けがす", "m": "ညစ်ပတ်စေသည်", "e": ""}, {"w": "汚れる", "r": "けがれる", "m": "ညစ်နွမ်းသွားသည်", "e": ""}, {"w": "汚らわしい", "r": "けがらわしい", "m": "ညစ်ပတ်သော", "e": ""}, {"w": "汚職", "r": "おしょく", "m": "မသမာခြင်း", "e": ""}, {"w": "塩分", "r": "えんぶん", "m": "ဆားဓာတ်၊ အငန်ဓာတ်", "e": ""}, {"w": "調節", "r": "ちょうせつ", "m": "ထိန်းညှိခြင်း", "e": ""}, {"w": "木綿", "r": "もめん", "m": "ချည်ထည်", "e": ""}, {"w": "高層", "r": "こうそう", "m": "အထပ်မြင့်", "e": ""}, {"w": "隅", "r": "すみ", "m": "ချောင်၊ အတွင်းထောင့်", "e": ""}, {"w": "対応", "r": "たいおう", "m": "ရင်ဆိုင်တုံ့ပြန်ခြင်း၊ ဖြေရှင်းခြင်း", "e": ""}, {"w": "深刻な", "r": "しんこくな", "m": "လေးနက်သော", "e": ""}, {"w": "逆さ", "r": "さかさ", "m": "ပြောင်းပြန်", "e": ""}, {"w": "柔軟な", "r": "じゅうなんな", "m": "ပျော့ပျောင်းသော", "e": ""}, {"w": "競技", "r": "きょうぎ", "m": "ယှဉ်ပြိုင်ခြင်း", "e": ""}, {"w": "納得する", "r": "なっとくする", "m": "လက်သင့်ခံသည်၊ နားလည်သဘောပေါက်သည်", "e": ""}, {"w": "お越しください", "r": "おこしください", "m": "လာပါ", "e": ""}], "Day 3": [{"w": "駐在", "r": "ちゅうざい", "m": "နေထိုင်ခြင်း", "e": ""}, {"w": "駐車禁止", "r": "ちゅうしゃきんし", "m": "ကားမရပ်ရ", "e": ""}, {"w": "駐日大使", "r": "ちゅうにちたいし", "m": "ဂျပန်နိုင်ငံဆိုင်ရာ သံအမတ်", "e": ""}, {"w": "輪", "r": "わ", "m": "စက်ဝိုင်း", "e": ""}, {"w": "指輪", "r": "ゆびわ", "m": "လက်စွပ်", "e": ""}, {"w": "花輪", "r": "はなわ", "m": "ပန်းကုံးခွေ", "e": ""}, {"w": "車輪", "r": "しゃりん", "m": "ကားဘီး", "e": ""}, {"w": "三輪車", "r": "さんりんしゃ", "m": "သုံးဘီးယာဉ်", "e": ""}, {"w": "駐輪", "r": "ちゅうりん", "m": "စက်ဘီးရပ်ခြင်း", "e": ""}, {"w": "前輪", "r": "ぜんりん", "m": "ရှေ့ဘီး", "e": ""}, {"w": "後輪", "r": "こうりん", "m": "နောက်ဘီး", "e": ""}, {"w": "一輪", "r": "いちりん", "m": "ဘီးတစ်ဘီး", "e": ""}, {"w": "港", "r": "みなと", "m": "ဆိပ်ကမ်း", "e": ""}, {"w": "神戸港", "r": "こうべこう", "m": "ကိုဘေးဆိပ်ကမ်း", "e": ""}, {"w": "漁港", "r": "ぎょこう", "m": "ငါးဖမ်းဆိပ်ကမ်း", "e": ""}, {"w": "出港", "r": "しゅっこう", "m": "ဆိပ်ကမ်းမှ ထွက်ခွာခြင်း", "e": ""}, {"w": "空港", "r": "くうこう", "m": "လေဆိပ်", "e": ""}, {"w": "香港", "r": "ほんこん", "m": "ဟောင်ကောင်မြို့", "e": ""}, {"w": "到着", "r": "とうちゃく", "m": "ဆိုက်ရောက်ခြင်း", "e": ""}, {"w": "到達", "r": "とうたつ", "m": "ဆိုက်ရောက်ခြင်း", "e": ""}, {"w": "殺到", "r": "さっとう", "m": "စုပြုံ၀င်လာခြင်း", "e": ""}, {"w": "用意周到", "r": "よういしゅうとう", "m": "ကောင်းမွန်စွာ ကြိုတင်ပြင်ဆင်ခြင်း", "e": ""}, {"w": "途中", "r": "とちゅう", "m": "လမ်းတစ်ဝက်", "e": ""}, {"w": "発展途上国", "r": "はってんとじょうこく", "m": "ဖွံ့ဖြိုးဆဲနိုင်ငံ", "e": ""}, {"w": "中途半端", "r": "ちゅうとはんぱ", "m": "တစ်ဝက်တစ်ပျက်", "e": ""}, {"w": "途方にくれる", "r": "とほうにくれる", "m": "ဘာဆက်လုပ်ရမှန်းမသိ ဖြစ်သည်", "e": ""}, {"w": "前途多難", "r": "ぜんとたなん", "m": "အခက်အခဲများစွာ ဖြစ်ခြင်း", "e": ""}, {"w": "過ぎる", "r": "すぎる", "m": "ကျော်လွန်သည်", "e": ""}, {"w": "過ごす", "r": "すごす", "m": "အချိန်ကုန်ဆုံးစေသည်", "e": ""}, {"w": "過つ", "r": "あやまつ", "m": "မှားသည်", "e": ""}, {"w": "過ち", "r": "あやまち", "m": "အမှား", "e": ""}, {"w": "通過", "r": "つうか", "m": "ဖြတ်သန်းသွားခြင်း", "e": ""}, {"w": "過去", "r": "かこ", "m": "အတိတ်", "e": ""}, {"w": "過半数", "r": "かはんすう", "m": "အများစုသော", "e": ""}, {"w": "切符", "r": "きっぷ", "m": "လက်မှတ်", "e": ""}, {"w": "音符", "r": "おんぷ", "m": "ဂီတနုတ်", "e": ""}, {"w": "符号", "r": "ふごう", "m": "သင်္ကေတ", "e": ""}, {"w": "停車", "r": "ていしゃ", "m": "ယာဉ်ရပ်ခြင်း", "e": ""}, {"w": "停留所", "r": "ていりゅうじょ", "m": "ယာဉ်ရပ်ရန်နေရာ", "e": ""}, {"w": "各駅停車", "r": "かくえきていしゃ", "m": "ဘူတာတိုင်းရပ်သည့် ရထား", "e": ""}, {"w": "停止", "r": "ていし", "m": "ရပ်တန့်ခြင်း", "e": ""}, {"w": "停滞", "r": "ていたい", "m": "ကြန့်ကြာခြင်း", "e": ""}, {"w": "停学", "r": "ていがく", "m": "ကျောင်းထုတ်ခံရခြင်း၊ ကျောင်းနားခံရခြင်း", "e": ""}, {"w": "停戦", "r": "ていせん", "m": "အပစ်အခတ်ရပ်ခြင်း", "e": ""}, {"w": "停電", "r": "ていでん", "m": "မီးပျက်ခြင်း", "e": ""}, {"w": "目標", "r": "もくひょう", "m": "ရည်ရွယ်ချက်", "e": ""}, {"w": "標準", "r": "ひょうじゅん", "m": "စံနှုန်း", "e": ""}, {"w": "道路標識", "r": "どうろひょうしき", "m": "လမ်းဆိုင်းဘုတ်", "e": ""}, {"w": "標本", "r": "ひょうほん", "m": "ဥပမာ၊ နမူနာ", "e": ""}, {"w": "標語", "r": "ひょうご", "m": "ဆောင်ပုဒ်၊ ကြွေးကြော်သံ", "e": ""}, {"w": "普通", "r": "ふつう", "m": "သာမန်၊ ပုံမှန်", "e": ""}, {"w": "普段着", "r": "ふだんぎ", "m": "နေ့စဉ်ဝတ် အဝတ်အစား", "e": ""}, {"w": "普及", "r": "ふきゅう", "m": "ပျံ့နှံ့လာခြင်း", "e": ""}, {"w": "普遍的", "r": "ふへんてき", "m": "အများဆုံးဖြစ်သော၊ ဘက်စုံဖြစ်သော", "e": ""}, {"w": "刻む", "r": "きざむ", "m": "ပါးပါးလှီးသည်", "e": ""}, {"w": "彫刻", "r": "ちょうこく", "m": "ပန်းပု", "e": ""}, {"w": "遅刻", "r": "ちこく", "m": "နောက်ကျခြင်း", "e": ""}, {"w": "時刻", "r": "じこく", "m": "အချိန်ကာလ", "e": ""}, {"w": "定刻", "r": "ていこく", "m": "သတ်မှတ်အချိန်", "e": ""}, {"w": "深刻な", "r": "しんこくな", "m": "လေးနက်သော", "e": ""}, {"w": "違う", "r": "ちがう", "m": "မှားယွင်းသည်", "e": ""}, {"w": "違える", "r": "ちがえる", "m": "မှားယွင်းစေသည်", "e": ""}, {"w": "交通違反", "r": "こうつういはん", "m": "ယာဉ်စည်းကမ်း ချိုးဖောက်ခြင်း", "e": ""}, {"w": "違法", "r": "いほう", "m": "ဥပဒေချိုးဖောက်ခြင်း", "e": ""}, {"w": "相違点", "r": "そういてん", "m": "ကွာခြားချက်", "e": ""}, {"w": "違和感", "r": "いわかん", "m": "သက်တောင့်သက်သာ မရှိသော", "e": ""}, {"w": "漁業", "r": "ぎょぎょう", "m": "ငါးဖမ်းလုပ်ငန်း", "e": ""}, {"w": "漁村", "r": "ぎょそん", "m": "တံငါရွာ", "e": ""}, {"w": "漁港", "r": "ぎょこう", "m": "ငါးဖမ်းဆိပ်ကမ်း", "e": ""}, {"w": "漁船", "r": "ぎょせん", "m": "ငါးဖမ်းလှေ", "e": ""}, {"w": "漁", "r": "りょう", "m": "ငါးဖမ်းခြင်း", "e": ""}, {"w": "漁師", "r": "りょうし", "m": "ငါးဖမ်းသမား", "e": ""}, {"w": "大漁", "r": "たいりょう", "m": "ငါးများစွာ ရရှိခြင်း", "e": ""}, {"w": "輸出", "r": "ゆしゅつ", "m": "တင်ပို့ခြင်း", "e": ""}, {"w": "輸入", "r": "ゆにゅう", "m": "တင်သွင်းခြင်း", "e": ""}, {"w": "輸送", "r": "ゆそう", "m": "သယ်ယူပို့ဆောင်ခြင်း", "e": ""}, {"w": "輸血", "r": "ゆけつ", "m": "သွေးသွင်းခြင်း", "e": ""}, {"w": "空輸", "r": "くうゆ", "m": "လေကြောင်းဖြင့် ပို့ခြင်း", "e": ""}, {"w": "密輸", "r": "みつゆ", "m": "မှောင်ခို", "e": ""}, {"w": "新製品", "r": "しんせいひん", "m": "ထုတ်ကုန်သစ်", "e": ""}, {"w": "製作", "r": "せいさく", "m": "ထုတ်လုပ်ခြင်း", "e": ""}, {"w": "イタリア製", "r": "イタリアせい", "m": "အီတလီနိုင်ငံထုတ်", "e": ""}, {"w": "製造年月日", "r": "せいぞうねんがっぴ", "m": "ထုတ်လုပ်သည့်ရက်စွဲ", "e": ""}, {"w": "木製", "r": "もくせい", "m": "သစ်သားဖြင့် ပြုလုပ်ခြင်း", "e": ""}, {"w": "複製", "r": "ふくせい", "m": "ပြန်လည်ပြုလုပ်၊ ထုတ်လုပ်ခြင်း", "e": ""}, {"w": "郵便局", "r": "ゆうびんきょく", "m": "စာတိုက်", "e": ""}, {"w": "郵便", "r": "ゆうびん", "m": "စာပို့ခြင်း", "e": ""}, {"w": "郵送", "r": "ゆうそう", "m": "ပို့ခြင်း", "e": ""}, {"w": "航海", "r": "こうかい", "m": "ရွက်လွှင့်ခြင်း", "e": ""}, {"w": "航空機", "r": "こうくうき", "m": "လေယာဉ်", "e": ""}, {"w": "航空便", "r": "こうくうびん", "m": "လေကြောင်းစာ", "e": ""}, {"w": "航路", "r": "こうろ", "m": "ရေ၊ လေလမ်းကြောင်း", "e": ""}, {"w": "欠航", "r": "けっこう", "m": "လေယာဉ်မထွက်ခြင်း", "e": ""}, {"w": "難航", "r": "なんこう", "m": "ရေလမ်းကြမ်းခြင်း", "e": ""}, {"w": "金融機関", "r": "きんゆうきかん", "m": "ငွေရေးကြေးရေးယန္တရား", "e": ""}, {"w": "融資", "r": "ゆうし", "m": "ငွေထုတ်ချေးပေးခြင်း", "e": ""}, {"w": "融合", "r": "ゆうごう", "m": "ပေါင်းဆုံခြင်း", "e": ""}, {"w": "融点", "r": "ゆうてん", "m": "အရည်ပျော်မှတ်", "e": ""}, {"w": "融通", "r": "ゆうずう", "m": "ချေးပေးခြင်း", "e": ""}, {"w": "踊る", "r": "おどる", "m": "ကခုန်သည်", "e": ""}, {"w": "舞う", "r": "まう", "m": "ကခုန်သည်၊ တမျှမျှ ရစ်ဝဲကျသည်", "e": ""}, {"w": "目印", "r": "めじるし", "m": "ထင်ရှားသည့်အမှတ်အသား", "e": ""}, {"w": "賢い", "r": "かしこい", "m": "ဉာဏ်ကောင်းသော", "e": ""}, {"w": "貴重な", "r": "きちょうな", "m": "တန်ဖိုးကြီးမားသော", "e": ""}, {"w": "典型的な", "r": "てんけいてきな", "m": "စံနမူနာယူလောက်သော", "e": ""}, {"w": "尊重する", "r": "そんちょうする", "m": "လေးစားသည်", "e": ""}, {"w": "偉大な", "r": "いだいな", "m": "ကြီးကျယ်ခမ်းနားသော", "e": ""}, {"w": "責める", "r": "せめる", "m": "အပြစ်တင်သည်", "e": ""}, {"w": "攻める", "r": "せめる", "m": "တိုက်ခိုက်သည်", "e": ""}, {"w": "浅い", "r": "あさい", "m": "(ရေ)တိမ်သော၊ (အတွေ့အကြုံ)နည်းသော", "e": ""}, {"w": "救助", "r": "きゅうじょ", "m": "ကူညီကယ်ဆယ်ခြင်း", "e": ""}, {"w": "寄る", "r": "よる", "m": "လမ်းကြုံဝင်သည်", "e": ""}], "Day 4": [{"w": "戻る", "r": "もどる", "m": "ပြန်လှည့်သည်", "e": ""}, {"w": "後戻り", "r": "あともどり", "m": "နောက်ပြန်လှည့်ခြင်း", "e": ""}, {"w": "戻す", "r": "もどす", "m": "ပြန်ထားသည်", "e": ""}, {"w": "払い戻す", "r": "はらいもどす", "m": "ငွေပြန်ပေးသည်", "e": ""}, {"w": "返戻", "r": "へんれい", "m": "ပြန်ပေးခြင်း", "e": ""}, {"w": "換わる", "r": "かわる", "m": "လဲလှယ်သည်", "e": ""}, {"w": "換える", "r": "かえる", "m": "လဲလှယ်သည်", "e": ""}, {"w": "換気", "r": "かんき", "m": "လေဝင်လေထွက်", "e": ""}, {"w": "交換", "r": "こうかん", "m": "လဲလှယ်ခြင်း", "e": ""}, {"w": "変換", "r": "へんかん", "m": "လဲလှယ်ခြင်း", "e": ""}, {"w": "気分転換", "r": "きぶんてんかん", "m": "စိတ်အပြောင်းအလဲ", "e": ""}, {"w": "払う", "r": "はらう", "m": "ငွေပေးချေသည်", "e": ""}, {"w": "前払い", "r": "まえばらい", "m": "ကြိုတင်ငွေပေးချေခြင်း", "e": ""}, {"w": "支払い", "r": "しはらい", "m": "ငွေပေးချေခြင်း", "e": ""}, {"w": "払拭", "r": "ふっしょく", "m": "သုတ်ခြင်း", "e": ""}, {"w": "込む", "r": "こむ", "m": "အပြည့်ဖြစ်သည်", "e": ""}, {"w": "税込み", "r": "ぜいこみ", "m": "အခွန်ပါဝင်ပြီးသား", "e": ""}, {"w": "詰め込む", "r": "つめこむ", "m": "အပြည့်ထည့်သည်", "e": ""}, {"w": "黙り込む", "r": "だまりこむ", "m": "နှုတ်ပိတ်သည်", "e": ""}, {"w": "込める", "r": "こめる", "m": "အပြည့်ထည့်သည်", "e": ""}, {"w": "両方", "r": "りょうほう", "m": "နှစ်ဘက်စလုံး", "e": ""}, {"w": "両側", "r": "りょうがわ", "m": "နှစ်ဘက်", "e": ""}, {"w": "両手", "r": "りょうて", "m": "လက်နှစ်ဘက်", "e": ""}, {"w": "両親", "r": "りょうしん", "m": "မိဘနှစ်ပါး", "e": ""}, {"w": "車両", "r": "しゃりょう", "m": "ဘီးတပ်ယာဉ်", "e": ""}, {"w": "両立", "r": "りょうりつ", "m": "နှစ်ခုလုံးလုပ်ဆောင်ခြင်း", "e": ""}, {"w": "替わる", "r": "かわる", "m": "လဲလှယ်အစားထိုးသည်", "e": ""}, {"w": "替える", "r": "かえる", "m": "လဲလှယ်အစားထိုးသည်", "e": ""}, {"w": "両替", "r": "りょうがえ", "m": "ငွေလဲခြင်း", "e": ""}, {"w": "交代する", "r": "こうたいする", "m": "လဲလှယ်အစားထိုးသည်", "e": ""}, {"w": "為替レート", "r": "かわせレート", "m": "ငွေလဲလှယ်နှုန်း", "e": ""}, {"w": "照る", "r": "てる", "m": "နေထိုးသည်", "e": ""}, {"w": "照らす", "r": "てらす", "m": "နေထိုးသည်", "e": ""}, {"w": "照れる", "r": "てれる", "m": "ရှက်ရွံ့သည်", "e": ""}, {"w": "照明", "r": "しょうめい", "m": "အလင်းထွန်းခြင်း", "e": ""}, {"w": "残高照会", "r": "ざんだかしょうかい", "m": "ဘဏ်ထဲက ငွေပမာဏ စစ်ခြင်း", "e": ""}, {"w": "参照", "r": "さんしょう", "m": "ရည်ညွှန်းယူခြင်း", "e": ""}, {"w": "対象", "r": "たいしょう", "m": "ရည်ရွယ်ဦးတည်ခြင်း", "e": ""}, {"w": "預かる", "r": "あずかる", "m": "အပ်နှံခြင်းကို လက်ခံသည်", "e": ""}, {"w": "預ける", "r": "あずける", "m": "အပ်နှံသည်", "e": ""}, {"w": "預金", "r": "よきん", "m": "ဘဏ်ငွေစု", "e": ""}, {"w": "普通預金", "r": "ふつうよきん", "m": "သာမန်ဘဏ်အကောင့်", "e": ""}, {"w": "札", "r": "ふだ", "m": "ကတ်ပြား", "e": ""}, {"w": "名札", "r": "なふだ", "m": "နာမည်ကတ်ပြား", "e": ""}, {"w": "千円札", "r": "せんえんさつ", "m": "ယန်း ၁၀၀၀ တန်ငွေစက္ကူ", "e": ""}, {"w": "札束", "r": "さつたば", "m": "ပိုက်ဆံအုပ်", "e": ""}, {"w": "改札口", "r": "かいさつぐち", "m": "လက်မှတ်စစ်ပေါက်", "e": ""}, {"w": "表札", "r": "ひょうさつ", "m": "အိမ်အဝင် နာမည်ကတ်ပြား", "e": ""}, {"w": "貨幣", "r": "かへい", "m": "ငွေကြေး", "e": ""}, {"w": "硬貨", "r": "こうか", "m": "ငွေအကြွေစေ့", "e": ""}, {"w": "通貨", "r": "つうか", "m": "ငွေကြေး", "e": ""}, {"w": "外貨", "r": "がいか", "m": "နိုင်ငံခြားငွေကြေး", "e": ""}, {"w": "金貨", "r": "きんか", "m": "ငွေဒင်္ဂါး", "e": ""}, {"w": "貨物列車", "r": "かもつれっしゃ", "m": "ကုန်တင်ရထား", "e": ""}, {"w": "雑貨", "r": "ざっか", "m": "နေ့စဉ်သုံးအထွေထွေ ပစ္စည်း", "e": ""}, {"w": "百貨店", "r": "ひゃっかてん", "m": "ကုန်တိုက်", "e": ""}, {"w": "手帳", "r": "てちょう", "m": "အိတ်ဆောင်မှတ်စုစာအုပ်", "e": ""}, {"w": "通帳", "r": "つうちょう", "m": "ဘဏ်ငွေစုစာအုပ်", "e": ""}, {"w": "記帳", "r": "きちょう", "m": "စာရင်းသွင်းခြင်း", "e": ""}, {"w": "帳簿", "r": "ちょうぼ", "m": "စာရင်းစာအုပ်", "e": ""}, {"w": "帳消し", "r": "ちょうけし", "m": "ပယ်ဖျက်ခြင်း", "e": ""}, {"w": "振る", "r": "ふる", "m": "လှုပ်ရမ်းသည်", "e": ""}, {"w": "振られる", "r": "ふられる", "m": "လမ်းခွဲခံရသည်", "e": ""}, {"w": "振れる", "r": "ふれる", "m": "လှုပ်ရမ်းသည်", "e": ""}, {"w": "腕を振るう", "r": "うでをふるう", "m": "အရည်အချင်းပြသသည်", "e": ""}, {"w": "経営不振", "r": "けいえいふしん", "m": "လုပ်ငန်းစီးပွားရေး မကောင်းခြင်း", "e": ""}, {"w": "振動", "r": "しんどう", "m": "လှုပ်ရမ်းခြင်း", "e": ""}, {"w": "振り込み", "r": "ふりこみ", "m": "ဘဏ်မှတစ်ဆင့် ငွေပေးချေခြင်း", "e": ""}, {"w": "口座振替", "r": "こうざふりかえ", "m": "ဘဏ်မှတစ်ဆင့် ငွေပေးချေခြင်း", "e": ""}, {"w": "得る", "r": "える", "m": "ရရှိသည်", "e": ""}, {"w": "刺激", "r": "しげき", "m": "လှုံ့ဆော်ခြင်း", "e": ""}, {"w": "アジア系", "r": "アジアけい", "m": "အာရှ အနွယ်ဝင်၊ မျိုးရိုး", "e": ""}, {"w": "収入", "r": "しゅうにゅう", "m": "ဝင်ငွေ", "e": ""}, {"w": "地位", "r": "ちい", "m": "ရာထူးနေရာ", "e": ""}, {"w": "基礎", "r": "きそ", "m": "အခြေခံ", "e": ""}, {"w": "頼もしい", "r": "たのもしい", "m": "အားကိုးရသော", "e": ""}, {"w": "複数", "r": "ふくすう", "m": "အများအပြား", "e": ""}, {"w": "副作用", "r": "ふくさよう", "m": "ဘေးထွက်ဆိုးကျိုး", "e": ""}, {"w": "副委員", "r": "ふくいいん", "m": "ဒု အဖွဲ့ဆောင်", "e": ""}, {"w": "資格", "r": "しかく", "m": "အရည်အချင်း", "e": ""}, {"w": "勢い", "r": "いきおい", "m": "အရှိန်အဟုန်", "e": ""}], "Day 5": [{"w": "桜", "r": "さくら", "m": "ဆာကူရာပန်း", "e": ""}, {"w": "夜桜", "r": "よざくら", "m": "ညဆာကူရာပန်း", "e": ""}, {"w": "桜前線", "r": "さくらぜんせん", "m": "ဆာကူရာပန်း ပွင့်ချိန် မျဉ်းကြောင်း", "e": ""}, {"w": "桜エビ", "r": "さくらエビ", "m": "ပုစွန်အသေးအမျိုးအစားတစ်မျိုး", "e": ""}, {"w": "桜桃", "r": "おうとう", "m": "ချယ်ရီသီး", "e": ""}, {"w": "梅", "r": "うめ", "m": "ဂျပန်ဆီးသီးတစ်မျိုး", "e": ""}, {"w": "梅干し", "r": "うめぼし", "m": "ဂျပန်ဆီးသီးခြောက်", "e": ""}, {"w": "梅酒", "r": "うめしゅ", "m": "ဂျပန်ဆီးသီးအရက်", "e": ""}, {"w": "梅雨前線", "r": "ばいうぜんせん", "m": "မိုးရာသီ မျဉ်းကြောင်း", "e": ""}, {"w": "梅雨", "r": "つゆ", "m": "မိုးကာလ", "e": ""}, {"w": "松の木", "r": "まつのき", "m": "ထင်းရူးပင်တစ်မျိုး", "e": ""}, {"w": "松ぼっくり", "r": "まつぼっくり", "m": "ထင်းရူးသီး", "e": ""}, {"w": "門松", "r": "かどまつ", "m": "နှစ်သစ်ကူးတွင် အိမ်ရှေ့တွင် အလှဆင်သော ထင်းရူးပင်", "e": ""}, {"w": "松竹梅", "r": "しょうちくばい", "m": "ထင်းရူး၊ ဝါးနှင့် ဆီးသီးပင် ပါဝင်သော အထိမ်းအမှတ်", "e": ""}, {"w": "杉の木", "r": "すぎのき", "m": "ဂျပန်ထင်းရူး အနွယ်ဝင် တစ်မျိုး", "e": ""}, {"w": "杉の花粉", "r": "すぎのかふん", "m": "ဂျပန်ထင်းရူးဝတ်မှုန်", "e": ""}, {"w": "美しい", "r": "うつくしい", "m": "လှပသော", "e": ""}, {"w": "美", "r": "び", "m": "လှပခြင်း", "e": ""}, {"w": "美容室", "r": "びようしつ", "m": "အလှပြင်ဆိုင်", "e": ""}, {"w": "美人", "r": "びじん", "m": "လှပသူ", "e": ""}, {"w": "香る", "r": "かおる", "m": "မွှေးသည်", "e": ""}, {"w": "香り", "r": "かおり", "m": "မွှေးရနံ့", "e": ""}, {"w": "香水", "r": "こうすい", "m": "ရေမွှေး", "e": ""}, {"w": "香辛料", "r": "こうしんりょう", "m": "ဟင်းခတ်အမွှေးအကြိုင်", "e": ""}, {"w": "芳香剤", "r": "ほうこうざい", "m": "air freshener", "e": ""}, {"w": "脱げる", "r": "ぬげる", "m": "ကျွတ်သည်", "e": ""}, {"w": "脱ぐ", "r": "ぬぐ", "m": "ချွတ်သည်", "e": ""}, {"w": "脱衣所", "r": "だついじょ", "m": "အဝတ်လဲခန်း", "e": ""}, {"w": "離脱", "r": "りだつ", "m": "နှုတ်ထွက်ခြင်း", "e": ""}, {"w": "脱税", "r": "だつぜい", "m": "အခွန်ရှောင်ခြင်း", "e": ""}, {"w": "脱線", "r": "だっせん", "m": "ရထားလမ်းချော်ခြင်း", "e": ""}, {"w": "脱退", "r": "だったい", "m": "နှုတ်ထွက်ခြင်း", "e": ""}, {"w": "脱する", "r": "だっする", "m": "ထွက်ပြေးသည်၊ နှုတ်ထွက်သည်", "e": ""}, {"w": "掛かる", "r": "かかる", "m": "ချိတ်ဆွဲသည်", "e": ""}, {"w": "掛ける", "r": "かける", "m": "ဆွဲသည်၊ ချိတ်သည်", "e": ""}, {"w": "掛け算", "r": "かけざん", "m": "အမြှောက်ကိန်း", "e": ""}, {"w": "気掛かりなこと", "r": "きがかりなこと", "m": "စိတ်ပူစရာကိစ္စ", "e": ""}, {"w": "姿", "r": "すがた", "m": "ပုံစံ", "e": ""}, {"w": "着物姿", "r": "きものすがた", "m": "ကီမိုနိုဝတ်ထားခြင်း", "e": ""}, {"w": "容姿", "r": "ようし", "m": "အပြင်ပန်းသဏ္ဌာန်", "e": ""}, {"w": "勢い", "r": "いきおい", "m": "အရှိန်အဟုန်", "e": ""}, {"w": "国際情勢", "r": "こくさいじょうせい", "m": "နိုင်ငံတကာ အနေအထား", "e": ""}, {"w": "姿勢", "r": "しせい", "m": "ကိုယ်နေဟန်ထား", "e": ""}, {"w": "勢力", "r": "せいりょく", "m": "ခွန်အား", "e": ""}, {"w": "大勢の人", "r": "おおぜいのひと", "m": "လူအမြောက်အများ", "e": ""}, {"w": "柔らかな", "r": "やわらかな", "m": "နူးညံ့သော", "e": ""}, {"w": "柔らかい", "r": "やわらかい", "m": "နူးညံ့သော", "e": ""}, {"w": "柔道", "r": "じゅうどう", "m": "ဂျူဒိုပညာ", "e": ""}, {"w": "柔和な", "r": "にゅうわな", "m": "နူးညံ့သော", "e": ""}, {"w": "軟らかな", "r": "やわらかな", "m": "နူးညံ့သော", "e": ""}, {"w": "軟らかい", "r": "やわらかい", "m": "နူးညံ့သော", "e": ""}, {"w": "柔軟な", "r": "じゅうなんな", "m": "နူးညံ့သော", "e": ""}, {"w": "柔軟剤", "r": "じゅうなんざい", "m": "အဝတ်ပျော့ဆေး", "e": ""}, {"w": "軟化", "r": "なんか", "m": "နူးညံ့လာခြင်း", "e": ""}, {"w": "固まる", "r": "かたまる", "m": "မာကျောလာသည်", "e": ""}, {"w": "固める", "r": "かためる", "m": "မာကျောလာစေသည်", "e": ""}, {"w": "固い", "r": "かたい", "m": "မာကျောသော", "e": ""}, {"w": "固体", "r": "こたい", "m": "အစိုင်အခဲ", "e": ""}, {"w": "固定", "r": "こてい", "m": "အတည်တကျဖြစ်ခြင်း", "e": ""}, {"w": "純情な人", "r": "じゅんじょうなひと", "m": "စိတ်နှလုံးဖြူစင်သော လူ", "e": ""}, {"w": "純粋な心", "r": "じゅんすいなこころ", "m": "ဖြူစင်သော စိတ်နှလုံး", "e": ""}, {"w": "単純な", "r": "たんじゅんな", "m": "ရိုးရှင်းလွယ်ကူသော", "e": ""}, {"w": "快い", "r": "こころよい", "m": "သာယာဖွယ်ဖြစ်သော", "e": ""}, {"w": "快適な", "r": "かいてきな", "m": "သာယာဖွယ်ဖြစ်သော", "e": ""}, {"w": "快調", "r": "かいちょう", "m": "အခြေအနေကောင်းခြင်း", "e": ""}, {"w": "快気祝い", "r": "かいきいわい", "m": "နေပြန်ကောင်းလာခြင်း အထိမ်းအမှတ်", "e": ""}, {"w": "甘える", "r": "あまえる", "m": "ချွဲသည်", "e": ""}, {"w": "甘やかす", "r": "あまやかす", "m": "အလိုလိုက်သည်", "e": ""}, {"w": "甘い", "r": "あまい", "m": "ချိုသော", "e": ""}, {"w": "甘酒", "r": "あまざけ", "m": "အရက်ချို", "e": ""}, {"w": "甘味料", "r": "かんみりょう", "m": "အချိုအရသာ ဖြည့်စွက်သော ပစ္စည်း", "e": ""}, {"w": "濃い", "r": "こい", "m": "ထူသော၊ ထက်သော၊ လေးသော", "e": ""}, {"w": "濃厚な", "r": "のうこうな", "m": "ထူသော၊ ထက်သော၊ လေးသော", "e": ""}, {"w": "濃淡", "r": "のうたん", "m": "အထူအပါး၊ အလင်းအမှောင်", "e": ""}, {"w": "薄める", "r": "うすめる", "m": "ဖျော့စေသည်၊ ပါးစေသည်", "e": ""}, {"w": "薄まる", "r": "うすまる", "m": "ဖျော့သည်၊ ပါးသည်", "e": ""}, {"w": "薄らぐ", "r": "うすらぐ", "m": "ပါးလာသည်", "e": ""}, {"w": "薄れる", "r": "うすれる", "m": "မှိန်လာသည်", "e": ""}, {"w": "薄い", "r": "うすい", "m": "ပါးသော", "e": ""}, {"w": "薄型", "r": "うすがた", "m": "ပါးသည့်ပုံစံ", "e": ""}, {"w": "軽薄な", "r": "けいはくな", "m": "ပါးလွှာသော၊ ပေါ့ပျက်သော", "e": ""}, {"w": "適する", "r": "てきする", "m": "သင့်လျော်သည်", "e": ""}, {"w": "快い", "r": "こころよい", "m": "စိတ်ကြည်နူးဖွယ်ကောင်းသော", "e": ""}, {"w": "快適な", "r": "かいてきな", "m": "သက်သောင့်သက်သာဖြစ်သော", "e": ""}, {"w": "抜ける", "r": "ぬける", "m": "ကျွတ်ထွက်နေသည်၊ လွတ်ထွက်နေသည်", "e": ""}, {"w": "区域", "r": "くいき", "m": "နယ်မြေ၊ ဒေသ", "e": ""}, {"w": "底", "r": "そこ", "m": "အောက်ခြေ၊ အနက်ဆုံး နေရာ", "e": ""}, {"w": "群れ", "r": "むれ", "m": "အုပ်စု", "e": ""}, {"w": "爆発", "r": "ばくはつ", "m": "ပေါက်ကွဲခြင်း", "e": ""}, {"w": "強引", "r": "ごういん", "m": "အတင်းအကြပ်", "e": ""}, {"w": "震える", "r": "ふるえる", "m": "တုန်လှုပ်သည်", "e": ""}, {"w": "恐怖", "r": "きょうふ", "m": "ကြောက်ရွံ့မှု", "e": ""}, {"w": "消毒", "r": "しょうどく", "m": "ပိုးသတ်ခြင်း", "e": ""}, {"w": "捕まえる", "r": "つかまえる", "m": "ဖမ်းသည်", "e": ""}]};
var DECK_NAMES=Object.keys(DECKS).sort(function(a,b){return (parseInt(a.replace(/\D/g,""),10)||0)-(parseInt(b.replace(/\D/g,""),10)||0)});
var LATEST_DECK=DECK_NAMES[DECK_NAMES.length-1];
var CARDS=DECKS[LATEST_DECK];
var queue=[],known=0,total=CARDS.length,current=null;
var flipEl=document.getElementById('flip');
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function streak(){
  var today=new Date().toDateString(),last=localStorage.getItem('km_last'),n=parseInt(localStorage.getItem('km_streak')||'0',10);
  if(last!==today){
    var y=new Date(Date.now()-864e5).toDateString();
    n=(last===y)?n+1:1;
    localStorage.setItem('km_last',today);localStorage.setItem('km_streak',String(n));
  }
  document.getElementById('streak').textContent=n+' day streak';
}
function show(){
  if(!queue.length){finish();return}
  current=queue[0];
  flipEl.classList.remove('flipped');
  var w=document.getElementById('word');
  w.textContent=current.w;
  w.className='word'+(current.w.length>3?' small':'');
  document.getElementById('reading').textContent=current.r;
  document.getElementById('meaning').textContent=current.m;
  document.getElementById('en').textContent=current.e;
  document.getElementById('bar').style.width=(known/total*100)+'%';
  document.getElementById('ptext').textContent='ရပြီး '+known+' / '+total+' · ကျန်သေး '+queue.length+' ကတ်';
}
function answer(ok){
  if(!current)return;
  queue.shift();
  if(ok){known++}else{queue.push(current)}
  show();
}
function finish(){
  document.getElementById('study').style.display='none';
  var d=document.getElementById('done');d.style.display='block';
  document.getElementById('doneText').textContent='ကတ် '+total+' ကတ်လုံး ရသွားပြီ 🌸 မနက်ဖြန် ထပ်ကျက်ရင် streak ဆက်တက်မယ် bro!';
}
function start(shuf){
  queue=CARDS.slice();if(shuf)shuffle(queue);
  known=0;
  document.getElementById('done').style.display='none';
  document.getElementById('study').style.display='block';
  show();
}
flipEl.addEventListener('click',function(){flipEl.classList.toggle('flipped')});
document.getElementById('knowBtn').addEventListener('click',function(){answer(true)});
document.getElementById('againBtn').addEventListener('click',function(){answer(false)});
document.getElementById('shuffleBtn').addEventListener('click',function(){start(true)});
document.getElementById('resetBtn').addEventListener('click',function(){start(false)});
document.getElementById('againAllBtn').addEventListener('click',function(){start(true)});
document.addEventListener('keydown',function(e){
  if(e.code==='Space'){e.preventDefault();flipEl.classList.toggle('flipped')}
  else if(e.key==='ArrowRight'){answer(true)}
  else if(e.key==='ArrowLeft'){answer(false)}
});

var picker=document.getElementById('deckPicker');
function deckBtn(name,label,count,cls){
  var b=document.createElement('button');b.className='tool '+cls;b.dataset.deck=name;
  b.setAttribute('aria-label',name+' deck, '+count+' cards');
  var t=document.createElement('span');t.className='decknum';t.textContent=label;
  var c=document.createElement('span');c.className='deckcount';c.textContent=count;
  b.appendChild(t);b.appendChild(c);
  b.addEventListener('click',function(){
    CARDS=name==='All'?Object.values(DECKS).flat():DECKS[name];
    total=CARDS.length;
    document.getElementById('deckName').textContent=name+' · '+total;
    start(true);
  });
  return b;
}
var allCount=Object.values(DECKS).reduce(function(n,d){return n+d.length},0);
picker.appendChild(deckBtn('All','All · အကုန်',allCount,'deckall'));
/* Group days by study week (6 days/week) so 30+ decks stay compact */
var WEEK=6;
for(var wi=0;wi<DECK_NAMES.length;wi+=WEEK){
  var group=DECK_NAMES.slice(wi,wi+WEEK);
  if(DECK_NAMES.length>WEEK){
    var gl=document.createElement('p');gl.className='deckgroup';
    gl.textContent='Week '+(wi/WEEK+1)+' · '+group[0]+'–'+group[group.length-1];
    picker.appendChild(gl);
  }
  var grid=document.createElement('div');grid.className='deckgrid';
  group.forEach(function(name){
    var num=name.replace(/\D/g,'')||name;
    grid.appendChild(deckBtn(name,num,DECKS[name].length,'deckchip'));
  });
  picker.appendChild(grid);
}
var autoSpeak=localStorage.getItem('km_auto')!=='0';
var autoBtn=document.getElementById('autoBtn');
function paintAuto(){autoBtn.textContent=autoSpeak?'Auto: ON':'Auto: OFF';autoBtn.classList.toggle('on',autoSpeak)}
paintAuto();
autoBtn.addEventListener('click',function(){
  autoSpeak=!autoSpeak;localStorage.setItem('km_auto',autoSpeak?'1':'0');paintAuto();
  if(autoSpeak)speakCurrent();
});
function speakCurrent(){
  if(!current||!('speechSynthesis' in window))return;
  var u=new SpeechSynthesisUtterance(current.w);u.lang='ja-JP';u.rate=0.85;
  var v=speechSynthesis.getVoices().find(function(x){return x.lang&&x.lang.indexOf('ja')===0});
  if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u);
}
document.getElementById('speakBtn').addEventListener('click',speakCurrent);
var _show=show;
show=function(){_show();if(autoSpeak&&current)setTimeout(speakCurrent,250);};
flipEl.addEventListener('click',function(){if(autoSpeak&&flipEl.classList.contains('flipped'))speakCurrent();});
document.getElementById('deckName').textContent=LATEST_DECK+' · '+total;
streak();start(true);

;

var SB_URL='https://gwwcukneqambfnznijgz.supabase.co';
var SB_KEY='sb_publishable__EPognvT3U2dH6AGfdnhGQ_xJu2rks3';
var deviceId=localStorage.getItem('km_device');
if(!deviceId){deviceId='dev-'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('km_device',deviceId);}
var curDeck=LATEST_DECK;
document.getElementById('deckPicker').addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('button'):null;
  if(b&&b.dataset.deck)curDeck=b.dataset.deck;
});
function sbSave(word,known){
  fetch(SB_URL+'/rest/v1/card_progress?on_conflict=device_id,deck,word',{
    method:'POST',
    headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json','Prefer':'resolution=merge-duplicates'},
    body:JSON.stringify({device_id:deviceId,deck:curDeck,word:word,known:known,updated_at:new Date().toISOString()})
  }).catch(function(){});
}
var _answer=answer;
answer=function(ok){ if(current)sbSave(current.w,ok); _answer(ok); };
document.getElementById('knowBtn').onclick=function(){answer(true)};
document.getElementById('againBtn').onclick=function(){answer(false)};
function restoreProgress(){
  var deckFilter=curDeck==='All'?'':'&deck=eq.'+encodeURIComponent(curDeck);
  fetch(SB_URL+'/rest/v1/card_progress?device_id=eq.'+encodeURIComponent(deviceId)+'&known=eq.true'+deckFilter+'&select=word',{
    headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY}
  }).then(function(r){return r.json()}).then(function(rows){
    if(!Array.isArray(rows))return;
    var saved=document.getElementById('savedMsg');
    if(saved)saved.textContent=rows.length?'☁️ ဒီ deck မှာ ရပြီး '+rows.length+' ကတ် sync ဖြစ်နေပြီ':'';
    if(!rows.length||!queue.length)return;
    var done={};rows.forEach(function(r){done[r.word]=true});
    var before=queue.length;
    queue=queue.filter(function(c){return !done[c.w]});
    known=Math.min(total,known+(before-queue.length));
    show();
  }).catch(function(){});
}

;

(function(){
  var sb=window.supabase.createClient(SB_URL,SB_KEY);
  var msg=document.getElementById('authMsg');
  function show(user){
    document.getElementById('authLoggedOut').style.display=user?'none':'flex';
    document.getElementById('authLoggedIn').style.display=user?'block':'none';
    if(user){document.getElementById('authWho').textContent=user.email;deviceId='user-'+user.id;restoreProgress();}else{deviceId=localStorage.getItem('km_device');}
  }
  sb.auth.getSession().then(function(r){show(r.data.session?r.data.session.user:null)});
  sb.auth.onAuthStateChange(function(e,session){show(session?session.user:null)});
  document.getElementById('authSignup').onclick=function(){
    var em=document.getElementById('authEmail').value.trim(),pw=document.getElementById('authPass').value;
    if(!em||pw.length<6){msg.textContent='email + password (6+) ထည့်ပါ';return}
    sb.auth.signUp({email:em,password:pw}).then(function(r){
      msg.textContent=r.error?r.error.message:'Account ရပြီ 🎉 login ဝင်လို့ရပြီ';
    });
  };
  document.getElementById('authLogin').onclick=function(){
    var em=document.getElementById('authEmail').value.trim(),pw=document.getElementById('authPass').value;
    sb.auth.signInWithPassword({email:em,password:pw}).then(function(r){
      msg.textContent=r.error?r.error.message:'Welcome back bro 🌸';
    });
  };
  document.getElementById('authLogout').onclick=function(){sb.auth.signOut();msg.textContent='';};
})();

/* ===== SRS + Wrong-only + Quiz + Search + PWA ===== */
(function(){
  var srs=JSON.parse(localStorage.getItem('km_srs')||'{}');
  var wrongSet=JSON.parse(localStorage.getItem('km_wrong')||'{}');
  var knownSet=JSON.parse(localStorage.getItem('km_known')||'{}');
  function save(){localStorage.setItem('km_srs',JSON.stringify(srs));localStorage.setItem('km_wrong',JSON.stringify(wrongSet));localStorage.setItem('km_known',JSON.stringify(knownSet));}
  function dueCount(){
    var now=Date.now(),n=0;
    CARDS.forEach(function(c){if(!srs[c.w]||srs[c.w].due<=now)n++});
    document.getElementById('dueChip').textContent='SRS due: '+n;
  }
  var _ans=answer;
  answer=function(ok){
    if(current){
      var now=Date.now(),s=srs[current.w]||{iv:0};
      if(ok){s.iv=s.iv?s.iv*2.2:1;knownSet[current.w]=1;delete wrongSet[current.w];}
      else{s.iv=0;wrongSet[current.w]=1;delete knownSet[current.w];}
      s.due=now+(ok?s.iv*864e5:600000);
      srs[current.w]=s;save();dueCount();
    }
    _ans(ok);
  };
  document.getElementById('knowBtn').onclick=function(){answer(true)};
  document.getElementById('againBtn').onclick=function(){answer(false)};

  function showCards(){document.getElementById('quizBox').style.display='none';document.getElementById('flip').style.display='block';}
  document.getElementById('modeCards').onclick=function(){showCards();start(true);};
  document.getElementById('modeWrong').onclick=function(){
    showCards();
    var wrong=CARDS.filter(function(c){return wrongSet[c.w]});
    if(!wrong.length){alert('မှားထားတဲ့ ကတ် မရှိသေးဘူး bro 🎉');return}
    queue=shuffle(wrong.slice());known=0;total=queue.length;
    document.getElementById('done').style.display='none';
    document.getElementById('study').style.display='block';
    show();
  };

  /* Quiz — AI confusable distractors (cached + prefetched), deck fallback */
  var quizScore=0,quizTotal=0,quizCard=null,quizSeq=0,prefetched=null;
  var distCache={};
  try{distCache=JSON.parse(localStorage.getItem('km_distractors')||'{}');}catch(e){distCache={};}
  function distKey(card,askReading){return card.w+'|'+(askReading?'r':'m');}
  function fetchDistractors(card,askReading){
    var key=distKey(card,askReading);
    if(distCache[key])return Promise.resolve(distCache[key]);
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort();},25000):null;
    return fetch('/api/quiz-distractors',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({word:card.w,reading:card.r,meaning:card.m,type:askReading?'reading':'meaning'}),
      signal:ctrl?ctrl.signal:undefined
    }).then(function(r){
      if(timer)clearTimeout(timer);
      if(!r.ok)throw new Error('http '+r.status);
      return r.json();
    }).then(function(d){
      if(!d||!Array.isArray(d.options)||d.options.length<3)throw new Error('bad options');
      var opts=d.options.slice(0,3);
      distCache[key]=opts;
      try{localStorage.setItem('km_distractors',JSON.stringify(distCache));}catch(e){}
      return opts;
    }).catch(function(e){if(timer)clearTimeout(timer);throw e;});
  }
  function deckDistractors(correct,askReading){
    var opts=[];
    while(opts.length<3){
      var c=CARDS[Math.floor(Math.random()*CARDS.length)];
      var v=askReading?c.r:c.m;
      if(v!==correct&&opts.indexOf(v)<0)opts.push(v);
    }
    return opts;
  }
  function pickQuestion(){
    return {card:CARDS[Math.floor(Math.random()*CARDS.length)],askReading:Math.random()<0.5};
  }
  function prefetchNext(){
    var q=pickQuestion();
    prefetched={q:q,promise:fetchDistractors(q.card,q.askReading).catch(function(){return null;})};
  }
  function nextQuiz(){
    var seq=++quizSeq;
    var q=(prefetched&&prefetched.q)?prefetched.q:pickQuestion();
    var pending=prefetched?prefetched.promise:null;
    prefetched=null;
    quizCard=q.card;
    var askReading=q.askReading;
    document.getElementById('quizWord').textContent=quizCard.w;
    document.getElementById('quizQ').textContent=askReading?'အသံထွက် ရွေးပါ':'အဓိပ္ပာယ် ရွေးပါ';
    var correct=askReading?quizCard.r:quizCard.m;
    var box=document.getElementById('quizOpts');
    box.innerHTML='';
    for(var i=0;i<4;i++){
      var s=document.createElement('button');s.className='tool skeleton';s.disabled=true;s.textContent='✦ AI စဉ်းစားနေတယ်…';
      box.appendChild(s);
    }
    var cardRef=quizCard;
    (pending||fetchDistractors(cardRef,askReading).catch(function(){return null;}))
    .then(function(aiOpts){
      if(seq!==quizSeq)return; /* a newer question superseded this one */
      var wrong=(aiOpts&&aiOpts.length>=3)?aiOpts.slice(0,3):deckDistractors(correct,askReading);
      var opts=shuffle([correct].concat(wrong));
      box.innerHTML='';
      var answered=false;
      opts.forEach(function(o){
        var b=document.createElement('button');b.className='tool';b.textContent=o;
        b.onclick=function(){
          if(answered)return;answered=true;
          quizTotal++;
          if(o===correct){quizScore++;b.classList.add('right');knownSet[cardRef.w]=1;delete wrongSet[cardRef.w];}
          else{b.classList.add('wrong');wrongSet[cardRef.w]=1;
            Array.prototype.forEach.call(box.children,function(x){if(x.textContent===correct)x.classList.add('right')});}
          save();
          document.getElementById('quizScore').textContent='🎯 '+quizScore+' / '+quizTotal;
          current=cardRef;if(typeof speakCurrent==='function')speakCurrent();
          setTimeout(nextQuiz,1100);
        };
        box.appendChild(b);
      });
      prefetchNext(); /* warm the next question while user answers */
    });
  }
  document.getElementById('modeQuiz').onclick=function(){
    document.getElementById('flip').style.display='none';
    document.getElementById('quizBox').style.display='block';
    quizScore=0;quizTotal=0;
    document.getElementById('quizScore').textContent='';
    nextQuiz();
  };

  /* Search + filter */
  function renderSearch(){
    var q=document.getElementById('searchBox').value.trim().toLowerCase();
    var f=document.getElementById('filterSel').value;
    var ul=document.getElementById('searchList');ul.innerHTML='';
    if(!q&&f==='all'){return}
    var hits=CARDS.filter(function(c){
      if(f==='known'&&!knownSet[c.w])return false;
      if(f==='unknown'&&!wrongSet[c.w])return false;
      if(!q)return true;
      return c.w.toLowerCase().indexOf(q)>=0||c.r.toLowerCase().indexOf(q)>=0||c.m.toLowerCase().indexOf(q)>=0;
    }).slice(0,50);
    if(!hits.length){ul.innerHTML='<li class="m">မတွေ့ဘူး bro</li>';return}
    hits.forEach(function(c){
      var li=document.createElement('li');
      var b=document.createElement('b');b.textContent=c.w;li.appendChild(b);
      li.appendChild(document.createTextNode(' '));
      var r=document.createElement('span');r.className='r';r.textContent=c.r;li.appendChild(r);
      li.appendChild(document.createTextNode(' — '));
      var m=document.createElement('span');m.className='m';m.textContent=c.m;li.appendChild(m);
      if(knownSet[c.w])li.appendChild(document.createTextNode(' ✅'));
      if(wrongSet[c.w])li.appendChild(document.createTextNode(' ❌'));
      ul.appendChild(li);
    });
  }
  document.getElementById('searchBox').addEventListener('input',renderSearch);
  document.getElementById('filterSel').addEventListener('change',renderSearch);

  dueCount();
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}
})();

/* Simplify: collapsible auth + search */
(function(){
  var ab=document.getElementById('authBox');
  document.getElementById('authToggle').onclick=function(){
    ab.style.display=ab.style.display==='none'?'block':'none';
  };
  var ss=document.getElementById('searchSection');
  document.getElementById('searchToggle').onclick=function(){
    ss.style.display=ss.style.display==='none'?'block':'none';
    if(ss.style.display==='block')document.getElementById('searchBox').focus();
  };
  /* If already logged in, show who in toggle */
  setInterval(function(){
    var who=document.getElementById('authWho');
    var t=document.getElementById('authToggle');
    if(who&&who.textContent)t.textContent='✅ '+who.textContent;
  },2000);
})();

/* AI example sentence (NVIDIA via Cloudflare Pages Function /api/ai-example).
   The API key never reaches the browser; on GitHub Pages there is no
   function, so this fails gracefully with a Burmese message. */
(function(){
  var btn=document.getElementById('aiBtn');
  var box=document.getElementById('aiBox');
  var sEl=document.getElementById('aiSentence');
  var rEl=document.getElementById('aiReading');
  var tEl=document.getElementById('aiTranslation');
  if(!btn||!box)return;
  var cache={};
  function hide(){box.style.display='none';}
  function showMsg(msg){
    box.style.display='block';
    sEl.textContent=msg;rEl.textContent='';tEl.textContent='';
  }
  function showResult(d){
    box.style.display='block';
    sEl.textContent=d.sentence||'';
    rEl.textContent=d.reading||'';
    tEl.textContent=d.translation||'';
  }
  ['knowBtn','againBtn','shuffleBtn','resetBtn','deckPicker'].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.addEventListener('click',hide);
  });
  btn.addEventListener('click',function(){
    if(!current)return;
    var card=current;
    if(cache[card.w]){showResult(cache[card.w]);return;}
    btn.disabled=true;
    showMsg('🤖 AI စဉ်းစားနေတယ်…');
    fetch('/api/ai-example',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({word:card.w,reading:card.r,meaning:card.m})
    }).then(function(res){
      return res.json().catch(function(){return null;}).then(function(data){
        return {ok:res.ok,status:res.status,data:data};
      });
    }).then(function(r){
      btn.disabled=false;
      if(r.ok&&r.data&&r.data.sentence){
        cache[card.w]=r.data;
        if(current===card)showResult(r.data);
      }else if(r.data&&r.data.error==='key_not_configured'){
        showMsg('🔑 AI key မထည့်ရသေးဘူး bro — Cloudflare မှာ NVIDIA_API_KEY secret ထည့်ပြီးမှ အလုပ်လုပ်မယ်။');
      }else if(r.status===429||(r.data&&r.data.error==='rate_limited')){
        showMsg('⏳ AI limit ပြည့်သွားပြီ bro — တစ်မိနစ်လောက် စောင့်ပြီး ထပ်နှိပ်ကြည့်။');
      }else{
        showMsg('😅 AI 例文 မရဘူး bro — winpaing.pages.dev ကနေ ဝင်ကြည့်ပါ (GitHub Pages မှာ AI မရဘူး)။');
      }
    }).catch(function(){
      btn.disabled=false;
      showMsg('😅 AI 例文 မရဘူး bro — winpaing.pages.dev ကနေ ဝင်ကြည့်ပါ (GitHub Pages မှာ AI မရဘူး)။');
    });
  });
})();

/* ===== Mobile menu sheet (UI only; no study logic changed) ===== */
(function(){
  var wrap=document.getElementById('sheetWrap');
  function open(){wrap.style.display='block';}
  function close(){wrap.style.display='none';}
  document.getElementById('menuBtn').addEventListener('click',open);
  document.getElementById('sheetClose').addEventListener('click',close);
  document.getElementById('sheetBg').addEventListener('click',close);
  /* Choosing a deck/mode/shuffle/reset closes the sheet back to the card */
  ['deckPicker','modeCards','modeQuiz','modeWrong','shuffleBtn','resetBtn'].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.addEventListener('click',function(e){
      if(id==='deckPicker'&&!(e.target.closest&&e.target.closest('button')))return;
      close();
    });
  });
  /* Quiz mode: hide the know/unknown buttons; cards/wrong bring them back */
  var actions=document.getElementById('actions');
  document.getElementById('modeQuiz').addEventListener('click',function(){actions.style.display='none';});
  ['modeCards','modeWrong'].forEach(function(id){
    document.getElementById(id).addEventListener('click',function(){actions.style.display='flex';});
  });
  /* AI button sits on the card back — don't flip the card when tapping it */
  /* Active highlight: current deck + mode */
  function paintOn(container,btn){
    container.querySelectorAll('.tool').forEach(function(b){b.classList.toggle('on',b===btn);});
  }
  var picker=document.getElementById('deckPicker');
  picker.querySelectorAll('.tool').forEach(function(b){
    if(b.dataset.deck===LATEST_DECK)b.classList.add('on');
    b.addEventListener('click',function(){paintOn(picker,b);});
  });
  var modeBtns=['modeCards','modeQuiz','modeWrong'].map(function(id){return document.getElementById(id);});
  modeBtns[0].classList.add('on');
  modeBtns.forEach(function(b){
    b.addEventListener('click',function(){
      modeBtns.forEach(function(x){x.classList.toggle('on',x===b);});
    });
  });
  var ai=document.getElementById('aiBtn');
  if(ai)ai.addEventListener('click',function(e){e.stopPropagation();},true);
})();
