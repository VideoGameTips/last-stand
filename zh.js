// The Chinese words of this game. Every text it shows is looked up here while the language of
// sushigamelab.com is Chinese (docs/game-standard.md there). A line that is missing stays English.
(() => {
  // The game writes the names of places in capitals too.
  const places = {
    'Indonesia': '印度尼西亚', 'Argentina': '阿根廷', 'South Africa': '南非', 'Mexico': '墨西哥', 'Saudi Arabia': '沙特阿拉伯', 'Türkiye': '土耳其', 'Brazil': '巴西', 'Italy': '意大利', 'France': '法国', 'Germany': '德国',
    'Canada': '加拿大', 'Australia': '澳大利亚', 'South Korea': '韩国', 'India': '印度', 'United Kingdom': '英国', 'Japan': '日本', 'Russia': '俄罗斯', 'China': '中国', 'United States': '美国', 'North Korea': '朝鲜', 'Israel': '以色列', 'Iran': '伊朗',
    'Egypt': '埃及', 'Ukraine': '乌克兰', 'Pakistan': '巴基斯坦', 'Vietnam': '越南', 'Thailand': '泰国', 'Spain': '西班牙', 'Poland': '波兰', 'Greece': '希腊', 'Singapore': '新加坡', 'Philippines': '菲律宾', 'Nigeria': '尼日利亚', 'Kenya': '肯尼亚',

    'Jakarta': '雅加达', 'Buenos Aires': '布宜诺斯艾利斯', 'Pretoria': '比勒陀利亚', 'Mexico City': '墨西哥城', 'Riyadh': '利雅得', 'Ankara': '安卡拉', 'Brasília': '巴西利亚', 'Rome': '罗马', 'Paris': '巴黎', 'Berlin': '柏林', 'Ottawa': '渥太华',
    'Canberra': '堪培拉', 'Seoul': '首尔', 'New Delhi': '新德里', 'London': '伦敦', 'Tokyo': '东京', 'Moscow': '莫斯科', 'Beijing': '北京', 'Washington D.C.': '华盛顿', 'Pyongyang': '平壤', 'Jerusalem': '耶路撒冷', 'Tehran': '德黑兰', 'Cairo': '开罗',
    'Kyiv': '基辅', 'Islamabad': '伊斯兰堡', 'Hanoi': '河内', 'Bangkok': '曼谷', 'Madrid': '马德里', 'Warsaw': '华沙', 'Athens': '雅典', 'Manila': '马尼拉', 'Abuja': '阿布贾', 'Nairobi': '内罗毕',

    'Pandemic Zone Alpha': '头号疫区', 'Area 51': '51 区', 'Chernobyl': '切尔诺贝利', 'Death Valley': '死亡谷', 'Atacama': '阿塔卡马沙漠', '{country} Outbreak': '{country}疫区',
    'Amazon': '亚马孙雨林', 'Congo': '刚果雨林', 'Siberian Taiga': '西伯利亚森林', 'Borneo': '婆罗洲', 'New Guinea': '新几内亚', 'Pacific NW': '太平洋西北森林', 'Appalachia': '阿巴拉契亚山', 'Boreal Canada': '加拿大北部森林', 'Atlantic Forest': '大西洋森林',
    'Patagonia': '巴塔哥尼亚', 'Guinea Forest': '几内亚森林', 'Madagascar': '马达加斯加', 'Western Ghats': '西高止山', 'Honshu Woods': '本州森林', 'Annamite Range': '长山', 'Black Forest': '黑森林', 'Carpathians': '喀尔巴阡山', 'Scandinavian Taiga': '北欧森林',
    'Eastern AU': '澳大利亚东部', 'Tasmania': '塔斯马尼亚', 'Antarctica': '南极洲', 'East Antarctica': '南极洲东部', 'West Antarctica': '南极洲西部', 'Greenland': '格陵兰', 'Canadian Arctic': '加拿大北极', 'Siberian Tundra': '西伯利亚雪原', 'Svalbard': '斯瓦尔巴',
    'Himalayas': '喜马拉雅山', 'Alps': '阿尔卑斯山', 'Rockies': '落基山', 'Andes': '安第斯山', 'Caucasus': '高加索山', 'Atlas': '阿特拉斯山', 'Urals': '乌拉尔山', 'Japan Alps': '日本雪山', 'New Zealand Alps': '新西兰雪山',
  };
  for (const [name, zh] of Object.entries(places)) if (!name.includes('{')) places[name.toUpperCase()] = zh;

  const people = { '1.4 billion': '14 亿', '5.9 million': '590 万', '9.7 million': '970 万' };
  for (const n of [10, 26, 36, 38, 40, 41, 46, 48, 52, 54, 59, 62, 67, 68, 72, 84, 85, 89, 99, 109, 117, 125, 128, 144, 215, 223, 241, 277, 333]) people[`${n} million`] = n < 100 ? `${n * 100} 万` : `${n / 100} 亿`;

  window.Sushi?.words({
    ...places, ...people,

    // the story at the beginning: every line is a text of its own
    'Last Stand — Zombie Outbreak': '最后防线', 'LAST STAND': '最后防线', 'A zombie outbreak story.': '守住最后的国家', 'DAY {0}': '第 {0} 天', '[ click to continue ]': '[ 点一下继续 ]', '[ click to begin ]': '[ 点一下开始 ]',
    'Kinshasa, DR Congo': '刚果（金），金沙萨', 'A nurse at Mama Yemo Hospital reports patients': '医院里的一个护士报告说，', 'with unusual aggression and bite wounds.': '有些病人特别凶，身上还有咬伤。', 'She is the first victim.': '她成了第一个受害的人。',
    'Central Africa': '非洲中部', 'The WHO declares an emergency.': '世界卫生组织宣布：情况紧急。', 'Hospitals overwhelmed. Cities fall.': '医院挤满了人，城市一座座丢掉。', 'The dead do not stay dead.': '倒下的人，又站了起来。',
    'Worldwide': '全世界', 'The infection crosses every ocean.': '病毒越过了每一片大海。', 'Governments collapse. Borders close.': '政府垮了，国境关了。', 'Hordes move between cities.': '一群群丧尸，从这座城走到那座城。',
    'UN Rapid Response Command': '联合国快速反应司令部', 'You command the last organized force.': '你指挥着最后一支军队。', 'Map: artillery, bases, mobile divisions.': '在地图上放大炮、基地和部队。', 'Cities: rifles, snipers, MGs, tanks, heavies.': '步枪、狙击、机枪、坦克，都听你的。',
    'Defend many cities at once.': '好几个国家要一起守。', 'Hold the line.': '守住防线。',
    'SELECT YOUR COUNTRY': '选你的国家', 'Your division will fly its flag': '你的部队会举着它的国旗', 'Playing as {country} — WASD: walk · E: shoot · arrow keys: look around': '你代表{country} — WASD 走 · E 开火 · 方向键看地图',

    // the counters on top
    '☣ DAY {0}': '☣ 第 {0} 天', '☣ DAY {0} · 💰 {1}': '☣ 第 {0} 天 · 💰 {1}', 'Fallen: {0}': '失守：{0}', 'Inbound: {0}': '快到了：{0}', 'Attack: {0}': '被攻击：{0}', 'Saved: {0}': '守住：{0}',
    '⏳ GLOBAL PREP — hordes arrive in {0}s': '⏳ 快准备：丧尸 {0} 秒后来', 'Place artillery, bases, and divisions before the dead start moving': '趁它们还没动，先放好大炮、基地和部队',
    'Half the world is lost — you held for {0} days': '丢了一半的国家。你撑了 {0} 天',

    // a country
    '{country} — Population: {people}': '{country} — 人口 {people}', 'OK': '好', 'BACK': '返回',
    '✓ Civilians have been evacuated.\nIf this country falls it will not become a pandemic zone.': '✓ 大家都撤走了。\n就算这里丢了，也不会变成疫区。',
    '▲ Evacuation in progress — {0}s remaining.': '▲ 大家正在撤走，还要 {0} 秒。', '▲ EVACUATE CIVILIANS (${0}) — 15s': '▲ 让大家撤走（${0}）— 15 秒', '▲ Evacuating {country}…': '▲ {country}正在撤走…',
    '⚠ HORDE INBOUND. Civilians can still be evacuated.\n\n{story}': '⚠ 丧尸快到了，现在还能让大家撤走。\n\n{story}', '⚠ Country is under attack. Evacuation is risky but possible.\n\n{story}': '⚠ 这里正在被攻击。现在撤走有点危险，但还来得及。\n\n{story}',
    'Need ${0} world gold': '钱不够，要 ${0}',
    'CITY LOST': '城市失守了', '{city}, {country}': '{country}，{city}', '{city} has fallen.\nWithout action it becomes a pandemic zone in ~{0}s.\n\nChoose your response:': '{city}丢了。\n什么都不做，大约 {0} 秒后这里会变成疫区。\n\n你怎么办？',
    '☢ SCORCHED EARTH ($400)': '☢ 炸平它（$400）', '🚫 SEAL OFF — 20s ($200)': '🚫 封起来 20 秒（$200）', 'DO NOTHING': '什么都不做', '☢ {country} scorched': '☢ {country}被炸平了', '🚫 {city} sealed off — 20s': '🚫 {city}封起来了，能撑 20 秒',

    'Patient zero on a tropical archipelago.\nThe outbreak began here.': '第一个病人就在这个热带岛国。\n一切从这里开始。', 'Pampas wind carries the smell of the dead.\nHold the boulevards.': '草原上的风，带来了丧尸的味道。\n守住大街。',
    'The Cape has fallen silent.\nDefend the capital.': '好望角已经没有声音了。\n守住首都。', '22 million in the valley.\nThe streets fill quickly.': '山谷里住着 2200 万人。\n街上很快就挤满了。', 'Desert offers no refuge.\nThe oil flows, the dead follow.': '沙漠里没有地方躲。\n丧尸一路跟了过来。',
    'At the crossroads of two continents.\nBoth are burning.': '这里连着两个大洲。\n两边都着火了。', 'The favelas were overrun in hours.\nThe capital is next.': '几个小时，山坡上的房子就全丢了。\n下一个就是首都。', 'The Eternal City was not meant to end.\nThe Vatican is silent.': '罗马叫「永恒之城」，不该就这样结束。\n梵蒂冈已经没有声音了。',
    'The City of Light has gone dark.\nHold the boulevards.': '「光之城」的灯全灭了。\n守住大街。', 'The Brandenburg Gate stands open to the dead.': '勃兰登堡门开着，丧尸走了进来。', "Cold won't stop them.\nDefend the Hill.": '再冷也挡不住它们。\n守住国会山。', 'The continent is encircled.\nThis is the last fortress.': '整个大洲都被围住了。\n这里是最后的堡垒。',
    'The DMZ has been breached from both sides.': '南北中间的防线，两边都破了。', '1.4 billion. No army can hold them all.': '这里有 14 亿人，没有军队能全部挡住。', 'The Thames is full of the dead.\nParliament stands empty.': '泰晤士河里全是丧尸。\n议会里一个人也没有。', 'The most populous city on Earth — all infected.': '世界上人最多的城市，全被感染了。',
    'Red Square ran red.\nHold the Kremlin.': '红场已经丢了。\n守住克里姆林宫。', '1.4 billion infected.\nThe Forbidden City is open.': '14 亿人都有危险。\n故宫的大门开着。', 'The last great power.\nIf the Capitol falls, humanity is finished.': '最后一个大国。\n国会要是丢了，人类就完了。',
    'The savanna runs red.\nKDF holds the airport.': '大草原也出事了。\n肯尼亚军队守着机场。', 'Lagos has fallen.\nThe capital is the last hope.': '拉各斯丢了。\n首都是最后的希望。', 'Ancient streets, narrow and winding.\nThe Nile cannot stop the dead.': '老街又窄又弯。\n尼罗河也挡不住丧尸。', 'The klongs are choked with the dead.\nHold the Grand Palace.': '水道里全是丧尸。\n守住大皇宫。',
    '7,000 islands, no escape.\nThe bay is dark with bodies.': '7000 个岛，一个也没躲过。\n海湾里全是丧尸。', 'The Red River runs darker than ever.': '红河的水，从来没有这么黑。', 'Tiny, dense, and surrounded.\nThe MRT tunnels are full.': '地方小，人很多，还被围住了。\n地铁隧道里全是丧尸。', 'The cradle of civilization is collapsing.\nThe Acropolis stands alone.': '古老的城市快要倒下了。\n只有山上的神庙还站着。',
    'The plaza is silent.\nThe metro echoes with moans.': '广场上没有声音。\n地铁里传来怪叫。', 'The Old Town has fallen twice in a century.\nThis is the third.': '老城在一百年里倒下过两次。\n这是第三次。', 'The Dnieper carries the dead westward.\nDefend the Maidan.': '丧尸顺着大河漂过来。\n守住独立广场。', 'Karachi is overrun.\nThe Margalla Hills offer no shelter.': '卡拉奇丢了。\n山里也没有地方躲。',
    'The Alborz peaks watch the city die.\nHold the bazaar.': '雪山看着这座城市。\n守住大集市。', 'Three faiths, one nightmare.\nThe Old City walls hold for now.': '这座老城，大家做着同一个噩梦。\n城墙暂时还挡得住。', 'The hermit kingdom opened its borders — outward.\nThe DMZ is breached.': '关了很久的国门，从里面被冲开了。\n南北中间的防线也破了。',

    // what can be put on the map
    'Artillery': '大炮', 'Static · long range · cannot fire on close zombies': '不会走 · 打得远 · 太近的打不到', 'Land Mine': '地雷', 'Static · arms in 0.5s, detonates on first zombie · friendly fire': '丧尸一踩就炸 · 也会伤到自己人',
    'Decoy Beacon': '诱饵灯', 'Static · lures nearby hordes for 10s · saves cities / buys time': '把附近的丧尸引过来 10 秒', 'Fort': '堡垒', 'Static · cannon + cover aura (−65% bite dmg)': '有大炮 · 旁边的人少受 65% 伤害',
    'Forward Base': '前线基地', '+gold income · destructible': '会赚钱 · 会被打坏', 'Barbed Wire': '铁丝网', '500km · slows + bleeds hordes': '500 公里长 · 丧尸走得慢，还掉血', 'Field Hospital': '野战医院', 'Heals divs · 50% reanimate': '给部队回血 · 一半机会救活', 'Checkpoint': '检查站', 'Reroutes + slows + light dmg': '让丧尸绕路，走得慢',
    'Rifle Div': '步枪队', 'Mobile infantry': '会走的士兵', 'AR Div': '突击队', 'Assault rifle · burst fire': '突击步枪 · 连着打', 'Transport': '运兵车', 'Fast · drops 2 Rifle Divs · keeps fighting': '跑得快 · 放下 2 队步枪兵，自己接着打', 'Fast Attack': '快攻车', 'Light buggy · very fast': '小车 · 特别快', 'Sniper Div': '狙击队', 'Long-range': '打得远',
    'Armored Vehicle': '装甲车', 'APC · tough mid-armor': '很耐打', 'MG Div': '机枪队', 'Rapid fire · day 13+': '打得快 · 第 13 天起', 'RPG Div': '火箭队', 'Rockets · AOE · day 13+': '炸一片 · 第 13 天起', 'Gatling Div': '加特林队', 'Minigun · shred · day 13+': '打得飞快 · 第 13 天起', 'Tank Div': '坦克队', 'Heavy armor · day 13+': '最耐打 · 第 13 天起',
    'Artillery Truck': '火炮车', 'Long-range mobile howitzer · AOE splash · day 13+': '会走的大炮 · 打得远 · 第 13 天起', 'AK Plane': 'AK 飞机', 'Fast aerial AK · day 13+': '飞得快 · 第 13 天起', 'Bomber': '轰炸机', 'AOE bombs · day 20+': '扔炸弹 · 第 20 天起', 'Gunship': '炮艇机', 'Aerial gunship · 4 shots/sec · rifle dmg · day 13+': '每秒打 4 枪 · 第 13 天起',
    'Pyro Gunner': '喷火兵', 'Flame · AOE rapid · day 20+': '喷火 · 第 20 天起', 'Combat Mech': '战斗机甲', 'Dual MG · armored · cannot turn': '两挺机枪 · 很耐打 · 不会转身', 'A254 ULTIMATE · 5 missile bays + 2 indep MGs · 700 HP': '最强武器 · 5 个导弹舱，2 挺机枪',
    'Baguette Div': '法棍队', 'Melee · whacks zombies with baguettes': '用法棍面包打丧尸', 'Laser Gun Div': '激光队', 'Energy beam · day 67+': '激光 · 第 67 天起', 'Destroyer': '驱逐舰', 'Fast warship · 2× artillery · day 20+': '跑得快 · 2 门大炮 · 第 20 天起', 'Battleship': '战列舰', '2× artillery + MG · day 25+': '2 门大炮，1 挺机枪 · 第 25 天起',
    'Transport Carrier': '运输舰', 'Drops 2 Rifle Divs + 1 MG Div on shore · keeps fighting': '送 3 队士兵上岸，自己接着打', 'Aircraft Carrier': '航空母舰', 'Cannon + 3 AK planes near shore · day 30+': '有大炮 · 放出 3 架飞机 · 第 30 天起',
    '{what} · ${0}': '{what} · ${0}', '{what} — {why}': '{what}：{why}', 'unlocks on day {0}': '第 {0} 天才能用', 'unlocks when China is under threat': '中国有危险时才能用', 'unlocks when world falls ({0} non-Asian nation still standing)': '亚洲以外的国家全丢了才能用（还剩 {0} 个）', 'unlocks when world falls ({0} non-Asian nations still standing)': '亚洲以外的国家全丢了才能用（还剩 {0} 个）',
    'Click on map to place {what} · click button to cancel': '点地图，放{what} · 再按一次按钮就不放了', 'Not enough gold (${0})': '钱不够，要 ${0}', '✓ {what} deployed': '✓ {what}放好了', 'Naval units must be deployed in the ocean': '船只能放在海里', "Ground units can't deploy in the ocean": '这个不能放在海里', 'Too close to {zone} — pull back further': '离{zone}太近了，放远一点',
    'Must deploy on land': '只能放在陆地上', 'Poison gas here — nobody can stand in it': '这里全是毒气，站不了人', 'A254 — TIME TO UNLEASH OUR GREATEST WEAPON': 'A254：最强的武器出场了',

    // the special ones
    '📡 Satellite Scan': '📡 卫星侦察', '10s reveal · 15s cooldown': '看清 10 秒 · 等 15 秒再用', 'Scan already active ({0}s left)': '正在侦察，还有 {0} 秒', 'Scan recharging ({0}s)': '卫星还要等 {0} 秒', '📡 Satellite scan online — fog cleared': '📡 卫星打开了，雾散了',
    '✈ Airstrike': '✈ 空袭', '3s delay · AOE · 15s cd': '3 秒后炸一片 · 等 15 秒再用', 'Airstrike disarmed': '不空袭了', 'Airstrike rearming ({0}s)': '空袭还要等 {0} 秒', '✈ Click on map to designate strike target': '✈ 点地图，选要炸的地方', '✈ Strike inbound — 3s': '✈ 空袭 3 秒后到', '✈ Airstrike LOST in fog — no damage': '✈ 雾太大，没炸到',
    '☢ Nuclear Strike': '☢ 核弹', 'Pyongyang silo · friendly-fire · 75% nations lost': '丢了 75% 的国家才能用 · 也会伤到自己人', 'Silo offline — {0}% nations lost (need 75%)': '还不能用：丢了 {0}% 的国家，要到 75%', 'Need 75% nations lost (currently {0}%)': '丢了 75% 的国家才能用，现在 {0}%', 'Nuke disarmed': '不发射核弹了', 'Silo cooling ({0}s)': '核弹还要等 {0} 秒',
    '☢ NUKE ARMED — click target on map': '☢ 核弹准备好了，点地图选地方', 'Silo offline': '核弹还不能用', '☢ MISSILE LAUNCHED FROM PYONGYANG': '☢ 导弹从平壤发射了', '☢ NUCLEAR DETONATION': '☢ 核弹爆炸',
    '⚡ Emergency Deploy': '⚡ 紧急派兵', 'free': '不要钱', 'Instant MG · 40s cd': '马上来一队机枪 · 等 40 秒再用', 'Deploy disarmed': '不派了', 'Deploy ready in {0}s': '还要等 {0} 秒', '⚡ Click on land to deploy MG Division': '⚡ 点陆地，放一队机枪', '⚡ MG Division deployed': '⚡ 机枪队到了',
    '✈ MG Strafe': '✈ 飞机扫射', '3s strafe · 12s cd · friendly fire': '扫射 3 秒 · 等 12 秒再用 · 也会伤到自己人', 'MG strafe disarmed': '不扫射了', 'Strafe rearming ({0}s)': '扫射还要等 {0} 秒', '✈ Click on map to designate strafe run': '✈ 点地图，选要扫射的地方', '✈ MG strafe inbound': '✈ 扫射的飞机来了',
    '💥 Kamikaze': '💥 撞击机', 'MG en route · crash AOE · 15s cd': '边飞边打，最后撞上去 · 等 15 秒再用', 'Kamikaze disarmed': '不撞了', 'Kamikaze rearming ({0}s)': '撞击机还要等 {0} 秒', '💥 Click on map to designate kamikaze target': '💥 点地图，选要撞的地方', '💥 Kamikaze inbound': '💥 撞击机来了',
    '✈✈ Carpet Bomb': '✈✈ 大轰炸', '{0}× bombs · 25s cd · friendly fire': '{0} 颗炸弹 · 等 25 秒再用 · 也会伤到自己人', 'Carpet bomber disarmed': '不轰炸了', 'Bomber rearming ({0}s)': '轰炸机还要等 {0} 秒', '✈✈ Click on map to designate carpet bomb run': '✈✈ 点地图，选要轰炸的地方', '✈✈ Carpet bomber inbound': '✈✈ 轰炸机来了',
    '⬣ Antimatter': '⬣ 黑洞炮', 'Pincurchin base · black hole · 1000 dmg · 10s cd': '变出一个黑洞 · 等 10 秒再用', 'Antimatter disarmed': '不发射了', 'Antimatter recharging ({0}s)': '黑洞炮还要等 {0} 秒', '⬣ Click on map to designate antimatter strike': '⬣ 点地图，选黑洞的地方', '⬣ LAUNCHING FROM NORTH SEA PINCURCHIN BASE': '⬣ 从北海基地发射了',
    'KAMW (Antarctica) launch · 5×10¹⁸ dmg · dust + 120s toxic zone': '从南极发射 · 什么都变成灰 · 毒气留 120 秒', 'D-303 disarmed': '不发射了', 'D-303 recharging ({0}s)': 'D-303 还要等 {0} 秒', '☣ Click on map to designate D-303 strike': '☣ 点地图，选地方', '☣ D-303 LAUNCHED FROM ANTARCTICA': '☣ D-303 从南极发射了', '☣ D-303 IMPACT — region scorched · 120s toxic zone': '☣ D-303 落下了，这里 120 秒都有毒',
    'Cancel': '不用了', 'deselect': '什么都不选',

    // the corner: what is ready, what has to wait
    '💰 World: {0}': '💰 钱：{0}', '⚔ Defenses: {0}': '⚔ 正在守：{0}', '📡 SCAN {0}s': '📡 侦察中 {0} 秒', '📡 cd {0}s': '📡 等 {0} 秒', '✈ ARMED': '✈ 准备空袭', '✈ cd {0}s': '✈ 等 {0} 秒', '☢ NUKE ARMED': '☢ 准备发射核弹', '☢ cd {0}s': '☢ 等 {0} 秒', '☢ Silo online': '☢ 核弹能用了',
    '⚡ DEPLOY ARMED': '⚡ 准备派兵', '⚡ cd {0}s': '⚡ 等 {0} 秒', '✈ STRAFE ARMED': '✈ 准备扫射', '💥 KAMIKAZE ARMED': '💥 准备撞击', '💥 cd {0}s': '💥 等 {0} 秒', '✈✈ CARPET ARMED': '✈✈ 准备轰炸', '✈✈ cd {0}s': '✈✈ 等 {0} 秒', '⬣ ANTIMATTER ARMED': '⬣ 准备发射', '⬣ cd {0}s': '⬣ 等 {0} 秒', '☣ D-303 ARMED': '☣ 准备发射', '☣ cd {0}s': '☣ 等 {0} 秒',
    'Click map to NUKE': '点地图发射核弹', 'Click map to strike': '点地图空袭', 'Click map to strafe': '点地图扫射', 'Click map to crash kamikaze': '点地图撞过去', 'Click map to carpet bomb': '点地图轰炸', 'Click map to launch antimatter': '点地图发射', 'Click map to launch D-303': '点地图发射', 'Click map to deploy MG': '点地图派机枪队', 'Click map to place': '点地图放下去', 'Pick a build →': '选一样东西 →',

    // your own division
    'Rifle': '步枪', 'MG': '机枪', 'AR': '突击步枪', 'Gatling': '加特林', 'Flamethrower': '喷火器', 'Shotgun': '霰弹枪', 'Railgun': '磁轨炮', 'Laser': '激光枪', 'Laser Gun': '激光枪', 'Crossbow': '弩', 'Paintball': '彩弹枪', 'Battle Axe': '战斧', 'War Hammer': '战锤', 'Katana': '武士刀', 'Baguette': '法棍', 'Grenade': '手榴弹', 'Warper': '传送枪',
    'TELEPORT': '传送', 'AOE {0}': '炸 {0}', 'MELEE {0}': '近打 {0}', '{0}·r{1}': '{0}·远{1}', 'Remove from hotbar': '拿掉', '{what} out of ammo': '{what}没子弹了', '⊙ Portal A placed': '⊙ 传送门 A 放好了', '⊙ Portal B placed': '⊙ 传送门 B 放好了', '⊙ Teleported to A': '⊙ 传送到 A', '⊙ Teleported to B': '⊙ 传送到 B', '🌊 Lost at sea — respawned at home': '🌊 掉进海里了，从家里再来',

    // on the map
    '🌲 {place}': '🌲 {place}', '❄ {place}': '❄ {place}', '⛰ {place}': '⛰ {place}', '☠ {place}': '☠ {place}',
    '⚠ UNDER ATTACK': '⚠ 正在被攻击', '⚠ HORDE INBOUND': '⚠ 丧尸快到了', '☠ FALLEN': '☠ 失守了', 'SAVED': '守住了', '🚫 SEALED': '🚫 封起来了', '☢ SCORCHED': '☢ 炸平了', '☣ PANDEMIC': '☣ 疫区', '☐ DESERTED': '☐ 没人了',
    'falls in {0}s': '{0} 秒后失守', 'pandemic in {0}s — click': '{0} 秒后变成疫区，点它', 'seal breaks in {0}s': '{0} 秒后就封不住了', '⚔ DEFENDING W{0}/{1} · ❤{2}': '⚔ 正在守 {0}/{1} 波 · ❤{2}',
    '☢ INCOMING': '☢ 要来了', '{0}s': '{0} 秒', '☣ TOXIC': '☣ 有毒', '▲ EVAC {0}s': '▲ 撤走 {0} 秒', '▲ EVACUATED': '▲ 撤走了', '⊘ NO DEPLOY': '⊘ 这里不能放', '📡 {0}s': '📡 {0} 秒', '✈ {0}s': '✈ {0} 秒', '☢ {0}s': '☢ {0} 秒', '✈ LOST IN FOG': '✈ 在雾里看不见',
    '☢ FRIENDLY FIRE INSIDE BLAST': '☢ 圈里的自己人也会受伤', '⚡ MG DROP': '⚡ 机枪队放这里', '✈ STRAFE RUN': '✈ 扫射这里', '💥 KAMIKAZE IMPACT': '💥 撞这里', '✈✈ CARPET BOMB · {0}× ${1}': '✈✈ 轰炸这里 · {0} 颗 · ${1}', '⬣ ANTIMATTER · 1000 dmg singularity': '⬣ 黑洞放这里', '☣ D-303 · 5×10¹⁸ dmg · 120s toxic zone': '☣ D-303 · 毒气留 120 秒',
    'RUNNER': '跑得快', 'BRUTE': '大块头', 'ALPHA': '头目', 'SUMMONER': '会叫同伴', 'RUSHER': '会冲锋', 'BOMBER': '会爆炸', 'SUMMONER ALPHA': '会叫同伴的头目', 'RUSHER ALPHA': '会冲锋的头目', 'ALPHA ZOMBIE': '丧尸头目',

    // news
    '✓ {country} cleared — hordes destroyed': '✓ {country}安全了，丧尸全没了', '🚚 Transport deployed — 2 Rifle Divs in the field': '🚚 运兵车放下了 2 队步枪兵', '{0}× {what}': '{0} 队{what}', '{a} + {b}': '{a}，{b}', '🚢 {ship} → {what} ashore': '🚢 {ship}送上岸：{what}',
    '✗ Forward Base destroyed': '✗ 前线基地没了', '✗ Artillery cannon wrecked': '✗ 大炮坏了', '📡 Decoy beacon expired': '📡 诱饵灯灭了', '✗ Fort fell': '✗ 堡垒丢了', '⛴ {ship} sunk': '⛴ {ship}沉了', '✚ {what} destroyed — wreck recovered': '✚ {what}坏了，拖回来了', '☣ {what} dusted by D-303': '☣ {what}被 D-303 变成了灰',
    '☠ {what} overrun — turned!': '☠ {what}被咬了，变成了丧尸！', '✚ {what} KIA — body recovered': '✚ {what}倒下了，抬回来了', '✗ {country} fallen — choose response from map': '✗ {country}丢了，点地图上的它，选怎么办', '✓ {country} civilians evacuated': '✓ {country}的人都撤走了', '☐ {country} abandoned — no civilians to infect': '☐ {country}没人了，也就不会变疫区',
    '☣ {country} is now a PANDEMIC ZONE': '☣ {country}变成疫区了', '☣ Seal broke — {country} is now a PANDEMIC ZONE': '☣ 没封住，{country}变成疫区了', '☣ {what} infected by toxic zone': '☣ {what}在毒气里被感染了', '⚠ {zone} unleashed an opening swarm': '⚠ {zone}冲出了第一群丧尸', '☠ {who} emerged from {zone}': '☠ {who}从{zone}出来了',
    '☢ TOXIC GAS DETECTED — incoming swarm in 10s': '☢ 有毒气！10 秒后来一群丧尸', '✓ {zone} cleared — area deserted': '✓ {zone}打扫干净了', 'Autopilot resumed': '它又自己开了', '⛴ Piloting {ship} — click water to set heading': '⛴ 你在开{ship}，点水面，它就往那里去',

    // defending one city
    '↩ Return to map (troops keep fighting)': '↩ 回地图（士兵会接着打）', 'PREP — Deploy soldiers before the horde arrives': '快准备：丧尸来之前先派好士兵', 'Rifleman': '步枪兵', 'Basic infantry': '普通士兵', 'Sniper': '狙击手', 'Long range': '打得远', 'MG Squad': '机枪队', 'Rapid fire': '打得快', 'Tank': '坦克', 'Armored': '很耐打', 'Heavy': '炮兵', 'AOE blast': '炸一片',
    '🔫 {weapon}': '🔫 {weapon}', 'STARTER': '本来就有', 'Pistol': '手枪', 'Starter': '一开始就有', 'Revolver': '左轮手枪', 'High dmg': '打得疼', 'AK-47': 'AK-47 步枪', 'Full auto': '连着打', 'Grenade Launcher': '榴弹枪', 'AOE arc': '抛过去，炸一片', 'RPG': '火箭筒', 'Massive AOE': '炸一大片',
    'Equipped {weapon}': '换上了{weapon}', '✓ {weapon} purchased & equipped': '✓ 买了{weapon}，已经拿在手上', '🧍 You: {0}/{1}': '🧍 你：{0}/{1}', 'Wave {0}/{1}': '第 {0}/{1} 波', '📡 Wave {0}/{1}': '📡 第 {0}/{1} 波', '❤ HQ: {0}': '❤ 总部：{0}', '👥 {0} units · ☣ {1}': '👥 士兵 {0} · ☣ 丧尸 {1}',
    '⏳ PREP: {0}s': '⏳ 准备：{0} 秒', 'Next wave: {0}s': '下一波：{0} 秒', '⚔ WAVE ACTIVE': '⚔ 正在打', '⚔ {city}: W{0}/{1} ❤{2}': '⚔ {city}：{0}/{1} 波 ❤{2}', '☣ DEFENDING: {city}': '☣ 正在守：{city}', 'Buy soldiers — they spawn at HQ and advance': '买士兵，他们从总部出发，自己往前走', 'Soldiers auto-advance · retreat to HQ when zombies close': '士兵自己往前走 · 丧尸太近就退回总部',
    '⚠ WAVE {0} — {city}': '⚠ 第 {0} 波来了 — {city}', '✓ Wave {0} cleared — {city}': '✓ 第 {0} 波打完了 — {city}', '☠ You died — respawning…': '☠ 你倒下了，马上回来…', 'HQ': '总部', 'SPAWN': '丧尸从这来', 'RESPAWN {0}s': '{0} 秒后回来', 'YOU': '你', 'BOSS': '大头目',
    'CITY SAVED': '城市守住了', 'Your forces held the line.\nThe survivors have been evacuated.': '你的士兵守住了防线。\n活下来的人都离开了。', 'RETURN TO MAP': '回地图', '✓ {city} SAVED': '✓ {city}守住了',
  });
})();
