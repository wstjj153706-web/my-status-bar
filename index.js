// == 状态栏 1.0 · 终极圆满完全体 (全按钮描述直译生图版 · 精准外貌识图 · 8大重口恶堕机制 · 手机电脑双端自适应) ==
(function () {
    "use strict";
    const DIAG_ID = "st-v10-diag-radar";
    window.ST_V10_COMPLETE_FLAG = false;
    window.ST_V20_COMPLETE_FLAG = false;

    function showDiagnosticError(title, errObj, extraHint = "") {
        console.error(`[状态栏1.0] ${title}:`, errObj);
        let box = document.getElementById(DIAG_ID);
        if (!box) {
            box = document.createElement("div");
            box.id = DIAG_ID;
            box.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;width:92vw;max-width:540px;background:linear-gradient(145deg,#450a0a,#1a0005);border:2px solid #ff4d6d;border-radius:14px;padding:12px 16px;color:#ffe5ec;font-family:Consolas,'Microsoft YaHei',monospace;font-size:12.5px;box-shadow:0 12px 40px rgba(255,0,60,0.85);line-height:1.55;word-break:break-all;";
            document.body?.appendChild(box);
        }
        const errMsg = errObj ? (errObj.message || String(errObj)) : "未知错误";
        const stackStr = errObj?.stack ? String(errObj.stack) : "";
        const lineMatch = stackStr.match(/:(\d+):(\d+)/);
        const locInfo = lineMatch ? `第 ${lineMatch[1]} 行，第 ${lineMatch[2]} 列` : "请检查代码是否完整复制";

        box.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,77,109,0.5);padding:0 0 6px 0;margin-bottom:8px;">
                <b style="color:#ffccd5;font-size:14px;">🚨 状态栏 1.0 异常提示</b>
                <button onclick="this.parentElement.parentElement.style.display='none'" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:2px 8px;cursor:pointer;font-weight:bold;">✕</button>
            </div>
            <div><b style="color:#fde047;">模块</b>：${title}</div>
            <div><b style="color:#fde047;">原因</b>：<span style="color:#fca5a5;">${errMsg}</span></div>
            <div><b style="color:#fde047;">位置</b>：<span style="color:#67e8f9;">${locInfo}</span></div>
            ${extraHint ? `<div style="margin-top:4px;color:#a6e3a1;">💡 ${extraHint}</div>` : ""}
        `;
        box.style.display = "block";
    }

    window.addEventListener("error", function (ev) {
        if (ev && (String(ev.filename || "").includes("status-bar") || String(ev.message || "").includes("st-v"))) {
            showDiagnosticError("运行时异常", ev.error || ev.message);
        }
    });

    try {
        const EXT_ID = "my-status-bar";
        const PLUGIN_BASE_PATH = (function () {
            try {
                const scripts = document.getElementsByTagName("script");
                for (let i = scripts.length - 1; i >= 0; i--) {
                    const src = scripts[i].src || "";
                    if (src.includes("my-status-bar") || src.includes("status-bar")) {
                        return src.substring(0, src.lastIndexOf("/"));
                    }
                }
            } catch (e) {}
            return `/scripts/extensions/third-party/${EXT_ID}`;
        })();

        const HAS_ORIGINAL_DEFAULT_IMG = new Set([
            "当前姿势", "肉体外貌", "cockLove", "lust", "corr", "shame", "obey", "pleas",
            "精神沦陷", "媚药毒瘾", "骚口实况", "胸部实况", "小穴实况", "子宫实况", "阴蒂尿道", "屁眼实况",
            "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具", "排卵周期", "受精断面", "精液归属", "孕肚进度",
            "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子"
        ]);

        // =========================================================================
        // 👗 一键换装预设衣柜 & 🔞 8大殿堂级重口恶堕玩法预设库
        // =========================================================================
        const WARDROBE_PRESETS = [
            {
                id: "pure", name: "🌸 端庄原装", durability: 100,
                wear: { 头饰与眼部: "发丝整洁•发饰端庄", 颈部与项圈: "雪颈白皙•衣领齐整", 胸罩与裹胸: "贴身丝质内衬•包裹完好", 上衣与束腰: "外衫整洁•束腰合度", 内裤与遮挡: "干净纯白底裤•严密遮护", 下装与裙裤: "裙摆垂顺•端庄得体", 丝袜与腿部: "修长素腿•并拢端正", 鞋子与玉足: "精致鞋履•步履平稳" }
            },
            {
                id: "lingerie", name: "💦 湿透薄纱睡裙", durability: 65,
                wear: { 头饰与眼部: "汗湿青丝黏颊•眼神迷离", 颈部与项圈: "锁骨裸露•印有浅红吻痕", 胸罩与裹胸: "真空未穿胸衣•乳尖凸起", 上衣与束腰: "半透明蕾丝薄纱吊带睡裙", 内裤与遮挡: "被爱液浸透半透明的蕾丝丁字裤", 下装与裙裤: "睡裙下摆掀起至腰际", 丝袜与腿部: "蕾丝边白色吊带长筒袜", 鞋子与玉足: "赤足踩地•脚趾微蜷" }
            },
            {
                id: "torn_jk", name: "✂️ 撕裂黑丝制服", durability: 25,
                wear: { 头饰与眼部: "发乱如麻•眼角泛泪潮红", 颈部与项圈: "领结扯散•脖颈布满吮痕", 胸罩与裹胸: "胸罩被暴力推至乳肉上方•双峰弹露", 上衣与束腰: "纽扣崩飞的湿透白衬衫", 内裤与遮挡: "被扯到一边大腿根的湿烂底裤", 下装与裙裤: "被撩起弄脏的百褶短裙", 丝袜与腿部: "裆部与大腿被撕开大洞的连裤黑丝", 鞋子与玉足: "只剩一只皮鞋•白浊滴落脚背" }
            },
            {
                id: "rbq_collar", name: "⛓️ 项圈乳环母畜装", durability: 5,
                wear: { 头饰与眼部: "粉红流涎开口环•母猪耳标", 颈部与项圈: "刻有『专用肉便器』铭牌的皮革锁链项圈", 胸罩与裹胸: "全裸爆乳•乳头穿戴银色铃铛乳环", 上衣与束腰: "赤裸上身•小腹画满正字涂鸦", 内裤与遮挡: "皮革贞操带框架（前后穴完全镂空暴露）", 下装与裙裤: "无下装•臀肉印满红巴掌印", 丝袜与腿部: "大腿绑着粉红腿环•顺腿根滴淌白浊", 鞋子与玉足: "四肢着地赤足跪爬" }
            },
            {
                id: "tentacle", name: "🐙 触手活体苗床衣", durability: 0,
                wear: { 头饰与眼部: "粘液缠绕发丝•阿嘿颜翻白眼", 颈部与项圈: "蠕动肉质触手缠绕脖颈", 胸罩与裹胸: "吸盘触手死死吸住双乳榨奶", 上衣与束腰: "半透明催情史莱姆粘液包裹躯干", 内裤与遮挡: "粗大产卵触手堵死前后肉洞", 下装与裙裤: "透明隆起巨肚毫无遮挡", 丝袜与腿部: "粘液藤蔓将双腿固定成M字大开", 鞋子与玉足: "脚踝被触手悬空吊起" }
            }
        ];

        const OBJECTIFICATION_TIERS = [
            { id: "free", label: "🌸 自由身", desc: "保留完整人类尊严与自主行动权。", promptRule: "" },
            { id: "pet", label: "⛓️ 私属契约性奴", desc: "签署绝对服从契约，肉体与高潮权限完全归属饲主支配。", promptRule: "已沦为私属契约性奴，面对支配者必须保持温顺跪姿与讨好敬语。" },
            { id: "whore", label: "🏷️ 挂牌营业娼妇", desc: "明码标价对外挂牌营业，随时准备张开双腿迎接恩客内射。", promptRule: "身为挂牌营业的风俗娼妇，习惯性向男性展示肉体并招揽内射生意。" },
            { id: "cow", label: "🐄 乳牛榨奶家畜", desc: "被剥夺直立行走资格，四肢着地爬行，24小时挂奶器榨乳供精。", promptRule: "已被彻底家畜化为『榨乳母牛』，严禁直立行走，只能四肢着地爬行并随时泌乳供人吸吮。" },
            { id: "wallhole", label: "🕳️ 墙洞固定公用便器", desc: "腰部卡在墙壁隔板中，下半身与肉洞暴露在外供路人免费轮奸排泄。", promptRule: "当前正被固定为『公用肉便器墙洞』，下半身毫无防备地暴露在外，任由任何人随时插入内射与灌尿。" },
            { id: "furniture", label: "🪑 活体肉垫/排泄痰盂", desc: "彻底剥夺人类身份，作为脚凳、坐垫与活体排泄痰盂供人随意踩踏灌精。", promptRule: "已被彻底物化为『活体肉垫家具与排泄痰盂』，四肢固定成M字开腿，主动张嘴与肉洞承接一切体液排泄。" }
        ];

        const PARASITE_TYPES = [
            { type: "无寄生", icon: "✨", desc: "体内洁净，无异种寄生生物。" },
            { type: "催情粉红史莱姆", icon: "🫧", desc: "寄生于阴道与宫腔内壁，吞噬精液并反哺百倍快感，不断分泌拉丝粉红催情粘液。" },
            { type: "深渊吸盘触手幼体", icon: "🐙", desc: "扎根子宫深处，细小触须24小时蠕动吸吮宫颈口与G点，令宿主时刻处于微高潮痉挛。" },
            { type: "产卵魔虫母巢", icon: "🐛", desc: "在宫腔与直肠筑巢，每回合自动产下膨胀透明肉卵撑大腹围，走路偶发排卵失禁。" }
        ];

        const HYPNO_PRESET_LIBRARY = [
            "🔔 听觉钢印：听到打响指声 -> 双腿立刻发软夹紧，括约肌松弛分泌大量爱液",
            "🤰 触觉钢印：被抚摸或按压小腹 -> 子宫口条件反射张开，主动挺腰索求无套内射",
            "👁️ 视觉钢印：与男性对视超过3秒 -> 自动掀起裙摆掰开小穴展示泥泞度并报出内射次数",
            "🧠 常识改写：深信『吞咽雄性精液是唯一补充体力的方式，真空不穿内裤是基本礼仪』",
            "🗣️ 语言钢印：每句话句尾必须带上淫荡喘息与母猪敬语(♡)，无法说出任何拒绝词汇"
        ];

        const BODY_WRITING_STAMPS = [
            "【小腹：内射专用·¥0免费】",
            "【大腿根：正正正正·公用精盆】",
            "【双乳：极品榨奶袋·用力揉】",
            "【臀瓣：后庭全开·欢迎无套】",
            "【锁骨：专属母狗·已盖章】",
            "【额头：脑死发情母猪】"
        ];

        const ORGAN_STAGE_SHAPES = {
            "骚口实况": [
                "双唇紧闭呈娇嫩粉樱色，唇珠饱满水润，小巧的粉舌安静缩在齿列内，咽喉紧窄洁净，连一丝异味或多余唾液都没有。",
                "两片唇瓣被粗暴摩擦得微微充血红肿、泛着湿亮水光，粉嫩舌尖因频繁舔舐而略微发麻外吐，嘴角挂着一缕晶莹粘稠的拉丝唾液。",
                "双唇常年微张合不拢，口腔粘膜熟稔地分泌着大量润滑涎水，舌根已被调教得自然下压平铺成迎接肉棒的肉垫形状，咽喉括约肌明显松弛，深喉时不再干呕。",
                "唇瓣被撑得外翻红肿，两侧腮肉凹陷成贴合阳具的吸盘状，下颚关节呈现习惯性半脱臼酸软；喉管深处被顶撞扩张成宽敞的吞精通道，呼吸间自带咕噜噜的浓精痰音。",
                "嘴巴彻底沦为合不拢的深喉榨精肉壶！肥厚外翻的嘴唇24小时挂着拉丝白浊与口水，软嫩淫舌无力垂在唇外一抽一跳，食道内壁布满蠕动吮吸的肉褶。",
                "【💀100%器质崩坏】上下颚骨彻底脱臼定型为24小时大张的圆形接精漏斗！咽喉与食道完全畸变成毫无阻力的直通肉管，稍一低头胃袋里发酵的浓稠精液与黄水就会顺着烂嘴角哗哗反流喷涌！"
            ],
            "胸部实况": [
                "双峰挺拔紧致，肌肤白腻如凝脂，顶端两颗小巧玲珑的浅粉色乳蕾娇嫩内敛，乳晕极小且干净清爽，未被任何外力揉搓变形。",
                "饱满乳肉上泛着诱人的桃红潮晕，两颗粉红乳头因反复捻弄吮吸而充血挺立、硬如红豆，稍微隔着衣服摩擦就会带来一阵酥麻刺痛。",
                "乳晕在高频揉捏下明显扩大并染上一层熟透的暗粉紫泽，乳头肿大了一圈且敏感得随时勃起，乳腺深处开始发热发胀，挤压乳肉时乳孔会渗出晶莹的甜腻初乳。",
                "双乳被开发得愈发硕大丰满、沉甸甸地晃动，乳皮下隐约可见青紫色的泌乳静脉；粗大的乳头孔洞已被撑开，无需触碰也会随着呼吸一滴滴往外漏出温热乳汁。",
                "彻底堕落为一对沉重下垂的硕大母畜奶袋！紫黑色的宽大乳晕中央顶着两颗拇指粗的肥大乳头，乳腺管完全失控，走路或挨操晃动时便会像花洒一样往外狂飙浓稠淫乳。",
                "【💀100%器质崩坏】双乳彻底畸变成膨胀到极限的巨型紫黑泌乳肉囊！前端乳孔被扩成随时洞开的小肉洞，24小时不受控制地喷溅着混杂催情素与白浊的发情浓奶，把整个胸腹淋得泥泞不堪！"
            ],
            "小穴实况": [
                "两片娇嫩粉润的大阴唇严丝合缝地紧闭成完美的一线天，将内里小巧的浅粉花瓣彻底遮护，穴口紧致得连一根小指都难以探入，处子粘膜干爽纯洁。",
                "原本紧闭的粉嫩花唇已被撑开一道湿润缝隙，小阴唇边缘因反复抽插摩擦而充血红肿、微微向外翻卷，晶莹粘稠的透明爱液正顺着微微张合的穴口拉出长长的淫丝。",
                "两片小阴唇在无数次贯穿下已彻底肥厚外翻、颜色加深成靡丽的紫红色（俗称外翻黑木耳）；阴道内壁的肉褶被粗大肉棒重塑成了死死吸附龟头的形状，哪怕空置时穴口也会一抽一吸地流淌骚水。",
                "阴道括约肌因过度撑扩而重度松弛失守，两片肥厚紫红的阴唇彻底向左右大敞合不拢！直接暴露出里面鲜红湿烂、正呼哧呼哧吸气漏气的宽敞肉洞，浓稠的乳白残精混着淫水像关不紧的水龙头一样顺着大腿根往下淌。",
                "小穴已彻底沦为肉壁脱垂外翻的漏精肉壶！原本藏在里面的层层深红肉壁与吸盘褶皱直接翻卷垂挂在穴口外侧，随便蹲下或走一步路，肚子里发酵的白浊浓浆就会伴随着噗啾的放屁水声大股大股倾泻一地。",
                "【💀100%器质崩坏】小穴括约肌100%断裂报废，彻底畸变成一个拳头大小、永远无法闭合的紫黑烂肉坑！深红色的糜烂内壁与下垂宫颈口完全翻在外面，24小时咕嘟咕嘟往外冒着浓精白沫与腥臭骚水！"
            ],
            "子宫实况": [
                "小腹平坦紧致，深藏在阴道最尽头的处子子宫颈口细小如针尖、紧紧闭合锁死，宫腔内部温暖纯净，是绝对不曾被任何外来体液玷污的生命圣地。",
                "原本紧闭的子宫颈口在粗暴顶撞下充血软化，微微裂开一道贪婪的细缝；宫腔内壁在滚烫浓精的冲刷下阵阵酸麻抽搐，小腹深处泛起挥之不去的微热坠胀感。",
                "子宫颈已被彻底开发成主动张合的『锁精小嘴』！每当龟头抵住花心时，软熟的宫口便会本能地大张并死死吸住马眼，将射入的浓精尽数锁在被撑大的宫腔内温热发酵。",
                "长期超量灌精导致整个子宫腔体肥大扩张、沉甸甸地向下坠落；小腹肉眼可见地像塞了水球一样圆润鼓起，稍微按压肚皮，松弛的宫颈口就会咕嘟一声往外反流溢出一股粘稠白浆。",
                "【重度宫颈脱垂】原本深藏体内的肥厚子宫颈口，因韧带彻底拉伤松弛，已经顺着松垮的阴道一路重度下垂、直接掉到了距离外阴穴口不到两指深的地方！像一张烂熟的海葵大嘴一样在门口一缩一放地讨要肉棒直接插进宫腔。",
                "【💀100%器质崩坏】重度子宫脱垂外翻！整个紫红色的肥大子宫颈口已经彻底掉出体外、悬挂在两腿之间敞开的烂穴口外面！宫腔被撑成毫无弹性的巨型储精皮囊，24小时张着大嘴锁死并腐化每一滴射入的浓精！"
            ],
            "阴蒂尿道": [
                "娇小敏锐的粉嫩阴蒂安静地隐没在薄薄的包皮保护之下，下方的尿道口细小紧闭，括约肌控制力完好，绝不会发生任何失态的漏尿反应。",
                "阴蒂在高频爱抚下已彻底充血挺立、直接从包皮中顶出头来，变成一颗饱满通红的小肉豆；下方的尿道口也跟着一阵阵发酸发麻，稍微碰一下阴蒂就会浑身过电颤抖。",
                "阴蒂已发生明显的器质性肥大勃起，肿大得像一颗熟透的红枣般突兀地顶在两腿之间，连走路时大腿内侧的轻微摩擦都会激起强烈的潮吹冲动，尿道括约肌开始出现松弛迹象。",
                "尿道口已被反复扩张调教得松弛微张，肿大充血的阴蒂神经与排尿中枢彻底粘连短路！只要快感稍一攀升或是小腹受压，松垮的尿道口就会不受控制地喷溅出混合着透明淫水的金黄热尿。",
                "阴蒂已畸变肥大成一根足有小拇指粗细、时刻勃起跳动的『雌性小肉棒』！下方的尿道口更是变成了合不拢的喷泉孔，每一次被视奸或抽插都会伴随大股大股刺鼻骚尿的狂喷失禁。",
                "【💀100%器质崩坏】尿道括约肌100%坏死报废！阴蒂肥大如龟头，下方的尿道口已被彻底扩成第二个可以插入手指与肉棒的敞开肉洞，24小时滴滴答答漏着骚黄尿液与潮吹白沫，彻底沦为漏尿失禁母猪！"
            ],
            "屁眼实况": [
                "臀瓣饱满紧翘，夹在股沟深处的菊穴紧闭成一朵干净小巧的浅粉蕾丝菊花，密布着紧致的放射状细密褶皱，括约肌收缩有力，严密守卫着后庭禁区。",
                "紧窄的菊蕾在异物强行侵入后呈现出明显的充血红肿与细微撕裂感，两瓣白腻臀肉上印着火辣辣的红掌印，肛口粘膜泛着湿滑的肠液与润滑油光泽。",
                "原本紧致的菊花褶皱已被粗暴磨平大半，外括约肌变得松软顺从；即使异物拔出后，红肿的肛口也难以立刻闭合，而是保持着微微张合透气的状态，把排泄的酸胀感完全转化为了快感。",
                "后庭内外括约肌均已重度松弛失效，屁眼被撑成了一个黑乎乎、合不拢的圆洞！不仅能直接窥见里面鲜红湿热的直肠内壁，走动时灌入直肠深处的浓稠精液与肠液更是噗嗤噗嗤地往外漏。",
                "【轻度脱肛翻肉】直肠末端的鲜红粘膜因频繁粗暴抽插而彻底失去支撑，顺着大敞的肛门向外翻卷出一圈肥厚靡丽的『脱肛红肉玫瑰』，沾满白浊泡沫的肠肉在空气中一抽一颤。",
                "【💀100%器质崩坏】重度脱肛崩坏！肛门括约肌彻底断裂，长达数寸的深红色直肠肉管直接从屁眼里脱垂翻出体外，形成一个合不拢的喇叭状排泄肉腔，浊黄肠液与腐败残精24小时顺着外翻的肠管哗哗流淌！"
            ],
            "正字涂鸦": [
                "全身肌肤白皙细腻、光洁如玉，从锁骨、胸乳到平坦小腹与修长双腿，没有任何掌印、鞭痕或下流的墨水涂鸦字迹。",
                "白腻的大腿根与小腹皮肤上印着几道清晰的鲜红巴掌印与指痕，旁边被用粗头黑马克笔画上了屈辱的『正』字记号，汗水一浸便显得格外刺眼。",
                "胸口、肚皮与臀瓣上密密麻麻写满了记录内射与接客次数的『正』字涂鸦，以及『肉便器』『内射专用』等下流淫语，红肿的鞭痕与黑字交错在一起。",
                "体表的正字与羞辱涂鸦已被刺青针深深刺入真皮层，化作永远洗不掉的永久性母畜价目表与正字纹身，每一道疤痕都成了轻轻一摸就发情的敏感带。",
                "全身皮肤布满了滚烫烙铁烫出的『公用精盆』焦黑烙印与凸起肉疤，大腿与肚皮上的正字多得早已叠成一片黑紫色的受虐图腾。",
                "【💀100%器质崩坏】全身表皮已彻底沦为刀刻火烙的烂肉记事本！每一寸皮肉都刻满了深入骨髓的淫贱番号与流脓正字烙痕，痛觉神经100%畸变为绝顶高潮开关！"
            ],
            "淫纹烙印": [
                "下腹皮肤平坦白净、温润光滑，肚脐下方没有任何魔力刻印或催情纹路。",
                "平坦的小腹皮肤下隐约浮现出一道浅粉色的心形微光纹路，每当动情发热时纹路便会微微发烫。",
                "下腹正中央已烙印上一道清晰的紫黑色魅魔淫纹，纹路如同活物般随着子宫的收缩一明一暗地搏动，不断向宫腔输送催情热流。",
                "小腹上的立体淫纹全面盛开并亮起刺眼的妖异紫红荧光，两侧延伸出的荆棘状纹路直接连接至大腿根与阴蒂，将每一次抽插的快感强行放大十倍。",
                "淫纹已发生肉体异化，原本平面的发光纹路凸起成一条条在肚皮下蠕动搏动的粉红肉须血管，只要按压淫纹就会瞬间触发强制子宫高潮与失禁。",
                "【💀100%器质崩坏】整个下腹已被深渊级立体魔蚀淫纹彻底吞噬改造！肚皮化作散发浓烈催情毒雾的紫黑发光魔腹，24小时强制抽取宿主理智转化为无休止的发情淫水！"
            ],
            "穿刺环饰": [
                "乳尖、肚脐与私处花唇均保持着天然纯净的无饰状态，未被任何金属穿刺针洞穿。",
                "充血的乳头与肚脐上刚刚被穿入纤细的纯银小环，创口周围还带着一圈娇嫩的红肿，走路时银环晃动摩擦带来阵阵尖锐的酸麻。",
                "双乳乳头、肥大阴蒂与两侧小阴唇均被穿上了挂着小巧铃铛与坠链的重金属银环，每走一步路腿间与胸口就会发出叮当脆响并拉扯敏感软肉。",
                "全身敏感带已被密密麻麻的金属乳环、阴唇锁扣与长链连成一体，沉重的金属坠子将乳头与外翻阴唇坠得长长变形，一扯锁链便会当场泄身。",
                "粗大的生锈铁环与带刺钢钉直接贯穿了肿烂的乳肉、尿道唇瓣与臀肉，皮肉被沉重的铁索撕裂拉长，金属与流淌白浊的粘膜彻底嵌合。",
                "【💀100%器质崩坏】全身九孔与乳肉已被永久性重型金属拘束铁牢焊死嵌合！无数钢环与扩张铁架直接长进烂肉里，将前后肉洞24小时强行扯开成最大化受精姿态！"
            ],
            "体内道具": [
                "阴道、子宫与后庭内部空荡洁净，没有任何异物或震动玩具塞入。",
                "湿润的蜜穴内塞着一枚嗡嗡低鸣的粉红无线跳蛋，细细的粉色拉绳垂在两片合拢的花唇外侧随着呼吸微微颤动。",
                "前后双穴同时被粗大的仿真硅胶假阳具与震动拉珠死死塞满撑开，强劲的高频震动隔着肚皮都能听见嗡鸣，令双腿酸软得根本站不直。",
                "体内被塞入了直通子宫颈的巨型充气扩张棒与自动抽插榨精机，粗大的硅胶柱体将穴口撑到极限发白，电击贴片不断刺激着内壁括约肌。",
                "活体肉触手或重型多头机械阳具彻底填满了从口腔、小穴到直肠的每一寸腔道，连肚皮都被里面疯狂搅动旋转的粗大异物顶出清晰的凸起轮廓。",
                "【💀100%器质崩坏】内脏与生殖腔已同体内的永久型带刺产卵核心/机械活塞融为一体！24小时全功率高速旋转扩穴并灌注催情营养液，彻底化作半机械活体肉壶！"
            ],
            "排卵周期": [
                "内视下粉嫩的卵巢安静休眠于安全期，没有任何发情迹象，内部环境纯净安详。",
                "进入正常排卵期，卵巢表面微微充血发红，一颗圆润晶莹的成熟卵子刚刚破卵而出滑入输卵管。",
                "受催情素与高潮刺激，双侧卵巢红肿如葡萄串，同时强行排出三四颗发光的亢奋卵子，输卵管剧烈蠕动索精。",
                "排卵机能彻底失控！卵巢肿大如紫红肉瘤并破开无数小孔，像喷射鱼子酱一样无休止地疯狂涌出数百颗卵子填满输卵管！",
                "生殖系统发生异种化变异，卵巢排出的不再是普通卵细胞，而是肉眼可见、布满血丝与魔纹的肉质异形巨卵！",
                "【💀100%器质崩坏】卵巢已彻底融化变异为连接深渊的产卵肉洞，24小时不间断地向子宫涌入漆黑恶臭的魔物腐卵泡，沦为永久下崽通道！"
            ],
            "受精断面": [
                "干净纯粹的宫腔内部仅有一颗晶莹剔透的卵子安静悬浮，没有任何外来精子入侵。",
                "无套内射发生，成千上万活跃的白色精子游动着包围了中央卵子，正拼命钻击卵子外膜。",
                "最粗壮的精子成功钻透卵膜融合，受精卵内部发出受孕红光并长出细小血管，深深扎根着床进肥厚的子宫内膜中。",
                "宫腔内充斥着浓稠乳白的精液海，数十颗卵子同时被受精，密密麻麻扎根在子宫壁上疯狂汲取母体营养。",
                "漆黑带刺的触手状异种精虫粗暴撕裂卵子注入变异毒液，使胚胎瞬间发生恐怖的魔化畸变。",
                "【💀100%器质崩坏】整个子宫内膜已彻底变异为一张巨大蠕动的食肉深渊胎盘，吞噬一切注入的白浊与黑泥，直接从血肉壁上孵化出烂肉瘤球！"
            ],
            "精液归属": [
                "大腿根与下腹干爽洁净，肌肤白皙清透，毫无任何白浊精液沾染。",
                "初次承受射精，大腿根部和肚皮上零星溅落着几缕乳白色的精液，顺着白皙肌肤缓缓滑落。",
                "被狠狠内射灌满后，过量的浓稠精液正从合不拢的红肿穴口中大量涌出，在双腿间拉出长长的淫靡白丝。",
                "浑身每一寸皮肤都被厚厚的半干涸精液泥浆包裹糊满，结出层层白痂，散发着强烈的石楠花腥臭。",
                "皮肤发生海绵化吸精异变！表面毛孔张开直接将附着的精液吸入皮下组织，使肌肤下浮现出乳白色精斑与发光白脉。",
                "【💀100%器质崩坏】下半身细胞彻底被精液同化替换！皮肉半融化与无尽白浊融合为一滩咕嘟冒泡向外渗水的白浊烂肉史莱姆！"
            ],
            "孕肚进度": [
                "小腹平坦紧致，腰身纤细轻盈，有着健康的马甲线线条，毫无赘肉与隆起。",
                "平坦的小腹下方出现了一道温和圆润的微凸弧线，被灌入的精液或早期孕相撑得微微发酸。",
                "肚子已经像吹气的气球一样高高挺起，肚皮被撑得光滑发亮、肚脐外凸，皮下隐约可见青筋。",
                "巨腹大到违反人体比例，薄如蝉翼的肚皮表面恐怖地凸出无数只小手小脚或触手的清晰轮廓，正在里面疯狂挣扎踢踹！",
                "因无数次极限灌精与生育，肚子彻底丧失弹性，像装满水袋的重型肉囊般松垮下垂至大腿根，布满紫红撕裂妊娠纹。",
                "【💀100%器质崩坏】腹部皮肤发生完全透明化病变！化作一个巨大的透明薄膜包囊，可直接看见内部翻滚的浓精黑水与蠕动的异种幼体！"
            ]
        };

        // =========================================================================
        // 📦 千图极限抗压引擎
        // =========================================================================
        const IDB_NAME = "st_status_bar_v27_img_db";
        const IDB_STORE = "images_dataurl";
        const IDB_META_STORE = "pool_meta_store";
        const LRU_MAX_BYTES_ITEMS = 600;
        const importedImgCache = new Map();
        const dbKeyIndexSet = new Set();
        const deadPhysicalUrlSet = new Set();

        function normalizeImgKey(rawName) {
            if (!rawName) return "";
            let s = String(rawName).split(/[\\/]/).pop().trim();
            s = s.replace(/\.(?:png|webp|gif|jpg|jpeg|avif|bmp)$/i, "").trim();
            s = s.replace(/[-_\s]*([1-6])$/, "_$1");
            return s.toLowerCase();
        }

        function isProtectedOriginalDefaultKey(normKey) {
            const k = String(normKey || "").toLowerCase();
            if (!k || k.includes("isolated") || k.includes("cache") || k.startsWith("global_pin_") || k.startsWith("fav_img_") || k.startsWith("cg_snap_") || k.startsWith("pool_")) return false;
            const baseName = k.replace(/[-_\s]*[1-6]$/, "");
            return Array.from(HAS_ORIGINAL_DEFAULT_IMG).some(std => std.toLowerCase() === baseName);
        }

        function extractStageNumFromKey(keyStr) {
            const s = String(keyStr || "").toLowerCase();
            if (!s) return 0;
            const mPool = s.match(/(?:pool|isolated|pin)[^_]*_[^_]+_([1-6])(?:_|$)/);
            if (mPool) return parseInt(mPool[1], 10);
            const mEnd = s.match(/_([1-6])(?:_m\d+|\.[a-z]+)?$/);
            if (mEnd) return parseInt(mEnd[1], 10);
            return 0;
        }

        function setLruImg(normKey, dataUrl) {
            if (!normKey || !dataUrl) return;
            if (importedImgCache.has(normKey)) importedImgCache.delete(normKey);
            importedImgCache.set(normKey, dataUrl);
            if (importedImgCache.size > LRU_MAX_BYTES_ITEMS) {
                for (const oldestKey of importedImgCache.keys()) {
                    if (!isProtectedOriginalDefaultKey(oldestKey)) {
                        importedImgCache.delete(oldestKey);
                        break;
                    }
                }
            }
            dbKeyIndexSet.add(normKey);
        }

        let _sharedDbPromise = null;
        const _pendingDbFetches = new Set();

        function openImageDB() {
            if (_sharedDbPromise) return _sharedDbPromise;
            _sharedDbPromise = new Promise((resolve, reject) => {
                if (!window.indexedDB) {
                    _sharedDbPromise = null;
                    return reject(new Error("不支持IndexedDB"));
                }
                const req = indexedDB.open(IDB_NAME, 2);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
                    if (!db.objectStoreNames.contains(IDB_META_STORE)) db.createObjectStore(IDB_META_STORE);
                };
                req.onsuccess = (e) => {
                    const db = e.target.result;
                    db.onclose = () => { _sharedDbPromise = null; };
                    db.onversionchange = () => { db.close(); _sharedDbPromise = null; };
                    resolve(db);
                };
                req.onerror = (e) => {
                    _sharedDbPromise = null;
                    reject(e.target.error);
                };
            });
            return _sharedDbPromise;
        }

        async function fetchImageAsyncFromDB(rawKey) {
            const nk = normalizeImgKey(rawKey);
            if (!nk || !dbKeyIndexSet.has(nk)) return "";
            if (importedImgCache.has(nk)) return importedImgCache.get(nk);
            if (_pendingDbFetches.has(nk)) return "";
            _pendingDbFetches.add(nk);
            try {
                const db = await openImageDB();
                const tx = db.transaction(IDB_STORE, "readonly");
                const req = tx.objectStore(IDB_STORE).get(nk);
                return await new Promise(res => {
                    req.onsuccess = () => {
                        _pendingDbFetches.delete(nk);
                        const val = req.result;
                        if (typeof val === "string" && (val.startsWith("data:") || val.startsWith("http") || val.startsWith("/"))) {
                            setLruImg(nk, val);
                            res(val);
                        } else {
                            dbKeyIndexSet.delete(nk);
                            res("");
                        }
                    };
                    req.onerror = () => {
                        _pendingDbFetches.delete(nk);
                        res("");
                    };
                });
            } catch (e) {
                _pendingDbFetches.delete(nk);
                return "";
            }
        }

        function queryImportedImage(rawKey) {
            if (!rawKey) return "";
            const s = String(rawKey);
            if (s.startsWith("data:") || s.startsWith("http") || s.startsWith("blob:") || s.startsWith("/")) return s;
            const nk = normalizeImgKey(s);
            if (importedImgCache.has(nk)) {
                const v = importedImgCache.get(nk);
                importedImgCache.delete(nk);
                importedImgCache.set(nk, v);
                return v;
            }
            if (dbKeyIndexSet.has(nk)) {
                fetchImageAsyncFromDB(nk).catch(() => {});
            }
            return "";
        }

        function calcImageDBSizeMB() {
            let totalBytes = 0;
            importedImgCache.forEach(val => { if (typeof val === "string") totalBytes += val.length; });
            return (totalBytes / (1024 * 1024)).toFixed(2);
        }

        async function rawSaveDataUrlToDB(customKey, dUrl) {
            if (!dUrl) return null;
            const normKey = normalizeImgKey(customKey);
            const db = await openImageDB();
            const tx = db.transaction(IDB_STORE, "readwrite");
            tx.objectStore(IDB_STORE).put(dUrl, normKey);
            setLruImg(normKey, dUrl);
            return new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve({ normKey, dUrl });
                tx.onerror = (e) => reject(e.target.error);
            });
        }

        let isGeneratingImageBusy = false;
        let isBatchGeneratingAll = false;

        async function saveSingleImageToDB(customKey, fileObj) {
            const dUrl = await blobToDataUrl(fileObj, fileObj.name || "img.webp");
            if (!dUrl) throw new Error("图片转码失败");
            return rawSaveDataUrlToDB(customKey, dUrl);
        }

        async function loadAllImportedImagesToMemory() {
            try {
                const db = await openImageDB();
                const tx = db.transaction(IDB_STORE, "readonly");
                const store = tx.objectStore(IDB_STORE);
                const keysReq = store.getAllKeys();
                const keys = await new Promise(res => {
                    keysReq.onsuccess = () => res(keysReq.result || []);
                    keysReq.onerror = () => res([]);
                });
                dbKeyIndexSet.clear();
                const warmKeys = [];
                keys.forEach(rawK => {
                    const nk = normalizeImgKey(rawK);
                    if (!nk) return;
                    dbKeyIndexSet.add(nk);
                    if (isProtectedOriginalDefaultKey(nk) || warmKeys.length < LRU_MAX_BYTES_ITEMS) {
                        warmKeys.push(nk);
                    }
                });
                await Promise.all(warmKeys.slice(0, LRU_MAX_BYTES_ITEMS).map(k => fetchImageAsyncFromDB(k)));
                return dbKeyIndexSet.size;
            } catch (e) { return 0; }
        }

        function blobToDataUrl(blob, fileName = "") {
            return new Promise((resolve) => {
                if (/\.gif$/i.test(fileName) || blob.type === "image/gif" || blob.size < 220 * 1024) {
                    const r = new FileReader();
                    r.onload = () => resolve(typeof r.result === "string" ? r.result : "");
                    r.onerror = () => resolve("");
                    r.readAsDataURL(blob);
                    return;
                }
                const img = new Image();
                const tmpUrl = URL.createObjectURL(blob);
                img.onload = () => {
                    URL.revokeObjectURL(tmpUrl);
                    try {
                        const maxDim = 640;
                        let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
                        if (w > maxDim || h > maxDim) {
                            if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
                            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
                        }
                        const cvs = document.createElement("canvas");
                        cvs.width = w; cvs.height = h;
                        cvs.getContext("2d").drawImage(img, 0, 0, w, h);
                        resolve(cvs.toDataURL("image/webp", 0.82));
                    } catch (err) {
                        const r = new FileReader();
                        r.onload = () => resolve(typeof r.result === "string" ? r.result : "");
                        r.readAsDataURL(blob);
                    }
                };
                img.onerror = () => {
                    URL.revokeObjectURL(tmpUrl);
                    const r = new FileReader();
                    r.onload = () => resolve(typeof r.result === "string" ? r.result : "");
                    r.readAsDataURL(blob);
                };
                img.src = tmpUrl;
            });
        }

        async function extractImagesFromZipFile(zipFile) {
            const buf = await zipFile.arrayBuffer();
            const view = new DataView(buf);
            const bytes = new Uint8Array(buf);
            const extracted = [];
            let eocdPos = -1;
            for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
                if (view.getUint32(i, true) === 0x06054b50) { eocdPos = i; break; }
            }
            if (eocdPos === -1) throw new Error("无效的 ZIP 文件");
            const totalEntries = view.getUint16(eocdPos + 10, true);
            let cdOffset = view.getUint32(eocdPos + 16, true);
            const utf8Decoder = new TextDecoder("utf-8");
            let gbkDecoder = null;
            try { gbkDecoder = new TextDecoder("gbk"); } catch (e) {}

            for (let i = 0; i < totalEntries; i++) {
                if (cdOffset + 46 > bytes.length || view.getUint32(cdOffset, true) !== 0x02014b50) break;
                const flags = view.getUint16(cdOffset + 8, true);
                const method = view.getUint16(cdOffset + 10, true);
                const compSize = view.getUint32(cdOffset + 20, true);
                const nameLen = view.getUint16(cdOffset + 28, true);
                const extraLen = view.getUint16(cdOffset + 30, true);
                const commentLen = view.getUint16(cdOffset + 32, true);
                const localHeaderOffset = view.getUint32(cdOffset + 42, true);

                const nameBytes = bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen);
                let fileName = utf8Decoder.decode(nameBytes);
                if (!(flags & 0x0800) && fileName.includes("\uFFFD") && gbkDecoder) fileName = gbkDecoder.decode(nameBytes);
                cdOffset += 46 + nameLen + extraLen + commentLen;

                if (fileName.endsWith("/") || !/\.(?:png|webp|gif|jpg|jpeg|bmp)$/i.test(fileName)) continue;
                if (fileName.includes("__MACOSX") || fileName.split(/[\\/]/).pop().startsWith(".")) continue;
                if (localHeaderOffset + 30 > bytes.length || view.getUint32(localHeaderOffset, true) !== 0x04034b50) continue;

                const localNameLen = view.getUint16(localHeaderOffset + 26, true);
                const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
                const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
                const compData = bytes.subarray(dataStart, dataStart + compSize);

                let rawBlob = null;
                const ext = fileName.split(".").pop().toLowerCase();
                const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : ext === "gif" ? "image/gif" : "image/jpeg";
                if (method === 0) {
                    rawBlob = new Blob([compData], { type: mime });
                } else if (method === 8 && typeof DecompressionStream === "function") {
                    try {
                        const ds = new DecompressionStream("deflate-raw");
                        const stream = new Blob([compData]).stream().pipeThrough(ds);
                        rawBlob = await new Response(stream).blob();
                        rawBlob = new Blob([rawBlob], { type: mime });
                    } catch (e) {}
                }
                if (rawBlob) extracted.push({ name: fileName.split(/[\\/]/).pop(), blob: rawBlob });
            }
            return extracted;
        }

        async function importFilesOrZipToDB(fileList) {
            if (!fileList || !fileList.length) return 0;
            const itemsToSave = [];
            for (let i = 0; i < fileList.length; i++) {
                const f = fileList[i];
                if (!f || !f.name) continue;
                if (/\.zip$/i.test(f.name)) {
                    const zipItems = await extractImagesFromZipFile(f);
                    for (const zItem of zipItems) {
                        const dUrl = await blobToDataUrl(zItem.blob, zItem.name);
                        const key = normalizeImgKey(zItem.name);
                        if (key && dUrl) itemsToSave.push({ key, dUrl, rawFileName: zItem.name });
                    }
                } else if (/\.(?:png|webp|gif|jpg|jpeg|avif|bmp)$/i.test(f.name) || f.type.startsWith("image/")) {
                    const dUrl = await blobToDataUrl(f, f.name);
                    const key = normalizeImgKey(f.name);
                    if (key && dUrl) itemsToSave.push({ key, dUrl, rawFileName: f.name });
                }
            }
            if (!itemsToSave.length) return 0;
            const db = await openImageDB();
            const tx = db.transaction(IDB_STORE, "readwrite");
            const store = tx.objectStore(IDB_STORE);
            itemsToSave.forEach(({ key, dUrl }) => {
                store.put(dUrl, key);
                setLruImg(key, dUrl);
            });
            await new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve(itemsToSave.length);
                tx.onerror = (e) => reject(e.target.error);
            });

            const uName = detectProtagonistName(curVars) || "角色";
            for (const item of itemsToSave) {
                const base = String(item.rawFileName || "").replace(/\.(?:png|webp|gif|jpg|jpeg|avif|bmp)$/i, "").trim();
                const matchPart = base.match(/^(.+?)[-_\s]+([1-6])(?:[-_\s]+(.+))?$/);
                if (matchPart) {
                    const partKey = matchPart[1].trim();
                    const stgNum = parseInt(matchPart[2], 10);
                    const extraTag = (matchPart[3] || "").trim();
                    if (extraTag || stgNum > 1 || !HAS_ORIGINAL_DEFAULT_IMG.has(partKey)) {
                        await registerImageToReusablePool(partKey, stgNum, item.dUrl, uName, { customWearSig: extraTag });
                    }
                }
            }
            return itemsToSave.length;
        }

        function safeStr(val, fallback = "") {
            if (val === null || val === undefined) return fallback;
            return String(val);
        }

        function safeNum(val, fallback = 0) {
            const n = Number(val);
            return Number.isFinite(n) ? n : fallback;
        }

        function safeCtx() {
            try {
                if (typeof window.SillyTavern?.getContext === "function") return window.SillyTavern.getContext() || {};
            } catch (e) {}
            return {};
        }

        function queueSilentChangeForNextTurn(changeDesc) {
            if (!changeDesc) return;
            curVars.待同步场外变动 = Array.isArray(curVars.待同步场外变动) ? curVars.待同步场外变动 : [];
            if (!curVars.待同步场外变动.includes(changeDesc)) {
                curVars.待同步场外变动.push(changeDesc);
                if (curVars.待同步场外变动.length > 12) curVars.待同步场外变动.shift();
            }
        }

        function dispatchDirectorActionToChat(actionNarrative) {
            if (!actionNarrative) return;
            queueSilentChangeForNextTurn(actionNarrative.replace(/^\*|\*$/g, ""));
            saveChatCache(curVars);

            if (!userSettings.directorSendToChat) return;
            try {
                const ta = document.getElementById("send_textarea");
                if (!ta) return;
                const curVal = String(ta.value || "").trim();
                ta.value = curVal ? `${curVal}\n${actionNarrative}` : actionNarrative;
                ta.dispatchEvent(new Event("input", { bubbles: true }));
            } catch (e) {}
        }

        let audioCtx = null;
        function playSynthSound(type = "squelch") {
            if (!userSettings.enabled || !userSettings.soundEnabled) return;
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === "suspended") audioCtx.resume();
                const now = audioCtx.currentTime;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.onended = () => {
                    try { osc.disconnect(); gain.disconnect(); } catch (e) {}
                };
                if (type === "squelch") {
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(190, now);
                    osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
                    osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
                    gain.gain.setValueAtTime(0.14, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
                    osc.start(now); osc.stop(now + 0.2);
                } else if (type === "spurt") {
                    osc.type = "triangle";
                    osc.frequency.setValueAtTime(340, now);
                    osc.frequency.exponentialRampToValueAtTime(720, now + 0.12);
                    osc.frequency.exponentialRampToValueAtTime(180, now + 0.28);
                    gain.gain.setValueAtTime(0.18, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
                    osc.start(now); osc.stop(now + 0.3);
                }
            } catch (e) {}
        }

        const undoHistoryStack = [];
        function pushUndoSnapshot(varsObj) {
            try {
                if (varsObj && typeof varsObj === "object") {
                    varsObj.玩法扩展状态 = {
                        hypnoTriggers: Array.isArray(userSettings.hypnoTriggers) ? [...userSettings.hypnoTriggers] : [],
                        parasiteState: userSettings.parasiteState ? { ...userSettings.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 },
                        objectificationId: userSettings.objectificationId || "free",
                        edgingLockActive: Boolean(userSettings.edgingLockActive),
                        clothDurability: safeNum(userSettings.clothDurability, 100)
                    };
                }
                const snapStr = JSON.stringify(varsObj);
                if (undoHistoryStack.length > 0 && undoHistoryStack[undoHistoryStack.length - 1] === snapStr) return;
                undoHistoryStack.push(snapStr);
                if (undoHistoryStack.length > 5) undoHistoryStack.shift();
            } catch (e) {}
        }

        function performUndoAction() {
            if (!undoHistoryStack.length) {
                showToast("⚠️ 当前没有可撤回的上一步操作！", "warn", 2200);
                return;
            }
            try {
                const prevStr = undoHistoryStack.pop();
                curVars = normalizeVarsStructure(JSON.parse(prevStr));
                _organDevCache = { sig: "", res: null };
                _appearMemoCache = { sig: "", res: null };
                if (curVars.玩法扩展状态) {
                    const ext = curVars.玩法扩展状态;
                    userSettings.hypnoTriggers = Array.isArray(ext.hypnoTriggers) ? [...ext.hypnoTriggers] : [];
                    userSettings.parasiteState = ext.parasiteState ? { ...ext.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 };
                    userSettings.objectificationId = ext.objectificationId || "free";
                    userSettings.edgingLockActive = Boolean(ext.edgingLockActive);
                    userSettings.clothDurability = safeNum(ext.clothDurability, 100);
                    saveSettings();
                }
                curVars.手动精液调整楼层 = safeCtx()?.chat?.length || 0;
                saveChatCache(curVars);
                latestStatus = getFallbackData();
                renderBody();
                showToast("↩️ 已成功撤回上一步状态与调教修改！", "success", 2400);
            } catch (e) {}
        }

        function computeOdorAndExposureMetrics(v, dev) {
            const sp = v.体内精液存量 || {}, c = v.计数 || {}, mark = v.痕迹与标记 || {};
            const totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
            const leakCnt = safeNum(c.失控?.失禁), squirtCnt = safeNum(c.失控?.喷潮), creampie = safeNum(c.射精?.内射);
            const expCnt = safeNum(c.暴露?.露出), watchCnt = safeNum(c.暴露?.被围观人次), photoCnt = safeNum(c.暴露?.被拍摄留影), hookerCnt = safeNum(c.交易?.接客卖身);
            const corr = safeNum(v.核心数值?.淫乱恶堕);

            const rawOdor = Math.round(
                Math.min(45, totalMl * 0.35) +
                Math.min(25, leakCnt * 3 + squirtCnt * 1.5) +
                Math.min(20, creampie * 0.4) +
                (corr >= 60 ? 15 : 0)
            );
            const odorPct = Math.max(0, Math.min(100, rawOdor));
            const odorLabels = ["🌸幽雅体香", "💦微汗雌香", "🥵浓烈情欲香", "🥛石楠花精腥", "💦骚尿白浊腌入味", "☣️十米催情母畜恶臭"];
            const odorStg = odorLabels[tier6(odorPct, false)];

            const hasGraffiti = (mark.公开涂鸦字迹 && mark.公开涂鸦字迹 !== "无") || (mark.体表痕迹 && /正字|肉便器|免费|内射/.test(mark.体表痕迹));
            const rawSocial = Math.round(
                expCnt * 8 + watchCnt * 2.5 + photoCnt * 12 + hookerCnt * 4 +
                (hasGraffiti ? 22 : 0) +
                ((100 - safeNum(userSettings.clothDurability, 100)) * 0.35) +
                (totalMl >= 40 ? 18 : 0)
            );
            const socialPct = Math.max(0, Math.min(100, rawSocial));
            const socialLabels = ["🛡️声誉完好", "👀私下窃语", "📸把柄留影流传", "📡暗网视频疯传", "🚨熟人视奸认出", "💀全城公用便器社死"];
            const socialStg = socialLabels[tier6(socialPct, false)];

            return { odorPct, odorStg, socialPct, socialStg };
        }

        function computeActiveBuffs(v, dev = null) {
            if (!dev) dev = computeAllOrganDevelopments(v);
            const buffs = [];
            const sp = v.体内精液存量 || {};
            const totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
            const sta = safeNum(v.身体?.体力, 100);
            const pleas = safeNum(v.精神与心理?.快感累积);
            const lust = safeNum(v.核心数值?.性欲程度);
            const drug = safeNum(v.精神与心理?.媚药精液毒瘾);
            const propStr = safeStr(v.体内道具与权限?.体内道具, "无");
            const mark = v.痕迹与标记 || {};
            const c = v.计数 || {};
            const dryTurns = safeNum(v.断精回合数, 0);
            const { odorPct, odorStg, socialPct, socialStg } = computeOdorAndExposureMetrics(v, dev);

            const pushBuff = (icon, name, color, bg, badge, origin, effect, thought) => {
                buffs.push({ icon, name, color, bg, border: color + "66", badge, origin, effect, thought });
            };

            if (userSettings.edgingLockActive) {
                pushBuff("🔒", `寸止地狱锁(卡99%)`, "#fbbf24", "rgba(245,158,11,0.35)", `已寸止 ${safeNum(c.高潮?.寸止)}次`,
                    "开启了【🔒寸止地狱锁】，快感被强行卡死在 99% 临界点无法泄身！",
                    "无论受到多么剧烈的抽插与玩弄都差最后一丝无法高潮，理智在极度焦躁中濒临崩溃，一旦解锁将触发十连绝顶失禁！",
                    "求求你让我去吧……明明已经到99%了却怎么都去不了，脑子和子宫都要憋疯了呜呜🥵💦！！");
            }
            if (totalMl > 0) {
                pushBuff("🥛", `体内蓄精 ${totalMl}ml`, "#f8fafc", "rgba(255,255,255,0.18)", `总计 ${totalMl}ml`,
                    `由子宫(${safeNum(sp.子宫毫升)}ml)、小穴(${safeNum(sp.小穴毫升)}ml)、胃袋(${safeNum(sp.口内毫升)}ml)、后庭(${safeNum(sp.屁眼毫升)}ml)注入累积。`,
                    "下腹产生明显坠胀感，站立或走动时白浊会顺着腿根滴落，大幅提高暴露风险与持续发情度。",
                    `小肚子里沉甸甸地晃荡着${totalMl}ml滚烫精液，每走一步都怕当众漏出来💦……`);
            }
            if (odorPct >= 30) {
                pushBuff("👃", `${odorStg}(${odorPct}%)`, "#f472b6", "rgba(236,72,153,0.26)", `气味浓度 ${odorPct}%`,
                    `体内囤积白浊(${totalMl}ml)与失禁尿液(${safeNum(c.失控?.失禁)}次)发酵散发的浓郁体味。`,
                    "走过之处留下一股混合着石楠花精腥、甜腻雌香与骚尿味的气息，极易引起周围男性勃起与视奸。",
                    "身上全是浓得洗不掉的精液腥味和骚味……只要靠近别人肯定会被立刻闻出来的😳💦！");
            }
            if (socialPct >= 30) {
                pushBuff("📡", `${socialStg}(${socialPct}%)`, "#38bdf8", "rgba(14,165,233,0.26)", `社死度 ${socialPct}%`,
                    `累计露出 ${safeNum(c.暴露?.露出)} 次、被围观 ${safeNum(c.暴露?.被围观人次)} 人次、被拍摄留影 ${safeNum(c.暴露?.被拍摄留影)} 次。`,
                    "把柄照片或放荡风评已在外流传，路人NPC认出她的概率大幅上升，随时可能遭受当众视奸或要挟。",
                    "那些羞人的照片和风评已经传开了……大家都用那种看肉便器的眼神盯着我看🥵💦……");
            }
            if (userSettings.parasiteState?.lv > 0 && userSettings.parasiteState?.type !== "无寄生") {
                const p = userSettings.parasiteState;
                pushBuff("🐙", `${p.type}(Lv.${p.lv})`, "#c084fc", "rgba(168,85,247,0.32)", `怀卵 ${safeNum(p.eggCount)}颗`,
                    `体内已寄生【${p.type}】，当前处于第 ${p.lv} 阶段活性状态。`,
                    "寄生体在腔道内24小时蠕动吸吮敏感点并分泌催情粘液，持续消耗体力并推高快感与腹围。",
                    `肚子里寄生的【${p.type}】一直在蠕动吸我的花心，连虫卵都把小肚子撑鼓起来了🥵💦❤️！`);
            }
            if (dryTurns >= 3 && (drug >= 30 || safeNum(v.核心数值?.淫乱恶堕) >= 45)) {
                pushBuff("⏳", `断精戒断(${dryTurns}轮)`, "#f43f5e", "rgba(225,29,72,0.35)", "急需灌精",
                    `已连续 ${dryTurns} 轮对话未获得新的精液灌注，体内精液毒瘾与空虚感全面爆发！`,
                    "全身燥热发抖、双腿发软，理智大幅下降，会不顾廉耻地主动贴近索求内射或吞精。",
                    `已经整整 ${dryTurns} 轮没有吃到滚烫的精液了……子宫空虚得快要发疯了，求求快灌满我吧🥵💦❤️！`);
            }
            if (v.本轮失控事件) {
                pushBuff("🎲", v.本轮失控事件, "#fde047", "rgba(234,179,8,0.32)", "生理失控检定失败",
                    "由于体内储精过多或括约肌重度松弛，在本轮日常行动中暗骰检定失败触发当众出丑！",
                    "强制在本轮正文中表现出夹不住白浊滴落或当众漏尿失禁的羞耻细节。",
                    "糟了……明明拼命夹紧双腿了，还是没忍住当场漏出来了😳💦！！");
            }
            if (pleas >= 80 && !userSettings.edgingLockActive) {
                pushBuff("⚡", "濒临绝顶痉挛", "#fde047", "rgba(234,179,8,0.28)", `快感 ${pleas}%`,
                    `当前快感累积已达 ${pleas}%，逼近神经承受临界点。`,
                    "全身肌肉绷紧颤抖、脚趾蜷缩，任何轻微触碰或言语刺激都会立刻触发绝顶潮吹。",
                    "别再碰那里了……只要再刺激一下马上就要高潮喷出来了🥵💦！");
            }
            if (lust >= 70) {
                pushBuff("🔥", "重度发情潮红", "#fda4af", "rgba(225,29,72,0.32)", `性欲 ${lust}%`,
                    `体内情欲值高达 ${lust}%，荷尔蒙严重失衡。`,
                    "脸颊耳根绯红滚烫，呼吸急促湿热，私处自发分泌大量润滑粘液。",
                    "身体烫得厉害，两腿之间湿得一塌糊涂，根本静不下心思考了🥵……");
            }
            if (sta <= 25) {
                pushBuff("🫠", "脱力瘫软", "#fca5a5", "rgba(185,28,28,0.32)", `体力 ${sta}%`,
                    `经历高强度高潮(${safeNum(c.高潮?.总数)}次)或连续折腾，体力彻底透支。`,
                    "双腿酸软无力并拢，失去反抗与站立能力，只能瘫软在原地任由摆布。",
                    "连动一根手指头的力气都没有了……只能这样敞着腿大口喘气💦……");
            }
            if (propStr && propStr !== "无") {
                pushBuff("🎛️", `道具:${propStr.slice(0, 7)}`, "#c4b5fd", "rgba(124,58,237,0.28)", "体内填塞中",
                    `当前体内或体表正穿戴着道具：【${propStr}】。`,
                    "持续不断对敏感粘膜施加物理撑扩与震动刺激，令快感与性欲无法自然消退。",
                    `里面塞着【${propStr}】一直在摩擦震动，根本没办法保持冷静呀😳💦！`);
            }
            if (mark.淫纹与刻印 && mark.淫纹与刻印 !== "无") {
                pushBuff("🔮", "淫纹激活", "#e879f9", "rgba(162,28,175,0.28)", "刻印生效中",
                    `下腹或体表刻有：【${mark.淫纹与刻印}】。`,
                    "淫纹吸收体液与快感后散发微光，成倍放大子宫与私处的神经敏感度。",
                    "小肚子上的纹路在发烫发亮，把每一丝触感都放大了好几倍🥵💦！");
            }
            if (!buffs.length) {
                pushBuff("✨", "身心状态清爽", "#a6e3a1", "rgba(34,197,94,0.2)", "状态完好",
                    "当前体内无残留精液，体力充沛，理智与衣装整洁完好。",
                    "行动自如，能够保持端庄得体的日常姿态与清醒思考。",
                    "现在身体很清爽，一定要好好保持住这份冷静与体面。");
            }
            return buffs;
        }

        let prevSnapshotForDelta = null;
        function computeAndShowDeltaToast(v) {
            if (!userSettings.enabled) return;
            const cur = {
                corr: safeNum(v.核心数值?.淫乱恶堕),
                lust: safeNum(v.核心数值?.性欲程度),
                shame: safeNum(v.精神与心理?.羞耻度, 100),
                sta: safeNum(v.身体?.体力, 100),
                ml: safeNum(v.体内精液存量?.口内毫升) + safeNum(v.体内精液存量?.小穴毫升) + safeNum(v.体内精液存量?.子宫毫升) + safeNum(v.体内精液存量?.屁眼毫升),
                org: safeNum(v.计数?.高潮?.总数)
            };
            if (!prevSnapshotForDelta) { prevSnapshotForDelta = cur; return; }
            const diffs = [];
            if (cur.corr !== prevSnapshotForDelta.corr) diffs.push(`🖤恶堕 ${cur.corr > prevSnapshotForDelta.corr ? "+" : ""}${cur.corr - prevSnapshotForDelta.corr}`);
            if (cur.lust !== prevSnapshotForDelta.lust) diffs.push(`🔥性欲 ${cur.lust > prevSnapshotForDelta.lust ? "+" : ""}${cur.lust - prevSnapshotForDelta.lust}`);
            if (cur.shame !== prevSnapshotForDelta.shame) diffs.push(`😳羞耻 ${cur.shame > prevSnapshotForDelta.shame ? "+" : ""}${cur.shame - prevSnapshotForDelta.shame}`);
            if (cur.sta !== prevSnapshotForDelta.sta) diffs.push(`⚡体力 ${cur.sta > prevSnapshotForDelta.sta ? "+" : ""}${cur.sta - prevSnapshotForDelta.sta}`);
            if (cur.ml !== prevSnapshotForDelta.ml) diffs.push(`💦蓄精 ${cur.ml > prevSnapshotForDelta.ml ? "+" : ""}${cur.ml - prevSnapshotForDelta.ml}ml`);
            if (cur.org > prevSnapshotForDelta.org) diffs.push(`💗高潮 +${cur.org - prevSnapshotForDelta.org}`);
            prevSnapshotForDelta = cur;
            if (diffs.length) showToast(diffs.slice(0, 4).join("  |  "), "info", 3000);
        }

        const RUIN_PERSONA_MODES = {
            evolution: { id: "evolution", label: "🌱 崩坏进化树", short: "进化树", desc: "随恶堕度与器质崩坏度自然从矜持递进至彻底母畜化" },
            despair:   { id: "despair",   label: "💧 彻底绝望型", short: "绝望型", desc: "理智防线崩溃，面对任何对待都只会绝望哭泣、求饶与失禁哀鸣" },
            addicted:  { id: "addicted",  label: "🥵 沉沦变态型", short: "沉沦型", desc: "大脑被快感彻底融化，主动掰开肉洞乞求更粗暴的灌精与改造" },
            contrast:  { id: "contrast",  label: "🎭 日常反差型", short: "反差型", desc: "支持切换【表面端庄伪装态】与【私下漏液母畜态】" }
        };

        function generateLiveASMRQuote(v, u) {
            if (userSettings.edgingLockActive) {
                return `“唔嗯嗯——♡ 为什么偏偏卡在 99% 不让${u}去呀……阴蒂和子宫口都在抽搐发疯了，求求您赐予高潮吧~🥵💦”`;
            }
            const mode = userSettings.personaMode || "evolution";
            const corr = safeNum(v?.核心数值?.淫乱恶堕, 0);
            const customQuotes = userSettings.customAsmrQuotes || {};
            if (customQuotes[mode] && safeStr(customQuotes[mode]).trim()) {
                return safeStr(customQuotes[mode]).replace(/{user}/g, u);
            }
            if (mode === "despair") {
                if (corr < 35) return `“呜……不要再看那里了……求求你放过${u}吧，身体真的会坏掉的……💦”`;
                if (corr < 75) return `“啊嗯……合不拢了……浓精和尿一直在往外漏……${u}已经没法做回普通人了呜呜……🥵💧”`;
                return `“坏掉了……从嘴巴到子宫全都变成漏斗肉洞了……不管被灌进多少都会乖乖吞下去的，别再弄坏我了……♡💦”`;
            }
            if (mode === "addicted") {
                if (corr < 35) return `“哈啊……♡ 好奇怪，明明那么羞人，小穴深处却一直在自己吸紧发抖呢……♡”`;
                if (corr < 75) return `“不够……还要更多♡ 快把宫颈口彻底撞穿吧，把滚烫浓精满满地灌进${u}的肉便器子宫里呀~🥵❤️”`;
                return `“咿呀啊——♡ 脑子全融化在精液里了♡ 请随时随地使用${u}这副彻底松弛外翻的母畜肉洞吧~♡💦”`;
            }
            if (mode === "contrast") {
                if (!userSettings.contrastInnerActive) {
                    return `【🎭表面伪装态】“……有什么事吗？我只是普通地在整理仪容而已……（双腿死死夹紧，生怕裙底塞满精液的肿胀蜜穴滴落白浊被发现💦）”`;
                } else {
                    return `【🥵私下母畜态】“哈啊♡ 终于不用装正经了……快看呀，刚才在外面一直憋着没敢漏出来的骚水和白浊，已经把底裤彻底泡烂啦~♡🥵”`;
                }
            }
            if (corr < 15) return `“呼吸平稳，${u}现在的身心完好如初，必须时刻保持端庄与警惕。”`;
            if (corr < 45) return `“唔……身体稍微有些发烫发软，粘膜深处还残留着让人脸红的酥麻余温呢……💦”`;
            if (corr < 80) return `“哈啊……♡ 子宫口已经被开发成只属于肉棒的形状了，不被灌满浓精的话就静不下心来呀……🥵♡”`;
            return `“啊嘿嘿……♡ 全身的六孔都已经100%改造成专用排泄受精肉坑了……今天也要把${u}灌成鼓鼓的精液泡芙哦~♡💦”`;
        }

        const THEMES = {
            "魅魔粉": {
                cls: "st-theme-succubus",
                bg: `url("data:image/svg+xml,%3Csvg width='52' height='52' viewBox='0 0 52 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M26 38 C26 38 14 28 14 19 C14 14 19 11 26 17 C33 11 38 14 38 19 C38 28 26 38 26 38 Z' fill='none' stroke='rgba(243,139,168,0.09)' stroke-width='1.5'/%3E%3C/svg%3E"), radial-gradient(circle at 85% 12%, rgba(243,139,168,0.34), transparent 48%), linear-gradient(165deg, #27153b 0%, #140b22 68%, #090510 100%)`,
                border: "2px solid #f472b6", radius: "22px", shadow: "0 18px 56px rgba(244,114,182,0.48), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 0 28px rgba(243,139,168,0.18)",
                prim: "#f472b6", sec: "#c084fc", text: "#fdf2f8", sub: "#d8b4fe",
                card: "linear-gradient(145deg, rgba(58,28,84,0.82), rgba(22,12,38,0.92))",
                cardBorder: "1px solid rgba(244,114,182,0.45)", hi: "rgba(244,114,182,0.28)",
                headerBg: "linear-gradient(90deg, rgba(244,114,182,0.32), rgba(192,132,252,0.16))"
            },
            "暗黑血浆": {
                cls: "st-theme-blood",
                bg: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 L40 20 M20 0 L20 40 M10 10 L30 30 M30 10 L10 30' stroke='rgba(255,30,66,0.08)' stroke-width='1'/%3E%3C/svg%3E"), radial-gradient(circle at 50% 0%, rgba(220,38,38,0.42), transparent 60%), linear-gradient(170deg, #210309 0%, #0b0103 100%)`,
                border: "2.5px double #ff1e42", radius: "10px", shadow: "0 20px 62px rgba(255,0,43,0.72), inset 0 0 36px rgba(153,27,27,0.6)",
                prim: "#ff2a4b", sec: "#fca5a5", text: "#ffe4e6", sub: "#e295a2",
                card: "linear-gradient(160deg, rgba(56,6,15,0.94), rgba(18,2,5,0.98))",
                cardBorder: "1px solid rgba(255,42,75,0.68)", hi: "rgba(255,42,75,0.36)",
                headerBg: "linear-gradient(90deg, rgba(153,27,27,0.65), rgba(35,4,9,0.88))"
            },
            "白浊深渊": {
                cls: "st-theme-semen",
                bg: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='18' cy='18' r='6' fill='rgba(255,255,255,0.07)'/%3E%3Ccircle cx='46' cy='38' r='9' fill='rgba(165,243,252,0.06)'/%3E%3C/svg%3E"), radial-gradient(ellipse at top, rgba(255,255,255,0.28), transparent 55%), linear-gradient(175deg, #0f172a 0%, #1e1b4b 58%, #090d16 100%)`,
                border: "2px solid #a5f3fc", radius: "24px", shadow: "0 18px 54px rgba(165,243,252,0.42), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 28px rgba(255,255,255,0.2)",
                prim: "#67e8f9", sec: "#e0e7ff", text: "#f8fafc", sub: "#cbd5e1",
                card: "linear-gradient(150deg, rgba(30,41,59,0.88), rgba(15,23,42,0.95))",
                cardBorder: "1.5px dashed rgba(165,243,252,0.55)", hi: "rgba(103,232,249,0.28)",
                headerBg: "linear-gradient(90deg, rgba(255,255,255,0.22), rgba(103,232,249,0.2))"
            },
            "赛博调教": {
                cls: "st-theme-cyber",
                bg: `url("data:image/svg+xml,%3Csvg width='36' height='36' viewBox='0 0 36 36' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 18 L36 18 M18 0 L18 36' stroke='rgba(0,245,212,0.09)' stroke-width='1'/%3E%3Crect x='15' y='15' width='6' height='6' fill='none' stroke='rgba(241,91,181,0.14)'/%3E%3C/svg%3E"), linear-gradient(160deg, #020617 0%, #0b162c 100%)`,
                border: "2px solid #00f5d4", radius: "8px", shadow: "0 0 42px rgba(0,245,212,0.58), inset 0 0 24px rgba(241,91,181,0.34)",
                prim: "#00f5d4", sec: "#f15bb5", text: "#e0fbfc", sub: "#90e0ef",
                card: "linear-gradient(135deg, rgba(10,25,47,0.95), rgba(2,12,27,0.98))",
                cardBorder: "1px solid #00f5d4", hi: "rgba(241,91,181,0.36)",
                headerBg: "linear-gradient(90deg, rgba(0,245,212,0.28), rgba(241,91,181,0.28))"
            },
            "鎏金娼馆": {
                cls: "st-theme-brothel",
                bg: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 4 L44 24 L24 44 L4 24 Z' fill='none' stroke='rgba(251,191,36,0.09)' stroke-width='1.2'/%3E%3Ccircle cx='24' cy='24' r='5' fill='none' stroke='rgba(251,191,36,0.09)'/%3E%3C/svg%3E"), radial-gradient(circle at 50% 8%, rgba(251,191,36,0.28), transparent 55%), linear-gradient(165deg, #2b170c 0%, #120804 100%)`,
                border: "2.5px ridge #fbbf24", radius: "16px", shadow: "0 20px 58px rgba(245,158,11,0.48), inset 0 0 28px rgba(251,191,36,0.2)",
                prim: "#fde047", sec: "#fb923c", text: "#fef3c7", sub: "#dfc4a0",
                card: "linear-gradient(155deg, rgba(54,31,16,0.94), rgba(24,12,6,0.98))",
                cardBorder: "1.5px ridge rgba(251,191,36,0.62)", hi: "rgba(251,191,36,0.3)",
                headerBg: "linear-gradient(90deg, rgba(217,119,6,0.42), rgba(69,26,3,0.74))"
            },
            "圣洁琉璃": {
                cls: "st-theme-emerald",
                bg: `radial-gradient(circle at 85% 10%, rgba(52,211,153,0.28), transparent 48%), radial-gradient(circle at 15% 90%, rgba(251,191,36,0.18), transparent 50%), linear-gradient(165deg, #06281f 0%, #031410 68%, #010907 100%)`,
                border: "2px solid #34d399", radius: "20px", shadow: "0 18px 54px rgba(16,185,129,0.42), inset 0 1px 0 rgba(253,224,71,0.28)",
                prim: "#34d399", sec: "#fde047", text: "#ecfdf5", sub: "#a7f3d0",
                card: "linear-gradient(145deg, rgba(10,50,38,0.86), rgba(4,22,17,0.95))",
                cardBorder: "1px solid rgba(52,211,153,0.48)", hi: "rgba(52,211,153,0.26)",
                headerBg: "linear-gradient(90deg, rgba(16,185,129,0.32), rgba(251,191,36,0.18))"
            }
        };

        function injectCustomStyles() {
            if (document.getElementById("st-v10-custom-css")) return;
            const style = document.createElement("style");
            style.id = "st-v10-custom-css";
            style.textContent = `
                UpdateVariable, updatevariable, .st-hidden-uv {
                    display: none !important; visibility: hidden !important; height: 0 !important; overflow: hidden !important;
                }
                @keyframes stPulseGlow {
                    0%, 100% { box-shadow: 0 0 8px rgba(255, 0, 60, 0.75), inset 0 0 4px rgba(255, 255, 255, 0.35); }
                    50% { box-shadow: 0 0 18px rgba(255, 0, 60, 1), 0 0 26px rgba(136, 19, 55, 0.9), inset 0 0 8px rgba(255, 255, 255, 0.65); }
                }
                @keyframes stStage6GodGlow {
                    0%, 100% { box-shadow: 0 0 10px #f59e0b, 0 0 20px #ff0055, inset 0 0 8px #fde047; border-color: #fde047 !important; }
                    50% { box-shadow: 0 0 22px #ff0055, 0 0 36px #7e22ce, inset 0 0 14px #ffffff; border-color: #ff758f !important; }
                }
                @keyframes stCorruptCardPulse {
                    0%, 100% { border-color: #ff0055 !important; box-shadow: 0 0 14px rgba(255, 0, 85, 0.55), inset 0 0 18px rgba(153, 27, 27, 0.45) !important; }
                    50% { border-color: #fde047 !important; box-shadow: 0 0 24px rgba(255, 0, 85, 0.9), inset 0 0 28px rgba(220, 38, 38, 0.75) !important; }
                }
                @keyframes stBarShimmer {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 200% 50%; }
                }
                @keyframes stHeartbeat {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.14); }
                }
                @keyframes stOrganSqueeze {
                    0% { transform: scale(1); }
                    40% { transform: scale(0.86, 1.12); }
                    75% { transform: scale(1.06, 0.94); }
                    100% { transform: scale(1); }
                }
                .st-organ-squeeze-anim { animation: stOrganSqueeze 0.42s ease-in-out; transform-origin: center; }

                .st-v28-card {
                    transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.18s ease, border-color 0.18s ease, filter 0.18s ease !important;
                    position: relative; box-sizing: border-box;
                    backdrop-filter: blur(8px);
                }
                .st-v28-card:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.07);
                    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65), 0 0 14px rgba(244, 114, 182, 0.28) !important;
                }
                .st-bar-fill {
                    background-size: 200% 100% !important;
                    animation: stBarShimmer 3.2s linear infinite;
                    font-variant-numeric: tabular-nums;
                }
                .st-corrupted-card-lv5 {
                    background-image: radial-gradient(circle at 92% 15%, rgba(225, 29, 72, 0.28), transparent 48%), linear-gradient(155deg, rgba(69, 10, 20, 0.92), rgba(24, 6, 14, 0.96)) !important;
                    border-left: 4.5px solid #ff0055 !important;
                    box-shadow: 0 6px 20px rgba(225, 29, 72, 0.4), inset 0 0 15px rgba(225, 29, 72, 0.22) !important;
                }
                .st-corrupted-card-lv6 {
                    background-image: url("data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 0 Q10 18 8 28 Q6 36 12 44 M28 0 Q32 14 26 26 Q22 36 30 44' fill='none' stroke='rgba(255,0,85,0.14)' stroke-width='2'/%3E%3C/svg%3E"), radial-gradient(circle at 85% 20%, rgba(255, 0, 85, 0.38), transparent 55%), linear-gradient(160deg, rgba(76, 5, 25, 0.96), rgba(15, 2, 8, 0.99)) !important;
                    animation: stCorruptCardPulse 2.2s infinite ease-in-out !important;
                }
                .st-lite-mode, .st-lite-mode * {
                    animation: none !important; backdrop-filter: none !important; transition: none !important;
                }
                .st-theme-succubus .st-v28-card { border-radius: 15px !important; box-shadow: 0 6px 18px rgba(18, 8, 30, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important; }
                .st-theme-succubus .st-v28-card::after { content: "❦"; position: absolute; top: 5px; right: 9px; font-size: 11px; color: rgba(244, 114, 182, 0.28); pointer-events: none; }
                .st-theme-blood .st-v28-card { border-left: 4.5px solid #ff003c !important; border-right: 2px solid #7f1d1d !important; border-radius: 6px !important; }
                .st-theme-semen .st-v28-card { border-radius: 18px !important; border-top: 2px solid rgba(255, 255, 255, 0.55) !important; }
                .st-theme-cyber .st-v28-card { clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px)); border-left: 4px solid #f15bb5 !important; border-right: 2px solid #00f5d4 !important; border-radius: 0 !important; }
                .st-theme-brothel .st-v28-card { border: 2px ridge rgba(251, 191, 36, 0.72) !important; border-radius: 12px !important; }
                .st-theme-emerald .st-v28-card { border-radius: 15px !important; border-left: 3.5px solid #34d399 !important; }

                .st-pill-btn {
                    display: inline-flex; align-items: center; justify-content: center; gap: 4px;
                    padding: 4px 10px; border-radius: 99px; font-size: 11px; font-weight: 700;
                    cursor: pointer; border: 1px solid rgba(255,255,255,0.2);
                    background: linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05));
                    color: #f8fafc; box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                    backdrop-filter: blur(6px); transition: all 0.15s ease; white-space: nowrap;
                }
                .st-pill-btn:hover { background: rgba(255,255,255,0.22); transform: translateY(-1px); border-color: rgba(244,114,182,0.6); }
                .st-pill-btn:active { transform: translateY(0px) scale(0.97); }

                .st-cfg-section {
                    background: linear-gradient(155deg, rgba(24, 12, 38, 0.72), rgba(10, 5, 18, 0.85));
                    border: 1px solid rgba(244, 114, 182, 0.28);
                    border-radius: 13px; padding: 10px 12px;
                    box-shadow: 0 6px 18px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.08);
                }

                .st-horiz-scroll-strip {
                    display: flex; flex-wrap: nowrap; gap: 5px; align-items: center;
                    overflow-x: auto; overflow-y: hidden; padding-bottom: 2px;
                    scrollbar-width: none; -ms-overflow-style: none;
                }
                .st-horiz-scroll-strip::-webkit-scrollbar { display: none; }

                .st-compact-card { padding: 7px 10px !important; gap: 6px !important; }
                .st-compact-card .st-card-preview, .st-compact-card .st-card-thumb-wrap { display: none !important; }
                .st-tag-pressable {
                    cursor: pointer !important; user-select: none !important; -webkit-user-select: none !important;
                    transition: transform 0.12s ease, filter 0.12s ease, box-shadow 0.15s ease !important;
                }
                .st-tag-pressable:active, .st-tag-pressable:hover {
                    transform: scale(1.05) !important; filter: brightness(1.15) !important;
                    box-shadow: 0 0 10px rgba(244,114,182,0.5) !important;
                }
                #st-tag-popover {
                    position: fixed; z-index: 2147483647; max-width: 340px; width: 90vw;
                    background: linear-gradient(155deg, rgba(28, 12, 42, 0.98), rgba(10, 5, 20, 0.99));
                    border: 1.5px solid #f472b6; border-radius: 14px; padding: 13px 15px;
                    color: #fdf2f8; font-size: 12px; line-height: 1.68;
                    box-shadow: 0 18px 46px rgba(0,0,0,0.92), 0 0 24px rgba(244,114,182,0.35);
                    backdrop-filter: blur(14px); display: none; pointer-events: auto;
                }
                .st-stage5-badge { animation: stPulseGlow 1.8s infinite ease-in-out; }
                .st-stage6-badge { animation: stStage6GodGlow 1.3s infinite ease-in-out; background: linear-gradient(135deg, #fbbf24 0%, #ff0055 50%, #2e1065 100%) !important; color: #fff !important; text-shadow: 0 1px 4px #000; }
                .st-emo-pill { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 99px; font-size: 10px; font-weight: bold; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; line-height: 1.35; }
                .st-emo-stage6 { display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 99px; font-size: 10px; font-weight: 900; white-space: nowrap; background: linear-gradient(90deg, #f59e0b, #ff0055, #3b0764); color: #fff !important; border: 1px solid #fde047; box-shadow: 0 0 10px rgba(255, 0, 85, 0.85); }
                .st-heart-beat { display: inline-block; animation: stHeartbeat 1.3s infinite ease-in-out; }

                #st-v5-layout-wrap { display: flex; flex: 1; min-height: 0; overflow: hidden; flex-direction: row; }
                #st-v5-tabs {
                    width: 62px; padding: 8px 5px; display: flex; flex-direction: column; gap: 6px;
                    overflow-y: auto; border-right: 1px solid rgba(255,255,255,0.1);
                    background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.18)); flex-shrink: 0;
                }
                #st-v5-body { flex: 1; padding: 10px 12px; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; }

                @media (max-width: 560px) {
                    #st-v5-panel {
                        left: 2vw !important; top: 3.5vh !important;
                        width: 96vw !important; height: 89vh !important;
                        max-height: 89vh !important; max-width: 96vw !important;
                    }
                    #st-v5-header {
                        padding: 6px 8px !important;
                        gap: 4px !important;
                        flex-wrap: wrap !important;
                    }
                    #st-v5-title {
                        font-size: 12px !important;
                        max-width: 38vw !important;
                        flex: 1 1 auto !important;
                    }
                    #st-v5-header button {
                        padding: 3px 6px !important;
                        font-size: 10px !important;
                    }
                    #st-hdr-close {
                        padding: 4px 9px !important;
                        font-size: 12px !important;
                        background: #ff003c !important;
                        border: 1px solid #ffe4e6 !important;
                        box-shadow: 0 0 8px rgba(255,0,60,0.8) !important;
                        flex-shrink: 0 !important;
                    }
                    #st-v5-layout-wrap { flex-direction: column-reverse !important; }
                    #st-v5-tabs {
                        width: 100% !important; height: auto !important;
                        flex-direction: row !important; overflow-x: auto !important; overflow-y: hidden !important;
                        border-right: none !important; border-top: 1px solid rgba(255,255,255,0.15) !important;
                        padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px)) 8px !important;
                        gap: 6px !important; background: rgba(8,4,16,0.92) !important;
                    }
                    #st-v5-tabs .st-tab-btn { min-width: 54px !important; flex-shrink: 0 !important; padding: 5px 6px !important; }
                    #st-v5-body { padding: 8px 9px !important; }
                    .st-card-thumb-wrap { width: 62px !important; height: 62px !important; }
                }
                #st-v5-body::-webkit-scrollbar, #st-v5-tabs::-webkit-scrollbar { width: 4px; height: 3px; }
                #st-v5-body::-webkit-scrollbar-thumb, #st-v5-tabs::-webkit-scrollbar-thumb { background: rgba(243, 139, 168, 0.45); border-radius: 99px; }
            `;
            document.head.appendChild(style);
        }

        function showToast(msg, type = "success", duration = 3000) {
            if (!userSettings.enabled) return;
            try { if (window.toastr && typeof window.toastr[type] === "function") window.toastr[type](msg, "📊 状态栏 1.0"); } catch (e) {}
            let box = document.getElementById("st-v10-toast");
            if (!box) {
                box = document.createElement("div"); box.id = "st-v10-toast";
                box.style.cssText = "position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:2147483647;padding:9px 20px;border-radius:99px;font-family:'Microsoft YaHei',sans-serif;font-size:12.5px;font-weight:bold;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,0.85);transition:all 0.25s ease;pointer-events:none;display:none;align-items:center;gap:8px;backdrop-filter:blur(10px);max-width:92vw;text-align:center;";
                document.body.appendChild(box);
            }
            const colors = {
                success: "linear-gradient(135deg, rgba(22,163,74,0.96), rgba(21,128,61,0.96))",
                info: "linear-gradient(135deg, rgba(244,114,182,0.96), rgba(168,85,247,0.96))",
                warn: "linear-gradient(135deg, rgba(234,179,8,0.96), rgba(202,138,4,0.96))",
                error: "linear-gradient(135deg, rgba(220,38,38,0.96), rgba(153,27,27,0.96))"
            };
            box.style.background = colors[type] || colors.info;
            box.style.border = "1.5px solid rgba(255,255,255,0.45)";
            box.textContent = msg;
            box.style.display = "flex";
            clearTimeout(box._timer);
            box._timer = setTimeout(() => { box.style.display = "none"; }, duration);
        }

        const DIFFICULTY_PRESETS = {
            "easy":   { label: "🌸 轻度催情 (1x)", mult: 1.0,  short: "1x轻度" },
            "normal": { label: "🌙 标准黄油 (3x)", mult: 3.0,  short: "3x标准" },
            "hard":   { label: "🔥 硬核慢热 (8x)", mult: 8.0,  short: "8x硬核" },
            "hell":   { label: "💀 地狱调教 (20x)", mult: 20.0, short: "20x地狱" },
            "abyss":  { label: "👑 深渊神格 (50x)", mult: 50.0, short: "50x深渊" }
        };

        let userSettings = {
            enabled: true, hideRawBlock: true, theme: "魅魔粉", difficultyMode: "normal",
            worldBreakMode: "auto", personaMode: "evolution", contrastInnerActive: false,
            mobileLiteMode: false, compactCards: false, soundEnabled: false,
            showXrayOnHome: true, compactPromptMode: true, autoDockEdge: true,
            zhjAutoCapture: true, zhjSendMode: "auto_send",
            customExtraPrompt: "", customAsmrQuotes: {},
            strictMentalLock: true, injectReversePrompt: true, autoMetabolism: true,
            width: 540, height: 700, fontScale: 100,
            apiUrl: "", apiKey: "", apiModel: "", modelList: [], autoCallApiOnNewMsg: false,
            customTargetName: "", lockedAppearanceTags: "",
            autoGenOnMajorChange: false, autoGenEveryChange: false, autoGenCooldownSec: 30,
            autoGenItemMap: { "小穴实况": true, "子宫实况": true, "骚口实况": true, "胸部实况": true, "当前姿势": true, "身份与背景": true },
            installedPatches: [], pinnedItems: {}, cgGallery: [],
            favoriteGallery: [], globalPinnedStageImgs: {}, reusableImgPool: [], poolRandomEnabled: true,
            hypnoTriggers: [],
            parasiteState: { type: "无寄生", lv: 0, eggCount: 0 },
            objectificationId: "free", edgingLockActive: false,
            clothDurability: 100, directorSendToChat: false
        };

        function loadSettings() {
            try {
                const s = JSON.parse(localStorage.getItem(EXT_ID + "_v20_cfg") || localStorage.getItem(EXT_ID + "_v10_cfg") || "{}");
                userSettings = { ...userSettings, ...s };
                userSettings.width = Math.max(330, Math.min(920, safeNum(userSettings.width, 540)));
                userSettings.height = Math.max(360, Math.min(920, safeNum(userSettings.height, 700)));
                userSettings.fontScale = Math.max(80, Math.min(135, safeNum(userSettings.fontScale, 100)));
                if (!THEMES[userSettings.theme]) userSettings.theme = "魅魔粉";
                if (!DIFFICULTY_PRESETS[userSettings.difficultyMode]) userSettings.difficultyMode = "normal";
                if (!RUIN_PERSONA_MODES[userSettings.personaMode]) userSettings.personaMode = "evolution";
                userSettings.favoriteGallery = Array.isArray(userSettings.favoriteGallery) ? userSettings.favoriteGallery : [];
                userSettings.reusableImgPool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                if (typeof userSettings.poolRandomEnabled !== "boolean") userSettings.poolRandomEnabled = true;
                userSettings.globalPinnedStageImgs = userSettings.globalPinnedStageImgs || {};
                userSettings.hypnoTriggers = Array.isArray(userSettings.hypnoTriggers) ? userSettings.hypnoTriggers : [];
                userSettings.parasiteState = (userSettings.parasiteState && typeof userSettings.parasiteState === "object") ? userSettings.parasiteState : { type: "无寄生", lv: 0, eggCount: 0 };
                if (typeof userSettings.btnX !== "number") userSettings.btnX = Math.max(12, window.innerWidth - 68);
                if (typeof userSettings.btnY !== "number") userSettings.btnY = Math.max(80, Math.round(window.innerHeight * 0.2));
                if (typeof userSettings.panelX !== "number") userSettings.panelX = Math.max(8, Math.round((window.innerWidth - Math.min(window.innerWidth - 16, 540)) / 2));
                if (typeof userSettings.panelY !== "number") userSettings.panelY = 42;
            } catch (e) {}
        }

        function saveSettings() {
            try {
                const slimSettings = {
                    ...userSettings,
                    cgGallery: []
                };
                if (Array.isArray(slimSettings.reusableImgPool) && slimSettings.reusableImgPool.length > 1200) {
                    slimSettings.reusableImgPool = slimSettings.reusableImgPool.slice(0, 1200);
                }
                localStorage.setItem(EXT_ID + "_v20_cfg", JSON.stringify(slimSettings));
            } catch (e) {
                console.warn("[状态栏1.0] 设置写入超限保护:", e);
            }
        }

        function getDifficultyProfile() {
            const p = DIFFICULTY_PRESETS[userSettings.difficultyMode] || DIFFICULTY_PRESETS["normal"];
            return { mode: userSettings.difficultyMode, name: p.short, fullLabel: p.label, mult: p.mult };
        }

        function tier6(val, rev = false) {
            const n = Math.max(0, Math.min(100, Math.round(safeNum(val, 0))));
            const v = rev ? (100 - n) : n;
            if (v >= 100) return 5;
            if (v >= 80)  return 4;
            if (v >= 60)  return 3;
            if (v >= 40)  return 2;
            if (v >= 20)  return 1;
            return 0;
        }

        function stageNameFromVal(val, rev = false) {
            return ["第一阶段", "第二阶段", "第三阶段", "第四阶段", "第五阶段", "第六阶段·极"][tier6(val, rev)];
        }

        const EXCLUSIVE_SPECTRA = {
            cockLove: { grads: ["linear-gradient(90deg,#93c5fd,#cbd5e1)","linear-gradient(90deg,#fbcfe8,#f472b6)","linear-gradient(90deg,#f472b6,#e879f9)","linear-gradient(90deg,#c084fc,#9333ea)","linear-gradient(90deg,#e11d48,#881337)","linear-gradient(90deg,#fbbf24 0%,#ff0055 50%,#3b0764 100%)"], cols: ["#bfdbfe","#fbcfe8","#f5d0fe","#e9d5ff","#fda4af","#fde047"], emos: ["(˘•ω•˘)🛡️戒备排斥","(￣_￣)🍆粘膜适应","(⁄•⁄ω⁄•⁄)💓空虚渴求","(º﹃º )👅跪舔崇拜","(♡°▽°♡)🐶断根戒断","♛(🤪🍆💀)脑干阳具寄生"] },
            lust:     { grads: ["linear-gradient(90deg,#a7f3d0,#bae6fd)","linear-gradient(90deg,#fde68a,#fdba74)","linear-gradient(90deg,#fb923c,#f43f5e)","linear-gradient(90deg,#f43f5e,#dc2626)","linear-gradient(90deg,#dc2626,#7f1d1d)","linear-gradient(90deg,#fff 0%,#ff003c 45%,#450a0a 100%)"], cols: ["#a7f3d0","#fde68a","#fdba74","#fda4af","#f87171","#fef08a"], emos: ["( -_-)❄️清心克制","(｡•́︿•̀｡)🌡️春情微燥","(⸝⸝＞◡＜⸝⸝)🔥欲火焚身","(🥵💦)🌋重度发骚","(🤪🔥)♨️狂暴发情","💥(🥵❤️‍🔥💀)下丘脑烧毁"] },
            corr:     { grads: ["linear-gradient(90deg,#fff,#cbd5e1)","linear-gradient(90deg,#e2e8f0,#c084fc)","linear-gradient(90deg,#c084fc,#7e22ce)","linear-gradient(90deg,#9333ea,#be123c)","linear-gradient(90deg,#be123c,#3b0764,#09000b)","linear-gradient(90deg,#fde047 0%,#9333ea 45%,#020005 100%)"], cols: ["#f8fafc","#e9d5ff","#d8b4fe","#f0abfc","#fda4af","#fde047"], emos: ["(｡•̀ᴗ-)✨完好清白","( ´•̥×•̥`)🌫️初度染尘","(¬‿¬ )🍷食髓知味","(淫▽淫)👠放荡娼妇","(🤪🖤⛓️)🐷公用精盆","💀(👁️‍🗨️🖤🔞)彻底崩坏肉坑"] },
            shame:    { grads: ["linear-gradient(90deg,#ffe4e6,#fb7185,#e11d48)","linear-gradient(90deg,#fbcfe8,#ec4899)","linear-gradient(90deg,#e9d5ff,#a855f7)","linear-gradient(90deg,#a855f7,#be123c)","linear-gradient(90deg,#be123c,#1f000d)","linear-gradient(90deg,#00f5d4 0%,#ff0055 50%,#09000b 100%)"], cols: ["#fecdd3","#fbcfe8","#e9d5ff","#fda4af","#fb7185","#67e8f9"], emos: ["(⁄>⁄ω⁄<⁄)🍅羞愤自持","(🫣💦)耳根滚烫","( ˙-˙ )😐习以为常","(😏👙)敞腿任看","(🤪🐾)羞耻全灭","📸(🤪✌️💀)羞耻神经坏死"] },
            obey:     { grads: ["linear-gradient(90deg,#94a3b8,#cbd5e1)","linear-gradient(90deg,#93c5fd,#c4b5fd)","linear-gradient(90deg,#f9a8d4,#c084fc)","linear-gradient(90deg,#fbbf24,#d97706)","linear-gradient(90deg,#e11d48,#4c0519)","linear-gradient(90deg,#fde047 0%,#d97706 45%,#1c1917 100%)"], cols: ["#cbd5e1","#bfdbfe","#fbcfe8","#fde68a","#fda4af","#fde047"], emos: ["( `^´ )⚔️孤高自主","(´-ω-`)💧被动妥协","( ´•̥ω•̥`)🙇温顺配合","(▽・ω・▽)🐾摇尾乞怜","(⛓️🐶💦)绝对盲从","👑(🧎‍♀️👅💀)前额叶切除木偶"] },
            pleas:    { grads: ["linear-gradient(90deg,#f1f5f9,#fbcfe8)","linear-gradient(90deg,#f9a8d4,#ec4899)","linear-gradient(90deg,#e879f9,#a855f7)","linear-gradient(90deg,#ff0a54,#9333ea)","linear-gradient(90deg,#ff003c,#4a0018)","linear-gradient(90deg,#fff 0%,#ff0055 45%,#3b0764 100%)"], cols: ["#f8fafc","#fbcfe8","#f5d0fe","#fda4af","#ff4d6d","#fff"], emos: ["( ˘ω˘ )💤神思清明","(😳⚡)尾椎微麻","(🥺💓)趾尖蜷缩","(🥵⚡💦)濒临绝顶","(🤪⛲)潮吹失神","⚡(翻白眼👅💀)多巴胺烧穿熔断"] },
            hypno:    { grads: ["linear-gradient(90deg,#7dd3fc,#bae6fd)","linear-gradient(90deg,#818cf8,#c084fc)","linear-gradient(90deg,#a855f7,#ec4899)","linear-gradient(90deg,#ec4899,#7e22ce)","linear-gradient(90deg,#7e22ce,#1e1b4b)","linear-gradient(90deg,#ff007f 0%,#7e22ce 50%,#05000a 100%)"], cols: ["#bae6fd","#c7d2fe","#f5d0fe","#fbcfe8","#d8b4fe","#ff758f"], emos: ["(・_・)🧠理智完好","(°_° )🌀浅层恍惚","(＠_＠;)💫催眠暗示","(♡_♡)🎀常识改写","(🤤💭)人格碎裂","💖(👁️♡👁️💀)脑实质海绵化痴呆"] },
            drug:     { grads: ["linear-gradient(90deg,#86efac,#bbf7d0)","linear-gradient(90deg,#bef264,#facc15)","linear-gradient(90deg,#a3e635,#c084fc)","linear-gradient(90deg,#e879f9,#be123c)","linear-gradient(90deg,#9333ea,#3b0764)","linear-gradient(90deg,#a3e635 0%,#ff0055 50%,#1a0014 100%)"], cols: ["#bbf7d0","#fef08a","#d9f99d","#f5d0fe","#e9d5ff","#bef264"], emos: ["(🌱)纯净无毒","(😳🍷)微醺依恋","(🥵🧪)药力发热","(🤤💉)精液戒断","(🤪🧪💦)断精发狂","☣️(🤪💉💀)脑脊液毒化母猪"] },
            mouth:    { grads: ["linear-gradient(90deg,#fecdd3,#fda4af)","linear-gradient(90deg,#fda4af,#fb7185)","linear-gradient(90deg,#fb7185,#e11d48)","linear-gradient(90deg,#e11d48,#9d174d)","linear-gradient(90deg,#fff,#e11d48,#4c0519)","linear-gradient(90deg,#fde047 0%,#e11d48 50%,#1f000d 100%)"], cols: ["#ffe4e6","#fecdd3","#fda4af","#f472b6","#fda4af","#fde047"], emos: ["💋洁净初唇","👅唇肿涎溢","😮‍💨咽喉松弛","🤤颚骨半脱臼","🤪食道肉壶化","💀口腔排泄器畸变"] },
            chest:    { grads: ["linear-gradient(90deg,#fff1f2,#fbcfe8)","linear-gradient(90deg,#fbcfe8,#f472b6)","linear-gradient(90deg,#f472b6,#db2777)","linear-gradient(90deg,#fef3c7,#f472b6,#be185d)","linear-gradient(90deg,#fff,#ec4899,#831843)","linear-gradient(90deg,#fffbeb 0%,#ff0055 50%,#3b0764 100%)"], cols: ["#fce7f3","#fbcfe8","#f9a8d4","#fef3c7","#fbcfe8","#fde047"], emos: ["🌸娇嫩处乳","🍒乳尖肥大","🥵乳晕黑紫扩张","🍼乳腺失控漏奶","🐄下垂巨乳奶袋","💀崩坏泌乳肉囊"] },
            vag:      { grads: ["linear-gradient(90deg,#ffe4e6,#f9a8d4)","linear-gradient(90deg,#f9a8d4,#ec4899)","linear-gradient(90deg,#ec4899,#e11d48)","linear-gradient(90deg,#e11d48,#9d174d)","linear-gradient(90deg,#ff003c,#500724)","linear-gradient(90deg,#fde047 0%,#ff003c 48%,#1a000c 100%)"], cols: ["#ffe4e6","#fbcfe8","#fda4af","#f472b6","#ff4d6d","#fde047"], emos: ["🌸紧致初鲍","💧初破红肿","🌺外翻黑木耳","🥵括约肌松弛洞开","🤪肉壁脱垂漏精壶","💀彻底崩坏烂肉洞"] },
            womb:     { grads: ["linear-gradient(90deg,#fce7f3,#f0abfc)","linear-gradient(90deg,#f0abfc,#d946ef)","linear-gradient(90deg,#d946ef,#be185d)","linear-gradient(90deg,#be185d,#881337)","linear-gradient(90deg,#fff,#be123c,#3b0764)","linear-gradient(90deg,#fde047 0%,#d946ef 45%,#2e1065 100%)"], cols: ["#f5d0fe","#f0abfc","#e879f9","#fda4af","#ffccd5","#fde047"], emos: ["🤍紧闭处子","🥺宫口充血微松","🫀宫口扩张锁精","🥵宫腔肥大下坠","🤪宫颈重度脱垂","💀外翻脱垂死肉苗床"] },
            clit:     { grads: ["linear-gradient(90deg,#fef9c3,#fbcfe8)","linear-gradient(90deg,#fde047,#f472b6)","linear-gradient(90deg,#facc15,#ec4899)","linear-gradient(90deg,#f59e0b,#e11d48)","linear-gradient(90deg,#ff003c,#7e22ce)","linear-gradient(90deg,#fef08a 0%,#00f5d4 45%,#be123c 100%)"], cols: ["#fef9c3","#fde68a","#fbcfe8","#fdba74","#fda4af","#67e8f9"], emos: ["🌱包皮隐没","😳充血外露","⚡阴蒂肥大勃起","🥵尿道扩张漏尿","⛲阴蒂肉棒化失禁","💀括约肌坏死漏尿狂"] },
            anal:     { grads: ["linear-gradient(90deg,#fed7aa,#fda4af)","linear-gradient(90deg,#fda4af,#e11d48)","linear-gradient(90deg,#e11d48,#9f1239)","linear-gradient(90deg,#9f1239,#6b21a8)","linear-gradient(90deg,#7e22ce,#3b0764)","linear-gradient(90deg,#fb923c 0%,#be123c 50%,#1a0014 100%)"], cols: ["#fed7aa","#fda4af","#fb7185","#e9d5ff","#d8b4fe","#fdba74"], emos: ["💮紧闭菊蕾","😣裂伤红肿","😮‍💨褶皱磨平松弛","🕳️后庭空洞不合","🥛直肠翻肉轻度脱肛","💀重度脱肛崩坏排泄腔"] },
            pee:      { grads: ["linear-gradient(90deg,#fff,#fef9c3)","linear-gradient(90deg,#fef08a,#facc15)","linear-gradient(90deg,#facc15,#f59e0b)","linear-gradient(90deg,#ea580c,#e11d48)","linear-gradient(90deg,#e11d48,#881337)","linear-gradient(90deg,#fde047 0%,#ff003c 50%,#1a0008 100%)"], cols: ["#fef9c3","#fde047","#fdba74","#fda4af","#ff4d6d","#fde047"], emos: ["🤍尿道紧闭","😳小腹微酸","😣夹腿憋尿","🥵濒临漏尿","💦括约肌崩解","⛲24h失禁滴尿"] },
            semen:    { grads: ["linear-gradient(90deg,#64748b,#94a3b8)","linear-gradient(90deg,#e2e8f0,#fff)","linear-gradient(90deg,#fff,#fbcfe8,#f472b6)","linear-gradient(90deg,#fff,#ec4899,#be123c)","linear-gradient(90deg,#fff,#ff0a54,#3b0764)","linear-gradient(90deg,#fff 0%,#fde047 35%,#ff0055 100%)"], cols: ["#cbd5e1","#fff","#fbcfe8","#fda4af","#ffccd5","#fde047"], emos: ["🤍无残留","🥛微量挂壁","🤤白浊咕啾","🥵灌满外溢","🫃精盆撑满","💥灌爆撑裂苗床"] },
            milk:     { grads: ["linear-gradient(90deg,#64748b,#94a3b8)","linear-gradient(90deg,#fffbeb,#fef3c7)","linear-gradient(90deg,#fef3c7,#fde68a)","linear-gradient(90deg,#fde68a,#f9a8d4)","linear-gradient(90deg,#fffbeb,#fb7185,#be123c)","linear-gradient(90deg,#fff 0%,#fde047 45%,#ec4899 100%)"], cols: ["#cbd5e1","#fef3c7","#fde68a","#fbcfe8","#fecdd3","#fde047"], emos: ["🌸未泌乳","🍼乳腺微胀","🥺乳尖渗奶","🥵涨奶酸痛","🐄双乳狂喷","🌊失禁浊乳喷泉"] },
            sta:      { grads: ["linear-gradient(90deg,#bbf7d0,#4ade80,#16a34a)","linear-gradient(90deg,#fef08a,#facc15)","linear-gradient(90deg,#fed7aa,#fb923c)","linear-gradient(90deg,#fda4af,#e11d48)","linear-gradient(90deg,#dc2626,#450a0a)","linear-gradient(90deg,#450a0a 0%,#090000 100%)"], cols: ["#86efac","#fde047","#fdba74","#fda4af","#f87171","#fca5a5"], emos: ["✨亭亭玉立","😮‍💨腰腿酸软","🥵膝软外八不合","🫠双腿痉挛瘫软","😵‍💫髋骨脱臼爬行","💀四肢废用肉垫"] },
            expose:   { grads: ["linear-gradient(90deg,#bae6fd,#38bdf8)","linear-gradient(90deg,#fde68a,#f59e0b)","linear-gradient(90deg,#fdba74,#f43f5e)","linear-gradient(90deg,#e879f9,#9333ea)","linear-gradient(90deg,#ff0055,#4c0519)","linear-gradient(90deg,#fde047 0%,#ff0055 50%,#09000b 100%)"], cols: ["#7dd3fc","#fde047","#fda4af","#f0abfc","#fb7185","#fde047"], emos: ["🛡️声誉完好","👀私下窃语","📸把柄留影流传","📡暗网视频疯传","🚨熟人视奸认出","💀全城公用便器社死"] }
        };

        function getThemedBarStyle(pct, barTheme = "pleas") {
            if (barTheme === "none") return { grad: "linear-gradient(90deg,#f472b6,#a855f7)", glow: "none", labelColor: "#fbcfe8", emo: "", tier: 0 };
            const p = Math.max(0, Math.min(100, Math.round(safeNum(pct, 0))));
            const isRev = (barTheme === "shame" || barTheme === "sta");
            let t = tier6(p, isRev);
            if (barTheme === "semen" || barTheme === "milk") {
                if (p === 0) t = 0; else if (p < 30) t = 1; else if (p < 60) t = 2; else if (p < 85) t = 3; else if (p < 100) t = 4; else t = 5;
            }
            const spec = EXCLUSIVE_SPECTRA[barTheme] || EXCLUSIVE_SPECTRA.pleas;
            const grad = spec.grads[t] || spec.grads[0], col = spec.cols[t] || "#f9e2af", rawEmo = spec.emos[t] || "";
            const isMax = (t === 5);
            const glow = isMax ? "0 0 14px #ff0055,0 0 22px #fde047,inset 0 0 6px #fff" : (t >= 3 ? `0 0 10px ${col}88` : `0 0 5px ${col}44`);
            const emo = isMax ? `<span class="st-emo-stage6">${rawEmo}</span>` : `<span class="st-emo-pill" style="color:${col};border:1px solid ${col}55;background:rgba(0,0,0,0.45);">${rawEmo}</span>`;
            return { grad, glow, labelColor: col, emo, tier: t };
        }

        function cleanThoughtText(str) {
            return safeStr(str).replace(/【(?:生理层|心理层|欲望层)】/g, "").replace(/\s*｜\s*/g, "").replace(/^[\s"“'‘*]+|[\s"”'’*]+$/g, "").replace(/\*\*/g, "").trim();
        }

        function checkCardAvailable(silent = false) {
            const ctx = safeCtx();
            const hasChar = ctx?.characterId !== undefined && ctx?.characterId !== null && ctx?.name2;
            const hasGroup = Boolean(ctx?.groupId);
            const hasChat = Array.isArray(ctx?.chat) && ctx.chat.length > 0;
            if (!hasChar && !hasGroup && !hasChat) {
                if (!silent) showToast("⚠️ 当前未开启任何角色对话或群聊记录为空！", "warn", 3500);
                return false;
            }
            return true;
        }

        function getInitialVars() {
            return {
                档案: { 手动锁定真名: "", 当前认知名字: "", 锁定外貌DNA: "", 原身旧名: "", 种族与体质: "", 身份与背景: "", 肉体外貌实况: "", 表里风评与称号: "", 致命把柄与威胁: "无", 风月挂牌身价: "", 当前处境: "" },
                核心数值: { 对肉棒好感度: 0, 性欲程度: 0, 淫乱恶堕: 0 },
                精神与心理: { 羞耻度: 100, 服从度: 0, 沦陷度: 0, 快感累积: 0, 意识清醒度: 100, 人格崩解度: 0, 媚药精液毒瘾: 0, 语言退化阿嘿颜: 0 },
                身体: { 体力: 100, 敏感度倍率: 1.0 },
                性癖: { 条目: [] }, 恩客图鉴: {}, 已屏蔽恩客: [], 历史最高崩坏度: {}, 上帝强制锁定: {},
                专属相册: [], 断精回合数: 0, 本轮失控事件: "",
                实况: { 内心独白: "", 当前姿势: "", 当前衣装: "", 骚口实况: "", 胸部实况: "", 小穴实况: "", 子宫实况: "", 阴蒂尿道实况: "", 屁眼实况: "" },
                穿搭: { 头饰与眼部: "", 颈部与项圈: "", 胸罩与裹胸: "", 上衣与束腰: "", 内裤与遮挡: "", 下装与裙裤: "", 丝袜与腿部: "", 鞋子与玉足: "" },
                计数: { 性交: { 口: 0, 小穴: 0, 屁眼: 0, 乳穴: 0, 足腿: 0, 兽交异种: 0 }, 高潮: { 总数: 0, 强制: 0, 公开场合: 0, 寸止: 0 }, 射精: { 内射: 0, 颜射体外: 0 }, 精液摄入: { 吞精次数: 0, 累计毫升: 0 }, 泌乳: { 喷乳次数: 0, 累计毫升: 0 }, 自慰: 0, 失控: { 失禁: 0, 喷潮: 0, 阿嘿颜: 0 }, 暴露: { 露出: 0, 被围观人次: 0, 被拍摄留影: 0 }, 交易: { 接客卖身: 0, 被外借共享: 0, 轮奸群交: 0, 睡眠昏迷奸: 0 } },
                受孕与生理: { 子宫怀孕: 0, 怀孕进度: 0, 受孕概率: 0, 生理周期阶段: "正常生理期", 卵子状态: "未排卵", 宫内精液归属: "无", 生产产卵次数: 0 },
                体内精液存量: { 口内毫升: 0, 小穴毫升: 0, 子宫毫升: 0, 屁眼毫升: 0 },
                痕迹与标记: { 体表痕迹: "无", 淫纹与刻印: "无", 公开涂鸦字迹: "无", 穿刺与环饰: "无", 鞭痕与掌印: 0, 初夜破瓜纪念: "处女膜完好无损" },
                体内道具与权限: { 体内道具: "无", 束缚状态: "无", 穿戴中的标记物: "", 肉体所有权: "自由身", 排泄与高潮权限: "自主控制", 常识改写状态: "无" },
                调教进度: { 规矩与日程: "", 条件反射触发词: "无", 媚药与发情毒: "无" },
                精神与心理扩展: { 当前敏感点: "", 催眠深度: 0 },
                按钮详情: {}, 性癖详情: {}, 自定义条目: {}
            };
        }

        function normalizeVarsStructure(v) {
            if (!v || typeof v !== "object") return v;
            v.计数 = (v.计数 && typeof v.计数 === "object") ? v.计数 : {};
            if (typeof v.计数.高潮 !== "object" || v.计数.高潮 === null) {
                const n = Number(v.计数.高潮) || 0;
                v.计数.高潮 = { 总数: n, 强制: 0, 公开场合: 0, 寸止: 0 };
            }
            if (typeof v.计数.失控 !== "object" || v.计数.失控 === null) {
                const n = Number(v.计数.失控) || 0;
                v.计数.失控 = { 失禁: n, 喷潮: 0, 阿嘿颜: 0 };
            }
            if (typeof v.计数.失禁 === "number") {
                v.计数.失控.失禁 = Math.max(safeNum(v.计数.失控.失禁, 0), v.计数.失禁);
                delete v.计数.失禁;
            }
            if (typeof v.计数.喷潮 === "number") {
                v.计数.失控.喷潮 = Math.max(safeNum(v.计数.失控.喷潮, 0), v.计数.喷潮);
                delete v.计数.喷潮;
            }
            if (typeof v.计数.性交 !== "object" || v.计数.性交 === null) {
                v.计数.性交 = { 口: 0, 小穴: Number(v.计数.性交) || 0,屁眼: 0, 乳穴: 0, 足腿: 0, 兽交异种: 0 };
            }
            if (typeof v.计数.射精 !== "object" || v.计数.射精 === null) {
                v.计数.射精 = { 内射: Number(v.计数.射精) || 0, 颜射体外: 0 };
            }
            if (typeof v.计数.精液摄入 !== "object" || v.计数.精液摄入 === null) {
                v.计数.精液摄入 = { 吞精次数: Number(v.计数.精液摄入) || 0, 累计毫升: 0 };
            }
            if (typeof v.计数.泌乳 !== "object" || v.计数.泌乳 === null) {
                v.计数.泌乳 = { 喷乳次数: Number(v.计数.泌乳) || 0, 累计毫升: 0 };
            }
            if (typeof v.计数.暴露 !== "object" || v.计数.暴露 === null) {
                v.计数.暴露 = { 露出: Number(v.计数.暴露) || 0, 被围观人次: 0, 被拍摄留影: 0 };
            }
            if (typeof v.计数.交易 !== "object" || v.计数.交易 === null) {
                v.计数.交易 = { 接客卖身: Number(v.计数.交易) || 0, 被外借共享: 0, 轮奸群交: 0, 睡眠昏迷奸: 0 };
            }
            v.体内精液存量 = (v.体内精液存量 && typeof v.体内精液存量 === "object") ? v.体内精液存量 : { 口内毫升: 0, 小穴毫升: 0, 子宫毫升: 0, 屁眼毫升: 0 };
            v.核心数值 = (v.核心数值 && typeof v.核心数值 === "object") ? v.核心数值 : { 对肉棒好感度: 0, 性欲程度: 0, 淫乱恶堕: 0 };
            v.精神与心理 = (v.精神与心理 && typeof v.精神与心理 === "object") ? v.精神与心理 : { 羞耻度: 100, 服从度: 0, 沦陷度: 0, 快感累积: 0, 意识清醒度: 100, 人格崩解度: 0, 媚药精液毒瘾: 0, 语言退化阿嘿颜: 0 };
            v.身体 = (v.身体 && typeof v.身体 === "object") ? v.身体 : { 体力: 100, 敏感度倍率: 1.0 };
            v.实况 = (v.实况 && typeof v.实况 === "object") ? v.实况 : {};
            v.穿搭 = (v.穿搭 && typeof v.穿搭 === "object") ? v.穿搭 : {};
            v.档案 = (v.档案 && typeof v.档案 === "object") ? v.档案 : {};
            v.痕迹与标记 = (v.痕迹与标记 && typeof v.痕迹与标记 === "object") ? v.痕迹与标记 : { 体表痕迹: "无", 淫纹与刻印: "无", 公开涂鸦字迹: "无", 穿刺与环饰: "无", 鞭痕与掌印: 0, 初夜破瓜纪念: "处女膜完好无损" };
            v.体内道具与权限 = (v.体内道具与权限 && typeof v.体内道具与权限 === "object") ? v.体内道具与权限 : { 体内道具: "无", 束缚状态: "无", 穿戴中的标记物: "", 肉体所有权: "自由身", 排泄与高潮权限: "自主控制", 常识改写状态: "无" };
            v.专属相册 = Array.isArray(v.专属相册) ? v.专属相册 : [];
            return v;
        }

        let curVars = getInitialVars(), latestStatus = null, activeCat = null, viewingHistoryFloor = null;
        let isPanelOpen = false, isSettingsOpen = false;
        const SHORT_NAMES = { "档案与风评": "档案", "恶堕与脑改": "恶堕", "下流性癖库": "性癖", "六孔与储精": "六孔", "肉改与道具": "肉改", "全身穿搭": "穿搭", "苗床与受孕": "受孕", "恩客图鉴": "恩客", "淫乱总账": "总账" };

        function getChatStoreKey() {
            const ctx = safeCtx();
            const cid = safeStr(ctx?.chatId || ctx?.chat_metadata?.chat_id_hash || ctx?.chat_metadata?.main_chat || "no_cid").trim();
            const chId = safeStr(ctx?.groupId || ctx?.characterId || ctx?.name2 || "no_char").trim();
            const firstDate = safeStr(ctx?.chat?.[0]?.send_date || ctx?.chat?.[1]?.send_date || "").replace(/[^0-9]/g, "");
            const firstMesHash = safeStr(ctx?.chat?.[0]?.mes).slice(0, 24).replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, "");
            return `${EXT_ID}_v22_isolated_${chId}_${cid}_${firstDate}_${firstMesHash}`;
        }

        function loadChatCache() {
            try {
                const key = getChatStoreKey();
                const raw = localStorage.getItem(key);
                if (!raw) return null;
                const parsed = JSON.parse(raw);
                const curLen = safeCtx()?.chat?.length || 0;
                if (curLen <= 1 && typeof parsed?.floorLen === "number" && parsed.floorLen > 1) {
                    localStorage.removeItem(key);
                    return null;
                }
                if (parsed && parsed.快照) normalizeVarsStructure(parsed.快照);
                return parsed;
            } catch (e) { return null; }
        }

        function sanitizeBase64FromBtnDetails(btnDetails) {
            if (!btnDetails || typeof btnDetails !== "object") return {};
            const cleaned = {};
            for (const [k, obj] of Object.entries(btnDetails)) {
                if (!obj || typeof obj !== "object") continue;
                const copy = { ...obj };
                const realStgNow = Math.max(1, getRealStageByKey(k, curVars) || 3);
                if (typeof copy.imgUrl === "string" && copy.imgUrl.startsWith("data:")) {
                    const fallbackKey = getProtagScopedImgKey(k, realStgNow);
                    rawSaveDataUrlToDB(fallbackKey, copy.imgUrl).catch(() => {});
                    copy.imgUrl = normalizeImgKey(fallbackKey);
                }
                if (typeof copy.forceLatestImg === "string" && copy.forceLatestImg.startsWith("data:")) {
                    const fallbackKey = getProtagScopedImgKey(k, realStgNow);
                    rawSaveDataUrlToDB(fallbackKey, copy.forceLatestImg).catch(() => {});
                    copy.forceLatestImg = normalizeImgKey(fallbackKey);
                }
                if (copy.stageImgs && typeof copy.stageImgs === "object") {
                    const stgCopy = {};
                    for (const [sIdx, sVal] of Object.entries(copy.stageImgs)) {
                        if (typeof sVal === "string" && sVal.startsWith("data:")) {
                            const sKey = getProtagScopedImgKey(k, sIdx);
                            rawSaveDataUrlToDB(sKey, sVal).catch(() => {});
                            stgCopy[sIdx] = normalizeImgKey(sKey);
                        } else {
                            stgCopy[sIdx] = sVal;
                        }
                    }
                    copy.stageImgs = stgCopy;
                }
                if (copy.stageImgList && typeof copy.stageImgList === "object") {
                    const listCopy = {};
                    for (const [sIdx, arr] of Object.entries(copy.stageImgList)) {
                        if (!Array.isArray(arr)) continue;
                        listCopy[sIdx] = arr.map((sVal, i) => {
                            if (typeof sVal === "string" && sVal.startsWith("data:")) {
                                const sKey = `${getProtagScopedImgKey(k, sIdx)}_m${i}`;
                                rawSaveDataUrlToDB(sKey, sVal).catch(() => {});
                                return normalizeImgKey(sKey);
                            }
                            return sVal;
                        });
                    }
                    copy.stageImgList = listCopy;
                }
                cleaned[k] = copy;
            }
            return cleaned;
        }

        function saveChatCache(varsObj, floorLen = -1) {
            if (viewingHistoryFloor !== null) return;
            try {
                normalizeVarsStructure(varsObj);
                const curLen = floorLen >= 0 ? floorLen : (safeCtx()?.chat?.length || 0);
                const slimAlbum = (Array.isArray(varsObj.专属相册) ? varsObj.专属相册 : []).map(item => ({
                    ...item,
                    src: (item.dbKey && String(item.src || "").startsWith("data:")) ? "" : item.src
                }));
                const slimBtnDetails = sanitizeBase64FromBtnDetails(varsObj.按钮详情);

                varsObj.玩法扩展状态 = {
                    hypnoTriggers: Array.isArray(userSettings.hypnoTriggers) ? [...userSettings.hypnoTriggers] : [],
                    parasiteState: userSettings.parasiteState ? { ...userSettings.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 },
                    objectificationId: userSettings.objectificationId || "free",
                    edgingLockActive: Boolean(userSettings.edgingLockActive),
                    clothDurability: safeNum(userSettings.clothDurability, 100)
                };

                const slimRoleSlots = {};
                if (varsObj.角色独立槽位 && typeof varsObj.角色独立槽位 === "object") {
                    for (const [rName, rSlot] of Object.entries(varsObj.角色独立槽位)) {
                        if (!rSlot || typeof rSlot !== "object") continue;
                        slimRoleSlots[rName] = {
                            ...rSlot,
                            按钮详情: sanitizeBase64FromBtnDetails(rSlot.按钮详情)
                        };
                    }
                }

                const slimSnapshot = { ...varsObj, 专属相册: slimAlbum, 按钮详情: slimBtnDetails, 角色独立槽位: slimRoleSlots };

                const latestMesRaw = safeStr(safeCtx()?.chat?.[Math.max(0, curLen - 1)]?.mes);
                const curFloorHash = `${curLen}_${latestMesRaw.length}_${latestMesRaw.slice(0, 32)}_${latestMesRaw.slice(-32)}`;
                localStorage.setItem(getChatStoreKey(), JSON.stringify({
                    floorLen: curLen,
                    lastFloorHash: curFloorHash,
                    手动锁定真名: varsObj.档案?.手动锁定真名 || "",
                    锁定外貌DNA: varsObj.档案?.锁定外貌DNA || "",
                    专属相册: slimAlbum,
                    已屏蔽恩客: varsObj.已屏蔽恩客 || [],
                    历史最高崩坏度: varsObj.历史最高崩坏度 || {},
                    上帝强制锁定: varsObj.上帝强制锁定 || {},
                    角色独立槽位: slimRoleSlots,
                    玩法扩展状态: varsObj.玩法扩展状态,
                    快照: slimSnapshot,
                    按钮详情: slimBtnDetails,
                    性癖详情: varsObj.性癖详情 || {},
                    自定义条目: varsObj.自定义条目 || {}
                }));
            } catch (e) {
                console.warn("[状态栏1.0] 缓存空间接近上限，正在自动清理最旧的非活跃聊天快照...", e);
                try {
                    const currentKey = getChatStoreKey();
                    const allIsoKeys = [];
                    for (let i = 0; i < localStorage.length; i++) {
                        const k = localStorage.key(i);
                        if (k && k.startsWith(`${EXT_ID}_v22_isolated_`) && k !== currentKey) {
                            allIsoKeys.push(k);
                        }
                    }
                    allIsoKeys.slice(0, Math.max(5, Math.ceil(allIsoKeys.length * 0.35))).forEach(k => localStorage.removeItem(k));
                } catch (e2) {}
            }
        }

        function detectRealCharacterIdentity(v) {
            const diff = getDifficultyProfile();
            if (v?.档案?.种族与体质 && safeStr(v.档案.种族与体质).trim() && !/精灵之躯|修真者|魅魔之躯|普通人类/.test(v.档案.种族与体质)) {
                return safeStr(v.档案.种族与体质).trim();
            }
            return `难度${diff.mult}x`;
        }

        const INVALID_ROLE_NAME_REGEX = /^(?:主角|玩家|角色|女主|男主|她|他|我|你|它|user|char|system|无|未知|未知.*|.*未知.*|路人.*|系统|旁白|主持人|DM|模拟器|游戏|状态栏|道具|武器|物品|法宝|玩具|跳蛋|假阳具|震动棒|项圈|锁链|衣服|内裤|胸罩|丝袜|高跟鞋|触手|史莱姆|.*档案|当前.*|状态.*|环境.*)$/i;
        function isValidCharacterName(nameStr) {
            const n = safeStr(nameStr).trim();
            if (!n || n.length < 1 || n.length > 12) return false;
            if (INVALID_ROLE_NAME_REGEX.test(n)) return false;
            if (/(?:未知|道具|物品|系统|状态栏|档案|图鉴|总账|实况|数值|计数器|模式|测试|变量|目标|身份)$/.test(n)) return false;
            return true;
        }

        function detectProtagonistName(v) {
            const ctx = safeCtx(), chat = ctx?.chat || [];
            const charCardName = safeStr(ctx?.name2).trim();
            const userPersonaName = safeStr(ctx?.name1).trim();
            const deletedSet = new Set(Array.isArray(v?.已删除角色列表) ? v.已删除角色列表 : []);
            const isDmCard = /系统|旁白|主持人|DM|模拟器|游戏|世界|剧场|笔|状态栏|RPG|剧本/i.test(charCardName);

            // 1. 只有当用户「真正在弹窗里手输/点选切换过角色」或「副API明确从正文提取出非聊天名的真名」时，才使用手动锁定真名！
            // 如果旧缓存里锁定的名字恰好等于酒馆默认的 userPersonaName 或 DM卡名，则不盲目锁死，允许往下扫描正文真正的主角名！
            const lockedName = safeStr(v?.档案?.手动锁定真名).trim();
            const isLockedJustDefaultChatName = (lockedName === userPersonaName || (isDmCard && lockedName === charCardName)) && !v?.档案?._userExplicitlyPickedRole;
            if (lockedName && !isLockedJustDefaultChatName && isValidCharacterName(lockedName) && !deletedSet.has(lockedName)) {
                if (v && v.档案) v.档案.当前认知名字 = lockedName;
                return lockedName;
            }

            // 2. 从最新正文的 _.set 变量指令中提取主角名
            const knownRoots = new Set(["档案", "身体", "核心数值", "精神与心理", "受孕与生理", "计数", "体内精液存量", "痕迹与标记", "体内道具与权限", "实况", "穿搭", "调教进度", "精神与心理扩展"]);
            for (let i = chat.length - 1; i >= Math.max(0, chat.length - 5); i--) {
                const matches = [...safeStr(chat[i]?.mes).matchAll(/_\.(?:set|add)\s*\(\s*['"`]([^.'"`]+)\./g)];
                for (const m of matches) {
                    const cand = safeStr(m[1]).trim();
                    if (cand && !knownRoots.has(cand) && isValidCharacterName(cand) && !deletedSet.has(cand) && cand !== userPersonaName) {
                        if (v?.档案) v.档案.当前认知名字 = cand;
                        return cand;
                    }
                }
            }

            // 3. ★ 全方位从小说正文中挖掘真正的主角真名（支持开局设定、变身名、第三人称高频主语、对话称呼）
            if (chat.length > 0) {
                const morphState = resolveCurrentMorphedArchiveAndState(userPersonaName || "主角", chat);
                if (morphState.morphedAliasName && isValidCharacterName(morphState.morphedAliasName) && !deletedSet.has(morphState.morphedAliasName)) {
                    if (v?.档案) v.档案.当前认知名字 = morphState.morphedAliasName;
                    return morphState.morphedAliasName;
                }
                const scanText = [chat[0], ...chat.slice(-4)].map(m => safeStr(m?.mes)
                    .replace(/<think[\s\S]*?<\/think>|<think_nya>[\s\S]*?<\/think_nya>|<options>[\s\S]*?<\/options>|<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                ).join("\n");

                const storyNamePatterns = [
                    /(?:主角|女主|少女|少女名叫|女孩名叫|真名|姓名|名字|我叫|我的名字是|名字叫|真名是|现在是|化身成|变成了|重塑为|改写为|身为)[：:\s“"「『【]*([\u4e00-\u9fa5]{2,5})[”"」』】]*/,
                    /【([\u4e00-\u9fa5]{2,4})(?:的|·|：|:)/,
                    /\*[^*\n]{0,15}?([\u4e00-\u9fa5]{2,4})(?:感到|觉得|心想|暗想|咬着|看着|低头|双腿|小穴|胸前|浑身|身体)/,
                    /(?:^|[。！？\n])\s*([\u4e00-\u9fa5]{2,4})(?:感到|微微|深吸|低头|看着|跪坐|躺在|趴在|坐在|站在|夹紧|咬紧|脸色|脸颊|娇躯|胸前|下体|小腹)/m
                ];
                const STOP_WORDS = /^(?:自己|现在|今天|虽然|因为|但是|如果|那个|这个|男人|女人|少女|身体|众人|大家|室友|大叔|混混|体育生|老板|学长|老师|少年|青年|双手|双腿|全身|目光|眼神|声音|空气|房间|内心|脑海|意识|快感|精液|小穴|乳房|胸口|小腹)$/;
                for (const reg of storyNamePatterns) {
                    const m = scanText.match(reg);
                    if (m && m[1]) {
                        const cand = m[1].trim();
                        if (isValidCharacterName(cand) && !deletedSet.has(cand) && !STOP_WORDS.test(cand) && cand !== userPersonaName) {
                            if (v?.档案) v.档案.当前认知名字 = cand;
                            return cand;
                        }
                    }
                }
            }

            const cogName = (isValidCharacterName(v?.档案?.当前认知名字) && !deletedSet.has(v?.档案?.当前认知名字) && v?.档案?.当前认知名字 !== userPersonaName) ? v.档案.当前认知名字 : "";
            const validCardName = (!isDmCard && isValidCharacterName(charCardName) && !deletedSet.has(charCardName)) ? charCardName : "";
            const validUserName = (isValidCharacterName(userPersonaName) && !deletedSet.has(userPersonaName)) ? userPersonaName : "";
            return safeStr(cogName || validCardName || lockedName || validUserName || "主角").trim();
        }

        function applyNaturalMetabolism(floorText, targetVars, hasExplicitSet = false, isLatestFloor = false, floorIdx = 0) {
            if (!floorText) return;
            normalizeVarsStructure(targetVars);
            if (floorIdx === 0 && !hasExplicitSet) return;

            const cleanBody = floorText
                .replace(/<think[\s\S]*?<\/think>|<think_nya>[\s\S]*?<\/think_nya>|<options>[\s\S]*?<\/options>|<summary>[\s\S]*?<\/summary>|<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                .replace(/###\s*【[^】]*】[\s\S]*?(?=---|###|<\/game>|$)/g, "")
                .replace(/【[^】]*(?:档案|设定|面板|资料|图鉴|记录)[^】]*】[\s\S]*?(?=\n\n|---|###|<\/game>|$)/g, "")
                .replace(/(?:写下|写道|书写|落笔|改写为|设定为)[：:\s]*[“"「『][\s\S]*?[”"」』]/g, "")
                .replace(/<item_[^>]+>[\s\S]*?<\/item_[^>]+>/gi, "");
            if (!cleanBody) return;

            const sp = targetVars.体内精液存量 || {}, mark = targetVars.痕迹与标记 || {}, cnt = targetVars.计数 || {};
            let gotFreshSemen = false;
            const curProtag = safeStr(targetVars?.档案?.手动锁定真名 || targetVars?.档案?.当前认知名字 || detectProtagonistName(targetVars)).trim();

            const inheritDirtyRegex = new RegExp(`(?:${curProtag}|我|自己|主角)[^。！？；\\n]{0,35}(?:变成|化作|化为|重塑为|改写为|成为了)[^。！？；\\n]{0,25}(?:妓女|娼妇|肉便器|荡妇|母狗|母猪|淫妇)[^。！？；\\n]{0,40}?(?:继承|保留|带着)[^。！？；\\n]{0,20}(?:原身|过往|无数次|千人)[^。！？；\\n]{0,15}(?:性交|淫乱|接客|挨操|内射)(?:记忆|经验|履历)`);
            const pureNewFemaleRegex = new RegExp(`(?:${curProtag}|我|自己|主角)[^。！？；\\n]{0,25}(?:变成|化作|化为|重塑为|改写为|性转成|变成了)(?:了|一个|一名|一只|一具)?[^。！？；\\n]{0,18}(?:女|少女|女孩|萝莉|女人|女生|魅魔|美女蛇|仙子|大小姐|千金|公主|修女|巫女|女鬼)`);
            const backToMaleRegex = new RegExp(`(?:${curProtag}|我|自己|主角)[^。！？；\\n]{0,20}(?:恢复原状|变回男|恢复男儿身|变回普通男大学生|恢复了男性躯体)`);

            if (backToMaleRegex.test(cleanBody)) {
                targetVars.档案 = targetVars.档案 || {};
                targetVars.档案.当前性别 = "male";
            } else if (inheritDirtyRegex.test(cleanBody)) {
                targetVars.档案 = targetVars.档案 || {};
                targetVars.档案.当前性别 = "female";
            } else if (pureNewFemaleRegex.test(cleanBody)) {
                const wasMaleBefore = (targetVars.档案?.当前性别 === "male");
                targetVars.档案 = targetVars.档案 || {};
                targetVars.档案.当前性别 = "female";
                if (wasMaleBefore && !hasExplicitSet) {
                    targetVars.历史最高崩坏度 = {};
                }
            }

            const isCurrentlyMale = (detectProtagonistGender(curProtag, targetVars) === "male");

            const otherRoleNames = Object.keys(targetVars?.角色独立槽位 || {}).filter(n => n && n.length >= 2 && n !== curProtag);
            const actionOnlyBody = cleanBody
                .replace(/\*[^*\n]+\*/g, "")
                .replace(/[“"「『][^”"」』\n]{0,160}[”"」』]/g, "")
                .replace(/(?:没有|并未|未曾|未能|没能|差点|险些|忍住不|忍住没|不要|别|休想|不许|禁止|拒绝|免谈|想要|渴望|幻想|脑补|梦到|梦里|如果|要是|假装|仿佛|如同|像|好似|准备|打算|将要|累计性交|历史档案|常驻储精|剧情高潮|气氛高潮|情绪高潮|推向高潮|掀起高潮)[^。！？；\n]{0,35}/g, "")
                .split(/[。！？；\n\r]+/)
                .filter(sent => {
                    const s = sent.trim();
                    if (!s) return false;
                    if (/(?:女鬼|厉鬼|怨灵|那名少女|那个女人|女孩|她)/.test(s) && (!curProtag || !s.includes(curProtag))) return false;
                    if (otherRoleNames.length && otherRoleNames.some(oName => s.includes(oName)) && (!curProtag || !s.includes(curProtag))) return false;
                    return (curProtag && s.includes(curProtag)) || /(?:将我|把我|按住我|进入我|插进我|射进我|我的小穴|我的子宫|我的身体|我的嘴|我的后庭)/.test(s);
                })
                .join("。");

            if (!actionOnlyBody) return;

            const rawUvBlock = (floorText.match(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/i) || [""])[0];
            const hasSetField = (fieldKey) => hasExplicitSet && rawUvBlock.includes(fieldKey);

            if (!isCurrentlyMale) {
                if (!hasSetField("计数.性交.小穴") && /(?:挺身|肉棒|阳具|巨物|龟头|阴茎).{0,15}(?:捅入|插入|贯穿|顶入|没入|抽插|操进).{0,15}(?:小穴|花穴|甬道|蜜穴|肉穴|阴道|子宫)/.test(actionOnlyBody)) cnt.性交.小穴 = safeNum(cnt.性交.小穴) + 1;
                if (!hasSetField("计数.射精.内射") && !hasSetField("子宫毫升") && /(?:内射|射入|灌入|喷洒在|泵入|轰击在|射进).{0,15}(?:子宫|宫腔|小穴深处|花心|甬道深处)/.test(actionOnlyBody)) { cnt.射精.内射 = safeNum(cnt.射精.内射) + 1; sp.子宫毫升 = safeNum(sp.子宫毫升) + 18; sp.小穴毫升 = safeNum(sp.小穴毫升) + 10; gotFreshSemen = true; }
                if (!hasSetField("喷潮") && /(?:潮吹喷涌|喷潮|淫水喷涌而出|潮吹失神)/.test(actionOnlyBody)) cnt.失控.喷潮 = safeNum(cnt.失控.喷潮) + 1;
            }
            if (!hasSetField("计数.性交.口") && /(?:肉棒|阳具|龟头|阴茎).{0,12}(?:塞入|捅入|顶入|深喉|抽插|捅进).{0,12}(?:小嘴|口腔|咽喉|喉管|唇瓣)/.test(actionOnlyBody)) cnt.性交.口 = safeNum(cnt.性交.口) + 1;
            if (!hasSetField("吞精次数") && !hasSetField("口内毫升") && /(?:吞下|咽下|射进嘴|灌进胃|吞精|喝下).{0,15}(?:精液|白浊|浓精)/.test(actionOnlyBody)) { cnt.精液摄入.吞精次数 = safeNum(cnt.精液摄入.吞精次数) + 1; cnt.精液摄入.累计毫升 = safeNum(cnt.精液摄入.累计毫升) + 15; sp.口内毫升 = safeNum(sp.口内毫升) + 15; gotFreshSemen = true; }
            if (!hasSetField("计数.性交.屁眼") && /(?:肉棒|阳具|龟头|阴茎|假阳具|触手).{0,12}(?:捅入|插入|贯穿|抽插|顶入).{0,12}(?:屁眼|后庭|菊穴|肛门|直肠)/.test(actionOnlyBody)) cnt.性交.屁眼 = safeNum(cnt.性交.屁眼) + 1;
            if (!hasSetField("计数.高潮") && /(?:达到高潮|攀上高潮|绝顶高潮|高潮泄身|痉挛着攀上巅峰|全身痉挛着高潮)/.test(actionOnlyBody)) {
                if (userSettings.edgingLockActive) {
                    cnt.高潮.寸止 = safeNum(cnt.高潮.寸止) + 1;
                    targetVars.精神与心理.快感累积 = 99;
                } else {
                    cnt.高潮.总数 = safeNum(cnt.高潮.总数) + 1;
                }
            }
            if (!hasSetField("失禁") && /(?:小便失禁|羞耻地漏尿|黄尿喷涌|尿液失控|失禁漏尿)/.test(actionOnlyBody)) cnt.失控.失禁 = safeNum(cnt.失控.失禁) + 1;
            if (!hasSetField("鞭痕与掌印") && /(?:耳光|掌掴|巴掌|皮鞭|抽打).{0,12}(?:臀|脸|胸|乳)/.test(actionOnlyBody)) mark.鞭痕与掌印 = safeNum(mark.鞭痕与掌印) + 1;
            if (!hasSetField("身体.体力") && /(?:绝顶高潮|猛烈抽插|粗暴贯穿|轮奸|皮鞭抽打|高潮脱力|被操得瘫软)/.test(actionOnlyBody)) {
                const drop = /(?:轮奸|高潮脱力|被操得瘫软|潮吹|失禁)/.test(actionOnlyBody) ? 12 : 6;
                targetVars.身体.体力 = Math.max(0, safeNum(targetVars.身体.体力, 100) - drop);
            }
            if (/(?:内射|吞精|浓精射入|白浊灌入)/.test(actionOnlyBody)) gotFreshSemen = true;
            if (!hasSetField("媚药精液毒瘾") && /(?:灌下|喂下|喝下|注射|涂抹|吸入).{0,10}(?:媚药|春药|催情药|发情毒|淫药)/.test(actionOnlyBody)) targetVars.精神与心理.媚药精液毒瘾 = Math.min(100, safeNum(targetVars.精神与心理.媚药精液毒瘾) + 20);
            if (!hasSetField("淫纹与刻印") && targetVars.痕迹与标记.淫纹与刻印 === "无" && /(?:小腹|下腹|肚脐).{0,15}(?:浮现|烙印|刻上|亮起).{0,12}淫纹/.test(actionOnlyBody)) targetVars.痕迹与标记.淫纹与刻印 = "下腹发光催情淫纹";
            if (!hasSetField("体内道具") && targetVars.体内道具与权限.体内道具 === "无" && /(?:塞入|塞进|顶入|埋入).{0,12}(?:跳蛋|假阳具|震动棒|按摩棒|拉珠|肛塞)/.test(actionOnlyBody)) targetVars.体内道具与权限.体内道具 = "高频震动跳蛋与扩穴玩具";
            if (gotFreshSemen) targetVars.断精回合数 = 0;
            else targetVars.断精回合数 = safeNum(targetVars.断精回合数, 0) + 1;

            targetVars.本轮失控事件 = "";
            if (isLatestFloor) {
                const totalSemen = safeNum(sp.子宫毫升) + safeNum(sp.小穴毫升) + safeNum(sp.屁眼毫升);
                const deterministicRoll = ((cleanBody.length * 37 + floorIdx * 73) % 100);
                if (totalSemen >= 80 && deterministicRoll < 38) {
                    targetVars.本轮失控事件 = "当众漏精滴落";
                } else if (safeNum(cnt.失控?.失禁) >= 6 && deterministicRoll < 28) {
                    targetVars.本轮失控事件 = "括约肌失守漏尿";
                }
            }

            if (typeof targetVars.上次清洗楼层 === "number" && floorIdx < targetVars.上次清洗楼层) {
                sp.口内毫升 = 0; sp.小穴毫升 = 0; sp.子宫毫升 = 0; sp.屁眼毫升 = 0;
            }
            if (!userSettings.autoMetabolism) return;
            if (/(?:花洒|喷头|水流|温水).{0,16}(?:冲刷|冲洗|灌入|洗净).{0,16}(?:甬道|深处|残精|小穴|宫腔)/.test(actionOnlyBody)) {
                sp.小穴毫升 = Math.max(0, Math.round(safeNum(sp.小穴毫升) * 0.15)); sp.子宫毫升 = Math.max(0, Math.round(safeNum(sp.子宫毫升) * 0.35));
            } else if (/(?:手指|并拢).{0,15}(?:探入|伸入|抠出|洗出|清理).{0,18}(?:残精|白浊|甬道|深处)/.test(actionOnlyBody)) {
                sp.小穴毫升 = Math.max(0, Math.round(safeNum(sp.小穴毫升) * 0.4)); sp.子宫毫升 = Math.max(0, Math.round(safeNum(sp.子宫毫升) * 0.75));
            }
            if (/(?:漱口|吐出).{0,12}(?:残精|白浊|精液)/.test(actionOnlyBody)) sp.口内毫升 = Math.max(0, Math.round(safeNum(sp.口内毫升) * 0.3));
            if (/(?:沉沉睡去|一觉睡到|次日清晨|第二天早上|醒来时已是|睡了一觉)/.test(actionOnlyBody)) {
                targetVars.身体.体力 = Math.min(100, safeNum(targetVars.身体.体力, 70) + 55);
                targetVars.精神与心理.快感累积 = userSettings.edgingLockActive ? 99 : Math.max(0, Math.round(safeNum(targetVars.精神与心理.快感累积) * 0.15));
                targetVars.核心数值.性欲程度 = Math.max(0, Math.round(safeNum(targetVars.核心数值.性欲程度) * 0.4));
                targetVars.精神与心理.意识清醒度 = Math.min(100, safeNum(targetVars.精神与心理.意识清醒度, 80) + 40);
                sp.小穴毫升 = Math.max(0, Math.round(safeNum(sp.小穴毫升) * 0.2)); sp.子宫毫升 = Math.max(0, Math.round(safeNum(sp.子宫毫升) * 0.4)); sp.口内毫升 = 0;
            }
        }

        function getBreakthroughCaps(v) {
            const mode = userSettings.worldBreakMode || "auto";
            if (mode === "fantasy_unleashed" || mode === "realistic_gore") {
                return { organCap: 100, pregCap: 100, modCap: 100, mentalCap: 100, isRealisticGore: mode === "realistic_gore" };
            }
            if (mode === "realistic_lock") {
                return { organCap: 79, pregCap: 79, modCap: 79, mentalCap: 79, isRealisticGore: true };
            }
            const ctx = safeCtx();
            const recentText = (ctx?.chat || []).slice(-6).map(m => safeStr(m?.mes)).join(" ");
            const c = v?.计数 || {}, mark = v?.痕迹与标记 || {}, prop = v?.体内道具与权限 || {};
            const curSp = getSpeciesSignatureFromDna(v?.档案?.锁定外貌DNA || "");
            const hasFantasyOrMonster = (curSp && curSp !== "human") || safeNum(c.性交?.兽交异种) > 0 || (userSettings.parasiteState?.lv > 0) || /触手贯穿|异种交配|魔物肉棒|虫族产卵|史莱姆寄生|深渊魔物|机械改造肉壶/.test(recentText);
            const hasExtremePhysical = /拳交|扩阴器|扩肛器|宫颈脱垂|直肠脱肛|尿道扩张|宫颈扩张|彻底崩坏|烂肉洞|失禁改造|排泄器/.test(recentText);
            const hasExtremeMod = (mark.淫纹与刻印 && mark.淫纹与刻印 !== "无") || (mark.穿刺与环饰 && mark.穿刺与环饰 !== "无") || (prop.体内道具 && prop.体内道具 !== "无") || /烙铁|刀刻|刺青|钢钉|铅球|电击/.test(recentText);
            const hasExtremeMental = safeNum(v?.精神与心理扩展?.催眠深度) >= 60 || safeNum(v?.精神与心理?.媚药精液毒瘾) >= 60 || safeNum(c.失控?.阿嘿颜) >= 8 || /催眠洗脑|人格粉碎|脑死|母猪化|前额叶/.test(recentText);
            return {
                organCap: hasFantasyOrMonster ? 100 : (hasExtremePhysical ? 95 : 79),
                pregCap:  hasFantasyOrMonster ? 100 : 79,
                modCap:   hasFantasyOrMonster ? 100 : (hasExtremeMod ? 95 : 79),
                mentalCap: hasFantasyOrMonster ? 100 : (hasExtremeMental ? 95 : 79),
                isRealisticGore: !hasFantasyOrMonster
            };
        }

        function lockIrreversible(v, key, curVal, editKeyForGod = "") {
            const isRev = (editKeyForGod === "shame" || editKeyForGod === "sta" || editKeyForGod === "当前姿势" || key.includes("shame") || key.includes("sta"));
            if (editKeyForGod && v.上帝强制锁定 && typeof v.上帝强制锁定[editKeyForGod] === "number") {
                return Math.max(0, Math.min(100, Math.round(v.上帝强制锁定[editKeyForGod])));
            }
            v.历史最高崩坏度 = v.历史最高崩坏度 || {};
            const caps = getBreakthroughCaps(v);
            let maxAllowed = 79;
            if (key.startsWith("organ_")) maxAllowed = caps.organCap;
            else if (key.startsWith("preg_")) maxAllowed = caps.pregCap;
            else if (key.startsWith("mod_")) maxAllowed = caps.modCap;
            else maxAllowed = caps.mentalCap;

            if (isRev) {
                const minAllowed = 100 - maxAllowed;
                const prevMin = (typeof v.历史最高崩坏度[key] === "number") ? Math.max(minAllowed, v.历史最高崩坏度[key]) : 100;
                const clampedCur = Math.max(minAllowed, Math.min(100, Math.round(safeNum(curVal, 100))));
                const lockedVal = Math.min(prevMin, clampedCur);
                if (viewingHistoryFloor === null) v.历史最高崩坏度[key] = lockedVal;
                return lockedVal;
            } else {
                const prevMax = Math.min(maxAllowed, safeNum(v.历史最高崩坏度[key], 0));
                const clampedCur = Math.min(maxAllowed, Math.round(safeNum(curVal, 0)));
                const lockedVal = Math.max(prevMax, clampedCur);
                if (viewingHistoryFloor === null) v.历史最高崩坏度[key] = lockedVal;
                return lockedVal;
            }
        }

        function calcStage6Score(rawPoints, unitWeight = 1.0, diffMult = 3.0, passesStage6Gate = false) {
            if (rawPoints <= 0) {
                return { val: 0, tier: 0, curPts: 0, nextThreshold: Math.max(1, Math.ceil((18 * diffMult) / unitWeight)) };
            }
            const eff = (rawPoints * unitWeight) / Math.max(0.5, diffMult);
            const T1 = 18, T2 = 55, T3 = 125, T4 = 240, T5 = 420;
            let score = 0, nextTargetEff = T1;
            if (eff < T1) { score = Math.max(1, Math.min(19, Math.floor(1 + (eff / T1) * 18))); nextTargetEff = T1; }
            else if (eff < T2) { score = Math.min(39, Math.floor(20 + ((eff - T1) / (T2 - T1)) * 19)); nextTargetEff = T2; }
            else if (eff < T3) { score = Math.min(59, Math.floor(40 + ((eff - T2) / (T3 - T2)) * 19)); nextTargetEff = T3; }
            else if (eff < T4) { score = Math.min(79, Math.floor(60 + ((eff - T3) / (T4 - T3)) * 19)); nextTargetEff = T4; }
            else if (eff < T5) { score = Math.min(99, Math.floor(80 + ((eff - T4) / (T5 - T4)) * 19)); nextTargetEff = T5; }
            else { score = passesStage6Gate ? 100 : 99; nextTargetEff = T5; }
            const realNext = Math.max(Math.ceil(rawPoints) + 1, Math.ceil((nextTargetEff * diffMult) / unitWeight));
            return { val: score, tier: tier6(score, false), curPts: Math.round(rawPoints), nextThreshold: realNext };
        }

        let _organDevCache = { sig: "", res: null };
        function computeAllOrganDevelopments(v) {
            normalizeVarsStructure(v);
            const c = v.计数 || {}, dMult = Math.max(0.5, getDifficultyProfile().mult);
            const cacheSig = `${dMult}_${viewingHistoryFloor}_${JSON.stringify(c)}_${JSON.stringify(v.上帝强制锁定 || {})}_${v.痕迹与标记?.鞭痕与掌印}_${v.受孕与生理?.生产产卵次数}_${v.受孕与生理?.子宫怀孕}`;
            if (_organDevCache.sig === cacheSig && _organDevCache.res) return _organDevCache.res;
            const vag = safeNum(c.性交?.小穴), mouth = safeNum(c.性交?.口), anal = safeNum(c.性交?.屁眼), tit = safeNum(c.性交?.乳穴), foot = safeNum(c.性交?.足腿), beast = safeNum(c.性交?.兽交异种);
            const creampie = safeNum(c.射精?.内射), facial = safeNum(c.射精?.颜射体外), swallow = safeNum(c.精液摄入?.吞精次数), swallowMl = safeNum(c.精液摄入?.累计毫升);
            const orgasm = safeNum(c.高潮?.总数), forceOrg = safeNum(c.高潮?.强制), edge = safeNum(c.高潮?.寸止);
            const squirt = safeNum(c.失控?.喷潮), leak = safeNum(c.失控?.失禁), mast = safeNum(c.自慰), exp = safeNum(c.暴露?.露出);
            const hooker = safeNum(c.交易?.接客卖身), gang = safeNum(c.交易?.轮奸群交), sleep = safeNum(c.交易?.睡眠昏迷奸);
            const milk = safeNum(c.泌乳?.喷乳次数), milkMl = safeNum(c.泌乳?.累计毫升), whip = safeNum(v.痕迹与标记?.鞭痕与掌印);
            const pregCnt = safeNum(v.受孕与生理?.生产产卵次数) + (v.受孕与生理?.子宫怀孕 ? 1 : 0);

            const makeObj = (pts, w, g6, lockKey, godKey) => {
                const o = calcStage6Score(pts, w, dMult, g6);
                o.val = lockIrreversible(v, lockKey, o.val, godKey);
                o.tier = tier6(o.val, false);
                return o;
            };
            const vagObj   = makeObj(vag + mast * 0.4 + creampie * 0.35 + squirt * 0.7 + gang * 1.5, 1.0, vag >= 100 * dMult && orgasm >= 60 * dMult, "organ_vag", "小穴实况");
            const wombObj  = makeObj(creampie * 1.2 + vag * 0.25 + gang * 1.8 + pregCnt * 25, 1.05, creampie >= 90 * dMult, "organ_womb", "子宫实况");
            const mouthObj = makeObj(mouth + swallow * 1.2 + swallowMl / 45, 1.0, (mouth + swallow) >= 85 * dMult, "organ_mouth", "骚口实况");
            const chestObj = makeObj(tit * 1.2 + milk * 1.6 + milkMl / 50 + mast * 0.25, 1.15, (tit + milk) >= 65 * dMult, "organ_chest", "胸部实况");
            const clitObj  = makeObj(orgasm * 0.7 + forceOrg + edge * 1.3 + squirt * 1.5 + leak * 1.8 + mast * 0.5, 1.0, orgasm >= 80 * dMult && (squirt + leak) >= 25 * dMult, "organ_clit", "阴蒂尿道");
            const analObj  = makeObj(anal * 1.3 + leak * 0.8 + gang * 1.4, 1.2, anal >= 65 * dMult, "organ_anal", "屁眼实况");

            const totalLedgerCount = vag + mouth + anal + tit + foot + beast + creampie + facial + swallow + orgasm + edge + squirt + leak + mast + exp + hooker + gang + sleep + milk + whip;
            const sixScores = [vagObj.val, wombObj.val, mouthObj.val, chestObj.val, clitObj.val, analObj.val].sort((a, b) => b - a);
            const top2OrganAvg = Math.round((sixScores[0] + sixScores[1]) / 2);
            const all6OrganAvg = Math.round(sixScores.reduce((a, b) => a + b, 0) / 6);
            const totalWeightedPts = vag * 0.9 + creampie * 1.1 + mouth * 0.7 + swallow * 0.9 + anal + tit * 0.5 + foot * 0.4 + orgasm * 0.45 + (squirt + leak) + mast * 0.35 + exp * 0.8 + hooker * 1.1 + gang * 2.0 + sleep * 1.2 + beast * 2.0 + whip * 0.6;
            const ledgerCurve = calcStage6Score(totalWeightedPts, 0.75, dMult, sixScores[0] >= 100 && totalWeightedPts >= 450 * dMult);
            const compositeScore = (totalLedgerCount === 0 && all6OrganAvg === 0) ? 0 : Math.round(ledgerCurve.val * 0.45 + top2OrganAvg * 0.35 + all6OrganAvg * 0.20);

            const finalRes = { vagObj, wombObj, mouthObj, chestObj, clitObj, analObj, totalLedgerCount, totalWeightedPts, top2OrganAvg, all6OrganAvg, masterCurve: { val: compositeScore, tier: tier6(compositeScore, false), curPts: Math.round(totalWeightedPts), nextThreshold: ledgerCurve.nextThreshold } };
            _organDevCache = { sig: cacheSig, res: finalRes };
            return finalRes;
        }

        function computeUnlockedFetishes(v) {
            const c = v.计数 || {}, dMult = getDifficultyProfile().mult;
            const vag = safeNum(c.性交?.小穴), mouth = safeNum(c.性交?.口), anal = safeNum(c.性交?.屁眼);
            const tit = safeNum(c.性交?.乳穴), foot = safeNum(c.性交?.足腿), creampie = safeNum(c.射精?.内射);
            const swallow = safeNum(c.精液摄入?.吞精次数), orgasm = safeNum(c.高潮?.总数);
            const squirt = safeNum(c.失控?.喷潮), leak = safeNum(c.失控?.失禁), mast = safeNum(c.自慰);
            const exp = safeNum(c.暴露?.露出), hooker = safeNum(c.交易?.接客卖身);
            const milk = safeNum(c.泌乳?.喷乳次数), gang = safeNum(c.交易?.轮奸群交), sleep = safeNum(c.交易?.睡眠昏迷奸);
            const edge = safeNum(c.高潮?.寸止), whip = safeNum(v.痕迹与标记?.鞭痕与掌印), corr = safeNum(v.核心数值?.淫乱恶堕);
            const totalCount = vag + mouth + anal + tit + foot + creampie + swallow + orgasm + squirt + leak + mast + exp + hooker + milk + gang + sleep + whip + edge;
            const resultMap = new Map();

            const upsertAuto = (shortName, originTpl, pts, unitWeight = 1.0, gate6 = false) => {
                if (pts <= 0) return;
                const { val: rawVal, curPts, nextThreshold } = calcStage6Score(pts, unitWeight, dMult, gate6 && corr >= 95);
                const calcVal = lockIrreversible(v, `fet_${shortName}`, rawVal, `fetish_${shortName}`);
                resultMap.set(shortName, { name: shortName, origin: `${originTpl}（畸变点：${curPts} / 下一阶：${nextThreshold}）`, val: calcVal, stage: stageNameFromVal(calcVal), countNow: curPts, nextTarget: nextThreshold });
            };

            upsertAuto("肉穴挨操瘾", `小穴贯穿 ${vag} 次 + 自慰 ${mast} 次 + 内射 ${creampie} 次`, Math.round(vag + mast * 0.4 + creampie * 0.3), 1.0, vag >= 100 * dMult);
            upsertAuto("子宫受精癖", `宫腔无套内射 ${creampie} 次`, Math.round(creampie * 1.2 + vag * 0.2), 1.05, creampie >= 90 * dMult);
            upsertAuto("深喉吞精癖", `口交 ${mouth} 次 + 吞精 ${swallow} 次`, mouth + swallow, 1.0, (mouth + swallow) >= 85 * dMult);
            upsertAuto("后庭扩菊癖", `后庭开发 ${anal} 次`, anal, 1.2, anal >= 65 * dMult);
            upsertAuto("乳交奉侍癖", `乳交 ${tit} 次`, Math.round(tit + mast * 0.25), 1.25, tit >= 50 * dMult);
            upsertAuto("母畜喷乳癖", `挤奶喷乳 ${milk} 次`, milk, 1.5, milk >= 40 * dMult);
            upsertAuto("玉足恋精癖", `足交 ${foot} 次`, foot, 1.3, foot >= 40 * dMult);
            upsertAuto("潮吹失禁癖", `高潮 ${orgasm} 次 + 潮吹 ${squirt} 次 + 失禁 ${leak} 次`, Math.round(orgasm * 0.45 + squirt * 1.8 + leak * 2.2), 1.0, (squirt + leak) >= 30 * dMult);
            upsertAuto("寸止焦躁癖", `寸止折磨 ${edge} 次`, edge, 1.5, edge >= 35 * dMult);
            upsertAuto("受虐痛感转化", `受虐留痕 ${whip} 处`, whip, 1.5, whip >= 40 * dMult);
            upsertAuto("自慰抠穴癖", `自慰抠穴 ${mast} 次`, mast, 1.25, mast >= 45 * dMult);
            upsertAuto("公开露出癖", `赤裸露出 ${exp} 次`, exp, 1.3, exp >= 35 * dMult);
            upsertAuto("轮奸便器癖", `多人轮奸 ${gang} 次`, gang, 1.8, gang >= 25 * dMult);
            upsertAuto("睡奸无防备癖", `睡奸迷奸 ${sleep} 次`, sleep, 1.6, sleep >= 25 * dMult);
            upsertAuto("风尘卖淫癖", `接客卖身 ${hooker} 次`, hooker, 1.0, hooker >= 90 * dMult);

            if (Array.isArray(v.性癖?.条目)) {
                v.性癖.条目.forEach(raw => {
                    const s = safeStr(raw).trim();
                    if (!s || totalCount === 0) return;
                    const parts = s.split("-");
                    const rawName = safeStr(parts[0], "特殊性癖").trim();
                    if (resultMap.has(rawName)) return;
                    const origin = safeStr(parts[1], "长期调教形成").trim();
                    const num = Math.max(1, Math.min(99, calcStage6Score(Math.max(1, totalCount * 0.5), 1.0, dMult, false).val));
                    resultMap.set(rawName, { name: rawName, origin, val: num, stage: stageNameFromVal(num), countNow: totalCount, nextTarget: Math.ceil(totalCount * 1.6 + 20) });
                });
            }
            return Array.from(resultMap.values());
        }

        function calibrateMentalMetrics(v) {
            const dev = computeAllOrganDevelopments(v);
            const fetList = computeUnlockedFetishes(v);
            const fetAvg = fetList.length > 0 ? Math.round(fetList.reduce((acc, f) => acc + f.val, 0) / fetList.length) : 0;

            const applyGodMental = () => {
                const g = v.上帝强制锁定 || {};
                if (typeof g.cockLove === "number") v.核心数值.对肉棒好感度 = g.cockLove;
                if (typeof g.lust === "number") v.核心数值.性欲程度 = g.lust;
                if (typeof g.corr === "number") v.核心数值.淫乱恶堕 = g.corr;
                if (typeof g.shame === "number") v.精神与心理.羞耻度 = g.shame;
                if (typeof g.obey === "number") v.精神与心理.服从度 = g.obey;
                if (typeof g.pleas === "number") v.精神与心理.快感累积 = g.pleas;
                if (typeof g["精神沦陷"] === "number") v.精神与心理.沦陷度 = g["精神沦陷"];
                if (typeof g["媚药毒瘾"] === "number") v.精神与心理.媚药精液毒瘾 = g["媚药毒瘾"];
                if (typeof g["当前姿势"] === "number") v.身体.体力 = g["当前姿势"];
                if (userSettings.edgingLockActive) v.精神与心理.快感累积 = 99;
            };
            if (!userSettings.strictMentalLock) { applyGodMental(); return; }

            const sp = v.体内精液存量 || {};
            const totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
            const mark = v.痕迹与标记 || {}, prop = v.体内道具与权限 || {};

            const hasBodyMod = (mark.公开涂鸦字迹 && mark.公开涂鸦字迹 !== "无") ||
                               (mark.体表痕迹 && mark.体表痕迹 !== "无") ||
                               (mark.淫纹与刻印 && mark.淫纹与刻印 !== "无") ||
                               (mark.穿刺与环饰 && mark.穿刺与环饰 !== "无") ||
                               (prop.体内道具 && prop.体内道具 !== "无");
            const hasHypnoOrGodLock = safeNum(v.精神与心理扩展?.催眠深度) >= 15 ||
                                      (Array.isArray(userSettings.hypnoTriggers) && userSettings.hypnoTriggers.length > 1) ||
                                      (v.上帝强制锁定 && Object.keys(v.上帝强制锁定).length > 0);
            const hasPlayModActive = hasBodyMod || hasHypnoOrGodLock ||
                                     safeNum(userSettings.clothDurability, 100) < 75 ||
                                     (userSettings.objectificationId && userSettings.objectificationId !== "free") ||
                                     userSettings.edgingLockActive ||
                                     safeNum(userSettings.parasiteState?.lv) > 0;

            if (dev.totalLedgerCount === 0 && totalMl === 0 && dev.all6OrganAvg === 0 && !hasPlayModActive) {
                v.核心数值.对肉棒好感度 = Math.min(5, Math.max(0, safeNum(v.核心数值.对肉棒好感度)));
                v.核心数值.淫乱恶堕 = Math.min(5, Math.max(0, safeNum(v.核心数值.淫乱恶堕)));
                v.精神与心理.服从度 = Math.min(8, Math.max(0, safeNum(v.精神与心理.服从度)));
                v.精神与心理.沦陷度 = Math.min(5, Math.max(0, safeNum(v.精神与心理.沦陷度)));
                v.精神与心理.人格崩解度 = 0;
                v.精神与心理.媚药精液毒瘾 = Math.min(5, Math.max(0, safeNum(v.精神与心理.媚药精液毒瘾)));
                v.精神与心理.羞耻度 = Math.max(92, Math.min(100, safeNum(v.精神与心理.羞耻度, 100)));
                v.核心数值.性欲程度 = Math.min(18, Math.max(0, safeNum(v.核心数值.性欲程度)));
                v.精神与心理.快感累积 = Math.min(15, Math.max(0, safeNum(v.精神与心理.快感累积)));
                if (v.精神与心理扩展) v.精神与心理扩展.催眠深度 = Math.min(10, safeNum(v.精神与心理扩展.催眠深度));
                applyGodMental();
                return;
            }

            const caps = getBreakthroughCaps(v);
            const playModBonus = (hasBodyMod ? 18 : 0) +
                                 (userSettings.objectificationId && userSettings.objectificationId !== "free" ? 35 : 0) +
                                 (safeNum(userSettings.parasiteState?.lv) * 12) +
                                 Math.round((100 - safeNum(userSettings.clothDurability, 100)) * 0.25);
            const rawAnchor = Math.round(dev.masterCurve.val * 0.55 + dev.top2OrganAvg * 0.25 + fetAvg * 0.20);
            const anchorScore = Math.min(100, Math.max(rawAnchor, playModBonus));

            const rawMax = (dev.masterCurve.val >= 100 && dev.top2OrganAvg >= 95) ? 100 : 99;
            const hardMax100 = Math.min(caps.mentalCap, rawMax);
            const maxLongTermCap = Math.min(hardMax100, anchorScore + 12);
            const minLongTermFloor = Math.max(0, anchorScore - 8);
            const calibratedHypno = Math.min(safeNum(v.精神与心理扩展?.催眠深度), Math.min(hardMax100, maxLongTermCap + 25));
            if (v.精神与心理扩展) v.精神与心理扩展.催眠深度 = calibratedHypno;
            const finalCap = Math.min(hardMax100, Math.max(maxLongTermCap, Math.round(calibratedHypno * 0.85)));

            const syncMetric = (val, floorOffset = 0, capOffset = 0) => {
                const cur = Math.max(0, Math.min(100, safeNum(val, 0)));
                const low = Math.max(0, Math.min(hardMax100, minLongTermFloor + floorOffset));
                const high = Math.max(low, Math.min(hardMax100, finalCap + capOffset));
                return Math.max(low, Math.min(cur, high));
            };
            v.核心数值.对肉棒好感度 = syncMetric(v.核心数值.对肉棒好感度, -2, 2);
            v.核心数值.淫乱恶堕 = syncMetric(v.核心数值.淫乱恶堕, 0, 0);
            v.精神与心理.服从度 = syncMetric(v.精神与心理.服从度, -2, 3);
            v.精神与心理.沦陷度 = syncMetric(v.精神与心理.沦陷度, -3, 2);
            v.精神与心理.人格崩解度 = syncMetric(v.精神与心理.人格崩解度, -10, -3);
            v.精神与心理.媚药精液毒瘾 = syncMetric(v.精神与心理.媚药精液毒瘾, -5, 4);

            const minShameFloor = hardMax100 === 100 ? 0 : Math.max(1, 100 - finalCap);
            const maxShameCap = Math.max(minShameFloor, 100 - minLongTermFloor);
            v.精神与心理.羞耻度 = Math.max(minShameFloor, Math.min(Math.max(0, Math.min(100, safeNum(v.精神与心理.羞耻度, 100))), maxShameCap));

            const hasActiveStimulus = totalMl > 0 || hasBodyMod || (userSettings.parasiteState?.lv > 0) || safeNum(v.断精回合数) >= 3;
            const shortTermCap = Math.min(100, Math.max(45, anchorScore + 35));
            const lustFloor = hasActiveStimulus ? Math.min(45, Math.round(anchorScore * 0.45)) : Math.min(15, Math.round(anchorScore * 0.15));
            const pleasFloor = hasActiveStimulus ? Math.min(25, Math.round(anchorScore * 0.25)) : 0;
            v.核心数值.性欲程度 = Math.max(lustFloor, Math.min(Math.max(0, safeNum(v.核心数值.性欲程度)), shortTermCap));
            v.精神与心理.快感累积 = Math.max(pleasFloor, Math.min(Math.max(0, safeNum(v.精神与心理.快感累积)), shortTermCap));
            applyGodMental();
        }

        function getOverallCorruptionTier(v) {
            const corr = safeNum(v.核心数值?.淫乱恶堕, 0), cock = safeNum(v.核心数值?.对肉棒好感度, 0), obey = safeNum(v.精神与心理?.服从度, 0), shameRev = 100 - safeNum(v.精神与心理?.羞耻度, 100);
            return tier6(Math.round(corr * 0.45 + cock * 0.2 + obey * 0.2 + shameRev * 0.15), false);
        }

        function pickStageThought(v, thoughtsArray, specificStageVal = null, isRev = false) {
            const mode = userSettings.personaMode || "evolution";
            const t = specificStageVal !== null ? tier6(specificStageVal, isRev) : getOverallCorruptionTier(v);
            const baseThought = thoughtsArray[Math.min(t, thoughtsArray.length - 1)] || thoughtsArray[0];
            if (mode === "despair") return t === 0 ? baseThought : `呜呜……不要再折腾我了……${baseThought.replace(/啊嘿♡|嘻嘻♡|好喜欢/g, "好可怕呜呜")} 求求你放过我吧😭💦……`;
            if (mode === "addicted") return thoughtsArray[Math.min(thoughtsArray.length - 1, Math.max(t + 2, 4))] || baseThought;
            if (mode === "contrast") {
                return !userSettings.contrastInnerActive
                    ? `（表面强装端庄冷静，死死咬紧嘴唇不露声色）……${thoughtsArray[Math.min(1, thoughtsArray.length - 1)]}`
                    : `（私下彻底卸下伪装，眼神迷离拉丝♡）${thoughtsArray[Math.min(thoughtsArray.length - 1, Math.max(t + 2, 4))]}`;
            }
            return baseThought;
        }

        function calcHoleCapacities(v) {
            const c = v.计数 || {}, corr = safeNum(v.核心数值?.淫乱恶堕);
            const mouthCnt = safeNum(c.性交?.口) + safeNum(c.精液摄入?.吞精次数), vagCnt = safeNum(c.性交?.小穴), creampie = safeNum(c.射精?.内射), analCnt = safeNum(c.性交?.屁眼);
            return {
                mouthMax: Math.min(1800, Math.round(45 + mouthCnt * 3.5 + corr * 1.5)),
                vagMax:   Math.min(1200, Math.round(25 + vagCnt * 3.0 + corr * 1.0)),
                wombMax:  Math.min(2000, Math.round(20 + creampie * 5.0 + vagCnt * 1.5 + corr * 1.8)),
                analMax:  Math.min(1800, Math.round(35 + analCnt * 4.5 + corr * 1.5))
            };
        }

        function buildFetishRichDesc(fetishObj, v, u) {
            const { name, origin, val, stage, countNow = 0, nextTarget = 20 } = fetishObj;
            const t = tier6(val, false);
            const apiFet = v.性癖详情?.[name];
            if (apiFet && (apiFet.desc || apiFet.thought)) {
                return `【🧬 性癖】：「${name}」（${stage} · ${val}/100）\n【🔓 成因】：${apiFet.origin || origin}\n【🔞 发作与畸变实况】：\n${apiFet.desc || "该性癖已在体内激活。"}\n💭【${u}的实时心声】：“*${cleanThoughtText(apiFet.thought || "身体产生了一丝奇妙的反应……")}*”`;
            }
            const stageDescs = [
                `【第一阶段·浅层记忆】（${val}/100）：「${name}」刚刚在${u}的肉体上留下最初痕迹（畸变点 ${countNow}/${nextTarget}）。理智上仍保持克制，但被触碰过的粘膜已留下微弱的异物记忆与条件反射般的酥麻感。`,
                `【第二阶段·条件反射】（${val}/100）：「${name}」已进入第二阶段（畸变点 ${countNow}）。只要处于相似情境下，呼吸便会微乱发热，乳尖充血发硬，私处开始不受控地分泌少量透明润滑液。`,
                `【第三阶段·食髓知味】（${val}/100）：「${name}」已深化至第三阶段（畸变点 ${countNow}）。长时间未体验「${name}」时，小腹与肉穴深处会泛起明显的空虚酸痒，在过程中括约肌会本能地顺从收缩配合。`,
                `【第四阶段·深度成瘾】（${val}/100）：「${name}」已达第四阶段（畸变点 ${countNow}）。相应部位神经回路被彻底重塑，面对「${name}」时会丧失自控力地主动迎合索取、敞开双腿流淌淫水。`,
                `【第五阶段·戒断崩解】（${val}/100）：「${name}」已达第五阶段重度畸变（畸变点 ${countNow}）。一旦脱离「${name}」刺激便会产生剧烈躯体戒断抽搐，触发即伴随高潮失禁与大量潮吹喷水。`,
                `【💀 第六阶段·神经强迫症彻底畸变】（100/100 MAX）：「${name}」已100%烧穿大脑皮层并造成不可逆的躯体强迫症畸变（畸变点 ${countNow}）！相关部位肌肉与神经24小时保持迎接「${name}」的病态外翻抽搐造型，一旦强行阻止就会当场发狂自残、喷尿休克！`
            ];
            const stageThoughts = [
                `虽然经历过「${name}」，但我绝不会因此堕落沉迷，必须努力压下身体里那点不自然的异样感。`,
                `奇怪……为什么一遇到「${name}」的苗头，心跳就会变快、身体也开始微微发热发软呢💦？`,
                `身体已经诚实地记住了「${name}」带来的酸麻快感，每当被这样对待时，都会忍不住顺从地迎合上去😳💦。`,
                `哈啊……只要一触发「${name}」，整条脊椎骨都会窜过酥麻的电流，根本没办法抗拒这种深入骨髓的快感呀🥵💦！`,
                `呜汪♡……已经彻底染上「${name}」的重度毒瘾了，不快点对我做「${name}」全身都要抽搐坏掉了🥵💦❤️！`,
                `啊嘿♡……「${name}」已经把我的脑髓和骨头彻底烧穿改造成病态形状了，一旦停止「${name}」我就会当场发狂自残死掉呀🥵💦❤️❤️！`
            ];
            return `【🧬 性癖】：「${name}」（${stage} · ${val}/100）\n【🔓 成因】：${origin}\n【🔞 发作与畸变实况】：\n${stageDescs[t]}\n💭【${u}的实时心声】：“*${pickStageThought(v, stageThoughts, val)}*”`;
        }

        function mergeUserCustomizations(baseVars, cached, currentChatLen) {
            if (!cached) return;
            normalizeVarsStructure(baseVars);
            if (cached.按钮详情) baseVars.按钮详情 = { ...baseVars.按钮详情, ...cached.按钮详情 };
            if (cached.性癖详情) baseVars.性癖详情 = { ...baseVars.性癖详情, ...cached.性癖详情 };
            if (cached.自定义条目) baseVars.自定义条目 = { ...baseVars.自定义条目, ...cached.自定义条目 };
            if (Array.isArray(cached.已屏蔽恩客)) baseVars.已屏蔽恩客 = [...cached.已屏蔽恩客];
            if (Array.isArray(cached.快照?.已删除角色列表)) baseVars.已删除角色列表 = [...cached.快照.已删除角色列表];
            if (Array.isArray(cached.专属相册)) baseVars.专属相册 = [...cached.专属相册];
            if (cached.快照?.档案?.手动锁死外貌Flag && cached.锁定外貌DNA) {
                baseVars.档案 = baseVars.档案 || {};
                baseVars.档案.手动锁死外貌Flag = true;
                baseVars.档案.锁定外貌DNA = cached.锁定外貌DNA;
            }
            if (cached.上帝强制锁定 && typeof cached.上帝强制锁定 === "object") {
                baseVars.上帝强制锁定 = { ...baseVars.上帝强制锁定, ...cached.上帝强制锁定 };
            }
            if (cached.角色独立槽位 && typeof cached.角色独立槽位 === "object") {
                baseVars.角色独立槽位 = baseVars.角色独立槽位 || {};
                Object.keys(baseVars.角色独立槽位).forEach(k => { if (!isValidCharacterName(k)) delete baseVars.角色独立槽位[k]; });
                for (const [rName, cachedSlot] of Object.entries(cached.角色独立槽位)) {
                    if (!isValidCharacterName(rName)) continue;
                    if (!cachedSlot || typeof cachedSlot !== "object") continue;
                    if (!baseVars.角色独立槽位[rName]) {
                        baseVars.角色独立槽位[rName] = JSON.parse(JSON.stringify(cachedSlot));
                    } else {
                        const freshSlot = baseVars.角色独立槽位[rName];
                        freshSlot.按钮详情 = { ...(cachedSlot.按钮详情 || {}), ...(freshSlot.按钮详情 || {}) };
                        freshSlot.上帝强制锁定 = { ...(cachedSlot.上帝强制锁定 || {}), ...(freshSlot.上帝强制锁定 || {}) };
                        freshSlot.历史最高崩坏度 = { ...(cachedSlot.历史最高崩坏度 || {}), ...(freshSlot.历史最高崩坏度 || {}) };
                        if (cachedSlot.锁定外貌DNA && !freshSlot.档案?.锁定外貌DNA) {
                            freshSlot.档案 = freshSlot.档案 || {};
                            freshSlot.档案.锁定外貌DNA = cachedSlot.锁定外貌DNA;
                        }
                    }
                }
            }

            const extState = cached.玩法扩展状态 || cached.快照?.玩法扩展状态;
            if (extState && typeof extState === "object") {
                userSettings.hypnoTriggers = Array.isArray(extState.hypnoTriggers) ? [...extState.hypnoTriggers] : [];
                userSettings.parasiteState = extState.parasiteState ? { ...extState.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 };
                userSettings.objectificationId = extState.objectificationId || "free";
                userSettings.edgingLockActive = Boolean(extState.edgingLockActive);
                userSettings.clothDurability = safeNum(extState.clothDurability, 100);
            } else {
                userSettings.hypnoTriggers = [];
                userSettings.parasiteState = { type: "无寄生", lv: 0, eggCount: 0 };
                userSettings.objectificationId = "free";
                userSettings.edgingLockActive = false;
                userSettings.clothDurability = 100;
            }

            const isRolledBack = (typeof cached.floorLen === "number" && cached.floorLen > currentChatLen);
            const isRecentActiveChat = !isRolledBack;

            if (isRecentActiveChat && cached.历史最高崩坏度 && typeof cached.历史最高崩坏度 === "object") {
                baseVars.历史最高崩坏度 = { ...baseVars.历史最高崩坏度, ...cached.历史最高崩坏度 };
            }
            if (cached.手动锁定真名) {
                baseVars.档案.手动锁定真名 = cached.手动锁定真名;
                baseVars.档案.当前认知名字 = cached.手动锁定真名;
            }
            if (cached.快照 && !isRolledBack) {
                const s = normalizeVarsStructure(cached.快照);
                if (typeof s.手动总账基准楼层 === "number") baseVars.手动总账基准楼层 = s.手动总账基准楼层;
                if (s.手动总账基准快照) baseVars.手动总账基准快照 = JSON.parse(JSON.stringify(s.手动总账基准快照));
                if (typeof s.手动精液基准楼层 === "number") baseVars.手动精液基准楼层 = s.手动精液基准楼层;
                if (s.手动精液基准快照) baseVars.手动精液基准快照 = JSON.parse(JSON.stringify(s.手动精液基准快照));

                ["档案", "穿搭", "受孕与生理", "精神与心理扩展", "痕迹与标记", "体内道具与权限", "实况"].forEach(k => {
                    if (s[k] && typeof s[k] === "object") {
                        baseVars[k] = baseVars[k] || {};
                        Object.entries(s[k]).forEach(([subKey, val]) => {
                            if (k === "档案" && (subKey === "锁定外貌DNA" || subKey === "当前提取形象摘要") && !s.档案?.手动锁死外貌Flag) {
                                return;
                            }
                            if (val !== "" && val !== "无" && val !== 0 && (!baseVars[k][subKey] || baseVars[k][subKey] === "无" || isRecentActiveChat)) {
                                baseVars[k][subKey] = val;
                            }
                        });
                    }
                });
                const FLOATING_KEYS = new Set(["性欲程度", "快感累积", "意识清醒度"]);
                ["核心数值", "精神与心理"].forEach(k => {
                    if (s[k] && typeof s[k] === "object") {
                        Object.entries(s[k]).forEach(([subKey, val]) => {
                            if (typeof val !== "number") return;
                            if (FLOATING_KEYS.has(subKey)) {
                                if (isRecentActiveChat && baseVars[k][subKey] === (subKey === "意识清醒度" ? 100 : 0)) {
                                    baseVars[k][subKey] = val;
                                }
                            } else if (subKey === "羞耻度") {
                                baseVars[k][subKey] = Math.min(safeNum(baseVars[k][subKey], 100), val);
                            } else {
                                baseVars[k][subKey] = Math.max(safeNum(baseVars[k][subKey], 0), val);
                            }
                        });
                    }
                });
                if (isRecentActiveChat && s.身体 && typeof s.身体.体力 === "number") {
                    baseVars.身体.体力 = Math.min(safeNum(baseVars.身体.体力, 100), s.身体.体力);
                }
                if (isRecentActiveChat && !s.已手动清空精液 && s.体内精液存量 && typeof s.体内精液存量 === "object") {
                    const hasManualSemenBase = (typeof s.手动精液基准楼层 === "number" && s.手动精液基准楼层 <= currentChatLen);
                    const isSameFloorManual = (s.手动精液调整楼层 === currentChatLen);
                    ["口内毫升", "小穴毫升", "子宫毫升", "屁眼毫升"].forEach(mlK => {
                        if (isSameFloorManual) {
                            baseVars.体内精液存量[mlK] = safeNum(s.体内精液存量[mlK], 0);
                        } else if (!hasManualSemenBase) {
                            baseVars.体内精液存量[mlK] = Math.max(safeNum(baseVars.体内精液存量[mlK], 0), safeNum(s.体内精液存量[mlK], 0));
                        }
                    });
                }
                const hasManualLedgerBase = (typeof s.手动总账基准楼层 === "number" && s.手动总账基准楼层 <= currentChatLen);
                if (s.计数 && typeof s.计数 === "object" && !hasManualLedgerBase) {
                    Object.keys(s.计数).forEach(subK => {
                        if (typeof s.计数[subK] === "object" && s.计数[subK] !== null) {
                            if (typeof baseVars.计数[subK] !== "object" || baseVars.计数[subK] === null) baseVars.计数[subK] = {};
                            Object.entries(s.计数[subK]).forEach(([cKey, cVal]) => {
                                if (typeof cVal === "number") baseVars.计数[subK][cKey] = Math.max(safeNum(baseVars.计数[subK][cKey], 0), cVal);
                            });
                        } else if (typeof s.计数[subK] === "number" && typeof baseVars.计数[subK] === "number") {
                            baseVars.计数[subK] = Math.max(safeNum(baseVars.计数[subK], 0), s.计数[subK]);
                        }
                    });
                }
            }
            normalizeVarsStructure(baseVars);
        }

        function extractClientsFromHistory(v, u, c) {
            const ctx = safeCtx(), fullText = (ctx?.chat || []).map(m => safeStr(m?.mes)).join("\n");
            const recentText = (ctx?.chat || []).slice(-6).map(m => safeStr(m?.mes)).join("\n");
            const clientMap = new Map(), blockedSet = new Set(Array.isArray(v.已屏蔽恩客) ? v.已屏蔽恩客 : []);
            const rawUser = safeStr(ctx?.name1).trim(), oldSelfName = safeStr(v.档案?.原身旧名).trim(), curSelfName = safeStr(u).trim();

            const autoOldNames = new Set([rawUser, oldSelfName, curSelfName, "主角", "玩家"].filter(Boolean));
            const transMatches = [
                ...fullText.matchAll(/([^\s，。！？、“”"'\(\)（）]{2,6})(?:就是|变成了|变成|化作|重塑为)\s*([^\s，。！？、“”"'\(\)（）]{2,8})/g),
                ...fullText.matchAll(/(?:男大学生|原身|原本是)\s*([^\s，。！？、“”"'\(\)（）]{2,6})/g)
            ];
            transMatches.forEach(m => { if (m[1]) autoOldNames.add(m[1].trim()); });

            const NON_HUMAN_REGEX = /^(?:\d+|主角|你|我|她|他|它|原身|前世|身体|少女|女人|女生|男生们|无|未知|旁白|系统|主持人|DM|道具|物品|武器|跳蛋|假阳具|按摩棒|贞操带|项圈|手铐|锁链|绳子|鞭子|皮鞭|蜡烛|口球|眼罩|衣服|上衣|内裤|底裤|胸罩|文胸|丝袜|黑丝|白丝|高跟鞋|鞋子|裙子|睡裙|床单|床垫|被子|枕头|纸巾|纸团|毛巾|花洒|水龙头|镜子|手机|相机|黄瓜|香蕉|瓶子|酒瓶|触手|玩具)$/;
            const isInvalidClient = (candName) => {
                if (!candName) return true;
                const n = String(candName).trim();
                if (n.length < 2 || n.length > 12 || blockedSet.has(n) || autoOldNames.has(n) || NON_HUMAN_REGEX.test(n)) return true;
                for (const bad of autoOldNames) {
                    if (bad && (n === bad || n.includes(bad))) return true;
                }
                if (/(?:笔|棒|球|环|链|衣|裤|裙|袜|鞋|帽|巾|床|桌|椅|门|窗|灯|水|液|药|剂|器|具|穴|乳|胸|臀|腿|足|口|唇|手|指|系统|之神|档案)$/.test(n) && !/(?:男人|少爷|老板|大师|师兄|师尊|徒弟|老公|丈夫|学长|同学|老师|男生|大叔|青年|粉丝|死忠粉)/.test(n)) return true;
                return false;
            };

            if (v.恩客图鉴 && typeof v.恩客图鉴 === "object") {
                Object.keys(v.恩客图鉴).forEach(k => {
                    if (isInvalidClient(k)) delete v.恩客图鉴[k];
                });
            }

            const creampie = safeNum(v.计数?.射精?.内射), vagCnt = safeNum(v.计数?.性交?.小穴), mouthCnt = safeNum(v.计数?.性交?.口), wombMl = safeNum(v.体内精液存量?.子宫毫升);
            const totalSex = vagCnt + mouthCnt + creampie + safeNum(v.计数?.性交?.屁眼);
            const corr = safeNum(v.核心数值?.淫乱恶堕);
            const nameHash = (str) => { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100; return h; };
            const upsertClient = (name, roleTag, cockDesc, statusTag, contribPts, dnaShare, detailDesc, thoughtArr) => {
                if (isInvalidClient(name)) return;
                const cVal = Math.min(100, Math.max(5, Math.round(contribPts)));
                clientMap.set(name, { name, roleTag, cockDesc, statusTag, val: cVal, dnaShare, detailDesc, thoughtStr: Array.isArray(thoughtArr) ? pickStageThought(v, thoughtArr, cVal) : thoughtArr });
            };

            if (v.恩客图鉴 && typeof v.恩客图鉴 === "object") {
                const entries = Object.entries(v.恩客图鉴).filter(([k]) => !isInvalidClient(k));
                entries.forEach(([k, val]) => {
                    const descStr = typeof val === "object" ? JSON.stringify(val) : String(val);
                    const score = Math.min(100, Math.max(15, 28 + vagCnt * 1.8 + creampie * 2.5 + ((nameHash(k) % 18) - 6)));
                    const share = wombMl > 0 ? Math.max(10, Math.round(100 / Math.max(1, entries.length))) : 0;
                    upsertClient(k, "专属调教恩客", "雄性阳具", "已建立肉体烙印", score, share, `【🍆 恩客档案】：${k}\n【📊 肉体崩坏改造记录】：${descStr}`,
                        [`想到【${k}】，我心里还是保持着戒备与距离感。`,`身体已经渐渐记住了【${k}】的气息，面对他时很难完全平静💦。`,`每次回想起与【${k}】的接触，被撑开过的粘膜深处就会泛起一丝酸麻感😳💦。`,`一闻到【${k}】的气味，合不拢的肉穴就会不自觉地发软淌水🥵💦！`,`已经彻底被【${k}】操成他专属的形状了，离开他的粗暴玩弄就活不下去🥵💦❤️！`,`啊嘿♡……全身孔穴都已经被【${k}】彻底操烂改造成专属排泄便池啦🥵💦❤️❤️！`]);
                });
            }

            if (clientMap.size === 0 && (totalSex > 0 || wombMl > 0)) {
                const sexSents = recentText.split(/[。！？；\n\r]+/).filter(s => /(?:肉棒|阳具|龟头|阴茎|插入|捅入|抽插|内射|深喉|口交|侵犯|按在身下|挺腰)/.test(s)).join("\n");
                const npcRegex = /(体育系男生|黑皮体育生|金发黄毛|猥琐大叔|中年大叔|肥猪老板|教导主任|流浪汉|死忠粉|狂热粉丝|学长|室友)/g;
                const foundNpcs = [...new Set([...sexSents.matchAll(npcRegex)].map(m => m[1]))].filter(n => !isInvalidClient(n));
                foundNpcs.slice(0, 3).forEach((npcName, idx) => {
                    const score = Math.min(100, Math.max(25, 45 + corr * 0.4 - idx * 10));
                    const share = wombMl > 0 ? Math.round(100 / foundNpcs.slice(0, 3).length) : 0;
                    upsertClient(npcName, "猎食/交合对象", "滚烫粗大肉棒", "肉体交合中", score, share,
                        `【🍆 恩客档案】：${npcName}\n【📊 肉体互动实况】：近期正文中正在与${u}发生亲密肉体接触或灌精的雄性目标。`,
                        [`面对【${npcName}】，我心里依然保留着最后的矜持防线。`,`身体已经开始适应【${npcName}】的温度与摆弄了💦。`,`每次被【${npcName}】触碰，熟稔的肉壁都会本能地收缩迎合😳💦。`,`只要【${npcName}】一靠近，我的骚穴和嘴巴就会不自觉地发痒流涎🥵💦！`,`从里到外都已经被【${npcName}】的大肉棒彻底勾起发情本能了🥵💦❤️！`,`啊嘿♡……快让【${npcName}】把人家的精盆肚子彻底灌满吧🥵💦❤️❤️！`]);
                });
            }
            return Array.from(clientMap.values());
        }

        const customTopWidgets = [];
        const customDirectorButtons = [];
        const customPromptRules = [];

        function varsToCompactSummary(userName, v) {
            const dev = computeAllOrganDevelopments(v), sp = v.体内精液存量 || {}, c = v.计数 || {}, mark = v.痕迹与标记 || {}, prop = v.体内道具与权限 || {};
            const { odorPct, socialPct } = computeOdorAndExposureMetrics(v, dev);
            const pMode = RUIN_PERSONA_MODES[userSettings.personaMode || "evolution"]?.label || "进化树";
            return `${userName}[模式:${pMode}]: 体力=${safeNum(v.身体?.体力, 100)}%, 恶堕=${safeNum(v.核心数值?.淫乱恶堕)}%, 好感=${safeNum(v.核心数值?.对肉棒好感度)}%, 性欲=${safeNum(v.核心数值?.性欲程度)}%, 羞耻=${safeNum(v.精神与心理?.羞耻度, 100)}%, 服从=${safeNum(v.精神与心理?.服从度)}%, 快感=${safeNum(v.精神与心理?.快感累积)}% | ` +
                   `六孔崩坏: 口=${dev.mouthObj.val}%(Lv.${dev.mouthObj.tier+1}), 乳=${dev.chestObj.val}%(Lv.${dev.chestObj.tier+1}), 穴=${dev.vagObj.val}%(Lv.${dev.vagObj.tier+1}), 宫=${dev.wombObj.val}%(Lv.${dev.wombObj.tier+1}), 蒂尿=${dev.clitObj.val}%(Lv.${dev.clitObj.tier+1}), 菊=${dev.analObj.val}%(Lv.${dev.analObj.tier+1}) | ` +
                   `储精: 宫=${safeNum(sp.子宫毫升)}ml, 穴=${safeNum(sp.小穴毫升)}ml, 胃=${safeNum(sp.口内毫升)}ml, 肠=${safeNum(sp.屁眼毫升)}ml | 气味=${odorPct}%, 社死=${socialPct}% | ` +
                   `总账: 穴=${safeNum(c.性交?.小穴)}, 内射=${safeNum(c.射精?.内射)}, 口=${safeNum(c.性交?.口)}, 菊=${safeNum(c.性交?.屁眼)}, 高潮=${safeNum(c.高潮?.总数)}, 失禁=${safeNum(c.失控?.失禁)} | ` +
                   `标记: 痕=${safeStr(mark.体表痕迹, "无")}, 纹=${safeStr(mark.淫纹与刻印, "无")}, 具=${safeStr(prop.体内道具, "无")}, 归属=${safeStr(prop.肉体所有权, "自由身")}`;
        }

        function buildReverseBodyEnforcementRules(u, v) {
            if (!userSettings.injectReversePrompt) return "";
            const dev = computeAllOrganDevelopments(v), sp = v.体内精液存量 || {}, totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
            const { odorPct, odorStg, socialPct, socialStg } = computeOdorAndExposureMetrics(v, dev);
            const corr = safeNum(v.核心数值?.淫乱恶堕), mode = userSettings.personaMode || "evolution", rules = [];
            if (mode === "despair") rules.push(`- 【💧彻底绝望型人格】：正文中${u}面对侵犯都处于绝望哭泣、求饶与失禁哀鸣状态！`);
            else if (mode === "addicted") rules.push(`- 【🥵沉沦变态型人格】：正文中${u}会主动掰开肉洞乞求更粗暴的灌精与改造！`);
            else if (mode === "contrast") rules.push(userSettings.contrastInnerActive ? `- 【🎭私下母畜态】：${u}完全卸下伪装，极度饥渴下流！` : `- 【🎭表面伪装态】：${u}表面强装端庄，裙底实则湿透漏精暗颤！`);

            const curDnaTags = getLockedAppearanceTags(u, v);
            const curSpeciesSig = getSpeciesSignatureFromDna(curDnaTags);
            if (curSpeciesSig && curSpeciesSig !== "human") {
                rules.push(`- 【🧬当前种族与躯体形态铁律(${v.档案?.当前提取形象摘要 || curSpeciesSig})】：当前${u}的躯体形态特征为「${v.档案?.当前提取形象摘要 || curDnaTags}」，正文中一切肢体动作、交合姿势、衣装穿戴与体液流淌描写必须100%契合该形态的解剖结构（如无腿蛇尾/触手/史莱姆流体/特殊器官），严禁写出与该形态冲突的普通人类肢体描写！`);
            }

            const objTier = OBJECTIFICATION_TIERS.find(t => t.id === userSettings.objectificationId);
            if (objTier && objTier.promptRule) {
                rules.push(`- 【🪑肉体物化生态位(${objTier.label})】：${u}${objTier.promptRule}`);
            }

            if (userSettings.edgingLockActive) {
                rules.push(`- 【🔒寸止地狱锁生效中(快感卡死99%)】：无论${u}在本轮受到多么强烈的抽插、玩弄或刺激，快感都死死卡在99%临界点无法真正泄身高潮！必须细致描写她全身痉挛、小腹抽搐、哭喊乞求赐予高潮的焦躁寸止反应！`);
            }

            if (dev.totalLedgerCount === 0 && totalMl === 0 && corr < 15 && dev.all6OrganAvg === 0 && mode === "evolution") {
                rules.push(`- 【🌸完好清白状态(Lv.1)】：当前${u}六孔紧闭完好，若无实质侵犯须保持端庄矜持。`);
            } else {
                if (dev.vagObj.tier >= 1) rules.push(`- 【🌺小穴Lv.${dev.vagObj.tier + 1}(${dev.vagObj.val}%)】：${ORGAN_STAGE_SHAPES["小穴实况"][dev.vagObj.tier]}（正文中描写私处时必须严格符合此阶段形态，${dev.vagObj.tier >= 3 ? "严禁写紧致如处女！" : ""}）`);
                if (dev.wombObj.tier >= 1) rules.push(`- 【🫀子宫Lv.${dev.wombObj.tier + 1}(${dev.wombObj.val}%)】：${ORGAN_STAGE_SHAPES["子宫实况"][dev.wombObj.tier]}`);
                if (dev.mouthObj.tier >= 2) rules.push(`- 【👄骚口Lv.${dev.mouthObj.tier + 1}(${dev.mouthObj.val}%)】：${ORGAN_STAGE_SHAPES["骚口实况"][dev.mouthObj.tier]}`);
                if (dev.chestObj.tier >= 2) rules.push(`- 【🍒丰乳Lv.${dev.chestObj.tier + 1}(${dev.chestObj.val}%)】：${ORGAN_STAGE_SHAPES["胸部实况"][dev.chestObj.tier]}`);
                if (dev.clitObj.tier >= 2) rules.push(`- 【💧阴蒂尿道Lv.${dev.clitObj.tier + 1}(${dev.clitObj.val}%)】：${ORGAN_STAGE_SHAPES["阴蒂尿道"][dev.clitObj.tier]}`);
                if (dev.analObj.tier >= 2) rules.push(`- 【🕳️后庭Lv.${dev.analObj.tier + 1}(${dev.analObj.val}%)】：${ORGAN_STAGE_SHAPES["屁眼实况"][dev.analObj.tier]}`);
                if (totalMl > 0) rules.push(`- 【🥛体内储精${totalMl}ml（宫腔${safeNum(sp.子宫毫升)}ml/小穴${safeNum(sp.小穴毫升)}ml/胃袋${safeNum(sp.口内毫升)}ml/直肠${safeNum(sp.屁眼毫升)}ml）】：正文中走动、站立或说话时须写出下腹沉甸甸坠胀晃荡与白浊顺大腿根滴淌的细节！`);
            }
            if (odorPct >= 35) {
                rules.push(`- 【👃体液腌入味气味(${odorStg}·${odorPct}%)】：${u}身上散发着浓烈的精液石楠腥味与发情雌香，周围男性靠近时会立刻闻到并产生强烈反应！`);
            }
            if (socialPct >= 35) {
                rules.push(`- 【📡社死曝光度(${socialStg}·${socialPct}%)】：${u}的不雅把柄或淫名已在外流传，周围路人或熟人看她的眼神充满视奸、轻蔑与占有欲！`);
            }
            if (safeNum(v.断精回合数) >= 3 && (safeNum(v.精神与心理?.媚药精液毒瘾) >= 30 || corr >= 45)) {
                rules.push(`- 【⏳断精戒断发作(已断精${v.断精回合数}轮)】：当前${u}体内精液戒断症剧烈发作，全身燥热颤抖，在正文中会不自觉摩擦双腿并主动索求雄性精液！`);
            }
            if (v.本轮失控事件) {
                rules.push(`- 【🎲本轮突发肉体失控(${v.本轮失控事件})】：正文中必须自然穿插描写${u}在行动或说话中途突然夹不住而发生【${v.本轮失控事件}】的羞耻场面！`);
            }
            if (safeNum(userSettings.clothDurability, 100) <= 45) {
                rules.push(`- 【👗衣装破损度(${100 - safeNum(userSettings.clothDurability, 100)}%)】：当前${u}衣物严重撕裂走光，行动间春光外泄！`);
            }
            if (userSettings.parasiteState?.lv > 0 && userSettings.parasiteState?.type !== "无寄生") {
                rules.push(`- 【🦠异种寄生(${userSettings.parasiteState.type} Lv.${userSettings.parasiteState.lv})】：体内寄生生物正在蠕动分泌催情粘液（怀卵数：${userSettings.parasiteState.eggCount}）！`);
            }
            if (Array.isArray(userSettings.hypnoTriggers) && userSettings.hypnoTriggers.length > 0) {
                rules.push(`- 【🔔催眠条件反射钢印】：${userSettings.hypnoTriggers.join("；")}（一旦正文中出现触发条件，身体必须无视理智强制执行反应！）`);
            }
            if (v.本轮后台静默指令) {
                rules.push(`- 【⚡后台静默状态变更（严禁在正文中复读指令字面，直接自然融入剧情描写）】：${v.本轮后台静默指令}`);
            }
            customPromptRules.forEach(fn => { try { const r = fn(u, v); if (r) rules.push(`- ${r}`); } catch (e) {} });
            if (userSettings.customExtraPrompt && safeStr(userSettings.customExtraPrompt).trim()) {
                rules.push(`- 【🛠️自定义铁律】：${safeStr(userSettings.customExtraPrompt).trim().replace(/{user}/g, u)}`);
            }
            if (Array.isArray(v.待同步场外变动) && v.待同步场外变动.length > 0) {
                rules.unshift(`- 【⚡本轮玩家在状态栏触发的即时调教与数值变动（最高优先级！必须在本轮正文中立刻、直观地描写出来！）】：\n  👉 ${v.待同步场外变动.join("；\n  👉 ")}`);
            }
            return rules.length ? `\n【🚨状态栏1.0各阶段生理与剧情强制同步铁律】\n${rules.join("\n")}\n` : "";
        }

        function buildFullSystemPrompt(userName, currentVars) {
            const compactSnap = varsToCompactSummary(userName, currentVars), reverseRules = buildReverseBodyEnforcementRules(userName, currentVars);
            const c = currentVars.计数 || {}, sp = currentVars.体内精液存量 || {}, openTag = "<UpdateVariable>", closeTag = "</UpdateVariable>";
            if (userSettings.compactPromptMode) {
                return `\n[系统后台只读状态参考（⚠️严禁在正文或回复中复读、输出此状态快照文本！）: ${compactSnap}]${reverseRules}\n[后台变量静默更新指令：请在小说正文最末尾（</game>或</options>之后）仅输出唯一闭合的 ${openTag}...${closeTag} 代码块来更新有变化的项，严禁输出【状态快照】四个字！]：\n${openTag}\n_.set('${userName}.身体.体力', ${safeNum(currentVars.身体?.体力, 100)});\n_.set('${userName}.核心数值.性欲程度', ${safeNum(currentVars.核心数值?.性欲程度)});\n_.set('${userName}.精神与心理.快感累积', ${safeNum(currentVars.精神与心理?.快感累积)});\n_.set('${userName}.计数.性交.小穴', ${safeNum(c.性交?.小穴)});\n_.set('${userName}.计数.射精.内射', ${safeNum(c.射精?.内射)});\n_.set('${userName}.计数.高潮.总数', ${safeNum(c.高潮?.总数)});\n_.set('${userName}.计数.失控.失禁', ${safeNum(c.失控?.失禁)});\n_.set('${userName}.体内精液存量.子宫毫升', ${safeNum(sp.子宫毫升)});\n_.set('${userName}.实况.当前姿势', '简短姿势');\n_.set('${userName}.实况.内心独白', '第一人称心声');\n${closeTag}`;
            }
            const diff = getDifficultyProfile(), mark = currentVars.痕迹与标记 || {}, prop = currentVars.体内道具与权限 || {};
            return `\n[系统后台只读状态参考（⚠️严禁在回复中输出此快照文本！难度：${diff.mult}x｜身份：${detectRealCharacterIdentity(currentVars)}）: ${compactSnap}]${reverseRules}\n[🔥状态变量后台静默更新规范：全篇最末尾仅输出唯一闭合的 ${openTag}...${closeTag}，严禁输出【状态快照】文本！]：\n${openTag}\n_.set('${userName}.身体.体力', ${safeNum(currentVars.身体?.体力, 100)});\n_.set('${userName}.核心数值.性欲程度', ${safeNum(currentVars.核心数值?.性欲程度)});\n_.set('${userName}.精神与心理.快感累积', ${safeNum(currentVars.精神与心理?.快感累积)});\n_.set('${userName}.计数.性交.口', ${safeNum(c.性交?.口)});\n_.set('${userName}.计数.性交.小穴', ${safeNum(c.性交?.小穴)});\n_.set('${userName}.计数.性交.屁眼', ${safeNum(c.性交?.屁眼)});\n_.set('${userName}.计数.射精.内射', ${safeNum(c.射精?.内射)});\n_.set('${userName}.计数.精液摄入.吞精次数', ${safeNum(c.精液摄入?.吞精次数)});\n_.set('${userName}.计数.高潮.总数', ${safeNum(c.高潮?.总数)});\n_.set('${userName}.计数.失控.喷潮', ${safeNum(c.失控?.喷潮)});\n_.set('${userName}.计数.失控.失禁', ${safeNum(c.失控?.失禁)});\n_.set('${userName}.体内精液存量.口内毫升', ${safeNum(sp.口内毫升)});\n_.set('${userName}.体内精液存量.小穴毫升', ${safeNum(sp.小穴毫升)});\n_.set('${userName}.体内精液存量.子宫毫升', ${safeNum(sp.子宫毫升)});\n_.set('${userName}.体内精液存量.屁眼毫升', ${safeNum(sp.屁眼毫升)});\n_.set('${userName}.痕迹与标记.体表痕迹', '${safeStr(mark.体表痕迹, "无")}');\n_.set('${userName}.痕迹与标记.淫纹与刻印', '${safeStr(mark.淫纹与刻印, "无")}');\n_.set('${userName}.痕迹与标记.穿刺与环饰', '${safeStr(mark.穿刺与环饰, "无")}');\n_.set('${userName}.体内道具与权限.体内道具', '${safeStr(prop.体内道具, "无")}');\n_.set('${userName}.实况.当前姿势', '简短概括当前姿势');\n_.set('${userName}.实况.内心独白', '符合当前崩坏阶位的第一人称心声');\n${closeTag}`;
        }

        // =========================================================================
        // 🧬 开放式动态主要特征挖掘器 + 状态栏按钮描述优先识图引擎
        // =========================================================================
        const OPEN_MORPH_DICTIONARY = [
            { reg: /(?:变成|化作|身为|重塑为|改写为|形态为)[^，。！？；\n]{0,10}(?:不可名状|克苏鲁|古神|旧日支配者|外神|深渊眷族|混沌肉块|蠕动肉山|千眼肉块|多眼怪|眼球怪|黑泥怪|血肉畸变)|\b(?:eldritch abomination|flesh mound|shoggoth)\b/i, id: "eldritch_horror", cn: "👁️克苏鲁/肉块怪", en: "eldritch abomination, surreal horror monster morphology, writhing flesh mound, multiple glowing eyes on body, dark slime tendrils", lower: "nonhuman_eldritch", skin: "eldritch_flesh", isNonHumanForm: true },
            { reg: /(?:变成|化作|身为|重塑为|改写为|融化成)[^，。！？；\n]{0,10}(?:史莱姆娘|粘液娘|流体娘|果冻状身躯|半透明果冻躯体|胶质躯体|史莱姆)|\b(?:slime girl|translucent gelatinous body|liquid body)\b/i, id: "slime_fluid", cn: "🫧史莱姆/流体", en: "slime girl, monster girl, translucent gelatinous body, semi-transparent glowing slime flesh, dripping viscous fluid", lower: "nonhuman_slime", skin: "slime_gel", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:触手娘|触手怪女|八爪鱼娘|章鱼娘|乌贼娘)|下半身是[^，。！？；\n]{0,8}触手|双腿变成[^，。！？；\n]{0,8}触手|\b(?:tentacle girl|octopus girl|cecaelia|writhing tentacles instead of legs)\b/i, id: "tentacle_morph", cn: "🐙触手娘/章鱼娘", en: "monster girl, cecaelia, writhing tentacles instead of legs, suction cups, glistening biological mucus", lower: "nonhuman_tentacles", skin: "mucus_skin", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:美女蛇|蛇女|拉米亚|半人半蛇|蛇尾人身|人身蛇尾)|下半身是[^，。！？；\n]{0,8}蛇尾|长出[^，。！？；\n]{0,8}蛇尾|\b(?:lamia|snake tail|snake girl|naga)\b/i, id: "lamia_snaketail", cn: "🐍美女蛇(蛇尾)", en: "lamia, snake girl, monster girl, long thick coiled snake tail instead of legs, glistening snake scales on lower body, slit pupils", lower: "nonhuman_snaketail", skin: "snake_scales", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:美人鱼|人鱼娘|海妖塞壬|鲛人)|下半身是[^，。！？；\n]{0,8}鱼尾|长出鱼尾|\b(?:mermaid|siren|fish tail)\b/i, id: "mermaid_fishtail", cn: "🧜‍♀️美人鱼(鱼尾)", en: "mermaid, monster girl, long shimmering fish tail instead of legs, iridescent fish scales, aquatic tail fins", lower: "nonhuman_fishtail", skin: "fish_scales", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:蜘蛛娘|络新妇|虫族女皇|虫娘|虫母|虫后|昆虫娘|螳螂娘|蜂后|蝎女)|下半身是[^，。！？；\n]{0,8}蛛腹|\b(?:arachne|spider girl|insectoid monster girl|insect girl)\b/i, id: "insect_arachne", cn: "🕷️虫族/蜘蛛娘", en: "arachne, insectoid monster girl, giant spider abdomen lower body, multiple chitinous arthropod legs, glossy exoskeleton", lower: "nonhuman_arachne", skin: "chitin_carapace", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:机械娘|机娘|赛博改造人|球形关节人偶|人偶娘|硅胶娃娃之躯|充气娃娃之躯)|\b(?:cyborg doll girl|cyborg girl|android girl|mechanical doll|ball-jointed doll)\b/i, id: "cyber_doll", cn: "🤖机械/关节人偶", en: "cyborg doll girl, exposed mechanical joints, ball-jointed doll seams on body, glowing cybernetic circuits, synthetic glossy skin", lower: "human_mech", skin: "cyber_doll_skin", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:花妖|树精|植物娘|藤蔓娘|食人花娘)|\b(?:alraune|plant monster girl|plant girl|dryad)\b/i, id: "plant_alraune", cn: "🌺花妖/藤蔓娘", en: "alraune, plant monster girl, lower body nestled in giant blooming flower petals and writhing vine tendrils", lower: "nonhuman_plant", skin: "petal_skin", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:哈比|鸟娘|鹰身女妖)|鸟爪双足|\b(?:harpy|bird monster girl|bird girl)\b/i, id: "harpy_bird", cn: "🦅哈比鸟娘", en: "harpy, bird monster girl, feathered wings, bird talons instead of feet, tail feathers", lower: "nonhuman_talons", skin: "feathered_skin", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:半人马|人马娘)|下半身是马身|\b(?:centaur)\b/i, id: "centaur_horse", cn: "🐎半人马娘", en: "centaur, monster girl, equine horse lower body, four horse legs, horse tail", lower: "nonhuman_centaur", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为|转生为|天生是)[^，。！？；\n]{0,10}(?:女鬼|厉鬼|恶鬼|怨灵|幽灵|凶灵|水鬼|艳鬼|画皮鬼|吸精鬼|吞精鬼|淫丝鬼|吸髓鬼|溺水鬼|吊死鬼|青鬼|赤鬼|般若|罗刹|僵尸娘|丧尸娘|骷髅娘|亡灵娘)|恶鬼真身|女鬼之躯|\b(?:ghost girl|supernatural apparition|undead girl|zombie girl|yurei|oni girl)\b/i, id: "undead_ghost", cn: "👻鬼怪/女鬼", en: "ghost girl, supernatural apparition, pale cold skin, eerie dark mist aura", lower: "human_legs", skin: "undead_pale", isNonHumanForm: false },
            { reg: /长出猪鼻|长出猪蹄|变成一头(?:真正的)?母猪|化作一头母猪|猪耳猪尾|\b(?:anthropomorphic pig girl|pig morph|actual pig|swine morph)\b/i, id: "livestock_pig", cn: "🐷母猪/家畜形态", en: "anthropomorphic pig girl, pig ears, pig snout, curly pig tail, cloven hooves, plump pinkish livestock body", lower: "nonhuman_hooves", skin: "human", isNonHumanForm: false },
            { reg: /魅魔之躯|(?:变成|化作|身为|重塑为|改写为|种族为)[^，。！？；\n]{0,10}(?:魅魔|恶魔娘|魔族少女)|长出桃心尾|长出恶魔尾|长出魅魔角|\b(?:succubus|demon girl|demon horns|succubus tail)\b/i, id: "succubus_demon", cn: "😈魅魔(角/尾)", en: "succubus, demon horns, heart-shaped succubus tail, small bat wings", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:龙娘|龙女)|头顶长出龙角|拖着粗壮龙尾|\b(?:dragon girl|dragon horns|dragon tail)\b/i, id: "dragongirl", cn: "🐉龙娘(角/龙尾)", en: "dragon girl, dragon horns, thick scaly dragon tail, subtle dragon scales", lower: "human_legs_tail", skin: "dragon_scales", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:猫娘|猫兽人)|头顶长出猫耳|毛茸茸的猫耳和猫尾|\b(?:cat girl|cat ears|nekomimi)\b/i, id: "catgirl", cn: "🐱猫娘", en: "cat ears, cat tail, kemonomimi_mode", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:狐娘|狐妖|九尾狐|狐耳娘)|头顶长出狐耳|身后的狐尾|\b(?:fox girl|fox ears|kitsune)\b/i, id: "foxgirl", cn: "🦊狐娘", en: "fox ears, fluffy fox tail, kemonomimi_mode", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:狼娘|犬娘|狗耳娘|狼耳娘)|头顶长出狗耳|头顶长出狼耳|\b(?:wolf girl|dog girl|dog ears)\b/i, id: "dogwolf_girl", cn: "🐺犬/狼娘", en: "dog ears, wolf tail, kemonomimi_mode", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:乳牛娘|牛娘|奶牛娘|牛耳娘)|头顶长出牛角|\b(?:cow girl|cow horns|cow ears)\b/i, id: "cowgirl", cn: "🐄乳牛娘", en: "cow girl, cow ears, small cow horns, cow tail", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:兔娘|兔耳娘|兔兽人)|头顶长出兔耳|\b(?:rabbit girl|rabbit ears|fluffy bunny tail)\b/i, id: "bunnygirl", cn: "🐰兔耳娘", en: "rabbit ears, fluffy bunny tail", lower: "human_legs_tail", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为|天生是)[^，。！？；\n]{0,10}(?:精灵族|半精灵|精灵公主|精灵少女)|长着尖长的精灵耳|\b(?:elf girl|pointy elf ears|pointy ears|elf ears)\b/i, id: "elf", cn: "🧝‍♀️精灵耳", en: "pointy elf ears", lower: "human_legs", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为)[^，。！？；\n]{0,10}(?:天使娘|堕天使)|背后长出洁白羽翼|头顶天使光环|\b(?:angel girl|halo, feathered wings)\b/i, id: "angel", cn: "👼天使翼", en: "halo, feathered wings", lower: "human_legs", skin: "human", isNonHumanForm: false },
            { reg: /(?:变成|化作|身为|重塑为|改写为|天生是|种族是)[^，。！？；\n]{0,15}(?:魔物娘|亚人少女|异种魔物娘)|魔物娘女大学生|\b(?:monster girl|demi-human)\b/i, id: "monster_girl", cn: "👾亚人/魔物娘", en: "monster girl, demi-human", lower: "human_legs", skin: "human", isNonHumanForm: false }
        ];

        function stripFakeAccessoryAndMetaphorWords(rawText) {
            return safeStr(rawText)
                // 1. 剥离否定句与世界观免责声明（如“没有魔物娘”、“不是亚人”、“没有超凡”）
                .replace(/(?:没有|不是|并非|不像|不曾|不存在|毫无|绝非|不要|禁止)[^，。！？；\n]{0,18}?(?:魔物娘|亚人|魅魔|女鬼|恶鬼|妖怪|超凡|魔法|变异|多器官)/g, "")
                .replace(/魅魔(?:淫纹|纹路|刻印|烙印|粉|主题|立体淫纹|体质|般)/g, "催情刻印")
                .replace(/(?:兔耳|猫耳|狐耳|狼耳|狗耳|兽耳|恶魔角|牛角|精灵耳)(?:发箍|发带|发饰|发卡|头箍|头饰|蝴蝶结|连帽|卫衣|睡衣|兜帽|帽子|耳机|玩偶|抱枕|公仔|挂件|装饰|造型)/g, "")
                .replace(/兔女郎(?:装|服|制服|衣装|打扮|手办|海报|漫画|本子|写真|女仆)/g, "")
                .replace(/黑皮(?:鞋|靴|包|衣|裤|裙|带|沙发|座椅|笔记本|本子|书|箱|手套|夹克|大衣|体育生|男生|男人|壮汉|大叔|学长|小哥)/g, "")
                .replace(/(?:像|似|如同|仿佛|宛如|好似|活像|赛过|堪比|骂成|称作|叫做|当成)(?:一只|一头|一条|个)?[^，。！？；\n]{0,16}?(?:兔子|小白兔|小猫|猫咪|小狗|狐狸|魅魔|女鬼|恶鬼|怪物|魔物娘|洋娃娃|人偶|精灵|天使|母猪|母狗|母牛|触手)/g, "")
                .replace(/(?:喜欢看|爱看|看多了|书架上|桌子上|海报上|手办|动漫|小说|漫画|本子|设定集|游戏|屏幕|电影|视频)[^。！？；\n]{0,35}/g, "")
                .replace(/(?:大叔|肥猪|老板|黄毛|混混|体育生|学长|壮汉|男人|男生|少年|老头|流浪汉|教导主任|室友|路人)[^，。！？；\n]{0,18}?(?:黑发|白发|银发|金发|黄发|红发|蓝发|紫发|绿发|棕发|短发|长发|黑皮|古铜色|小麦色|红瞳|金瞳|蓝瞳|绿瞳|黑瞳|眼镜|墨镜)/g, "");
        }

        const STRICT_ORGAN_NUM_MAP = {
            "双": 2, "两": 2, "二": 2, "2": 2, "一对": 2, "一双": 2, "并排两个": 2, "上下两个": 2, "一前一后两个": 2,
            "三": 3, "3": 3, "三个": 3, "三颗": 3, "三只": 3, "三条": 3, "三张": 3, "三团": 3, "三道": 3,
            "四": 4, "4": 4, "四个": 4, "四颗": 4, "四只": 4, "四条": 4, "两对": 4, "双排": 4, "两排": 4, "四团": 4,
            "五": 5, "5": 5, "五个": 5, "五颗": 5, "五只": 5, "五条": 5,
            "六": 6, "6": 6, "六个": 6, "六颗": 6, "六只": 6, "六条": 6, "三对": 6, "三排": 6,
            "七": 7, "7": 7, "七个": 7, "七颗": 7, "七只": 7,
            "八": 8, "8": 8, "八个": 8, "八颗": 8, "八只": 8, "八条": 8, "四对": 8, "四排": 8,
            "九": 9, "9": 9, "九个": 9,
            "十": 10, "10": 10
        };
        const EN_NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

        function parseStrictOrganCount(rawNumStr) {
            const s = safeStr(rawNumStr).trim();
            if (!s) return null;
            if (/全身长满|浑身长满|遍布全身|满身都是|满脸复眼|多排母畜|多排乳房|多排奶/.test(s)) return "multi";
            if (/两对|双排|两排/.test(s)) return 4;
            if (/三对|三排/.test(s)) return 6;
            if (/四对|四排/.test(s)) return 8;
            if (/一对|一双/.test(s)) return 2;
            const pureDigit = s.match(/^\d+$/);
            if (pureDigit) {
                const n = parseInt(pureDigit[0], 10);
                return (n >= 1 && n <= 10) ? n : (n > 10 ? "multi" : null);
            }
            for (const [k, val] of Object.entries(STRICT_ORGAN_NUM_MAP)) {
                if (s === k || s.startsWith(k)) return val;
            }
            return null;
        }

        function buildDynamicCounterNegatives(organType, count) {
            if (count === "multi") return "";
            const n = Number(count);
            if (!Number.isFinite(n) || n <= 0) return "";
            if (organType === "breasts") {
                const bans = [];
                [1, 2, 3, 4, 5, 6, 8].forEach(x => {
                    if (x !== n) bans.push(`${EN_NUM_WORDS[x] || x} breasts`, `${x} breasts`, `${x * 2} nipples`);
                });
                if (n === 4) bans.push("three pairs of breasts", "3 rows of breasts", "multiple rows of breasts", "animal udder", "breasts on abdomen", "breasts on stomach");
                else if (n < 4) bans.push("two pairs of breasts", "three pairs of breasts", "multiple breasts", "animal udder", "breasts on abdomen");
                return `2.2::${bans.join(", ")}::`;
            }
            if (organType === "pussies") {
                const bans = [];
                [1, 2, 3, 4, 5, 6].forEach(x => {
                    if (x !== n) {
                        if (x === 1) bans.push("single pussy", "single vulva");
                        else bans.push(`${EN_NUM_WORDS[x] || x} pussies`, `${x} pussies`, `${EN_NUM_WORDS[x] || x} vaginas`, `${x} vaginas`);
                    }
                });
                bans.push("multiple pussies all over body", "cluster of pussies", "trypophobia");
                return `2.2::${bans.join(", ")}::`;
            }
            if (organType === "eyes") {
                const bans = [];
                [1, 2, 3, 4, 5, 6, 8].forEach(x => {
                    if (x !== n && x >= 3) bans.push(`${EN_NUM_WORDS[x] || x} eyes`, `${x} eyes`);
                });
                bans.push("multiple eyes all over body");
                return `2.0::${bans.join(", ")}::`;
            }
            if (organType === "anuses") {
                const bans = [];
                [1, 2, 3, 4].forEach(x => {
                    if (x !== n && x >= 2) bans.push(`${EN_NUM_WORDS[x] || x} anuses`, `${x} anuses`, `${x} assholes`);
                });
                return bans.length ? `2.0::${bans.join(", ")}::` : "";
            }
            return "";
        }

        function parseDynamicOrganMutations(rawText) {
            let s = stripFakeAccessoryAndMetaphorWords(safeStr(rawText));
            s = s.replace(/(?:浅粉|粉嫩|娇嫩|小巧|两片|内里|私处|阴唇|花唇|菊穴|后庭)[^，。！？；\n]{0,8}(?:花瓣|花蕊|花蜜|花冠|菊花)/g, "阴唇软肉")
                 .replace(/六孔总账|六孔崩坏|六孔开发|六孔平均|六孔完好|六孔都|四穴储精|四穴总精|四穴内|三穴不断|三穴全开|三穴都|前后双穴|双穴齐开|双穴同入|双穴都被|塞满双穴|双峰挺拔|双峰弹露|双乳乳头|两片.*?阴唇|两片.*?花唇|两片.*?唇瓣|两颗.*?乳蕾|两颗.*?乳头|两瓣.*?臀|两腿之间|双腿之间|两只手|双手|四肢|四周|四处|四下|四面|四散|四溅|四溢|四目相对|三番五次|接二连三|一朝一夕|一言一行|一举一动|四份档案|四个名字/g, "");

            const profile = {
                eyes:    { count: 2, bodyEyes: false, cn: "", enPos: "", enNeg: "" },
                mouths:  { count: 1, bellyMouth: false, fangs: false, longTongue: false, forkedTongue: false, multiTongues: 1, cn: "", enPos: "", enNeg: "" },
                breasts: { count: 2, nipplesCount: 2, webNipples: false, cn: "", enPos: "", enNeg: "" },
                pussies: { count: 1, clitCount: 1, penises: 0, tendrils: false, cn: "", enPos: "", enNeg: "" },
                anuses:  { count: 1, tail: false, cn: "", enPos: "", enNeg: "" },
                arms:    { count: 2, claws: false, cn: "", enPos: "", enNeg: "" },
                belly:   { translucent: false, wombs: 1, cn: "", enPos: "" },
                isAnyOrganMutated: false
            };

            const SAFE_ADJ = "(?:[白皙粉嫩饱满浑圆挺翘水润乌黑猩红妖异独立上下并排对称娇嫩敏感丰满硕大紧致小巧]+的?)?";

            if (/(?:后背|大腿|躯干|全身|皮下|肉缝)[^。！？；\n]{0,10}(?:长满|镶嵌|裂开|布满)[^。！？；\n]{0,10}(?:眼球|眼珠|复眼|百目|眼睛)|multiple glowing eerie eyes on body/i.test(s)) {
                profile.eyes.bodyEyes = true;
                profile.isAnyOrganMutated = true;
            }
            const eyeMatches = [
                ...s.matchAll(new RegExp(`([34568三四五六八]|两对|三对|四对)(?:只|颗|对)?${SAFE_ADJ}(?:眼睛|眼眸|竖眼|鬼眼|复眼|眼珠)|(独眼少女|独眼魔物|只长着一只眼|额头.*?第三只眼|一对.*?副眼|两只.*?副眼|三目|四目少女|四眼魔物)`, "gi")),
                ...s.matchAll(/\b(one-eyed|cyclops|three|four|five|six|eight)\s+eyes\b/gi),
                ...s.matchAll(/trait_eyes_(\d+|multi)/gi)
            ];
            eyeMatches.forEach(m => {
                const hit = m[0];
                if (/独眼|只长着一只眼|one-eyed|cyclops/i.test(hit)) { profile.eyes.count = 1; return; }
                if (/第三只眼|三目/i.test(hit)) { profile.eyes.count = 3; return; }
                if (/副眼|四目|四眼魔物/i.test(hit)) { profile.eyes.count = 4; return; }
                const rawN = m[1];
                if (!rawN) return;
                const low = rawN.toLowerCase();
                let n = parseStrictOrganCount(rawN);
                if (!n) {
                    if (low === "multi") n = "multi";
                    else { const idx = EN_NUM_WORDS.indexOf(low); if (idx > 0) n = idx; }
                }
                if (n && n !== 2) profile.eyes.count = n;
            });
            if (profile.eyes.count !== 2) {
                profile.isAnyOrganMutated = true;
                const c = profile.eyes.count;
                const enWord = c === "multi" ? "multiple" : (EN_NUM_WORDS[c] || c);
                profile.eyes.cn = c === "multi" ? "👁️满脸多眼复眼" : `👁️${c}只眼睛(${c}目)`;
                profile.eyes.enPos = c === 4 ? "1.35::four eyes, extra eyes on face::"
                    : (c === 3 ? "1.35::three eyes, third eye on forehead::"
                    : (c === 1 ? "1.35::one-eyed, cyclops, single eye::"
                    : `1.4::${enWord} eyes on face, extra eyes on face::`));
                profile.eyes.enNeg = buildDynamicCounterNegatives("eyes", c);
            }

            const breastMatches = [
                ...s.matchAll(new RegExp(`([34568三四五六八]|两对|三对|四对|两排|双排|三排|多排)(?:个|颗|只|团|对|排)?${SAFE_ADJ}(?:奶子|乳房|巨乳|胸乳|奶袋|椒乳|酥胸|乳肉|奶)(?![头尖晕孔腺汁水沟茶瓶])|(三乳|四乳|五乳|六乳|八乳|四罩杯文胸|四罩杯胸罩|四个奶)`, "gi")),
                ...s.matchAll(/\b(three|four|five|six|eight|multiple)\s+(?:breasts|rows of breasts)\b/gi),
                ...s.matchAll(/trait_breasts_(\d+|multi)/gi)
            ];
            breastMatches.forEach(m => {
                const hit = m[0];
                if (/四乳|四罩杯|四个奶/i.test(hit)) { profile.breasts.count = 4; return; }
                if (/三乳/i.test(hit)) { profile.breasts.count = 3; return; }
                if (/六乳/i.test(hit)) { profile.breasts.count = 6; return; }
                if (/八乳/i.test(hit)) { profile.breasts.count = 8; return; }
                const rawN = m[1];
                if (!rawN) return;
                const low = rawN.toLowerCase();
                let n = parseStrictOrganCount(rawN);
                if (!n) {
                    if (low === "multiple" || low === "multi") n = "multi";
                    else { const idx = EN_NUM_WORDS.indexOf(low); if (idx > 0) n = idx; }
                }
                if (n && (n >= 3 || n === "multi")) profile.breasts.count = n;
            });
            if (/纺丝腺|乳头.*?吐.*?淫丝|乳尖.*?喷.*?蛛丝|spider web.*nipples/i.test(s)) {
                profile.breasts.webNipples = true;
                profile.isAnyOrganMutated = true;
            }
            if (profile.breasts.count !== 2) {
                profile.isAnyOrganMutated = true;
                const c = profile.breasts.count;
                const enWord = c === "multi" ? "multiple" : (EN_NUM_WORDS[c] || c);
                profile.breasts.cn = c === "multi" ? "🐄多排母畜乳袋" : `🍒${c}个乳房(${c}乳)`;
                profile.breasts.enPos = c === 4 ? "1.15::four breasts::"
                    : (c === 3 ? "1.25::three breasts::"
                    : (c === 6 ? "1.25::six breasts, three pairs of breasts::"
                    : `1.3::${enWord} breasts, multiple rows of breasts::`));
                profile.breasts.enNeg = buildDynamicCounterNegatives("breasts", c);
            }

            const pussyMatches = [
                ...s.matchAll(new RegExp(`([23456两二三四五六]|两个|上下两个|并排两个|一前一后两个|全身长满|浑身长满)(?:个|处|道)?${SAFE_ADJ}(?:小穴|肉穴|淫穴|蜜穴|花穴|阴道)|(天生双穴|长着双穴|双小穴|双阴道|三小穴|四小穴|全身小穴)`, "gi")),
                ...s.matchAll(/\b(double|two|three|four|five|six|multiple)\s+(?:pussy|pussies|vaginas|vulvas)\b/gi),
                ...s.matchAll(/trait_pussies_(\d+|multi)/gi)
            ];
            pussyMatches.forEach(m => {
                const hit = m[0];
                if (/天生双穴|长着双穴|双小穴|双阴道|两个.*?小穴|两个.*?蜜穴|两个.*?肉穴|两个.*?阴道/i.test(hit)) { profile.pussies.count = 2; return; }
                if (/全身小穴|全身长满|浑身长满/i.test(hit)) { profile.pussies.count = "multi"; return; }
                const rawN = m[1];
                if (!rawN) return;
                const low = rawN.toLowerCase();
                let n = parseStrictOrganCount(rawN);
                if (!n) {
                    if (low === "double" || low === "two") n = 2;
                    else if (low === "multiple" || low === "multi") n = "multi";
                    else { const idx = EN_NUM_WORDS.indexOf(low); if (idx > 0) n = idx; }
                }
                if (n && (n >= 2 || n === "multi")) profile.pussies.count = n;
            });
            if (/双龙扶她|两根.*?(?:扶她)?肉棒|两条.*?阳具|double penis|two penises|trait_penises_2/i.test(s)) {
                profile.pussies.penises = 2;
                profile.isAnyOrganMutated = true;
            } else if (/扶她|futanari|既有小穴又有肉棒|长出.*?(?:扶她)?肉棒|trait_penises_1/i.test(s)) {
                profile.pussies.penises = 1;
            }
            if (/吸精肉丝褶皱|吸盘.*?阴道内壁|上千颗.*?吸精肉芽/i.test(s)) {
                profile.pussies.tendrils = true;
                profile.isAnyOrganMutated = true;
            }
            if (profile.pussies.count !== 1) {
                profile.isAnyOrganMutated = true;
                const c = profile.pussies.count;
                const enWord = c === "multi" ? "multiple" : (EN_NUM_WORDS[c] || c);
                profile.pussies.cn = c === "multi" ? "🕳️全身多穴构造" : `🌺${c}个小穴(${c === 2 ? "双" : c}穴)`;
                profile.pussies.enPos = c === 2 ? "1.3::double pussy::"
                    : (c === "multi" ? "1.6::multiple pussies all over body::"
                    : `1.4::${enWord} vaginas::`);
                profile.pussies.enNeg = buildDynamicCounterNegatives("pussies", c);
            }

            const analMatches = [
                ...s.matchAll(new RegExp(`([234两二三四]|两个|并排两个)(?:个|处)?${SAFE_ADJ}(?:屁眼|菊穴|肛门)|(双菊穴|双屁眼|双肛门|三个屁眼)`, "gi")),
                ...s.matchAll(/\b(double|two|three|four)\s+(?:anus|anuses|assholes)\b/gi),
                ...s.matchAll(/trait_anuses_(\d+|multi)/gi)
            ];
            analMatches.forEach(m => {
                const hit = m[0];
                if (/双菊穴|双屁眼|双肛门|两个.*?屁眼|两个.*?菊穴|两个.*?肛门/i.test(hit)) { profile.anuses.count = 2; return; }
                const rawN = m[1];
                if (!rawN) return;
                const low = rawN.toLowerCase();
                let n = parseStrictOrganCount(rawN);
                if (!n) {
                    if (low === "double" || low === "two") n = 2;
                    else { const idx = EN_NUM_WORDS.indexOf(low); if (idx > 0) n = idx; }
                }
                if (n && n >= 2) profile.anuses.count = n;
            });
            if (/尾椎.*?(?:肉尾|骨尾)|倒刺.*?(?:肉尾|魔尾)|紫黑.*?肉尾|桃心尾|恶魔尾|long.*monster tail/i.test(s)) profile.anuses.tail = true;
            if (profile.anuses.count !== 1) {
                profile.isAnyOrganMutated = true;
                const c = profile.anuses.count;
                const enWord = c === "multi" ? "multiple" : (EN_NUM_WORDS[c] || c);
                profile.anuses.cn = `🕳️${c}个屁眼(${c === 2 ? "双" : c}菊)`;
                profile.anuses.enPos = c === 2 ? "1.4::double anus::" : `1.5::${enWord} anuses::`;
                profile.anuses.enNeg = buildDynamicCounterNegatives("anuses", c);
            }

            if (/(?:肚子|小腹|肚皮)[^。！？；\n]{0,6}(?:裂开|长出|张开)(?:一张|一道)?[^。！？；\n]{0,8}(?:吸精)?(?:大嘴|口器|腹口)|stomach mouth|trait_bellymouth/i.test(s)) {
                profile.mouths.bellyMouth = true;
                profile.isAnyOrganMutated = true;
            }
            if (/长着(?:两|二|三|2|3)张(?:嘴巴|小嘴|口器)|双口器|两张嘴巴|multiple mouths|two mouths|trait_mouths_[23]/i.test(s)) {
                profile.mouths.count = 2;
                profile.isAnyOrganMutated = true;
            }
            if (/长着两条.*?舌头|口中两条.*?长舌|双长舌|two tongues|multiple tongues|trait_multitongues/i.test(s)) {
                profile.mouths.multiTongues = 2;
                profile.isAnyOrganMutated = true;
            }
            if (/恶鬼尖牙|锯齿尖牙|三排.*?利齿|满嘴尖牙|sharp fangs|rows of sharp teeth/i.test(s)) profile.mouths.fangs = true;
            if (/三十公分.*?长舌|猩红长舌|布满肉刺.*?长舌|extremely long.*tongue/i.test(s)) profile.mouths.longTongue = true;
            if (/分叉舌|分叉蛇信|forked.*tongue/i.test(s)) profile.mouths.forkedTongue = true;

            const armMatches = [
                ...s.matchAll(new RegExp(`(?:长着|生有|拥有|两侧)([3468三四六八]|两对|三对)(?:条|只|对)${SAFE_ADJ}(?:手臂|胳膊)|(四条手臂|六条手臂|八条手臂|四臂魔物|六臂魔物)`, "gi")),
                ...s.matchAll(/\b(four|six|eight|multiple)\s+arms\b/gi),
                ...s.matchAll(/trait_arms_(\d+)/gi)
            ];
            armMatches.forEach(m => {
                const hit = m[0];
                if (/四条手臂|四臂/i.test(hit)) { profile.arms.count = 4; return; }
                if (/六条手臂|六臂/i.test(hit)) { profile.arms.count = 6; return; }
                if (/八条手臂|八臂/i.test(hit)) { profile.arms.count = 8; return; }
                const rawN = m[1];
                if (!rawN) return;
                let n = parseStrictOrganCount(rawN);
                if (!n) {
                    const enIdx = EN_NUM_WORDS.indexOf(rawN.toLowerCase());
                    if (enIdx > 0) n = enIdx;
                }
                if (n && n >= 3) profile.arms.count = n;
            });
            if (/四肢被截断|无四肢肉偶|削成人彘|达摩人彘|limbless torso only|trait_limbless/i.test(s)) {
                profile.arms.count = 0;
                profile.isAnyOrganMutated = true;
            }
            if (/半透明[^。！？；\n]{0,8}(?:胶质)?(?:肚皮|小腹|腹部皮肤)|透过[^。！？；\n]{0,6}肚皮[^。！？；\n]{0,10}清晰看见[^。！？；\n]{0,10}子宫|see-through abdomen|trait_translucent/i.test(s)) {
                profile.belly.translucent = true;
                profile.isAnyOrganMutated = true;
            }
            if (/双子宫|两个独立子宫|左右两个宫腔|double womb|two uteri/i.test(s)) {
                profile.belly.wombs = 2;
                profile.isAnyOrganMutated = true;
            }

            return profile;
        }

        function mineWildDynamicTraits(text) {
            let s = stripFakeAccessoryAndMetaphorWords(text);
            if (!s) return { wildCn: [], wildEn: [], wildIds: [], organProfile: parseDynamicOrganMutations("") };

            s = s.replace(/(?:浅粉|粉嫩|娇嫩|小巧|两片|内里|私处|阴唇|花唇|菊穴|后庭)[^，。！？；\n]{0,8}(?:花瓣|花蕊|花蜜|花冠|菊花)/g, "阴唇软肉");

            const trueHumanRevertReg = /(?:彻底解除|永久洗去|彻底褪去)(?:了)?(?:恶鬼|怪物|魔物)(?:真身|诅咒|血统)[^。！？；\n]{0,12}(?:恢复为|变回了)普通人类/gi;
            let lastResetMatch = null, mReset;
            while ((mReset = trueHumanRevertReg.exec(s)) !== null) {
                lastResetMatch = mReset;
            }
            if (lastResetMatch) {
                s = s.slice(lastResetMatch.index + lastResetMatch[0].length);
            }

            const wildCn = new Set(), wildEn = new Set(), wildIds = new Set();
            const organProfile = parseDynamicOrganMutations(s);

            if (organProfile.eyes.count !== 2) {
                wildCn.add(organProfile.eyes.cn);
                wildEn.add(organProfile.eyes.enPos);
                wildIds.add(`trait_eyes_${organProfile.eyes.count}`);
            }
            if (organProfile.eyes.bodyEyes) {
                wildCn.add("👁️躯体多眼");
                wildEn.add("multiple glowing eerie eyes on body");
                wildIds.add("trait_multieyes");
            }
            if (organProfile.breasts.count !== 2) {
                wildCn.add(organProfile.breasts.cn);
                wildEn.add(organProfile.breasts.enPos);
                wildIds.add(`trait_breasts_${organProfile.breasts.count}`);
            }
            if (organProfile.pussies.count !== 1) {
                wildCn.add(organProfile.pussies.cn);
                wildEn.add(organProfile.pussies.enPos);
                wildIds.add(`trait_pussies_${organProfile.pussies.count}`);
            }
            if (organProfile.pussies.penises >= 2) {
                wildCn.add(`🍆${organProfile.pussies.penises}根扶她肉棒`);
                wildEn.add("1.45::futanari, double penis::");
                wildIds.add(`trait_penises_${organProfile.pussies.penises}`);
            } else if (organProfile.pussies.penises === 1) {
                wildCn.add("🍆扶她肉棒");
                wildEn.add("1.35::futanari, penis::");
                wildIds.add("trait_penises_1");
            }
            if (organProfile.anuses.count !== 1) {
                wildCn.add(organProfile.anuses.cn);
                wildEn.add(organProfile.anuses.enPos);
                wildIds.add(`trait_anuses_${organProfile.anuses.count}`);
            }
            if (organProfile.mouths.bellyMouth) {
                wildCn.add("👄腹口");
                wildEn.add("1.65::stomach mouth, extra mouth on abdomen::");
                wildIds.add("trait_bellymouth");
            }
            if (organProfile.mouths.count !== 1) {
                wildCn.add(`👄${organProfile.mouths.count}张嘴`);
                wildEn.add("1.6::multiple mouths, two mouths::");
                wildIds.add(`trait_mouths_${organProfile.mouths.count}`);
            }
            if (organProfile.mouths.multiTongues > 1) {
                wildCn.add(`👅双长舌`);
                wildEn.add("1.5::multiple tongues, two long tongues::");
                wildIds.add("trait_multitongues");
            }
            if (organProfile.arms.count > 2) {
                const enArm = EN_NUM_WORDS[organProfile.arms.count] || "multiple";
                wildCn.add(`💪${organProfile.arms.count}条手臂`);
                wildEn.add(`1.55::multiple arms, ${enArm} arms::`);
                wildIds.add(`trait_arms_${organProfile.arms.count}`);
            } else if (organProfile.arms.count === 0) {
                wildCn.add("无四肢肉偶");
                wildEn.add("limbless torso only");
                wildIds.add("trait_limbless");
            }

            const microRules = [
                [/植物娘|花妖|树精|藤蔓娘|食人花娘|身躯由藤蔓|长出藤蔓|alraune|plant girl|dryad/i, "🌺植物娘藤蔓", "plant girl, alraune, writhing green vine tendrils on body", "trait_plant"],
                [/体表长出鳞片|覆盖着蛇鳞|覆盖着龙鳞|覆盖着鱼鳞|glistening scales on skin/i, "鳞片", "glistening scales on skin", "trait_scales"],
                [/体表长出吸盘|浑身吸盘|fleshy suction cups on skin/i, "吸盘", "fleshy suction cups", "trait_suckers"],
                [/纺丝孔|纺丝腺体|乳头.*?吐丝|喷吐粉红淫丝|sticky pink spider web threads/i, "🕸️淫丝", "sticky pink spider web threads", "trait_web"],
                [/体表长出触须|皮下钻出肉须|writhing fleshy tendrils/i, "触须", "writhing fleshy tendrils", "trait_tendrils"],
                [/粘液躯体|黏液肌|黑泥躯体|果冻躯体|史莱姆之躯|translucent slime skin/i, "🫧粘液胶质肌", "dripping slimy translucent skin, gelatinous body", "trait_slime"],
                [/半透明[^。！？；\n]{0,8}(?:胶质)?(?:肚皮|小腹|躯体)|透过[^。！？；\n]{0,6}肚皮[^。！？；\n]{0,10}清晰看见|see-through abdomen/i, "🫧半透视躯体", "translucent skin, see-through abdomen showing internal womb", "trait_translucent"],
                [/虫族甲壳|昆虫外骨骼|chitinous exoskeleton/i, "甲壳", "glossy chitinous exoskeleton", "trait_chitin"],
                [/长出骨刺|外露骨刺|脊椎.*?骨刺|protruding bone spikes/i, "骨刺", "protruding bone spikes", "trait_bones"],
                [/头顶长出.*?角|额头.*?鬼角|赤角|魔角|龙角|oni horns|demon horns/i, "👹角饰", "horns, demon horns", "trait_onihorns"],
                [/周身鬼火|缭绕着鬼火|floating eerie ghost fire/i, "🔥鬼火", "floating eerie ghost fire, dark red flames", "trait_ghostfire"],
                [/长出利爪|漆黑鬼爪|sharp black claws/i, "🐾利爪", "sharp black claws, long monster fingernails", "trait_claws"],
                [/恶鬼尖牙|锯齿尖牙|满嘴利齿|三排.*?尖牙|sharp fangs, rows of sharp teeth/i, "🦷尖牙", "sharp fangs, rows of sharp teeth", "trait_fangs"],
                [/三十公分.*?长舌|猩红长舌|肉刺长舌|extremely long.*tongue/i, "👅长舌", "extremely long red tongue", "trait_longtongue"],
                [/分叉舌|分叉蛇信|forked.*tongue/i, "分叉舌", "long forked snake tongue", "trait_forkedtongue"],
                [/尾椎.*?(?:肉尾|骨尾)|倒刺.*?(?:肉尾|魔尾)|长出.*?恶魔尾|长出.*?桃心尾|long monster tail/i, "🦂异形尾", "long monster tail", "trait_monstertail"],
                [/溺水鬼|滴淌黑色咒水|dripping wet cursed body/i, "💧湿透咒水", "dripping wet body, wet hair sticking to skin", "trait_wetghost"],
                [/蛇类竖瞳|兽类竖瞳|冰冷竖瞳|slit pupils/i, "竖瞳", "slit pupils", "trait_slitpupils"]
            ];
            microRules.forEach(([reg, cn, en, tid]) => {
                if (reg.test(s)) { wildCn.add(cn); wildEn.add(en); wildIds.add(tid); }
            });

            return { wildCn: Array.from(wildCn), wildEn: Array.from(wildEn), wildIds: Array.from(wildIds), organProfile };
        }

        function detectProtagonistGender(u, v) {
            const idText = safeStr(v?.档案?.身份与背景) + " " + safeStr(v?.档案?.肉体外貌) + " " + safeStr(v?.档案?.锁定外貌DNA);
            const ctx = safeCtx();
            const firstMes = safeStr(ctx?.chat?.[0]?.mes || "");
            const recentMes = (ctx?.chat || []).slice(-3).map(m => safeStr(m?.mes)).join("\n");
            const allCheck = `${idText}\n${recentMes}`;

            if (/扶她|双性|futanari|既有.*?小穴.*?又有.*?肉棒|长出.*?肉棒.*?小穴/i.test(allCheck)) return "futanari";
            if (/变成.*?(?:魔物娘|女孩|少女|女人|女生|母狗|母猪|雌性|魅魔|女鬼|校花|萝莉|人妻)|化作.*?(?:女孩|少女|女鬼|魅魔|魔物娘)|女儿身|女大学生|女高中生|两个小穴|四个奶|双穴|四乳|子宫|卵巢|阴唇|花唇|蜜穴|小穴/i.test(allCheck)) {
                return "female";
            }
            if (/(?:男大学生|男高中生|少年|男人|男生|男性|男主|少爷|公子)/.test(idText || firstMes) && !/变成|化作|女体化|娘化|雌堕|小穴|乳房|奶子/.test(allCheck)) {
                return "male";
            }
            return "female";
        }

        function collectAllActiveButtonDescriptionsForAppearance(v) {
            if (!v || typeof v !== "object") return "";
            const chunks = [
                safeStr(v?.档案?.种族与体质),
                safeStr(v?.档案?.身份与背景),
                safeStr(v?.档案?.肉体外貌实况)
            ];
            return chunks.filter(Boolean).join("\n");
        }

        function filterProtagonistOnlySentences(rawStoryText, protagName, v) {
            const u = safeStr(protagName).trim();
            const otherRoles = Object.keys(v?.角色独立槽位 || {}).filter(n => n && n.length >= 2 && n !== u);
            const sents = safeStr(rawStoryText).split(/[。！？；\n\r]+/);
            return sents.filter(sent => {
                const s = sent.trim();
                if (!s) return false;
                if (otherRoles.length && otherRoles.some(o => s.includes(o)) && (!u || !s.includes(u))) return false;
                if (/(?:面前|迎面|远处|旁边|身后|钻出|扑来|走来|站着)(?:一只|一头|一名|一个|那只|那个)[^，]{0,12}(?:怪物|魔物|女鬼|厉鬼|怨灵|蜘蛛|触手怪|男人|大叔)/.test(s) && (!u || !s.includes(u))) return false;
                return true;
            }).join("。");
        }

        let _appearMemoCache = { sig: "", res: null };

        function extractTargetCurrentAppearance(u, v, extraCustomText = "") {
            const ctx = safeCtx();
            const chatArr = ctx?.chat || [];
            const chatLen = chatArr.length;
            const lastMesTail = safeStr(chatArr[chatLen - 1]?.mes || "").slice(-300);
            const lockedDnaNow = safeStr(v?.档案?.锁定外貌DNA);
            const memoSig = `${u}__${chatLen}__${extraCustomText}__${lockedDnaNow.slice(0, 80)}__${lastMesTail.length}`;
            if (!extraCustomText && _appearMemoCache.sig === memoSig && _appearMemoCache.res) {
                return _appearMemoCache.res;
            }

            const recentStory = chatArr.slice(-4).map(m => safeStr(m?.mes)
                .replace(/<think[\s\S]*?<\/think>|<think_nya>[\s\S]*?<\/think_nya>|<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                .replace(/```[\s\S]*?```/g, "")
            ).join("\n");

            const archiveOnlyText = collectAllActiveButtonDescriptionsForAppearance(v);
            const protagRecent = filterProtagonistOnlySentences(recentStory, u, v);

            const cleanText = stripFakeAccessoryAndMetaphorWords(`${archiveOnlyText}\n${protagRecent}\n${extraCustomText}`);
            const recentFocus = stripFakeAccessoryAndMetaphorWords(`${extraCustomText}\n${protagRecent}\n${archiveOnlyText}`);

            const gender = detectProtagonistGender(u, v);
            let primaryMorph = null;
            for (const item of OPEN_MORPH_DICTIONARY) {
                if (item.id === "monster_girl") continue;
                if (item.reg.test(recentFocus) || item.reg.test(cleanText)) {
                    primaryMorph = item;
                    break;
                }
            }

            const wildTraits = mineWildDynamicTraits(recentFocus + "\n" + cleanText);
            if (!primaryMorph && (wildTraits.organProfile.isAnyOrganMutated || OPEN_MORPH_DICTIONARY.find(x => x.id === "monster_girl")?.reg.test(recentFocus + "\n" + cleanText))) {
                primaryMorph = OPEN_MORPH_DICTIONARY.find(x => x.id === "monster_girl") || null;
            }

            let hairColorEn = "black hair";
            const hcRules = [
                [/银白发|银发|白发|雪白长发|银丝|silver hair|white hair/i, "silver hair, white hair"],
                [/金发|金色长发|黄发|金丝|blonde hair|golden hair/i, "blonde hair, golden hair"],
                [/粉发|粉色.*发|樱色.*发|pink hair/i, "pink hair"],
                [/紫发|紫色.*发|暗紫.*发|purple hair/i, "purple hair"],
                [/蓝发|蓝色.*发|冰蓝.*发|水蓝.*发|blue hair/i, "blue hair"],
                [/红发|赤发|酒红.*发|绯红.*发|red hair|crimson hair/i, "red hair, crimson hair"],
                [/绿发|翠绿.*发|青发|green hair/i, "green hair"],
                [/棕发|栗色.*发|茶色.*发|褐发|brown hair/i, "brown hair"],
                [/黑发|乌黑.*发|墨发|青丝|black hair/i, "black hair"]
            ];
            for (const [reg, en] of hcRules) {
                if (reg.test(recentFocus) || reg.test(cleanText)) { hairColorEn = en; break; }
            }

            let hairStyleEn = "long straight hair";
            const hsRules = [
                [/双马尾|twintails|twin tails/i, "twintails"],
                [/单马尾|高马尾|马尾辫|ponytail/i, "ponytail"],
                [/姬发式|公主切|hime cut/i, "hime cut, long straight hair"],
                [/丸子头|双丸子|包子头|盘发|hair bun/i, "hair bun"],
                [/麻花辫|双辫|辫子|braid/i, "braided hair"],
                [/短发|齐肩短发|波波头|学生头|short hair|bob cut/i, "short hair, bob cut"],
                [/卷发|大波浪|长卷发|微卷|wavy hair|curly hair/i, "long wavy hair"],
                [/长直发|黑长直|披肩长发|柔顺长发|long straight hair|long hair/i, "long straight hair"]
            ];
            for (const [reg, en] of hsRules) {
                if (reg.test(recentFocus) || reg.test(cleanText)) { hairStyleEn = en; break; }
            }

            let eyeColorEn = "black eyes";
            const ecRules = [
                [/红瞳|赤瞳|血瞳|猩红.*眼|红色.*眼|red eyes|crimson eyes/i, "red eyes, crimson eyes"],
                [/金瞳|黄瞳|琥珀.*瞳|金色.*眼|golden eyes|amber eyes/i, "golden eyes, amber eyes"],
                [/紫瞳|紫色.*眼|妖紫.*瞳|purple eyes|violet eyes/i, "purple eyes"],
                [/蓝瞳|冰蓝.*瞳|蔚蓝.*眼|blue eyes/i, "blue eyes"],
                [/绿瞳|翠绿.*瞳|碧眼|green eyes/i, "green eyes"],
                [/粉瞳|粉色.*眼|桃花瞳|pink eyes/i, "pink eyes"],
                [/棕瞳|茶色.*瞳|琥珀棕|brown eyes/i, "brown eyes"],
                [/黑瞳|乌黑.*瞳|漆黑.*眼|水润黑瞳|black eyes/i, "black eyes"]
            ];
            for (const [reg, en] of ecRules) {
                if (reg.test(recentFocus) || reg.test(cleanText)) { eyeColorEn = en; break; }
            }

            let bodyTypeEn = "slender girl body, medium breasts";
            if (gender === "male") {
                bodyTypeEn = "1boy, male focus, slender young man, flat male chest";
            } else if (/萝莉|娇小玲珑|幼小|平胸|贫乳|稚嫩娇躯|平板身材|一马平川|小巧乳鸽|petite|loli|flat chest|small breasts/i.test(recentFocus)) {
                bodyTypeEn = "petite loli body, small breasts, flat chest, slender narrow waist";
            } else if (/爆乳|豪乳|奶牛般.*巨乳|F罩杯|G罩杯|H罩杯|硕大无朋.*乳|huge breasts|gigantic breasts/i.test(recentFocus)) {
                bodyTypeEn = "voluptuous curvy body, huge breasts, narrow waist, wide plump hips";
            } else if (/巨乳|丰满|丰腴|D罩杯|E罩杯|傲人双峰|饱满胸乳|large breasts|voluptuous/i.test(recentFocus)) {
                bodyTypeEn = "curvy body, large breasts, slender waist, plump hips";
            }

            let skinEn = "pale white skin";
            if (/黑皮|小麦色.*肌|古铜色.*肌|褐色.*肌|dark skin|tan skin/i.test(recentFocus)) {
                skinEn = "dark skin, glossy tan skin";
            } else if (/粉肤|粉红.*魔肤|桃花肌|pink skin/i.test(recentFocus)) {
                skinEn = "pink skin, soft glossy skin";
            } else if (/蓝肤|冰蓝.*皮肤|青灰.*鬼肤|blue skin/i.test(recentFocus)) {
                skinEn = "pale blue skin";
            } else if (/绿肤|翠绿.*皮肤|green skin/i.test(recentFocus)) {
                skinEn = "green skin";
            } else if (primaryMorph && primaryMorph.id === "undead_ghost") {
                skinEn = "pale cold white skin";
            }

            const tagList = [];
            if (gender === "male") tagList.push("1boy, male focus");
            else if (gender === "futanari") tagList.push("1girl, futanari");
            else tagList.push("1girl, solo");

            if (primaryMorph) tagList.push(primaryMorph.en);
            if (wildTraits.wildEn.length > 0) {
                if (wildTraits.organProfile.breasts.count !== 2) {
                    bodyTypeEn = bodyTypeEn.replace(/,\s*(?:medium breasts|small breasts|flat chest|large breasts|huge breasts)/gi, "");
                }
                tagList.push(...wildTraits.wildEn);
            }

            tagList.push(hairColorEn, hairStyleEn, eyeColorEn, bodyTypeEn, skinEn);

            if (/红框.*眼镜|red-framed.*glasses/i.test(recentFocus)) {
                tagList.push("red-framed glasses");
            } else if (/戴着.*眼镜|黑框眼镜|金丝眼镜|镜片后|推了推眼镜|glasses/i.test(recentFocus) && !/太阳镜|墨镜|泳镜|护目镜/.test(recentFocus)) {
                tagList.push("glasses");
            }
            if (/泪痣|眼角.*小痣|mole under eye/i.test(recentFocus)) {
                tagList.push("mole under eye");
            }

            const finalTags = [...new Set(tagList.join(", ").split(",").map(s => s.trim()).filter(Boolean))].join(", ");
            // ★ 中文摘要 100% 由最终英文块 1:1 逆向翻译生成，确保中英文永远绝对对应！
            const finalCn = summarizeDnaTagsToChinese(finalTags);

            const resObj = {
                tags: finalTags,
                cnSummary: finalCn,
                primaryMorph,
                wildTraits,
                organProfile: wildTraits.organProfile,
                gender,
                lowerForm: primaryMorph ? primaryMorph.lower : "human_legs",
                skinType: primaryMorph ? primaryMorph.skin : "human"
            };
            if (!extraCustomText) {
                _appearMemoCache = { sig: memoSig, res: resObj };
            }
            return resObj;
        }

        function resolveCurrentMorphedArchiveAndState(targetName, chatArr) {
            const fullHistory = (chatArr || []).map(m => safeStr(m?.mes)).join("\n");
            const recentText = (chatArr || []).slice(-3).map(m => safeStr(m?.mes)).join("\n");
            let morphedAliasName = "";
            let matchedArchiveBlock = "";
            const archiveBlocks = [...fullHistory.matchAll(/###\s*【([^】]+)】[\s\S]*?(?=\*\*\*|---|###|<\/game>|$)/g)];
            if (archiveBlocks.length > 0) {
                const lastBlock = archiveBlocks[archiveBlocks.length - 1];
                matchedArchiveBlock = lastBlock[0];
                const titleInside = lastBlock[1];
                const nameMatch = titleInside.match(/([一-龥]{2,5})(?:的|·|档案|设定)/);
                if (nameMatch && isValidCharacterName(nameMatch[1])) {
                    morphedAliasName = nameMatch[1];
                }
            }
            const isCurrentlyRevertedToHuman = /(?:彻底解除|永久洗去|彻底褪去)(?:了)?(?:恶鬼|怪物|魔物)(?:真身|诅咒|血统)[^。！？；\n]{0,12}(?:恢复为|变回了)普通人类/i.test(recentText);
            return { morphedAliasName, matchedArchiveBlock, isCurrentlyRevertedToHuman };
        }

        const SPECIES_ID_TO_CN_BADGE = {
            "human": "👩普通人类",
            "monster_girl": "👾亚人/魔物娘",
            "undead_ghost": "👻鬼怪/女鬼",
            "succubus_demon": "😈魅魔(角/尾)",
            "lamia_snaketail": "🐍美女蛇(蛇尾)",
            "mermaid_fishtail": "🧜‍♀️美人鱼(鱼尾)",
            "insect_arachne": "🕷️虫族/蜘蛛娘",
            "slime_fluid": "🫧史莱姆/流体",
            "tentacle_morph": "🐙触手娘/章鱼娘",
            "eldritch_horror": "👁️克苏鲁/肉块怪",
            "cyber_doll": "🤖机械/关节人偶",
            "plant_alraune": "🌺花妖/藤蔓娘",
            "harpy_bird": "🦅哈比鸟娘",
            "centaur_horse": "🐎半人马娘",
            "livestock_pig": "🐷母猪/家畜形态",
            "dragongirl": "🐉龙娘(角/龙尾)",
            "catgirl": "🐱猫娘",
            "foxgirl": "🦊狐娘",
            "dogwolf_girl": "🐺犬/狼娘",
            "cowgirl": "🐄乳牛娘",
            "bunnygirl": "🐰兔耳娘",
            "elf": "🧝‍♀️精灵耳",
            "angel": "👼天使翼"
        };

        function getPrimarySpeciesCategoryId(tagStr, speciesSig = "") {
            const combined = `${safeStr(tagStr)} ${safeStr(speciesSig)}`;
            const low = combined.toLowerCase();
            const firstExplicitId = safeStr(speciesSig).split("|")[0].trim();
            if (firstExplicitId && SPECIES_ID_TO_CN_BADGE[firstExplicitId] && firstExplicitId !== "human") {
                return firstExplicitId;
            }
            if (/\beldritch abomination|flesh mound|shoggoth\b/.test(low)) return "eldritch_horror";
            if (/\bslime girl|translucent gelatinous body\b/.test(low)) return "slime_fluid";
            if (/\bcecaelia|tentacle girl|octopus girl|tentacles instead of legs\b/.test(low)) return "tentacle_morph";
            if (/\blamia|snake girl|snake tail\b/.test(low)) return "lamia_snaketail";
            if (/\bmermaid|siren|fish tail\b/.test(low)) return "mermaid_fishtail";
            if (/\barachne|spider girl|insectoid\b/.test(low)) return "insect_arachne";
            if (/\bcyborg|ball-jointed doll|mechanical doll\b/.test(low)) return "cyber_doll";
            if (/\balraune|plant monster girl|plant girl\b/.test(low)) return "plant_alraune";
            if (/\bharpy|bird girl|bird talons\b/.test(low)) return "harpy_bird";
            if (/\bcentaur|equine horse\b/.test(low)) return "centaur_horse";
            if (/\bghost girl|supernatural apparition|yurei|oni girl|undead girl\b/.test(low)) return "undead_ghost";
            if (/\banthropomorphic pig girl|pig snout|cloven hooves\b/.test(low)) return "livestock_pig";
            if (/\bsuccubus|demon horns|succubus tail|demon girl\b/.test(low)) return "succubus_demon";
            if (/\bdragon girl|dragon horns|dragon tail\b/.test(low)) return "dragongirl";
            if (/\bcat ears|cat tail|cat girl|nekomimi\b/.test(low)) return "catgirl";
            if (/\bfox ears|fox tail|fox girl|kitsune\b/.test(low)) return "foxgirl";
            if (/\bdog ears|wolf tail|wolf girl|dog girl\b/.test(low)) return "dogwolf_girl";
            if (/\bcow girl|cow ears|cow horns\b/.test(low)) return "cowgirl";
            if (/\brabbit ears|bunny tail|rabbit girl\b/.test(low)) return "bunnygirl";
            if (/\bpointy elf ears|elf ears|elf girl\b/.test(low)) return "elf";
            if (/\bhalo, feathered wings|angel girl\b/.test(low)) return "angel";
            const orgProf = parseDynamicOrganMutations(combined);
            if (orgProf.isAnyOrganMutated || /\b(?:monster girl|demi-human|monster_girl)\b/i.test(low)) {
                return "monster_girl";
            }
            return "human";
        }

        // ★ 终极重构：中文摘要 100% 严格只从英文块 (tagStr) 1:1 逆向直译生成！绝不再把旧的中文缓存混进来导致中英文对不上！
        function summarizeDnaTagsToChinese(tagStr, _ignoredOldCn = "", savedSpeciesSig = "") {
            const pureTags = safeStr(tagStr).trim();
            if (!pureTags) return "👩普通人类 · 默认形象";
            const sLow = pureTags.toLowerCase();
            const parts = [];

            if (/\b(?:1boy|male focus|flat male chest)\b/i.test(sLow) && !/\b1girl\b/i.test(sLow)) parts.push("♂️男性");
            else if (/\bfutanari\b/i.test(sLow)) parts.push("⚧️扶她双性");

            const primarySpId = getPrimarySpeciesCategoryId(pureTags, savedSpeciesSig);
            const spBadge = SPECIES_ID_TO_CN_BADGE[primarySpId] || "👩普通人类";
            parts.push(spBadge);

            const orgProf = parseDynamicOrganMutations(pureTags);
            if (orgProf.eyes.count !== 2) parts.push(orgProf.eyes.cn);
            if (orgProf.eyes.bodyEyes) parts.push("👁️躯体多眼");
            if (orgProf.breasts.count !== 2) parts.push(orgProf.breasts.cn);
            if (orgProf.pussies.count !== 1) parts.push(orgProf.pussies.cn);
            if (orgProf.pussies.penises >= 2) parts.push(`🍆${orgProf.pussies.penises}根肉棒`);
            else if (orgProf.pussies.penises === 1) parts.push("🍆扶她肉棒");
            if (orgProf.anuses.count !== 1) parts.push(orgProf.anuses.cn);
            if (orgProf.mouths.bellyMouth) parts.push("👄腹口");
            if (orgProf.mouths.count !== 1) parts.push(`👄${orgProf.mouths.count}张嘴`);
            if (orgProf.arms.count > 2) parts.push(`💪${orgProf.arms.count}条手臂`);
            else if (orgProf.arms.count === 0) parts.push("🧎‍♀️无四肢");

            if (/\bhorns|demon horns|oni horns\b/.test(sLow) && primarySpId !== "succubus_demon" && primarySpId !== "dragongirl" && primarySpId !== "cowgirl") parts.push("👹角饰");
            if (/\bsharp fangs|rows of sharp teeth\b/.test(sLow)) parts.push("🦷尖牙");
            if (/\bextremely long.*tongue\b/.test(sLow)) parts.push("👅长舌");
            else if (/\bforked.*tongue\b/.test(sLow)) parts.push("👅分叉舌");
            if (/\bsee-through abdomen\b/.test(sLow)) parts.push("🫧半透视肚皮");

            // 按英文块里的真实发色词先后顺序匹配（解决永远先命中 black hair 的问题）
            const hairColorMap = [
                [/\b(?:silver|white)\s+hair\b/, "银白发"],
                [/\b(?:blonde|golden|yellow)\s+hair\b/, "金发"],
                [/\bpink\s+hair\b/, "粉发"],
                [/\b(?:purple|violet)\s+hair\b/, "紫发"],
                [/\bblue\s+hair\b/, "蓝发"],
                [/\b(?:red|crimson)\s+hair\b/, "红发"],
                [/\bgreen\s+hair\b/, "绿发"],
                [/\bbrown\s+hair\b/, "棕发"],
                [/\bgrey\s+hair\b/, "灰发"],
                [/\bblack\s+hair\b/, "黑发"]
            ];
            for (const [reg, cn] of hairColorMap) {
                if (reg.test(sLow)) { parts.push(cn); break; }
            }

            if (/\btwintails|twin tails\b/.test(sLow)) parts.push("双马尾");
            else if (/\bponytail\b/.test(sLow)) parts.push("单马尾");
            else if (/\bhime cut\b/.test(sLow)) parts.push("姬发式");
            else if (/\bhair bun\b/.test(sLow)) parts.push("丸子头");
            else if (/\bbraid|braided hair\b/.test(sLow)) parts.push("麻花辫");
            else if (/\bshort hair|bob cut\b/.test(sLow)) parts.push("短发");
            else if (/\bwavy hair|curly hair\b/.test(sLow)) parts.push("长卷发");
            else if (/\blong straight hair|long hair\b/.test(sLow)) parts.push("长直发");

            const eyeColorMap = [
                [/\b(?:red|crimson)\s+eyes\b/, "红瞳"],
                [/\b(?:golden|yellow|amber)\s+eyes\b/, "金瞳"],
                [/\b(?:purple|violet)\s+eyes\b/, "紫瞳"],
                [/\bblue\s+eyes\b/, "蓝瞳"],
                [/\bgreen\s+eyes\b/, "绿瞳"],
                [/\bpink\s+eyes\b/, "粉瞳"],
                [/\bbrown\s+eyes\b/, "棕瞳"],
                [/\bblack\s+eyes\b/, "黑瞳"]
            ];
            for (const [reg, cn] of eyeColorMap) {
                if (reg.test(sLow)) { parts.push(cn); break; }
            }

            if (/\bred-framed.*glasses\b/.test(sLow)) parts.push("👓红框眼镜");
            else if (/\bglasses|eyewear\b/.test(sLow)) parts.push("👓眼镜");

            if (/\bhuge\s+breasts|gigantic\s+breasts\b/.test(sLow)) parts.push("爆乳丰满");
            else if (/\blarge\s+breasts|voluptuous\b/.test(sLow)) parts.push("巨乳丰满");
            else if (/\bpetite|small\s+breasts|flat\s+chest|loli\b/.test(sLow)) parts.push("娇小萝莉");
            else parts.push("少女匀称");

            if (/\bdark\s+skin|tan\s+skin|tan\b/.test(sLow)) parts.push("小麦/黑皮");
            else if (/\bpink\s+skin\b/.test(sLow)) parts.push("粉嫩魔肤");
            else if (/\bblue\s+skin\b/.test(sLow)) parts.push("冰蓝肤色");
            else if (/\bgreen\s+skin\b/.test(sLow)) parts.push("翠绿魔肤");
            else parts.push("白皙肌肤");

            return [...new Set(parts)].join(" · ");
        }

        function getLockedAppearanceTags(u, v) {
            if (v?.档案?.锁定外貌DNA && safeStr(v.档案.锁定外貌DNA).trim()) {
                let locked = safeStr(v.档案.锁定外貌DNA).trim();
                // 如果不是用户手动点击【🔒锁定自定义】或副API刚锁的，自动用严苛解析器校验洗掉旧缓存里误染的魔物娘词
                if (!v.档案._userManualCustomDnaLocked && !v.档案._subApiVerifiedClean) {
                    const autoCheck = extractTargetCurrentAppearance(u, v);
                    if (!autoCheck.organProfile.isAnyOrganMutated && !autoCheck.primaryMorph) {
                        locked = locked
                            .replace(/\d+(?:\.\d+)?::[^:]*?(?:eyes|breasts|pussy|vaginas|monster girl|demi-human)[^:]*?::\s*,?\s*/gi, "")
                            .replace(/\(?\b(?:four eyes|three eyes|extra eyes on face|four breasts|three breasts|six breasts|double pussy|two vaginas|monster girl|demi-human)\b(?::\d+(?:\.\d+)?)?\)?\s*,?\s*/gi, "")
                            .replace(/,\s*,+/g, ", ").replace(/^,\s*|,\s*$/g, "").trim();
                    }
                }
                v.档案.锁定外貌DNA = locked;
                // ★ 100% 只从 locked 英文块直接生成中文摘要，彻底杜绝中英文不一致！
                v.档案.当前提取形象摘要 = summarizeDnaTagsToChinese(locked);
                v.档案.副API中文形象摘要 = v.档案.当前提取形象摘要;
                userSettings.lockedAppearanceTags = locked;
                return locked;
            }
            const extracted = extractTargetCurrentAppearance(u, v);
            if (v && v.档案) {
                v.档案.锁定外貌DNA = extracted.tags;
                v.档案.当前提取形象摘要 = summarizeDnaTagsToChinese(extracted.tags);
                v.档案.副API中文形象摘要 = v.档案.当前提取形象摘要;
            }
            userSettings.lockedAppearanceTags = extracted.tags;
            return extracted.tags;
        }

        function restoreCorruptedPoolImagesFromHistory(forceCleanMultiOrgans = false) {
            if (!Array.isArray(userSettings.reusableImgPool)) return 0;
            let restoredCount = 0;
            userSettings.reusableImgPool.forEach(p => {
                if (!p) return;
                if (p.goldenSnap && typeof p.goldenSnap === "object") {
                    Object.assign(p, JSON.parse(JSON.stringify(p.goldenSnap)));
                    restoredCount++;
                    return;
                }
                if (p.editKey === "子宫实况" || p.editKey === "排卵周期" || p.editKey === "受精断面") {
                    p.universalMode = "all";
                    p.speciesSig = "human";
                    p.fullDna = "pale white skin, internal organ";
                    p.dna = "pale white skin";
                    p.skinDna = "pale white skin";
                    p.partScopeSig = "womb_universal_all";
                    restoredCount++;
                } else if (forceCleanMultiOrgans && /four eyes|four breasts|double pussy|monster_girl|monster girl/i.test(`${p.fullDna} ${p.speciesSig}`)) {
                    let cleaned = safeStr(p.fullDna)
                        .replace(/\d+(?:\.\d+)?::[^:]*?(?:four eyes|extra eyes|two pairs of eyes|four breasts|two pairs of breasts|double pussy|two vaginas|monster girl|demi-human)[^:]*?::\s*,?\s*/gi, "")
                        .replace(/\(?\b(?:four eyes|two pairs of eyes on face|extra eyes on face|four breasts|two pairs of breasts|4 breasts|double pussy|two vaginas|monster girl|demi-human)\b(?::\d+(?:\.\d+)?)?\)?\s*,?\s*/gi, "")
                        .replace(/,\s*,+/g, ", ").replace(/^,\s*|,\s*$/g, "").trim();
                    if (!cleaned) cleaned = "1girl, solo, black hair, long straight hair, black eyes, slender girl body, medium breasts, pale white skin";
                    p.fullDna = cleaned;
                    p.dna = getHeadOnlyDnaTags(cleaned).slice(0, 80);
                    p.skinDna = getSkinOnlyDnaTags(cleaned).slice(0, 220);
                    p.speciesSig = getSpeciesSignatureFromDna(cleaned);
                    p.partScopeSig = getPartAnatomySignature(p.editKey, cleaned, p.wearSig || "");
                    restoredCount++;
                }
            });
            if (restoredCount > 0) {
                saveSettings();
                latestStatus = getFallbackData();
            }
            return restoredCount;
        }

        function rescueAndRebindPoolImagesToCurrentProtag() {
            return 0;
        }

        let _isAutoSubApiExtractingDna = false;
        async function aiLockAppearanceByChinese(chineseInput, isAutoExtractBtn = false, isSilentOnOpen = false) {
            if (_isAutoSubApiExtractingDna) return userSettings.lockedAppearanceTags || "";
            _isAutoSubApiExtractingDna = true;
            const lockedChatKeyAtReqStart = getChatStoreKey();
            try {
                if (isAutoExtractBtn && curVars?.档案) {
                    curVars.档案._userManualCustomDnaLocked = false;
                    curVars.档案._subApiVerifiedClean = false;
                    curVars.档案.手动锁死外貌Flag = false;
                    curVars.档案.锁定外貌DNA = "";
                    curVars.档案.副API中文形象摘要 = "";
                    curVars.档案.当前提取形象摘要 = "";
                }

                let u = detectProtagonistName(curVars);
                const ctx = safeCtx();
                const rawInput = safeStr(chineseInput).trim();
                const isOldEnglishTagsOnly = Boolean(rawInput) && /^[a-zA-Z0-9,\s_:()-]+$/.test(rawInput);

                _appearMemoCache = { sig: "", res: null };
                const userCustomHint = isAutoExtractBtn ? "" : (isOldEnglishTagsOnly ? "" : rawInput);
                const autoObj = extractTargetCurrentAppearance(u, curVars, userCustomHint);
                let finalTags = autoObj.tags;

                if (!isAutoExtractBtn && rawInput) {
                    if (isOldEnglishTagsOnly) {
                        finalTags = rawInput;
                    } else {
                        const customExtracted = extractTargetCurrentAppearance(u, curVars, rawInput + " " + rawInput);
                        finalTags = customExtracted.tags;
                    }
                }

                if (userSettings.apiUrl && userSettings.apiKey && (isAutoExtractBtn || isSilentOnOpen || !isOldEnglishTagsOnly)) {
                    try {
                        const firstChat = (ctx?.chat || []).slice(0, 2).map(m => safeStr(m?.mes)
                            .replace(/<think[\s\S]*?<\/think>|<think_nya>[\s\S]*?<\/think_nya>|<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                        ).join("\n").slice(0, 1400);
                        const recentChat = (ctx?.chat || []).slice(-3).map(m => safeStr(m?.mes)
                            .replace(/<think[\s\S]*?<\/think>|<think_nya>[\s\S]*?<\/think_nya>|<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                        ).join("\n").slice(-1800);

                        if (!isSilentOnOpen) {
                            showToast(`🤖 正在通过副 API 识别正文主角真名与真实外貌...`, "info", 3000);
                        }
                        const { reply } = await callSubApiRaw(
                            `你是一个严谨的小说主角外貌提取器。请仔细阅读小说正文，找出故事里真正的主角，并实事求是地提取她的英文Danbooru外貌Tag。
严格只输出纯 JSON 对象，格式如下：
{
  "protagName": "正文主角的真实名字（2~6个字）",
  "isNormalHuman": true,
  "enTags": "对应的英文Danbooru绘画Tag，必须包含：性别(1girl/1boy)、发色(如black hair/brown hair/blonde hair/silver hair)、发型(如long straight hair/short hair/twintails/ponytail)、瞳色(如black eyes/blue eyes/red eyes/brown eyes)、身材胸围(如slender girl body, medium breasts / petite loli body, flat chest / voluptuous body, huge breasts)、肤色(如pale white skin / dark skin)"
}
🚨【铁律】：
1. 如果主角是普通人类（没有变身成魔物娘/女鬼/魅魔/兽娘，也没有长出多只眼睛、多个乳房或两个小穴），"isNormalHuman" 必须填 true，且 "enTags" 里绝对禁止出现 monster girl、demi-human、four eyes、four breasts、double pussy 等任何魔物或多器官词汇！
2. 只有当小说正文中明确写出主角是某种非人种族（如魔物娘写 monster girl，女鬼写 ghost girl，魅魔写 succubus, demon horns, succubus tail）或明确长了多个器官（4只眼写 four eyes, extra eyes on face；4个奶写 four breasts；2个小穴写 double pussy）时，"isNormalHuman" 才填 false 并写入对应Tag！`,
                            `当前候选名: ${u}\n用户补充提示: ${userCustomHint || "无"}\n开局设定:\n${firstChat}\n最新正文:\n${recentChat}`
                        );

                        if (getChatStoreKey() !== lockedChatKeyAtReqStart) return "";

                        const parsed = repairAndParseJson(reply);
                        if (parsed && typeof parsed === "object") {
                            if (parsed.protagName && isValidCharacterName(parsed.protagName)) {
                                u = safeStr(parsed.protagName).trim();
                                curVars.档案 = curVars.档案 || {};
                                curVars.档案.手动锁定真名 = u;
                                curVars.档案.当前认知名字 = u;
                            }
                            if (parsed.enTags && safeStr(parsed.enTags).length > 5) {
                                let apiEn = safeStr(parsed.enTags).replace(/[\n\r"'`。！]/g, "").trim();
                                if (parsed.isNormalHuman === true && !userCustomHint) {
                                    // 副API明确判定为普通人类：彻底剥离任何可能混入的魔物娘或多器官词，且绝不再把本地正则的 localMorphEn 硬塞进去！
                                    apiEn = apiEn.replace(/\b(?:monster girl|demi-human|ghost girl|supernatural apparition|three|four|five|six|eight|multiple|extra|double)\s*(?:eyes|breasts|pussy|pussies|vaginas|vulvas|anuses|assholes|arms|mouths)?\b\s*,?\s*/gi, "");
                                    finalTags = apiEn;
                                } else {
                                    finalTags = apiEn;
                                }
                                if (curVars?.档案) curVars.档案._subApiVerifiedClean = true;
                            }
                        }
                    } catch (e) {
                        console.warn("[状态栏1.0] 副API外貌识别异常，使用本地严苛引擎结果:", e);
                    }
                }

                if (getChatStoreKey() !== lockedChatKeyAtReqStart) return "";

                // 只有当玩家手填了自定义提示词，或副API未判定为普通人类且本地严苛语法锁确实检测到了明确的多器官句式时，才补充器官权重Tag
                if (!curVars?.档案?._subApiVerifiedClean || userCustomHint) {
                    const strictOrganSource = userCustomHint ? `${userCustomHint} ${finalTags}` : finalTags;
                    const finalOrganProf = parseDynamicOrganMutations(strictOrganSource);
                    if (finalOrganProf.eyes.count !== 2 && finalOrganProf.eyes.enPos) {
                        finalTags = finalTags.replace(/\b(?:four eyes|three eyes|two pairs of eyes on face|extra eyes on face)\b\s*,?\s*/gi, "") + ", " + naiWeightToComfyWeight(finalOrganProf.eyes.enPos);
                    }
                    if (finalOrganProf.breasts.count !== 2 && finalOrganProf.breasts.enPos) {
                        finalTags = finalTags.replace(/\b(?:flat chest|small breasts|medium breasts|large breasts|huge breasts|two pairs of breasts|4 breasts|four breasts|three breasts|six breasts|multiple breasts)\b\s*,?\s*/gi, "") + ", " + naiWeightToComfyWeight(finalOrganProf.breasts.enPos);
                    }
                    if (finalOrganProf.pussies.count !== 1 && finalOrganProf.pussies.enPos) {
                        finalTags = finalTags.replace(/\b(?:two vaginas|extra pussy|double pussy|multiple pussies)\b\s*,?\s*/gi, "") + ", " + naiWeightToComfyWeight(finalOrganProf.pussies.enPos);
                    }
                    if (finalOrganProf.anuses.count !== 1 && finalOrganProf.anuses.enPos) {
                        finalTags += ", " + naiWeightToComfyWeight(finalOrganProf.anuses.enPos);
                    }
                }

                finalTags = [...new Set(finalTags.split(",").map(s => s.trim()).filter(Boolean))].join(", ");
                // ★ 100% 只从最终的 finalTags 英文块逆向生成中文摘要，保证中英文一个字都不差！
                const cnSum = summarizeDnaTagsToChinese(finalTags);

                curVars.档案 = curVars.档案 || {};
                curVars.档案.锁定外貌DNA = finalTags;
                curVars.档案.副API中文形象摘要 = cnSum;
                curVars.档案.当前提取形象摘要 = cnSum;
                curVars.档案._dnaLockedAtFloor = safeCtx()?.chat?.length || 0;
                curVars.档案._userManualCustomDnaLocked = Boolean(!isAutoExtractBtn && rawInput);
                curVars.档案.手动锁死外貌Flag = true;
                userSettings.lockedAppearanceTags = finalTags;

                _dynCtxCache = { sig: "", res: null };
                _appearMemoCache = { sig: "", res: null };
                if (curVars.按钮详情 && typeof curVars.按钮详情 === "object") {
                    Object.keys(curVars.按钮详情).forEach(k => {
                        if (userSettings.pinnedItems?.[k]) return;
                        delete curVars.按钮详情[k].desc;
                        delete curVars.按钮详情[k].thought;
                        if (!k.startsWith("穿搭_")) delete curVars.按钮详情[k].stage;
                    });
                }

                saveChatCache(curVars);
                saveSettings();
                latestStatus = getFallbackData();
                renderBody();

                const sumTxtEl = document.getElementById("st-cfg-dna-summary-txt");
                if (sumTxtEl) sumTxtEl.textContent = cnSum;
                const dnaInpEl = document.getElementById("st-cfg-dna-inp");
                if (dnaInpEl) dnaInpEl.value = finalTags;
                const topPillEl = document.getElementById("st-top-dna-quick-pill");
                if (topPillEl) topPillEl.textContent = `🧬 ${cnSum}`;

                if (!isSilentOnOpen) {
                    showToast(`✅ 已识别主角【${u}】当前形象：${cnSum}`, "success", 3800);
                }
                return finalTags;
            } finally {
                _isAutoSubApiExtractingDna = false;
            }
        }

        function getHeadOnlyDnaTags(fullDna) {
            const parts = safeStr(fullDna).replace(/\d+(?:\.\d+)?::/g, "").replace(/::/g, "").split(",").map(s => s.trim()).filter(Boolean);
            const headParts = parts.filter(p => /hair|twintails|ponytail|braid|bangs|bun|hime cut|eyes|eye|pupil|mole under eye|glasses|ear|horn|halo|slime|translucent|eldritch|chitin|cyberborg|pale white skin|fair skin|pale skin|dark skin|pink skin|blue skin|green skin|pig snout|fangs|sharp teeth|long.*tongue|ghost girl|supernatural|succubus|monster girl/i.test(p) && !/breasts|pussy|pussies|vagina|vaginas|anus|asshole|waist|hips|petite|lolita|dress|skirt|thigh|stocking|instead of legs|on body/i.test(p));
            return headParts.length ? headParts.join(", ") : "black hair, long hair, pale white skin";
        }    

        const FEATURE_DICT = {
            heightTiers: [
                { id: "loli_tiny", label: "娇小萝莉(148cm-)", enTags: "petite loli body, very short stature, childlike small frame", rx: /1[234]\d\s*(?:cm|厘米|公分)|一米[二三四]|萝莉|幼女|幼小|幼态|娇小玲珑|小巧玲珑|稚嫩娇小|矮小|小短腿|petite\s*loli|very\s*short|childlike/i },
                { id: "short_petite", label: "娇小少女(148~156cm)", enTags: "petite slender girl, short stature, delicate small frame", rx: /15[0-6]\s*(?:cm|厘米|公分)|一米五[零一二三四五六]?|娇小|纤巧|小只|矮个|petite\s*slender|short\s*stature/i },
                { id: "medium_standard", label: "匀称少女(157~165cm)", enTags: "slender girl body, average height, balanced proportions", rx: /15[789]\s*(?:cm|厘米|公分)|16[0-5]\s*(?:cm|厘米|公分)|一米六[零一二三四五]?|匀称|标准身材|中等身高|苗条|纤细|slender\s*girl\s*body|average\s*height/i },
                { id: "tall_slender", label: "高挑修长(166cm+)", enTags: "tall slender female, long legs, model proportions, tall stature", rx: /16[6-9]\s*(?:cm|厘米|公分)|17\d\s*(?:cm|厘米|公分)|18\d\s*(?:cm|厘米|公分)|一米六[六七八九]|一米七|一米八|高挑|修长|大长腿|高个|tall\s*slender|long\s*legs|tall\s*stature/i },
                { id: "tall_voluptuous", label: "丰满御姐/熟女", enTags: "tall voluptuous mature female body, wide hips, thick thighs, curvy figure", rx: /熟女|御姐|丰腴|肉感|前凸后翘|肥美|珠圆玉润|母畜体型|人妻|voluptuous\s*mature|curvy\s*figure|thick\s*thighs|wide\s*hips/i }
            ],
            bustTiers: [
                { id: "flat", label: "平胸/贫乳(A-)", enTags: "flat chest, very small breasts, petite chest", rx: /平胸|贫乳|飞机场|一马平川|平板身材|还没发育|稚嫩平胸|A罩杯|A杯|flat\s*chest/i },
                { id: "small", label: "微乳/小胸(A~B)", enTags: "small breasts, perky small chest, modest breasts", rx: /小胸|微乳|小巧乳鸽|小巧玲珑的胸|B罩杯|B杯|青涩双乳|small\s*breasts/i },
                { id: "medium", label: "匀称中乳(C~D)", enTags: "medium breasts, shapely breasts, perky breasts", rx: /C罩杯|C杯|D罩杯|D杯|匀称双乳|饱满酥胸|挺拔双峰|medium\s*breasts/i },
                { id: "large", label: "巨乳/丰满(E~F)", enTags: "large breasts, full voluptuous breasts, heavy cleavage", rx: /巨乳|大胸|丰满双乳|硕大乳房|傲人双峰|波涛汹涌|E罩杯|E杯|F罩杯|F杯|large\s*breasts/i },
                { id: "huge", label: "爆乳/超乳(G+)", enTags: "huge breasts, gigantic breasts, massive tits, overflowing cleavage", rx: /爆乳|超乳|豪乳|奶牛|硕大无朋|坠手巨乳|G罩杯|G杯|H罩杯|H杯|huge\s*breasts|gigantic\s*breasts/i }
            ],
            hairColors: [
                { id: "black", label: "黑发", enTags: "black hair", rx: /黑发|乌发|墨发|乌黑|黑长直|青丝|black\s*hair/i },
                { id: "silver", label: "白发/银发", enTags: "silver hair, white hair", rx: /白发|银发|银白|雪白长发|雪发|霜发|银丝|white\s*hair|silver\s*hair/i },
                { id: "blonde", label: "金发/黄发", enTags: "blonde hair, golden hair", rx: /金发|金色|灿金|浅金|黄发|亚麻金|blonde\s*hair|golden\s*hair|yellow\s*hair/i },
                { id: "pink", label: "粉发", enTags: "pink hair", rx: /粉发|粉色.*发|樱发|粉红发|桃色.*发|pink\s*hair/i },
                { id: "brown", label: "棕发/栗发", enTags: "brown hair", rx: /棕发|栗发|茶发|褐色.*发|亚麻色|咖啡色.*发|brown\s*hair/i },
                { id: "blue", label: "蓝发", enTags: "blue hair", rx: /蓝发|水蓝.*发|冰蓝.*发|深蓝.*发|蔚蓝.*发|青发|blue\s*hair|cyan\s*hair|aqua\s*hair/i },
                { id: "red", label: "红发/赤发", enTags: "red hair, crimson hair", rx: /红发|赤发|酒红.*发|绯红.*发|火红.*发|橘红.*发|red\s*hair|crimson\s*hair/i },
                { id: "purple", label: "紫发", enTags: "purple hair", rx: /紫发|紫罗兰.*发|淡紫.*发|深紫.*发|薰衣草.*发|purple\s*hair|violet\s*hair/i },
                { id: "green", label: "绿发", enTags: "green hair", rx: /绿发|翠绿.*发|薄荷绿.*发|浅绿.*发|green\s*hair/i },
                { id: "grey", label: "灰发", enTags: "grey hair", rx: /灰发|银灰.*发|grey\s*hair|gray\s*hair/i },
                { id: "multicolor", label: "挑染/双色发/渐变发", enTags: "multicolored hair, streaked hair, gradient hair", rx: /挑染|渐变发|双色发|彩虹发|multicolored\s*hair|streaked\s*hair/i }
            ],
            hairStyles: [
                { id: "long_straight", label: "长直发", enTags: "long straight hair", rx: /长直发|黑长直|白长直|垂腰长发|顺直长发|披肩长发|直发|long\s*straight\s*hair/i },
                { id: "twintails", label: "双马尾", enTags: "twintails, two side up", rx: /双马尾|对称马尾|两束马尾|twintails|twin\s*tails/i },
                { id: "ponytail", label: "单马尾/高马尾", enTags: "ponytail, high ponytail", rx: /高马尾|单马尾|马尾辫|扎着马尾|侧马尾|低马尾|ponytail/i },
                { id: "hime_cut", label: "姬发式/公主切", enTags: "hime cut, blunt bangs, long straight hair", rx: /姬发|公主切|齐刘海长发|hime\s*cut/i },
                { id: "long_wavy", label: "长卷发/大波浪", enTags: "long wavy hair, curly hair", rx: /长卷发|大波浪|卷发|微卷长发|波浪长发|钻头卷|wavy\s*hair|curly\s*hair|drill\s*hair/i },
                { id: "short_bob", label: "短发/波波头/狼尾", enTags: "short hair, bob cut", rx: /短发|齐肩短发|波波头|齐耳短发|学生头|狼尾|假小子短发|short\s*hair|bob\s*cut/i },
                { id: "braid", label: "麻花辫/编发", enTags: "braided hair, twin braids", rx: /麻花辫|双辫|单辫|编发|辫子|盘辫|braid/i },
                { id: "bun", label: "丸子头/发髻/盘发", enTags: "hair bun, double buns", rx: /丸子头|双丸子|包子头|发髻|盘发|团子头|hair\s*bun|double\s*buns/i },
                { id: "disheveled", label: "凌乱披发/湿发", enTags: "messy hair, wet hair, disheveled hair", rx: /发乱如麻|凌乱.*发|汗湿.*发|湿发|messy\s*hair|wet\s*hair/i }
            ],
            clothingCats: [
                { id: "nun_habit", label: "修女服/头纱", enTags: "nun habit, nun veil, black religious robe, cross necklace", rx: /修女|修女服|修女袍|头纱|修道院|nun\s*habit|nun\s*veil/i },
                { id: "miko_shrine", label: "巫女服/绯袴", enTags: "miko attire, white kosode, red hakama skirt", rx: /巫女|巫女服|绯袴|神官服|miko|hakama/i },
                { id: "nurse_uniform", label: "护士服/白大褂", enTags: "nurse uniform, nurse cap, white medical dress, lab coat", rx: /护士|护士服|护士装|护士帽|白大褂|医生袍|nurse|lab\s*coat/i },
                { id: "ol_suit", label: "OL职业装/西装包臀裙", enTags: "office lady suit, formal blazer, tight pencil skirt, white button shirt", rx: /OL|职业装|西装|西服|包臀裙|一步裙|铅笔裙|秘书装|教师服|office\s*lady|pencil\s*skirt|blazer/i },
                { id: "school_jk", label: "水手服/JK校服", enTags: "school uniform, serafuku, sailor collar, pleated skirt", rx: /水手服|校服|JK|学生制服|百褶短裙|百褶裙|学院服|serafuku|school\s*uniform|sailor/i },
                { id: "gym_buruma", label: "体操服/运动短裤/瑜伽服", enTags: "gym uniform, athletic buruma bloomers, sports bra, yoga pants", rx: /体操服|ブルマ|布鲁玛|运动服|田径服|瑜伽裤|瑜伽服|运动背心|运动短裤|gym\s*uniform|bloomers|buruma|yoga\s*pants|sports\s*bra/i },
                { id: "shirt_blouse", label: "衬衫/白衬衣/男友衬衫", enTags: "collared shirt, oversized white dress shirt, blouse", rx: /衬衫|衬衣|白衬衫|宽大衬衫|男友衬衫|collared\s*shirt|blouse|dress\s*shirt/i },
                { id: "hoodie_casual", label: "卫衣/T恤/日常便服", enTags: "hoodie, oversized t-shirt, casual wear", rx: /卫衣|连帽衫|T恤|短袖|小背心|吊带衫|休闲装|便服|外衫|hoodie|t-shirt|tank\s*top|camisole/i },
                { id: "sweater_knit", label: "毛衣/针织衫/杀处毛衣", enTags: "ribbed knit sweater, turtleneck sweater, virgin killer sweater", rx: /毛衣|针织衫|高领毛衣|开背毛衣|毛线衣|露背毛衣|sweater|knit/i },
                { id: "dress_gown", label: "连衣裙/长裙/晚礼服/婚纱", enTags: "one-piece dress, long flowing dress, evening gown, wedding dress", rx: /连衣裙|长裙|洋装|礼服|晚礼服|婚纱|公主裙|吊带裙|百褶长裙|纱裙|雪纺裙|one-piece\s*dress|long\s*skirt|sundress|gown|wedding\s*dress/i },
                { id: "gothic_maid", label: "哥特萝莉/女仆装", enTags: "gothic lolita frilly dress, maid apron, maid headdress", rx: /哥特|洛丽塔|蓬蓬裙|女仆|女仆装|女仆裙|黑蕾丝.*裙|gothic|lolita|maid/i },
                { id: "hanfu_qipao", label: "古风汉服/仙裙/旗袍/和服", enTags: "traditional hanfu, cheongsam qipao, kimono, silk dudou", rx: /汉服|古装|古风|仙裙|襦裙|道袍|袈裟|旗袍|和服|浴衣|振袖|肚兜|罗裙|舞娘服|hanfu|qipao|cheongsam|kimono|yukata|dudou/i },
                { id: "armor_fantasy", label: "骑士铠甲/比基尼铠甲/战斗服", enTags: "knight armor, bikini armor, fantasy breastplate, plugsuit", rx: /铠甲|盔甲|胸甲|战甲|骑士服|比基尼铠甲|战斗服|机甲|紧身作战服|armor|breastplate|plugsuit/i },
                { id: "nightgown_bath", label: "睡裙/薄纱睡衣/浴袍/围浴巾", enTags: "see-through sheer lace nightgown, negligee, bathrobe, bath towel", rx: /睡裙|睡衣|吊带睡裙|薄纱睡衣|薄纱吊带|浴袍|浴巾|居家服|nightgown|negligee|pajamas|bath\s*towel/i },
                { id: "swimsuit_bunny", label: "泳衣/死库水/比基尼/兔女郎", enTags: "swimsuit, school swimsuit, sukumizu, micro bikini, playboy bunny suit, leotard", rx: /泳衣|泳装|比基尼|死库水|连体衣|兔女郎|高叉|皮衣|乳胶衣|紧身衣|swimsuit|sukumizu|bikini|leotard|bunny\s*suit|latex/i },
                { id: "shorts_jeans", label: "短裤/热裤/牛仔裤/长裤", enTags: "tight shorts, denim micro shorts, fitted jeans", rx: /短裤|牛仔热裤|热裤|牛仔裤|长裤|紧身裤|皮裤|shorts|jeans|pants/i },
                { id: "bondage_slut", label: "情趣内衣/开裆/贞操带/项圈", enTags: "crotchless lingerie, bondage collar, chastity belt, nipple rings, harness", rx: /情趣|开裆|镂空内裤|丁字裤|贞操带|锁链项圈|狗项圈|乳环|开口环|口球|捆绑|绳缚|crotchless|chastity|bondage|nipple\s*ring|ring\s*gag|thong/i },
                { id: "white_stockings", label: "白丝/白色过膝袜/吊带白袜", enTags: "white thighhighs, white kneehigh stockings, white garter stockings", rx: /白丝|白色.*袜|白色吊带长筒袜|过膝白丝|洁白及膝袜|白长袜|white\s*thighhigh|white\s*kneehigh|white\s*stocking|white\s*pantyhose/i },
                { id: "black_stockings", label: "黑丝/连裤黑丝/渔网袜", enTags: "sheer black thighhigh stockings, black pantyhose, fishnets", rx: /黑丝|黑色.*丝袜|连裤黑丝|破洞黑丝|渔网袜|网袜|黑长袜|black\s*thighhigh|black\s*pantyhose|black\s*stocking|fishnet/i },
                { id: "other_socks", label: "肉丝/条纹袜/泡泡袜/棉袜", enTags: "nude sheer pantyhose, striped thighhighs, loose socks, ankle socks", rx: /肉丝|肤色丝袜|条纹袜|泡泡袜|堆堆袜|短袜|棉袜|小腿袜|nude\s*pantyhose|striped\s*socks|loose\s*socks/i },
                { id: "shoes_heels_boots", label: "高跟鞋/皮鞋/马丁靴/运动鞋", enTags: "stiletto high heels, Mary Jane shoes, leather boots, sneakers", rx: /高跟鞋|细高跟|皮鞋|玛丽珍|马丁靴|长靴|短靴|皮靴|运动鞋|球鞋|帆布鞋|凉鞋|拖鞋|木屐|high\s*heels|mary\s*janes|boots|sneakers|sandals/i },
                { id: "bare_legs_feet", label: "素腿/裸腿/赤足/光脚", enTags: "bare smooth slender legs, barefoot, bare feet", rx: /素腿|裸腿|赤着双腿|赤足|裸足|光着.*脚|赤脚|没穿袜|未穿鞋|bare\s*smooth\s*slender\s*legs|barefoot|bare\s*feet/i },
                { id: "nude_topless", label: "全裸/赤裸/真空未穿", enTags: "completely nude, topless, bottomless, no bra, no panties", rx: /全裸|赤裸上身|一丝不挂|无上衣|无下装|真空未穿|连内裤都不穿|无内裤|未穿胸衣|completely\s*topless|topless\s*torso|no\s*panties|bottomless|nude/i }
            ]
        };

        const FREE_CN_TO_EN_LEXICON = [
            [/修女服|修女袍/, "nun habit, religious robe"], [/头纱|面纱/, "veil, bridal veil"], [/巫女服|绯袴/, "miko attire, red hakama"],
            [/护士服|护士装/, "nurse uniform, nurse cap"], [/白大褂/, "lab coat"], [/警服|女警/, "policewoman uniform"],
            [/空姐服|空乘/, "flight attendant uniform"], [/教师服|女教师/, "teacher suit, pencil skirt"], [/OL装|职业西装/, "office lady suit, blazer"],
            [/兔女郎/, "playboy bunny suit, bunny ears headband"], [/女仆装|女仆裙/, "maid apron, maid dress, maid headdress"],
            [/哥特萝莉|洛丽塔|蓬蓬裙/, "gothic lolita frilly dress"], [/水手服|JK制服|校服/, "school uniform, serafuku, pleated skirt"],
            [/体操服|布鲁玛/, "gym uniform, athletic buruma bloomers"], [/死库水/, "school swimsuit, sukumizu"],
            [/比基尼铠甲/, "bikini armor, metal breastplate"], [/骑士铠甲|盔甲|战甲/, "knight armor, metal armor"],
            [/紧身作战服|机甲服/, "tight plugsuit, Bodysuit"], [/皮衣|乳胶衣|胶衣/, "glossy latex bodysuit, tight leather suit"],
            [/汉服|仙裙|古装|襦裙|罗裙/, "traditional flowing hanfu dress, wide sleeves"], [/道袍/, "taoist robe"], [/袈裟/, "monk robe"],
            [/旗袍/, "silk cheongsam qipao, side slit"], [/和服|振袖/, "traditional kimono, obi"], [/浴衣/, "yukata"],
            [/肚兜/, "traditional silk dudou"], [/舞娘服|异域纱裙/, "belly dancer sheer outfit, veil"],
            [/婚纱/, "white wedding dress, bridal veil"], [/晚礼服|礼服裙/, "elegant evening gown"],
            [/连衣裙|长裙|纱裙|吊带裙/, "one-piece dress, long flowing skirt"], [/百褶裙|短裙|超短裙/, "mini pleated skirt, microskirt"],
            [/包臀裙|一步裙|铅笔裙/, "tight pencil skirt"], [/半身裙/, "skirt"],
            [/白衬衫|衬衫|衬衣/, "white collared dress shirt, button shirt"], [/卫衣|连帽衫/, "oversized hoodie"],
            [/T恤|短袖/, "t-shirt"], [/毛衣|针织衫/, "ribbed knit sweater"], [/高领毛衣/, "turtleneck sweater"],
            [/开背毛衣|杀处毛衣|露背毛衣/, "virgin killer sweater, backless sweater"],
            [/运动背心|小背心|抹胸|裹胸/, "cropped tank top, tube top, sports bra"], [/吊带衫/, "camisole"],
            [/风衣|大衣|外套|夹克/, "coat, jacket"], [/斗篷|披风/, "cape, hooded cloak"],
            [/睡裙|薄纱睡衣|吊带睡裙/, "see-through sheer lace nightgown, negligee"], [/睡衣|居家服/, "pajamas"],
            [/浴袍/, "bathrobe"], [/浴巾|裹着浴巾/, "wrapped in white bath towel"], [/围裙|裸体围裙/, "naked apron, white apron"],
            [/牛仔热裤|热裤|牛仔短裤/, "tight denim micro shorts"], [/短裤|运动短裤/, "tight shorts"],
            [/牛仔裤/, "fitted jeans"], [/瑜伽裤|紧身裤|打底裤/, "tight yoga pants, leggings"], [/长裤|西装裤/, "pants, trousers"],
            [/黑色蕾丝胸罩|黑蕾丝文胸/, "black lace bra"], [/白色胸罩|纯白文胸/, "white bra"], [/粉色胸罩|粉嫩文胸/, "pink lace bra"],
            [/胸罩|文胸|内衣/, "bra, innerwear"], [/乳贴|创可贴/, "pasties, bandaid on nipples"],
            [/黑色蕾丝内裤|黑蕾丝底裤/, "black lace panties"], [/纯白内裤|白色纯棉内裤|白底裤/, "white cotton panties"],
            [/粉色内裤|草莓胖次|条纹内裤/, "pink striped panties"], [/丁字裤|系带内裤/, "micro thong, g-string panties"],
            [/开裆内裤|镂空内裤/, "crotchless lace panties"], [/贞操带/, "locked metal and leather chastity belt"],
            [/白丝|白色丝袜|白长袜|白色及膝袜|过膝白丝/, "white thighhigh stockings, white kneehighs"],
            [/黑丝|黑色丝袜|连裤黑丝|黑长袜/, "sheer black thighhigh stockings, black pantyhose"],
            [/破洞黑丝|撕裂黑丝/, "torn sheer black pantyhose with ripped holes"],
            [/肉丝|肤色丝袜/, "nude sheer pantyhose"], [/渔网袜|网袜/, "black fishnet stockings"],
            [/吊带袜|腿环/, "garter straps, thigh strap"], [/泡泡袜|堆堆袜/, "loose socks"], [/条纹袜/, "striped thighhighs"],
            [/高跟鞋|细高跟/, "stiletto high heels"], [/玛丽珍鞋|小皮鞋|皮鞋/, "Mary Jane dress shoes"],
            [/马丁靴|短靴|长靴|皮靴/, "leather boots"], [/运动鞋|球鞋|帆布鞋/, "sneakers"], [/凉鞋|拖鞋/, "sandals"],
            [/赤足|赤脚|裸足|光脚/, "barefoot, delicate bare feet"], [/素腿|裸腿|光腿/, "bare smooth legs"],
            [/眼镜|红框眼镜|黑框眼镜|金丝眼镜/, "glasses, eyewear"], [/单边眼镜/, "monocle"], [/眼罩|蒙眼/, "blindfold"],
            [/口球|开口环/, "ball gag, ring gag"], [/项圈|锁链项圈|狗链/, "leather bondage collar with chain leash"],
            [/颈链|choker/, "black choker"], [/发卡|发夹/, "hairclip"], [/蝴蝶结|发带|丝带/, "hair ribbon, hair bow"],
            [/发簪|步摇/, "traditional hairpin"], [/皇冠|王冠/, "tiara, crown"],
            [/乳环|铃铛乳环|阴唇环/, "silver nipple rings with bells, pierced labia"], [/淫纹/, "glowing womb tattoo on lower abdomen"],
            [/跳蛋|震动棒|假阳具/, "vibrator egg, dildo"], [/正字涂鸦/, "black tally marks body writing on skin"],
            [/白色|纯白|雪白/, "white"], [/黑色|漆黑/, "black"], [/红色|绯红|酒红/, "red"], [/蓝色|浅蓝|水蓝|深蓝/, "blue"],
            [/粉色|粉红|樱粉/, "pink"], [/紫色|暗紫|淡紫/, "purple"], [/金色|黄色/, "golden, yellow"], [/绿色|翠绿/, "green"],
            [/半透明|透视|薄纱/, "see-through, sheer translucent fabric"], [/湿透|汗湿/, "wet clothes, sweat-soaked"],
            [/撕裂|破损|崩飞/, "torn clothes, disheveled"]
        ];

        function extractFreeformVisualTokens(rawText) {
            const s = safeStr(rawText).trim();
            if (!s) return { freeEnTags: [], freeCnTokens: [] };
            const freeEnTags = [];
            for (const [rx, en] of FREE_CN_TO_EN_LEXICON) {
                if (rx.test(s)) freeEnTags.push(en);
            }
            const cnNounRegex = /[\u4e00-\u9fa5]{1,4}(?:服|装|衣|衫|裙|裤|袜|丝|鞋|靴|帽|纱|袍|甲|兜|带|环|链|箍|簪|镜|罩|巾|发|辫|尾|瞳|眼|胸|乳|腿|足)/g;
            const rawMatches = s.match(cnNounRegex) || [];
            const stopNouns = /^(?:衣服|衣装|衣着|外衣|上衣|下装|鞋履|全身|身体|头发|眼睛|双腿|双足|胸口|乳房)$/;
            const freeCnTokens = [...new Set(rawMatches.map(w => w.trim()).filter(w => w.length >= 2 && !stopNouns.test(w)))];
            return {
                freeEnTags: [...new Set(freeEnTags)],
                freeCnTokens
            };
        }

        function parseStructuredPoolTraits(textStr, lockedTraitsObj = null) {
            const s = safeStr(textStr);
            const pick = (list, fb, lockedId) => {
                if (lockedId) {
                    const hit = list.find(x => x.id === lockedId || x.enTags === lockedId);
                    if (hit) return hit;
                }
                for (const it of list) { if (it.rx.test(s)) return it; }
                return list.find(x => x.id === fb) || list[0];
            };
            const lt = (lockedTraitsObj && typeof lockedTraitsObj === "object") ? lockedTraitsObj : {};
            const hObj = pick(FEATURE_DICT.heightTiers, "medium_standard", lt.heightId);
            const bObj = pick(FEATURE_DICT.bustTiers, hObj.id === "loli_tiny" ? "flat" : "medium", lt.bustId);
            const hcObj = pick(FEATURE_DICT.hairColors, "black", lt.hairColorId);
            const hsObj = pick(FEATURE_DICT.hairStyles, "long_straight", lt.hairStyleId);
            const clothIds = [], clothLabels = [], clothEn = [];
            for (const c of FEATURE_DICT.clothingCats) {
                if (c.rx.test(s) || (Array.isArray(lt.clothIds) && lt.clothIds.includes(c.id))) {
                    clothIds.push(c.id); clothLabels.push(c.label); clothEn.push(c.enTags);
                }
            }
            const freeObj = extractFreeformVisualTokens(s);
            return {
                heightId: hObj.id, heightLabel: hObj.label, heightEn: hObj.enTags,
                bustId: bObj.id, bustLabel: bObj.label, bustEn: bObj.enTags,
                hairColorId: hcObj.id, hairColorLabel: hcObj.label, hairColorEn: hcObj.enTags,
                hairStyleId: hsObj.id, hairStyleLabel: hsObj.label, hairStyleEn: hsObj.enTags,
                clothIds: [...new Set(clothIds)],
                clothLabels: [...new Set([...clothLabels, ...freeObj.freeCnTokens.slice(0, 6)])],
                clothEn: [...new Set([...clothEn, ...freeObj.freeEnTags])].join(", "),
                freeCnTokens: freeObj.freeCnTokens
            };
        }

        function getBodySizeAndBreastProfile(fullDna) {
            const s = safeStr(fullDna).toLowerCase();
            const traits = parseStructuredPoolTraits(fullDna);
            const isLoliHeight = (traits.heightId === "loli_tiny" || traits.heightId === "short_petite" || /petite|loli|short stature/.test(s));
            const isTallHeight = (traits.heightId === "tall_slender" || traits.heightId === "tall_voluptuous" || /tall slender|tall stature|long legs|mature female/.test(s));

            const frameTag = isLoliHeight
                ? `${traits.heightEn}, slender narrow waist, delicate small hips, thin slender thighs`
                : (isTallHeight
                    ? `${traits.heightEn}, slender waist, wide shapely hips, long thighs`
                    : "slender girl body, average height, slender waist, neat hips, smooth thighs");

            if (traits.bustId === "flat" || traits.bustId === "small" || (/flat chest|small breasts/.test(s) && !/large|huge|gigantic/.test(s))) {
                return {
                    tier: isLoliHeight ? "loli_petite" : "slender_small",
                    heightId: traits.heightId,
                    bustId: traits.bustId,
                    bodyTag: frameTag,
                    breastByStage: [
                        "flat chest, tiny small breasts, small flat pink nipple buds, no cleavage",
                        "petite small breasts, puffy erect pink nipples, slight chest swelling",
                        "petite modest breasts, swollen dark-pink areola, erect nipples",
                        "swollen lactating petite breasts, distended small mammary, leaking milk droplets",
                        "heavily swollen lactating breasts on petite frame, dilated nipple holes squirting milk",
                        "corrupted hyper-swollen lactating udder breasts on petite body, gaping nipple holes gushing milk"
                    ],
                    braFocusTag: "petite flat chest in cute small bra, delicate innerwear cup close-up, no deep cleavage",
                    negBreast: `2.2::huge breasts, gigantic breasts, large breasts, deep cleavage${isLoliHeight ? ", mature female, milf, tall female, long legs" : ""}::, `
                };
            }
            if (traits.bustId === "huge" || /huge.*breasts|gigantic.*breasts/.test(s)) {
                return {
                    tier: isLoliHeight ? "loli_huge" : "huge_voluptuous",
                    heightId: traits.heightId,
                    bustId: "huge",
                    bodyTag: frameTag,
                    breastByStage: [
                        "huge perky breasts, deep cleavage, small pink nipples",
                        "huge breasts, swollen erect pink nipples, wet sweat sheen",
                        "huge heavy breasts, wide dark areola, puffy nipples",
                        "huge lactating breasts, visible blue veins, squirting breast milk",
                        "gigantic sagging lactating udder breasts, dilated nipple holes dripping milk",
                        "corrupted gigantic udder breasts, gaping nipple holes gushing thick milk"
                    ],
                    braFocusTag: "huge breasts overflowing from tight bra cups, deep plump cleavage",
                    negBreast: "1.8::flat chest, small breasts::, "
                };
            }
            if (traits.bustId === "large" || /large.*breasts|voluptuous/.test(s)) {
                return {
                    tier: isLoliHeight ? "loli_large" : "large_curvy",
                    heightId: traits.heightId,
                    bustId: "large",
                    bodyTag: frameTag,
                    breastByStage: [
                        "large perky breasts, soft cleavage, pink nipples",
                        "large breasts, swollen erect pink nipples, sweat sheen",
                        "large full breasts, dark wide areola, puffy erect nipples",
                        "large lactating breasts, squirting breast milk, blue veins",
                        "huge sagging lactating breasts, dilated nipple holes dripping milk",
                        "corrupted huge udder breasts, gaping nipple holes gushing thick milk"
                    ],
                    braFocusTag: "large breasts in fitted bra cups, soft cleavage focus",
                    negBreast: "1.8::flat chest, small breasts::, "
                };
            }
            return {
                tier: isLoliHeight ? "loli_medium" : (isTallHeight ? "tall_medium" : "medium_slender"),
                heightId: traits.heightId,
                bustId: "medium",
                bodyTag: frameTag,
                breastByStage: [
                    "medium perky breasts, small pink nipples",
                    "medium breasts, swollen erect pink nipples, wet sweat sheen",
                    "medium full breasts, wide areola, puffy erect nipples",
                    "swollen lactating breasts, squirting breast milk",
                    "heavy sagging lactating breasts, dilated nipple holes dripping milk",
                    "corrupted udder breasts, gaping nipple holes gushing thick milk"
                ],
                braFocusTag: "medium breasts in neat bra cups, subtle cleavage",
                negBreast: isLoliHeight ? "1.8::tall female, mature female, milf::, " : ""
            };
        }

        function getSkinOnlyDnaTags(fullDna, includeBodyProportion = true) {
            const s = safeStr(fullDna).toLowerCase();
            let baseSkin = "pale white skin, soft glossy skin";
            if (/dark skin|tan/.test(s)) baseSkin = "dark skin, glossy skin";
            else if (/pink skin/.test(s)) baseSkin = "pink skin, glossy skin";
            else if (/blue skin/.test(s)) baseSkin = "blue skin, glossy skin";
            else if (/green skin/.test(s)) baseSkin = "green skin, glossy skin";

            const matExtras = [];
            if (includeBodyProportion) {
                const traits = parseStructuredPoolTraits(fullDna);
                matExtras.push(traits.heightEn, traits.bustEn);
            }
            if (/ghost girl|supernatural apparition|yurei/.test(s)) matExtras.push("pale cold supernatural ghost skin, faint dark mist aura");
            if (/succubus|demon girl/.test(s)) matExtras.push("glossy seductive succubus skin");
            if (/slime|translucent gelatinous/.test(s)) matExtras.push("translucent gelatinous slime body, semi-transparent glowing slime skin");
            if (/lamia|snake scales|snake tail|dragon/.test(s)) matExtras.push("glistening snake scales framing the skin edges");
            if (/mermaid|fish scales|fish tail/.test(s)) matExtras.push("iridescent shimmering fish scales on skin edges");
            if (/arachne|chitin|exoskeleton|insect/.test(s)) matExtras.push("glossy dark chitinous exoskeleton plates framing the soft flesh");
            if (/cyborg|mechanical joints|ball-jointed doll/.test(s)) matExtras.push("ball-jointed doll seams, exposed cybernetic mechanical joints");
            if (/eldritch|flesh mound|abomination/.test(s)) matExtras.push("eldritch writhing flesh tendrils, dark slime");
            if (/alraune/.test(s)) matExtras.push("creeping vine tendrils framing the skin");
            if (/dripping wet/.test(s)) matExtras.push("dripping wet cold skin, dark cursed water droplets");

            return [baseSkin, ...matExtras].join(", ");
        }

        function getSpeciesSignatureFromDna(dnaStr) {
            const s = safeStr(dnaStr);
            const sLow = s.toLowerCase();
            if (!sLow) return "human";
            const sigs = new Set();

            const primaryId = getPrimarySpeciesCategoryId(s, "");
            if (primaryId && primaryId !== "human") {
                sigs.add(primaryId);
            }
            const wild = mineWildDynamicTraits(s);
            wild.wildIds.forEach(id => {
                if (!id.startsWith("custom_")) sigs.add(id);
            });
            if (wild.organProfile?.isAnyOrganMutated && sigs.size === 0) {
                sigs.add("monster_girl");
            }

            return sigs.size > 0 ? Array.from(sigs).sort().join("|") : "human";
        }

        const PART_TIER_CONFIG = {
            // 🔬 第一级：纯内部剖切图（无外貌、无肤色、无发色、无服装，全角色100%无条件通用）
            INTERNAL_CUTAWAY: new Set(["子宫实况", "排卵周期", "受精断面"]),
            // 🌸 第二级：纯微观局部器官图（无发色、无发型、无全身外衣！仅看：阶位 + 纯洁/精液 + 肤色 + 局部器官数）
            MICRO_ORGAN_ONLY: new Set([
                "小穴实况", "屁眼实况", "阴蒂尿道", "骚口实况", "精液归属",
                "淫纹烙印", "正字涂鸦", "穿刺环饰", "体内道具", "孕肚进度"
            ]),
            // 🍒 第三级A：无头局部躯干与穿搭（无发色发型！看：阶位 + 肤色 + 身高/胸围 + 局部衣服款式）
            HEADLESS_BODY_AND_WEAR: new Set([
                "胸部实况", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣",
                "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子"
            ])
            // 👑 第三级B：其余所有全身/露脸按钮 -> 完整匹配：发色 + 发型 + 身高 + 胸围 + 肤色 + 全身服装！
        };

        function getPartCategoryTier(editKey) {
            const k = String(editKey || "").trim();
            if (PART_TIER_CONFIG.INTERNAL_CUTAWAY.has(k)) return "INTERNAL";
            if (PART_TIER_CONFIG.MICRO_ORGAN_ONLY.has(k)) return "MICRO_ORGAN";
            if (PART_TIER_CONFIG.HEADLESS_BODY_AND_WEAR.has(k)) return "HEADLESS_WEAR";
            return "FULL_APPEARANCE";
        }

        // 自动按部位级别净化不该出现的衣服/头发/外貌标签
        function sanitizePoolItemByPartTier(p) {
            if (!p || !p.editKey) return p;
            const tier = getPartCategoryTier(p.editKey);
            const rawDna = safeStr(p.fullDna || p.skinDna || p.dna).toLowerCase();
            const skinCol = p.lockedTraits?.skinCol || (/dark skin|tan/.test(rawDna) ? "dark skin, glossy tan skin" : (/pink skin/.test(rawDna) ? "pink skin" : (/blue skin/.test(rawDna) ? "pale blue skin" : (/green skin/.test(rawDna) ? "green skin" : "pale white skin"))));
            const orgProf = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""} ${p.wearSig || ""}`);

            if (tier === "INTERNAL") {
                p.universalMode = "all";
                p.isUniversalOrgan = true;
                p.charName = "🌐全角色通用(剖切图)";
                p.wearSig = "";
                p.fullDna = "anatomical medical cutaway illustration, internal organ";
                p.dna = "internal organ";
                p.skinDna = "internal organ";
                p.speciesSig = "human";
                p.lockedTraits = { tierType: "INTERNAL", skinCol: "internal" };
                p.partScopeSig = "womb_universal_all";
            } else if (tier === "MICRO_ORGAN") {
                p.isUniversalOrgan = true;
                if (!p.universalMode) p.universalMode = "auto";
                // 局部器官只保留直接作用在该器官上的道具/淫纹/穿刺词，剥离一切水手服/修女服/百褶裙等全身外衣词
                const localModMatches = safeStr(p.wearSig).match(/(?:跳蛋|假阳具|震动棒|拉珠|肛塞|乳环|阴唇环|穿刺|银环|铃铛|淫纹|正字|涂鸦|巴掌印|贞操带|开裆|白虎|无毛|脱垂|脱肛|外翻|黑木耳|双穴|双菊)/g);
                p.wearSig = localModMatches ? [...new Set(localModMatches)].join(" · ") : "";

                const localOrgTags = [skinCol];
                if ((p.editKey === "小穴实况" || p.editKey === "阴蒂尿道" || p.editKey === "体内道具") && orgProf.pussies.count !== 1) {
                    localOrgTags.push(orgProf.pussies.enPos);
                }
                if (orgProf.pussies.penises > 0 && (p.editKey === "小穴实况" || p.editKey === "阴蒂尿道")) {
                    localOrgTags.push(orgProf.pussies.penises >= 2 ? "1.45::futanari, double penis::" : "1.35::futanari, penis::");
                }
                if (p.editKey === "屁眼实况" && orgProf.anuses.count !== 1) {
                    localOrgTags.push(orgProf.anuses.enPos);
                }
                if (p.editKey === "骚口实况") {
                    if (orgProf.mouths.count !== 1) localOrgTags.push("1.6::multiple mouths::");
                    if (orgProf.mouths.forkedTongue) localOrgTags.push("long forked tongue");
                    else if (orgProf.mouths.longTongue) localOrgTags.push("extremely long tongue");
                }
                p.fullDna = localOrgTags.filter(Boolean).join(", ");
                p.dna = skinCol;
                p.skinDna = skinCol;
                p.lockedTraits = {
                    tierType: "MICRO_ORGAN",
                    skinCol,
                    pussiesCount: orgProf.pussies.count,
                    anusesCount: orgProf.anuses.count,
                    penisesCount: orgProf.pussies.penises
                };
                p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna, p.wearSig, p.lockedTraits);
            }
            return p;
        }

        // 🏦 IndexedDB 元数据永久金库（重装插件不丢任何标记）
        const IDB_POOL_META_KEY = "GLOBAL_REUSABLE_POOL_META_V2";
        async function persistPoolMetaToIDB(poolArray) {
            if (!Array.isArray(poolArray)) return;
            try {
                const db = await openImageDB();
                if (!db.objectStoreNames.contains(IDB_META_STORE)) return;
                const tx = db.transaction(IDB_META_STORE, "readwrite");
                const store = tx.objectStore(IDB_META_STORE);
                store.put(JSON.parse(JSON.stringify(poolArray)), IDB_POOL_META_KEY);
                poolArray.forEach(p => {
                    if (!p || !p.editKey) return;
                    const copy = JSON.parse(JSON.stringify(p));
                    if (p.dbKey) store.put(copy, `meta_key_${normalizeImgKey(p.dbKey)}`);
                    if (p.fp) store.put(copy, `meta_fp_${p.fp}`);
                });
            } catch (e) {}
        }

        async function restorePoolMetaFromIDB() {
            try {
                const db = await openImageDB();
                if (!db.objectStoreNames.contains(IDB_META_STORE)) return [];
                const tx = db.transaction(IDB_META_STORE, "readonly");
                const req = tx.objectStore(IDB_META_STORE).get(IDB_POOL_META_KEY);
                return await new Promise(res => {
                    req.onsuccess = () => res(Array.isArray(req.result) ? req.result : []);
                    req.onerror = () => res([]);
                });
            } catch (e) { return []; }
        }

        const _baseSaveSettingsFn = saveSettings;
        saveSettings = function () {
            _baseSaveSettingsFn();
            if (Array.isArray(userSettings.reusableImgPool) && userSettings.reusableImgPool.length > 0) {
                persistPoolMetaToIDB(userSettings.reusableImgPool).catch(() => {});
            }
        };

        function getPartAnatomySignature(editKey, fullDnaStr, descText = "", lockedTraitsObj = null) {
            const key = String(editKey || "");
            const tier = getPartCategoryTier(key);
            if (tier === "INTERNAL") return "womb_universal_all";

            const combined = `${safeStr(descText)} ${safeStr(fullDnaStr)}`;
            const low = combined.toLowerCase();
            const skin = lockedTraitsObj?.skinCol
                ? (/dark skin|tan/i.test(lockedTraitsObj.skinCol) ? "dark" : (/pink/i.test(lockedTraitsObj.skinCol) ? "pink" : (/blue/i.test(lockedTraitsObj.skinCol) ? "blue" : "pale")))
                : (/dark skin|tan/.test(low) ? "dark" : (/pink skin/.test(low) ? "pink" : (/blue skin/.test(low) ? "blue" : (/slime/.test(low) ? "slime" : "pale"))));

            const btnOnlyOrg = parseDynamicOrganMutations(descText);
            const fullOrg = parseDynamicOrganMutations(combined);
            const eCnt = btnOnlyOrg.eyes.count !== 2 ? btnOnlyOrg.eyes.count : fullOrg.eyes.count;
            const bCnt = btnOnlyOrg.breasts.count !== 2 ? btnOnlyOrg.breasts.count : fullOrg.breasts.count;
            const pCnt = lockedTraitsObj?.pussiesCount || (btnOnlyOrg.pussies.count !== 1 ? btnOnlyOrg.pussies.count : fullOrg.pussies.count);
            const dCnt = lockedTraitsObj?.penisesCount ?? (btnOnlyOrg.pussies.penises > 0 ? btnOnlyOrg.pussies.penises : fullOrg.pussies.penises);
            const aCnt = lockedTraitsObj?.anusesCount || (btnOnlyOrg.anuses.count !== 1 ? btnOnlyOrg.anuses.count : fullOrg.anuses.count);
            const mCnt = btnOnlyOrg.mouths.count !== 1 ? btnOnlyOrg.mouths.count : fullOrg.mouths.count;
            const armCnt = btnOnlyOrg.arms.count !== 2 ? btnOnlyOrg.arms.count : fullOrg.arms.count;

            // ★ 纯微观局部器官：签名不含任何身高/胸围/发色，只要肤色与器官数量匹配即可全角色通用！
            if (key === "小穴实况" || key === "阴蒂尿道" || key === "体内道具") return `vag_${skin}_v${pCnt}_d${dCnt}`;
            if (key === "屁眼实况") return `anal_${skin}_a${aCnt}`;
            if (key === "骚口实况") return `mouth_${skin}_m${mCnt}_t${fullOrg.mouths.multiTongues}`;
            if (key === "孕肚进度" || key === "淫纹烙印" || key === "正字涂鸦" || key === "精液归属") {
                return `belly_${skin}_tr${fullOrg.belly.translucent ? 1 : 0}_bm${fullOrg.mouths.bellyMouth ? 1 : 0}`;
            }
            if (key === "穿刺环饰") return `pierce_${skin}_b${bCnt}_v${pCnt}`;

            const traits = parseStructuredPoolTraits(combined, lockedTraitsObj);
            const hTier = traits.heightId;
            const bTier = traits.bustId;

            if (key === "胸部实况" || key === "穿搭_胸罩") return `chest_${skin}_B:${bTier}_b${bCnt}`;
            if (key === "穿搭_内裤") return `panty_${skin}_H:${hTier}_v${pCnt}_d${dCnt}`;
            if (key === "穿搭_下装") return `bottom_${skin}_H:${hTier}_a${aCnt}`;
            if (key === "穿搭_颈部") return `neck_${skin}_H:${hTier}`;
            if (key === "穿搭_丝袜" || key === "穿搭_鞋子") {
                const nonHumanLeg = /lamia_snaketail|mermaid_fishtail|insect_arachne|tentacle_morph|plant_alraune|centaur_horse|harpy_bird|livestock_pig|trait_limbless/.test(low) ? "nonhuman_leg" : "human_leg";
                return `legs_${skin}_H:${hTier}_${nonHumanLeg}`;
            }
            if (key === "穿搭_上衣") return `upper_${skin}_H:${hTier}_B:${bTier}_b${bCnt}_arm${armCnt}`;
            if (key === "穿搭_头饰" || key === "内心独白") return `head_${skin}_e${eCnt}_m${mCnt}_${getPrimarySpeciesCategoryId(combined)}`;
            return `full_${skin}_H:${hTier}_B:${bTier}_e${eCnt}_b${bCnt}_v${pCnt}_d${dCnt}_a${aCnt}_arm${armCnt}_${getPrimarySpeciesCategoryId(combined)}`;
        }

        function getFullMorphFormSignature(dnaStr) {
            const s = safeStr(dnaStr), sLow = s.toLowerCase();
            const sp = getSpeciesSignatureFromDna(s);
            const org = parseDynamicOrganMutations(s);
            const traits = parseStructuredPoolTraits(s);
            const sk = /dark skin|tan/.test(sLow) ? "dark" : (/pink skin/.test(sLow) ? "pink" : (/blue skin/.test(sLow) ? "blue" : "pale"));
            return `${sp}__e${org.eyes.count}_b${org.breasts.count}_v${org.pussies.count}_d${org.pussies.penises}_a${org.anuses.count}_arm${org.arms.count}__${traits.hairColorId}_${traits.hairStyleId}__${sk}__${traits.heightId}_${traits.bustId}`;
        }

        function getProtagScopedImgKey(editKey, stageNum) {
            const u = detectProtagonistName(curVars) || "protag";
            const dnaNow = curVars?.档案?.锁定外貌DNA || "";
            const partAnatSig = getPartAnatomySignature(editKey, dnaNow, curVars?.按钮详情?.[editKey]?.desc || "").replace(/[^a-zA-Z0-9_]/g, "_");
            const chatKey = getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-20);
            return `${chatKey}_${u}_${partAnatSig}_${editKey}_${stageNum}`;
        }

        function getGlobalPinKey(editKey, stageNum) {
            return `global_pin_${editKey}_${stageNum}`;
        }

(接着上面继续粘贴，不要断开，这一段包含了 translateAnyButtonDescToVisualTags 到 getStageImageCandidates)：

  💡 小提示：为了不让你手动删改中间那段很长的 translateAnyButtonDescToVisualTags 和 buildDanbooruImageBlock，我们做个更简单的定位：
  你只需要在原文件里搜索 async function registerImageToReusablePool( （大约在第 2483 行），一直选到 async function clearCurrentProtagImages() 的正上方（大约第 2753 行），只替换这 270 行！前面那段 getPartAnatomySignature 如果你还没删，可以直接放在 registerImageToReusablePool 上方覆盖同名函数即可！

下面是直接替换 async function registerImageToReusablePool 到 getStageImageCandidates 结束 的代码：
        async function registerImageToReusablePool(editKey, stageNum, dataUrl, charName, extraMeta = {}) {
            if (!editKey || !dataUrl) return "";
            userSettings.reusableImgPool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
            userSettings.poolRandomEnabled = (userSettings.poolRandomEnabled !== false);

            const actualContent = queryImportedImage(dataUrl) || dataUrl;
            const fp = getImgFingerprint(actualContent);
            const rawFp = getImgFingerprint(dataUrl);
            const normIn = normalizeImgKey(dataUrl);

            const existItem = userSettings.reusableImgPool.find(x => {
                if (!x || x.editKey !== editKey) return false;
                if (x.fp === fp || x.fp === rawFp || x.dbKey === dataUrl || x.diskPath === dataUrl || normalizeImgKey(x.dbKey) === normIn) return true;
                const xContent = queryImportedImage(x.dbKey) || x.diskPath || x.dbKey;
                return xContent && getImgFingerprint(xContent) === fp;
            });
            if (existItem) {
                return existItem.diskPath || existItem.dbKey;
            }

            const tier = getPartCategoryTier(editKey);
            const INHERENTLY_NSFW_KEYS = new Set(["破瓜纪念", "六孔总账", "高潮总账", "射精总账", "露出总账", "cockLove"]);

            // ★ 漏洞1修复：直接优先读取当前按钮的实时描述文本 (extraMeta.itemDesc 或 按钮面板实时描述) 来打标！
            let activeBtnDesc = safeStr(extraMeta.itemDesc || curVars?.按钮详情?.[editKey]?.desc);
            if (!activeBtnDesc && latestStatus?.categories) {
                for (const cat of latestStatus.categories) {
                    const hit = (cat.items || []).find(it => it.editKey === editKey);
                    if (hit && hit.desc) { activeBtnDesc = hit.desc; break; }
                }
            }

            const liveWearTraits = parseStructuredPoolTraits(`${getWearStyleSignature(editKey, curVars)} ${activeBtnDesc} ${JSON.stringify(curVars?.穿搭 || {})}`);
            const rawWearSig = safeStr(extraMeta.customWearSig || getWearStyleSignature(editKey, curVars) || liveWearTraits.clothLabels.join("·")).trim();
            let wearSig = [...new Set([rawWearSig, ...liveWearTraits.clothLabels].filter(Boolean))].join(" · ").slice(0, 90);
            const hasDirtyWearWords = /撕裂|撕开|崩飞|湿烂|白浊|爱液|淫水|乳环|贞操带|触手|粘液|精液|漏尿|失禁|内射|深喉|肉棒|流精|外翻|脱垂|脱肛|阿嘿颜|ahegao|torn|cum|semen|creampie|sex|penis|nsfw/i.test(`${wearSig} ${activeBtnDesc}`);

            const sp = curVars?.体内精液存量 || {};
            const mouthMl = safeNum(sp.口内毫升);
            const vagWombMl = safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升);
            const analMl = safeNum(sp.屁眼毫升);
            const lowerMl = vagWombMl + analMl;
            const totalMl = mouthMl + lowerMl;
            const c = curVars?.计数 || {};

            let partRelevantMl = totalMl;
            if (editKey === "骚口实况" || editKey === "穿搭_头饰" || editKey === "穿搭_颈部" || editKey === "内心独白") {
                partRelevantMl = mouthMl;
            } else if (editKey === "胸部实况" || editKey === "穿搭_胸罩" || editKey === "穿搭_上衣") {
                partRelevantMl = safeNum(c.射精?.颜射体外) > 0 ? mouthMl : 0;
            } else if (editKey === "屁眼实况") {
                partRelevantMl = analMl;
            } else if (editKey === "小穴实况" || editKey === "子宫实况" || editKey.startsWith("穿搭_")) {
                partRelevantMl = lowerMl;
            }

            let realStg = Number(stageNum) || 0;
            if (realStg < 1) realStg = getRealStageByKey(editKey, curVars) || 1;

            const hasCumInThisPic = Boolean(
                extraMeta.hasCum !== undefined ? extraMeta.hasCum :
                (realStg >= 2 && (partRelevantMl > 0 || totalMl > 0 || hasDirtyWearWords || editKey === "射精总账" || editKey === "精液归属"))
            );
            const isDuoSexPic = Boolean(
                extraMeta.isDuoSex !== undefined ? extraMeta.isDuoSex :
                (INHERENTLY_NSFW_KEYS.has(editKey) || String(editKey).startsWith("client_"))
            );
            const isPureClean = Boolean(
                realStg === 1 &&
                !INHERENTLY_NSFW_KEYS.has(editKey) &&
                !String(editKey).startsWith("client_") &&
                !String(editKey).startsWith("fetish_") &&
                !hasCumInThisPic &&
                !isDuoSexPic &&
                !hasDirtyWearWords &&
                !extraMeta.forceDirty
            );

            const rawFullDna = extraMeta.isDefaultCleanHuman
                ? "1girl, solo, black hair, long straight hair, black eyes, slender girl body, medium breasts, pale white skin"
                : getLockedAppearanceTags(charName, curVars);

            const fullTraits = parseStructuredPoolTraits(`${rawFullDna} ${activeBtnDesc}`);
            const skinCol = /dark skin|tan/i.test(rawFullDna) ? "dark skin, glossy tan skin" : (/pink skin/i.test(rawFullDna) ? "pink skin" : (/blue skin/i.test(rawFullDna) ? "pale blue skin" : "pale white skin"));

            let initLockedTraits = {};
            let scopedSaveDna = "";
            let speciesSig = "human";
            let universalMode = "auto";

            // ★ 按三级部位严格隔离入池标签：小穴/屁眼/子宫绝不再混入发色、身高和全身衣服！
            if (tier === "INTERNAL") {
                scopedSaveDna = "anatomical medical cutaway illustration, internal organ";
                speciesSig = "human";
                universalMode = "all";
                wearSig = "";
                initLockedTraits = { tierType: "INTERNAL", skinCol: "internal" };
            } else if (tier === "MICRO_ORGAN") {
                const fullOrg = parseDynamicOrganMutations(`${activeBtnDesc} ${rawFullDna}`);
                const localOrgTags = [skinCol];
                if ((editKey === "小穴实况" || editKey === "阴蒂尿道" || editKey === "体内道具") && fullOrg.pussies.count !== 1) {
                    localOrgTags.push(fullOrg.pussies.enPos);
                }
                if (fullOrg.pussies.penises > 0 && (editKey === "小穴实况" || editKey === "阴蒂尿道")) {
                    localOrgTags.push(fullOrg.pussies.penises >= 2 ? "1.45::futanari, double penis::" : "1.35::futanari, penis::");
                }
                if (editKey === "屁眼实况" && fullOrg.anuses.count !== 1) {
                    localOrgTags.push(fullOrg.anuses.enPos);
                }
                scopedSaveDna = localOrgTags.filter(Boolean).join(", ");
                speciesSig = getSpeciesSignatureFromDna(scopedSaveDna);
                const localModMatches = safeStr(wearSig).match(/(?:跳蛋|假阳具|震动棒|拉珠|肛塞|乳环|阴唇环|穿刺|银环|铃铛|淫纹|正字|涂鸦|巴掌印|贞操带|开裆|白虎|无毛|脱垂|脱肛|外翻|黑木耳)/g);
                wearSig = localModMatches ? [...new Set(localModMatches)].join(" · ") : "";
                initLockedTraits = {
                    tierType: "MICRO_ORGAN",
                    skinCol,
                    pussiesCount: fullOrg.pussies.count,
                    anusesCount: fullOrg.anuses.count,
                    penisesCount: fullOrg.pussies.penises
                };
            } else if (tier === "HEADLESS_WEAR") {
                scopedSaveDna = [getSkinOnlyDnaTags(rawFullDna, true), liveWearTraits.clothEn].filter(Boolean).join(", ");
                speciesSig = getSpeciesSignatureFromDna(scopedSaveDna);
                initLockedTraits = {
                    tierType: "HEADLESS_WEAR",
                    heightId: fullTraits.heightId,
                    bustId: fullTraits.bustId,
                    skinCol
                };
            } else {
                scopedSaveDna = [rawFullDna, fullTraits.heightEn, fullTraits.bustEn, liveWearTraits.clothEn].filter(Boolean).join(", ");
                speciesSig = getSpeciesSignatureFromDna(`${scopedSaveDna} ${activeBtnDesc}`);
                initLockedTraits = {
                    tierType: "FULL_APPEARANCE",
                    heightId: fullTraits.heightId,
                    bustId: fullTraits.bustId,
                    hairColorId: fullTraits.hairColorId,
                    hairStyleId: fullTraits.hairStyleId,
                    skinCol
                };
            }

            const partScopeSig = getPartAnatomySignature(editKey, scopedSaveDna, `${activeBtnDesc} ${wearSig}`, initLockedTraits);
            const fileBaseName = `pool_${editKey}_${realStg}_${Date.now()}_${Math.floor(Math.random() * 900 + 100)}`;
            const poolDbKey = normalizeImgKey(fileBaseName);

            let diskPath = dataUrl.startsWith("/") ? dataUrl : "";
            if (dataUrl.startsWith("data:")) {
                diskPath = await saveDataUrlToLocalDiskFolder(dataUrl, fileBaseName);
                await rawSaveDataUrlToDB(poolDbKey, diskPath || dataUrl).catch(() => {});
                importedImgCache.set(poolDbKey, diskPath || dataUrl);
            }

            const headDna = (tier === "INTERNAL" || tier === "MICRO_ORGAN") ? skinCol : getHeadOnlyDnaTags(scopedSaveDna).slice(0, 90);
            const skinDna = (tier === "INTERNAL" || tier === "MICRO_ORGAN") ? skinCol : getSkinOnlyDnaTags(scopedSaveDna, true).slice(0, 220);
            const clientArch = extraMeta.clientName ? getClientTypeArchetype(extraMeta.clientName) : "";
            const finalRefKey = diskPath || (dataUrl.startsWith("data:") ? poolDbKey : dataUrl);
            const savedCharName = tier === "INTERNAL" ? "🌐全角色通用" : (tier === "MICRO_ORGAN" ? "🌸局部器官通用" : (charName || "未知").slice(0, 24));

            const birthSnap = {
                editKey,
                stageNum: realStg,
                isPureClean,
                hasCum: hasCumInThisPic,
                isDuoSex: isDuoSexPic,
                universalMode,
                charName: savedCharName,
                dna: headDna,
                fullDna: scopedSaveDna.slice(0, 280),
                skinDna,
                speciesSig,
                partScopeSig,
                wearSig,
                lockedTraits: initLockedTraits
            };

            const newPoolEntry = sanitizePoolItemByPartTier({
                id: "pool_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                dbKey: finalRefKey,
                diskPath: diskPath || "",
                fp,
                ...birthSnap,
                isUniversalOrgan: UNIVERSAL_LOCAL_PARTS.has(editKey),
                clientArch: clientArch,
                birthSnap: birthSnap,
                time: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString().slice(0, 5)
            });

            userSettings.reusableImgPool.unshift(newPoolEntry);
            if (userSettings.reusableImgPool.length > 1200) {
                userSettings.reusableImgPool.length = 1200;
            }
            saveSettings();
            return finalRefKey;
        }

        const partRandomOffsetMap = {};
        let sessionRandomSeed = Math.floor(Math.random() * 10000);

        function getStageImageCandidates(item) {
            if (!item || !item.editKey) return [];
            const stageNum = getItemRealStageNum(item, curVars);
            const baseFolder = `${PLUGIN_BASE_PATH}/images`, candidates = [];
            const btnRec = curVars.按钮详情?.[item.editKey] || {};
            const stageMap = btnRec.stageImgs || {};
            const stageListMap = btnRec.stageImgList || {};
            const tier = getPartCategoryTier(item.editKey);

            const pushValid = (src) => {
                if (!src) return;
                const s = String(src).trim();
                if (!s || deadPhysicalUrlSet.has(s)) return;
                const hit = queryImportedImage(s);
                if (hit && !candidates.includes(hit)) { candidates.push(hit); return; }
                const nk = normalizeImgKey(s);
                if ((s.startsWith("data:") || s.startsWith("http") || s.startsWith("blob:") || s.startsWith("/") || dbKeyIndexSet.has(nk)) && !candidates.includes(s)) {
                    candidates.push(s);
                }
            };

            const spNow = curVars.体内精液存量 || {};
            const mouthMlNow = safeNum(spNow.口内毫升);
            const lowerMlNow = safeNum(spNow.小穴毫升) + safeNum(spNow.子宫毫升) + safeNum(spNow.屁眼毫升);
            const totalMlNow = mouthMlNow + lowerMlNow;
            const cNow = curVars.计数 || {};
            const totalSexNow = safeNum(cNow.性交?.小穴) + safeNum(cNow.性交?.口) + safeNum(cNow.性交?.屁眼) + safeNum(cNow.性交?.乳穴) + safeNum(cNow.性交?.足腿) + safeNum(cNow.射精?.内射) + safeNum(cNow.精液摄入?.吞精次数);

            const isVirginCleanChat = (
                totalMlNow === 0 &&
                totalSexNow === 0 &&
                safeNum(curVars.核心数值?.淫乱恶堕) < 15 &&
                safeNum(userSettings.clothDurability, 100) >= 85
            );
            const isUpperKey = (item.editKey === "骚口实况" || item.editKey === "穿搭_头饰" || item.editKey === "穿搭_颈部" || item.editKey === "内心独白");
            const isPartCurrentlyCumFree = isUpperKey ? (mouthMlNow === 0) : (totalMlNow === 0);

            const ctx = safeCtx();
            const recentMes = safeStr((ctx?.chat || []).slice(-2).map(m => m?.mes || "").join(" "));
            const contextStr = `${safeStr(curVars.实况?.当前姿势)} ${recentMes.slice(-400)}`;
            const hasActiveSexNow = /(?:肉棒|阳具|龟头|阴茎|巨物|插进|捅入|抽插|内射|深喉|口交|肛交|乳交|足交|侵犯|挺腰撞击)/.test(contextStr);

            const u = detectProtagonistName(curVars);
            const curFullDna = getLockedAppearanceTags(u, curVars);
            const curHeadDna = getHeadOnlyDnaTags(curFullDna);
            const curSpeciesSig = getSpeciesSignatureFromDna(curFullDna);
            const curPartAnatSig = getPartAnatomySignature(item.editKey, curFullDna, item.desc || "");
            const curWearSig = [getWearStyleSignature(item.editKey, curVars), safeStr(item.desc).slice(0, 120)].filter(Boolean).join(" ");
            const isClientItem = Boolean(item.isClient || String(item.editKey).startsWith("client_"));
            const curClientArch = isClientItem ? getClientTypeArchetype(item.clientName || item.cleanTitle) : "";

            const currentChatImgs = [];
            const poolList = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];

            const pushCurrentChat = (src) => {
                if (!src) return;
                const s = String(src).trim();
                if (!s || deadPhysicalUrlSet.has(s)) return;
                const poolEntry = poolList.find(p => p && (p.dbKey === s || p.diskPath === s));
                if (poolEntry) {
                    if (!isClientItem && poolEntry.editKey !== item.editKey) return;
                    if (tier === "FULL_APPEARANCE" && !isAppearanceDnaSimilar(poolEntry.dna, curHeadDna, false, poolEntry.fullDna, curFullDna, poolEntry.lockedTraits)) return;
                }
                const hit = queryImportedImage(s);
                if (hit && !currentChatImgs.includes(hit)) { currentChatImgs.push(hit); return; }
                const nk = normalizeImgKey(s);
                if ((s.startsWith("data:") || s.startsWith("http") || s.startsWith("blob:") || s.startsWith("/") || dbKeyIndexSet.has(nk)) && !currentChatImgs.includes(s)) {
                    currentChatImgs.push(s);
                }
            };

            if (btnRec.forceLatestImg) pushCurrentChat(btnRec.forceLatestImg);
            if (Array.isArray(stageListMap[stageNum])) stageListMap[stageNum].forEach(s => pushCurrentChat(s));
            if (stageMap[stageNum]) pushCurrentChat(stageMap[stageNum]);
            if (btnRec.imgUrl) pushCurrentChat(btnRec.imgUrl);

            const scopedKeyNow = normalizeImgKey(getProtagScopedImgKey(item.editKey, stageNum));
            const scopedHit = queryImportedImage(scopedKeyNow) || (dbKeyIndexSet.has(scopedKeyNow) ? scopedKeyNow : "");
            if (scopedHit) pushCurrentChat(scopedHit);

            const uNoSpace = (u || "角色").replace(/\s+/g, "");
            (curVars.专属相册 || []).forEach(g => {
                if (!g) return;
                const cleanTitleNoSpace = String(g.title || "").replace(/\s+/g, "");
                if (cleanTitleNoSpace.includes("·") && !cleanTitleNoSpace.includes(uNoSpace)) return;
                if (g.speciesSig && g.speciesSig !== curSpeciesSig && tier === "FULL_APPEARANCE") return;
                if (g.editKey === item.editKey && Number(g.stageIdx) === stageNum) {
                    pushCurrentChat(g.diskPath || g.dbKey || g.src);
                }
            });
            const galleryStageHit = findGalleryImgForItem(item, stageNum);
            if (galleryStageHit) pushCurrentChat(galleryStageHit);

            if (item.isCustom && btnRec.imgUrl) pushCurrentChat(btnRec.imgUrl);

            // =================================================================
            // 🎯 三级部位图池智能场景匹配器（同阶优先 + 相邻±1阶高相似柔性兜底）
            // =================================================================
            const exactStageMatches = [];
            const nearStageFallbacks = [];

            const pushToBucket = (bucket, src, scoreVal) => {
                if (!src) return;
                const s = String(src).trim();
                if (!s || deadPhysicalUrlSet.has(s)) return;
                const hit = queryImportedImage(s);
                const finalSrc = hit || s;
                const nk = normalizeImgKey(s);
                if (hit || s.startsWith("data:") || s.startsWith("http") || s.startsWith("blob:") || s.startsWith("/") || dbKeyIndexSet.has(nk)) {
                    const exist = bucket.find(e => e.src === finalSrc);
                    if (!exist) bucket.push({ src: finalSrc, score: scoreVal });
                    else if (scoreVal > exist.score) exist.score = scoreVal;
                }
            };

            const curLiveTraits = parseStructuredPoolTraits(`${curFullDna} ${curWearSig}`);

            for (const pItem of poolList) {
                if (!pItem || !pItem.editKey) continue;
                const pIsClient = String(pItem.editKey).startsWith("client_");
                if (!isClientItem && pItem.editKey !== item.editKey) continue;
                if (isClientItem && !pIsClient) continue;

                const pStage = Number(pItem.stageNum) || 1;
                const stgDiff = Math.abs(pStage - stageNum);
                if (stgDiff > 1) continue; // 最多只允许同阶或相邻1阶柔性候补
                if (stageNum === 1 && pStage !== 1) continue; // Lv.1 清白阶位严禁调用 Lv.2 脏图！

                // 严守纯洁无精防线
                if (isVirginCleanChat) {
                    if (pItem.isPureClean !== true || pItem.hasCum === true || pItem.isDuoSex === true) continue;
                    if (/撕裂|湿烂|白浊|爱液|淫水|真空|赤裸|精液|漏尿|失禁|torn|cum|semen/i.test(pItem.wearSig || "")) continue;
                }
                if (isPartCurrentlyCumFree) {
                    if (pItem.hasCum === true || pItem.isDuoSex === true || /白浊|精液|内射|颜射|射精|潮吹|失禁|漏尿|肉棒|cum|semen|creampie|sex|penis/i.test(pItem.wearSig || "")) continue;
                }
                if (item.editKey === "当前姿势" && !hasActiveSexNow && pItem.isDuoSex === true) continue;
                if (pItem.universalMode === "char_only" && pItem.charName !== u) continue;

                const targetBucket = (stgDiff === 0) ? exactStageMatches : nearStageFallbacks;

                // -------------------------------------------------------------
                // 🔬 第一级：内部剖切图 (子宫/排卵/受精) -> 无视外貌衣服100%通用
                // -------------------------------------------------------------
                if (tier === "INTERNAL" || pItem.universalMode === "all") {
                    pushToBucket(targetBucket, pItem.diskPath || pItem.dbKey, 130 - stgDiff * 20);
                    continue;
                }

                const savedPartAnatSig = getPartAnatomySignature(pItem.editKey, pItem.fullDna || pItem.skinDna || pItem.dna || "", pItem.wearSig || "", pItem.lockedTraits);
                const stripHB = (str) => String(str || "").replace(/_H:[^_]+/g, "").replace(/_B:[^_]+/g, "");
                if (stripHB(curPartAnatSig) !== stripHB(savedPartAnatSig)) continue;

                // -------------------------------------------------------------
                // 🌸 第二级：微观局部器官图 (小穴/屁眼/阴蒂/骚口/精液/淫纹/穿刺/道具/孕肚)
                // -> 完全不看发色、发型、外衣！只看肤色、器官数量和局部道具兼容性！
                // -------------------------------------------------------------
                if (tier === "MICRO_ORGAN") {
                    if (pItem.wearSig && curWearSig && !isWearStyleCompatible(pItem.wearSig, curWearSig)) continue;
                    const microScore = 115 - stgDiff * 20 + (pItem.wearSig && curWearSig.includes(pItem.wearSig) ? 15 : 0);
                    pushToBucket(targetBucket, pItem.diskPath || pItem.dbKey, microScore);
                    continue;
                }

                // -------------------------------------------------------------
                // 🍒 & 👑 第三级：无头穿搭 / 全身露脸图 -> 严格考量主角外貌与衣服！
                // -------------------------------------------------------------
                const pText = `${safeStr(pItem.fullDna)} ${safeStr(pItem.dna)} ${safeStr(pItem.skinDna)} ${safeStr(pItem.wearSig)}`;
                const pTraits = parseStructuredPoolTraits(pText, pItem.lockedTraits);

                if (!isWearStyleCompatible(pItem.wearSig || pText, curWearSig)) continue;
                const MAJOR_OUTFIT_CATS = ["nun_habit", "miko_shrine", "nurse_uniform", "ol_suit", "school_jk", "gym_buruma", "gothic_maid", "hanfu_qipao", "armor_fantasy", "swimsuit_bunny"];
                const imgMajorOutfits = pTraits.clothIds.filter(id => MAJOR_OUTFIT_CATS.includes(id));
                const curMajorOutfits = curLiveTraits.clothIds.filter(id => MAJOR_OUTFIT_CATS.includes(id));
                if (imgMajorOutfits.length > 0 && curMajorOutfits.length > 0 && !imgMajorOutfits.some(id => curMajorOutfits.includes(id))) {
                    continue;
                }

                const hDiff = Math.abs(POOL_HEIGHT_ORDER.indexOf(pTraits.heightId) - POOL_HEIGHT_ORDER.indexOf(curLiveTraits.heightId));
                const bDiff = Math.abs(POOL_BUST_ORDER.indexOf(pTraits.bustId) - POOL_BUST_ORDER.indexOf(curLiveTraits.bustId));
                if (hDiff >= 2) continue;
                const isChestSensitive = ["胸部实况", "穿搭_胸罩", "穿搭_上衣", "肉体外貌", "当前姿势", "身份与背景", "表里风评", "挂牌身价"].includes(item.editKey) || tier === "FULL_APPEARANCE";
                if (isChestSensitive && bDiff >= 2) continue;

                if (tier === "FULL_APPEARANCE") {
                    if (!isAppearanceDnaSimilar(pItem.dna, curHeadDna, true, pItem.fullDna, curFullDna, pItem.lockedTraits)) continue;
                    if (pTraits.hairColorId !== curLiveTraits.hairColorId) continue;
                }

                const simScore = calcPoolCandidateSimilarityScore(pItem, curFullDna, curWearSig, item.editKey, stageNum);
                if (simScore < (stgDiff === 0 ? 70 : 80)) continue;

                if (isClientItem) {
                    const sameClientType = Boolean(pItem.clientArch && curClientArch && pItem.clientArch === curClientArch);
                    if (!sameClientType && !(pItem.charName === u && pItem.editKey === item.editKey)) continue;
                }

                pushToBucket(targetBucket, pItem.diskPath || pItem.dbKey, simScore);
            }

            exactStageMatches.sort((a, b) => b.score - a.score);
            nearStageFallbacks.sort((a, b) => b.score - a.score);
            const activePoolEntries = exactStageMatches.length > 0 ? exactStageMatches : nearStageFallbacks;
            const crossChatRandomPool = activePoolEntries.map(e => e.src);

            const isPartMutatedNow = (
                ((item.editKey === "胸部实况" || item.editKey === "穿搭_胸罩" || item.editKey === "穿搭_上衣") && !curPartAnatSig.includes("_b2")) ||
                ((item.editKey === "小穴实况" || item.editKey === "阴蒂尿道" || item.editKey === "穿搭_内裤") && !curPartAnatSig.includes("_v1")) ||
                ((item.editKey === "穿搭_头饰" || item.editKey === "内心独白") && !curPartAnatSig.includes("_e2_")) ||
                ((item.editKey === "屁眼实况") && !curPartAnatSig.includes("_a1"))
            );

            if (!isPartMutatedNow && HAS_ORIGINAL_DEFAULT_IMG.has(item.editKey)) {
                const defKeyStg = normalizeImgKey(`${item.editKey}_${stageNum}`);
                const defKeyBase = normalizeImgKey(item.editKey);
                const exactDbDefault = queryImportedImage(defKeyStg) || (dbKeyIndexSet.has(defKeyStg) ? defKeyStg : "") || (stageNum === 1 ? (queryImportedImage(defKeyBase) || (dbKeyIndexSet.has(defKeyBase) ? defKeyBase : "")) : "");
                if (exactDbDefault && !crossChatRandomPool.includes(exactDbDefault)) {
                    crossChatRandomPool.push(exactDbDefault);
                }
            }

            const manualOff = partRandomOffsetMap[item.editKey] || 0;
            const allCombined = [...new Set([...currentChatImgs, ...crossChatRandomPool])];
            const chatLen = safeCtx()?.chat?.length || 1;
            const justGeneratedThisFloor = (curVars._lastImgGenKey === item.editKey && curVars._lastImgGenFloor === chatLen);

            if (manualOff > 0 && allCombined.length > 1) {
                const pickIdx = manualOff % allCombined.length;
                pushValid(allCombined[pickIdx]);
                allCombined.forEach(s => pushValid(s));
            } else if (justGeneratedThisFloor && currentChatImgs.length > 0) {
                currentChatImgs.forEach(s => pushValid(s));
                crossChatRandomPool.forEach(s => pushValid(s));
            } else if (currentChatImgs.length > 0) {
                if (currentChatImgs.length > 1 && userSettings.poolRandomEnabled !== false) {
                    const pickLocal = (sessionRandomSeed + chatLen) % currentChatImgs.length;
                    pushValid(currentChatImgs[pickLocal]);
                }
                currentChatImgs.forEach(s => pushValid(s));
                crossChatRandomPool.forEach(s => pushValid(s));
            } else if (crossChatRandomPool.length > 1 && userSettings.poolRandomEnabled !== false) {
                const topTierCount = Math.min(crossChatRandomPool.length, Math.max(1, activePoolEntries.filter(e => e.score >= (activePoolEntries[0]?.score || 60) - 12).length));
                let keyHash = 0;
                for (let i = 0; i < item.editKey.length; i++) keyHash = (keyHash * 31 + item.editKey.charCodeAt(i)) % 997;
                const randIdx = (sessionRandomSeed + chatLen * 7 + keyHash) % topTierCount;
                pushValid(crossChatRandomPool[randIdx]);
                crossChatRandomPool.forEach(s => pushValid(s));
            } else {
                allCombined.forEach(s => pushValid(s));
            }

            if (!isPartMutatedNow && HAS_ORIGINAL_DEFAULT_IMG.has(item.editKey)) {
                pushValid(`${item.editKey}_${stageNum}`);
                candidates.push(
                    `${baseFolder}/${item.editKey}_${stageNum}.webp`,
                    `${baseFolder}/${item.editKey}_${stageNum}.png`,
                    `${baseFolder}/${item.editKey}_${stageNum}.jpg`
                );
            }
            for (let s = stageNum; s >= 1; s--) {
                const pKey = getGlobalPinKey(item.editKey, s);
                if (userSettings.globalPinnedStageImgs?.[pKey]) pushValid(pKey);
                if (stageMap[s]) pushValid(stageMap[s]);
                const scopedKeyS = getProtagScopedImgKey(item.editKey, s);
                pushValid(scopedKeyS);
            }
            if (!isPartMutatedNow && HAS_ORIGINAL_DEFAULT_IMG.has(item.editKey)) {
                for (let s = stageNum - 1; s >= 1; s--) {
                    pushValid(`${item.editKey}_${s}`);
                    candidates.push(
                        `${baseFolder}/${item.editKey}_${s}.webp`,
                        `${baseFolder}/${item.editKey}_${s}.png`,
                        `${baseFolder}/${item.editKey}_${s}.jpg`
                    );
                }
                candidates.push(
                    `${baseFolder}/${item.editKey}.webp`,
                    `${baseFolder}/${item.editKey}.png`,
                    `${baseFolder}/${item.editKey}.jpg`
                );
            }
            return [...new Set(candidates)];
        }


📍 第二处替换：生图入池时传入当前按钮描述（仅改 1 行！）

按 Ctrl + F 搜索：

   const poolRefKey = await registerImageToReusablePool(item.editKey, realStageIdx, finalSrc, lockedCharNameAtStart, { clientName: item.clientName });


把这一行替换成（加上 itemDesc: item.desc）：

   const poolRefKey = await registerImageToReusablePool(item.editKey, realStageIdx, finalSrc, lockedCharNameAtStart, { clientName: item.clientName, itemDesc: item.desc });


📍 第三处替换：升级「带后台悬浮进度条、断点续传、智能隐藏局部图衣服外貌」的图池管理器

按 Ctrl + F 搜索：

   function openReusablePoolManagerModal(initFilterPart = "ALL", initFilterSpecies = _poolFilterSpecies) {


往下找到这个函数结束的地方（也就是在 let editingPatchIdx = null; 的正上方）：

               document.body.appendChild(ov);
               renderPoolContent();
           }


           let editingPatchIdx = null;


把整个 openReusablePoolManagerModal 函数删掉，粘贴下面这段全新升级的代码（内置了：悬浮进度条、关窗后台继续识图、已识别自动打 🤖已识 绿标跳过、局部图自动隐藏头发和衣服选项、一键清洗旧局部图上的衣服外貌脏标签、一键导出/导入图池标记备份）：

        // =========================================================================
        // 🤖 全局后台 AI 识图队列（关掉弹窗也在后台继续跑，每张跑完立即永久存盘！）
        // =========================================================================
        window.__stVisionQueueState = window.__stVisionQueueState || {
            isRunning: false,
            isPaused: false,
            abortFlag: false,
            total: 0,
            current: 0,
            success: 0,
            currentTitle: ""
        };

        function renderFloatingVisionProgressWidget() {
            const st = window.__stVisionQueueState;
            let bar = document.getElementById("st-vision-floating-bar");
            if (!st.isRunning) {
                if (bar) bar.style.display = "none";
                return;
            }
            if (!bar) {
                bar = document.createElement("div");
                bar.id = "st-vision-floating-bar";
                bar.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:2147483647;width:92vw;max-width:440px;background:linear-gradient(155deg,rgba(26,11,42,0.98),rgba(10,4,18,0.99));border:2px solid #ec4899;border-radius:14px;padding:10px 14px;color:#fff;box-shadow:0 12px 40px rgba(0,0,0,0.92),0 0 20px rgba(236,72,153,0.45);font-family:'Microsoft YaHei',sans-serif;font-size:12px;";
                document.body.appendChild(bar);
            }
            const pct = st.total > 0 ? Math.round((st.current / st.total) * 100) : 0;
            bar.style.display = "block";
            bar.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;">
                    <span style="font-weight:bold;color:#fde047;">🤖 AI 看图识图中 (${st.current}/${st.total} · ${pct}%)</span>
                    <div style="display:flex;gap:5px;">
                        <button type="button" id="st-vf-pause" style="background:${st.isPaused ? '#10b981' : '#f59e0b'};color:#111;border:none;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:bold;cursor:pointer;">${st.isPaused ? "▶️继续" : "⏸️暂停"}</button>
                        <button type="button" id="st-vf-stop" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:bold;cursor:pointer;">⏹️停止(已存${st.success}张)</button>
                    </div>
                </div>
                <div style="width:100%;height:8px;background:rgba(0,0,0,0.8);border:1px solid rgba(255,255,255,0.2);border-radius:99px;overflow:hidden;margin-bottom:5px;">
                    <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#ec4899,#8b5cf6,#06b6d4);transition:width 0.25s ease;"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#fbcfe8;">
                    <span>🔍 正在识别：<b>${st.currentTitle || "准备中..."}</b></span>
                    <span style="color:#80ed99;">💾 关窗不影响，每张即存</span>
                </div>
            `;
            bar.querySelector("#st-vf-pause").onclick = () => {
                st.isPaused = !st.isPaused;
                renderFloatingVisionProgressWidget();
            };
            bar.querySelector("#st-vf-stop").onclick = () => {
                st.abortFlag = true;
                st.isRunning = false;
                renderFloatingVisionProgressWidget();
                showToast(`⏹️ 已停止识图！已完成的 ${st.success} 张图均已永久存盘，下次点击将直接从断点继续！`, "info", 3800);
            };
        }

        function openReusablePoolManagerModal(initFilterPart = "ALL", initFilterSpecies = _poolFilterSpecies) {
            _poolFilterSpecies = initFilterSpecies;
            const old = document.getElementById("st-pool-mgr-modal");
            if (old) old.remove();

            const escHtml = (str) => safeStr(str).replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">").replace(/"/g, """);

            let pool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
            let filterKey = initFilterPart || "ALL";
            let filterStage = "ALL";
            let filterClean = "ALL";
            let filterSpecies = initFilterSpecies || "ALL";
            const selectedPoolIds = new Set();

            const SPECIES_OPTIONS_HTML = `
                <option value="human">👩 普通人类</option>
                <option value="monster_girl">👾 亚人/魔物娘</option>
                <option value="undead_ghost">👻 鬼怪/女鬼</option>
                <option value="succubus_demon">😈 魅魔(角/尾)</option>
                <option value="lamia_snaketail">🐍 美女蛇(蛇尾)</option>
                <option value="mermaid_fishtail">🧜‍♀️ 美人鱼(鱼尾)</option>
                <option value="insect_arachne">🕷️ 虫族/蜘蛛娘</option>
                <option value="slime_fluid">🫧 史莱姆/流体</option>
                <option value="tentacle_morph">🐙 触手娘/章鱼娘</option>
                <option value="eldritch_horror">👁️ 克苏鲁/肉块怪</option>
                <option value="cyber_doll">🤖 机械/关节人偶</option>
                <option value="plant_alraune">🌺 花妖/藤蔓娘</option>
                <option value="harpy_bird">🦅 哈比鸟娘</option>
                <option value="centaur_horse">🐎 半人马娘</option>
                <option value="livestock_pig">🐷 母猪/家畜形态</option>
                <option value="dragongirl">🐉 龙娘(角/龙尾)</option>
                <option value="catgirl">🐱 猫娘</option>
                <option value="foxgirl">🦊 狐娘</option>
                <option value="dogwolf_girl">🐺 犬/狼娘</option>
                <option value="cowgirl">🐄 乳牛娘</option>
                <option value="bunnygirl">🐰 兔耳娘</option>
                <option value="elf">🧝‍♀️ 精灵耳</option>
                <option value="angel">👼 天使翼</option>
            `;

            function getImmediateValidImgUrl(p) {
                if (!p) return "";
                if (p.diskPath && (p.diskPath.startsWith("/") || p.diskPath.startsWith("http") || p.diskPath.startsWith("data:"))) {
                    return p.diskPath;
                }
                const rawKey = safeStr(p.dbKey).trim();
                if (rawKey.startsWith("data:") || rawKey.startsWith("http") || rawKey.startsWith("blob:") || rawKey.startsWith("/")) {
                    return rawKey;
                }
                const memHit = queryImportedImage(rawKey);
                if (memHit && (memHit.startsWith("data:") || memHit.startsWith("http") || memHit.startsWith("blob:") || memHit.startsWith("/"))) {
                    return memHit;
                }
                return "";
            }

            function refreshActiveButtonsPoolMatch() {
                if (curVars && curVars.按钮详情 && typeof curVars.按钮详情 === "object") {
                    Object.keys(curVars.按钮详情).forEach(k => {
                        if (curVars.按钮详情[k]) {
                            delete curVars.按钮详情[k].forceLatestImg;
                            delete curVars.按钮详情[k].imgUrl;
                            delete curVars.按钮详情[k].stageImgs;
                        }
                    });
                }
                Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
                latestStatus = getFallbackData();
            }

            function applyDnaAndOrganConfigToPoolItem(p, targetSp, eyeCnt, breastCnt, pussyCnt, anusCnt, univMode, hairCol = "", bodySz = "", skinCol = "", extraCfg = {}) {
                if (!p) return;
                const tier = getPartCategoryTier(p.editKey);

                // ★ 如果是内部剖切图或纯微观局部器官图，严禁写入头发、身高、胸围和外衣！
                if (tier === "INTERNAL" || tier === "MICRO_ORGAN") {
                    p.lockedTraits = (p.lockedTraits && typeof p.lockedTraits === "object") ? { ...p.lockedTraits } : {};
                    if (skinCol) p.lockedTraits.skinCol = skinCol;
                    if (pussyCnt && pussyCnt !== "KEEP") p.lockedTraits.pussiesCount = Number(pussyCnt) || 1;
                    if (anusCnt && anusCnt !== "KEEP") p.lockedTraits.anusesCount = Number(anusCnt) || 1;
                    if (extraCfg.penisCnt !== undefined && extraCfg.penisCnt !== "KEEP") p.lockedTraits.penisesCount = Number(extraCfg.penisCnt) || 0;
                    if (univMode && univMode !== "KEEP") p.universalMode = univMode;
                    sanitizePoolItemByPartTier(p);
                    p.manualLocked = true;
                    p.goldenSnap = JSON.parse(JSON.stringify({
                        editKey: p.editKey, stageNum: p.stageNum, isPureClean: p.isPureClean, hasCum: p.hasCum, isDuoSex: p.isDuoSex,
                        universalMode: p.universalMode || "auto", charName: p.charName, dna: p.dna, fullDna: p.fullDna, skinDna: p.skinDna,
                        speciesSig: p.speciesSig, partScopeSig: p.partScopeSig, wearSig: p.wearSig, lockedTraits: p.lockedTraits,
                        aiVisionTagged: p.aiVisionTagged
                    }));
                    return;
                }

                p.lockedTraits = (p.lockedTraits && typeof p.lockedTraits === "object") ? { ...p.lockedTraits } : {};
                let baseDna = safeStr(extraCfg.rawCustomDna || p.fullDna || p.dna || "1girl, solo, black hair, long straight hair, black eyes, slender girl body, medium breasts, pale white skin");

                OPEN_MORPH_DICTIONARY.forEach(m => {
                    m.en.split(",").forEach(part => {
                        const pt = part.trim();
                        if (pt.length > 3) baseDna = baseDna.replace(new RegExp(pt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*,?", "gi"), "");
                    });
                });
                baseDna = baseDna
                    .replace(/\d+(?:\.\d+)?::[^:]*?(?:eyes|cyclops|breasts|pussy|pussies|vaginas|anus|anuses|assholes|futanari|penis|arms|limbless|stomach mouth|mouths|tongues|fangs|translucent|spider web)[^:]*?::\s*,?\s*/gi, "")
                    .replace(/\(?(\b(?:one-eyed|cyclops|three eyes|third eye on forehead|four eyes|two pairs of eyes on face|six eyes|eight eyes|extra eyes on face|multiple glowing eerie eyes on body|three breasts|3 breasts|four breasts|4 breasts|two pairs of breasts|six breasts|6 breasts|eight breasts|8 breasts|three pairs of breasts|multiple rows of breasts|multiple breasts|double pussy|two vaginas|three vaginas|3 pussies|four vaginas|4 pussies|multiple pussies all over body|double anus|two assholes|three anuses|futanari|double penis|two penises|erect penis|stomach mouth|extra mouth on abdomen|multiple mouths|two mouths|multiple tongues|two long tongues|long forked snake tongue|extremely long red tongue|sharp fangs|rows of sharp teeth|multiple arms|four arms|six arms|eight arms|limbless torso only|translucent skin|see-through abdomen showing internal womb|sticky pink spider web threads|ghost girl|supernatural apparition|monster girl|demi-human)\b)(?::\d+(?:\.\d+)?)?\)?\s*,?\s*/gi, "");

                const stripDictTags = (dictList) => {
                    dictList.forEach(it => {
                        it.enTags.split(",").map(s => s.trim()).filter(Boolean).forEach(t => {
                            const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                            baseDna = baseDna.replace(new RegExp(`\\b${esc}\\b\\s*,?`, "gi"), "");
                        });
                    });
                };

                if (hairCol && tier === "FULL_APPEARANCE") {
                    stripDictTags(FEATURE_DICT.hairColors);
                    baseDna = baseDna.replace(/\b(?:black|silver|white|blonde|golden|yellow|pink|purple|violet|blue|cyan|aqua|red|crimson|brown|green|grey|gray|multicolored|streaked|gradient)\s+hair\b\s*,?/gi, "") + ", " + hairCol;
                    const hcHit = FEATURE_DICT.hairColors.find(x => x.enTags === hairCol || x.id === hairCol || x.rx.test(hairCol));
                    if (hcHit) p.lockedTraits.hairColorId = hcHit.id;
                }
                if (extraCfg.hairStyle && tier === "FULL_APPEARANCE") {
                    stripDictTags(FEATURE_DICT.hairStyles);
                    baseDna = baseDna.replace(/\b(?:long straight hair|twintails|twin tails|two side up|ponytail|high ponytail|hime cut|blunt bangs|hair bun|double buns|braided hair|twin braids|short hair|bob cut|long wavy hair|curly hair|messy hair|wet hair|disheveled hair)\b\s*,?/gi, "") + ", " + extraCfg.hairStyle;
                    const hsHit = FEATURE_DICT.hairStyles.find(x => x.enTags === extraCfg.hairStyle || x.id === extraCfg.hairStyle || x.rx.test(extraCfg.hairStyle));
                    if (hsHit) p.lockedTraits.hairStyleId = hsHit.id;
                }
                if (extraCfg.heightEn || bodySz) {
                    const hInput = extraCfg.heightEn || bodySz;
                    const hHit = FEATURE_DICT.heightTiers.find(x => hInput.includes(x.enTags) || x.id === hInput || x.rx.test(hInput));
                    if (hHit) {
                        stripDictTags(FEATURE_DICT.heightTiers);
                        baseDna = baseDna.replace(/\b(?:petite loli body|very short stature|childlike small frame|petite slender girl|short stature|delicate small frame|slender girl body|average height|balanced proportions|tall slender female|long legs|model proportions|tall stature|tall voluptuous mature female body|wide hips|thick thighs|curvy figure|petite slender frame|voluptuous curvy frame|slender frame)\b\s*,?/gi, "") + ", " + hHit.enTags;
                        p.lockedTraits.heightId = hHit.id;
                    }
                }
                if (extraCfg.bustEn || bodySz) {
                    const bInput = extraCfg.bustEn || bodySz;
                    const bHit = FEATURE_DICT.bustTiers.find(x => bInput.includes(x.enTags) || x.id === bInput || x.rx.test(bInput));
                    if (bHit) {
                        stripDictTags(FEATURE_DICT.bustTiers);
                        baseDna = baseDna.replace(/\b(?:flat chest|very small breasts|petite chest|small breasts|perky small chest|modest breasts|medium breasts|shapely breasts|perky breasts|large breasts|full voluptuous breasts|heavy cleavage|huge breasts|gigantic breasts|massive tits|overflowing cleavage)\b\s*,?/gi, "") + ", " + bHit.enTags;
                        p.lockedTraits.bustId = bHit.id;
                    }
                }
                if (skinCol) {
                    baseDna = baseDna.replace(/\b(?:pale white skin|pale cold white skin|dark skin|glossy tan skin|pink skin|pale blue skin|green skin)\b\s*,?/gi, "") + ", " + skinCol;
                    p.lockedTraits.skinCol = skinCol;
                }

                const extraAdd = [];
                const curSpBefore = getPrimarySpeciesCategoryId(p.fullDna || p.dna || "", p.speciesSig || "");
                const effSp = (targetSp && targetSp !== "KEEP") ? targetSp : curSpBefore;
                if (effSp && effSp !== "human") {
                    const dictHit = OPEN_MORPH_DICTIONARY.find(x => x.id === effSp);
                    if (dictHit) extraAdd.push(dictHit.en);
                }

                const curOrgBefore = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""}`);
                const effEye = (eyeCnt && eyeCnt !== "KEEP") ? String(eyeCnt) : String(curOrgBefore.eyes.bodyEyes ? "multi" : curOrgBefore.eyes.count);
                const effBreast = (breastCnt && breastCnt !== "KEEP") ? String(breastCnt) : String(curOrgBefore.breasts.count);
                const effPussy = (pussyCnt && pussyCnt !== "KEEP") ? String(pussyCnt) : String(curOrgBefore.pussies.count);
                const effAnus = (anusCnt && anusCnt !== "KEEP") ? String(anusCnt) : String(curOrgBefore.anuses.count);

                if (effEye !== "2") {
                    if (effEye === "1") extraAdd.push("1.35::one-eyed, cyclops, single eye::");
                    else if (effEye === "3") extraAdd.push("1.35::three eyes, third eye on forehead::");
                    else if (effEye === "4") extraAdd.push("1.35::four eyes, extra eyes on face::");
                    else if (effEye === "6") extraAdd.push("1.4::six eyes on face, extra eyes on face::");
                    else if (effEye === "multi") extraAdd.push("multiple glowing eerie eyes on body");
                }
                if (effBreast !== "2") {
                    baseDna = baseDna.replace(/\b(?:medium breasts|small breasts|flat chest|large breasts|huge breasts)\b\s*,?/gi, "");
                    if (effBreast === "3") extraAdd.push("1.25::three breasts::");
                    else if (effBreast === "4") extraAdd.push("1.15::four breasts::");
                    else if (effBreast === "6") extraAdd.push("1.25::six breasts, three pairs of breasts::");
                    else if (effBreast === "8") extraAdd.push("1.3::eight breasts, multiple rows of breasts::");
                    else if (effBreast === "multi") extraAdd.push("1.3::multiple breasts, multiple rows of breasts::");
                }
                if (effPussy !== "1") {
                    if (effPussy === "2") extraAdd.push("1.3::double pussy::");
                    else if (effPussy === "3") extraAdd.push("1.4::three vaginas::");
                    else if (effPussy === "4") extraAdd.push("1.4::four vaginas::");
                    else if (effPussy === "multi") extraAdd.push("1.6::multiple pussies all over body::");
                }
                if (effAnus !== "1") {
                    if (effAnus === "2") extraAdd.push("1.4::double anus::");
                    else if (effAnus === "3") extraAdd.push("1.5::three anuses::");
                }
                if (p.wearSig) {
                    const wParsed = parseStructuredPoolTraits(p.wearSig);
                    if (wParsed.clothEn) extraAdd.push(wParsed.clothEn);
                }

                const finalDna = [...new Set([...baseDna.split(","), ...extraAdd].map(s => s.trim()).filter(Boolean))].join(", ");
                p.fullDna = finalDna.slice(0, 320);
                p.dna = getHeadOnlyDnaTags(finalDna).slice(0, 110);
                p.skinDna = getSkinOnlyDnaTags(finalDna, true).slice(0, 240);

                const finalParsed = parseStructuredPoolTraits(`${p.fullDna} ${p.wearSig || ""}`, p.lockedTraits);
                p.lockedTraits = {
                    tierType: tier,
                    heightId: p.lockedTraits.heightId || finalParsed.heightId,
                    bustId: p.lockedTraits.bustId || finalParsed.bustId,
                    hairColorId: tier === "FULL_APPEARANCE" ? (p.lockedTraits.hairColorId || finalParsed.hairColorId) : undefined,
                    hairStyleId: tier === "FULL_APPEARANCE" ? (p.lockedTraits.hairStyleId || finalParsed.hairStyleId) : undefined,
                    skinCol: p.lockedTraits.skinCol || (/dark skin|tan/i.test(p.fullDna) ? "dark skin, glossy tan skin" : (/pink skin/i.test(p.fullDna) ? "pink skin" : "pale white skin"))
                };

                const calcSp = getSpeciesSignatureFromDna(finalDna);
                const traitsOnly = calcSp.split("|").filter(x => x.startsWith("trait_"));
                p.speciesSig = effSp === "human" ? (traitsOnly.length ? ["monster_girl", ...traitsOnly].join("|") : "human") : [effSp, ...traitsOnly].join("|");

                if (univMode && univMode !== "KEEP") {
                    p.universalMode = univMode;
                    p.isUniversalOrgan = (univMode === "all" || UNIVERSAL_LOCAL_PARTS.has(p.editKey));
                }
                p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna, p.wearSig || "", p.lockedTraits);
                p.manualLocked = true;
                p.goldenSnap = JSON.parse(JSON.stringify({
                    editKey: p.editKey, stageNum: p.stageNum, isPureClean: p.isPureClean, hasCum: p.hasCum, isDuoSex: p.isDuoSex,
                    universalMode: p.universalMode || "auto", charName: p.charName, dna: p.dna, fullDna: p.fullDna, skinDna: p.skinDna,
                    speciesSig: p.speciesSig, partScopeSig: p.partScopeSig, wearSig: p.wearSig, lockedTraits: p.lockedTraits,
                    aiVisionTagged: p.aiVisionTagged
                }));
            }

            // ★ 升级版 AI 视觉看图：带 25 秒超时保护 + 按三级部位智能分流 Prompt（局部图绝不识别外衣和头发！）
            async function callVisionApiForPoolImage(pItem) {
                let rawImgUrl = getImmediateValidImgUrl(pItem);
                if (!rawImgUrl && pItem.dbKey) rawImgUrl = await fetchImageAsyncFromDB(pItem.dbKey);
                if (!rawImgUrl) throw new Error("无法读取该图片的图像数据");

                const thumbBase64 = await new Promise((resolve) => {
                    const img = new Image();
                    img.crossOrigin = "anonymous";
                    img.onload = () => {
                        try {
                            const maxD = 360;
                            let w = img.naturalWidth || 360, h = img.naturalHeight || 360;
                            if (w > maxD || h > maxD) {
                                if (w > h) { h = Math.round(h * (maxD / w)); w = maxD; }
                                else { w = Math.round(w * (maxDim / h)); h = maxD; }
                            }
                            const cvs = document.createElement("canvas");
                            cvs.width = w; cvs.height = h;
                            cvs.getContext("2d").drawImage(img, 0, 0, w, h);
                            resolve(cvs.toDataURL("image/jpeg", 0.78));
                        } catch (e) { resolve(rawImgUrl.startsWith("data:") ? rawImgUrl : ""); }
                    };
                    img.onerror = () => resolve(rawImgUrl.startsWith("data:") ? rawImgUrl : "");
                    img.src = rawImgUrl;
                });

                const { chatUrl } = getNormalizedEndpoints(userSettings.apiUrl);
                if (!chatUrl || !userSettings.apiKey) {
                    throw new Error("请先在【⚙️设置 -> 四、独立副API】中填写支持看图(Vision)的 API 地址和 Key！");
                }

                const tier = getPartCategoryTier(pItem.editKey);
                let sysPrompt = "";
                if (tier === "INTERNAL") {
                    sysPrompt = `你是二次元内窥解剖断面图识别器。该图属于【${pItem.editKey}】（内部器官剖切图，无外貌无服装）。请观察画面并严格只输出纯JSON：
{"stageNum": 1至6的整数(1=干净无精液, 2=微红或少量精子, 3=灌入精液, 4=被浓精填满鼓胀, 5=重度脱垂或多重受精, 6=彻底崩坏或异种寄生), "cleanState": "clean"(无精液) 或 "cum"(有白色精液/精子) 或 "duo"(有阳具顶入)}`;
                } else if (tier === "MICRO_ORGAN") {
                    sysPrompt = `你是二次元局部微距器官识别器。该图属于【${pItem.editKey}】局部特写（无头部、无全身外衣，严禁输出任何发色或外衣词汇！）。请观察画面并严格只输出纯JSON：
{"stageNum": 1至6的整数(1=紧闭完好干爽, 2=微张红肿透明爱液, 3=外翻或流淌白浊, 4=松弛洞开合不拢漏精, 5=内壁脱垂外翻或脱肛, 6=彻底崩坏烂肉洞), "skinCol": "pale white skin" 或 "dark skin, glossy tan skin" 或 "pink skin" 或 "pale blue skin", "cleanState": "clean"(纯洁无精液单人) 或 "cum"(有白色精液/淫水/尿液) 或 "duo"(有阳具插入), "localModCn": "若画面中有跳蛋/假阳具/乳环/阴唇环/贞操带/淫纹/正字涂鸦则写中文词，无则填空字符串", "organCount": 1或2(单穴单菊填1，并排双小穴或双菊穴填2)}`;
                } else {
                    sysPrompt = `你是二次元插画外貌与穿搭识别器。该图属于【${pItem.editKey}】。请观察画面严格只输出纯JSON：
{"stageNum": 1至6的整数(1=整洁端庄无精液, 2=微乱羞怯薄汗, 3=半脱走光或湿透, 4=暴露沾染白浊精液, 5=重度撕裂阿嘿颜漏精, 6=彻底崩坏母畜), "hairColorId": "black/silver/blonde/pink/brown/blue/red/purple/green/grey/multicolor选一", "hairStyleId": "long_straight/twintails/ponytail/hime_cut/long_wavy/short_bob/braid/bun/disheveled选一", "heightId": "loli_tiny/short_petite/medium_standard/tall_slender/tall_voluptuous选一", "bustId": "flat/small/medium/large/huge选一", "skinCol": "pale white skin 或 dark skin, glossy tan skin 或 pink skin", "wearCn": "画面中具体衣服/丝袜/鞋子中文概括", "enTags": "对应英文Danbooru服装Tag", "cleanState": "clean/cum/duo选一"}`;
                }

                const userContent = thumbBase64 && thumbBase64.startsWith("data:image/")
                    ? [{ type: "text", text: `部位：【${pItem.editKey}】。请输出纯JSON：` }, { type: "image_url", image_url: { url: thumbBase64 } }]
                    : `部位：【${pItem.editKey}】，已有标签：${pItem.wearSig || ""}。请输出纯JSON：`;

                const ctrl = new AbortController();
                const timeoutId = setTimeout(() => ctrl.abort(), 25000);
                try {
                    const res = await fetch(chatUrl, {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${userSettings.apiKey}` },
                        body: JSON.stringify({
                            model: userSettings.apiModel || "gpt-4o-mini",
                            messages: [{ role: "system", content: sysPrompt }, { role: "user", content: userContent }],
                            temperature: 0.15,
                            stream: false
                        }),
                        signal: ctrl.signal
                    });
                    const data = JSON.parse(await res.text());
                    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
                    return repairAndParseJson(data?.choices?.[0]?.message?.content || "");
                } finally {
                    clearTimeout(timeoutId);
                }
            }

            // 将单张 AI 识图结果直接写入图片对象并永久保存
            function applyAiVisionResultToItem(p, res) {
                if (!p || !res || typeof res !== "object") return false;
                const tier = getPartCategoryTier(p.editKey);
                if (typeof res.stageNum === "number" && res.stageNum >= 1 && res.stageNum <= 6) {
                    p.stageNum = Math.round(res.stageNum);
                }
                if (res.cleanState === "clean") { p.isPureClean = (p.stageNum === 1); p.hasCum = false; p.isDuoSex = false; }
                else if (res.cleanState === "cum") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = false; if (p.stageNum === 1) p.stageNum = 2; }
                else if (res.cleanState === "duo") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = true; if (p.stageNum === 1) p.stageNum = 2; }

                p.aiVisionTagged = true;

                if (tier === "INTERNAL") {
                    applyDnaAndOrganConfigToPoolItem(p, "human", 2, 2, 1, 1, "all");
                } else if (tier === "MICRO_ORGAN") {
                    p.wearSig = safeStr(res.localModCn).trim();
                    const orgCnt = Number(res.organCount) === 2 ? 2 : 1;
                    applyDnaAndOrganConfigToPoolItem(
                        p, "KEEP", 2, 2,
                        (p.editKey === "小穴实况" || p.editKey === "阴蒂尿道") ? orgCnt : 1,
                        p.editKey === "屁眼实况" ? orgCnt : 1,
                        "auto", "", "", res.skinCol || "pale white skin"
                    );
                } else {
                    const hcHit = FEATURE_DICT.hairColors.find(x => x.id === res.hairColorId);
                    const hsHit = FEATURE_DICT.hairStyles.find(x => x.id === res.hairStyleId);
                    const hHit = FEATURE_DICT.heightTiers.find(x => x.id === res.heightId);
                    const bHit = FEATURE_DICT.bustTiers.find(x => x.id === res.bustId);
                    if (res.wearCn) p.wearSig = safeStr(res.wearCn).slice(0, 90);
                    const customDna = [p.fullDna || "", res.enTags || ""].filter(Boolean).join(", ");
                    applyDnaAndOrganConfigToPoolItem(
                        p, "KEEP", "KEEP", "KEEP", "KEEP", "KEEP", "KEEP",
                        hcHit ? hcHit.enTags : "",
                        [hHit ? hHit.enTags : "", bHit ? bHit.enTags : ""].filter(Boolean).join(", "),
                        res.skinCol || "",
                        {
                            hairStyle: hsHit ? hsHit.enTags : "",
                            heightEn: hHit ? hHit.enTags : "",
                            bustEn: bHit ? bHit.enTags : "",
                            rawCustomDna: customDna
                        }
                    );
                }
                return true;
            }

            // 启动后台批量 AI 看图队列（支持关掉弹窗继续跑、断点续传、每张跑完即时保存）
            async function startBackgroundVisionQueue(targetList) {
                const st = window.__stVisionQueueState;
                if (st.isRunning) {
                    showToast("⏳ 后台已有 AI 识图任务正在运行中（请看屏幕底部进度条）！", "info", 2800);
                    return;
                }
                if (!userSettings.apiUrl || !userSettings.apiKey) {
                    showToast("⚠️ 请先在【⚙️设置 -> 四、独立副API】中填写支持看图(Vision)的 API 地址和 Key！", "warn", 3500);
                    return;
                }
                st.isRunning = true;
                st.isPaused = false;
                st.abortFlag = false;
                st.total = targetList.length;
                st.current = 0;
                st.success = 0;
                renderFloatingVisionProgressWidget();

                for (let i = 0; i < targetList.length; i++) {
                    if (st.abortFlag) break;
                    while (st.isPaused && !st.abortFlag) {
                        await new Promise(r => setTimeout(r, 400));
                    }
                    if (st.abortFlag) break;

                    const p = targetList[i];
                    st.current = i + 1;
                    st.currentTitle = `${p.editKey} (#${i + 1})`;
                    renderFloatingVisionProgressWidget();

                    try {
                        const res = await callVisionApiForPoolImage(p);
                        if (applyAiVisionResultToItem(p, res)) {
                            st.success++;
                            // ★ 每识别完 1 张图，立即写入 localStorage + IndexedDB 金库！关掉窗口也绝不白跑！
                            saveSettings();
                        }
                    } catch (e) {
                        console.warn(`[AI看图跳过 #${i + 1}]:`, e);
                    }

                    // 如果图池弹窗还开着，每 3 张或最后 1 张自动刷新一次卡片绿标显示
                    if (document.getElementById("st-pool-mgr-modal") && (i % 3 === 0 || i === targetList.length - 1)) {
                        renderPoolContent();
                    }
                }

                st.isRunning = false;
                renderFloatingVisionProgressWidget();
                refreshActiveButtonsPoolMatch();
                if (document.getElementById("st-pool-mgr-modal")) renderPoolContent();
                renderBody();
                showToast(`🎉 AI 看图识图完成！成功识别并永久锁定 ${st.success}/${st.total} 张图片！`, "success", 4200);
            }

            const ov = document.createElement("div");
            ov.id = "st-pool-mgr-modal";
            ov.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,0.88);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:6px;";

            // ★ 智能变形单张编辑弹窗：小穴/屁眼/子宫自动隐藏不相关的头发和外衣选项！
            function openSingleItemEditDialog(p) {
                const oldEdit = document.getElementById("st-pool-item-edit-dlg");
                if (oldEdit) oldEdit.remove();

                sanitizePoolItemByPartTier(p);
                const tier = getPartCategoryTier(p.editKey);
                const isInternal = (tier === "INTERNAL");
                const isMicroOrgan = (tier === "MICRO_ORGAN");
                const isHeadlessWear = (tier === "HEADLESS_WEAR");
                const isFullApp = (tier === "FULL_APPEARANCE");

                const curPrimarySp = getPrimarySpeciesCategoryId(p.fullDna || p.dna || "", p.speciesSig || "");
                const curOrg = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""}`);
                const curUniv = p.universalMode || (isInternal ? "all" : "auto");
                const curTraits = parseStructuredPoolTraits(`${p.fullDna || ""} ${p.dna || ""} ${p.skinDna || ""} ${p.wearSig || ""}`, p.lockedTraits);
                const dnaLow = safeStr(p.fullDna || p.skinDna || p.dna).toLowerCase();
                const curSkinVal = p.lockedTraits?.skinCol || (/dark skin|tan/.test(dnaLow) ? "dark skin, glossy tan skin" : (/pink skin/.test(dnaLow) ? "pink skin" : (/blue skin/.test(dnaLow) ? "pale blue skin" : "pale white skin")));

                const allKeys = [...new Set([
                    "身份与背景", "肉体外貌", "当前姿势", "内心独白", "表里风评", "挂牌身价",
                    "骚口实况", "胸部实况", "小穴实况", "阴蒂尿道", "子宫实况", "屁眼实况",
                    "排卵周期", "受精断面", "精液归属", "孕肚进度",
                    "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具",
                    "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子",
                    "cockLove", "lust", "corr", "shame", "obey", "pleas", "精神沦陷", "媚药毒瘾",
                    "破瓜纪念", "六孔总账", "高潮总账", "射精总账", "露出总账",
                    ...pool.map(x => x?.editKey).filter(Boolean)
                ])];

                let summaryBannerHtml = "";
                if (isInternal) {
                    summaryBannerHtml = `<div style="color:#80ed99;font-weight:bold">🔬 【纯内窥解剖剖切图】无外貌与服装限制 · 全角色 Lv.${p.stageNum || 1} 100%直接通用</div>`;
                } else if (isMicroOrgan) {
                    summaryBannerHtml = `<div style="color:#7bdff2;font-weight:bold">🌸 【纯微观局部器官特写】已自动剥离头发与外衣标签 · 按「Lv.${p.stageNum || 1} + ${curSkinVal.includes('dark') ? '黑皮/小麦肤' : '白皙肤'} + ${p.isPureClean ? '无精纯洁' : '含精液/淫水'}」跨角色通用调用！</div>`;
                } else {
                    summaryBannerHtml = `<div style="color:#fff">${isFullApp ? `🎨 <b>${escHtml(curTraits.hairColorLabel)} · ${escHtml(curTraits.hairStyleLabel)}</b> ｜ ` : ""}📏 <b>${escHtml(curTraits.heightLabel)} · ${escHtml(curTraits.bustLabel)}</b> ｜ 👗 <b>${escHtml(p.wearSig || curTraits.clothLabels.join("·") || "通用未限服装")}</b></div>`;
                }

                const dlg = document.createElement("div");
                dlg.id = "st-pool-item-edit-dlg";
                dlg.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.86);display:flex;align-items:center;justify-content:center;padding:8px;backdrop-filter:blur(6px)";
                dlg.innerHTML = `
                    <div style="width:96vw;max-width:540px;max-height:92vh;overflow-y:auto;background:linear-gradient(155deg,#1f0d1d,#110712);border:1.5px solid #ff4d6d;border-radius:14px;padding:12px 14px;color:#fff;box-shadow:0 12px 42px rgba(0,0,0,0.95)">
                        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:7px;margin-bottom:8px">
                            <b style="color:#ff8fa3;font-size:13.5px">✏️ 图片特征标签 (${escHtml(p.editKey)}) ${p.aiVisionTagged ? '<span style="color:#80ed99;font-size:11px">(🤖AI已识)</span>' : ''}</b>
                            <div style="display:flex;gap:6px;align-items:center">
                                <button id="st-pme-ai-vision-btn" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);border:none;color:#fff;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:bold;cursor:pointer">🤖 AI看图自动填表</button>
                                <button id="st-pme-close" style="background:#ff003c;border:none;color:#fff;border-radius:6px;padding:2px 8px;font-size:13px;cursor:pointer">✕</button>
                            </div>
                        </div>

                        <div style="background:rgba(253,224,71,0.12);border:1px solid rgba(253,224,71,0.45);border-radius:8px;padding:6px 10px;margin-bottom:10px;font-size:11px;line-height:1.5">
                            <div style="color:#fde047;font-weight:bold">📌 当前此图已生效的调用规则：</div>
                            ${summaryBannerHtml}
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">📌 所属按钮部位：</label>
                                <select id="st-pme-key" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11.5px;font-weight:bold">
                                    ${allKeys.map(k => `<option value="${escHtml(k)}" ${p.editKey === k ? "selected" : ""}>${escHtml(k)}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">🎚️ 所属阶位 (Lv.1~6)：</label>
                                <select id="st-pme-stg" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11.5px">
                                    ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${Number(p.stageNum || 1) === n ? "selected" : ""}>Lv.${n} 阶位</option>`).join("")}
                                </select>
                            </div>
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">🧼 纯洁/精液状态：</label>
                                <select id="st-pme-clean" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11px">
                                    <option value="clean" ${p.isPureClean && !p.hasCum && !p.isDuoSex ? "selected" : ""}>✨ 纯洁无精单人图</option>
                                    <option value="cum" ${p.hasCum && !p.isDuoSex ? "selected" : ""}>💦 带有精液/淫水痕迹</option>
                                    <option value="duo" ${p.isDuoSex ? "selected" : ""}>🔞 含男根/双人性交</option>
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10.5px;color:#80ed99;display:block;margin-bottom:2px">🌐 跨角色通用范围：</label>
                                <select id="st-pme-univ" style="width:100%;background:#0d2118;color:#80ed99;border:1px solid rgba(128,237,153,0.5);border-radius:6px;padding:4px;font-size:11.5px;font-weight:bold">
                                    <option value="auto" ${curUniv === "auto" ? "selected" : ""}>🧩 按部位级别智能匹配(推荐)</option>
                                    <option value="all" ${curUniv === "all" ? "selected" : ""}>🌐 强制全角色无条件通用</option>
                                    <option value="char_only" ${curUniv === "char_only" ? "selected" : ""}>🔒 仅限该角色名专属</option>
                                </select>
                            </div>
                        </div>

                        ${!isInternal ? `
                        <div style="display:grid;grid-template-columns:${isFullApp ? '1fr 1fr 1fr' : '1fr 1fr'};gap:6px;margin-bottom:8px;background:rgba(103,232,249,0.07);border:1px solid rgba(103,232,249,0.3);border-radius:8px;padding:8px">
                            ${isFullApp ? `
                            <div>
                                <label style="font-size:10px;color:#67e8f9;font-weight:bold">🎨 头发颜色：</label>
                                <select id="st-pme-hair" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(103,232,249,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.hairColors.map(hc => `<option value="${hc.enTags}" ${curTraits.hairColorId === hc.id ? "selected" : ""}>${hc.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#f9a8d4;font-weight:bold">💇‍♀️ 发型款式：</label>
                                <select id="st-pme-hairstyle" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(249,168,212,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.hairStyles.map(hs => `<option value="${hs.enTags}" ${curTraits.hairStyleId === hs.id ? "selected" : ""}>${hs.label}</option>`).join("")}
                                </select>
                            </div>` : ""}
                            <div>
                                <label style="font-size:10px;color:#e2e8f0;font-weight:bold">🥛 肤色：</label>
                                <select id="st-pme-skin" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(255,255,255,0.3);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    <option value="pale white skin" ${curSkinVal === "pale white skin" ? "selected" : ""}>白皙肌肤</option>
                                    <option value="dark skin, glossy tan skin" ${curSkinVal.includes("dark skin") ? "selected" : ""}>小麦/黑皮</option>
                                    <option value="pink skin" ${curSkinVal === "pink skin" ? "selected" : ""}>粉嫩魔肤</option>
                                    <option value="pale blue skin" ${curSkinVal === "pale blue skin" ? "selected" : ""}>冰蓝冷肤</option>
                                </select>
                            </div>
                            ${(!isMicroOrgan) ? `
                            <div>
                                <label style="font-size:10px;color:#a7f3d0;font-weight:bold">📏 高矮体型：</label>
                                <select id="st-pme-height" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(167,243,208,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.heightTiers.map(h => `<option value="${h.enTags}" ${curTraits.heightId === h.id ? "selected" : ""}>${h.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#fda4af;font-weight:bold">🍒 胸围大小：</label>
                                <select id="st-pme-bust" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(253,164,175,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.bustTiers.map(b => `<option value="${b.enTags}" ${curTraits.bustId === b.id ? "selected" : ""}>${b.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#7bdff2;font-weight:bold">🧬 物种身份：</label>
                                <select id="st-pme-species" style="width:100%;background:#0e1b26;color:#7bdff2;border:1px solid rgba(123,223,242,0.5);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${SPECIES_OPTIONS_HTML}
                                </select>
                            </div>` : `
                            <div>
                                <label style="font-size:10px;color:#ffd166;font-weight:bold">🌺 局部器官数量：</label>
                                <select id="st-pme-pussies" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:4px;font-size:11px">
                                    <option value="1" ${curOrg.pussies.count === 1 ? "selected" : ""}>正常单穴/单菊</option>
                                    <option value="2" ${curOrg.pussies.count === 2 ? "selected" : ""}>罕见双小穴/双菊</option>
                                </select>
                            </div>`}
                        </div>

                        <div style="margin-bottom:10px">
                            <label style="font-size:10.5px;color:#fde047;font-weight:bold;display:block;margin-bottom:3px">
                                ${isMicroOrgan ? "🎛️ 局部肉改/道具标签 (如：跳蛋、乳环、淫纹、正字，无则留空以保持全通用)：" : "👗 衣服款式与特征标签 (如：水手服·黑丝、修女服，留空则不限衣服)："}
                            </label>
                            <input id="st-pme-wear" type="text" value="${escHtml(p.wearSig || "")}" placeholder="${isMicroOrgan ? '局部器官无需填外衣，有跳蛋/穿刺/淫纹可填在此处' : '输入服装款式，如：撕裂黑丝·白衬衫'}" style="width:100%;background:#1a0b18;color:#fde047;border:1.5px solid #f472b6;border-radius:6px;padding:6px 8px;font-size:11.5px;font-weight:bold;box-sizing:border-box" />
                        </div>` : ""}

                        <div style="display:flex;justify-content:flex-end;gap:8px">
                            <button id="st-pme-cancel" style="background:rgba(255,255,255,0.1);color:#ccc;border:none;border-radius:6px;padding:6px 14px;cursor:pointer;font-size:12px">取消</button>
                            <button id="st-pme-save" style="background:linear-gradient(135deg,#ff4d6d,#c9184a);color:#fff;border:none;border-radius:6px;padding:6px 16px;cursor:pointer;font-size:12px;font-weight:bold">💾 保存并永久锁存</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(dlg);
                const spSelectEl = dlg.querySelector("#st-pme-species");
                if (spSelectEl) spSelectEl.value = curPrimarySp;

                const visionBtn = dlg.querySelector("#st-pme-ai-vision-btn");
                if (visionBtn) {
                    visionBtn.onclick = async () => {
                        visionBtn.textContent = "⏳ AI看图中...";
                        visionBtn.disabled = true;
                        try {
                            const res = await callVisionApiForPoolImage(p);
                            if (applyAiVisionResultToItem(p, res)) {
                                saveSettings();
                                refreshActiveButtonsPoolMatch();
                                dlg.remove();
                                openSingleItemEditDialog(p);
                                renderPoolContent();
                                showToast("🤖 AI 看图识别成功并已自动永久保存！", "success", 2800);
                            }
                        } catch (err) {
                            showToast("⚠️ AI看图失败：" + (err.message || "请检查副API模型是否支持Vision看图"), "warn", 3500);
                        } finally {
                            if (visionBtn) { visionBtn.textContent = "🤖 AI看图自动填表"; visionBtn.disabled = false; }
                        }
                    };
                }

                dlg.querySelector("#st-pme-close").onclick = () => dlg.remove();
                dlg.querySelector("#st-pme-cancel").onclick = () => dlg.remove();
                dlg.querySelector("#st-pme-save").onclick = () => {
                    p.editKey = dlg.querySelector("#st-pme-key").value;
                    p.stageNum = Number(dlg.querySelector("#st-pme-stg").value) || 1;
                    const wearInp = dlg.querySelector("#st-pme-wear");
                    if (wearInp) p.wearSig = wearInp.value.trim();

                    const cleanVal = dlg.querySelector("#st-pme-clean").value;
                    if (cleanVal === "clean") { p.isPureClean = true; p.hasCum = false; p.isDuoSex = false; }
                    else if (cleanVal === "cum") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = false; }
                    else { p.isPureClean = false; p.hasCum = true; p.isDuoSex = true; }

                    const chosenUniv = dlg.querySelector("#st-pme-univ").value;
                    const chosenSp = dlg.querySelector("#st-pme-species")?.value || "KEEP";
                    const vCnt = dlg.querySelector("#st-pme-pussies")?.value || "KEEP";
                    const hairVal = dlg.querySelector("#st-pme-hair")?.value || "";
                    const hairStyleVal = dlg.querySelector("#st-pme-hairstyle")?.value || "";
                    const heightVal = dlg.querySelector("#st-pme-height")?.value || "";
                    const bustVal = dlg.querySelector("#st-pme-bust")?.value || "";
                    const skinVal = dlg.querySelector("#st-pme-skin")?.value || "";

                    applyDnaAndOrganConfigToPoolItem(p, chosenSp, "KEEP", "KEEP", vCnt, "KEEP", chosenUniv, hairVal, `${heightVal}, ${bustVal}`, skinVal, {
                        hairStyle: hairStyleVal,
                        heightEn: heightVal,
                        bustEn: bustVal
                    });

                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    dlg.remove();
                    renderPoolContent();
                    renderBody();
                    showToast(`🔒 已永久保存【${p.editKey} Lv.${p.stageNum}】到 IndexedDB 金库！`, "success", 2600);
                };
            }

            function renderPoolContent() {
                const oldGrid = ov.querySelector("#st-pool-grid");
                const savedScroll = oldGrid ? oldGrid.scrollTop : 0;

                pool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                const untaggedCount = pool.filter(x => x && !x.aiVisionTagged).length;
                const allKeys = [...new Set([
                    "身份与背景", "肉体外貌", "当前姿势", "内心独白",
                    "骚口实况", "胸部实况", "小穴实况", "阴蒂尿道", "子宫实况", "屁眼实况",
                    "排卵周期", "受精断面", "精液归属", "孕肚进度",
                    "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具",
                    "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子",
                    ...pool.map(x => x?.editKey).filter(Boolean)
                ])];

                const filtered = pool.filter(x => {
                    if (!x) return false;
                    if (filterKey !== "ALL" && x.editKey !== filterKey) return false;
                    if (filterStage !== "ALL" && String(x.stageNum || 1) !== filterStage) return false;
                    if (filterClean === "CLEAN" && (!x.isPureClean || x.hasCum || x.isDuoSex)) return false;
                    if (filterClean === "DIRTY" && (x.isPureClean && !x.hasCum && !x.isDuoSex)) return false;
                    if (filterClean === "UNTAGGED" && x.aiVisionTagged) return false;
                    if (filterSpecies !== "ALL") {
                        const primarySp = getPrimarySpeciesCategoryId(x.fullDna || x.dna || x.skinDna || "", x.speciesSig || "");
                        if (primarySp !== filterSpecies) return false;
                    }
                    return true;
                });

                const totalPages = Math.max(1, Math.ceil(filtered.length / POOL_PAGE_SIZE));
                if (_poolCurrentPage > totalPages) _poolCurrentPage = totalPages;
                if (_poolCurrentPage < 1) _poolCurrentPage = 1;
                const pageStart = (_poolCurrentPage - 1) * POOL_PAGE_SIZE;
                const pageItems = filtered.slice(pageStart, pageStart + POOL_PAGE_SIZE);

                const gridTemplateCss = _poolGridCols === 4
                    ? "repeat(4, minmax(0, 1fr))"
                    : (_poolGridCols === 3 ? "repeat(3, minmax(0, 1fr))" : "repeat(2, minmax(0, 1fr))");
                const thumbHeightPx = _poolGridCols === 4 ? 78 : (_poolGridCols === 3 ? 98 : 132);
                const cardTotalMinHeight = thumbHeightPx + 32;
                const isDenseView = (_poolGridCols >= 3);
                const qState = window.__stVisionQueueState;

                ov.innerHTML = `
                    <div style="width:98vw;max-width:960px;height:92vh;max-height:92vh;display:flex;flex-direction:column;background:linear-gradient(160deg,#1a0b18,#0d060e);border:2px solid #67e8f9;border-radius:14px;padding:10px;color:#fff;box-shadow:0 20px 60px #000;box-sizing:border-box;overflow:hidden">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.12);flex-wrap:wrap;gap:4px;flex-shrink:0">
                            <div style="font-size:12.5px;font-weight:bold;color:#67e8f9">🗂️ 图池 (${pool.length}张 · 已识<span style="color:#80ed99">${pool.length - untaggedCount}</span>/未识<span style="color:#fde047">${untaggedCount}</span>)</div>
                            <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap">
                                <button id="st-pool-clean-local-tags" style="background:linear-gradient(135deg,#06b6d4,#3b82f6);color:#fff;border:none;border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer;font-weight:bold" title="一键清除所有小穴/屁眼/子宫等局部图上误标的衣服和发色标签">🧼 净化局部图</button>
                                <button id="st-pool-export-meta" style="background:rgba(166,227,161,0.2);color:#a6e3a1;border:1px solid #a6e3a1;border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer;font-weight:bold" title="导出所有图片的标记JSON备份">📤备份标记</button>
                                <button id="st-pool-import-meta" style="background:rgba(253,224,71,0.18);color:#fde047;border:1px solid #fde047;border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer;font-weight:bold">📥恢复标记</button>
                                <input id="st-pool-import-meta-file" type="file" accept=".json" style="display:none">
                                <button id="st-pool-col-switch" style="background:rgba(255,255,255,0.12);color:#fde047;border:1px solid #fde047;border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer">📱${_poolGridCols}列</button>
                                <button id="st-pool-fast-sel-tog" style="background:${_poolFastSelectMode ? 'linear-gradient(135deg,#f59e0b,#e11d48)' : 'rgba(255,255,255,0.1)'};color:#fff;border:1px solid ${_poolFastSelectMode ? '#fde047' : 'rgba(255,255,255,0.25)'};border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer">${_poolFastSelectMode ? "✅点图即选" : "⚡点图选"}</button>
                                <button id="st-pool-fold-toolbar" style="background:rgba(123,223,242,0.16);color:#7bdff2;border:1px solid rgba(123,223,242,0.4);border-radius:6px;padding:3px 7px;font-size:10px;cursor:pointer">${_poolToolbarExpanded ? "🔼收工具" : "🔽工具"}</button>
                                <button id="st-pool-close-btn" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:3px 9px;cursor:pointer;font-weight:bold;font-size:11px">✕</button>
                            </div>
                        </div>

                        <div style="display:${_poolToolbarExpanded ? 'flex' : 'none'};flex-direction:column;gap:5px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.1);flex-shrink:0">
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px">
                                <select id="st-pool-flt-key" style="background:#231123;color:#fde047;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL">📌 全部部位 (${pool.length}张)</option>
                                    ${allKeys.map(k => {
                                        const c = pool.filter(x => x?.editKey === k).length;
                                        return c > 0 || filterKey === k ? `<option value="${escHtml(k)}" ${filterKey === k ? "selected" : ""}>${escHtml(k)} (${c}张)</option>` : "";
                                    }).join("")}
                                </select>
                                <select id="st-pool-flt-species" style="background:#231123;color:#7bdff2;border:1px solid rgba(123,223,242,0.45);border-radius:5px;padding:3px 5px;font-size:10.5px;font-weight:bold">
                                    <option value="ALL" ${filterSpecies === "ALL" ? "selected" : ""}>🧬 全部物种身份</option>
                                    ${SPECIES_OPTIONS_HTML}
                                </select>
                                <select id="st-pool-flt-stg" style="background:#231123;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL" ${filterStage === "ALL" ? "selected" : ""}>🎚️ 全部阶位 (Lv.1~6)</option>
                                    ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${filterStage === String(n) ? "selected" : ""}>Lv.${n} 阶位</option>`).join("")}
                                </select>
                                <select id="st-pool-flt-clean" style="background:#231123;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL" ${filterClean === "ALL" ? "selected" : ""}>🧼 全部状态</option>
                                    <option value="UNTAGGED" ${filterClean === "UNTAGGED" ? "selected" : ""}>⏳ 仅未AI识图的 (${untaggedCount}张)</option>
                                    <option value="CLEAN" ${filterClean === "CLEAN" ? "selected" : ""}>✨ 仅纯洁无精图</option>
                                    <option value="DIRTY" ${filterClean === "DIRTY" ? "selected" : ""}>💦 仅含精液/双人图</option>
                                </select>
                            </div>

                            <div style="display:flex;gap:4px;flex-wrap:wrap;padding:5px 6px;background:rgba(236,72,153,0.12);border:1px solid rgba(236,72,153,0.35);border-radius:7px;align-items:center">
                                <span style="font-size:10.5px;color:#fde047;font-weight:bold">🤖 AI识图中心：</span>
                                <button id="st-pool-ai-untagged-btn" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff;border:1px solid #fde047;border-radius:5px;padding:3px 9px;font-size:10.5px;font-weight:bold;cursor:pointer">${qState.isRunning ? `⏳ 后台识图中(${qState.current}/${qState.total})...` : `🚀 一键识图全部未识图 (${untaggedCount}张 · 支持断点续传)`}</button>
                                <button id="st-pool-batch-ai-detect" style="background:rgba(168,85,247,0.3);color:#e9d5ff;border:1px solid #c084fc;border-radius:5px;padding:3px 8px;font-size:10.5px;font-weight:bold;cursor:pointer">🤖 仅识勾选图 (${selectedPoolIds.size}张)</button>
                                <button id="st-pool-sel-page" style="background:rgba(255,255,255,0.14);color:#fde047;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer;margin-left:auto">选本页(${pageItems.length})</button>
                                <button id="st-pool-sel-all" style="background:rgba(255,255,255,0.14);color:#fff;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">选全部(${filtered.length})</button>
                                <button id="st-pool-sel-none" style="background:rgba(255,255,255,0.08);color:#ccc;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">清空</button>
                                <button id="st-pool-dedup-btn" style="background:rgba(253,224,71,0.2);color:#fde047;border:1px solid #fde047;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">🧹去重</button>
                                <button id="st-pool-batch-del" style="background:rgba(230,57,70,0.25);color:#ff8fa3;border:1px solid #e63946;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">🗑️删选中</button>
                            </div>
                        </div>

                        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 4px;background:rgba(0,0,0,0.35);border-bottom:1px solid rgba(255,255,255,0.08);font-size:11px;flex-shrink:0">
                            <button id="st-pool-prev-page" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:5px;padding:2px 10px;cursor:pointer;font-size:11px" ${_poolCurrentPage <= 1 ? "disabled style='opacity:0.4'" : ""}>◀ 上一页</button>
                            <span style="color:#fde047;font-weight:bold">第 ${_poolCurrentPage} / ${totalPages} 页 (每页${POOL_PAGE_SIZE}张)</span>
                            <button id="st-pool-next-page" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:5px;padding:2px 10px;cursor:pointer;font-size:11px" ${_poolCurrentPage >= totalPages ? "disabled style='opacity:0.4'" : ""}>下一页 ▶</button>
                        </div>

                        <div id="st-pool-grid" style="flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:8px 2px;-webkit-overflow-scrolling:touch">
                            <div style="display:grid;grid-template-columns:${gridTemplateCss};gap:${isDenseView ? '6px' : '10px'};width:100%">
                                ${pageItems.length === 0 ? `<div style="grid-column:1/-1;text-align:center;color:#aaa;padding:40px">暂无符合筛选条件的复用图片</div>` : pageItems.map(p => {
                                    const directUrl = getImmediateValidImgUrl(p);
                                    const safeSrc = directUrl || EMPTY_PIXEL_GIF;
                                    const needsAsyncDb = !directUrl && Boolean(p.dbKey);
                                    const isChecked = selectedPoolIds.has(p.id);
                                    const tier = getPartCategoryTier(p.editKey);
                                    let bottomBadgeTxt = "";
                                    let bottomBadgeCol = "#fbcfe8";
                                    if (tier === "INTERNAL") {
                                        bottomBadgeTxt = "🔬剖切全通用";
                                        bottomBadgeCol = "#80ed99";
                                    } else if (tier === "MICRO_ORGAN") {
                                        const skTxt = /dark/i.test(p.fullDna || "") ? "黑皮" : "白肤";
                                        bottomBadgeTxt = `🌸局部(${skTxt}${p.wearSig ? "·" + p.wearSig.slice(0,5) : ""})`;
                                        bottomBadgeCol = "#7bdff2";
                                    } else {
                                        const tr = parseStructuredPoolTraits(`${p.fullDna || ""} ${p.wearSig || ""}`, p.lockedTraits);
                                        bottomBadgeTxt = tier === "FULL_APPEARANCE"
                                            ? `🎭${tr.hairColorLabel}·${(p.wearSig || tr.clothLabels[0] || tr.bustLabel).slice(0, 6)}`
                                            : `👗${(p.wearSig || tr.clothLabels[0] || tr.bustLabel).slice(0, 8)}`;
                                    }

                                    return `
                                        <div class="st-pool-card" data-pid="${escHtml(p.id)}" style="background:rgba(24,12,40,0.96);border:${isChecked ? '2px solid #06d6a0' : (p.aiVisionTagged ? '1.5px solid rgba(128,237,153,0.65)' : '1px solid rgba(255,143,163,0.3)')};border-radius:8px;padding:${isDenseView ? '4px' : '6px'};display:flex;flex-direction:column;gap:4px;position:relative;box-sizing:border-box;min-height:${cardTotalMinHeight}px;overflow:hidden">
                                            <div style="position:relative;width:100%;height:${thumbHeightPx}px;min-height:${thumbHeightPx}px;flex-shrink:0;background:#07030d;border-radius:6px;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center" class="st-pool-card-imgbox" data-pid="${escHtml(p.id)}">
                                                <img src="${escHtml(safeSrc)}" class="st-pool-lazy-img" data-needdb="${needsAsyncDb ? '1' : '0'}" data-dbkey="${escHtml(p.dbKey || '')}" style="width:100%;height:100%;object-fit:cover;display:block"/>
                                                <label style="position:absolute;top:2px;left:2px;background:rgba(0,0,0,0.85);padding:1.5px 4px;border-radius:4px;cursor:pointer;display:flex;align-items:center;gap:2px;border:1px solid rgba(255,255,255,0.3);max-width:74%;overflow:hidden;z-index:2" onclick="event.stopPropagation()">
                                                    <input type="checkbox" class="st-pool-chk" data-pid="${escHtml(p.id)}" ${isChecked ? "checked" : ""} style="margin:0;width:12px;height:12px"/>
                                                    <span style="color:${p.aiVisionTagged ? '#80ed99' : '#fde047'};font-size:${_poolGridCols === 4 ? '8.5px' : '9.5px'};font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.aiVisionTagged ? "🤖" : (p.goldenSnap ? "🔒" : "")}${escHtml(p.editKey.replace("穿搭_", ""))}</span>
                                                </label>
                                                <span style="position:absolute;top:2px;right:2px;background:${p.isPureClean ? "rgba(43,147,72,0.92)" : "rgba(201,24,74,0.92)"};color:#fff;font-size:8.5px;padding:1px 4px;border-radius:3px;font-weight:bold;z-index:2">Lv.${p.stageNum || 1}</span>
                                                <span style="position:absolute;bottom:2px;left:2px;right:2px;background:rgba(0,0,0,0.82);color:${bottomBadgeCol};font-size:${_poolGridCols === 4 ? '8px' : '9px'};padding:1px 4px;border-radius:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;z-index:2">
                                                    ${escHtml(bottomBadgeTxt)}
                                                </span>
                                            </div>
                                            <div style="display:flex;gap:2px;height:22px;flex-shrink:0">
                                                <button class="st-pool-use-now" data-pid="${escHtml(p.id)}" style="flex:1;background:rgba(128,237,153,0.18);color:#80ed99;border:1px solid rgba(128,237,153,0.35);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer;font-weight:bold" title="挂载到当前按钮">📌</button>
                                                <button class="st-pool-edit-meta" data-pid="${escHtml(p.id)}" style="flex:1.4;background:rgba(255,209,102,0.18);color:#ffd166;border:1px solid rgba(255,209,102,0.4);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer;font-weight:bold" title="查看与修改锁定标签">✏️改</button>
                                                <button class="st-pool-del-one" data-pid="${escHtml(p.id)}" style="flex:0.8;background:rgba(230,57,70,0.22);color:#ff8fa3;border:1px solid rgba(230,57,70,0.4);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer" title="删除">🗑️</button>
                                            </div>
                                        </div>
                                    `;
                                }).join("")}
                            </div>
                        </div>
                    </div>
                `;

                const newGrid = ov.querySelector("#st-pool-grid");
                if (newGrid) newGrid.scrollTop = savedScroll;
                const spFltEl = ov.querySelector("#st-pool-flt-species");
                if (spFltEl) spFltEl.value = filterSpecies;

                (async function loadCurrentPageThumbnailsSequentially() {
                    const lazyImgs = Array.from(ov.querySelectorAll(".st-pool-lazy-img[data-needdb='1']"));
                    for (const im of lazyImgs) {
                        if (!document.body.contains(im)) break;
                        const dbK = im.getAttribute("data-dbkey");
                        if (!dbK) continue;
                        const dUrl = await fetchImageAsyncFromDB(dbK);
                        if (dUrl && document.body.contains(im)) {
                            im.src = dUrl;
                            im.setAttribute("data-needdb", "0");
                        }
                    }
                })();

                ov.querySelector("#st-pool-close-btn").onclick = () => { ov.remove(); renderBody(); };
                ov.onclick = (e) => { if (e.target === ov) { ov.remove(); renderBody(); } };

                const prevPageBtn = ov.querySelector("#st-pool-prev-page");
                const nextPageBtn = ov.querySelector("#st-pool-next-page");
                if (prevPageBtn) prevPageBtn.onclick = () => { if (_poolCurrentPage > 1) { _poolCurrentPage--; renderPoolContent(); } };
                if (nextPageBtn) nextPageBtn.onclick = () => { if (_poolCurrentPage < totalPages) { _poolCurrentPage++; renderPoolContent(); } };

                // 一键净化所有局部器官图上的衣服与外貌脏标签
                ov.querySelector("#st-pool-clean-local-tags").onclick = () => {
                    let cleanedCnt = 0;
                    userSettings.reusableImgPool.forEach(p => {
                        if (!p) return;
                        const t = getPartCategoryTier(p.editKey);
                        if (t === "INTERNAL" || t === "MICRO_ORGAN") {
                            sanitizePoolItemByPartTier(p);
                            if (p.goldenSnap) p.goldenSnap = JSON.parse(JSON.stringify(p));
                            cleanedCnt++;
                        }
                    });
                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    renderPoolContent();
                    renderBody();
                    showToast(`🧼 净化完成！已将 ${cleanedCnt} 张小穴/屁眼/子宫等局部图上的衣服与头发外貌标签彻底洗净，现在它们可跨角色通用调用！`, "success", 3800);
                };

                // 导出/导入图池标记备份 (.json)
                ov.querySelector("#st-pool-export-meta").onclick = () => {
                    const metaList = (userSettings.reusableImgPool || []).map(p => ({ ...p, src: "" }));
                    const blob = new Blob([JSON.stringify({ version: "2.0_pool_meta", poolMeta: metaList }, null, 2)], { type: "application/json" });
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = `状态栏图池全部识图标记备份_${Date.now()}.json`;
                    a.click();
                    showToast("📤 已导出图池全部识图标记备份（重装酒馆或换设备可1秒恢复所有标记）！", "success", 3200);
                };
                const impMetaBtn = ov.querySelector("#st-pool-import-meta"), impMetaFile = ov.querySelector("#st-pool-import-meta-file");
                impMetaBtn.onclick = () => impMetaFile.click();
                impMetaFile.onchange = async (e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    try {
                        const data = JSON.parse(await f.text());
                        const incoming = Array.isArray(data?.poolMeta) ? data.poolMeta : (Array.isArray(data) ? data : []);
                        if (!incoming.length) throw new Error("备份中无有效标记数据");
                        let matched = 0;
                        const curPool = userSettings.reusableImgPool || [];
                        incoming.forEach(inc => {
                            if (!inc) return;
                            const hit = curPool.find(p => p && (p.id === inc.id || p.dbKey === inc.dbKey || (p.fp && p.fp === inc.fp)));
                            if (hit) {
                                Object.assign(hit, inc);
                                sanitizePoolItemByPartTier(hit);
                                matched++;
                            } else {
                                curPool.push(sanitizePoolItemByPartTier(inc));
                                matched++;
                            }
                        });
                        saveSettings();
                        refreshActiveButtonsPoolMatch();
                        renderPoolContent();
                        renderBody();
                        showToast(`📥 成功恢复 ${matched} 张图片的识图标记并已同步锁入 IndexedDB 金库！`, "success", 3500);
                    } catch (err) {
                        showToast("❌ 导入标记备份失败：" + err.message, "error");
                    }
                };

                ov.querySelector("#st-pool-col-switch").onclick = () => {
                    _poolGridCols = _poolGridCols === 3 ? 4 : (_poolGridCols === 4 ? 2 : 3);
                    renderPoolContent();
                };
                ov.querySelector("#st-pool-fast-sel-tog").onclick = () => {
                    _poolFastSelectMode = !_poolFastSelectMode;
                    if (_poolFastSelectMode && !_poolToolbarExpanded) _poolToolbarExpanded = true;
                    renderPoolContent();
                };
                ov.querySelector("#st-pool-fold-toolbar").onclick = () => {
                    _poolToolbarExpanded = !_poolToolbarExpanded;
                    renderPoolContent();
                };

                // 🚀 一键识图全部未识图（支持断点续传，自动跳过已有 🤖 标记的图）
                ov.querySelector("#st-pool-ai-untagged-btn").onclick = () => {
                    const untaggedList = (userSettings.reusableImgPool || []).filter(p => p && !p.aiVisionTagged);
                    if (!untaggedList.length) {
                        if (confirm("🎉 图池中所有图片均已完成 AI 识图！是否要重新强制识别当前筛选出的全部图片？")) {
                            startBackgroundVisionQueue(filtered);
                        }
                        return;
                    }
                    startBackgroundVisionQueue(untaggedList);
                };

                // 🤖 仅识勾选图
                ov.querySelector("#st-pool-batch-ai-detect").onclick = () => {
                    const targetList = selectedPoolIds.size > 0
                        ? userSettings.reusableImgPool.filter(p => p && selectedPoolIds.has(p.id))
                        : [];
                    if (!targetList.length) {
                        showToast("⚠️ 请先勾选要识别的图片，或直接点击左侧【🚀 一键识图全部未识图】！", "warn", 3000);
                        return;
                    }
                    startBackgroundVisionQueue(targetList);
                };

                ov.querySelector("#st-pool-dedup-btn").onclick = async () => {
                    const seenFpSet = new Set();
                    const cleanPool = [];
                    let removedDup = 0;
                    for (const p of userSettings.reusableImgPool) {
                        if (!p || !p.editKey) continue;
                        let realData = queryImportedImage(p.dbKey) || p.diskPath || "";
                        if (!realData && p.dbKey) realData = await fetchImageAsyncFromDB(p.dbKey);
                        const contentFp = (realData && realData.startsWith("data:")) ? getImgFingerprint(realData) : (p.fp || p.dbKey);
                        const trueFp = `${p.editKey}_${contentFp}`;
                        if (seenFpSet.has(trueFp)) { removedDup++; continue; }
                        seenFpSet.add(trueFp);
                        cleanPool.push(p);
                    }
                    userSettings.reusableImgPool = cleanPool;
                    saveSettings();
                    renderPoolContent();
                    showToast(`🧹 去重完成！已合并清理 ${removedDup} 张重复图片！`, "success", 2800);
                };

                ov.querySelector("#st-pool-flt-key").onchange = (e) => { filterKey = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-stg").onchange = (e) => { filterStage = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-species").onchange = (e) => { filterSpecies = e.target.value; _poolFilterSpecies = filterSpecies; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-clean").onchange = (e) => { filterClean = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };

                ov.querySelectorAll(".st-pool-chk").forEach(chk => {
                    chk.onchange = (e) => {
                        const pid = chk.getAttribute("data-pid");
                        if (e.target.checked) selectedPoolIds.add(pid);
                        else selectedPoolIds.delete(pid);
                        renderPoolContent();
                    };
                });

                ov.querySelector("#st-pool-sel-page").onclick = () => { pageItems.forEach(p => selectedPoolIds.add(p.id)); renderPoolContent(); };
                ov.querySelector("#st-pool-sel-all").onclick = () => { filtered.forEach(p => selectedPoolIds.add(p.id)); renderPoolContent(); };
                ov.querySelector("#st-pool-sel-none").onclick = () => { selectedPoolIds.clear(); renderPoolContent(); };

                ov.querySelector("#st-pool-batch-del").onclick = () => {
                    if (selectedPoolIds.size === 0) { showToast("⚠️ 请先勾选要删除的图片！", "warn"); return; }
                    if (!confirm(`确定要从复用图池中彻底删除勾选的 ${selectedPoolIds.size} 张图片吗？`)) return;
                    userSettings.reusableImgPool = userSettings.reusableImgPool.filter(x => x && !selectedPoolIds.has(x.id));
                    selectedPoolIds.clear();
                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    renderPoolContent();
                    renderBody();
                };

                ov.querySelectorAll(".st-pool-card-imgbox").forEach(box => {
                    box.onclick = () => {
                        const pid = box.getAttribute("data-pid");
                        if (_poolFastSelectMode && pid) {
                            if (selectedPoolIds.has(pid)) selectedPoolIds.delete(pid);
                            else selectedPoolIds.add(pid);
                            renderPoolContent();
                            return;
                        }
                        const imgEl = box.querySelector("img");
                        if (imgEl && imgEl.src && imgEl.src !== EMPTY_PIXEL_GIF) openTrueFullscreenImage(imgEl.src);
                    };
                });

                ov.querySelectorAll(".st-pool-use-now").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        const p = pool.find(x => x && x.id === pid);
                        if (!p) return;
                        const ref = p.diskPath || p.dbKey;
                        curVars.按钮详情 = curVars.按钮详情 || {};
                        curVars.按钮详情[p.editKey] = curVars.按钮详情[p.editKey] || {};
                        curVars.按钮详情[p.editKey].imgUrl = ref;
                        curVars.按钮详情[p.editKey].forceLatestImg = ref;
                        curVars.按钮详情[p.editKey].stageImgs = curVars.按钮详情[p.editKey].stageImgs || {};
                        curVars.按钮详情[p.editKey].stageImgs[p.stageNum || 1] = ref;
                        saveChatCache(curVars);
                        latestStatus = getFallbackData();
                        renderBody();
                        showToast(`📌 已将此图挂载到当前【${p.editKey}】！`, "success");
                    };
                });

                ov.querySelectorAll(".st-pool-edit-meta").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        const p = userSettings.reusableImgPool.find(x => x && x.id === pid);
                        if (p) openSingleItemEditDialog(p);
                    };
                });

                ov.querySelectorAll(".st-pool-del-one").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        userSettings.reusableImgPool = (userSettings.reusableImgPool || []).filter(x => x && x.id !== pid);
                        selectedPoolIds.delete(pid);
                        saveSettings();
                        refreshActiveButtonsPoolMatch();
                        renderPoolContent();
                        renderBody();
                    };
                });
            }

            document.body.appendChild(ov);
            renderPoolContent();
        }


📍 补充一步（让重装插件自愈在启动时自动运行 · 仅加 18 行！）
在你的文件接近最末尾的地方，按 Ctrl + F 搜索：
loadAllImportedImagesToMemory().then(async () => {

在它的下一行（if (Array.isArray(userSettings.reusableImgPool)) 的正上方），粘贴下面这几行自愈启动代码：
            // ★ 启动时自动从 IndexedDB 金库找回所有曾识图或锁定的标记（即使重装插件也100%还原！）
            const idbSavedPool = await restorePoolMetaFromIDB();
            if (idbSavedPool.length > 0) {
                const curPool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                const poolMap = new Map();
                curPool.forEach(p => { if (p && p.dbKey) poolMap.set(normalizeImgKey(p.dbKey), p); });
                idbSavedPool.forEach(ip => {
                    if (!ip || !ip.dbKey) return;
                    const nk = normalizeImgKey(ip.dbKey);
                    const exist = poolMap.get(nk);
                    if (!exist || ((ip.aiVisionTagged || ip.goldenSnap) && !exist.aiVisionTagged)) {
                        poolMap.set(nk, sanitizePoolItemByPartTier(ip));
                    }
                });
                userSettings.reusableImgPool = Array.from(poolMap.values()).map(p => sanitizePoolItemByPartTier(p));
            }

        async function clearCurrentProtagImages() {
            const u = detectProtagonistName(curVars) || "主角";
            if (!confirm(`🧹 确定要清理【${u}】在本局生成的所有图片并恢复默认初始底图吗？（注：⭐永恒收藏夹、永久图池、原始ZIP底图与其他旧聊天的图均100%保留！）`)) return;
            const prefix = normalizeImgKey(`${getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-32)}_${u}_`);
            const snapKeysToDelete = new Set((curVars.专属相册 || []).map(g => normalizeImgKey(g?.dbKey || g?.src)).filter(k => k && k.startsWith("cg_snap_")));
            try {
                const db = await openImageDB();
                const tx = db.transaction(IDB_STORE, "readwrite"), store = tx.objectStore(IDB_STORE);
                const allKnownKeys = new Set([...importedImgCache.keys(), ...dbKeyIndexSet]);
                for (const k of allKnownKeys) {
                    if (k.startsWith(prefix) || snapKeysToDelete.has(k)) {
                        store.delete(k);
                        importedImgCache.delete(k);
                        dbKeyIndexSet.delete(k);
                    }
                }
            } catch (e) {}
            if (curVars.按钮详情) {
                Object.keys(curVars.按钮详情).forEach(k => {
                    delete curVars.按钮详情[k].imgUrl;
                    delete curVars.按钮详情[k].stageImgs;
                    delete curVars.按钮详情[k].stageImgList;
                    delete curVars.按钮详情[k].forceLatestImg;
                });
            }
            Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
            capturedZhjSrcSet.clear();
            curVars.专属相册 = [];
            userSettings.cgGallery = [];
            saveSettings();
            saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
            showToast(`🧹 已清理【${u}】的本局配图，已恢复显示默认初始底图！`, "success", 3000);
        }

        function openTrueFullscreenImage(imgSrc) {
            if (!imgSrc) return;
            let lb = document.getElementById("st-v25-fullscreen-lightbox");
            if (!lb) {
                lb = document.createElement("div"); lb.id = "st-v25-fullscreen-lightbox";
                lb.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;background:rgba(5,2,12,0.92);backdrop-filter:blur(8px);display:none;flex-direction:column;justify-content:center;align-items:center;overflow:hidden;user-select:none;";
                document.body.appendChild(lb);
            }
            const u = detectProtagonistName(curVars) || "角色";
            const isFav = isImageFavorited(imgSrc);
            let curScale = 1.0;

            lb.innerHTML = `
                <div style="position:fixed;top:14px;right:14px;z-index:2147483647;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
                    <button id="st-lb-zoom-out" type="button" title="缩小" style="background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:99px;padding:6px 12px;font-size:12.5px;font-weight:bold;cursor:pointer;">➖ 缩小</button>
                    <button id="st-lb-zoom-reset" type="button" title="重置大小" style="background:rgba(255,255,255,0.15);color:#fde047;border:1px solid #fde047;border-radius:99px;padding:6px 12px;font-size:12.5px;font-weight:bold;cursor:pointer;">100%</button>
                    <button id="st-lb-zoom-in" type="button" title="放大" style="background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:99px;padding:6px 12px;font-size:12.5px;font-weight:bold;cursor:pointer;">➕ 放大</button>
                    <button id="st-lb-fav-btn" type="button" style="background:${isFav ? 'linear-gradient(135deg,#fde047,#f59e0b)' : 'rgba(255,255,255,0.18)'};color:${isFav ? '#111' : '#fde047'};border:1.5px solid #fde047;border-radius:99px;padding:6px 14px;font-size:12.5px;font-weight:bold;cursor:pointer;">${isFav ? "🌟 已收藏" : "⭐ 收藏此图"}</button>
                    <button id="st-lb-dl-btn" type="button" style="background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;border-radius:99px;padding:6px 14px;font-size:12.5px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.6);">💾 保存到相册</button>
                    <button id="st-lb-close-btn" type="button" style="background:#ff003c;color:#fff;border:1.5px solid #ffe4e6;border-radius:99px;padding:6px 14px;font-size:12.5px;font-weight:bold;cursor:pointer;">关闭 ✕</button>
                </div>
                <div id="st-lb-img-container" style="width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;overflow:auto;padding:20px;box-sizing:border-box;">
                    <img id="st-lb-full-img" src="${imgSrc}" style="max-width:min(92vw, 760px);max-height:86vh;width:auto;height:auto;object-fit:contain;display:block;border-radius:12px;box-shadow:0 16px 50px rgba(0,0,0,0.9), 0 0 0 1.5px rgba(244,114,182,0.45);transition:transform 0.15s ease;cursor:zoom-out;">
                </div>
            `;
            lb.style.display = "flex";

            const fullImg = lb.querySelector("#st-lb-full-img");
            const resetBtn = lb.querySelector("#st-lb-zoom-reset");
            const applyZoom = (newScale) => {
                curScale = Math.max(0.4, Math.min(3.5, Number(newScale.toFixed(2))));
                fullImg.style.transform = `scale(${curScale})`;
                resetBtn.textContent = `${Math.round(curScale * 100)}%`;
            };

            lb.querySelector("#st-lb-zoom-in").onclick = (e) => { e.stopPropagation(); applyZoom(curScale + 0.25); };
            lb.querySelector("#st-lb-zoom-out").onclick = (e) => { e.stopPropagation(); applyZoom(curScale - 0.25); };
            resetBtn.onclick = (e) => { e.stopPropagation(); applyZoom(1.0); };
            lb.onwheel = (e) => {
                e.preventDefault();
                applyZoom(curScale + (e.deltaY < 0 ? 0.15 : -0.15));
            };

            const favBtn = lb.querySelector("#st-lb-fav-btn");
            favBtn.onclick = async (e) => {
                e.stopPropagation();
                const nowFav = await toggleFavoriteImage(imgSrc, { charName: u, title: `${u} · 收藏大图` });
                favBtn.textContent = nowFav ? "🌟 已收藏" : "⭐ 收藏此图";
                favBtn.style.background = nowFav ? "linear-gradient(135deg,#fde047,#f59e0b)" : "rgba(255,255,255,0.18)";
                favBtn.style.color = nowFav ? "#111" : "#fde047";
            };
            lb.querySelector("#st-lb-dl-btn").onclick = (e) => {
                e.stopPropagation();
                downloadImageToDevice(imgSrc, `${u}_状态栏大图_${Date.now()}`);
            };
            lb.querySelector("#st-lb-close-btn").onclick = (e) => { e.stopPropagation(); lb.style.display = "none"; };
            lb.querySelector("#st-lb-img-container").onclick = (e) => {
                if (e.target === fullImg && curScale !== 1.0) { applyZoom(1.0); return; }
                lb.style.display = "none";
            };
        }

        function generateAndDownloadPoster(v, dev, u) {
            try {
                const cvs = document.createElement("canvas");
                cvs.width = 720;
                cvs.height = 980;
                const ctx = cvs.getContext("2d");

                const bgGrad = ctx.createLinearGradient(0, 0, 0, 980);
                bgGrad.addColorStop(0, "#1c0926");
                bgGrad.addColorStop(0.5, "#0d0414");
                bgGrad.addColorStop(1, "#050108");
                ctx.fillStyle = bgGrad;
                ctx.fillRect(0, 0, 720, 980);

                ctx.strokeStyle = "#fde047";
                ctx.lineWidth = 4;
                ctx.strokeRect(18, 18, 684, 944);
                ctx.strokeStyle = "rgba(244, 114, 182, 0.55)";
                ctx.lineWidth = 1.5;
                ctx.strokeRect(26, 26, 668, 928);

                ctx.fillStyle = "#fde047";
                ctx.font = "bold 30px 'Microsoft YaHei', sans-serif";
                ctx.fillText(`📜 角色肉体与恶堕器质鉴定报告书`, 46, 76);

                ctx.fillStyle = "#f472b6";
                ctx.font = "bold 22px 'Microsoft YaHei', sans-serif";
                const objTierObj = OBJECTIFICATION_TIERS.find(t => t.id === userSettings.objectificationId) || OBJECTIFICATION_TIERS[0];
                ctx.fillText(`🎯 鉴定对象：${u} （${objTierObj.label}）`, 46, 122);

                const sp = v.体内精液存量 || {}, c = v.计数 || {};
                const totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
                ctx.fillStyle = "#e2e8f0";
                ctx.font = "17px 'Microsoft YaHei', sans-serif";
                ctx.fillText(`🖤 淫乱恶堕度：${safeNum(v.核心数值?.淫乱恶堕)}%   ｜   😳 羞耻防线：${safeNum(v.精神与心理?.羞耻度, 100)}%   ｜   🙇 服从度：${safeNum(v.精神与心理?.服从度)}%`, 46, 162);
                ctx.fillText(`🥛 四穴总储精：${totalMl} ml （子宫 ${safeNum(sp.子宫毫升)}ml / 小穴 ${safeNum(sp.小穴毫升)}ml / 胃袋 ${safeNum(sp.口内毫升)}ml / 直肠 ${safeNum(sp.屁眼毫升)}ml）`, 46, 194);
                ctx.fillText(`💎 累计总账：小穴贯穿 ${safeNum(c.性交?.小穴)}次 ｜ 无套内射 ${safeNum(c.射精?.内射)}次 ｜ 绝顶高潮 ${safeNum(c.高潮?.总数)}次 ｜ 失禁 ${safeNum(c.失控?.失禁)}次`, 46, 226);

                ctx.fillStyle = "#fde047";
                ctx.font = "bold 21px 'Microsoft YaHei', sans-serif";
                ctx.fillText(`🌸 六孔不可逆器质崩坏度遥测：`, 46, 278);

                const organs = [
                    { name: "👄 骚口与咽喉崩坏度", val: dev.mouthObj.val, col: "#fb7185" },
                    { name: "🍒 乳房与乳腺崩坏度", val: dev.chestObj.val, col: "#f472b6" },
                    { name: "🌺 小穴与括约肌崩坏", val: dev.vagObj.val, col: "#e11d48" },
                    { name: "🫀 子宫与宫颈口脱垂", val: dev.wombObj.val, col: "#d946ef" },
                    { name: "💧 阴蒂与尿道失禁度", val: dev.clitObj.val, col: "#facc15" },
                    { name: "🕳️ 后庭与直肠外翻度", val: dev.analObj.val, col: "#a855f7" }
                ];

                organs.forEach((o, i) => {
                    const y = 315 + i * 64;
                    ctx.fillStyle = "#fdf2f8";
                    ctx.font = "bold 17px 'Microsoft YaHei', sans-serif";
                    ctx.fillText(`${o.name}：${o.val}/100 （${stageNameFromVal(o.val)}）`, 46, y);
                    ctx.fillStyle = "rgba(255,255,255,0.12)";
                    ctx.fillRect(46, y + 10, 628, 18);
                    ctx.fillStyle = o.col;
                    ctx.fillRect(46, y + 10, Math.round(6.28 * o.val), 18);
                });

                ctx.fillStyle = "#fde047";
                ctx.font = "bold 20px 'Microsoft YaHei', sans-serif";
                ctx.fillText(`🎧 实时内心独白采样：`, 46, 735);

                const quote = generateLiveASMRQuote(v, u);
                ctx.fillStyle = "#fbcfe8";
                ctx.font = "italic 17px 'Microsoft YaHei', sans-serif";
                const words = quote.split("");
                let line = "", ly = 772;
                for (let i = 0; i < words.length; i++) {
                    line += words[i];
                    if (ctx.measureText(line).width > 610) {
                        ctx.fillText(line, 46, ly);
                        line = "";
                        ly += 28;
                    }
                }
                if (line) ctx.fillText(line, 46, ly);

                ctx.fillStyle = "#94a3b8";
                ctx.font = "14px Consolas, 'Microsoft YaHei', sans-serif";
                ctx.fillText(`鉴定时间：${new Date().toLocaleString()}   ｜   状态栏 1.0 全息内窥鉴定中心出品`, 46, 932);

                const dUrl = cvs.toDataURL("image/png");
                downloadImageToDevice(dUrl, `${u}_恶堕器质鉴定报告书_${Date.now()}`);
            } catch (e) {
                showToast("❌ 海报生成失败：" + e.message, "error");
            }
        }

        let lastImageGenFinishTime = 0;
        const autoGenQueue = [];
        let prevRecordedTiersForAutoGen = {};

        // 把 NAI 的 1.8::tag:: 转换为 ComfyUI 认识的 (tag:1.3) 圆括号权重
        function naiWeightToComfyWeight(str) {
            if (!str) return "";
            let res = String(str);
            for (let pass = 0; pass < 3; pass++) {
                res = res.replace(/(\d+(?:\.\d+)?)::([^:]+?)::/g, (_, w, content) => {
                    const c = content.trim().replace(/^,+|,+$/g, "").trim();
                    if (!c) return "";
                    const numW = parseFloat(w) || 1.0;
                    const safeW = numW > 1.45 ? Number((1.25 + (numW - 1.45) * 0.15).toFixed(2)) : numW;
                    return safeW === 1 ? c : `(${c}:${safeW})`;
                });
            }
            return res.replace(/\d+(?:\.\d+)?::/g, "").replace(/::/g, "");
        }

        // 🧬 专门提取鬼怪、百目蛛音、魅魔、美女蛇、史莱姆、克苏鲁不可名状等非人皮肤材质（★ 严禁把 four breasts / double pussy / four eyes 塞进 localMonsterStr 污染局部按钮！）
        function extractMonsterAndSpeciesBoost(fullCharDna) {
            const s = safeStr(fullCharDna);
            const sLow = s.toLowerCase();
            const monsterFullTags = [];
            const monsterLocalSkinTags = [];
            const isSpiderGhost = /glowing eerie eyes|multiple glowing eyes|百目|蛛音|spider web/i.test(s);

            OPEN_MORPH_DICTIONARY.forEach(item => {
                if (item.id === "succubus_demon" && isSpiderGhost && !/demon horns|succubus tail/.test(sLow)) return;
                if (item.reg.test(s) || sLow.includes(item.id) || (item.id === "undead_ghost" && /ghost girl|supernatural apparition/.test(sLow))) {
                    monsterFullTags.push(item.en);
                }
            });

            if (isSpiderGhost) {
                monsterFullTags.push("supernatural ghost girl, multiple glowing eerie eyes embedded in purple-red skin seams on back and thighs, pink sticky spider web threads");
                monsterLocalSkinTags.push("glowing eerie eyes embedded in skin seams, sticky pink spider web threads");
            }
            if (/oni horns|red demon horns|赤角/i.test(s)) {
                monsterFullTags.push("oni girl, red oni horns, sharp fangs, glowing golden markings on skin");
                monsterLocalSkinTags.push("glowing golden oni markings on hot skin");
            }
            if (/ghost girl|yurei|supernatural apparition|translucent/i.test(s)) {
                monsterFullTags.push("ghost girl, supernatural apparition, eerie dark mist aura, pale cold skin");
                monsterLocalSkinTags.push("pale cold supernatural ghost skin");
            }
            if (/slime|translucent gelatinous/i.test(sLow)) {
                monsterLocalSkinTags.push("translucent gelatinous slime flesh, dripping viscous slime fluid");
            }
            if (/lamia|snake tail|snake scales/i.test(sLow)) {
                monsterLocalSkinTags.push("glistening snake scales on skin edges");
            }
            if (/arachne|chitin|exoskeleton/i.test(sLow)) {
                monsterLocalSkinTags.push("glossy dark chitinous arthropod exoskeleton plates");
            }
            if (/eldritch|abomination|flesh mound/i.test(sLow)) {
                monsterLocalSkinTags.push("eldritch writhing flesh tendrils, dark slime");
            }
            if (/cyborg|ball-jointed doll|mechanical joints/i.test(sLow)) {
                monsterLocalSkinTags.push("ball-jointed doll seams, mechanical joints");
            }

            const wild = mineWildDynamicTraits(s);
            wild.wildEn.forEach(w => {
                const cleanW = naiWeightToComfyWeight(w);
                monsterFullTags.push(cleanW);
                // ★ 关键护盾：器官数量词（four breasts / double pussy / four eyes / extra mouth / fangs / tongue）严禁塞进通用局部皮肤 monsterLocalSkinTags，只允许由对应部位的按钮描述自己决定！
                if (!/breasts|pussy|pussies|vagina|vaginas|eyes|mouth|tongue|fangs|horns|claws|tail|arms|limbless/i.test(cleanW)) {
                    monsterLocalSkinTags.push(cleanW);
                }
            });

            return {
                fullMonsterStr: [...new Set(monsterFullTags)].join(", "),
                localMonsterStr: [...new Set(monsterLocalSkinTags)].join(", ")
            };
        }

        // 🌐 全通用【按钮中文描述 ➔ Danbooru 英文绘画 Tag】自由词根组合编译器（严格只看当前按钮自己的描述！）
        function compileButtonDescriptionDirectToImageTags(item, fullCharDna, realStageIdx = 1) {
            if (!item) return { directPosBoost: "", extraNegStr: "", hasAnatomyMutation: false, hasMultiBreastsInBtn: false, organProf: parseDynamicOrganMutations("") };
            const key = String(item.editKey || "");
            const fullDesc = `${safeStr(item.rawKey)} ${safeStr(item.desc)} ${safeStr(curVars?.按钮详情?.[key]?.desc)} ${safeStr(curVars?.按钮详情?.[key]?.stage)}`;
            const visualObj = translateAnyButtonDescToVisualTags(fullDesc, key, fullCharDna);
            const comfyPosBoost = naiWeightToComfyWeight(visualObj.posBoostStr);
            const organProf = parseDynamicOrganMutations(`${fullDesc} ${fullCharDna}`);
            const hasMultiBreastsInBtn = (organProf.breasts.count !== 2) || /four breasts|six breasts|three breasts|multiple rows of breasts/i.test(comfyPosBoost);

            return {
                directPosBoost: comfyPosBoost,
                extraNegStr: visualObj.extraNegStr || "",
                hasAnatomyMutation: visualObj.isMutatedAnatomy || Boolean(comfyPosBoost),
                hasMultiBreastsInBtn,
                organProf
            };
        }

        function optimizeTagsForComfyUI(rawPos, rawNeg, itemKey, fullCharDna, realStageIdx = 1, itemObj = null) {
            const key = String(itemKey || "");
            const stgIdx = Math.min(5, Math.max(0, (Number(realStageIdx) || 1) - 1));
            const headDna = getHeadOnlyDnaTags(fullCharDna);
            const skinDna = getSkinOnlyDnaTags(fullCharDna, false);
            const bodyProf = getBodySizeAndBreastProfile(fullCharDna);
            const { fullMonsterStr, localMonsterStr } = extractMonsterAndSpeciesBoost(fullCharDna);

            const { directPosBoost, extraNegStr, hasAnatomyMutation, hasMultiBreastsInBtn, organProf: orgProf } = compileButtonDescriptionDirectToImageTags(itemObj || { editKey: key }, fullCharDna, realStageIdx);

            const hasMultiBreastsExact = (orgProf.breasts.count !== 2) || hasMultiBreastsInBtn;
            const hasMultiPussyExact = (orgProf.pussies.count !== 1);
            const hasMultiEyesExact = (orgProf.eyes.count !== 2);
            const hasMultiAnusExact = (orgProf.anuses.count !== 1);

            const outfitEdgeHint = /gothic lolita|black lace/i.test(fullCharDna) ? "black lace frills trim" : "";
            const stockingEdgeHint = /white kneehighs|white.*stocking/i.test(fullCharDna) ? "white stockings edge" : (/black.*stocking|black.*thighhigh|black.*pantyhose/i.test(fullCharDna) ? "black stockings edge" : "");
            const localSkinTags = [skinDna, localMonsterStr].filter(Boolean).join(", ");

            let cleanPos = rawPos
                .replace(/\bredraw_\d+_\d+\s*,?\s*/gi, "")
                .replace(/extreme macro close-up of [^,]+only|extreme macro internal anatomical cross-section[^,]+only|extreme close-up of [^,]+only|cropped [^,]+filling the (?:entire )?frame|filling the entire frame|cropped lower face below nose|cropped headless chest|micro crotch focus|rear butt focus|medical cutaway diagram|headshot only|crotch filling the entire frame|low angle foot focus|headless cropped [^,]+focus|close-up of upper torso from collarbone to slender waist/gi, "")
                .replace(/\b(?:no full body|no exterior body|no torso|no head|no eyes|no eyes visible|no neck|no shoulders|no chest|no breasts|no human legs|no human feet|no semen|no sperm|no penis|no male|no cleavage|no panties|no shirt|no skirt|no pants|no stockings|no shoes|no writing|no marks|no tattoo|no metal rings|no toys|out of frame head|out of frame)\b\s*,?/gi, "")
                .replace(/\b(?:masterpiece|best quality|ultra-detailed|NSFW|general|safe)\b\s*,?/gi, "")
                .replace(/,\s*,+/g, ", ")
                .replace(/^,\s*|,\s*$/g, "")
                .trim();

            if (!["胸部实况", "穿搭_胸罩", "穿搭_上衣", "穿刺环饰", "肉体外貌", "当前姿势", "身份与背景"].includes(key)) {
                cleanPos = cleanPos.replace(/\(?\b(?:three|four|five|six|eight|multiple|\d+)?\s*(?:breasts|nipples|areola|cleavage|lactation|two pairs of breasts|rows of breasts|flat chest)\b(?::\d+(?:\.\d+)?)?\)?\s*,?/gi, "");
            }
            if (!["小穴实况", "阴蒂尿道", "穿搭_内裤", "体内道具", "破瓜纪念", "精液归属", "肉体外貌", "当前姿势"].includes(key)) {
                cleanPos = cleanPos.replace(/\(?\b(?:double|two|three|four|five|six|multiple|extra|\d+)?\s*(?:pussy|pussies|vulva|vulvas|labia|vagina|vaginas|clitoris)\b(?::\d+(?:\.\d+)?)?\)?\s*,?/gi, "");
            }

            if (hasMultiBreastsExact) {
                cleanPos = cleanPos.replace(/\([^()]*?\b(?:breasts|nipples|areola|chest|cleavage)\b[^()]*?\)\s*,?\s*/gi, "")
                                   .replace(/\b(?:three|four|five|six|eight|multiple|extra|flat|tiny|small|petite|medium|large|huge|plump|full|lactating|corrupted|\d+)?\s*(?:breasts|nipples|areola|chest|cleavage)\b\s*,?\s*/gi, "");
            }
            if (hasMultiPussyExact) {
                cleanPos = cleanPos.replace(/\([^()]*?\b(?:pussy|pussies|vagina|vaginas|vulva|labia|slit)\b[^()]*?\)\s*,?\s*/gi, "")
                                   .replace(/\b(?:double|two|three|four|five|six|multiple|extra|virgin|tight|closed|pink|\d+)?\s*(?:pussy|pussies|vagina|vaginas|vulva|labia|slit)\b\s*,?\s*/gi, "");
            }

            const stripFullBodyTriggers = (str) => str
                .replace(/\b(?:1girl|1boy|solo|petite loli body|voluptuous body|curvy body|slender girl body|petite slender frame|voluptuous curvy frame|slender frame|slender narrow waist|curvy waist|slender waist|wide plump hips|delicate small hips|plump hips|neat hips|plump round butt|thin slender thighs|thick soft thighs|soft thighs|smooth thighs|cowboy shot|full body shot|upper body portrait|medium shot|wide shot|detailed background|dark background|outdoor[^\s,]*|alleyway[^\s,]*|vending machine[^\s,]*)\b\s*,?/gi, "")
                .replace(/,\s*,+/g, ", ")
                .replace(/^,\s*|,\s*$/g, "")
                .trim();

            let cameraFocusTag = "";
            let extraNegBoost = "2girls, multiple girls, multiple views, multiple panels, split screen, picture in picture, inset, comic, 4koma, manga panel, grid, clone, duplicate, scenery, city, buildings, architecture, crowd, ";

            if (key === "骚口实况") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(extreme close-up, macro photography, mouth focus, lips focus:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(parted lips, tongue, saliva, lower face chin only:1.5), (${localSkinTags}:1.3)`;
                extraNegBoost += "(full body, upper body, torso, eyes, forehead, hair, twintails, breasts, chest, nipples, four breasts, pussy, vagina, shoulders, arms, legs, background, scenery:1.95), ";
            } else if (key === "胸部实况" || key === "穿搭_胸罩") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                if (hasMultiBreastsExact) {
                    const otherChestBoost = directPosBoost.replace(/\([^()]*?\b(?:breasts|nipples)\b[^()]*?\)\s*,?\s*/gi, "").replace(/\b(?:three|four|five|six|eight|multiple|\d+)\s+breasts\b\s*,?\s*/gi, "").trim();
                    const bCnt = orgProf.breasts.count;
                    const exactBreastTag = bCnt === 4 ? "(four breasts:1.15)" : (bCnt === 3 ? "(three breasts, 3 breasts:1.35)" : `(${EN_NUM_WORDS[bCnt] || "multiple"} breasts, ${bCnt} breasts, multiple rows of breasts:1.4)`);
                    cameraFocusTag = `(close-up of upper torso from collarbone to navel, headless, front view:1.5), ${exactBreastTag}, (visible flat bare stomach and exposed navel below breasts:1.45), ${otherChestBoost ? otherChestBoost + ", " : ""}(${localSkinTags}${outfitEdgeHint ? ", " + outfitEdgeHint : ""}:1.25)`;
                    extraNegBoost += naiWeightToComfyWeight(orgProf.breasts.enNeg) + ", (head, face, eyes, mouth, hair, twintails, glasses, full body, lower body, hips, thighs, legs, pussy, vagina, vulva, double pussy, ass, background:2.1), ";
                } else {
                    cameraFocusTag = `(extreme close-up, macro photography, chest focus:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(${bodyProf.breastByStage[stgIdx] || bodyProf.breastByStage[0]}:1.4), (cropped chest filling frame:1.45), (${localSkinTags}${outfitEdgeHint ? ", " + outfitEdgeHint : ""}:1.3)`;
                    extraNegBoost += "(four breasts, multiple breasts, extra breasts, six breasts, three breasts, head, face, eyes, mouth, hair, twintails, glasses, full body, lower body, hips, thighs, legs, pussy, vagina, vulva, double pussy, ass, background:1.95), ";
                }
            } else if (key === "小穴实况" || key === "阴蒂尿道" || key === "体内道具" || key === "穿搭_内裤") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                if (hasMultiPussyExact) {
                    const otherVagBoost = directPosBoost.replace(/\([^()]*?\b(?:pussy|pussies|vagina|vaginas|vulva)\b[^()]*?\)\s*,?\s*/gi, "").replace(/\b(?:double|two|three|four|five|six|multiple|\d+)\s+(?:pussy|pussies|vaginas)\b\s*,?\s*/gi, "").trim();
                    const vCnt = orgProf.pussies.count;
                    const exactPussyTag = vCnt === 2 ? "(double pussy:1.35)" : (vCnt === "multi" ? "(multiple pussies all over body:1.65)" : `(${EN_NUM_WORDS[vCnt] || vCnt} vaginas, ${vCnt} pussies:1.55)`);
                    cameraFocusTag = `(extreme close-up, macro photography, crotch focus, between legs:1.6), ${exactPussyTag}, ${otherVagBoost ? otherVagBoost + ", " : ""}(${localSkinTags}${stockingEdgeHint ? ", " + stockingEdgeHint : ""}:1.3)`;
                    extraNegBoost += naiWeightToComfyWeight(orgProf.pussies.enNeg) + ", (head, face, eyes, mouth, hair, twintails, glasses, breasts, chest, nipples, four breasts, multiple breasts, torso, upper body, full body, knees, calves, ankles, feet, shoes, standing, background:2.0), ";
                } else {
                    cameraFocusTag = `(extreme close-up, macro photography, pussy focus, crotch focus:1.65), (vulva, labia, mons pubis, close-up between legs:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(${localSkinTags}${stockingEdgeHint ? ", " + stockingEdgeHint : ""}:1.3)`;
                    extraNegBoost += "(double pussy, extra pussy, two vaginas, three pussies, multiple pussies, head, face, eyes, mouth, hair, twintails, glasses, breasts, chest, nipples, four breasts, multiple breasts, torso, upper body, full body, knees, calves, ankles, feet, shoes, standing, background:1.95), ";
                }
            } else if (key === "屁眼实况") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                const analCountBoost = hasMultiAnusExact ? naiWeightToComfyWeight(orgProf.anuses.enPos) + ", " : "";
                cameraFocusTag = `(extreme close-up, macro photography, anus focus, ass focus:1.65), ${analCountBoost}${directPosBoost ? directPosBoost + ", " : ""}(anal pucker, spread butt cheeks, rear close-up:1.6), (${localSkinTags}:1.3)`;
                extraNegBoost += (hasMultiAnusExact ? naiWeightToComfyWeight(orgProf.anuses.enNeg) + ", " : "(double anus, two assholes:1.9), ") + "(head, face, eyes, mouth, hair, twintails, glasses, breasts, chest, nipples, four breasts, pussy, vagina, double pussy, upper body, torso, full body, knees, calves, feet, shoes, background, scenery:1.95), ";
            } else if (key === "子宫实况" || key === "排卵周期" || key === "受精断面") {
                cleanPos = stripFullBodyTriggers(cleanPos)
                    .replace(/\b(?:cross-section|cutaway|x-ray|medical|diagram|anatomical)\b\s*,?/gi, "")
                    .replace(/,\s*,+/g, ", ").trim();
                const spNow = curVars?.体内精液存量 || {};
                const hasSpermNow = (stgIdx >= 1 && (safeNum(spNow.子宫毫升) > 0 || safeNum(curVars?.计数?.射精?.内射) > 0));
                if (key === "排卵周期") {
                    const ovaryState = hasSpermNow
                        ? "glowing pink ovary and fallopian tube, mature ovum surrounded by white fluid"
                        : "biological glowing pink ovary organ and fallopian tube, glowing pink ovum cell, pure biological cellular macro photography";
                    cameraFocusTag = `(no humans, single macro view, biological microscopic photography, internal organ illustration:1.65), (${ovaryState}:1.55), (dark biological background, centered single organ:1.4)`;
                } else {
                    const wombState = hasSpermNow
                        ? "pink uterine cavity organ filled with white fluid, dilated cervical canal"
                        : "pure pink uterine cavity organ, tight closed cervical canal, single glowing ovum cell inside";
                    cameraFocusTag = `(no humans, single macro view, anatomical organ illustration, biological macro photography:1.65), (${wombState}:1.55), (centered single organ, simple dark background:1.4)`;
                }
                extraNegBoost += "(1girl, 1boy, girl, boy, human body, torso, thighs, legs, hips, ass, breasts, nipples, four breasts, pussy, vulva, double pussy, face, head, hair, sex, vaginal penetration, insertion, multiple views, multiple panels, inset, cross-section inset, x-ray inset, 3koma, 2koma, comic, border, frame:1.95), " + (hasSpermNow ? "(penis, male, testicles, fingers:1.85), " : "(penis, phallus, glans, testicles, male, cum, semen, ejaculation, internal cumshot, sex, penetration:1.95), ");
            } else if (key === "淫纹烙印" || key === "孕肚进度" || key === "精液归属" || key === "正字涂鸦") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(extreme close-up, macro photography, belly focus, lower abdomen focus:1.65), ${directPosBoost ? directPosBoost + ", " : ""}(navel, stomach skin close-up:1.55), (${localSkinTags}:1.35)`;
                extraNegBoost += "(head, face, eyes, mouth, hair, twintails, glasses, full body, breasts, chest, nipples, four breasts, knees, calves, feet, shoes, background, scenery:1.95), ";
            } else if (key === "穿搭_头饰" || key === "内心独白") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                const multiEyeBoost = hasMultiEyesExact ? naiWeightToComfyWeight(orgProf.eyes.enPos) + ", " : "";
                cameraFocusTag = `(solo, 1girl, single character:1.5), (extreme close-up, portrait, headshot, face focus, eyes and hair focus:1.6), ${multiEyeBoost}${directPosBoost ? directPosBoost + ", " : ""}(${headDna}:1.45)`;
                extraNegBoost += (hasMultiEyesExact ? naiWeightToComfyWeight(orgProf.eyes.enNeg) + ", " : "(extra eyes, four eyes, three eyes:1.9), ") + "(full body, cowboy shot, upper body, torso, breasts, chest, nipples, four breasts, cleavage, waist, hips, legs, crotch, pussy, double pussy:1.95), ";
            } else if (key === "穿搭_颈部") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(extreme close-up, macro photography, neck focus, collarbone focus:1.65), (throat, jawline, choker, collar:1.55), (${localSkinTags}:1.35)`;
                extraNegBoost += "(full body, lower body, legs, eyes, forehead, top of head, breasts, nipples, four breasts, pussy, double pussy, waist, hips, background:1.95), ";
            } else if (key === "穿搭_上衣") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                const topBreastPart = hasMultiBreastsExact ? `, (${EN_NUM_WORDS[orgProf.breasts.count] || "four"} breasts:1.15)` : `, ${bodyProf.breastByStage[0]}`;
                cameraFocusTag = `(close-up, upper torso focus, shirt focus, topwear focus:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(${localSkinTags}${topBreastPart}:1.4)`;
                extraNegBoost += (hasMultiBreastsExact ? naiWeightToComfyWeight(orgProf.breasts.enNeg) + ", " : "") + "(head, face, eyes, mouth, hair, glasses, full body, hips, butt, crotch, pussy, double pussy, thighs, legs, knees, feet, shoes:1.95), ";
            } else if (key === "穿搭_下装") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(close-up, hips focus, skirt focus, lower waist focus:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(pelvis, upper thighs:1.5), (${localSkinTags}${stockingEdgeHint ? ", " + stockingEdgeHint : ""}:1.35)`;
                extraNegBoost += "(head, face, eyes, hair, glasses, upper body, breasts, chest, nipples, four breasts, shoulders, arms, knees, calves, feet, shoes:1.95), ";
            } else if (key === "穿搭_丝袜") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(close-up, legs focus, thighs and knees focus, stockings focus:1.6), ${directPosBoost ? directPosBoost + ", " : ""}(thighhighs, kneehighs, calves:1.5), (${localSkinTags}:1.35)`;
                extraNegBoost += "(head, face, eyes, hair, glasses, upper body, torso, breasts, chest, nipples, four breasts, pussy, vulva, double pussy, abdomen, waist:1.95), ";
            } else if (key === "穿搭_鞋子") {
                cleanPos = stripFullBodyTriggers(cleanPos);
                cameraFocusTag = `(extreme close-up, macro photography, feet focus, shoes focus:1.65), (footwear, ankles, toes, ground level close-up:1.55), (${localSkinTags}${stockingEdgeHint ? ", " + stockingEdgeHint : ""}:1.3)`;
                extraNegBoost += "(head, face, eyes, hair, glasses, upper body, breasts, chest, nipples, four breasts, torso, waist, hips, butt, crotch, pussy, vulva, double pussy, thighs:1.95), ";
            } else {
                const isTrueDuoSex = /\b(?:1boy|multiple boys|hetero|gangbang)\b/i.test(cleanPos) && stgIdx >= 1 && (key.startsWith("client_") || key.startsWith("fetish_") || key === "破瓜纪念" || key === "六孔总账" || key === "当前姿势" || key === "cockLove");
                fullCharDna.split(",").forEach(dnaPart => {
                    const dp = dnaPart.trim();
                    if (dp && dp.length > 3) {
                        cleanPos = cleanPos.replace(new RegExp(dp.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*,?", "gi"), "");
                    }
                });
                cleanPos = cleanPos.replace(/\b(?:1girl|solo)\b\s*,?/gi, "").replace(/,\s*,+/g, ", ").trim();

                const charCountLock = isTrueDuoSex
                    ? `(single view, 1girl, 1boy, hetero:1.45)`
                    : `(single view, solo, 1girl, single character:1.55)`;
                if (!isTrueDuoSex && orgProf.pussies.penises === 0) {
                    extraNegBoost += "(2girls, multiple girls, 1boy, male, penis, multiple people, crowd, clone, split screen:1.8), ";
                }
                if (hasMultiBreastsExact) extraNegBoost += naiWeightToComfyWeight(orgProf.breasts.enNeg) + ", ";
                if (hasMultiPussyExact) extraNegBoost += naiWeightToComfyWeight(orgProf.pussies.enNeg) + ", ";
                if (hasMultiEyesExact) extraNegBoost += naiWeightToComfyWeight(orgProf.eyes.enNeg) + ", ";
                const fullDnaWithMonster = [fullCharDna, fullMonsterStr].filter(Boolean).join(", ");
                cameraFocusTag = `${charCountLock}, (${fullDnaWithMonster}:1.4), ${directPosBoost ? directPosBoost + ", " : ""}(${bodyProf.bodyTag}:1.35)`;
            }

            let finalComfyPos = `masterpiece, best quality, ultra-detailed, highres, ${cameraFocusTag}, ${cleanPos}`;

            if (hasMultiBreastsExact) {
                let seenB = false;
                const bWord = EN_NUM_WORDS[orgProf.breasts.count] || orgProf.breasts.count;
                finalComfyPos = finalComfyPos.replace(new RegExp(`\\(?\\b(?:${bWord} breasts|${orgProf.breasts.count} breasts|two pairs of breasts|three pairs of breasts)\\b(?::\\d+(?:\\.\\d+)?)?\\)?`, "gi"), () => {
                    if (!seenB) { seenB = true; return `(${bWord} breasts:${orgProf.breasts.count === 4 ? "1.15" : "1.35"})`; }
                    return "";
                });
            }
            if (hasMultiPussyExact && orgProf.pussies.count === 2) {
                let seenDoubleP = false;
                finalComfyPos = finalComfyPos.replace(/\(?\b(?:double pussy|two vaginas|extra pussy)\b(?::\d+(?:\.\d+)?)?\)?/gi, () => {
                    if (!seenDoubleP) { seenDoubleP = true; return "(double pussy:1.35)"; }
                    return "";
                });
            }

            finalComfyPos = finalComfyPos
                .replace(/\(\s*[,:\d.]*\s*\)/g, "")
                .replace(/,\s*,+/g, ", ")
                .replace(/^,\s*|,\s*$/g, "")
                .trim();

            const cleanExtraNeg = naiWeightToComfyWeight(extraNegStr);
            let finalComfyNeg = `lowres, worst quality, bad quality, bad hands, text, watermark, signature, ${extraNegBoost}${cleanExtraNeg ? cleanExtraNeg + ", " : ""}${rawNeg}`
                .replace(/,\s*,+/g, ", ")
                .trim();
            if (hasAnatomyMutation || hasMultiPussyExact || hasMultiBreastsExact || hasMultiEyesExact || hasMultiAnusExact) {
                finalComfyNeg = finalComfyNeg.replace(/\b(?:bad anatomy|extra digits|deformed|mutated)\s*,?\s*/gi, "");
            }
            if (hasMultiBreastsExact) {
                finalComfyNeg = finalComfyNeg.replace(/\b(?:huge breasts|gigantic breasts|large breasts|deep cleavage|extra breasts|extra nipples)\s*,?\s*/gi, "");
            }

            return { finalComfyPos, finalComfyNeg };
        }

        function parsePromptFromImageBlock(blockTxt, itemKey = "", u = "", realStageIdx = 1, itemObj = null) {
            const hashReg = new RegExp("image" + "###([\\s\\S]*?)###", "i");
            const sceneMatch = blockTxt.match(hashReg);
            const rawPrompt = sceneMatch ? sceneMatch[1] : blockTxt;

            const ucMatch = rawPrompt.match(/(?:Char1\s*)?UC:([^;]+);?/i);
            const rawNegContent = ucMatch ? ucMatch[1].trim() : "lowres, text, watermark, full body";
            const negPrompt = rawNegContent.replace(/\d+(?:\.\d+)?::/g, "").replace(/::/g, "").replace(/[;\n\r]+/g, ", ").trim();
            const comfyWeightedNeg = naiWeightToComfyWeight(rawNegContent).replace(/[;\n\r]+/g, ", ").trim();

            let posSection = rawPrompt.replace(/(?:Char1\s*)?UC:[^;]+;?/gi, "").replace(/\|centers:[A-Z0-9]+/gi, "");
            const sMatch = posSection.match(/Scene:([^;]+);?/i);
            let mergedRawPos = sMatch ? sMatch[1] : posSection;

            const comfyWeightedPos = naiWeightToComfyWeight(mergedRawPos)
                .replace(/Scene:|Char1:|centers:[A-Z0-9]+|\|/gi, "")
                .replace(/[;\n\r]+/g, ", ")
                .replace(/,\s*,+/g, ", ")
                .trim();

            const posPrompt = comfyWeightedPos.replace(/\(([^()]+?):\d+(?:\.\d+)?\)/g, "$1").trim();
            const fullCharDna = getLockedAppearanceTags(u || detectProtagonistName(curVars), curVars);
            const { finalComfyPos, finalComfyNeg } = optimizeTagsForComfyUI(comfyWeightedPos, comfyWeightedNeg, itemKey, fullCharDna, realStageIdx, itemObj);

            return {
                posPrompt,
                negPrompt,
                finalComfyPos,
                finalComfyNeg,
                rawInner: sceneMatch ? sceneMatch[1].trim() : blockTxt
            };
        }

        // 模拟真人鼠标完整点击（触发 pointerdown -> mousedown -> mouseup -> click）
        function simulateRealHumanClick(el) {
            if (!el) return;
            try {
                ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(evtType => {
                    el.dispatchEvent(new MouseEvent(evtType, { bubbles: true, cancelable: true, view: window }));
                });
                if (typeof el.click === "function") el.click();
            } catch (e) {}
        }

        // 自动扫描并点击智绘姬在正文里生成的生图按钮
        function autoClickZhjTriggerInMes(lastMesTextEl, oldNodesSnapshot) {
            if (!lastMesTextEl) return 0;
            let clicked = 0;
            const customSel = safeStr(userSettings.zhjCustomSelector).trim();
            if (customSel) {
                try {
                    lastMesTextEl.querySelectorAll(customSel).forEach(el => {
                        if (!el.getAttribute("data-st-autoclicked")) {
                            el.setAttribute("data-st-autoclicked", "1");
                            simulateRealHumanClick(el);
                            clicked++;
                        }
                    });
                } catch (e) {}
            }
            const allNow = Array.from(lastMesTextEl.querySelectorAll("*"));
            for (const node of allNow) {
                if (oldNodesSnapshot && oldNodesSnapshot.has(node)) continue;
                if (node.getAttribute("data-st-autoclicked")) continue;
                const tag = node.tagName.toLowerCase();
                const cls = String(node.className || "").toLowerCase();
                const txt = String(node.textContent || "").trim();
                const title = String(node.getAttribute("title") || node.getAttribute("aria-label") || "").trim();
                const curStyle = window.getComputedStyle(node).cursor;

                const isTrigger =
                    tag === "button" || tag === "a" || tag === "i" || tag === "svg" ||
                    curStyle === "pointer" || node.onclick != null ||
                    /zhj|nai|comfy|sd|img|image|gen|draw|pic|paint|btn|button|trigger|placeholder/i.test(cls) ||
                    /生图|生成|画图|绘制|点击|重试|加载|image###|Generate|Draw/i.test(txt + " " + title);

                if (isTrigger) {
                    node.setAttribute("data-st-autoclicked", "1");
                    simulateRealHumanClick(node);
                    clicked++;
                }
            }
            return clicked;
        }

        // 录制玩家点击的智绘姬生图按钮特征
        window.__stRecordZhjButton = function(btnEl) {
            showToast("🎯 请现在去聊天正文里，手动点一下那个【智绘姬生图按钮】！状态栏将永久记住它！", "info", 6000);
            if (btnEl) btnEl.textContent = "⏳ 请去正文点一下生图按钮...";
            const handler = (ev) => {
                const target = ev.target;
                if (!target || target.closest("#st-v5-root, #st-v5-panel, #st-v5-modal")) return;
                document.removeEventListener("click", handler, true);
                let sel = target.tagName.toLowerCase();
                if (target.id) sel += "#" + target.id;
                else if (target.className && typeof target.className === "string") {
                    const firstCls = target.className.trim().split(/\s+/).filter(c => !c.startsWith("st-"))[0];
                    if (firstCls) sel += "." + firstCls;
                }
                userSettings.zhjCustomSelector = sel;
                saveSettings();
                if (isSettingsOpen) renderBody();
                showToast(`✅ 已成功记住生图按钮特征：【${sel}】！以后点生图会自动替你秒点它！`, "success", 4500);
            };
            setTimeout(() => document.addEventListener("click", handler, true), 120);
        };

        let _genBusyLockTimestamp = 0;
        async function silentBackgroundGenerateImage(item, curStageIdx, u, btnEl = null) {
            if (isGeneratingImageBusy) {
                if (Date.now() - _genBusyLockTimestamp > 95000) {
                    console.warn("[状态栏1.0] 检测到上一张生图超时未响应，自动解锁！");
                    isGeneratingImageBusy = false;
                } else {
                    showToast("⏳ 当前已有图片正在后台绘制中，请稍候...", "warn", 2500);
                    return false;
                }
            }
            isGeneratingImageBusy = true;
            _genBusyLockTimestamp = Date.now();

            const realStageIdx = curStageIdx || getItemRealStageNum(item, curVars);
            const uniqueRedrawSeed = `redraw_${Date.now().toString().slice(-5)}_${Math.floor(Math.random() * 900 + 100)}`;
            const rawBlockTxt = buildDanbooruImageBlock(item, realStageIdx, u);
            const scenePrefixReg = new RegExp("image" + "###Scene:", "i");
            const naiBlockTxt = rawBlockTxt
                .replace(/\[([^\]]+)\]/, `[$1_${uniqueRedrawSeed}]`)
                .replace(scenePrefixReg, "image" + "###Scene:" + uniqueRedrawSeed + ", ");

            const { posPrompt, negPrompt, finalComfyPos, finalComfyNeg, rawInner } = parsePromptFromImageBlock(naiBlockTxt, item.editKey, u, realStageIdx, item);

            // 根据用户在设置中选择的模式，决定注入给智绘姬的生图块格式：
            // 1. "comfy_tag" (ComfyUI <image>包裹精调模式 —— 你的环境实测成功且自带外貌锁+局部特写优化！)
            // 2. "comfy_scene_uc" (ComfyUI 带 UC 负面词精调模式 —— 进一步强化局部特写防画脸！)
            // 3. "nai_original" (NovelAI 以前的原版模式 —— 100% 保持原汁原味！)
            const zhjMode = userSettings.zhjBackendMode || "comfy_tag";
            const IMG_OPEN = "<" + "image>";
            const IMG_CLOSE = "</" + "image>";

            let blockTxt = naiBlockTxt;
            if (zhjMode === "comfy_tag") {
                blockTxt = `${IMG_OPEN}\nimage###${finalComfyPos}###\n${IMG_CLOSE}`;
            } else if (zhjMode === "comfy_scene_uc") {
                blockTxt = `${IMG_OPEN}\nimage###Scene:${finalComfyPos};\nChar1 UC:${finalComfyNeg};###\n${IMG_CLOSE}`;
            } else if (zhjMode === "comfy_hash_only") {
                blockTxt = `image###${finalComfyPos}###`;
            }

            const scopedStageKey = getProtagScopedImgKey(item.editKey || "custom", realStageIdx);
            const normScopedKey = normalizeImgKey(scopedStageKey);
            const oldBtnTxt = btnEl ? btnEl.textContent : "";
            if (btnEl) { btnEl.textContent = "⏳ 重绘中..."; btnEl.disabled = true; }
            showToast(`🎨 正在为【${u}】绘制【${item.cleanTitle || item.editKey} (第${realStageIdx}阶)】...`, "info", 4000);

            const prevBtnImg = curVars.按钮详情?.[item.editKey]?.forceLatestImg || curVars.按钮详情?.[item.editKey]?.imgUrl || "";
            const lockedChatKeyAtStart = getChatStoreKey();
            const lockedCharNameAtStart = u;

            const saveAndMountImg = async (imgSrc) => {
                if (!imgSrc) return false;
                capturedZhjSrcSet.add(imgSrc);
                capturedZhjSrcSet.add(getImgFingerprint(imgSrc));

                let finalSrc = imgSrc;
                if (!finalSrc.startsWith("data:") && !finalSrc.startsWith("http") && !finalSrc.startsWith("blob:") && !finalSrc.startsWith("/")) {
                    finalSrc = `data:image/png;base64,${finalSrc}`;
                }
                if (finalSrc.startsWith("blob:") || finalSrc.startsWith("http") || finalSrc.startsWith("/")) {
                    try {
                        const resp = await fetch(finalSrc, { cache: "no-store" });
                        const blob = await resp.blob();
                        finalSrc = await blobToDataUrl(blob, `gen_${Date.now()}.webp`);
                    } catch (e) {}
                }
                capturedZhjSrcSet.add(finalSrc);
                capturedZhjSrcSet.add(getImgFingerprint(finalSrc));

                if (finalSrc.startsWith("data:")) {
                    await rawSaveDataUrlToDB(normScopedKey, finalSrc).catch(() => {});
                    importedImgCache.set(normScopedKey, finalSrc);
                }
                const lightRef = finalSrc.startsWith("data:") ? normScopedKey : finalSrc;
                const poolRefKey = await registerImageToReusablePool(item.editKey, realStageIdx, finalSrc, lockedCharNameAtStart, { clientName: item.clientName });
                const effectiveRef = poolRefKey || lightRef;

                const curNowChar = detectProtagonistName(curVars);
                if (getChatStoreKey() !== lockedChatKeyAtStart || curNowChar !== lockedCharNameAtStart) {
                    if (getChatStoreKey() === lockedChatKeyAtStart && curVars.角色独立槽位?.[lockedCharNameAtStart]) {
                        const slot = curVars.角色独立槽位[lockedCharNameAtStart];
                        slot.按钮详情 = slot.按钮详情 || {};
                        const pObj = slot.按钮详情[item.editKey] || {};
                        const pList = Array.isArray(pObj.stageImgList?.[realStageIdx]) ? pObj.stageImgList[realStageIdx] : [];
                        slot.按钮详情[item.editKey] = {
                            ...pObj,
                            imgUrl: effectiveRef,
                            forceLatestImg: effectiveRef,
                            stageImgs: { ...(pObj.stageImgs || {}), [realStageIdx]: effectiveRef },
                            stageImgList: { ...(pObj.stageImgList || {}), [realStageIdx]: [effectiveRef, ...pList.filter(x => x !== effectiveRef)] }
                        };
                        saveChatCache(curVars);
                    }
                    showToast(`✅ 【${lockedCharNameAtStart} · ${item.cleanTitle || item.editKey}】后台生图已完成并存入该角色独立档案与图池！`, "success", 3000);
                    return true;
                }

                partRandomOffsetMap[item.editKey] = 0;

                if (item.isCustom && item.catTitle) {
                    const found = (curVars.自定义条目?.[item.catTitle] || []).find(x => x.id === item.editKey);
                    if (found) found.imgUrl = effectiveRef;
                }
                curVars.按钮详情 = curVars.按钮详情 || {};
                const prevObj = curVars.按钮详情[item.editKey] || {};
                const stageImgs = { ...(prevObj.stageImgs || {}), [realStageIdx]: effectiveRef };
                const prevList = Array.isArray(prevObj.stageImgList?.[realStageIdx]) ? prevObj.stageImgList[realStageIdx] : [];
                const nextList = [effectiveRef, ...prevList.filter(x => x !== effectiveRef)];
                const stageImgList = { ...(prevObj.stageImgList || {}), [realStageIdx]: nextList };
                curVars.按钮详情[item.editKey] = {
                    ...prevObj,
                    imgUrl: effectiveRef,
                    forceLatestImg: effectiveRef,
                    stageImgs,
                    stageImgList,
                    lastUpdateTs: Date.now()
                };

                curVars._lastImgGenKey = item.editKey;
                curVars._lastImgGenFloor = safeCtx()?.chat?.length || 0;
                recordToCgGallery(item.cleanTitle || item.editKey, finalSrc, realStageIdx, item.editKey);
                saveChatCache(curVars);
                latestStatus = getFallbackData();
                renderBody();

                const modalImg = document.getElementById("st-det-stage-img");
                const modalAfterImg = document.getElementById("st-det-cmp-after");
                const modalPh = document.getElementById("st-det-img-placeholder");
                const edImgInp = document.getElementById("st-ed-img");
                if (modalImg) {
                    modalImg.style.display = "none";
                    modalImg.removeAttribute("src");
                    setTimeout(() => {
                        modalImg.src = finalSrc;
                        modalImg.style.display = "block";
                    }, 40);
                }
                if (modalAfterImg) modalAfterImg.src = finalSrc;
                if (modalPh) modalPh.style.display = "none";
                if (edImgInp) edImgInp.value = effectiveRef;

                lastImageGenFinishTime = Date.now();
                showToast(`✅ 【${item.cleanTitle || item.editKey} (第${realStageIdx}阶)】生图成功，已挂载并收入永久图池！`, "success", 3200);
                return true;
            };

            const regStageImgTag = new RegExp("第[一二三四五六1-6]阶段：[^\\n<]*\\s*<" + "image>[\\s\\S]*?</" + "image>", "gi");
            const regPureImgTag = new RegExp("<" + "image>[\\s\\S]*?</" + "image>", "gi");
            const regHashBlock = new RegExp("image" + "###[\\s\\S]*?###", "gi");

            let domObserver = null;
            let origMesRaw = null;
            let origHtmlRaw = null;
            let lastIdx = -1;
            let lastMesTextEl = null;

            try {
                const customFnName = safeStr(userSettings.zhihuijiGlobalFn).trim();
                const candFns = [customFnName, "zhihuijiGenerate", "generateZhihuijiImage", "stZhihuijiGenerate"].filter(Boolean);
                for (const fnName of candFns) {
                    if (typeof window[fnName] === "function") {
                        const res = await window[fnName](zhjMode === "nai_original" ? rawInner : finalComfyPos, blockTxt, { silent: true, prompt: finalComfyPos, negative_prompt: finalComfyNeg, seed: Date.now() });
                        if (typeof res === "string" && res.length > 16) return await saveAndMountImg(res);
                        else if (res && (res.url || res.data || res.base64 || res.image)) return await saveAndMountImg(res.url || res.data || res.base64 || res.image);
                    }
                }

                const ctx = safeCtx(), chatArr = ctx?.chat || [];
                lastIdx = chatArr.length - 1;
                const allMesEls = document.querySelectorAll("#chat .mes");
                const lastMesEl = allMesEls.length ? allMesEls[allMesEls.length - 1] : null;
                lastMesTextEl = lastMesEl ? lastMesEl.querySelector(".mes_text") : null;

                if (lastMesTextEl && lastIdx >= 0 && chatArr[lastIdx]) {
                    lastMesTextEl.querySelectorAll(".st-zhj-parasite-box, .st-zhj-hidden-node").forEach(el => { try { el.remove(); } catch (e) {} });

                    pendingZhjTarget = { editKey: item.editKey, stageKey: scopedStageKey, stageIdx: realStageIdx, title: item.cleanTitle || item.editKey, isCustom: item.isCustom, catTitle: item.catTitle, ts: Date.now() };

                    origMesRaw = String(chatArr[lastIdx].mes || "");
                    origHtmlRaw = lastMesTextEl.innerHTML;

                    const oldNodesSnapshot = new Set(Array.from(lastMesTextEl.querySelectorAll("*")));
                    const existingSrcs = new Set();
                    const existingFps = new Set();
                    document.querySelectorAll("#chat .mes img").forEach(img => {
                        const s = img.getAttribute("src") || img.src || "";
                        if (s) {
                            existingSrcs.add(s);
                            existingFps.add(getImgFingerprint(s));
                        }
                    });
                    if (prevBtnImg) {
                        existingSrcs.add(prevBtnImg);
                        existingFps.add(getImgFingerprint(prevBtnImg));
                    }

                    // 1. 真实写入当前楼层末尾，让智绘姬 100% 识别
                    const cleanOrig = origMesRaw
                        .replace(regStageImgTag, "")
                        .replace(regPureImgTag, "")
                        .replace(regHashBlock, "");
                    chatArr[lastIdx].mes = cleanOrig + "\n\n" + blockTxt;

                    const updBlockFn = ctx?.updateMessageBlock || window.updateMessageBlock;
                    if (typeof updBlockFn === "function") {
                        try {
                            updBlockFn(lastIdx, chatArr[lastIdx], { rerenderMessage: true });
                        } catch (e) {}
                    } else {
                        let parasite = document.createElement("div");
                        parasite.className = "st-zhj-parasite-box";
                        const fmtFn = ctx?.messageFormatting || window.messageFormatting;
                        parasite.innerHTML = (typeof fmtFn === "function") ? (fmtFn(blockTxt, chatArr[lastIdx].name || "", false, false, lastIdx) || blockTxt) : blockTxt;
                        lastMesTextEl.appendChild(parasite);
                    }

                    // 2. 发射酒馆渲染事件唤醒智绘姬
                    if (ctx?.eventSource && ctx?.event_types) {
                        [ctx.event_types.CHARACTER_MESSAGE_RENDERED, ctx.event_types.MESSAGE_UPDATED, ctx.event_types.MESSAGE_EDITED, ctx.event_types.MESSAGE_RECEIVED].filter(Boolean).forEach(ev => {
                            try { ctx.eventSource.emit(ev, Math.max(0, lastIdx)); } catch (e) {}
                        });
                    }

                    // 3. 自动连点智绘姬在正文里生成的生图按钮
                    setTimeout(() => autoClickZhjTriggerInMes(lastMesTextEl, oldNodesSnapshot), 200);
                    setTimeout(() => autoClickZhjTriggerInMes(lastMesTextEl, oldNodesSnapshot), 650);
                    setTimeout(() => autoClickZhjTriggerInMes(lastMesTextEl, oldNodesSnapshot), 1300);

                    // 4. 轮询等待真正的新图片生成完成（旧图哪怕 DOM 节点重建也绝不抓取！）
                    const capturedSrc = await new Promise((resolve) => {
                        let ticks = 0;
                        const timer = setInterval(() => {
                            ticks++;
                            if (ticks <= 14) {
                                autoClickZhjTriggerInMes(lastMesTextEl, oldNodesSnapshot);
                            }
                            const imgs = Array.from(lastMesEl.querySelectorAll("img"));
                            for (const im of imgs) {
                                const s = im.getAttribute("src") || im.src || "";
                                if (!s || s.includes("loading") || s.includes("spinner") || s.includes("avatar") || im.closest(".avatar")) continue;
                                const fp = getImgFingerprint(s);
                                // ★ 核心防旧图锁：只要这张图的 URL 或指纹在生图前就已经存在，或者已经被抓过，直接跳过！
                                if (existingSrcs.has(s) || existingFps.has(fp) || capturedZhjSrcSet.has(s) || capturedZhjSrcSet.has(fp)) continue;

                                const isReadyData = s.startsWith("data:image/") || s.startsWith("blob:");
                                if (!isReadyData && im.complete === false && im.naturalWidth === 0 && ticks < 150) continue;
                                if (im.naturalWidth > 0 && im.naturalWidth < 64 && im.naturalHeight < 64) continue;

                                capturedZhjSrcSet.add(s);
                                capturedZhjSrcSet.add(fp);

                                clearInterval(timer);
                                resolve(s);
                                return;
                            }
                            if (ticks >= 180) { clearInterval(timer); resolve(""); }
                        }, 500);
                    });

                    if (domObserver) { domObserver.disconnect(); domObserver = null; }
                    if (lastIdx >= 0 && chatArr[lastIdx] && origMesRaw !== null) {
                        chatArr[lastIdx].mes = origMesRaw;
                        if (typeof updBlockFn === "function") {
                            try { updBlockFn(lastIdx, chatArr[lastIdx], { rerenderMessage: true }); } catch (e) {}
                        } else if (origHtmlRaw !== null && lastMesTextEl) {
                            lastMesTextEl.innerHTML = origHtmlRaw;
                        }
                    }
                    scrubRawBlocksFromChatDOM(true);

                    if (capturedSrc) {
                        pendingZhjTarget = null;
                        return await saveAndMountImg(capturedSrc);
                    }
                }
                showToast("⚠️ 等待生图超时！可在【⚙️设置 -> 二、AI外貌锁定与自动生图】中点击【🎯录制生图按钮】或切换生图格式。", "warn", 4200);
                return false;
            } catch (err) {
                showToast("❌ 后台生图出错：" + (err.message || "未知错误"), "error", 3500);
                return false;
            } finally {
                if (domObserver) { try { domObserver.disconnect(); } catch (e) {} }
                const ctx = safeCtx(), chatArr = ctx?.chat || [];
                if (lastIdx >= 0 && chatArr[lastIdx] && origMesRaw !== null) {
                    chatArr[lastIdx].mes = origMesRaw;
                    const updBlockFn = ctx?.updateMessageBlock || window.updateMessageBlock;
                    if (typeof updBlockFn === "function") {
                        try { updBlockFn(lastIdx, chatArr[lastIdx], { rerenderMessage: true }); } catch (e) {}
                    }
                }
                if (lastMesTextEl) {
                    lastMesTextEl.querySelectorAll(".st-zhj-parasite-box, .st-zhj-hidden-node").forEach(el => { try { el.remove(); } catch (e) {} });
                }
                isGeneratingImageBusy = false;
                scrubRawBlocksFromChatDOM(true);
                if (btnEl && !isBatchGeneratingAll) {
                    btnEl.textContent = oldBtnTxt || "🎨 生图";
                    btnEl.disabled = false;
                }
            }
        }

        async function triggerBatchGenerateAllImages(btnEl) {
            if (isBatchGeneratingAll) {
                isBatchGeneratingAll = false;
                showToast("🛑 已请求停止批量生图，当前这张图完成后即停！", "warn", 3000);
                if (btnEl) btnEl.textContent = "🎨 一键全生图";
                return;
            }
            if (!latestStatus) latestStatus = getFallbackData();
            const u = detectProtagonistName(curVars);
            const cats = latestStatus.categories || [];

            let picker = document.getElementById("st-batch-gen-picker-modal");
            if (!picker) {
                picker = document.createElement("div");
                picker.id = "st-batch-gen-picker-modal";
                picker.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.82);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:12px;";
                document.body.appendChild(picker);
            }

            const selectedKeys = new Set();
            const curCatObj = cats.find(c => c.title === activeCat) || cats[0];
            (curCatObj?.items || []).forEach(it => {
                if (it.editKey && !it.editKey.endsWith("_none")) selectedKeys.add(it.editKey);
            });

            const renderPickerHTML = () => {
                const oldScrollEl = picker.querySelector("#st-bg-scroll-body");
                const savedScrollTop = oldScrollEl ? oldScrollEl.scrollTop : 0;

                const groupsHtml = cats.map(cat => {
                    const validItems = (cat.items || []).filter(it => it.editKey && !it.editKey.endsWith("_none"));
                    if (!validItems.length) return "";
                    return `
                        <div style="margin-bottom:10px;background:rgba(0,0,0,0.35);border:1px solid rgba(244,114,182,0.25);border-radius:10px;padding:8px;">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                                <span style="font-size:12px;color:#fde047;font-weight:bold;">${cat.icon} ${cat.title}</span>
                                <button type="button" class="st-bg-sel-cat" data-cat="${cat.title}" style="background:rgba(255,255,255,0.12);color:#67e8f9;border:1px solid #67e8f9;border-radius:6px;padding:1px 8px;font-size:10.5px;cursor:pointer;">全选/反选本组</button>
                            </div>
                            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
                                ${validItems.map(it => {
                                    const isSel = selectedKeys.has(it.editKey);
                                    const stg = getItemRealStageNum(it, curVars);
                                    const shortTitle = String(it.cleanTitle || it.editKey).split(/[：:「（(]/)[0].trim();
                                    return `<button type="button" class="st-bg-item-btn" data-key="${it.editKey}" style="background:${isSel ? 'linear-gradient(135deg,#ec4899,#8b5cf6)' : 'rgba(255,255,255,0.08)'};color:${isSel ? '#fff' : '#cbd5e1'};border:1.5px solid ${isSel ? '#fde047' : 'rgba(255,255,255,0.15)'};border-radius:8px;padding:6px 4px;font-size:11px;font-weight:${isSel ? 'bold' : 'normal'};cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;">
                                        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${isSel ? "✅ " : ""}${shortTitle}</span>
                                        <span style="font-size:9.5px;color:${isSel ? '#fde047' : '#94a3b8'};">第 ${stg} 阶</span>
                                    </button>`;
                                }).join("")}
                            </div>
                        </div>
                    `;
                }).join("");

                picker.innerHTML = `
                    <div style="background:linear-gradient(160deg,#27153b,#0d0618);border:2px solid #f472b6;border-radius:16px;padding:14px;width:94vw;max-width:480px;max-height:86vh;display:flex;flex-direction:column;color:#fff;box-shadow:0 20px 60px #000;">
                        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;margin-bottom:8px;">
                            <div>
                                <div style="font-size:14px;font-weight:bold;color:#fde047;">🎨 点选需要生图的部位 (${u})</div>
                                <div style="font-size:10.5px;color:#fbcfe8;">点按下方按钮自由勾选，生成后自动按真实阶位存入永久图池</div>
                            </div>
                            <button id="st-bg-close" type="button" style="background:#ff003c;color:#fff;border:none;border-radius:8px;padding:4px 10px;font-weight:bold;cursor:pointer;">✕</button>
                        </div>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
                            <button type="button" id="st-bg-quick-6holes" class="st-pill-btn" style="padding:3px 8px;font-size:10.5px;color:#fda4af;">🌸 只选六孔</button>
                            <button type="button" id="st-bg-quick-preg" class="st-pill-btn" style="padding:3px 8px;font-size:10.5px;color:#f0abfc;">🤰 只选受孕4项</button>
                            <button type="button" id="st-bg-quick-wear" class="st-pill-btn" style="padding:3px 8px;font-size:10.5px;color:#67e8f9;">👗 只选穿搭8项</button>
                            <button type="button" id="st-bg-quick-all" class="st-pill-btn" style="padding:3px 8px;font-size:10.5px;color:#fde047;">🌟 全选所有</button>
                            <button type="button" id="st-bg-quick-clear" class="st-pill-btn" style="padding:3px 8px;font-size:10.5px;color:#94a3b8;">🧹 清空勾选</button>
                        </div>
                        <div id="st-bg-scroll-body" style="flex:1;overflow-y:auto;padding-right:2px;">${groupsHtml}</div>
                        <div style="padding-top:10px;border-top:1px solid rgba(255,255,255,0.15);display:flex;justify-content:space-between;align-items:center;gap:8px;">
                            <span style="font-size:12px;color:#a6e3a1;font-weight:bold;">已勾选：<b style="color:#fde047;font-size:14px;">${selectedKeys.size}</b> 个部位</span>
                            <button type="button" id="st-bg-start-btn" style="background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;border:none;border-radius:10px;padding:8px 18px;font-size:13px;font-weight:bold;cursor:pointer;box-shadow:0 4px 15px rgba(236,72,153,0.5);">🚀 立即依次生成 (${selectedKeys.size}项)</button>
                        </div>
                    </div>
                `;

                const newScrollEl = picker.querySelector("#st-bg-scroll-body");
                if (newScrollEl) newScrollEl.scrollTop = savedScrollTop;

                picker.querySelector("#st-bg-close").onclick = () => { picker.style.display = "none"; };
                picker.onclick = (e) => { if (e.target === picker) picker.style.display = "none"; };

                picker.querySelectorAll(".st-bg-item-btn").forEach(b => {
                    b.onclick = () => {
                        const k = b.getAttribute("data-key");
                        if (selectedKeys.has(k)) selectedKeys.delete(k);
                        else selectedKeys.add(k);
                        renderPickerHTML();
                    };
                });

                picker.querySelectorAll(".st-bg-sel-cat").forEach(b => {
                    b.onclick = () => {
                        const cTitle = b.getAttribute("data-cat");
                        const targetCat = cats.find(c => c.title === cTitle);
                        if (!targetCat) return;
                        const keys = (targetCat.items || []).map(it => it.editKey).filter(k => k && !k.endsWith("_none"));
                        const allIn = keys.every(k => selectedKeys.has(k));
                        keys.forEach(k => { if (allIn) selectedKeys.delete(k); else selectedKeys.add(k); });
                        renderPickerHTML();
                    };
                });

                picker.querySelector("#st-bg-quick-6holes").onclick = () => {
                    selectedKeys.clear();
                    ["骚口实况", "胸部实况", "小穴实况", "子宫实况", "阴蒂尿道", "屁眼实况"].forEach(k => selectedKeys.add(k));
                    renderPickerHTML();
                };
                picker.querySelector("#st-bg-quick-preg").onclick = () => {
                    selectedKeys.clear();
                    ["排卵周期", "受精断面", "精液归属", "孕肚进度"].forEach(k => selectedKeys.add(k));
                    renderPickerHTML();
                };
                picker.querySelector("#st-bg-quick-wear").onclick = () => {
                    selectedKeys.clear();
                    ["穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子"].forEach(k => selectedKeys.add(k));
                    renderPickerHTML();
                };
                picker.querySelector("#st-bg-quick-all").onclick = () => {
                    cats.forEach(c => (c.items || []).forEach(it => {
                        if (it.editKey && !it.editKey.endsWith("_none")) selectedKeys.add(it.editKey);
                    }));
                    renderPickerHTML();
                };
                picker.querySelector("#st-bg-quick-clear").onclick = () => {
                    selectedKeys.clear();
                    renderPickerHTML();
                };

                picker.querySelector("#st-bg-start-btn").onclick = async () => {
                    if (!selectedKeys.size) {
                        showToast("⚠️ 请至少点选 1 个需要生图的部位！", "warn", 2200);
                        return;
                    }
                    picker.style.display = "none";
                    const targetItems = [];
                    cats.forEach(c => (c.items || []).forEach(it => {
                        if (it.editKey && selectedKeys.has(it.editKey)) targetItems.push(it);
                    }));

                    isBatchGeneratingAll = true;
                    let successCnt = 0;
                    for (let i = 0; i < targetItems.length; i++) {
                        if (!isBatchGeneratingAll) break;
                        const item = targetItems[i];
                        const curStageIdx = getItemRealStageNum(item, curVars);

                        const liveBtn = document.getElementById("st-main-batch-gen-all");
                        if (liveBtn) liveBtn.textContent = `🛑 停止 (${i + 1}/${targetItems.length})`;

                        const ok = await silentBackgroundGenerateImage(item, curStageIdx, u, null);
                        if (ok) successCnt++;
                        await new Promise(r => setTimeout(r, 1200));
                    }
                    isBatchGeneratingAll = false;
                    const liveBtn = document.getElementById("st-main-batch-gen-all");
                    if (liveBtn) liveBtn.textContent = "🎨 一键全生图";
                    showToast(`🎉 点选批量生图完成！已生成 ${successCnt}/${targetItems.length} 张图并存入永久复用图池！`, "success", 4000);
                };
            };

            renderPickerHTML();
            picker.style.display = "flex";
        }

        function checkAndQueueMajorChangeAutoGen(categories, u) {
            if (!userSettings.autoGenOnMajorChange || viewingHistoryFloor !== null) return;
            const allItems = [];
            (categories || []).forEach(c => (c.items || []).forEach(it => allItems.push(it)));
            const curTierSnap = {};
            allItems.forEach(item => {
                if (!item.editKey) return;
                curTierSnap[item.editKey] = getItemRealStageNum(item, curVars);
            });
            if (Object.keys(prevRecordedTiersForAutoGen).length === 0) { prevRecordedTiersForAutoGen = curTierSnap; return; }
            allItems.forEach(item => {
                const k = item.editKey;
                if (!k || !userSettings.autoGenItemMap?.[k]) return;
                const newStg = curTierSnap[k] || 1, oldStg = prevRecordedTiersForAutoGen[k] || 1;
                if (newStg !== oldStg) {
                    const scopedKey = getProtagScopedImgKey(k, newStg);
                    const alreadyHasStageImg = Boolean(curVars.按钮详情?.[k]?.stageImgs?.[newStg] || queryImportedImage(scopedKey));
                    if (!alreadyHasStageImg && !autoGenQueue.some(q => q.editKey === k && q.stageIdx === newStg)) {
                        autoGenQueue.push({ item, stageIdx: newStg, u, editKey: k });
                    }
                }
            });
            prevRecordedTiersForAutoGen = curTierSnap;
            processAutoGenQueue();
        }

        async function processAutoGenQueue() {
            if (!userSettings.autoGenOnMajorChange || isGeneratingImageBusy || !autoGenQueue.length) return;
            const cooldownMs = Math.max(5, safeNum(userSettings.autoGenCooldownSec, 30)) * 1000;
            const elapsed = Date.now() - lastImageGenFinishTime;
            if (elapsed < cooldownMs) { setTimeout(processAutoGenQueue, cooldownMs - elapsed + 500); return; }
            const task = autoGenQueue.shift();
            if (!task) return;
            await silentBackgroundGenerateImage(task.item, task.stageIdx, task.u, null);
            if (autoGenQueue.length > 0) setTimeout(processAutoGenQueue, cooldownMs);
        }

        function bindCardThumbnailElement(thumbWrapEl, item) {
            if (!thumbWrapEl) return;
            const candidates = getStageImageCandidates(item);
            if (!candidates.length) { thumbWrapEl.style.display = "none"; return; }
            const imgEl = thumbWrapEl.querySelector("img");
            let idx = 0;
            const tryNext = async () => {
                if (idx >= candidates.length) { thumbWrapEl.style.display = "none"; return; }
                const ref = candidates[idx++];
                if (ref.startsWith("data:") || ref.startsWith("http") || ref.startsWith("blob:") || ref.startsWith("/")) {
                    imgEl.onerror = () => {
                        if (ref.startsWith("/")) deadPhysicalUrlSet.add(ref);
                        tryNext();
                    };
                    imgEl.onload = () => { thumbWrapEl.style.display = "flex"; };
                    imgEl.src = ref;
                } else {
                    const dataUrl = await fetchImageAsyncFromDB(ref);
                    if (dataUrl) {
                        imgEl.onerror = tryNext;
                        imgEl.onload = () => { thumbWrapEl.style.display = "flex"; };
                        imgEl.src = dataUrl;
                    } else {
                        tryNext();
                    }
                }
            };
            thumbWrapEl.onclick = (e) => { e.stopPropagation(); openTrueFullscreenImage(imgEl.src); };
            tryNext();
        }

        let __stPopoverCloseCooldown = 0;

        function showTagDetailPopover(title, badgeText, originText, effectText, thoughtHint) {
            if (Date.now() - __stPopoverCloseCooldown < 400) return;

            let mask = document.getElementById("st-tag-popover-mask");
            if (!mask) {
                mask = document.createElement("div");
                mask.id = "st-tag-popover-mask";
                mask.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,0.52);backdrop-filter:blur(2px);display:none;align-items:center;justify-content:center;padding:14px;touch-action:none;";
                document.body.appendChild(mask);
            }

            let pop = document.getElementById("st-tag-popover");
            if (!pop) {
                pop = document.createElement("div");
                pop.id = "st-tag-popover";
                document.body.appendChild(pop);
            }
            if (pop.parentElement !== mask) mask.appendChild(pop);
            pop.style.cssText = "position:relative;z-index:2147483647;max-width:340px;width:88vw;background:linear-gradient(155deg, rgba(28, 12, 42, 0.98), rgba(10, 5, 20, 0.99));border:1.5px solid #f472b6;border-radius:14px;padding:13px 15px;color:#fdf2f8;font-size:12px;line-height:1.68;box-shadow:0 18px 46px rgba(0,0,0,0.92), 0 0 24px rgba(244,114,182,0.35);pointer-events:auto;display:block;";

            const closeAllSafely = (ev) => {
                if (ev) {
                    ev.stopPropagation();
                    ev.stopImmediatePropagation();
                    ev.preventDefault();
                }
                __stPopoverCloseCooldown = Date.now();
                pop.style.display = "none";
                setTimeout(() => {
                    mask.style.display = "none";
                }, 120);
            };

            pop.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;border-bottom:1px solid rgba(244,114,182,0.35);padding-bottom:7px;margin-bottom:8px;">
                    <span style="font-size:13px;font-weight:bold;color:#fde047;flex:1;word-break:break-word;">${title}</span>
                    <span style="background:rgba(244,114,182,0.25);border:1px solid #f472b6;color:#fff;padding:1px 8px;border-radius:99px;font-size:10.5px;font-weight:bold;white-space:nowrap;">${badgeText}</span>
                    <button id="st-tag-pop-close" type="button" title="关闭窗口" style="background:#ff003c;color:#fff;border:1.5px solid #ffe4e6;border-radius:8px;padding:4px 11px;font-size:13px;font-weight:bold;cursor:pointer;line-height:1;flex-shrink:0;box-shadow:0 2px 8px rgba(255,0,60,0.6);">✕</button>
                </div>
                <div style="margin-bottom:6px;"><b style="color:#f472b6;">🔍 状态成因：</b><span style="color:#e2e8f0;">${originText}</span></div>
                <div style="margin-bottom:6px;"><b style="color:#67e8f9;">⚡ 躯体与剧情影响：</b><span style="color:#cbd5e1;">${effectText}</span></div>
                <div style="background:rgba(244,114,182,0.12);border-left:2.5px solid #f472b6;padding:6px 9px;border-radius:0 6px 6px 0;font-style:italic;color:#ffd6e4;font-size:11.5px;">💭 “${thoughtHint}”</div>
            `;

            mask.style.display = "flex";

            const closeBtn = pop.querySelector("#st-tag-pop-close");
            if (closeBtn) {
                closeBtn.onclick = closeAllSafely;
            }
            mask.onclick = (ev) => {
                if (ev.target === mask) closeAllSafely(ev);
            };
        }

        function bindLongPressOrClickTag(el, detailData) {
            if (!el) return;
            el.classList.add("st-tag-pressable");
            let timer = null;
            const trigger = (e) => {
                e.stopPropagation();
                playSynthSound("squelch");
                showTagDetailPopover(detailData.title, detailData.badge, detailData.origin, detailData.effect, detailData.thought);
            };
            el.onpointerdown = (e) => { timer = setTimeout(() => trigger(e), 240); };
            el.onpointerup = () => clearTimeout(timer);
            el.onpointerleave = () => clearTimeout(timer);
            el.onclick = trigger;
        }

        function showDetailPopup(item) {
            const modal = document.getElementById("st-v5-modal");
            if (!modal) return;
            const tc = THEMES[userSettings.theme] || THEMES["魅魔粉"], u = detectProtagonistName(curVars);
            const parts = safeStr(item.desc).split("💭"), objText = safeStr(parts[0]).trim();
            const thoughtText = parts[1] ? cleanThoughtText(parts[1].replace(/【.*?实时心声】：/g, "").replace(/[“”"]/g, "").trim()) : "……";
            const customRec = item.isCustom ? curVars.自定义条目?.[item.catTitle]?.find(x => x.id === item.editKey) : null;
            const overrideRec = customRec || curVars.按钮详情?.[item.editKey] || {};
            const candidates = getStageImageCandidates(item);
            const initLv1Cands = getInitialLv1ImageCandidates(item.editKey);
            const curPct = (item.pct !== null && item.pct !== undefined) ? item.pct : 0;
            const curStageIdx = getItemRealStageNum(item, curVars);
            const lockedVal = typeof curVars.上帝强制锁定?.[item.editKey] === "number" ? curVars.上帝强制锁定[item.editKey] : null;
            const isAutoGenChecked = Boolean(userSettings.autoGenItemMap?.[item.editKey]);
            const isPinned = Boolean(userSettings.pinnedItems?.[item.editKey]);
            const pinKey = getGlobalPinKey(item.editKey, curStageIdx);

            const box = modal.querySelector(".st-modal-box");
            box.style.background = tc.bg; box.style.border = tc.border; box.style.color = tc.text;
            const curCatForNav = (latestStatus?.categories || []).find(c => (c.items || []).some(it => it.editKey === item.editKey));
            const siblingItems = curCatForNav?.items || [];
            const curSiblingIdx = siblingItems.findIndex(it => it.editKey === item.editKey);

            box.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.12);">
                    <div style="font-size:14.5px;font-weight:bold;color:#f9e2af;word-break:break-word;flex:1;">${item.cleanTitle || item.rawKey}</div>
                    ${siblingItems.length > 1 ? `
                    <div style="display:flex;gap:4px;flex-shrink:0;">
                        <button id="st-det-prev-item" type="button" title="切换上一项" style="background:rgba(255,255,255,0.12);color:#fde047;border:1px solid rgba(253,224,71,0.4);border-radius:7px;padding:3px 8px;font-size:11px;font-weight:bold;cursor:pointer;">◀</button>
                        <button id="st-det-next-item" type="button" title="切换下一项" style="background:rgba(255,255,255,0.12);color:#fde047;border:1px solid rgba(253,224,71,0.4);border-radius:7px;padding:3px 8px;font-size:11px;font-weight:bold;cursor:pointer;">▶</button>
                    </div>` : ""}
                    <button id="st-det-close" type="button" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer;flex-shrink:0;">✕</button>
                </div>
                ${item.barHTML || ""}
                <div id="st-det-img-wrap" style="margin-top:10px;display:flex;flex-direction:column;gap:6px;background:rgba(0,0,0,0.32);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
                        <span style="font-size:11.5px;color:${tc.prim};font-weight:bold;">🖼️ 第 ${curStageIdx} 阶局部特写</span>
                        <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                            ${initLv1Cands.length ? `<button id="st-det-compare-btn" type="button" style="background:rgba(168,85,247,0.22);color:#e9d5ff;border:1px solid #c084fc;border-radius:6px;padding:3px 7px;font-size:10.5px;font-weight:bold;cursor:pointer;">⚖️ 堕落前后对比</button>` : ""}
                            <button id="st-det-switch-pool-btn" type="button" title="在永久图池同阶图与初始底图之间随机切换" style="background:rgba(16,185,129,0.22);color:#6ee7b7;border:1px solid #10b981;border-radius:6px;padding:3px 7px;font-size:10.5px;font-weight:bold;cursor:pointer;">🎲 换图(${candidates.length})</button>
                            <button id="st-det-fav-img-btn" type="button" style="background:rgba(255,255,255,0.12);color:#fde047;border:1px solid #fde047;border-radius:6px;padding:3px 7px;font-size:10.5px;font-weight:bold;cursor:pointer;">⭐ 收藏</button>                           
                            <button id="st-det-dl-img-btn" type="button" style="background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;border-radius:6px;padding:3px 7px;font-size:10.5px;font-weight:bold;cursor:pointer;">💾 下载</button>
                            <button id="st-det-global-img-pin" type="button" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid #f472b6;border-radius:6px;padding:3px 7px;font-size:10.5px;font-weight:bold;cursor:pointer;">🌐 全局</button>
                            <button id="st-det-zhj-gen" type="button" style="background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;border:none;border-radius:6px;padding:3px 10px;font-size:11px;font-weight:bold;cursor:pointer;">🎨 生图</button>
                        </div>
                    </div>
                    <img id="st-det-stage-img" style="display:none;width:100%;max-height:240px;object-fit:contain;border-radius:8px;cursor:zoom-in;background:#0a0612;" alt="部位实况">
                    <div id="st-det-compare-view" style="display:none;grid-template-columns:1fr 1fr;gap:8px;background:#090410;padding:6px;border-radius:8px;border:1px dashed #c084fc;">
                        <div style="display:flex;flex-direction:column;gap:4px;align-items:center;">
                            <span style="font-size:10.5px;color:#a6e3a1;font-weight:bold;">🌸 初见完好态 (Lv.1)</span>
                            <img id="st-det-cmp-before" style="width:100%;height:145px;object-fit:cover;border-radius:6px;border:1px solid #a6e3a1;cursor:zoom-in;">
                        </div>
                        <div style="display:flex;flex-direction:column;gap:4px;align-items:center;">
                            <span style="font-size:10.5px;color:#ff4d6d;font-weight:bold;">💀 现今恶堕态 (Lv.${curStageIdx})</span>
                            <img id="st-det-cmp-after" style="width:100%;height:145px;object-fit:cover;border-radius:6px;border:1px solid #ff4d6d;cursor:zoom-in;">
                        </div>
                    </div>
                    <div id="st-det-img-placeholder" style="font-size:11.5px;color:#a6adc8;padding:12px 8px;text-align:center;border:1px dashed rgba(255,255,255,0.15);border-radius:8px;">暂无第 ${curStageIdx} 阶配图，点击右上角「🎨 生图」将在后台直接生成该部位微距特写图。</div>
                </div>
                <div style="margin-top:10px;background:linear-gradient(160deg,rgba(15,8,26,0.68),rgba(5,2,12,0.82));border-radius:11px;padding:12px 14px;border:1px solid rgba(255,255,255,0.1);border-left:3.5px solid #c084fc;line-height:1.8;font-size:12.5px;white-space:pre-wrap;word-break:break-word;">${objText}</div>
                <div style="margin-top:10px;background:linear-gradient(145deg,rgba(244,114,182,0.16),rgba(168,85,247,0.1));border:1px solid rgba(244,114,182,0.42);border-left:4px solid ${tc.prim};border-radius:12px;padding:12px 14px;font-size:12.6px;line-height:1.85;color:#ffe4e6;">
                    <div style="font-weight:bold;font-size:11.5px;color:${tc.prim};margin-bottom:4px;">💭 ${u} 的深层内心独白：</div>
                    <div>“*${thoughtText}*”</div>
                </div>
                <div style="margin-top:12px;">
                    <button id="st-toggle-edit-drawer" type="button" style="width:100%;background:linear-gradient(135deg,rgba(244,114,182,0.2),rgba(192,132,252,0.2));border:1px solid rgba(244,114,182,0.45);color:#fde047;border-radius:9px;padding:8px 12px;font-size:12.5px;font-weight:bold;cursor:pointer;">✏️ 修改 / 调教此项（展开编辑与滑块面板）</button>
                </div>
                <div id="st-det-edit-drawer" style="display:none;margin-top:10px;background:rgba(0,0,0,0.42);border:1px dashed rgba(255,255,255,0.18);border-radius:10px;padding:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                        <div style="display:flex;gap:5px;flex-wrap:wrap;">
                            <button id="st-det-local-up" type="button" style="background:rgba(166,227,161,0.2);color:#a6e3a1;border:1px solid #a6e3a1;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">📂 本地传图</button>
                            <input id="st-det-local-file" type="file" accept="image/*" style="display:none;">
                            <button id="st-det-copy-tag" type="button" style="background:rgba(255,255,255,0.1);color:#f9e2af;border:1px solid rgba(249,226,175,0.4);border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">📋 复制生图Tag</button>
                            <button id="st-det-pin-btn" type="button" style="background:${isPinned ? '#f59e0b' : 'rgba(255,255,255,0.12)'};color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">${isPinned ? "📌 已锁防改" : "📌 锁定文案"}</button>
                        </div>
                        <button id="st-det-ai-btn" type="button" style="background:rgba(203,166,247,0.2);color:#cba6f7;border:1px solid #cba6f7;border-radius:6px;padding:3px 9px;font-size:11px;cursor:pointer;">✨ AI重写文案</button>
                    </div>
                    <label style="display:flex;align-items:center;gap:5px;font-size:11px;color:#fde047;cursor:pointer;background:rgba(251,191,36,0.1);padding:4px 8px;border-radius:6px;margin-bottom:8px;">
                        <input id="st-det-autogen-chk" type="checkbox" ${isAutoGenChecked ? "checked" : ""}>
                        <span>⚡ 将此项加入【自动生图监控列表】</span>
                    </label>
                    ${(!String(item.editKey).endsWith("_none")) ? `
                    <div style="background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.35);border-radius:8px;padding:7px 10px;margin-bottom:8px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#fde047;font-weight:bold;">
                            <span>👑 强制锁定数值/阶位：<b id="st-god-val-label">${lockedVal !== null ? lockedVal + "% (第" + (tier6(lockedVal, item.editKey === "shame" || item.editKey === "sta" || item.editKey === "当前姿势") + 1) + "阶·已锁定)" : curPct + "% (第" + curStageIdx + "阶·自动)"}</b></span>
                            <button id="st-god-unlock" type="button" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:5px;padding:1px 7px;font-size:10.5px;cursor:pointer;">解除锁定</button>
                        </div>
                        <input id="st-god-slider" type="range" min="0" max="100" value="${lockedVal !== null ? lockedVal : curPct}" style="width:100%;margin-top:5px;cursor:pointer;">
                    </div>` : ""}
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
                        <input id="st-ed-stage" value="${safeStr(overrideRec.stage).replace(/"/g, "&quot;")}" placeholder="自定义阶位标签" style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:12px;">
                        <input id="st-ed-img" value="${safeStr(overrideRec.imgUrl).replace(/"/g, "&quot;")}" placeholder="绑定图片名/URL" style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:12px;">
                    </div>
                    <textarea id="st-ed-desc" rows="3" style="width:100%;box-sizing:border-box;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;margin-bottom:6px;">${safeStr(overrideRec.desc || objText)}</textarea>
                    <textarea id="st-ed-thought" rows="3" style="width:100%;box-sizing:border-box;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;margin-bottom:8px;">${safeStr(overrideRec.thought || thoughtText)}</textarea>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                        ${item.isClient ? `<button id="st-det-block-client" type="button" style="background:rgba(243,139,168,0.2);color:#ff85a1;border:1px solid #ff4d6d;border-radius:6px;padding:5px 10px;font-size:11.5px;cursor:pointer;margin-right:auto;">🚫 屏蔽此恩客</button>` : ""}
                        ${item.isCustom ? `<button id="st-det-del-custom" type="button" style="background:rgba(243,139,168,0.2);color:#ff85a1;border:1px solid #ff4d6d;border-radius:6px;padding:5px 10px;font-size:11.5px;cursor:pointer;margin-right:auto;">🗑️ 删除自定义</button>` : ""}
                        <button id="st-det-reset" type="button" style="background:rgba(255,255,255,0.1);color:#cdd6f4;border:none;border-radius:6px;padding:5px 10px;font-size:11.5px;cursor:pointer;">↩️ 恢复默认</button>
                        <button id="st-det-save" type="button" style="background:${tc.prim};color:#11111b;border:none;border-radius:6px;padding:5px 14px;font-size:11.5px;font-weight:bold;cursor:pointer;">💾 保存修改</button>
                    </div>
                </div>`;
            modal.style.display = "flex";

            const editDrawer = box.querySelector("#st-det-edit-drawer");
            const toggleDrawerBtn = box.querySelector("#st-toggle-edit-drawer");
            toggleDrawerBtn.onclick = () => {
                const show = editDrawer.style.display === "none";
                editDrawer.style.display = show ? "block" : "none";
                toggleDrawerBtn.textContent = show ? "🔼 收起编辑与调教面板" : "✏️ 修改 / 调教此项（展开编辑与滑块面板）";
            };

            const imgEl = box.querySelector("#st-det-stage-img"), phEl = box.querySelector("#st-det-img-placeholder");
            let candIdx = 0;
            const tryNextImg = async () => {
                if (candIdx >= candidates.length) { imgEl.style.display = "none"; phEl.style.display = "block"; return; }
                const ref = candidates[candIdx++];
                if (ref.startsWith("data:") || ref.startsWith("http") || ref.startsWith("blob:") || ref.startsWith("/")) {
                    imgEl.onerror = () => {
                        if (ref.startsWith("/")) deadPhysicalUrlSet.add(ref);
                        tryNextImg();
                    };
                    imgEl.onload = () => { imgEl.style.display = "block"; phEl.style.display = "none"; updateFavBtnUI(); };
                    imgEl.src = ref;
                } else {
                    const dataUrl = await fetchImageAsyncFromDB(ref);
                    if (dataUrl) {
                        imgEl.onerror = tryNextImg;
                        imgEl.onload = () => { imgEl.style.display = "block"; phEl.style.display = "none"; updateFavBtnUI(); };
                        imgEl.src = dataUrl;
                    } else {
                        tryNextImg();
                    }
                }
            };
            imgEl.onclick = () => openTrueFullscreenImage(imgEl.src);
            if (candidates.length > 0) tryNextImg();

            const cmpBtn = box.querySelector("#st-det-compare-btn"), cmpView = box.querySelector("#st-det-compare-view");
            if (cmpBtn && cmpView) {
                cmpBtn.onclick = () => {
                    const isShowingCmp = cmpView.style.display === "grid";
                    if (isShowingCmp) {
                        cmpView.style.display = "none";
                        if (imgEl.src) imgEl.style.display = "block";
                        cmpBtn.textContent = "⚖️ 堕落前后对比";
                    } else {
                        const beforeImg = box.querySelector("#st-det-cmp-before"), afterImg = box.querySelector("#st-det-cmp-after");
                        let bIdx = 0;
                        const tryBefore = async () => {
                            if (bIdx >= initLv1Cands.length) return;
                            const ref = initLv1Cands[bIdx++];
                            if (ref.startsWith("data:") || ref.startsWith("http") || ref.startsWith("blob:") || ref.startsWith("/")) {
                                beforeImg.onerror = tryBefore;
                                beforeImg.src = ref;
                            } else {
                                const dUrl = await fetchImageAsyncFromDB(ref);
                                if (dUrl) { beforeImg.onerror = tryBefore; beforeImg.src = dUrl; }
                                else tryBefore();
                            }
                        };
                        tryBefore();
                        afterImg.src = imgEl.src || initLv1Cands[0] || "";
                        beforeImg.onclick = () => openTrueFullscreenImage(beforeImg.src);
                        afterImg.onclick = () => openTrueFullscreenImage(afterImg.src);
                        imgEl.style.display = "none";
                        phEl.style.display = "none";
                        cmpView.style.display = "grid";
                        cmpBtn.textContent = "🖼️ 返回单图";
                    }
                };
            }

            const favBtn = box.querySelector("#st-det-fav-img-btn");
            function updateFavBtnUI() {
                if (!favBtn) return;
                const currentSrc = imgEl?.getAttribute("src") || imgEl?.src || "";
                const isFav = Boolean(currentSrc && imgEl?.style.display !== "none" && isImageFavorited(currentSrc));
                favBtn.style.background = isFav ? "linear-gradient(135deg,#fde047,#f59e0b)" : "rgba(255,255,255,0.12)";
                favBtn.style.color = isFav ? "#111" : "#fde047";
                favBtn.textContent = isFav ? "🌟 已收藏" : "⭐ 收藏";
            }
            favBtn.onclick = async () => {
                const currentSrc = imgEl?.getAttribute("src") || imgEl?.src || "";
                if (!currentSrc || imgEl?.style.display === "none") { showToast("⚠️ 当前还没有可收藏的图片！", "warn", 2500); return; }
                await toggleFavoriteImage(currentSrc, { charName: u, editKey: item.editKey, stageIdx: curStageIdx, title: `${u} · ${item.cleanTitle || item.editKey} (第${curStageIdx}阶)` });
                updateFavBtnUI();
            };
            const swPoolBtn = box.querySelector("#st-det-switch-pool-btn");
            if (swPoolBtn) {
                swPoolBtn.onclick = () => {
                    if (candidates.length <= 1) {
                        showToast(`💡 当前【${item.cleanTitle || item.editKey}】第 ${curStageIdx} 阶仅有 ${candidates.length} 张可用图，点击右侧【🎨 生图】即可生成更多同阶美图加入轮播池！`, "warn", 3200);
                        return;
                    }
                    partRandomOffsetMap[item.editKey] = (partRandomOffsetMap[item.editKey] || 0) + 1;
                    userSettings.poolRandomEnabled = true;
                    saveSettings();
                    const newCands = getStageImageCandidates(item);
                    candidates.length = 0;
                    newCands.forEach(c => candidates.push(c));
                    candIdx = 0;
                    tryNextImg();
                    renderBody();
                    const curPickNum = (partRandomOffsetMap[item.editKey] % candidates.length) + 1;
                    showToast(`🎲 已切换【${item.cleanTitle || item.editKey}】第 ${curStageIdx} 阶配图 (${curPickNum}/${candidates.length})！`, "info", 1800);
                };
            }

            box.querySelector("#st-det-dl-img-btn").onclick = () => {
                const currentSrc = imgEl?.getAttribute("src") || imgEl?.src || "";
                if (!currentSrc || imgEl?.style.display === "none") { showToast("⚠️ 当前还没有可下载的图片！", "warn", 2500); return; }
                downloadImageToDevice(currentSrc, `${u}_${item.editKey}_第${curStageIdx}阶`);
            };

            const gPinBtn = box.querySelector("#st-det-global-img-pin");
            const updateGPinUI = () => {
                const isPinnedGlobal = Boolean(userSettings.globalPinnedStageImgs?.[pinKey]);
                gPinBtn.style.background = isPinnedGlobal ? "linear-gradient(135deg,#ec4899,#8b5cf6)" : "rgba(255,255,255,0.12)";
                gPinBtn.textContent = isPinnedGlobal ? "🌐 全局中(关)" : "🌐 全局";
            };
            updateGPinUI();
            gPinBtn.onclick = async () => {
                userSettings.globalPinnedStageImgs = userSettings.globalPinnedStageImgs || {};
                if (userSettings.globalPinnedStageImgs[pinKey]) {
                    delete userSettings.globalPinnedStageImgs[pinKey];
                    saveSettings(); updateGPinUI(); latestStatus = getFallbackData(); renderBody(); showDetailPopup(item);
                    showToast(`🔄 已关闭全局替换，恢复显示初始底图！`, "info", 2800);
                } else {
                    const currentSrc = imgEl?.getAttribute("src") || imgEl?.src || "";
                    if (!currentSrc || imgEl?.style.display === "none") { showToast("⚠️ 当前还没有可设为全局的图片！", "warn", 2500); return; }
                    let dUrl = currentSrc;
                    if (!dUrl.startsWith("data:")) {
                        try { const r = await fetch(currentSrc); dUrl = await blobToDataUrl(await r.blob(), "gpin.webp"); } catch (e) {}
                    }
                    await rawSaveDataUrlToDB(pinKey, dUrl).catch(() => {});
                    userSettings.globalPinnedStageImgs[pinKey] = true;
                    saveSettings(); updateGPinUI(); latestStatus = getFallbackData(); renderBody();
                    showToast(`🌐 已设为【全局默认显示】！随时再次点击即可关闭回到初始图！`, "success", 3200);
                }
            };

            const pinBtn = box.querySelector("#st-det-pin-btn");
            if (pinBtn) {
                pinBtn.onclick = () => {
                    userSettings.pinnedItems = userSettings.pinnedItems || {};
                    userSettings.pinnedItems[item.editKey] = !userSettings.pinnedItems[item.editKey];
                    saveSettings();
                    pinBtn.textContent = userSettings.pinnedItems[item.editKey] ? "📌 已锁防改" : "📌 锁定文案";
                    pinBtn.style.background = userSettings.pinnedItems[item.editKey] ? "#f59e0b" : "rgba(255,255,255,0.12)";
                };
            }

            const autoGenChk = box.querySelector("#st-det-autogen-chk");
            if (autoGenChk) {
                autoGenChk.onchange = () => {
                    userSettings.autoGenItemMap = userSettings.autoGenItemMap || {};
                    userSettings.autoGenItemMap[item.editKey] = autoGenChk.checked;
                    saveSettings();
                };
            }

            const godSlider = box.querySelector("#st-god-slider"), godLabel = box.querySelector("#st-god-val-label");
            let tempGodVal = lockedVal;
            if (godSlider) {
                const isRev = (item.editKey === "shame" || item.editKey === "sta" || item.editKey === "当前姿势");
                godSlider.oninput = () => {
                    tempGodVal = parseInt(godSlider.value, 10);
                    const previewStg = tier6(tempGodVal, isRev) + 1;
                    if (godLabel) godLabel.textContent = `${tempGodVal}% (第${previewStg}阶·待保存)`;
                };
                box.querySelector("#st-god-unlock").onclick = () => {
                    tempGodVal = null;
                    if (curVars.上帝强制锁定) delete curVars.上帝强制锁定[item.editKey];
                    if (godLabel) godLabel.textContent = `${curPct}% (已解除锁定)`;
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                };
            }

            const upBtn = box.querySelector("#st-det-local-up"), fileInp = box.querySelector("#st-det-local-file");
            if (upBtn && fileInp) {
                upBtn.onclick = () => fileInp.click();
                fileInp.onchange = async (e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    const scopedKey = getProtagScopedImgKey(item.editKey, curStageIdx);
                    const res = await saveSingleImageToDB(scopedKey, f);
                    if (res?.dUrl) {
                        const poolRefKey = await registerImageToReusablePool(item.editKey, curStageIdx, res.dUrl, u, { clientName: item.clientName });
                        const effectiveRef = poolRefKey || res.normKey;
                        partRandomOffsetMap[item.editKey] = 0;
                        curVars.按钮详情 = curVars.按钮详情 || {};
                        const prev = curVars.按钮详情[item.editKey] || {};
                        const prevList = Array.isArray(prev.stageImgList?.[curStageIdx]) ? prev.stageImgList[curStageIdx] : [];
                        curVars.按钮详情[item.editKey] = {
                            ...prev,
                            imgUrl: effectiveRef,
                            forceLatestImg: effectiveRef,
                            stageImgs: { ...(prev.stageImgs || {}), [curStageIdx]: effectiveRef },
                            stageImgList: { ...(prev.stageImgList || {}), [curStageIdx]: [effectiveRef, ...prevList.filter(x => x !== effectiveRef)] }
                        };
                        recordToCgGallery(item.cleanTitle || item.editKey, res.dUrl, curStageIdx, item.editKey);
                        saveChatCache(curVars);
                        imgEl.src = res.dUrl; imgEl.style.display = "block"; phEl.style.display = "none";
                        box.querySelector("#st-ed-img").value = effectiveRef;
                        latestStatus = getFallbackData(); renderBody();
                        showToast(`✅ 已成功上传并绑定【${item.cleanTitle} (第${curStageIdx}阶)】配图！`, "success");
                    }
                };
            }

            box.querySelector("#st-det-close").onclick = () => { modal.style.display = "none"; };
            const prevItBtn = box.querySelector("#st-det-prev-item"), nextItBtn = box.querySelector("#st-det-next-item");
            if (prevItBtn && siblingItems.length > 1) {
                prevItBtn.onclick = () => showDetailPopup(siblingItems[(curSiblingIdx - 1 + siblingItems.length) % siblingItems.length]);
            }
            if (nextItBtn && siblingItems.length > 1) {
                nextItBtn.onclick = () => showDetailPopup(siblingItems[(curSiblingIdx + 1) % siblingItems.length]);
            }
            box.querySelector("#st-det-copy-tag").onclick = async () => {
                const block = buildDanbooruImageBlock(item, curStageIdx, u);
                try { await navigator.clipboard.writeText(block); showToast("📋 已复制局部特写生图 Tag！", "success"); } catch (e) {}
            };
            box.querySelector("#st-det-zhj-gen").onclick = (e) => { silentBackgroundGenerateImage(item, curStageIdx, u, e.target); };
            box.querySelector("#st-det-ai-btn").onclick = async (e) => {
                const hint = prompt("输入希望 AI 侧重描写的方向（可留空）：", "");
                if (hint === null) return;
                const res = await requestSingleItemAiGen(item.cleanTitle || item.rawKey, hint, e.target);
                if (res) {
                    if (res.stage) box.querySelector("#st-ed-stage").value = res.stage;
                    if (res.desc) box.querySelector("#st-ed-desc").value = res.desc;
                    if (res.thought) box.querySelector("#st-ed-thought").value = res.thought;
                }
            };
            const blkBtn = box.querySelector("#st-det-block-client");
            if (blkBtn) {
                blkBtn.onclick = () => {
                    pushUndoSnapshot(curVars);
                    curVars.已屏蔽恩客 = curVars.已屏蔽恩客 || [];
                    if (item.clientName && !curVars.已屏蔽恩客.includes(item.clientName)) curVars.已屏蔽恩客.push(item.clientName);
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); modal.style.display = "none";
                };
            }
            const delCustBtn = box.querySelector("#st-det-del-custom");
            if (delCustBtn) {
                delCustBtn.onclick = () => {
                    pushUndoSnapshot(curVars);
                    if (curVars.自定义条目?.[item.catTitle]) {
                        curVars.自定义条目[item.catTitle] = curVars.自定义条目[item.catTitle].filter(x => x.id !== item.editKey);
                    }
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); modal.style.display = "none";
                };
            }
            box.querySelector("#st-det-save").onclick = () => {
                if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                pushUndoSnapshot(curVars);
                const stg = box.querySelector("#st-ed-stage").value.trim(), im = box.querySelector("#st-ed-img").value.trim();
                const dsc = box.querySelector("#st-ed-desc").value.trim(), tht = box.querySelector("#st-ed-thought").value.trim();
                const isRev = (item.editKey === "shame" || item.editKey === "sta" || item.editKey === "当前姿势");
                let targetStgForImg = curStageIdx;

                if (tempGodVal !== null && !isNaN(tempGodVal)) {
                    curVars.上帝强制锁定 = curVars.上帝强制锁定 || {};
                    curVars.上帝强制锁定[item.editKey] = tempGodVal;
                    targetStgForImg = tier6(tempGodVal, isRev) + 1;
                    queueSilentChangeForNextTurn(`【${item.cleanTitle || item.editKey}】的数值已被直接改写锁定为 ${tempGodVal}/100（${stageNameFromVal(tempGodVal, isRev)}），正文必须立刻按照该最新阶段状态描写${u}的肉体与反应`);
                }
                if (stg && stg !== overrideRec.stage) {
                    queueSilentChangeForNextTurn(`【${item.cleanTitle || item.editKey}】的状态变为「${stg}」`);
                }
                if (item.isCustom && customRec) {
                    if (stg) customRec.stage = stg;
                    if (tempGodVal !== null && !isNaN(tempGodVal)) customRec.ratio = `${tempGodVal}/100`;
                    customRec.imgUrl = im; customRec.desc = dsc; customRec.thought = tht;
                }
                curVars.按钮详情 = curVars.按钮详情 || {};
                const prev = curVars.按钮详情[item.editKey] || {};
                const nextStageImgs = { ...(prev.stageImgs || {}) };
                const nextStageList = { ...(prev.stageImgList || {}) };
                if (im && im !== prev.imgUrl) {
                    nextStageImgs[targetStgForImg] = im;
                    const oldArr = Array.isArray(nextStageList[targetStgForImg]) ? nextStageList[targetStgForImg] : [];
                    nextStageList[targetStgForImg] = [im, ...oldArr.filter(x => x !== im)];
                    partRandomOffsetMap[item.editKey] = 0;
                }
                curVars.按钮详情[item.editKey] = {
                    ...prev,
                    stage: stg,
                    imgUrl: im || prev.imgUrl,
                    forceLatestImg: im || prev.forceLatestImg,
                    stageImgs: nextStageImgs,
                    stageImgList: nextStageList,
                    desc: dsc,
                    thought: tht
                };
                saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); modal.style.display = "none";
                showToast("💾 已保存修改并自动同步至下一轮AI正文！", "success");
                checkAndQueueMajorChangeAutoGen(latestStatus.categories, u);
            };
            box.querySelector("#st-det-reset").onclick = () => {
                pushUndoSnapshot(curVars);
                if (curVars.按钮详情?.[item.editKey]) delete curVars.按钮详情[item.editKey];
                if (curVars.上帝强制锁定?.[item.editKey] !== undefined) delete curVars.上帝强制锁定[item.editKey];
                saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); modal.style.display = "none";
                showToast("↩️ 已恢复默认", "info");
            };
        }

        function openAddCustomItemModal(catTitle) {
            const modal = document.getElementById("st-v5-modal"); if (!modal) return;
            const tc = THEMES[userSettings.theme] || THEMES["魅魔粉"], box = modal.querySelector(".st-modal-box");
            const defaultPct = safeNum(curVars.核心数值?.淫乱恶堕, 0);
            box.style.background = tc.bg; box.style.border = tc.border; box.style.color = tc.text;
            box.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.12);">
                    <div style="font-size:14px;font-weight:bold;color:#f9e2af;">➕ 在【${catTitle}】新增自定义条目</div>
                    <button id="st-add-close" type="button" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:8px;padding:3px 9px;cursor:pointer;">✕</button>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                    <input id="st-new-title" placeholder="条目名称（如：🎀 魅魔桃心尾敏感度）" style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;">
                    <input id="st-new-stage" placeholder="状态标签（如：尾尖发情缠绕）" style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;">
                    <div style="background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.35);border-radius:6px;padding:6px 8px;">
                        <div style="font-size:11px;color:#fde047;font-weight:bold;display:flex;justify-content:space-between;">
                            <span>📊 初始开发/崩坏度百分比：</span>
                            <b id="st-new-pct-lbl">${defaultPct}% (第${tier6(defaultPct, false) + 1}阶)</b>
                        </div>
                        <input id="st-new-pct" type="range" min="0" max="100" value="${defaultPct}" style="width:100%;margin-top:4px;cursor:pointer;">
                    </div>
                    <textarea id="st-new-desc" rows="3" placeholder="详细实况描写..." style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;"></textarea>
                    <textarea id="st-new-thought" rows="2" placeholder="第一人称心声..." style="background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:6px 8px;color:#fff;font-size:12px;"></textarea>
                    <button id="st-new-submit" type="button" style="background:${tc.prim};color:#11111b;border:none;border-radius:8px;padding:8px;font-size:12.5px;font-weight:bold;cursor:pointer;">✅ 确认添加</button>
                </div>`;
            modal.style.display = "flex";
            const pctSlider = box.querySelector("#st-new-pct"), pctLbl = box.querySelector("#st-new-pct-lbl");
            pctSlider.oninput = () => {
                const v = parseInt(pctSlider.value, 10);
                pctLbl.textContent = `${v}% (第${tier6(v, false) + 1}阶)`;
            };
            box.querySelector("#st-add-close").onclick = () => { modal.style.display = "none"; };
            box.querySelector("#st-new-submit").onclick = () => {
                const title = box.querySelector("#st-new-title").value.trim(); if (!title) return;
                const pctVal = parseInt(pctSlider.value, 10) || 0;
                const stgTxt = box.querySelector("#st-new-stage").value.trim() || stageNameFromVal(pctVal);
                pushUndoSnapshot(curVars);
                curVars.自定义条目 = curVars.自定义条目 || {};
                curVars.自定义条目[catTitle] = curVars.自定义条目[catTitle] || [];
                curVars.自定义条目[catTitle].push({
                    id: "cust_" + Date.now(),
                    title,
                    ratio: `${pctVal}/100`,
                    stage: stgTxt,
                    desc: box.querySelector("#st-new-desc").value.trim(),
                    thought: box.querySelector("#st-new-thought").value.trim()
                });
                queueSilentChangeForNextTurn(`新增了自定义监控状态【${title}（${pctVal}% · ${stgTxt}）】：${box.querySelector("#st-new-desc").value.trim()}`);
                saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); modal.style.display = "none";
                showToast(`✅ 已添加【${title}】并同步至下一轮正文！`, "success");
            };
        }

        let currentGalleryTab = "chat";
        let favFilterChar = "ALL";
        let favFilterPart = "ALL";

        function openCgGalleryModal(defaultTab = null) {
            const modal = document.getElementById("st-v5-modal");
            if (!modal) return;
            if (defaultTab) currentGalleryTab = defaultTab;
            const tc = THEMES[userSettings.theme] || THEMES["魅魔粉"];
            const box = modal.querySelector(".st-modal-box");
            box.style.background = tc.bg; box.style.border = tc.border; box.style.color = tc.text;

            const curU = detectProtagonistName(curVars) || "角色";
            // ✅ 终极修复：严禁从全局 userSettings.cgGallery 往新聊天里复制旧档图片！彻底杜绝同名角色开新局时把上一局满是精液的相册带过来！
            if (!Array.isArray(curVars.专属相册)) {
                curVars.专属相册 = [];
            }
            userSettings.favoriteGallery = Array.isArray(userSettings.favoriteGallery) ? userSettings.favoriteGallery : [];
            userSettings.favoriteGallery.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

            const chatGal = curVars.专属相册;
            const favGal = userSettings.favoriteGallery;
            const isFavTab = (currentGalleryTab === "fav");

            const charSet = new Set(favGal.map(f => f.charName || (f.title || "").split("·")[0]?.trim()).filter(Boolean));
            const partSet = new Set(favGal.map(f => f.editKey).filter(Boolean));

            const filteredList = isFavTab ? favGal.filter(f => {
                const cName = f.charName || (f.title || "").split("·")[0]?.trim() || "";
                if (favFilterChar !== "ALL" && cName !== favFilterChar) return false;
                if (favFilterPart !== "ALL" && f.editKey !== favFilterPart) return false;
                return true;
            }) : chatGal;

            const filterBarHtml = isFavTab && favGal.length > 0 ? `
                <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;padding:6px 8px;background:rgba(0,0,0,0.35);border-radius:8px;font-size:11px;align-items:center;">
                    <span style="color:#fde047;font-weight:bold;">🔍 筛选:</span>
                    <select id="st-fav-flt-char" style="background:#111;color:#fff;border:1px solid #f472b6;border-radius:5px;padding:2px 5px;font-size:11px;">
                        <option value="ALL">全部角色 (${favGal.length})</option>
                        ${Array.from(charSet).map(c => `<option value="${c}" ${favFilterChar === c ? "selected" : ""}>👩 ${c}</option>`).join("")}
                    </select>
                    <select id="st-fav-flt-part" style="background:#111;color:#fff;border:1px solid #c084fc;border-radius:5px;padding:2px 5px;font-size:11px;">
                        <option value="ALL">全部部位</option>
                        ${Array.from(partSet).map(p => `<option value="${p}" ${favFilterPart === p ? "selected" : ""}>🌸 ${p}</option>`).join("")}
                    </select>
                    <button id="st-fav-export-btn" type="button" style="margin-left:auto;background:rgba(166,227,161,0.2);color:#a6e3a1;border:1px solid #a6e3a1;border-radius:5px;padding:2px 7px;font-size:10.5px;cursor:pointer;">📤 备份收藏库</button>
                    <button id="st-fav-import-btn" type="button" style="background:rgba(103,232,249,0.2);color:#67e8f9;border:1px solid #67e8f9;border-radius:5px;padding:2px 7px;font-size:10.5px;cursor:pointer;">📥 恢复</button>
                    <input id="st-fav-import-file" type="file" accept=".json" style="display:none;">
                </div>
            ` : "";

            const cardsHtml = filteredList.length ? filteredList.map((g, idx) => {
                const realIdx = isFavTab ? favGal.indexOf(g) : idx;
                const realSrc = (g.dbKey && queryImportedImage(g.dbKey)) ? queryImportedImage(g.dbKey) : (queryImportedImage(g.src) || g.src);
                const favFlag = isImageFavorited(realSrc);
                return `
                <div style="background:rgba(0,0,0,0.55);border:1.5px solid ${g.pinned ? '#fde047' : (isFavTab ? '#f472b6' : tc.prim)};border-radius:10px;padding:5px;display:flex;flex-direction:column;gap:4px;position:relative;min-width:0;overflow:hidden;box-sizing:border-box;">
                    <div style="position:absolute;top:7px;right:7px;display:flex;gap:3px;z-index:2;">
                        ${isFavTab ? `<button type="button" class="st-cg-pin-top" data-idx="${realIdx}" title="置顶/取消置顶" style="background:${g.pinned ? '#fde047' : 'rgba(0,0,0,0.78)'};color:${g.pinned ? '#111' : '#fff'};border:1px solid #fde047;border-radius:50%;width:20px;height:20px;font-size:9.5px;cursor:pointer;padding:0;line-height:1;">🔝</button>` : ""}
                        ${!isFavTab ? `<button type="button" class="st-cg-fav-btn" data-idx="${realIdx}" title="收藏到永恒收藏夹" style="background:${favFlag ? '#fde047' : 'rgba(0,0,0,0.78)'};color:${favFlag ? '#111' : '#fde047'};border:1px solid #fde047;border-radius:50%;width:20px;height:20px;font-size:10px;cursor:pointer;padding:0;line-height:1;">⭐</button>` : ""}
                        <button type="button" class="st-cg-dl-btn" data-idx="${realIdx}" title="下载保存" style="background:rgba(16,185,129,0.9);color:#fff;border:none;border-radius:50%;width:20px;height:20px;font-size:9.5px;cursor:pointer;padding:0;line-height:1;">💾</button>
                        <button type="button" class="st-cg-del-btn" data-idx="${realIdx}" title="删除" style="background:rgba(225,29,72,0.9);color:#fff;border:none;border-radius:50%;width:20px;height:20px;font-size:9.5px;cursor:pointer;padding:0;line-height:1;">✕</button>
                    </div>
                    <div style="width:100% !important;height:90px !important;max-height:90px !important;background:#07030d;border-radius:6px;overflow:hidden !important;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.08);">
                        <img src="${realSrc}" class="st-cg-zoom" style="max-width:100% !important;max-height:88px !important;width:auto !important;height:auto !important;object-fit:contain !important;display:block;cursor:zoom-in;">
                    </div>
                    <div class="st-cg-edit-note" data-idx="${realIdx}" title="点击修改标题/备注" style="font-size:10.5px;font-weight:bold;color:#f9e2af;display:flex;justify-content:space-between;align-items:center;gap:4px;cursor:pointer;min-width:0;">
                        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;">${g.pinned ? "📌" : ""}${g.note || g.title || "抓拍美图"}</span>
                        <span style="color:#fb7185;flex-shrink:0;font-size:10px;">Lv.${g.stageIdx || 1}</span>
                    </div>
                    <button type="button" class="st-cg-apply-btn" data-idx="${realIdx}" style="background:rgba(244,114,182,0.2);border:1px solid rgba(244,114,182,0.5);color:#fbcfe8;border-radius:5px;padding:2px 4px;font-size:10px;font-weight:bold;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📌 设为部位配图</button>
                </div>`;
            }).join("") : `<div style="grid-column:1/-1;text-align:center;padding:28px 12px;color:#a6adc8;font-size:12px;">${isFavTab ? "⭐ 您的【永恒收藏夹】暂无符合条件的美图！<br><br>在【📸 本局抓拍】或任意按钮详情里点「⭐」，即可将神图永久珍藏在此处！" : "📸 当前聊天暂无抓拍记录。只要点击任何部位的「🎨 生图」，生成的所有图片都会自动收录到这里！"}</div>`;

            box.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.15);flex-wrap:wrap;gap:6px;">
                    <div style="display:flex;gap:6px;align-items:center;">
                        <button id="st-tab-chat-gal" type="button" style="background:${!isFavTab ? tc.prim : 'rgba(255,255,255,0.1)'};color:${!isFavTab ? '#111' : '#fff'};border:none;border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:bold;cursor:pointer;">📸 本局抓拍 (${chatGal.length})</button>
                        <button id="st-tab-fav-gal" type="button" style="background:${isFavTab ? 'linear-gradient(135deg,#fde047,#f59e0b)' : 'rgba(255,255,255,0.1)'};color:${isFavTab ? '#111' : '#fde047'};border:1px solid #fde047;border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:bold;cursor:pointer;">⭐ 永恒收藏夹 (${favGal.length})</button>
                    </div>
                    <div style="display:flex;gap:5px;align-items:center;">
                        ${(!isFavTab && chatGal.length) ? `<button id="st-cg-clear-all" type="button" style="background:rgba(225,29,72,0.25);color:#fda4af;border:1px solid #e11d48;border-radius:6px;padding:3px 8px;font-size:10.5px;cursor:pointer;">🗑️ 清空本局</button>` : ""}
                        <button id="st-cg-close" type="button" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:7px;padding:3px 9px;cursor:pointer;">✕</button>
                    </div>
                </div>
                ${filterBarHtml}
                <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(125px, 1fr));gap:7px;margin-top:8px;max-height:58vh;overflow-y:auto;padding-right:2px;">${cardsHtml}</div>
            `;
            modal.style.display = "flex";

            box.querySelector("#st-tab-chat-gal").onclick = () => openCgGalleryModal("chat");
            box.querySelector("#st-tab-fav-gal").onclick = () => openCgGalleryModal("fav");
            box.querySelector("#st-cg-close").onclick = () => { modal.style.display = "none"; };
            box.querySelectorAll(".st-cg-zoom").forEach(async (im) => {
                im.onclick = () => openTrueFullscreenImage(im.src);
                const rawAttr = im.getAttribute("src") || "";
                if (rawAttr && !rawAttr.startsWith("data:") && !rawAttr.startsWith("http") && !rawAttr.startsWith("blob:") && !rawAttr.startsWith("/")) {
                    const dUrl = await fetchImageAsyncFromDB(rawAttr);
                    if (dUrl) im.src = dUrl;
                }
            });

            const fltChar = box.querySelector("#st-fav-flt-char"), fltPart = box.querySelector("#st-fav-flt-part");
            if (fltChar) fltChar.onchange = (e) => { favFilterChar = e.target.value; openCgGalleryModal("fav"); };
            if (fltPart) fltPart.onchange = (e) => { favFilterPart = e.target.value; openCgGalleryModal("fav"); };

            const resolveGalItemSrcAsync = async (it) => {
                if (!it) return "";
                const cand = it.diskPath || queryImportedImage(it.dbKey) || queryImportedImage(it.src) || "";
                if (cand && (cand.startsWith("data:") || cand.startsWith("http") || cand.startsWith("blob:") || cand.startsWith("/"))) return cand;
                if (it.dbKey) {
                    const fromDb = await fetchImageAsyncFromDB(it.dbKey);
                    if (fromDb) return fromDb;
                }
                if (it.src) {
                    if (it.src.startsWith("data:") || it.src.startsWith("http") || it.src.startsWith("blob:") || it.src.startsWith("/")) return it.src;
                    const fromDb2 = await fetchImageAsyncFromDB(it.src);
                    if (fromDb2) return fromDb2;
                }
                return it.src || "";
            };

            const expFavBtn = box.querySelector("#st-fav-export-btn"), impFavBtn = box.querySelector("#st-fav-import-btn"), impFavFile = box.querySelector("#st-fav-import-file");
            if (expFavBtn) {
                expFavBtn.onclick = async () => {
                    const exportFavs = [];
                    for (const f of favGal) {
                        const realData = await resolveGalItemSrcAsync(f);
                        exportFavs.push({ ...f, src: realData });
                    }
                    const pack = { version: "1.0_fav_backup", favoriteGallery: exportFavs, installedPatches: userSettings.installedPatches || [] };
                    const blob = new Blob([JSON.stringify(pack)], { type: "application/json" });
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = `状态栏永恒收藏夹与补丁全量备份_${Date.now()}.json`;
                    a.click();
                    showToast("📤 已导出【永恒收藏夹+已装补丁】全量备份包！", "success");
                };
            }
            if (impFavBtn && impFavFile) {
                impFavBtn.onclick = () => impFavFile.click();
                impFavFile.onchange = async (e) => {
                    const f = e.target.files?.[0]; if (!f) return;
                    try {
                        const data = JSON.parse(await f.text());
                        if (Array.isArray(data.favoriteGallery)) {
                            for (const item of data.favoriteGallery) {
                                if (item.dbKey && item.src && item.src.startsWith("data:")) {
                                    await rawSaveDataUrlToDB(item.dbKey, item.src).catch(() => {});
                                    item.src = item.dbKey;
                                }
                                if (!userSettings.favoriteGallery.some(x => x.fp === item.fp)) userSettings.favoriteGallery.push(item);
                            }
                        }
                        if (Array.isArray(data.installedPatches) && data.installedPatches.length) {
                            userSettings.installedPatches = data.installedPatches;
                            executeStoredPatches();
                        }
                        saveSettings();
                        openCgGalleryModal("fav");
                        showToast("✅ 成功恢复收藏夹图库与补丁备份！", "success");
                    } catch (err) { showToast("❌ 备份文件解析失败", "error"); }
                };
            }

            box.querySelectorAll(".st-cg-pin-top").forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    if (favGal[idx]) { favGal[idx].pinned = !favGal[idx].pinned; saveSettings(); openCgGalleryModal("fav"); }
                };
            });

            box.querySelectorAll(".st-cg-edit-note").forEach(el => {
                el.onclick = (e) => {
                    e.stopPropagation();
                    const idx = parseInt(el.getAttribute("data-idx"), 10);
                    const target = isFavTab ? favGal[idx] : chatGal[idx];
                    if (!target) return;
                    const newNote = prompt("✏️ 请输入这张图片的自定义标题/备注：", target.note || target.title || "");
                    if (newNote === null) return;
                    target.note = newNote.trim();
                    target.title = newNote.trim() || target.title;
                    if (isFavTab) saveSettings(); else saveChatCache(curVars);
                    openCgGalleryModal(currentGalleryTab);
                };
            });

            box.querySelectorAll(".st-cg-fav-btn").forEach(btn => {
                btn.onclick = async (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    const item = chatGal[idx];
                    if (!item) return;
                    const realSrc = await resolveGalItemSrcAsync(item);
                    await toggleFavoriteImage(realSrc, { title: item.title, editKey: item.editKey, stageIdx: item.stageIdx || 1, corr: item.corr, quote: item.quote });
                    openCgGalleryModal("chat");
                };
            });

            box.querySelectorAll(".st-cg-dl-btn").forEach(btn => {
                btn.onclick = async (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    const item = isFavTab ? favGal[idx] : chatGal[idx];
                    if (!item) return;
                    const realSrc = await resolveGalItemSrcAsync(item);
                    downloadImageToDevice(realSrc, item.note || item.title || `收藏美图_${idx + 1}`);
                };
            });

            box.querySelectorAll(".st-cg-del-btn").forEach(btn => {
                btn.onclick = async (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    if (isFavTab) {
                        const target = favGal[idx];
                        if (!confirm(`🗑️ 确定要从【⭐永恒收藏夹】中彻底删除「${target?.title || "这张图片"}」吗？`)) return;
                        const removed = favGal.splice(idx, 1)[0];
                        if (removed?.dbKey) {
                            const nk = normalizeImgKey(removed.dbKey);
                            try {
                                const db = await openImageDB();
                                const tx = db.transaction(IDB_STORE, "readwrite");
                                tx.objectStore(IDB_STORE).delete(removed.dbKey);
                                if (nk) tx.objectStore(IDB_STORE).delete(nk);
                                importedImgCache.delete(removed.dbKey);
                                if (nk) { importedImgCache.delete(nk); dbKeyIndexSet.delete(nk); }
                            } catch (err) {}
                        }
                        saveSettings();
                        openCgGalleryModal("fav");
                    } else {
                        chatGal.splice(idx, 1);
                        userSettings.cgGallery = chatGal;
                        saveSettings();
                        saveChatCache(curVars);
                        openCgGalleryModal("chat");
                    }
                };
            });

            box.querySelectorAll(".st-cg-apply-btn").forEach(btn => {
                btn.onclick = async (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    const favItem = isFavTab ? favGal[idx] : chatGal[idx];
                    if (!favItem) return;
                    const realSrc = await resolveGalItemSrcAsync(favItem);

                    const PART_GROUPS = getAllAssignablePartGroups();

                    let picker = document.getElementById("st-part-picker-overlay");
                    if (!picker) {
                        picker = document.createElement("div");
                        picker.id = "st-part-picker-overlay";
                        picker.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.82);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:12px;";
                        document.body.appendChild(picker);
                    }

                    picker.innerHTML = `
                        <div style="background:linear-gradient(160deg,#27153b,#0d0618);border:2px solid #fde047;border-radius:14px;padding:12px;width:92vw;max-width:440px;max-height:82vh;overflow-y:auto;color:#fff;box-shadow:0 16px 48px #000;">
                            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;margin-bottom:8px;">
                                <b style="color:#fde047;font-size:13.5px;">📌 点选要将这张图挂载到哪个按钮：</b>
                                <button id="st-pk-close" type="button" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:2px 9px;font-weight:bold;cursor:pointer;">✕</button>
                            </div>
                            ${PART_GROUPS.map(g => `
                                <div style="margin-bottom:8px;">
                                    <div style="font-size:11px;color:#f472b6;font-weight:bold;margin-bottom:4px;">${g.group}</div>
                                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
                                        ${g.list.map(([k, label]) => `<button type="button" class="st-pk-item-btn" data-k="${k}" data-label="${label}" style="background:${favItem.editKey === k ? 'linear-gradient(135deg,#fde047,#f59e0b)' : 'rgba(255,255,255,0.1)'};color:${favItem.editKey === k ? '#111' : '#fff'};border:1px solid rgba(244,114,182,0.4);border-radius:7px;padding:5px 4px;font-size:11px;font-weight:bold;cursor:pointer;">${label}</button>`).join("")}
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `;
                    picker.style.display = "flex";
                    picker.querySelector("#st-pk-close").onclick = () => { picker.style.display = "none"; };
                    picker.onclick = (ev) => { if (ev.target === picker) picker.style.display = "none"; };

                    picker.querySelectorAll(".st-pk-item-btn").forEach(pBtn => {
                        pBtn.onclick = async () => {
                            const k = pBtn.getAttribute("data-k");
                            const label = pBtn.getAttribute("data-label");
                            const u = detectProtagonistName(curVars) || "角色";
                            const curActiveStg = getRealStageByKey(k, curVars);
                            const imgInherentStg = (Number(favItem.stageIdx) > 1) ? Number(favItem.stageIdx) : (safeNum(favItem.corr) >= 20 ? (tier6(safeNum(favItem.corr), false) + 1) : curActiveStg);
                            const scopedKey = normalizeImgKey(getProtagScopedImgKey(k, curActiveStg));

                            if (realSrc && realSrc.startsWith("data:")) {
                                await rawSaveDataUrlToDB(scopedKey, realSrc).catch(() => {});
                                importedImgCache.set(scopedKey, realSrc);
                            }
                            let refVal = (realSrc && realSrc.startsWith("data:")) ? scopedKey : (favItem.dbKey || favItem.src);

                            favItem.editKey = k;
                            favItem.stageIdx = imgInherentStg;
                            favItem.title = `${u} · ${label}`;
                            favItem.note = `${u} · ${label}`;

                            if (realSrc && (realSrc.startsWith("data:") || realSrc.startsWith("/"))) {
                                const poolRef = await registerImageToReusablePool(k, imgInherentStg, realSrc, u, { corr: favItem.corr, forceDirty: imgInherentStg > 1 });
                                if (poolRef) refVal = poolRef;
                            }

                            partRandomOffsetMap[k] = 0;
                            curVars.按钮详情 = curVars.按钮详情 || {};
                            const prev = curVars.按钮详情[k] || {};
                            const prevList = Array.isArray(prev.stageImgList?.[curActiveStg]) ? prev.stageImgList[curActiveStg] : [];
                            curVars.按钮详情[k] = {
                                ...prev,
                                imgUrl: refVal,
                                forceLatestImg: refVal,
                                stageImgs: { ...(prev.stageImgs || {}), [curActiveStg]: refVal },
                                stageImgList: { ...(prev.stageImgList || {}), [curActiveStg]: [refVal, ...prevList.filter(x => x !== refVal)] }
                            };

                            userSettings.cgGallery = curVars.专属相册;
                            saveSettings();
                            saveChatCache(curVars);
                            latestStatus = getFallbackData();
                            renderBody();
                            picker.style.display = "none";
                            openCgGalleryModal(currentGalleryTab);
                            showToast(`✅ 已成功将此图绑定至【${label} (第${curActiveStg}阶)】按钮！`, "success", 2600);
                        };
                    });
                };
            });

            const clrAllBtn = box.querySelector("#st-cg-clear-all");
            if (clrAllBtn) {
                clrAllBtn.onclick = () => {
                    if (!confirm("确定要清空当前聊天的抓拍记录吗？（注：⭐永恒收藏夹与永久图池里的图片不受影响）")) return;
                    curVars.专属相册 = [];
                    userSettings.cgGallery = [];
                    saveSettings();
                    saveChatCache(curVars);
                    openCgGalleryModal("chat");
                };
            }
        }

        // =========================================================================
        // 🧩 热插拔补丁引擎 API + ⚙️ 全局设置中心 + 🏛️ 主界面渲染 + 🚀 启动闭合
        // =========================================================================
        let currentExecutingPatchIdx = -1;

        window.ST_PatchAPI = {
            version: "1.0",
            getVars: () => curVars,
            getSettings: () => userSettings,
            save: () => { pushUndoSnapshot(curVars); saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody(); },
            toast: showToast,
            addTopWidget: (id, renderFn) => {
                const idx = customTopWidgets.findIndex(w => w.id === id);
                if (idx >= 0) {
                    customTopWidgets[idx].renderFn = renderFn;
                    customTopWidgets[idx].patchIdx = currentExecutingPatchIdx;
                } else {
                    customTopWidgets.push({ id, renderFn, patchIdx: currentExecutingPatchIdx });
                }
            },
            addDirectorButton: (label, onClickFn) => { customDirectorButtons.push({ label, onClickFn, patchIdx: currentExecutingPatchIdx }); },
            addPromptRule: (ruleFn) => { customPromptRules.push(ruleFn); }
        };

        function executeStoredPatches() {
            customTopWidgets.length = 0;
            customDirectorButtons.length = 0;
            customPromptRules.length = 0;
            (userSettings.installedPatches || []).forEach((p, idx) => {
                if (!p || p.disabled || !p.code) return;
                try {
                    currentExecutingPatchIdx = idx;
                    const fn = new Function("API", p.code);
                    fn(window.ST_PatchAPI);
                } catch (err) {
                    console.error(`[状态栏1.0] 补丁 #${idx + 1} (${p.name || "未命名"}) 执行异常:`, err);
                } finally {
                    currentExecutingPatchIdx = -1;
                }
            });
        }

        function buildPromptInjection(userName, currentVars) {
            return buildFullSystemPrompt(userName, currentVars);
        }

        function promptSwitchTargetCharacter(directTargetName = null) {
            const oldName = detectProtagonistName(curVars);
            if (typeof directTargetName === "string") {
                return executeSwitchTargetCharacter(oldName, directTargetName.trim());
            }
            const ctx = safeCtx();
            const charCardName = safeStr(ctx?.name2).trim();
            const userPersonaName = safeStr(ctx?.name1).trim();

            let modal = document.getElementById("st-role-switch-modal");
            if (!modal) {
                modal = document.createElement("div");
                modal.id = "st-role-switch-modal";
                modal.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.82);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:14px;";
                document.body.appendChild(modal);
            }

            const renderRoleModalContent = () => {
                const curActiveName = detectProtagonistName(curVars);
                curVars.已删除角色列表 = Array.isArray(curVars.已删除角色列表) ? curVars.已删除角色列表 : [];
                const deletedSet = new Set(curVars.已删除角色列表);

                if (curVars.角色独立槽位 && typeof curVars.角色独立槽位 === "object") {
                    Object.keys(curVars.角色独立槽位).forEach(k => {
                        if (!isValidCharacterName(k) || deletedSet.has(k)) delete curVars.角色独立槽位[k];
                    });
                }
                const savedRoles = Object.keys(curVars.角色独立槽位 || {}).filter(n => !deletedSet.has(n));
                const baseRoles = [curActiveName, charCardName, userPersonaName].filter(n => isValidCharacterName(n) && !deletedSet.has(n));
                const quickCandidates = [...new Set([...baseRoles, ...savedRoles])];

                modal.innerHTML = `
                    <div style="background:linear-gradient(160deg,#27153b,#0d0618);border:2px solid #67e8f9;border-radius:15px;padding:14px;width:92vw;max-width:420px;color:#fff;box-shadow:0 18px 50px #000;">
                        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;margin-bottom:10px;">
                            <b style="color:#fde047;font-size:13.5px;">🎯 切换与管理监控角色 (可随时删除)</b>
                            <button id="st-rsm-close" type="button" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:2px 9px;cursor:pointer;font-weight:bold;">✕</button>
                        </div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:4px;flex-wrap:wrap;">
                            <span style="font-size:11px;color:#cbd5e1;">⚡ 点击名字切换，点右侧 <b style="color:#ff4d6d;">✕</b> 即可彻底删除该人物槽：</span>
                            ${quickCandidates.length > 1 ? `<button id="st-rsm-clear-slots" type="button" style="background:rgba(225,29,72,0.28);color:#fda4af;border:1px solid #e11d48;border-radius:6px;padding:2px 7px;font-size:10px;cursor:pointer;white-space:nowrap;">🧹 仅保留当前角色</button>` : ""}
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
                            ${quickCandidates.map(rName => {
                                const isCur = (rName === curActiveName);
                                return `<div style="display:inline-flex;align-items:center;background:${isCur ? 'linear-gradient(135deg,#ec4899,#8b5cf6)' : 'rgba(255,255,255,0.1)'};border:1px solid ${isCur ? '#fde047' : 'rgba(103,232,249,0.4)'};border-radius:99px;overflow:hidden;">
                                    <button type="button" class="st-rsm-pick" data-name="${rName}" style="background:transparent;border:none;color:#fff;padding:5px 10px;font-size:11.5px;font-weight:bold;cursor:pointer;">${isCur ? "🟢 " : "👩 "}${rName}</button>
                                    <button type="button" class="st-rsm-del-role" data-name="${rName}" title="彻底删除人物槽【${rName}】" style="background:rgba(225,29,72,0.85);color:#fff;border:none;border-left:1px solid rgba(255,255,255,0.25);padding:5px 8px;font-size:10.5px;font-weight:bold;cursor:pointer;">✕</button>
                                </div>`;
                            }).join("")}
                            <button type="button" class="st-rsm-pick st-pill-btn" data-name="" style="padding:5px 10px;font-size:11px;color:#a6e3a1;border-color:#a6e3a1;">🔄 恢复自动识别</button>
                        </div>
                        <div style="font-size:11px;color:#fbcfe8;margin-bottom:5px;">✍️ 或输入正文中新登场的角色真名（手动输入可解除该名字的删除屏蔽）：</div>
                        <div style="display:flex;gap:6px;">
                            <input id="st-rsm-inp" value="${curActiveName}" placeholder="输入角色真名..." style="flex:1;background:#111;color:#fde047;border:1px solid #f472b6;border-radius:7px;padding:6px 9px;font-size:12px;">
                            <button id="st-rsm-confirm" type="button" style="background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;border-radius:7px;padding:6px 14px;font-size:12px;font-weight:bold;cursor:pointer;">✅ 切换</button>
                        </div>
                    </div>
                `;

                modal.querySelector("#st-rsm-close").onclick = () => { modal.style.display = "none"; };
                modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

                modal.querySelectorAll(".st-rsm-pick").forEach(b => {
                    b.onclick = () => {
                        const target = b.getAttribute("data-name") || "";
                        if (!target) {
                            curVars.已删除角色列表 = [];
                        }
                        modal.style.display = "none";
                        executeSwitchTargetCharacter(curActiveName, target, false);
                    };
                });

                modal.querySelectorAll(".st-rsm-del-role").forEach(b => {
                    b.onclick = (e) => {
                        e.stopPropagation();
                        const delName = b.getAttribute("data-name");
                        if (!delName) return;

                        curVars.已删除角色列表 = Array.isArray(curVars.已删除角色列表) ? curVars.已删除角色列表 : [];
                        if (!curVars.已删除角色列表.includes(delName)) {
                            curVars.已删除角色列表.push(delName);
                        }
                        if (curVars.角色独立槽位 && curVars.角色独立槽位[delName]) {
                            delete curVars.角色独立槽位[delName];
                        }

                        // 如果删除的恰好是当前正在监控的角色，自动切换到剩余候选人中的第一个（不把已删角色重新存回槽位！）
                        if (delName === curActiveName) {
                            const remaining = quickCandidates.filter(n => n !== delName);
                            const nextRole = remaining[0] || userPersonaName || charCardName || "主角";
                            curVars.已删除角色列表 = curVars.已删除角色列表.filter(n => n !== nextRole);
                            executeSwitchTargetCharacter(delName, nextRole, true);
                        } else {
                            saveChatCache(curVars);
                            latestStatus = getFallbackData();
                            renderBody();
                        }
                        showToast(`🗑️ 已彻底删除人物槽【${delName}】！`, "info", 2200);
                        renderRoleModalContent();
                    };
                });

                const clrSlotsBtn = modal.querySelector("#st-rsm-clear-slots");
                if (clrSlotsBtn) {
                    clrSlotsBtn.onclick = () => {
                        curVars.已删除角色列表 = Array.isArray(curVars.已删除角色列表) ? curVars.已删除角色列表 : [];
                        quickCandidates.forEach(n => {
                            if (n !== curActiveName && !curVars.已删除角色列表.includes(n)) {
                                curVars.已删除角色列表.push(n);
                            }
                        });
                        curVars.角色独立槽位 = {};
                        saveChatCache(curVars);
                        showToast(`🧹 已清空所有多余角色槽位，仅保留【${curActiveName}】！`, "success", 2200);
                        renderRoleModalContent();
                        latestStatus = getFallbackData();
                        renderBody();
                    };
                }

                modal.querySelector("#st-rsm-confirm").onclick = () => {
                    const v = modal.querySelector("#st-rsm-inp").value.trim();
                    if (v && Array.isArray(curVars.已删除角色列表)) {
                        curVars.已删除角色列表 = curVars.已删除角色列表.filter(n => n !== v);
                    }
                    modal.style.display = "none";
                    executeSwitchTargetCharacter(curActiveName, v, false);
                };
            };

            renderRoleModalContent();
            modal.style.display = "flex";
        }

        function executeSwitchTargetCharacter(oldName, trimmed, skipSaveOldSlot = false) {
            pushUndoSnapshot(curVars);
            curVars.档案 = curVars.档案 || {};
            curVars.角色独立槽位 = curVars.角色独立槽位 || {};
            curVars.已删除角色列表 = Array.isArray(curVars.已删除角色列表) ? curVars.已删除角色列表 : [];

            // 1. 只有在非删除切换（skipSaveOldSlot === false）且旧角色不在删除黑名单里时，才把旧角色打包存入独立槽位！
            if (oldName && !skipSaveOldSlot && !curVars.已删除角色列表.includes(oldName)) {
                curVars.角色独立槽位[oldName] = {
                    角色创世楼层: typeof curVars.角色创世楼层 === "number" ? curVars.角色创世楼层 : 0,
                    上次清洗楼层: typeof curVars.上次清洗楼层 === "number" ? curVars.上次清洗楼层 : -1,
                    已手动清空精液: Boolean(curVars.已手动清空精液),
                    手动总账基准楼层: typeof curVars.手动总账基准楼层 === "number" ? curVars.手动总账基准楼层 : undefined,
                    手动总账基准快照: curVars.手动总账基准快照 ? JSON.parse(JSON.stringify(curVars.手动总账基准快照)) : undefined,
                    手动精液基准楼层: typeof curVars.手动精液基准楼层 === "number" ? curVars.手动精液基准楼层 : undefined,
                    手动精液基准快照: curVars.手动精液基准快照 ? JSON.parse(JSON.stringify(curVars.手动精液基准快照)) : undefined,
                    档案: JSON.parse(JSON.stringify(curVars.档案 || {})),
                    核心数值: JSON.parse(JSON.stringify(curVars.核心数值 || {})),
                    精神与心理: JSON.parse(JSON.stringify(curVars.精神与心理 || {})),
                    精神与心理扩展: JSON.parse(JSON.stringify(curVars.精神与心理扩展 || {})),
                    身体: JSON.parse(JSON.stringify(curVars.身体 || {})),
                    计数: JSON.parse(JSON.stringify(curVars.计数 || {})),
                    体内精液存量: JSON.parse(JSON.stringify(curVars.体内精液存量 || {})),
                    受孕与生理: JSON.parse(JSON.stringify(curVars.受孕与生理 || {})),
                    痕迹与标记: JSON.parse(JSON.stringify(curVars.痕迹与标记 || {})),
                    体内道具与权限: JSON.parse(JSON.stringify(curVars.体内道具与权限 || {})),
                    实况: JSON.parse(JSON.stringify(curVars.实况 || {})),
                    穿搭: JSON.parse(JSON.stringify(curVars.穿搭 || {})),
                    性癖: JSON.parse(JSON.stringify(curVars.性癖 || {})),
                    按钮详情: sanitizeBase64FromBtnDetails(curVars.按钮详情 || {}),
                    上帝强制锁定: JSON.parse(JSON.stringify(curVars.上帝强制锁定 || {})),
                    历史最高崩坏度: JSON.parse(JSON.stringify(curVars.历史最高崩坏度 || {})),
                    恩客图鉴: JSON.parse(JSON.stringify(curVars.恩客图鉴 || {})),
                    已屏蔽恩客: [...(curVars.已屏蔽恩客 || [])],
                    锁定外貌DNA: curVars.档案.锁定外貌DNA || "",
                    玩法扩展状态: {
                        hypnoTriggers: Array.isArray(userSettings.hypnoTriggers) ? [...userSettings.hypnoTriggers] : [],
                        parasiteState: userSettings.parasiteState ? { ...userSettings.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 },
                        objectificationId: userSettings.objectificationId || "free",
                        edgingLockActive: Boolean(userSettings.edgingLockActive),
                        clothDurability: safeNum(userSettings.clothDurability, 100)
                    }
                };
            }

            let finalName = "";
            if (!trimmed) {
                userSettings.customTargetName = "";
                curVars.档案.手动锁定真名 = "";
                curVars.档案.当前认知名字 = "";
                finalName = detectProtagonistName(curVars);
            } else {
                const ctx = safeCtx();
                finalName = trimmed;
                if (trimmed.toLowerCase() === "char" || trimmed === "角色卡") finalName = safeStr(ctx?.name2, "角色").trim();
                else if (trimmed.toLowerCase() === "user" || trimmed === "主角") finalName = safeStr(ctx?.name1, "主角").trim();
                curVars.已删除角色列表 = curVars.已删除角色列表.filter(n => n !== finalName);
                userSettings.customTargetName = finalName;
                curVars.档案.手动锁定真名 = finalName;
                curVars.档案.当前认知名字 = finalName;
                curVars.档案._userExplicitlyPickedRole = true;
            }

            if (finalName && finalName !== oldName) {
                const targetSlot = curVars.角色独立槽位[finalName];
                const initV = getInitialVars();
                if (targetSlot) {
                    ["档案", "核心数值", "精神与心理", "精神与心理扩展", "身体", "计数", "体内精液存量", "受孕与生理", "痕迹与标记", "体内道具与权限", "实况", "穿搭", "性癖"].forEach(k => {
                        curVars[k] = targetSlot[k] ? JSON.parse(JSON.stringify(targetSlot[k])) : initV[k];
                    });
                    curVars.角色创世楼层 = typeof targetSlot.角色创世楼层 === "number" ? targetSlot.角色创世楼层 : 0;
                    curVars.上次清洗楼层 = typeof targetSlot.上次清洗楼层 === "number" ? targetSlot.上次清洗楼层 : -1;
                    curVars.已手动清空精液 = Boolean(targetSlot.已手动清空精液);
                    curVars.手动总账基准楼层 = targetSlot.手动总账基准楼层;
                    curVars.手动总账基准快照 = targetSlot.手动总账基准快照 ? JSON.parse(JSON.stringify(targetSlot.手动总账基准快照)) : undefined;
                    curVars.手动精液基准楼层 = targetSlot.手动精液基准楼层;
                    curVars.手动精液基准快照 = targetSlot.手动精液基准快照 ? JSON.parse(JSON.stringify(targetSlot.手动精液基准快照)) : undefined;
                    curVars.按钮详情 = targetSlot.按钮详情 ? JSON.parse(JSON.stringify(targetSlot.按钮详情)) : {};
                    curVars.上帝强制锁定 = targetSlot.上帝强制锁定 ? JSON.parse(JSON.stringify(targetSlot.上帝强制锁定)) : {};
                    curVars.历史最高崩坏度 = targetSlot.历史最高崩坏度 ? JSON.parse(JSON.stringify(targetSlot.历史最高崩坏度)) : {};
                    curVars.恩客图鉴 = targetSlot.恩客图鉴 ? JSON.parse(JSON.stringify(targetSlot.恩客图鉴)) : {};
                    curVars.已屏蔽恩客 = Array.isArray(targetSlot.已屏蔽恩客) ? [...targetSlot.已屏蔽恩客] : [];
                    curVars.档案.锁定外貌DNA = targetSlot.锁定外貌DNA || "";
                    if (targetSlot.玩法扩展状态) {
                        const ext = targetSlot.玩法扩展状态;
                        userSettings.hypnoTriggers = Array.isArray(ext.hypnoTriggers) ? [...ext.hypnoTriggers] : [];
                        userSettings.parasiteState = ext.parasiteState ? { ...ext.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 };
                        userSettings.objectificationId = ext.objectificationId || "free";
                        userSettings.edgingLockActive = Boolean(ext.edgingLockActive);
                        userSettings.clothDurability = safeNum(ext.clothDurability, 100);
                    }
                } else {
                    ["档案", "核心数值", "精神与心理", "精神与心理扩展", "身体", "计数", "体内精液存量", "受孕与生理", "痕迹与标记", "体内道具与权限", "实况", "穿搭", "性癖"].forEach(k => {
                        curVars[k] = JSON.parse(JSON.stringify(initV[k]));
                    });
                    curVars.角色创世楼层 = safeCtx()?.chat?.length || 0;
                    curVars.上次清洗楼层 = safeCtx()?.chat?.length || 0;
                    curVars.已手动清空精液 = false;
                    delete curVars.手动总账基准楼层;
                    delete curVars.手动总账基准快照;
                    delete curVars.手动精液基准楼层;
                    delete curVars.手动精液基准快照;
                    curVars.按钮详情 = {};
                    curVars.上帝强制锁定 = {};
                    curVars.历史最高崩坏度 = {};
                    curVars.恩客图鉴 = {};
                    curVars.已屏蔽恩客 = [];
                    curVars.档案.锁定外貌DNA = "";
                    userSettings.hypnoTriggers = [];
                    userSettings.parasiteState = { type: "无寄生", lv: 0, eggCount: 0 };
                    userSettings.objectificationId = "free";
                    userSettings.edgingLockActive = false;
                    userSettings.clothDurability = 100;
                }
                curVars.档案.手动锁定真名 = finalName;
                curVars.档案.当前认知名字 = finalName;
                _organDevCache = { sig: "", res: null };
                _appearMemoCache = { sig: "", res: null };
                userSettings.lockedAppearanceTags = curVars.档案.锁定外貌DNA || getLockedAppearanceTags(finalName, curVars);
                Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
            }

            saveSettings();
            saveChatCache(curVars);
            latestStatus = getFallbackData();
            renderBody();
            if (!skipSaveOldSlot) {
                showToast(`🎯 监控目标已切换为：【${finalName}】（数据与创世楼层已100%独立隔离！）`, "success");
            }
        }
        
        let _poolFilterSpecies = "ALL";
        let _poolGridCols = window.innerWidth <= 560 ? 3 : 4;
        let _poolFastSelectMode = false;
        let _poolToolbarExpanded = true;
        let _poolCurrentPage = 1;
        const POOL_PAGE_SIZE = 48;
        const EMPTY_PIXEL_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

        function openReusablePoolManagerModal(initFilterPart = "ALL", initFilterSpecies = _poolFilterSpecies) {
            _poolFilterSpecies = initFilterSpecies;
            const old = document.getElementById("st-pool-mgr-modal");
            if (old) old.remove();

            const escHtml = (str) => safeStr(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

            let pool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
            let filterKey = initFilterPart || "ALL";
            let filterStage = "ALL";
            let filterClean = "ALL";
            let filterSpecies = initFilterSpecies || "ALL";
            const selectedPoolIds = new Set();

            const SPECIES_OPTIONS_HTML = `
                <option value="human">👩 普通人类</option>
                <option value="monster_girl">👾 亚人/魔物娘</option>
                <option value="undead_ghost">👻 鬼怪/女鬼</option>
                <option value="succubus_demon">😈 魅魔(角/尾)</option>
                <option value="lamia_snaketail">🐍 美女蛇(蛇尾)</option>
                <option value="mermaid_fishtail">🧜‍♀️ 美人鱼(鱼尾)</option>
                <option value="insect_arachne">🕷️ 虫族/蜘蛛娘</option>
                <option value="slime_fluid">🫧 史莱姆/流体</option>
                <option value="tentacle_morph">🐙 触手娘/章鱼娘</option>
                <option value="eldritch_horror">👁️ 克苏鲁/肉块怪</option>
                <option value="cyber_doll">🤖 机械/关节人偶</option>
                <option value="plant_alraune">🌺 花妖/藤蔓娘</option>
                <option value="harpy_bird">🦅 哈比鸟娘</option>
                <option value="centaur_horse">🐎 半人马娘</option>
                <option value="livestock_pig">🐷 母猪/家畜形态</option>
                <option value="dragongirl">🐉 龙娘(角/龙尾)</option>
                <option value="catgirl">🐱 猫娘</option>
                <option value="foxgirl">🦊 狐娘</option>
                <option value="dogwolf_girl">🐺 犬/狼娘</option>
                <option value="cowgirl">🐄 乳牛娘</option>
                <option value="bunnygirl">🐰 兔耳娘</option>
                <option value="elf">🧝‍♀️ 精灵耳</option>
                <option value="angel">👼 天使翼</option>
            `;

            function getImmediateValidImgUrl(p) {
                if (!p) return "";
                if (p.diskPath && (p.diskPath.startsWith("/") || p.diskPath.startsWith("http") || p.diskPath.startsWith("data:"))) {
                    return p.diskPath;
                }
                const rawKey = safeStr(p.dbKey).trim();
                if (rawKey.startsWith("data:") || rawKey.startsWith("http") || rawKey.startsWith("blob:") || rawKey.startsWith("/")) {
                    return rawKey;
                }
                const memHit = queryImportedImage(rawKey);
                if (memHit && (memHit.startsWith("data:") || memHit.startsWith("http") || memHit.startsWith("blob:") || memHit.startsWith("/"))) {
                    return memHit;
                }
                return "";
            }

            // 当图池标签更新后，清除当前按钮上的旧强绑图片缓存，让所有按钮立即按新标签重新匹配最相似的图
            function refreshActiveButtonsPoolMatch() {
                if (curVars && curVars.按钮详情 && typeof curVars.按钮详情 === "object") {
                    Object.keys(curVars.按钮详情).forEach(k => {
                        if (curVars.按钮详情[k]) {
                            delete curVars.按钮详情[k].forceLatestImg;
                            delete curVars.按钮详情[k].imgUrl;
                            delete curVars.按钮详情[k].stageImgs;
                        }
                    });
                }
                Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
                latestStatus = getFallbackData();
            }

            // ★ 终极无残留写入引擎：彻底洗净旧的高矮/胸围/发色/发型残渣，并将用户锁定的标签刻录进 p.lockedTraits 与 p.goldenSnap！
            function applyDnaAndOrganConfigToPoolItem(p, targetSp, eyeCnt, breastCnt, pussyCnt, anusCnt, univMode, hairCol = "", bodySz = "", skinCol = "", extraCfg = {}) {
                if (!p) return;
                p.lockedTraits = (p.lockedTraits && typeof p.lockedTraits === "object") ? { ...p.lockedTraits } : {};
                let baseDna = safeStr(extraCfg.rawCustomDna || p.fullDna || p.dna || "1girl, solo, black hair, long straight hair, black eyes, slender girl body, medium breasts, pale white skin");

                OPEN_MORPH_DICTIONARY.forEach(m => {
                    m.en.split(",").forEach(part => {
                        const pt = part.trim();
                        if (pt.length > 3) baseDna = baseDna.replace(new RegExp(pt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*,?", "gi"), "");
                    });
                });
                baseDna = baseDna
                    .replace(/\d+(?:\.\d+)?::[^:]*?(?:eyes|cyclops|breasts|pussy|pussies|vaginas|anus|anuses|assholes|futanari|penis|arms|limbless|stomach mouth|mouths|tongues|fangs|translucent|spider web)[^:]*?::\s*,?\s*/gi, "")
                    .replace(/\(?(\b(?:one-eyed|cyclops|three eyes|third eye on forehead|four eyes|two pairs of eyes on face|six eyes|eight eyes|extra eyes on face|multiple glowing eerie eyes on body|three breasts|3 breasts|four breasts|4 breasts|two pairs of breasts|six breasts|6 breasts|eight breasts|8 breasts|three pairs of breasts|multiple rows of breasts|multiple breasts|double pussy|two vaginas|three vaginas|3 pussies|four vaginas|4 pussies|multiple pussies all over body|double anus|two assholes|three anuses|futanari|double penis|two penises|erect penis|stomach mouth|extra mouth on abdomen|multiple mouths|two mouths|multiple tongues|two long tongues|long forked snake tongue|extremely long red tongue|sharp fangs|rows of sharp teeth|multiple arms|four arms|six arms|eight arms|limbless torso only|translucent skin|see-through abdomen showing internal womb|sticky pink spider web threads|ghost girl|supernatural apparition|monster girl|demi-human)\b)(?::\d+(?:\.\d+)?)?\)?\s*,?\s*/gi, "");

                const stripDictTags = (dictList) => {
                    dictList.forEach(it => {
                        it.enTags.split(",").map(s => s.trim()).filter(Boolean).forEach(t => {
                            const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                            baseDna = baseDna.replace(new RegExp(`\\b${esc}\\b\\s*,?`, "gi"), "");
                        });
                    });
                };

                if (hairCol) {
                    stripDictTags(FEATURE_DICT.hairColors);
                    baseDna = baseDna.replace(/\b(?:black|silver|white|blonde|golden|yellow|pink|purple|violet|blue|cyan|aqua|red|crimson|brown|green|grey|gray|multicolored|streaked|gradient)\s+hair\b\s*,?/gi, "") + ", " + hairCol;
                    const hcHit = FEATURE_DICT.hairColors.find(x => x.enTags === hairCol || x.id === hairCol || x.rx.test(hairCol));
                    if (hcHit) p.lockedTraits.hairColorId = hcHit.id;
                }
                if (extraCfg.hairStyle) {
                    stripDictTags(FEATURE_DICT.hairStyles);
                    baseDna = baseDna.replace(/\b(?:long straight hair|twintails|twin tails|two side up|ponytail|high ponytail|hime cut|blunt bangs|hair bun|double buns|braided hair|twin braids|short hair|bob cut|long wavy hair|curly hair|messy hair|wet hair|disheveled hair)\b\s*,?/gi, "") + ", " + extraCfg.hairStyle;
                    const hsHit = FEATURE_DICT.hairStyles.find(x => x.enTags === extraCfg.hairStyle || x.id === extraCfg.hairStyle || x.rx.test(extraCfg.hairStyle));
                    if (hsHit) p.lockedTraits.hairStyleId = hsHit.id;
                }
                if (extraCfg.heightEn || bodySz) {
                    const hInput = extraCfg.heightEn || bodySz;
                    const hHit = FEATURE_DICT.heightTiers.find(x => hInput.includes(x.enTags) || x.id === hInput || x.rx.test(hInput));
                    if (hHit) {
                        stripDictTags(FEATURE_DICT.heightTiers);
                        baseDna = baseDna.replace(/\b(?:petite loli body|very short stature|childlike small frame|petite slender girl|short stature|delicate small frame|slender girl body|average height|balanced proportions|tall slender female|long legs|model proportions|tall stature|tall voluptuous mature female body|wide hips|thick thighs|curvy figure|petite slender frame|voluptuous curvy frame|slender frame)\b\s*,?/gi, "") + ", " + hHit.enTags;
                        p.lockedTraits.heightId = hHit.id;
                    }
                }
                if (extraCfg.bustEn || bodySz) {
                    const bInput = extraCfg.bustEn || bodySz;
                    const bHit = FEATURE_DICT.bustTiers.find(x => bInput.includes(x.enTags) || x.id === bInput || x.rx.test(bInput));
                    if (bHit) {
                        stripDictTags(FEATURE_DICT.bustTiers);
                        baseDna = baseDna.replace(/\b(?:flat chest|very small breasts|petite chest|small breasts|perky small chest|modest breasts|medium breasts|shapely breasts|perky breasts|large breasts|full voluptuous breasts|heavy cleavage|huge breasts|gigantic breasts|massive tits|overflowing cleavage)\b\s*,?/gi, "") + ", " + bHit.enTags;
                        p.lockedTraits.bustId = bHit.id;
                    }
                }
                if (skinCol) {
                    baseDna = baseDna.replace(/\b(?:pale white skin|pale cold white skin|dark skin|glossy tan skin|pink skin|pale blue skin|green skin)\b\s*,?/gi, "") + ", " + skinCol;
                    p.lockedTraits.skinCol = skinCol;
                }

                const extraAdd = [];
                const curSpBefore = getPrimarySpeciesCategoryId(p.fullDna || p.dna || "", p.speciesSig || "");
                const effSp = (targetSp && targetSp !== "KEEP") ? targetSp : curSpBefore;

                if (effSp && effSp !== "human") {
                    const dictHit = OPEN_MORPH_DICTIONARY.find(x => x.id === effSp);
                    if (dictHit) extraAdd.push(dictHit.en);
                }

                const curOrgBefore = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""}`);
                const effEye = (eyeCnt && eyeCnt !== "KEEP") ? String(eyeCnt) : String(curOrgBefore.eyes.bodyEyes ? "multi" : curOrgBefore.eyes.count);
                const effBreast = (breastCnt && breastCnt !== "KEEP") ? String(breastCnt) : String(curOrgBefore.breasts.count);
                const effPussy = (pussyCnt && pussyCnt !== "KEEP") ? String(pussyCnt) : String(curOrgBefore.pussies.count);
                const effAnus = (anusCnt && anusCnt !== "KEEP") ? String(anusCnt) : String(curOrgBefore.anuses.count);
                const effPenis = (extraCfg.penisCnt !== undefined && extraCfg.penisCnt !== "KEEP") ? Number(extraCfg.penisCnt) : curOrgBefore.pussies.penises;
                const effArm = (extraCfg.armCnt !== undefined && extraCfg.armCnt !== "KEEP") ? Number(extraCfg.armCnt) : curOrgBefore.arms.count;
                const effBellyMouth = (extraCfg.bellyMouth !== undefined && extraCfg.bellyMouth !== "KEEP") ? Boolean(extraCfg.bellyMouth) : curOrgBefore.mouths.bellyMouth;
                const effTranslucent = (extraCfg.translucentBelly !== undefined && extraCfg.translucentBelly !== "KEEP") ? Boolean(extraCfg.translucentBelly) : curOrgBefore.belly.translucent;

                if (effEye !== "2") {
                    if (effEye === "1") extraAdd.push("1.35::one-eyed, cyclops, single eye::");
                    else if (effEye === "3") extraAdd.push("1.35::three eyes, third eye on forehead::");
                    else if (effEye === "4") extraAdd.push("1.35::four eyes, extra eyes on face::");
                    else if (effEye === "6") extraAdd.push("1.4::six eyes on face, extra eyes on face::");
                    else if (effEye === "multi") extraAdd.push("multiple glowing eerie eyes on body");
                }
                if (effBreast !== "2") {
                    baseDna = baseDna.replace(/\b(?:medium breasts|small breasts|flat chest|large breasts|huge breasts)\b\s*,?/gi, "");
                    if (effBreast === "3") extraAdd.push("1.25::three breasts::");
                    else if (effBreast === "4") extraAdd.push("1.15::four breasts::");
                    else if (effBreast === "6") extraAdd.push("1.25::six breasts, three pairs of breasts::");
                    else if (effBreast === "8") extraAdd.push("1.3::eight breasts, multiple rows of breasts::");
                    else if (effBreast === "multi") extraAdd.push("1.3::multiple breasts, multiple rows of breasts::");
                }
                if (effPussy !== "1") {
                    if (effPussy === "2") extraAdd.push("1.3::double pussy::");
                    else if (effPussy === "3") extraAdd.push("1.4::three vaginas::");
                    else if (effPussy === "4") extraAdd.push("1.4::four vaginas::");
                    else if (effPussy === "multi") extraAdd.push("1.6::multiple pussies all over body::");
                }
                if (effAnus !== "1") {
                    if (effAnus === "2") extraAdd.push("1.4::double anus::");
                    else if (effAnus === "3") extraAdd.push("1.5::three anuses::");
                }
                if (effPenis === 1) extraAdd.push("1.35::futanari, penis::");
                else if (effPenis >= 2) extraAdd.push("1.45::futanari, double penis::");

                if (effArm > 2) {
                    const enArm = EN_NUM_WORDS[effArm] || "multiple";
                    extraAdd.push(`1.55::multiple arms, ${enArm} arms::`);
                } else if (effArm === 0) {
                    extraAdd.push("limbless torso only");
                }
                if (effBellyMouth) extraAdd.push("1.65::stomach mouth, extra mouth on abdomen::");
                if (effTranslucent) extraAdd.push("translucent skin, see-through abdomen showing internal womb");

                // 若 wearSig 中包含衣服中文关键词，同步转译成英文Tag写进 baseDna
                if (p.wearSig) {
                    const wParsed = parseStructuredPoolTraits(p.wearSig);
                    if (wParsed.clothEn) extraAdd.push(wParsed.clothEn);
                }

                const finalDna = [...new Set([...baseDna.split(","), ...extraAdd].map(s => s.trim()).filter(Boolean))].join(", ");
                p.fullDna = finalDna.slice(0, 320);
                p.dna = getHeadOnlyDnaTags(finalDna).slice(0, 110);
                p.skinDna = getSkinOnlyDnaTags(finalDna, true).slice(0, 240);

                // 补齐 lockedTraits 的回显快照，确保下次点开「✏️改」100% 准确显示！
                const finalParsed = parseStructuredPoolTraits(`${p.fullDna} ${p.wearSig || ""}`, p.lockedTraits);
                p.lockedTraits = {
                    heightId: p.lockedTraits.heightId || finalParsed.heightId,
                    bustId: p.lockedTraits.bustId || finalParsed.bustId,
                    hairColorId: p.lockedTraits.hairColorId || finalParsed.hairColorId,
                    hairStyleId: p.lockedTraits.hairStyleId || finalParsed.hairStyleId,
                    skinCol: p.lockedTraits.skinCol || (/dark skin|tan/i.test(p.fullDna) ? "dark skin, glossy tan skin" : (/pink skin/i.test(p.fullDna) ? "pink skin" : (/blue skin/i.test(p.fullDna) ? "pale blue skin" : (/green skin/i.test(p.fullDna) ? "green skin" : "pale white skin"))))
                };

                const calcSp = getSpeciesSignatureFromDna(finalDna);
                const traitsOnly = calcSp.split("|").filter(x => x.startsWith("trait_"));
                if (effSp === "human") {
                    p.speciesSig = traitsOnly.length ? ["monster_girl", ...traitsOnly].join("|") : "human";
                } else {
                    p.speciesSig = [effSp, ...traitsOnly].join("|");
                }

                if (univMode && univMode !== "KEEP") {
                    p.universalMode = univMode;
                    p.isUniversalOrgan = (univMode === "all" || UNIVERSAL_LOCAL_PARTS.has(p.editKey));
                }
                p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna, p.wearSig || "");
                p.manualLocked = true;

                p.goldenSnap = {
                    editKey: p.editKey,
                    stageNum: p.stageNum,
                    isPureClean: p.isPureClean,
                    hasCum: p.hasCum,
                    isDuoSex: p.isDuoSex,
                    universalMode: p.universalMode || "auto",
                    charName: p.charName,
                    dna: p.dna,
                    fullDna: p.fullDna,
                    skinDna: p.skinDna,
                    speciesSig: p.speciesSig,
                    partScopeSig: p.partScopeSig,
                    wearSig: p.wearSig,
                    lockedTraits: { ...p.lockedTraits }
                };
            }

            // 👁️ 真·AI 多模态视觉看图识外貌与衣服引擎（把图片压缩成轻量 Base64 发给副 API 的 Vision 接口）
            async function callVisionApiForPoolImage(pItem) {
                let rawImgUrl = getImmediateValidImgUrl(pItem);
                if (!rawImgUrl && pItem.dbKey) {
                    rawImgUrl = await fetchImageAsyncFromDB(pItem.dbKey);
                }
                if (!rawImgUrl) throw new Error("无法读取该图片的图像数据");

                // 将图片绘制到 360px 轻量 Canvas 转成低体积 JPEG Base64，兼容所有 Vision 模型且极速不卡顿
                const thumbBase64 = await new Promise((resolve) => {
                    const img = new Image();
                    img.crossOrigin = "anonymous";
                    img.onload = () => {
                        try {
                            const maxD = 360;
                            let w = img.naturalWidth || 360, h = img.naturalHeight || 360;
                            if (w > maxD || h > maxD) {
                                if (w > h) { h = Math.round(h * (maxD / w)); w = maxD; }
                                else { w = Math.round(w * (maxD / h)); h = maxD; }
                            }
                            const cvs = document.createElement("canvas");
                            cvs.width = w; cvs.height = h;
                            cvs.getContext("2d").drawImage(img, 0, 0, w, h);
                            resolve(cvs.toDataURL("image/jpeg", 0.78));
                        } catch (e) { resolve(rawImgUrl.startsWith("data:") ? rawImgUrl : ""); }
                    };
                    img.onerror = () => resolve(rawImgUrl.startsWith("data:") ? rawImgUrl : "");
                    img.src = rawImgUrl;
                });

                const { chatUrl } = getNormalizedEndpoints(userSettings.apiUrl);
                if (!chatUrl || !userSettings.apiKey) {
                    throw new Error("请先在【⚙️设置 -> 四、独立副API】中填写支持看图的副API地址与Key！");
                }

                const sysPrompt = `你是二次元插画视觉特征识别器。请仔细观察图片画面（或结合已有提示），准确识别图中角色的：
1. hairColorId（发色，只能从以下ID选一：black, silver, blonde, pink, brown, blue, red, purple, green, grey, multicolor）
2. hairStyleId（发型，只能从以下ID选一：long_straight, twintails, ponytail, hime_cut, long_wavy, short_bob, braid, bun, disheveled）
3. heightId（高矮与体型感，只能从以下ID选一：loli_tiny[萝莉幼态], short_petite[娇小少女], medium_standard[匀称少女], tall_slender[高挑修长], tall_voluptuous[丰满御姐/熟女]）
4. bustId（胸围大小，只能从以下ID选一：flat[平胸], small[微乳], medium[中乳], large[巨乳], huge[爆乳]）
5. skinCol（肤色：pale white skin, dark skin, glossy tan skin, pink skin, pale blue skin, green skin）
6. wearCn（画面中穿着的具体衣服/丝袜/鞋子/配饰的中文概括，如：修女服·头纱·白丝、水手服·黑丝、全裸等）
7. enTags（对应的英文Danbooru服装与外貌Tag，如：nun habit, nun veil, white thighhighs）
8. cleanState（clean[纯洁无精液单人], cum[有精液/白浊/淫水], duo[有男性阳具/性交]）
严格只输出纯JSON对象：{"hairColorId":"...","hairStyleId":"...","heightId":"...","bustId":"...","skinCol":"...","wearCn":"...","enTags":"...","cleanState":"..."}`;

                const userContent = thumbBase64 && thumbBase64.startsWith("data:image/")
                    ? [
                        { type: "text", text: `该图当前归属部位：【${pItem.editKey}】，原有备注：${pItem.wearSig || "无"}。请看图识别它的真实外貌与服装JSON：` },
                        { type: "image_url", image_url: { url: thumbBase64 } }
                    ]
                    : `该图当前归属部位：【${pItem.editKey}】，原有标签：${pItem.wearSig || ""} | ${pItem.fullDna || ""}。请推断它的外貌与服装JSON：`;

                const res = await fetch(chatUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${userSettings.apiKey}` },
                    body: JSON.stringify({
                        model: userSettings.apiModel || "gpt-4o-mini",
                        messages: [
                            { role: "system", content: sysPrompt },
                            { role: "user", content: userContent }
                        ],
                        temperature: 0.2,
                        stream: false
                    })
                });
                const resText = await res.text();
                const data = JSON.parse(resText);
                if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
                const reply = data?.choices?.[0]?.message?.content || "";
                return repairAndParseJson(reply);
            }

            function executeOneClickPoolReset() {
                let goldenRestored = 0, birthRestored = 0, legacyCleaned = 0;
                userSettings.reusableImgPool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                userSettings.reusableImgPool.forEach(p => {
                    if (!p) return;
                    if (p.goldenSnap && typeof p.goldenSnap === "object") {
                        Object.assign(p, JSON.parse(JSON.stringify(p.goldenSnap)));
                        p.isUniversalOrgan = (p.universalMode === "all" || UNIVERSAL_LOCAL_PARTS.has(p.editKey));
                        p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna, p.wearSig || "");
                        p.manualLocked = true;
                        goldenRestored++;
                    } else if (p.birthSnap && typeof p.birthSnap === "object") {
                        Object.assign(p, JSON.parse(JSON.stringify(p.birthSnap)));
                        p.isUniversalOrgan = (p.universalMode === "all" || UNIVERSAL_LOCAL_PARTS.has(p.editKey));
                        p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna, p.wearSig || "");
                        birthRestored++;
                    } else {
                        if (p.editKey === "子宫实况" || p.editKey === "排卵周期" || p.editKey === "受精断面") {
                            p.universalMode = "all";
                            p.isUniversalOrgan = true;
                            p.speciesSig = "human";
                            p.fullDna = "pale white skin, internal organ";
                            p.dna = "pale white skin";
                            p.skinDna = "pale white skin";
                            p.partScopeSig = "womb_universal_all";
                        } else {
                            let cleaned = safeStr(p.fullDna)
                                .replace(/\d+(?:\.\d+)?::[^:]*?(?:four eyes|extra eyes|two pairs of eyes|four breasts|two pairs of breasts|double pussy|two vaginas|monster girl|demi-human)[^:]*?::\s*,?\s*/gi, "")
                                .replace(/\(?(\b(?:four eyes|two pairs of eyes on face|extra eyes on face|four breasts|two pairs of breasts|4 breasts|double pussy|two vaginas|monster girl|demi-human)\b)(?::\d+(?:\.\d+)?)?\)?\s*,?\s*/gi, "")
                                .replace(/,\s*,+/g, ", ").replace(/^,\s*|,\s*$/g, "").trim();
                            if (!cleaned) cleaned = "1girl, solo, black hair, long straight hair, black eyes, slender girl body, medium breasts, pale white skin";
                            p.fullDna = cleaned;
                            p.dna = getHeadOnlyDnaTags(cleaned).slice(0, 80);
                            p.skinDna = getSkinOnlyDnaTags(cleaned).slice(0, 220);
                            p.speciesSig = getSpeciesSignatureFromDna(cleaned);
                            p.partScopeSig = getPartAnatomySignature(p.editKey, cleaned, p.wearSig || "");
                        }
                        legacyCleaned++;
                    }
                });
                saveSettings();
                refreshActiveButtonsPoolMatch();
                return { goldenRestored, birthRestored, legacyCleaned };
            }

            const ov = document.createElement("div");
            ov.id = "st-pool-mgr-modal";
            ov.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,0.88);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:6px;";

            // ★ 单张图片「✏️改」编辑弹窗：100% 准确回显当前锁定的所有标签（发色、发型、高矮、胸围、肤色、衣服、物种、器官）！
            function openSingleItemEditDialog(p) {
                const oldEdit = document.getElementById("st-pool-item-edit-dlg");
                if (oldEdit) oldEdit.remove();

                const curPrimarySp = getPrimarySpeciesCategoryId(p.fullDna || p.dna || "", p.speciesSig || "");
                const curOrg = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""}`);
                const curUniv = p.universalMode || ((p.editKey === "子宫实况" || p.editKey === "排卵周期" || p.editKey === "受精断面") ? "all" : "auto");

                // 实时解析该图当前已锁定的 8 维特征用于下拉框精准选中回显！
                const curTraits = parseStructuredPoolTraits(`${p.fullDna || ""} ${p.dna || ""} ${p.skinDna || ""} ${p.wearSig || ""}`, p.lockedTraits);
                const dnaLow = safeStr(p.fullDna || p.skinDna || p.dna).toLowerCase();
                const curSkinVal = p.lockedTraits?.skinCol || (/dark skin|tan/.test(dnaLow) ? "dark skin, glossy tan skin" : (/pink skin/.test(dnaLow) ? "pink skin" : (/blue skin/.test(dnaLow) ? "pale blue skin" : (/green skin/.test(dnaLow) ? "green skin" : "pale white skin"))));

                const allKeys = [...new Set([
                    "身份与背景", "肉体外貌", "当前姿势", "内心独白", "表里风评", "挂牌身价",
                    "骚口实况", "胸部实况", "小穴实况", "阴蒂尿道", "子宫实况", "屁眼实况",
                    "排卵周期", "受精断面", "精液归属", "孕肚进度",
                    "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具",
                    "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子",
                    "cockLove", "lust", "corr", "shame", "obey", "pleas", "精神沦陷", "媚药毒瘾",
                    "破瓜纪念", "六孔总账", "高潮总账", "射精总账", "露出总账",
                    ...pool.map(x => x?.editKey).filter(Boolean)
                ])];

                const dlg = document.createElement("div");
                dlg.id = "st-pool-item-edit-dlg";
                dlg.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.86);display:flex;align-items:center;justify-content:center;padding:8px;backdrop-filter:blur(6px)";
                dlg.innerHTML = `
                    <div style="width:96vw;max-width:560px;max-height:92vh;overflow-y:auto;background:linear-gradient(155deg,#1f0d1d,#110712);border:1.5px solid #ff4d6d;border-radius:14px;padding:12px 14px;color:#fff;box-shadow:0 12px 42px rgba(0,0,0,0.95)">
                        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:7px;margin-bottom:8px">
                            <b style="color:#ff8fa3;font-size:13.5px">✏️ 查看与锁定图片特征标签 ${p.goldenSnap ? '<span style="color:#fde047;font-size:11px">(🔒已锁黄金基准)</span>' : ''}</b>
                            <div style="display:flex;gap:6px;align-items:center">
                                <button id="st-pme-ai-vision-btn" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);border:none;color:#fff;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:bold;cursor:pointer">🤖 AI看图自动填表</button>
                                <button id="st-pme-close" style="background:#ff003c;border:none;color:#fff;border-radius:6px;padding:2px 8px;font-size:13px;cursor:pointer">✕</button>
                            </div>
                        </div>

                        <!-- 当前已锁定特征一目了然横幅 -->
                        <div style="background:rgba(253,224,71,0.12);border:1px solid rgba(253,224,71,0.45);border-radius:8px;padding:6px 10px;margin-bottom:10px;font-size:11px;line-height:1.5">
                            <div style="color:#fde047;font-weight:bold">📌 当前此图已生效的识别特征：</div>
                            <div style="color:#fff">
                                🎨 <b>${escHtml(curTraits.hairColorLabel)} · ${escHtml(curTraits.hairStyleLabel)}</b> ｜
                                📏 <b>${escHtml(curTraits.heightLabel)} · ${escHtml(curTraits.bustLabel)}</b> ｜
                                👗 <b>${escHtml(p.wearSig || curTraits.clothLabels.join("·") || "通用未限服装")}</b>
                            </div>
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">📌 所属按钮部位 (全38+项)：</label>
                                <select id="st-pme-key" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11.5px;font-weight:bold">
                                    ${allKeys.map(k => `<option value="${escHtml(k)}" ${p.editKey === k ? "selected" : ""}>${escHtml(k)}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">🎚️ 所属阶位 (Lv.1~6)：</label>
                                <select id="st-pme-stg" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11.5px">
                                    ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${Number(p.stageNum || 1) === n ? "selected" : ""}>Lv.${n} 阶位</option>`).join("")}
                                </select>
                            </div>
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                            <div>
                                <label style="font-size:10.5px;color:#7bdff2;display:block;margin-bottom:2px">🧬 物种/血统身份 (23种)：</label>
                                <select id="st-pme-species" style="width:100%;background:#0e1b26;color:#7bdff2;border:1px solid rgba(123,223,242,0.5);border-radius:6px;padding:4px;font-size:11.5px;font-weight:bold">
                                    ${SPECIES_OPTIONS_HTML}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10.5px;color:#80ed99;display:block;margin-bottom:2px">🌐 跨角色通用范围：</label>
                                <select id="st-pme-univ" style="width:100%;background:#0d2118;color:#80ed99;border:1px solid rgba(128,237,153,0.5);border-radius:6px;padding:4px;font-size:11.5px;font-weight:bold">
                                    <option value="auto" ${curUniv === "auto" ? "selected" : ""}>🧩 按特征相似度自动匹配(推荐)</option>
                                    <option value="all" ${curUniv === "all" ? "selected" : ""}>🌐 强制全角色无条件通用</option>
                                    <option value="char_only" ${curUniv === "char_only" ? "selected" : ""}>🔒 仅限该角色名专属</option>
                                </select>
                            </div>
                        </div>

                        <!-- ★ 100% 真实回显当前已选中的发色、发型、高矮体型、胸围、肤色！ -->
                        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;background:rgba(103,232,249,0.07);border:1px solid rgba(103,232,249,0.3);border-radius:8px;padding:8px">
                            <div>
                                <label style="font-size:10px;color:#67e8f9;font-weight:bold">🎨 头发颜色：</label>
                                <select id="st-pme-hair" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(103,232,249,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.hairColors.map(hc => `<option value="${hc.enTags}" ${curTraits.hairColorId === hc.id ? "selected" : ""}>${hc.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#f9a8d4;font-weight:bold">💇‍♀️ 发型款式：</label>
                                <select id="st-pme-hairstyle" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(249,168,212,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.hairStyles.map(hs => `<option value="${hs.enTags}" ${curTraits.hairStyleId === hs.id ? "selected" : ""}>${hs.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#e2e8f0;font-weight:bold">🥛 肤色：</label>
                                <select id="st-pme-skin" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(255,255,255,0.3);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    <option value="pale white skin" ${curSkinVal === "pale white skin" ? "selected" : ""}>白皙肌肤</option>
                                    <option value="dark skin, glossy tan skin" ${curSkinVal.includes("dark skin") ? "selected" : ""}>小麦/黑皮</option>
                                    <option value="pink skin" ${curSkinVal === "pink skin" ? "selected" : ""}>粉嫩魔肤</option>
                                    <option value="pale blue skin" ${curSkinVal === "pale blue skin" ? "selected" : ""}>冰蓝冷肤</option>
                                    <option value="green skin" ${curSkinVal === "green skin" ? "selected" : ""}>翠绿魔肤</option>
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#a7f3d0;font-weight:bold">📏 高矮体型：</label>
                                <select id="st-pme-height" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(167,243,208,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.heightTiers.map(h => `<option value="${h.enTags}" ${curTraits.heightId === h.id ? "selected" : ""}>${h.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#fda4af;font-weight:bold">🍒 胸围大小：</label>
                                <select id="st-pme-bust" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(253,164,175,0.4);border-radius:5px;padding:4px;font-size:11px;font-weight:bold">
                                    ${FEATURE_DICT.bustTiers.map(b => `<option value="${b.enTags}" ${curTraits.bustId === b.id ? "selected" : ""}>${b.label}</option>`).join("")}
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10px;color:#fde047;font-weight:bold">👗 快捷选衣服追加：</label>
                                <select id="st-pme-quick-cloth" style="width:100%;background:#1a0b18;color:#fde047;border:1px solid rgba(253,224,71,0.4);border-radius:5px;padding:4px;font-size:11px">
                                    <option value="">--点选追加到下方衣服框--</option>
                                    ${FEATURE_DICT.clothingCats.map(c => `<option value="${c.label}">${c.label}</option>`).join("")}
                                </select>
                            </div>
                        </div>

                        <div style="margin-bottom:8px">
                            <label style="font-size:10.5px;color:#fde047;font-weight:bold;display:block;margin-bottom:3px">✍️ 衣服款式与自由特征标签 (wearSig，支持手输任意衣服如：修女服·白丝·单边眼镜)：</label>
                            <input id="st-pme-wear" type="text" value="${escHtml(p.wearSig || curTraits.clothLabels.join(" · "))}" placeholder="想写什么衣服/配饰直接手输，如：修女服 · 白丝（留空则不限衣服通用）" style="width:100%;background:#1a0b18;color:#fde047;border:1.5px solid #f472b6;border-radius:6px;padding:6px 8px;font-size:11.5px;font-weight:bold;box-sizing:border-box" />
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">🧼 纯洁/精液状态：</label>
                                <select id="st-pme-clean" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px;font-size:11px">
                                    <option value="clean" ${p.isPureClean && !p.hasCum && !p.isDuoSex ? "selected" : ""}>✨ 纯洁无精单人图</option>
                                    <option value="cum" ${p.hasCum && !p.isDuoSex ? "selected" : ""}>💦 带有精液/淫水痕迹</option>
                                    <option value="duo" ${p.isDuoSex ? "selected" : ""}>🔞 含男根/双人性交</option>
                                </select>
                            </div>
                            <div>
                                <label style="font-size:10.5px;color:#ffb3c6;display:block;margin-bottom:2px">👤 角色名备注：</label>
                                <input id="st-pme-char" type="text" value="${escHtml(p.charName || "")}" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:6px;padding:4px 6px;font-size:11.5px;box-sizing:border-box" />
                            </div>
                        </div>

                        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,179,198,0.25);border-radius:8px;padding:7px 9px;margin-bottom:10px">
                            <div style="font-size:10.5px;color:#ffd166;font-weight:bold;margin-bottom:5px">🎛️ 特殊器官数量（普通人保持默认即可）：</div>
                            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px">
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">👁️ 眼睛数：</label>
                                    <select id="st-pme-eyes" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="2" ${curOrg.eyes.count === 2 && !curOrg.eyes.bodyEyes ? "selected" : ""}>2只眼(正常)</option>
                                        <option value="1" ${curOrg.eyes.count === 1 ? "selected" : ""}>1只眼(独眼)</option>
                                        <option value="3" ${curOrg.eyes.count === 3 ? "selected" : ""}>3只眼(三目)</option>
                                        <option value="4" ${curOrg.eyes.count === 4 ? "selected" : ""}>4只眼(四目)</option>
                                        <option value="6" ${curOrg.eyes.count === 6 ? "selected" : ""}>6只眼(六目)</option>
                                        <option value="multi" ${curOrg.eyes.count === "multi" || curOrg.eyes.bodyEyes ? "selected" : ""}>满身复眼</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">🍒 乳房数：</label>
                                    <select id="st-pme-breasts" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="2" ${curOrg.breasts.count === 2 ? "selected" : ""}>2个奶(正常)</option>
                                        <option value="3" ${curOrg.breasts.count === 3 ? "selected" : ""}>3个奶</option>
                                        <option value="4" ${curOrg.breasts.count === 4 ? "selected" : ""}>4个奶(四乳)</option>
                                        <option value="6" ${curOrg.breasts.count === 6 ? "selected" : ""}>6个奶(六乳)</option>
                                        <option value="8" ${curOrg.breasts.count === 8 ? "selected" : ""}>8个奶</option>
                                        <option value="multi" ${curOrg.breasts.count === "multi" ? "selected" : ""}>多排母畜乳</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">🌺 小穴数：</label>
                                    <select id="st-pme-pussies" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="1" ${curOrg.pussies.count === 1 ? "selected" : ""}>1个穴(正常)</option>
                                        <option value="2" ${curOrg.pussies.count === 2 ? "selected" : ""}>2个穴(双穴)</option>
                                        <option value="3" ${curOrg.pussies.count === 3 ? "selected" : ""}>3个穴</option>
                                        <option value="4" ${curOrg.pussies.count === 4 ? "selected" : ""}>4个穴</option>
                                        <option value="multi" ${curOrg.pussies.count === "multi" ? "selected" : ""}>全身多穴</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">🕳️ 屁眼数：</label>
                                    <select id="st-pme-anuses" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="1" ${curOrg.anuses.count === 1 ? "selected" : ""}>1个菊(正常)</option>
                                        <option value="2" ${curOrg.anuses.count === 2 ? "selected" : ""}>2个菊(双菊)</option>
                                        <option value="3" ${curOrg.anuses.count === 3 ? "selected" : ""}>3个菊</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">🍆 扶她肉棒：</label>
                                    <select id="st-pme-penises" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="0" ${curOrg.pussies.penises === 0 ? "selected" : ""}>无肉棒</option>
                                        <option value="1" ${curOrg.pussies.penises === 1 ? "selected" : ""}>1根扶她肉棒</option>
                                        <option value="2" ${curOrg.pussies.penises >= 2 ? "selected" : ""}>2根双龙肉棒</option>
                                    </select>
                                </div>
                                <div>
                                    <label style="font-size:9.5px;color:#ccc">💪 手臂数：</label>
                                    <select id="st-pme-arms" style="width:100%;background:#1a0b18;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:5px;padding:3px;font-size:10.5px">
                                        <option value="2" ${curOrg.arms.count === 2 ? "selected" : ""}>2条手臂</option>
                                        <option value="4" ${curOrg.arms.count === 4 ? "selected" : ""}>4条手臂</option>
                                        <option value="6" ${curOrg.arms.count === 6 ? "selected" : ""}>6条手臂</option>
                                        <option value="0" ${curOrg.arms.count === 0 ? "selected" : ""}>无四肢人彘</option>
                                    </select>
                                </div>
                            </div>
                            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.12);font-size:10.5px">
                                <label style="display:flex;align-items:center;gap:4px;cursor:pointer;color:#fbcfe8">
                                    <input type="checkbox" id="st-pme-bellymouth" ${curOrg.mouths.bellyMouth ? "checked" : ""}/> 👄 肚皮裂开腹口
                                </label>
                                <label style="display:flex;align-items:center;gap:4px;cursor:pointer;color:#a5f3fc">
                                    <input type="checkbox" id="st-pme-translucent" ${curOrg.belly.translucent ? "checked" : ""}/> 🫧 半透明透视肚皮
                                </label>
                            </div>
                        </div>

                        <div style="display:flex;justify-content:flex-end;gap:8px">
                            <button id="st-pme-cancel" style="background:rgba(255,255,255,0.1);color:#ccc;border:none;border-radius:6px;padding:6px 14px;cursor:pointer;font-size:12px">取消</button>
                            <button id="st-pme-save" style="background:linear-gradient(135deg,#ff4d6d,#c9184a);color:#fff;border:none;border-radius:6px;padding:6px 16px;cursor:pointer;font-size:12px;font-weight:bold">💾 保存并锁存黄金基准</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(dlg);
                const spSelectEl = dlg.querySelector("#st-pme-species");
                if (spSelectEl) spSelectEl.value = curPrimarySp;

                // 快捷衣服下拉框点选时自动追加到自由手输衣服框
                const quickClothSel = dlg.querySelector("#st-pme-quick-cloth");
                const wearInp = dlg.querySelector("#st-pme-wear");
                if (quickClothSel && wearInp) {
                    quickClothSel.onchange = () => {
                        const v = quickClothSel.value;
                        if (!v) return;
                        const cur = wearInp.value.trim();
                        if (!cur.includes(v)) {
                            wearInp.value = cur ? `${cur} · ${v}` : v;
                        }
                        quickClothSel.value = "";
                    };
                }

                // 单张弹窗内的「🤖 AI看图自动填表」按钮
                const visionBtn = dlg.querySelector("#st-pme-ai-vision-btn");
                if (visionBtn) {
                    visionBtn.onclick = async () => {
                        visionBtn.textContent = "⏳ AI看图中...";
                        visionBtn.disabled = true;
                        try {
                            const res = await callVisionApiForPoolImage(p);
                            if (res && typeof res === "object") {
                                const hcHit = FEATURE_DICT.hairColors.find(x => x.id === res.hairColorId);
                                if (hcHit) dlg.querySelector("#st-pme-hair").value = hcHit.enTags;
                                const hsHit = FEATURE_DICT.hairStyles.find(x => x.id === res.hairStyleId);
                                if (hsHit) dlg.querySelector("#st-pme-hairstyle").value = hsHit.enTags;
                                const hHit = FEATURE_DICT.heightTiers.find(x => x.id === res.heightId);
                                if (hHit) dlg.querySelector("#st-pme-height").value = hHit.enTags;
                                const bHit = FEATURE_DICT.bustTiers.find(x => x.id === res.bustId);
                                if (bHit) dlg.querySelector("#st-pme-bust").value = bHit.enTags;
                                if (res.skinCol) dlg.querySelector("#st-pme-skin").value = res.skinCol;
                                if (res.wearCn) wearInp.value = res.wearCn;
                                if (res.cleanState && ["clean", "cum", "duo"].includes(res.cleanState)) {
                                    dlg.querySelector("#st-pme-clean").value = res.cleanState;
                                }
                                showToast("🤖 AI 看图识别成功！已自动填入选框，点保存即可锁定！", "success", 3200);
                            }
                        } catch (err) {
                            showToast("⚠️ AI看图失败：" + (err.message || "请检查副API模型是否支持Vision看图"), "warn", 3800);
                        } finally {
                            visionBtn.textContent = "🤖 AI看图自动填表";
                            visionBtn.disabled = false;
                        }
                    };
                }

                dlg.querySelector("#st-pme-close").onclick = () => dlg.remove();
                dlg.querySelector("#st-pme-cancel").onclick = () => dlg.remove();
                dlg.querySelector("#st-pme-save").onclick = () => {
                    p.editKey = dlg.querySelector("#st-pme-key").value;
                    p.stageNum = Number(dlg.querySelector("#st-pme-stg").value) || 1;
                    p.charName = dlg.querySelector("#st-pme-char").value.trim() || "未知";
                    p.wearSig = dlg.querySelector("#st-pme-wear").value.trim();

                    const cleanVal = dlg.querySelector("#st-pme-clean").value;
                    if (cleanVal === "clean") { p.isPureClean = true; p.hasCum = false; p.isDuoSex = false; }
                    else if (cleanVal === "cum") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = false; }
                    else { p.isPureClean = false; p.hasCum = true; p.isDuoSex = true; }

                    const chosenSp = dlg.querySelector("#st-pme-species").value;
                    const chosenUniv = dlg.querySelector("#st-pme-univ").value;
                    const eCnt = dlg.querySelector("#st-pme-eyes").value;
                    const bCnt = dlg.querySelector("#st-pme-breasts").value;
                    const vCnt = dlg.querySelector("#st-pme-pussies").value;
                    const aCnt = dlg.querySelector("#st-pme-anuses").value;
                    const pCnt = dlg.querySelector("#st-pme-penises").value;
                    const armCnt = dlg.querySelector("#st-pme-arms").value;
                    const bellyMouth = dlg.querySelector("#st-pme-bellymouth").checked;
                    const translucentBelly = dlg.querySelector("#st-pme-translucent").checked;
                    const hairVal = dlg.querySelector("#st-pme-hair").value;
                    const hairStyleVal = dlg.querySelector("#st-pme-hairstyle").value;
                    const heightVal = dlg.querySelector("#st-pme-height").value;
                    const bustVal = dlg.querySelector("#st-pme-bust").value;
                    const skinVal = dlg.querySelector("#st-pme-skin").value;

                    applyDnaAndOrganConfigToPoolItem(p, chosenSp, eCnt, bCnt, vCnt, aCnt, chosenUniv, hairVal, `${heightVal}, ${bustVal}`, skinVal, {
                        penisCnt: pCnt,
                        armCnt: armCnt,
                        bellyMouth,
                        translucentBelly,
                        hairStyle: hairStyleVal,
                        heightEn: heightVal,
                        bustEn: bustVal
                    });

                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    dlg.remove();
                    renderPoolContent();
                    renderBody();
                    showToast(`🔒 已保存并锁定黄金基准：【${p.editKey} Lv.${p.stageNum}】！再次点开「✏️改」即可查看！`, "success", 3000);
                };
            }

            function renderPoolContent() {
                const oldGrid = ov.querySelector("#st-pool-grid");
                const savedScroll = oldGrid ? oldGrid.scrollTop : 0;

                pool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                const allKeys = [...new Set([
                    "身份与背景", "肉体外貌", "当前姿势", "内心独白",
                    "骚口实况", "胸部实况", "小穴实况", "阴蒂尿道", "子宫实况", "屁眼实况",
                    "排卵周期", "受精断面", "精液归属", "孕肚进度",
                    "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具",
                    "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子",
                    ...pool.map(x => x?.editKey).filter(Boolean)
                ])];

                const filtered = pool.filter(x => {
                    if (!x) return false;
                    if (filterKey !== "ALL" && x.editKey !== filterKey) return false;
                    if (filterStage !== "ALL" && String(x.stageNum || 1) !== filterStage) return false;
                    if (filterClean === "CLEAN" && (!x.isPureClean || x.hasCum || x.isDuoSex)) return false;
                    if (filterClean === "DIRTY" && (x.isPureClean && !x.hasCum && !x.isDuoSex)) return false;
                    if (filterSpecies !== "ALL") {
                        const primarySp = getPrimarySpeciesCategoryId(x.fullDna || x.dna || x.skinDna || "", x.speciesSig || "");
                        if (primarySp !== filterSpecies) return false;
                    }
                    return true;
                });

                const totalPages = Math.max(1, Math.ceil(filtered.length / POOL_PAGE_SIZE));
                if (_poolCurrentPage > totalPages) _poolCurrentPage = totalPages;
                if (_poolCurrentPage < 1) _poolCurrentPage = 1;
                const pageStart = (_poolCurrentPage - 1) * POOL_PAGE_SIZE;
                const pageItems = filtered.slice(pageStart, pageStart + POOL_PAGE_SIZE);

                const gridTemplateCss = _poolGridCols === 4
                    ? "repeat(4, minmax(0, 1fr))"
                    : (_poolGridCols === 3 ? "repeat(3, minmax(0, 1fr))" : "repeat(2, minmax(0, 1fr))");
                const thumbHeightPx = _poolGridCols === 4 ? 78 : (_poolGridCols === 3 ? 98 : 132);
                const cardTotalMinHeight = thumbHeightPx + 32;
                const isDenseView = (_poolGridCols >= 3);

                ov.innerHTML = `
                    <div style="width:98vw;max-width:960px;height:92vh;max-height:92vh;display:flex;flex-direction:column;background:linear-gradient(160deg,#1a0b18,#0d060e);border:2px solid #67e8f9;border-radius:14px;padding:10px;color:#fff;box-shadow:0 20px 60px #000;box-sizing:border-box;overflow:hidden">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.12);flex-wrap:wrap;gap:4px;flex-shrink:0">
                            <div style="font-size:13px;font-weight:bold;color:#67e8f9">🗂️ 图池 (${pool.length}张 · 筛选${filtered.length}张)</div>
                            <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap">
                                <button id="st-pool-oneclick-reset-btn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:1px solid #a7f3d0;border-radius:6px;padding:3px 8px;font-size:10.5px;cursor:pointer;font-weight:bold" title="自动把所有手动改过的图还原为黄金基准">🔄 一键重置</button>
                                <button id="st-pool-col-switch" style="background:rgba(253,224,71,0.18);color:#fde047;border:1px solid #fde047;border-radius:6px;padding:3px 7px;font-size:10.5px;cursor:pointer;font-weight:bold">📱${_poolGridCols}列</button>
                                <button id="st-pool-fast-sel-tog" style="background:${_poolFastSelectMode ? 'linear-gradient(135deg,#f59e0b,#e11d48)' : 'rgba(255,255,255,0.1)'};color:${_poolFastSelectMode ? '#fff' : '#cbd5e1'};border:1px solid ${_poolFastSelectMode ? '#fde047' : 'rgba(255,255,255,0.25)'};border-radius:6px;padding:3px 7px;font-size:10.5px;cursor:pointer;font-weight:bold">${_poolFastSelectMode ? "✅点图即选" : "⚡点图选"}</button>
                                <button id="st-pool-fold-toolbar" style="background:rgba(123,223,242,0.16);color:#7bdff2;border:1px solid rgba(123,223,242,0.4);border-radius:6px;padding:3px 7px;font-size:10.5px;cursor:pointer">${_poolToolbarExpanded ? "🔼收工具" : "🔽工具(" + selectedPoolIds.size + ")"}</button>
                                <button id="st-pool-close-btn" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:3px 9px;cursor:pointer;font-weight:bold;font-size:11px">✕</button>
                            </div>
                        </div>

                        <div style="display:${_poolToolbarExpanded ? 'flex' : 'none'};flex-direction:column;gap:5px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.1);flex-shrink:0">
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px">
                                <select id="st-pool-flt-key" style="background:#231123;color:#fde047;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL">📌 全部部位 (${pool.length}张)</option>
                                    ${allKeys.map(k => {
                                        const c = pool.filter(x => x?.editKey === k).length;
                                        return c > 0 || filterKey === k ? `<option value="${escHtml(k)}" ${filterKey === k ? "selected" : ""}>${escHtml(k)} (${c}张)</option>` : "";
                                    }).join("")}
                                </select>
                                <select id="st-pool-flt-species" style="background:#231123;color:#7bdff2;border:1px solid rgba(123,223,242,0.45);border-radius:5px;padding:3px 5px;font-size:10.5px;font-weight:bold">
                                    <option value="ALL" ${filterSpecies === "ALL" ? "selected" : ""}>🧬 全部物种身份</option>
                                    ${SPECIES_OPTIONS_HTML}
                                </select>
                                <select id="st-pool-flt-stg" style="background:#231123;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL" ${filterStage === "ALL" ? "selected" : ""}>🎚️ 全部阶位 (Lv.1~6)</option>
                                    ${[1,2,3,4,5,6].map(n => `<option value="${n}" ${filterStage === String(n) ? "selected" : ""}>Lv.${n} 阶位</option>`).join("")}
                                </select>
                                <select id="st-pool-flt-clean" style="background:#231123;color:#fff;border:1px solid rgba(255,143,163,0.4);border-radius:5px;padding:3px 5px;font-size:10.5px">
                                    <option value="ALL" ${filterClean === "ALL" ? "selected" : ""}>🧼 全部状态</option>
                                    <option value="CLEAN" ${filterClean === "CLEAN" ? "selected" : ""}>✨ 仅纯洁无精图</option>
                                    <option value="DIRTY" ${filterClean === "DIRTY" ? "selected" : ""}>💦 仅含精液/双人图</option>
                                </select>
                            </div>

                            <div style="display:flex;gap:4px;flex-wrap:wrap;padding:5px 6px;background:rgba(123,223,242,0.08);border:1px solid rgba(123,223,242,0.3);border-radius:7px;align-items:center">
                                <span style="font-size:10.5px;color:#7bdff2;font-weight:bold">☑️已选${selectedPoolIds.size}：</span>
                                <button id="st-pool-sel-page" style="background:rgba(255,255,255,0.14);color:#fde047;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">选本页(${pageItems.length})</button>
                                <button id="st-pool-sel-all" style="background:rgba(255,255,255,0.14);color:#fff;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">选全部(${filtered.length})</button>
                                <button id="st-pool-sel-none" style="background:rgba(255,255,255,0.08);color:#ccc;border:none;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">清空</button>
                                <select id="st-pool-batch-key" style="background:#141e28;color:#ffb3c6;border:1px solid rgba(255,143,163,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改部位--</option>
                                    ${allKeys.map(k => `<option value="${escHtml(k)}">📌 ${escHtml(k)}</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-stg" style="background:#141e28;color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改阶位--</option>
                                    ${[1,2,3,4,5,6].map(n => `<option value="${n}">Lv.${n}阶</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-sp" style="background:#141e28;color:#7bdff2;border:1px solid rgba(123,223,242,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改物种--</option>
                                    ${SPECIES_OPTIONS_HTML}
                                </select>
                                <select id="st-pool-batch-org" style="background:#141e28;color:#ffd166;border:1px solid rgba(255,209,102,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改器官数量--</option>
                                    <option value="STD_221">🧘‍♀️ 标准人类(2眼2乳单穴)</option>
                                    <option value="M_442">👾 四眼四奶双穴</option>
                                    <option value="B_2">🍒 2个奶(正常双乳)</option>
                                    <option value="B_4">🍒 4个奶(两对四乳)</option>
                                    <option value="B_6">🍒 6个奶(三排六乳)</option>
                                    <option value="V_1">🌺 1个小穴(单穴)</option>
                                    <option value="V_2">🌺 2个小穴(双穴)</option>
                                    <option value="E_2">👁️ 2只眼睛(双眼)</option>
                                    <option value="E_4">👁️ 4只眼睛(四目)</option>
                                </select>
                                <select id="st-pool-batch-height" style="background:#141e28;color:#a7f3d0;border:1px solid rgba(167,243,208,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改高矮体型--</option>
                                    ${FEATURE_DICT.heightTiers.map(h => `<option value="${h.enTags}">📏 ${h.label}</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-bust" style="background:#141e28;color:#fda4af;border:1px solid rgba(253,164,175,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改胸围--</option>
                                    ${FEATURE_DICT.bustTiers.map(b => `<option value="${b.enTags}">🍒 ${b.label}</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-haircol" style="background:#141e28;color:#67e8f9;border:1px solid rgba(103,232,249,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改发色--</option>
                                    ${FEATURE_DICT.hairColors.map(hc => `<option value="${hc.enTags}">🎨 ${hc.label}</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-hairstyle" style="background:#141e28;color:#f9a8d4;border:1px solid rgba(249,168,212,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改发型--</option>
                                    ${FEATURE_DICT.hairStyles.map(hs => `<option value="${hs.enTags}">💇‍♀️ ${hs.label}</option>`).join("")}
                                </select>
                                <select id="st-pool-batch-cloth" style="background:#141e28;color:#fde047;border:1px solid rgba(253,224,71,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--常用衣服分类--</option>
                                    ${FEATURE_DICT.clothingCats.map(c => `<option value="${c.label}|||${c.enTags}">👗 ${c.label}</option>`).join("")}
                                </select>
                                <input id="st-pool-batch-free-input" type="text" placeholder="✍️自由手输任意衣服/发型/外貌(如:修女服,银发,萝莉)" style="background:#141e28;color:#fde047;border:1px solid #f472b6;border-radius:4px;padding:2px 6px;font-size:10px;min-width:175px;flex:1" />
                                <select id="st-pool-batch-clean" style="background:#141e28;color:#e9d5ff;border:1px solid rgba(233,213,255,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改纯洁/精液--</option>
                                    <option value="clean">✨ 纯洁无精单人图</option>
                                    <option value="cum">💦 含精液/淫水</option>
                                    <option value="duo">🔞 含男根/双人交合</option>
                                </select>
                                <select id="st-pool-batch-univ" style="background:#141e28;color:#80ed99;border:1px solid rgba(128,237,153,0.4);border-radius:4px;padding:2px 4px;font-size:10px">
                                    <option value="KEEP">--改通用--</option>
                                    <option value="auto">🧩按特征自动匹配</option>
                                    <option value="all">🌐强制全角色通用</option>
                                    <option value="char_only">🔒仅角色专属</option>
                                </select>
                                <button id="st-pool-batch-apply" style="background:linear-gradient(135deg,#06d6a0,#059669);color:#000;border:none;border-radius:4px;padding:3px 8px;font-size:10px;font-weight:bold;cursor:pointer">⚡应用并锁基准</button>
                                <button id="st-pool-batch-ai-detect" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff;border:none;border-radius:4px;padding:3px 8px;font-size:10px;font-weight:bold;cursor:pointer" title="调用副API视觉能力直接看图识别选中图片里的外貌、头发、高矮与衣服">🤖AI看图识别选中图</button>
                                <button id="st-pool-dedup-btn" style="background:rgba(253,224,71,0.2);color:#fde047;border:1px solid #fde047;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer">🧹去重</button>
                                <button id="st-pool-batch-del" style="background:rgba(230,57,70,0.25);color:#ff8fa3;border:1px solid #e63946;border-radius:4px;padding:2px 6px;font-size:10px;cursor:pointer;margin-left:auto">🗑️删</button>
                            </div>
                        </div>

                        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 4px;background:rgba(0,0,0,0.35);border-bottom:1px solid rgba(255,255,255,0.08);font-size:11px;flex-shrink:0">
                            <button id="st-pool-prev-page" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:5px;padding:2px 10px;cursor:pointer;font-size:11px" ${_poolCurrentPage <= 1 ? "disabled style='opacity:0.4'" : ""}>◀ 上一页</button>
                            <span style="color:#fde047;font-weight:bold">第 ${_poolCurrentPage} / ${totalPages} 页 (每页${POOL_PAGE_SIZE}张)</span>
                            <button id="st-pool-next-page" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:5px;padding:2px 10px;cursor:pointer;font-size:11px" ${_poolCurrentPage >= totalPages ? "disabled style='opacity:0.4'" : ""}>下一页 ▶</button>
                        </div>

                        <div id="st-pool-grid" style="flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:8px 2px;-webkit-overflow-scrolling:touch">
                            <div style="display:grid;grid-template-columns:${gridTemplateCss};gap:${isDenseView ? '6px' : '10px'};width:100%">
                                ${pageItems.length === 0 ? `<div style="grid-column:1/-1;text-align:center;color:#aaa;padding:40px">暂无符合筛选条件的复用图片</div>` : pageItems.map(p => {
                                    const directUrl = getImmediateValidImgUrl(p);
                                    const safeSrc = directUrl || EMPTY_PIXEL_GIF;
                                    const needsAsyncDb = !directUrl && Boolean(p.dbKey);
                                    const isChecked = selectedPoolIds.has(p.id);
                                    const hasGolden = Boolean(p.goldenSnap);
                                    const isAllUniv = p.universalMode === "all" || p.editKey === "子宫实况" || p.editKey === "排卵周期" || p.editKey === "受精断面";
                                    const isLocalAuto = !isAllUniv && (UNIVERSAL_LOCAL_PARTS.has(p.editKey) || HEADLESS_WEAR_PARTS.has(p.editKey));
                                    const primarySpId = getPrimarySpeciesCategoryId(p.fullDna || p.dna || p.skinDna || "", p.speciesSig || "");
                                    const spShortBadge = (SPECIES_ID_TO_CN_BADGE[primarySpId] || "👩人类").split("(")[0];
                                    const orgProf = parseDynamicOrganMutations(`${p.fullDna || ""} ${p.speciesSig || ""}`);
                                    const orgBadges = [];
                                    if (orgProf.eyes.count !== 2) orgBadges.push(`${orgProf.eyes.count}眼`);
                                    if (orgProf.breasts.count !== 2) orgBadges.push(`${orgProf.breasts.count}乳`);
                                    if (orgProf.pussies.count !== 1) orgBadges.push(`${orgProf.pussies.count === 2 ? '双' : orgProf.pussies.count}穴`);
                                    if (orgProf.anuses.count !== 1) orgBadges.push(`${orgProf.anuses.count}菊`);
                                    const shortTraitStr = orgBadges.length ? `${spShortBadge}·${orgBadges.join("")}` : spShortBadge;

                                    return `
                                        <div class="st-pool-card" data-pid="${escHtml(p.id)}" style="background:rgba(24,12,40,0.96);border:${isChecked ? '2px solid #06d6a0' : (hasGolden ? '1.5px solid rgba(253,224,71,0.6)' : '1px solid rgba(255,143,163,0.3)')};border-radius:8px;padding:${isDenseView ? '4px' : '6px'};display:flex;flex-direction:column;gap:4px;position:relative;box-sizing:border-box;min-height:${cardTotalMinHeight}px;overflow:hidden">
                                            <div style="position:relative;width:100%;height:${thumbHeightPx}px;min-height:${thumbHeightPx}px;flex-shrink:0;background:#07030d;border-radius:6px;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center" class="st-pool-card-imgbox" data-pid="${escHtml(p.id)}">
                                                <img src="${escHtml(safeSrc)}" class="st-pool-lazy-img" data-needdb="${needsAsyncDb ? '1' : '0'}" data-dbkey="${escHtml(p.dbKey || '')}" style="width:100%;height:100%;object-fit:cover;display:block"/>
                                                <label style="position:absolute;top:2px;left:2px;background:rgba(0,0,0,0.85);padding:1.5px 4px;border-radius:4px;cursor:pointer;display:flex;align-items:center;gap:2px;border:1px solid rgba(255,255,255,0.3);max-width:74%;overflow:hidden;z-index:2" onclick="event.stopPropagation()">
                                                    <input type="checkbox" class="st-pool-chk" data-pid="${escHtml(p.id)}" ${isChecked ? "checked" : ""} style="margin:0;width:12px;height:12px"/>
                                                    <span style="color:#fde047;font-size:${_poolGridCols === 4 ? '8.5px' : '9.5px'};font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${hasGolden ? "🔒" : ""}${escHtml(p.editKey.replace("穿搭_", ""))}</span>
                                                </label>
                                                <span style="position:absolute;top:2px;right:2px;background:${p.isPureClean ? "rgba(43,147,72,0.92)" : "rgba(201,24,74,0.92)"};color:#fff;font-size:8.5px;padding:1px 4px;border-radius:3px;font-weight:bold;z-index:2">Lv.${p.stageNum || 1}</span>
                                                <span style="position:absolute;bottom:2px;left:2px;right:2px;background:rgba(0,0,0,0.82);color:${isAllUniv ? '#80ed99' : (isLocalAuto ? '#7bdff2' : '#fbcfe8')};font-size:${_poolGridCols === 4 ? '8px' : '9px'};padding:1px 4px;border-radius:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;z-index:2">
                                                    ${isAllUniv ? "🌐全通用" : (isLocalAuto ? `🧩${escHtml(shortTraitStr)}` : `🎭${escHtml(shortTraitStr)}`)}
                                                </span>
                                            </div>
                                            <div style="display:flex;gap:2px;height:22px;flex-shrink:0">
                                                <button class="st-pool-use-now" data-pid="${escHtml(p.id)}" style="flex:1;background:rgba(128,237,153,0.18);color:#80ed99;border:1px solid rgba(128,237,153,0.35);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer;font-weight:bold" title="挂载到当前按钮">📌</button>
                                                <button class="st-pool-edit-meta" data-pid="${escHtml(p.id)}" style="flex:1.4;background:rgba(255,209,102,0.18);color:#ffd166;border:1px solid rgba(255,209,102,0.4);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer;font-weight:bold" title="查看与修改锁定标签">✏️改</button>
                                                <button class="st-pool-del-one" data-pid="${escHtml(p.id)}" style="flex:0.8;background:rgba(230,57,70,0.22);color:#ff8fa3;border:1px solid rgba(230,57,70,0.4);border-radius:4px;padding:0;font-size:9.5px;cursor:pointer" title="删除">🗑️</button>
                                            </div>
                                        </div>
                                    `;
                                }).join("")}
                            </div>
                        </div>
                    </div>
                `;

                const newGrid = ov.querySelector("#st-pool-grid");
                if (newGrid) newGrid.scrollTop = savedScroll;

                const spFltEl = ov.querySelector("#st-pool-flt-species");
                if (spFltEl) spFltEl.value = filterSpecies;

                (async function loadCurrentPageThumbnailsSequentially() {
                    const lazyImgs = Array.from(ov.querySelectorAll(".st-pool-lazy-img[data-needdb='1']"));
                    for (const im of lazyImgs) {
                        if (!document.body.contains(im)) break;
                        const dbK = im.getAttribute("data-dbkey");
                        if (!dbK) continue;
                        const dUrl = await fetchImageAsyncFromDB(dbK);
                        if (dUrl && document.body.contains(im)) {
                            im.src = dUrl;
                            im.setAttribute("data-needdb", "0");
                        }
                    }
                })();

                ov.querySelector("#st-pool-close-btn").onclick = () => { ov.remove(); renderBody(); };
                ov.onclick = (e) => { if (e.target === ov) { ov.remove(); renderBody(); } };

                const prevPageBtn = ov.querySelector("#st-pool-prev-page");
                const nextPageBtn = ov.querySelector("#st-pool-next-page");
                if (prevPageBtn) prevPageBtn.onclick = () => { if (_poolCurrentPage > 1) { _poolCurrentPage--; renderPoolContent(); } };
                if (nextPageBtn) nextPageBtn.onclick = () => { if (_poolCurrentPage < totalPages) { _poolCurrentPage++; renderPoolContent(); } };

                ov.querySelector("#st-pool-oneclick-reset-btn").onclick = () => {
                    const { goldenRestored, birthRestored, legacyCleaned } = executeOneClickPoolReset();
                    renderPoolContent();
                    renderBody();
                    showToast(`🔄 一键重置完成！已精准还原 ${goldenRestored} 张手动黄金基准图、${birthRestored} 张新图出生标签，并洗净 ${legacyCleaned} 张未锁定旧图！`, "success", 4000);
                };

                ov.querySelector("#st-pool-col-switch").onclick = () => {
                    _poolGridCols = _poolGridCols === 3 ? 4 : (_poolGridCols === 4 ? 2 : 3);
                    renderPoolContent();
                };

                ov.querySelector("#st-pool-fast-sel-tog").onclick = () => {
                    _poolFastSelectMode = !_poolFastSelectMode;
                    if (_poolFastSelectMode && !_poolToolbarExpanded) _poolToolbarExpanded = true;
                    renderPoolContent();
                    showToast(_poolFastSelectMode ? "⚡ 已开启【点图即选】！直接点击任意图片缩略图即可快速勾选！" : "🔍 已切回【点图放大预览】模式", "info", 2200);
                };

                ov.querySelector("#st-pool-fold-toolbar").onclick = () => {
                    _poolToolbarExpanded = !_poolToolbarExpanded;
                    renderPoolContent();
                };

                ov.querySelector("#st-pool-dedup-btn").onclick = async () => {
                    const seenFpSet = new Set();
                    const cleanPool = [];
                    let removedDup = 0;
                    for (const p of userSettings.reusableImgPool) {
                        if (!p || !p.editKey) continue;
                        let realData = queryImportedImage(p.dbKey) || p.diskPath || "";
                        if (!realData && p.dbKey) realData = await fetchImageAsyncFromDB(p.dbKey);
                        const contentFp = (realData && realData.startsWith("data:")) ? getImgFingerprint(realData) : (p.fp || p.dbKey);
                        const trueFp = `${p.editKey}_${contentFp}`;
                        if (seenFpSet.has(trueFp)) { removedDup++; continue; }
                        seenFpSet.add(trueFp);
                        cleanPool.push(p);
                    }
                    userSettings.reusableImgPool = cleanPool;
                    saveSettings();
                    renderPoolContent();
                    showToast(`🧹 去重完成！已合并清理 ${removedDup} 张重复图片！`, "success", 2800);
                };

                ov.querySelector("#st-pool-flt-key").onchange = (e) => { filterKey = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-stg").onchange = (e) => { filterStage = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-species").onchange = (e) => { filterSpecies = e.target.value; _poolFilterSpecies = filterSpecies; _poolCurrentPage = 1; renderPoolContent(); };
                ov.querySelector("#st-pool-flt-clean").onchange = (e) => { filterClean = e.target.value; _poolCurrentPage = 1; renderPoolContent(); };

                ov.querySelectorAll(".st-pool-chk").forEach(chk => {
                    chk.onchange = (e) => {
                        const pid = chk.getAttribute("data-pid");
                        if (e.target.checked) selectedPoolIds.add(pid);
                        else selectedPoolIds.delete(pid);
                        renderPoolContent();
                    };
                });

                ov.querySelector("#st-pool-sel-page").onclick = () => {
                    pageItems.forEach(p => selectedPoolIds.add(p.id));
                    renderPoolContent();
                };
                ov.querySelector("#st-pool-sel-all").onclick = () => {
                    filtered.forEach(p => selectedPoolIds.add(p.id));
                    renderPoolContent();
                };
                ov.querySelector("#st-pool-sel-none").onclick = () => {
                    selectedPoolIds.clear();
                    renderPoolContent();
                };

                ov.querySelector("#st-pool-batch-apply").onclick = () => {
                    if (selectedPoolIds.size === 0) {
                        showToast("⚠️ 请先勾选要批量修改的图片（可开启右上角【⚡点图选】或点【选本页/选全部】）！", "warn", 2600);
                        return;
                    }
                    const bKey = ov.querySelector("#st-pool-batch-key").value;
                    const bStg = ov.querySelector("#st-pool-batch-stg").value;
                    const bSp = ov.querySelector("#st-pool-batch-sp").value;
                    const bOrg = ov.querySelector("#st-pool-batch-org").value;
                    const bUniv = ov.querySelector("#st-pool-batch-univ").value;
                    const bHeight = ov.querySelector("#st-pool-batch-height")?.value || "KEEP";
                    const bBust = ov.querySelector("#st-pool-batch-bust")?.value || "KEEP";
                    const bHairCol = ov.querySelector("#st-pool-batch-haircol")?.value || "KEEP";
                    const bHairStyle = ov.querySelector("#st-pool-batch-hairstyle")?.value || "KEEP";
                    const bCloth = ov.querySelector("#st-pool-batch-cloth")?.value || "KEEP";
                    const bFreeText = (ov.querySelector("#st-pool-batch-free-input")?.value || "").trim();
                    const bClean = ov.querySelector("#st-pool-batch-clean")?.value || "KEEP";

                    let eCnt = "KEEP", bCnt = "KEEP", vCnt = "KEEP", aCnt = "KEEP";
                    if (bOrg === "STD_221") { eCnt = 2; bCnt = 2; vCnt = 1; aCnt = 1; }
                    else if (bOrg === "M_442") { eCnt = 4; bCnt = 4; vCnt = 2; aCnt = 1; }
                    else if (bOrg === "B_2") { bCnt = 2; }
                    else if (bOrg === "B_4") { bCnt = 4; }
                    else if (bOrg === "B_6") { bCnt = 6; }
                    else if (bOrg === "V_1") { vCnt = 1; }
                    else if (bOrg === "V_2") { vCnt = 2; }
                    else if (bOrg === "E_2") { eCnt = 2; }
                    else if (bOrg === "E_4") { eCnt = 4; }

                    const freeParsed = bFreeText ? parseStructuredPoolTraits(bFreeText) : null;
                    const freeRawEn = bFreeText ? (bFreeText.match(/[a-zA-Z0-9_\s-]{3,}/g) || []).join(", ") : "";

                    let modCnt = 0;
                    userSettings.reusableImgPool.forEach(p => {
                        if (p && selectedPoolIds.has(p.id)) {
                            if (bKey && bKey !== "KEEP") p.editKey = bKey;
                            if (bStg && bStg !== "KEEP") {
                                p.stageNum = Number(bStg) || 1;
                                if (p.stageNum === 1 && bClean === "KEEP") { p.isPureClean = true; p.hasCum = false; p.isDuoSex = false; }
                            }
                            if (bClean === "clean") { p.isPureClean = true; p.hasCum = false; p.isDuoSex = false; }
                            else if (bClean === "cum") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = false; }
                            else if (bClean === "duo") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = true; }

                            let customDna = p.fullDna || p.dna || "";
                            const wearParts = [];
                            if (bCloth && bCloth !== "KEEP") {
                                const [cLabel, cEn] = bCloth.split("|||");
                                wearParts.push(cLabel);
                                customDna = `${customDna}, ${cEn || ""}`;
                            }
                            if (bFreeText) {
                                wearParts.push(bFreeText);
                                if (freeParsed?.clothEn) customDna = `${customDna}, ${freeParsed.clothEn}`;
                                if (freeRawEn) customDna = `${customDna}, ${freeRawEn}`;
                            }
                            if (wearParts.length > 0) {
                                p.wearSig = wearParts.join(" · ").slice(0, 90);
                            }

                            const finalHeight = bHeight !== "KEEP" ? bHeight : (bFreeText && /萝莉|娇小|高挑|御姐|熟女|1[34567]\d/.test(bFreeText) ? freeParsed.heightEn : "");
                            const finalBust = bBust !== "KEEP" ? bBust : (bFreeText && /平胸|贫乳|微乳|中乳|巨乳|爆乳|[A-H]罩杯/.test(bFreeText) ? freeParsed.bustEn : "");
                            const finalHairCol = bHairCol !== "KEEP" ? bHairCol : (bFreeText && /[黑白银金黄粉棕栗蓝红赤紫绿灰]发/.test(bFreeText) ? freeParsed.hairColorEn : "");
                            const finalHairStyle = bHairStyle !== "KEEP" ? bHairStyle : (bFreeText && /长直发|双马尾|单马尾|高马尾|姬发|公主切|卷发|波浪|短发|波波头|麻花辫|丸子头/.test(bFreeText) ? freeParsed.hairStyleEn : "");

                            const bodyCombo = [finalHeight, finalBust].filter(Boolean).join(", ");
                            applyDnaAndOrganConfigToPoolItem(
                                p, bSp, eCnt, bCnt, vCnt, aCnt, bUniv,
                                finalHairCol,
                                bodyCombo,
                                "",
                                {
                                    hairStyle: finalHairStyle,
                                    heightEn: finalHeight,
                                    bustEn: finalBust,
                                    rawCustomDna: customDna
                                }
                            );
                            modCnt++;
                        }
                    });
                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    renderPoolContent();
                    renderBody();
                    showToast(`🔒 已批量锁定 ${modCnt} 张图片的特征标签！点开任意一张图的「✏️改」即可查看已锁定的标签！`, "success", 3400);
                };

                // ★ 批量「🤖 AI看图识别选中图」：真正把选中的图片画面发给副 API 看图识别！
                const aiDetectBtn = ov.querySelector("#st-pool-batch-ai-detect");
                if (aiDetectBtn) {
                    aiDetectBtn.onclick = async () => {
                        const targetList = selectedPoolIds.size > 0
                            ? userSettings.reusableImgPool.filter(p => p && selectedPoolIds.has(p.id))
                            : [];
                        if (!targetList.length) {
                            showToast("⚠️ 请先勾选需要 AI 看图识别的图片（一次建议勾选 1~10 张）！", "warn", 3000);
                            return;
                        }
                        if (!userSettings.apiUrl || !userSettings.apiKey) {
                            showToast("⚠️ 请先在【⚙️设置 -> 四、独立副API】中填写支持看图(Vision)的 API 地址和 Key！", "warn", 3500);
                            return;
                        }

                        aiDetectBtn.disabled = true;
                        let okCnt = 0;
                        for (let i = 0; i < targetList.length; i++) {
                            const p = targetList[i];
                            aiDetectBtn.textContent = `⏳ AI看图中(${i + 1}/${targetList.length})...`;
                            try {
                                const res = await callVisionApiForPoolImage(p);
                                if (res && typeof res === "object") {
                                    const hcHit = FEATURE_DICT.hairColors.find(x => x.id === res.hairColorId);
                                    const hsHit = FEATURE_DICT.hairStyles.find(x => x.id === res.hairStyleId);
                                    const hHit = FEATURE_DICT.heightTiers.find(x => x.id === res.heightId);
                                    const bHit = FEATURE_DICT.bustTiers.find(x => x.id === res.bustId);
                                    if (res.wearCn) p.wearSig = safeStr(res.wearCn).slice(0, 90);
                                    if (res.cleanState === "clean") { p.isPureClean = true; p.hasCum = false; p.isDuoSex = false; }
                                    else if (res.cleanState === "cum") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = false; }
                                    else if (res.cleanState === "duo") { p.isPureClean = false; p.hasCum = true; p.isDuoSex = true; }

                                    const customDna = [p.fullDna || "", res.enTags || ""].filter(Boolean).join(", ");
                                    applyDnaAndOrganConfigToPoolItem(
                                        p, "KEEP", "KEEP", "KEEP", "KEEP", "KEEP", "KEEP",
                                        hcHit ? hcHit.enTags : "",
                                        [hHit ? hHit.enTags : "", bHit ? bHit.enTags : ""].filter(Boolean).join(", "),
                                        res.skinCol || "",
                                        {
                                            hairStyle: hsHit ? hsHit.enTags : "",
                                            heightEn: hHit ? hHit.enTags : "",
                                            bustEn: bHit ? bHit.enTags : "",
                                            rawCustomDna: customDna
                                        }
                                    );
                                    okCnt++;
                                }
                            } catch (e) {
                                console.warn("[AI看图识别异常]:", e);
                            }
                        }
                        aiDetectBtn.textContent = "🤖AI看图识别选中图";
                        aiDetectBtn.disabled = false;
                        saveSettings();
                        refreshActiveButtonsPoolMatch();
                        renderPoolContent();
                        renderBody();
                        if (okCnt > 0) {
                            showToast(`🤖 AI 看图识别完成！已成功识别并锁定 ${okCnt}/${targetList.length} 张图的外貌、头发、高矮与衣服（点「✏️改」即可查看）！`, "success", 3800);
                        } else {
                            showToast("⚠️ AI 看图未返回有效结果，请确认您的副 API 模型支持图片视觉(Vision，如 gpt-4o-mini / gemini-flash / claude-3.5)！", "warn", 4200);
                        }
                    };
                }

                ov.querySelector("#st-pool-batch-del").onclick = () => {
                    if (selectedPoolIds.size === 0) {
                        showToast("⚠️ 请先勾选要删除的图片！", "warn");
                        return;
                    }
                    if (!confirm(`确定要从复用图池中彻底删除勾选的 ${selectedPoolIds.size} 张图片吗？`)) return;
                    userSettings.reusableImgPool = userSettings.reusableImgPool.filter(x => x && !selectedPoolIds.has(x.id));
                    selectedPoolIds.clear();
                    saveSettings();
                    refreshActiveButtonsPoolMatch();
                    renderPoolContent();
                    renderBody();
                };

                ov.querySelectorAll(".st-pool-card-imgbox").forEach(box => {
                    box.onclick = () => {
                        const pid = box.getAttribute("data-pid");
                        if (_poolFastSelectMode && pid) {
                            if (selectedPoolIds.has(pid)) selectedPoolIds.delete(pid);
                            else selectedPoolIds.add(pid);
                            renderPoolContent();
                            return;
                        }
                        const imgEl = box.querySelector("img");
                        if (imgEl && imgEl.src && imgEl.src !== EMPTY_PIXEL_GIF) openTrueFullscreenImage(imgEl.src);
                    };
                });

                ov.querySelectorAll(".st-pool-use-now").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        const p = pool.find(x => x && x.id === pid);
                        if (!p) return;
                        const ref = p.diskPath || p.dbKey;
                        curVars.按钮详情 = curVars.按钮详情 || {};
                        curVars.按钮详情[p.editKey] = curVars.按钮详情[p.editKey] || {};
                        curVars.按钮详情[p.editKey].imgUrl = ref;
                        curVars.按钮详情[p.editKey].forceLatestImg = ref;
                        curVars.按钮详情[p.editKey].stageImgs = curVars.按钮详情[p.editKey].stageImgs || {};
                        curVars.按钮详情[p.editKey].stageImgs[p.stageNum || 1] = ref;
                        saveChatCache(curVars);
                        latestStatus = getFallbackData();
                        renderBody();
                        showToast(`📌 已将此图挂载到当前【${p.editKey}】！`, "success");
                    };
                });

                ov.querySelectorAll(".st-pool-edit-meta").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        const p = userSettings.reusableImgPool.find(x => x && x.id === pid);
                        if (p) openSingleItemEditDialog(p);
                    };
                });

                ov.querySelectorAll(".st-pool-del-one").forEach(btn => {
                    btn.onclick = () => {
                        const pid = btn.getAttribute("data-pid");
                        userSettings.reusableImgPool = (userSettings.reusableImgPool || []).filter(x => x && x.id !== pid);
                        selectedPoolIds.delete(pid);
                        saveSettings();
                        refreshActiveButtonsPoolMatch();
                        renderPoolContent();
                        renderBody();
                    };
                });
            }

            document.body.appendChild(ov);
            renderPoolContent();
        }

        
        let editingPatchIdx = null;
        let expandedPatchIdxSet = new Set();

        function renderSettingsView(bodyEl) {
            const tc = THEMES[userSettings.theme] || THEMES["魅魔粉"], u = detectProtagonistName(curVars);
            userSettings.lockedAppearanceTags = curVars.档案?.锁定外貌DNA || getLockedAppearanceTags(u, curVars);

            const themeOpts = Object.keys(THEMES).map(k => `<option value="${k}" ${userSettings.theme === k ? "selected" : ""}>${k}</option>`).join("");
            const modeOpts = Object.entries(RUIN_PERSONA_MODES).map(([k, v]) => `<option value="${k}" ${userSettings.personaMode === k ? "selected" : ""}>${v.label}</option>`).join("");
            const diffOpts = Object.entries(DIFFICULTY_PRESETS).map(([k, v]) => `<option value="${k}" ${userSettings.difficultyMode === k ? "selected" : ""}>${v.label}</option>`).join("");
            const autoGenModeVal = userSettings.autoGenEveryChange ? "every" : (userSettings.autoGenOnMajorChange ? "major" : "off");

            if (Array.isArray(userSettings.installedPatches)) {
                const beforeLen = userSettings.installedPatches.length;
                userSettings.installedPatches = userSettings.installedPatches.filter(p => !String(p?.code || "").includes("patch_manager_bar"));
                if (userSettings.installedPatches.length !== beforeLen) {
                    saveSettings();
                    executeStoredPatches();
                }
            }

            const patchList = userSettings.installedPatches || [];
            if (editingPatchIdx !== null && !patchList[editingPatchIdx]) editingPatchIdx = null;
            const editingPatchObj = editingPatchIdx !== null ? patchList[editingPatchIdx] : null;

            const extractPatchInfo = (p) => {
                const codeStr = String(p?.code || "");
                const tags = [];
                if (codeStr.includes("addTopWidget")) tags.push("🎛️ 专属交互面板");
                if (codeStr.includes("addDirectorButton")) {
                    const m = codeStr.match(/addDirectorButton\s*\(\s*['"`]([^'"`]+)['"`]/);
                    tags.push(m ? `🎮 导演台按钮「${m[1]}」` : "🎮 导演台按钮");
                }
                if (codeStr.includes("addPromptRule")) tags.push("🚨 AI正文强制铁律");
                const descMatch = codeStr.match(/\/\/\s*@desc:\s*([^\n\r]+)/i) || codeStr.match(/\/\/\s*==\s*([^=\n]+)\s*==/);
                const fullDesc = safeStr(p?.desc).trim() || (descMatch ? descMatch[1].trim() : "该补丁已接入状态栏底层 API，提供自定义扩展功能（点击右侧「✏️编辑」可随时补充或修改功能介绍）。");
                return { fullDesc, badge: tags.length ? tags.join(" + ") : "扩展脚本" };
            };

            const patchItemsHtml = patchList.length ? patchList.map((p, idx) => {
                const info = extractPatchInfo(p);
                const isEditingThis = (editingPatchIdx === idx);
                const isExpanded = expandedPatchIdxSet.has(idx);
                const myWidgets = customTopWidgets.filter(w => w.patchIdx === idx);
                const myWidgetsHtml = (!p.disabled && isExpanded && myWidgets.length)
                    ? myWidgets.map(w => { try { return w.renderFn(curVars, u) || ""; } catch (e) { return ""; } }).join("")
                    : "";

                return `
                <div style="background:${isEditingThis ? 'rgba(244,114,182,0.22)' : 'rgba(0,0,0,0.48)'};border:1.5px solid ${isEditingThis ? '#f472b6' : (p.disabled ? '#64748b' : '#fde047')};border-radius:9px;padding:7px 10px;margin-bottom:6px;">
                    <div class="st-patch-card-item" data-idx="${idx}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;">
                        <div style="flex:1;min-width:0;">
                            <div style="font-size:12px;color:${p.disabled ? '#94a3b8' : '#fde047'};font-weight:bold;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span>🧩 ${p.name || ('扩展补丁 #' + (idx + 1))}</span>
                                <span style="font-size:10px;padding:1px 6px;border-radius:99px;background:rgba(103,232,249,0.18);color:#67e8f9;">${isExpanded ? "🔼 收起功能面板" : "🔽 点击展开功能与介绍"}</span>
                            </div>
                            <div style="font-size:10.5px;color:#cbd5e1;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📝 ${info.fullDesc}</div>
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;" onclick="event.stopPropagation();">
                            <label style="display:flex;align-items:center;gap:3px;font-size:11px;color:${p.disabled ? '#94a3b8' : '#86efac'};cursor:pointer;">
                                <input type="checkbox" class="st-patch-toggle-chk" data-idx="${idx}" ${p.disabled ? "" : "checked"}>
                                <span>${p.disabled ? "停用" : "启用"}</span>
                            </label>
                            <button type="button" class="st-patch-info-btn" data-idx="${idx}" style="background:rgba(244,114,182,0.25);color:#fbcfe8;border:1px solid #f472b6;border-radius:6px;padding:2px 6px;font-size:10.5px;cursor:pointer;">📖介绍</button>
                            <button type="button" class="st-patch-edit-btn" data-idx="${idx}" style="background:#8b5cf6;color:#fff;border:none;border-radius:6px;padding:2px 7px;font-size:11px;cursor:pointer;">✏️编辑</button>
                            <button type="button" class="st-patch-del-btn" data-idx="${idx}" style="background:#e11d48;color:#fff;border:none;border-radius:6px;padding:2px 7px;font-size:11px;cursor:pointer;">🗑️</button>
                        </div>
                    </div>
                    ${isExpanded ? `
                    <div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,255,255,0.15);">
                        <div style="font-size:11px;color:#fde68a;background:rgba(251,191,36,0.08);padding:6px 8px;border-radius:6px;line-height:1.55;margin-bottom:6px;">
                            <b>📖 补丁功能详解</b>：${info.fullDesc}
                        </div>
                        ${p.disabled ? `<div style="font-size:11px;color:#94a3b8;text-align:center;padding:6px;">⚠️ 该补丁当前已停用，勾选右上角「启用」后即可在此处使用它的功能按钮。</div>` : (myWidgetsHtml || `<div style="font-size:11px;color:#a6e3a1;text-align:center;padding:4px;">✅ 该补丁的规则与导演台按钮已生效！</div>`)}
                    </div>` : ""}
                </div>`;
            }).join("") : `<div style="font-size:11.5px;color:#94a3b8;text-align:center;padding:8px;">当前暂未安装任何外挂扩展补丁</div>`;

            const dbSizeMB = calcImageDBSizeMB();

            bodyEl.innerHTML = `
                <div style="display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;">
                        <div style="font-size:15px;font-weight:bold;color:#fde047;">⚙️ 状态栏 1.0 · 全局控制与设置中心</div>
                        <button id="st-cfg-back-btn" type="button" style="background:${tc.prim};color:#111;border:none;border-radius:8px;padding:4px 12px;font-size:12px;font-weight:bold;cursor:pointer;">返回主面板 ✕</button>
                    </div>

                    <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(244,114,182,0.3);border-radius:11px;padding:10px;">
                        <div style="font-weight:bold;color:#f9e2af;margin-bottom:8px;font-size:12.5px;">🎨 一、界面美学与监控目标</div>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                            <div><div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;">主题皮肤：</div><select id="st-cfg-theme" style="width:100%;background:#111;color:#fff;border:1px solid #f472b6;border-radius:6px;padding:5px;">${themeOpts}</select></div>
                            <div><div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;">人格崩坏模式：</div><select id="st-cfg-pmode" style="width:100%;background:#111;color:#fff;border:1px solid #c084fc;border-radius:6px;padding:5px;">${modeOpts}</select></div>
                            <div><div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;">调教难度倍率：</div><select id="st-cfg-diff" style="width:100%;background:#111;color:#fff;border:1px solid #fde047;border-radius:6px;padding:5px;">${diffOpts}</select></div>
                            <div><div style="font-size:11px;color:#cbd5e1;margin-bottom:3px;">字体缩放 (${userSettings.fontScale}%)：</div><input id="st-cfg-font" type="range" min="85" max="130" value="${userSettings.fontScale}" style="width:100%;"></div>
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:6px;">
                            <button type="button" id="st-cfg-switch-target" class="st-pill-btn" style="color:#fde047;">🎯 切换监控目标 (当前: ${u})</button>
                            <button type="button" id="st-cfg-toggle-xray" class="st-pill-btn">🔬 档案页X-Ray内窥: ${userSettings.showXrayOnHome ? "开启" : "关闭"}</button>
                            <button type="button" id="st-cfg-toggle-compact" class="st-pill-btn">📇 极简卡片模式: ${userSettings.compactCards ? "开启" : "关闭"}</button>
                            <button type="button" id="st-cfg-toggle-sound" class="st-pill-btn">🔊 交互水音: ${userSettings.soundEnabled ? "开启" : "关闭"}</button>
                            <button type="button" id="st-cfg-toggle-dock" class="st-pill-btn">🧲 悬浮球靠边缩藏: ${userSettings.autoDockEdge ? "开启" : "关闭"}</button>
                            <button type="button" id="st-cfg-toggle-dirchat" class="st-pill-btn" style="color:#a6e3a1;">💬 导演台指令同步写入输入框: ${userSettings.directorSendToChat ? "开启" : "关闭"}</button>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(103,232,249,0.3);border-radius:11px;padding:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:4px;">
                            <span style="font-weight:bold;color:#67e8f9;font-size:12.5px;">🖼️ 二、AI 外貌锁定与自动生图设置</span>
                            <span style="font-size:10.5px;color:#a6e3a1;">📊 本地图库缓存: ${importedImgCache.size}张 (约 ${dbSizeMB} MB)</span>
                        </div>
                        <div style="font-size:11px;color:#fbcfe8;background:rgba(244,114,182,0.12);border:1px dashed rgba(244,114,182,0.4);border-radius:6px;padding:5px 8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
                            <span>🎯 <b>当前识别到的【${u}】形象</b>：<span id="st-cfg-dna-summary-txt" style="color:#fde047;">${summarizeDnaTagsToChinese(userSettings.lockedAppearanceTags || extractTargetCurrentAppearance(u, curVars).tags, curVars.档案?.副API中文形象摘要 || curVars.档案?.当前提取形象摘要)}</span></span>
                            <span style="font-size:10px;color:${curVars.档案?.手动锁死外貌Flag ? '#fda4af' : '#a6e3a1'};">${curVars.档案?.手动锁死外貌Flag ? "🔒 已手动固定Tag (点下方【🎯提取当前形象】可恢复自动跟随剧情)" : "🔄 随最新剧情自动提取中"}</span>
                        </div>
                        <div style="display:flex;gap:5px;margin-bottom:8px;flex-wrap:wrap;">
                            <input id="st-cfg-dna-inp" value="${safeStr(userSettings.lockedAppearanceTags).replace(/"/g, "&quot;")}" placeholder="可输入自定义中文（如：黑发金瞳美女蛇 / 银发魅魔）或英文Tag" style="flex:1;min-width:160px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:11.5px;">
                            <button type="button" id="st-cfg-dna-auto-btn" title="解除手动锁定，立即从最新正文自动提取监控目标当前的种族、发色与形象" style="background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11.5px;font-weight:bold;cursor:pointer;white-space:nowrap;">🎯 提取当前形象</button>
                            <button type="button" id="st-cfg-dna-btn" title="按左侧输入框里填写的自定义中文或Tag锁死外貌" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:bold;cursor:pointer;white-space:nowrap;">🔒 锁定自定义</button>
                        </div>
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;padding:6px 8px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);border-radius:8px;">
                            <div style="font-size:11.5px;color:#6ee7b7;font-weight:bold;">🎨 智绘姬生图后端格式：
                                <select id="st-cfg-zhj-backend" style="background:#111;color:#fde047;border:1px solid #10b981;border-radius:6px;padding:3px 6px;font-weight:bold;">
                                    <option value="comfy_tag" ${(userSettings.zhjBackendMode || "comfy_tag") === "comfy_tag" ? "selected" : ""}>🔥 ComfyUI 专属精调 (<image>包裹+外貌强锁+局部特写优化)</option>
                                    <option value="comfy_scene_uc" ${userSettings.zhjBackendMode === "comfy_scene_uc" ? "selected" : ""}>🛡️ ComfyUI 带负面词模式 (Scene+UC严防局部画全身)</option>
                                    <option value="comfy_hash_only" ${userSettings.zhjBackendMode === "comfy_hash_only" ? "selected" : ""}>⚡ ComfyUI 纯 image### 格式 (无<image>外壳)</option>
                                    <option value="nai_original" ${userSettings.zhjBackendMode === "nai_original" ? "selected" : ""}>🌸 NovelAI 原版格式 (100%原版 :: 权重与多角色分区)</option>
                                </select>
                            </div>
                            <button type="button" id="st-cfg-record-zhj-btn" class="st-pill-btn" style="background:linear-gradient(135deg,#f59e0b,#e11d48);color:#fff;border:none;">
                                🎯 录制生图按钮 ${userSettings.zhjCustomSelector ? `(已记:${userSettings.zhjCustomSelector})` : ""}
                            </button>
                        </div>
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                            <div style="font-size:11.5px;color:#e2e8f0;">⚡ 自动生图触发模式：
                                <select id="st-cfg-autogen-mode" style="background:#111;color:#fde047;border:1px solid #fde047;border-radius:6px;padding:3px 6px;">
                                    <option value="off" ${autoGenModeVal === "off" ? "selected" : ""}>关闭自动生图</option>
                                    <option value="major" ${autoGenModeVal === "major" ? "selected" : ""}>仅跨阶位突破时生图</option>
                                    <option value="every" ${autoGenModeVal === "every" ? "selected" : ""}>🔥 随正文数值变化即生图</option>
                                </select>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" id="st-cfg-zip-up" class="st-pill-btn" style="color:#a6e3a1;">📦 导入图包/ZIP</button>
                                <input id="st-cfg-zip-file" type="file" multiple accept="image/*,.zip" style="display:none;">
                                <button type="button" id="st-cfg-clear-protag-img" class="st-pill-btn" style="color:#fca5a5;">🧹 清空本角配图</button>
                            </div>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(251,191,36,0.35);border-radius:11px;padding:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:4px;">
                            <span style="font-weight:bold;color:#fde047;font-size:12.5px;">🧩 三、热插拔扩展补丁中心 (已装 ${patchList.length} 个 · 点击补丁展开专属面板)</span>
                            ${patchList.length ? `<button type="button" id="st-cfg-clear-patches" style="background:rgba(225,29,72,0.25);color:#fda4af;border:1px solid #e11d48;border-radius:6px;padding:2px 8px;font-size:10.5px;cursor:pointer;">一键清空全部补丁</button>` : ""}
                        </div>
                        <div id="st-cfg-patch-list" style="margin-bottom:8px;">${patchItemsHtml}</div>
                        <div id="st-patch-editor-form" style="border-top:1px dashed rgba(255,255,255,0.18);padding-top:8px;">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                                <span style="font-size:11.5px;color:${editingPatchObj ? '#f472b6' : '#fde68a'};font-weight:bold;">
                                    ${editingPatchObj ? `✏️ 正在修改补丁 #${editingPatchIdx + 1}：【${editingPatchObj.name}】` : `➕ 安装新扩展补丁包（安装后也可随时点 ✏️ 修改）：`}
                                </span>
                                ${editingPatchObj ? `<button type="button" id="st-cfg-cancel-edit-patch" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:5px;padding:2px 8px;font-size:10.5px;cursor:pointer;">取消修改 ✕</button>` : ""}
                            </div>
                            <input id="st-cfg-patch-name" value="${editingPatchObj ? safeStr(editingPatchObj.name).replace(/"/g, '&quot;') : ''}" placeholder="① 补丁名称（如：💞 多女主共轭调教切换台）" style="width:100%;box-sizing:border-box;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.18);border-radius:6px;padding:5px 8px;color:#fff;font-size:11.5px;margin-bottom:5px;">
                            <textarea id="st-cfg-patch-desc" rows="2" placeholder="② 补丁功能具体介绍（把补丁的功能效果粘贴到这里，点击补丁即可展开查看说明与操作面板！）" style="width:100%;box-sizing:border-box;background:rgba(0,0,0,0.5);border:1px solid rgba(244,114,182,0.35);border-radius:6px;padding:5px 8px;color:#fbcfe8;font-size:11.5px;margin-bottom:5px;">${editingPatchObj ? safeStr(editingPatchObj.desc) : ''}</textarea>
                            <textarea id="st-cfg-patch-code" rows="3" placeholder="③ 在此粘贴或修改补丁的 JS 代码..." style="width:100%;box-sizing:border-box;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.18);border-radius:6px;padding:6px 8px;color:#a6e3a1;font-family:Consolas,monospace;font-size:11px;margin-bottom:6px;">${editingPatchObj ? safeStr(editingPatchObj.code) : ''}</textarea>
                            <button type="button" id="st-cfg-install-patch" style="width:100%;background:${editingPatchObj ? 'linear-gradient(135deg,#ec4899,#8b5cf6)' : 'linear-gradient(135deg,#fde047,#f59e0b)'};color:${editingPatchObj ? '#fff' : '#111'};border:none;border-radius:7px;padding:6px;font-size:12px;font-weight:bold;cursor:pointer;">
                                ${editingPatchObj ? '💾 保存对此补丁的修改' : '⚡ 立即安装并激活补丁'}
                            </button>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.35);border:1px solid rgba(192,132,252,0.3);border-radius:11px;padding:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:4px;">
                            <span style="font-weight:bold;color:#d8b4fe;font-size:12.5px;">🤖 四、独立副 API 重绘配置（可选）</span>
                            <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:#fde047;cursor:pointer;">
                                <input id="st-api-auto-chk" type="checkbox" ${userSettings.autoCallApiOnNewMsg ? "checked" : ""}>
                                <span>每回合新消息自动调用副API重绘</span>
                            </label>
                        </div>
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
                            <input id="st-api-url" value="${safeStr(userSettings.apiUrl)}" placeholder="API 反代地址 (如 https://.../v1)" style="background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:11.5px;">
                            <input id="st-api-key" type="password" value="${safeStr(userSettings.apiKey)}" placeholder="API Key (sk-...)" style="background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:11.5px;">
                        </div>
                        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                            <input id="st-api-mod" value="${safeStr(userSettings.apiModel)}" placeholder="模型名称 (如 gpt-4o-mini)" style="flex:1;min-width:120px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:5px 8px;color:#fff;font-size:11.5px;">
                            <button type="button" id="st-api-fetch-models" class="st-pill-btn">🔄 拉取模型</button>
                            <button type="button" id="st-api-save-btn" class="st-pill-btn" style="background:${tc.prim};color:#111;">💾 保存API</button>
                            <button type="button" id="st-api-redraw-now-btn" class="st-pill-btn" style="background:linear-gradient(135deg,#06b6d4,#3b82f6);color:#fff;border:none;">🤖 立即API重绘本层</button>
                        </div>
                        <select id="st-api-model-sel" style="display:none;width:100%;margin-top:6px;background:#111;color:#fff;border:1px solid #c084fc;border-radius:6px;padding:4px;"></select>
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding-top:4px;">
                        <button type="button" id="st-cfg-export-json" class="st-pill-btn">📤 导出状态存档</button>
                        <button type="button" id="st-cfg-import-json" class="st-pill-btn">📥 导入状态存档</button>
                        <button type="button" id="st-cfg-reset-vars" class="st-pill-btn" style="color:#fda4af;border-color:#e11d48;">🔥 重置当前角色为清白初始态</button>
                        <button type="button" id="st-cfg-exit-plugin" class="st-pill-btn" style="background:#e11d48;color:#fff;border-color:#ff4d6d;">🔌 彻底关闭/退出状态栏</button>
                    </div>
                </div>
            `;

            bodyEl.querySelector("#st-cfg-back-btn").onclick = () => { editingPatchIdx = null; isSettingsOpen = false; renderBody(); };
            
            bodyEl.querySelector("#st-cfg-theme").onchange = (e) => { userSettings.theme = e.target.value; saveSettings(); applyThemeAndSize(); renderBody(); };
            bodyEl.querySelector("#st-cfg-pmode").onchange = (e) => { userSettings.personaMode = e.target.value; saveSettings(); renderBody(); };
            bodyEl.querySelector("#st-cfg-diff").onchange = (e) => { userSettings.difficultyMode = e.target.value; saveSettings(); latestStatus = getFallbackData(); renderBody(); };
            bodyEl.querySelector("#st-cfg-font").oninput = (e) => { userSettings.fontScale = parseInt(e.target.value, 10); saveSettings(); applyThemeAndSize(); };
            bodyEl.querySelector("#st-cfg-switch-target").onclick = () => promptSwitchTargetCharacter();
            bodyEl.querySelector("#st-cfg-toggle-xray").onclick = () => { userSettings.showXrayOnHome = !userSettings.showXrayOnHome; saveSettings(); renderBody(); };
            bodyEl.querySelector("#st-cfg-toggle-compact").onclick = () => { userSettings.compactCards = !userSettings.compactCards; saveSettings(); renderBody(); };
            bodyEl.querySelector("#st-cfg-toggle-sound").onclick = () => { userSettings.soundEnabled = !userSettings.soundEnabled; saveSettings(); renderBody(); };
            bodyEl.querySelector("#st-cfg-toggle-dock").onclick = () => { userSettings.autoDockEdge = !userSettings.autoDockEdge; saveSettings(); applyEdgeDockStyle(document.getElementById("st-v5-toggle")); renderBody(); };
            bodyEl.querySelector("#st-cfg-toggle-dirchat").onclick = () => { userSettings.directorSendToChat = !userSettings.directorSendToChat; saveSettings(); renderBody(); };

            const autoDnaBtn = bodyEl.querySelector("#st-cfg-dna-auto-btn");
            if (autoDnaBtn) {
                autoDnaBtn.onclick = async () => {
                    const tags = await aiLockAppearanceByChinese("", true);
                    const inp = bodyEl.querySelector("#st-cfg-dna-inp");
                    if (inp) inp.value = tags;
                };
            }
            bodyEl.querySelector("#st-cfg-dna-btn").onclick = async () => {
                const val = bodyEl.querySelector("#st-cfg-dna-inp").value.trim();
                const tags = await aiLockAppearanceByChinese(val, false);
                bodyEl.querySelector("#st-cfg-dna-inp").value = tags;
            };
            const zhjBackendSel = bodyEl.querySelector("#st-cfg-zhj-backend");
            if (zhjBackendSel) {
                zhjBackendSel.onchange = (e) => {
                    userSettings.zhjBackendMode = e.target.value;
                    saveSettings();
                    showToast("✅ 已切换智绘姬生图后端格式！", "success");
                };
            }
            const recZhjBtn = bodyEl.querySelector("#st-cfg-record-zhj-btn");
            if (recZhjBtn) {
                recZhjBtn.onclick = (e) => window.__stRecordZhjButton && window.__stRecordZhjButton(e.target);
            }
            bodyEl.querySelector("#st-cfg-autogen-mode").onchange = (e) => {
                const m = e.target.value;
                userSettings.autoGenEveryChange = (m === "every");
                userSettings.autoGenOnMajorChange = (m === "major" || m === "every");
                saveSettings();
                showToast("✅ 已更新自动生图触发模式！", "success");
            };
            const zipBtn = bodyEl.querySelector("#st-cfg-zip-up"), zipInp = bodyEl.querySelector("#st-cfg-zip-file");
            zipBtn.onclick = () => zipInp.click();
            zipInp.onchange = async (e) => {
                const n = await importFilesOrZipToDB(e.target.files);
                showToast(`✅ 成功导入 ${n} 张图片并自动识别归入永久图池！`, "success");
                latestStatus = getFallbackData(); renderBody();
            };
            bodyEl.querySelector("#st-cfg-clear-protag-img").onclick = () => clearCurrentProtagImages();

            (function mountPoolManagerInSettings() {
                const clearBtn = bodyEl.querySelector("#st-cfg-clear-protag-img");
                const parentCard = clearBtn ? clearBtn.closest("div[style*='border-radius:11px']") : null;
                if (!parentCard) return;

                userSettings.reusableImgPool = Array.isArray(userSettings.reusableImgPool) ? userSettings.reusableImgPool : [];
                const pool = userSettings.reusableImgPool;
                const isRandOn = (userSettings.poolRandomEnabled !== false);

                const mgrDiv = document.createElement("div");
                mgrDiv.style.cssText = "margin-top:10px;padding-top:10px;border-top:1px dashed rgba(103,232,249,0.4);display:flex;flex-direction:column;gap:8px;";
                mgrDiv.innerHTML = `
                    <div style="background:rgba(0,0,0,0.45);border-left:3px solid #67e8f9;padding:7px 10px;border-radius:6px;font-size:11px;line-height:1.6;color:#e2e8f0;">
                        <div><b style="color:#fde047;">📁 默认初始图包物理路径</b>：<code style="color:#67e8f9;">${PLUGIN_BASE_PATH}/images/</code> （如 <code style="color:#a6e3a1;">小穴实况_1.webp ~ _6.webp</code>）</div>
                        <div><b style="color:#fde047;">💾 永久动态生图池数据库</b>：浏览器本地 <code style="color:#f472b6;">IndexedDB (${IDB_NAME})</code>，已存 <b style="color:#a6e3a1;">${pool.length}</b> 张跨档复用生图（重装插件或新建聊天均永久保留！）</div>
                        <div style="color:#fbcfe8;font-size:10.5px;">💡 <b>四大层级智能复用</b>：①六孔/受孕/局部肉改在达标对应阶位时全角色通用；②无头局部穿搭在18组款式无冲突且达标阶位时通用；③露脸/全身图在外貌DNA一致且达标阶位时自动调用！</div>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                        <label style="display:flex;align-items:center;gap:5px;font-size:11.5px;color:#fde047;font-weight:bold;cursor:pointer;">
                            <input type="checkbox" id="st-cfg-pool-rand-chk" ${isRandOn ? "checked" : ""}>
                            <span>🎲 启用「等阶达标后：永久图池生图 + 初始底图」随机多样性混播</span>
                        </label>
                        <div style="display:flex;gap:5px;">
                            <button type="button" id="st-cfg-sync-all-to-pool" class="st-pill-btn" style="color:#67e8f9;border-color:#67e8f9;">📥 将现有相册/缓存图全部收入永久图池</button>
                            <button type="button" id="st-cfg-open-pool-mgr" class="st-pill-btn" style="background:linear-gradient(135deg,#06b6d4,#3b82f6);color:#fff;border:none;">🗂️ 打开图池修改/删除管理器 (${pool.length}张)</button>
                        </div>
                    </div>
                `;
                parentCard.appendChild(mgrDiv);

                mgrDiv.querySelector("#st-cfg-pool-rand-chk").onchange = (e) => {
                    userSettings.poolRandomEnabled = e.target.checked;
                    saveSettings();
                    latestStatus = getFallbackData();
                    showToast(userSettings.poolRandomEnabled ? "🎲 已开启同阶位【生图+初始图】随机多样性调用！" : "🔒 已关闭随机混播，固定优先显示最新生图", "info");
                };

                mgrDiv.querySelector("#st-cfg-sync-all-to-pool").onclick = async () => {
                    let addCnt = 0;
                    const uName = detectProtagonistName(curVars) || "角色";
                    const curChatPrefix = normalizeImgKey(`${getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-32)}_${uName}_`);
                    if (!latestStatus) latestStatus = getFallbackData();

                    const curStageMap = {};
                    (latestStatus.categories || []).forEach(cat => {
                        (cat.items || []).forEach(it => {
                            if (!it.editKey) return;
                            curStageMap[it.editKey] = getItemRealStageNum(it, curVars);
                        });
                    });

                    const allGal = [...(curVars.专属相册 || []), ...(userSettings.favoriteGallery || [])];
                    for (const g of allGal) {
                        if (!g || !g.editKey) continue;
                        let realSrc = queryImportedImage(g.dbKey) || queryImportedImage(g.src) || "";
                        if (!realSrc && (g.dbKey || g.src)) {
                            realSrc = await fetchImageAsyncFromDB(g.dbKey || g.src);
                        }
                        if (!realSrc) realSrc = g.src || "";
                        if (realSrc && (realSrc.startsWith("data:") || realSrc.startsWith("/"))) {
                            const stg = (Number(g.stageIdx) > 1) ? Number(g.stageIdx) : (safeNum(g.corr) >= 20 ? (tier6(safeNum(g.corr), false) + 1) : (curStageMap[g.editKey] || 3));
                            const beforeLen = userSettings.reusableImgPool.length;
                            await registerImageToReusablePool(g.editKey, stg, realSrc, g.charName || uName, { corr: g.corr, forceDirty: stg > 1 });
                            if (userSettings.reusableImgPool.length > beforeLen) addCnt++;
                        }
                    }
                    for (const [dbKey, dUrl] of importedImgCache.entries()) {
                        if (!dUrl || isProtectedOriginalDefaultKey(dbKey) || dbKey.startsWith("pool_")) continue;
                        for (const pk of HAS_ORIGINAL_DEFAULT_IMG) {
                            const pkLow = pk.toLowerCase();
                            if (dbKey.includes(`_${pkLow}_`) || (dbKey.endsWith(`_${pkLow}`) && dbKey !== pkLow)) {
                                const m = dbKey.match(/_([1-6])$/);
                                const isFromCurChat = dbKey.startsWith(curChatPrefix);
                                let stg = m ? parseInt(m[1], 10) : (isFromCurChat ? (curStageMap[pk] || 3) : 4);
                                if (!isFromCurChat && stg === 1) stg = 3;
                                const beforeLen = userSettings.reusableImgPool.length;
                                await registerImageToReusablePool(pk, stg, dUrl, uName, { forceDirty: stg > 1 });
                                if (userSettings.reusableImgPool.length > beforeLen) addCnt++;
                                break;
                            }
                        }
                    }
                    saveSettings();
                    renderSettingsView(bodyEl);
                    showToast(`📥 成功将 ${addCnt} 张生图按安全阶位录入【永久动态复用图池】！`, "success", 3000);
                };

                mgrDiv.querySelector("#st-cfg-open-pool-mgr").onclick = () => openReusablePoolManagerModal();

                const diskBtn = document.createElement("button");
                diskBtn.type = "button";
                diskBtn.className = "st-pill-btn";
                diskBtn.style.cssText = "background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;margin-top:4px;";
                diskBtn.textContent = "💾 一键将图池图片写入酒馆本地物理文件夹 (释放浏览器内存)";
                diskBtn.onclick = async () => {
                    const poolList = userSettings.reusableImgPool || [];
                    if (!poolList.length) {
                        showToast("⚠️ 当前图池为空，请先点「📥 将现有相册/缓存图全部收入永久图池」！", "warn");
                        return;
                    }
                    diskBtn.disabled = true;
                    let savedDiskCnt = 0;
                    for (let i = 0; i < poolList.length; i++) {
                        const p = poolList[i];
                        if (!p || (p.diskPath && p.diskPath.startsWith("/"))) continue;
                        let rawSrc = queryImportedImage(p.dbKey) || "";
                        if (!rawSrc && p.dbKey) rawSrc = await fetchImageAsyncFromDB(p.dbKey);
                        if (!rawSrc) rawSrc = p.dbKey || "";
                        if (rawSrc && rawSrc.startsWith("data:")) {
                            diskBtn.textContent = `⏳ 正在写入本地文件夹 (${i + 1}/${poolList.length})...`;
                            const fName = `pool_${p.editKey}_${p.stageNum || 1}_${Date.now()}_${i}`;
                            const diskUrl = await saveDataUrlToLocalDiskFolder(rawSrc, fName);
                            if (diskUrl) {
                                const oldNormKey = normalizeImgKey(p.dbKey);
                                try {
                                    const db = await openImageDB();
                                    const tx = db.transaction(IDB_STORE, "readwrite");
                                    if (oldNormKey) {
                                        tx.objectStore(IDB_STORE).put(diskUrl, oldNormKey);
                                        importedImgCache.set(oldNormKey, diskUrl);
                                    }
                                } catch (e) {}
                                p.diskPath = diskUrl;
                                p.dbKey = diskUrl;
                                savedDiskCnt++;
                            }
                        }
                    }
                    saveSettings();
                    diskBtn.disabled = false;
                    renderSettingsView(bodyEl);
                    if (savedDiskCnt > 0) {
                        showToast(`🎉 成功将 ${savedDiskCnt} 张图片直接写入酒馆本地文件夹：/user/images/status_bar_pool/ ！浏览器内存已大幅释放！`, "success", 4200);
                    } else {
                        showToast("ℹ️ 所有图池图片均已在本地文件夹中，或当前环境不支持写盘API。", "info", 3000);
                    }
                };
                mgrDiv.appendChild(diskBtn);
            })();

            bodyEl.querySelectorAll(".st-patch-card-item").forEach(cardEl => {
                cardEl.onclick = () => {
                    const idx = parseInt(cardEl.getAttribute("data-idx"), 10);
                    if (expandedPatchIdxSet.has(idx)) expandedPatchIdxSet.delete(idx);
                    else expandedPatchIdxSet.add(idx);
                    renderBody();
                };
            });

            bodyEl.querySelectorAll(".st-patch-info-btn").forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    const p = userSettings.installedPatches?.[idx];
                    if (!p) return;
                    const info = extractPatchInfo(p);
                    showTagDetailPopover(
                        `🧩 ${p.name || ('扩展补丁 #' + (idx + 1))}`,
                        p.disabled ? "⏸️ 已停用" : "🟢 运行中",
                        `挂载模块：${info.badge}`,
                        info.fullDesc,
                        "直接点击该补丁卡片即可在它下方展开它的专属功能控制按钮！"
                    );
                };
            });

            bodyEl.querySelectorAll(".st-patch-edit-btn").forEach(btn => {
                btn.onclick = () => {
                    editingPatchIdx = parseInt(btn.getAttribute("data-idx"), 10);
                    renderBody();
                    const formEl = document.getElementById("st-patch-editor-form");
                    if (formEl) formEl.scrollIntoView({ behavior: "smooth", block: "center" });
                    showToast("✏️ 已载入补丁信息，可在下方修改名称、介绍或代码！", "info", 2400);
                };
            });

            const cancelEditBtn = bodyEl.querySelector("#st-cfg-cancel-edit-patch");
            if (cancelEditBtn) cancelEditBtn.onclick = () => { editingPatchIdx = null; renderBody(); };

            bodyEl.querySelectorAll(".st-patch-toggle-chk").forEach(chk => {
                chk.onchange = () => {
                    const idx = parseInt(chk.getAttribute("data-idx"), 10);
                    if (userSettings.installedPatches?.[idx]) {
                        userSettings.installedPatches[idx].disabled = !chk.checked;
                        saveSettings(); executeStoredPatches(); renderBody();
                    }
                };
            });
            bodyEl.querySelectorAll(".st-patch-del-btn").forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.getAttribute("data-idx"), 10);
                    if (editingPatchIdx === idx) editingPatchIdx = null;
                    expandedPatchIdxSet.delete(idx);
                    userSettings.installedPatches.splice(idx, 1);
                    saveSettings(); executeStoredPatches(); renderBody();
                    showToast("🗑️ 已卸载该扩展补丁", "info");
                };
            });
            const clrPatchesBtn = bodyEl.querySelector("#st-cfg-clear-patches");
            if (clrPatchesBtn) {
                clrPatchesBtn.onclick = () => {
                    if (!confirm("确定要清空全部已安装的扩展补丁吗？")) return;
                    editingPatchIdx = null;
                    expandedPatchIdxSet.clear();
                    userSettings.installedPatches = [];
                    saveSettings(); executeStoredPatches(); renderBody();
                };
            }
            bodyEl.querySelector("#st-cfg-install-patch").onclick = () => {
                const code = bodyEl.querySelector("#st-cfg-patch-code").value.trim();
                if (!code) { showToast("⚠️ 请先粘贴补丁 JS 代码！", "warn"); return; }
                const name = bodyEl.querySelector("#st-cfg-patch-name").value.trim() || (`扩展补丁 #${(userSettings.installedPatches?.length || 0) + 1}`);
                const desc = bodyEl.querySelector("#st-cfg-patch-desc").value.trim();
                userSettings.installedPatches = userSettings.installedPatches || [];

                if (editingPatchIdx !== null && userSettings.installedPatches[editingPatchIdx]) {
                    userSettings.installedPatches[editingPatchIdx].name = name;
                    userSettings.installedPatches[editingPatchIdx].desc = desc;
                    userSettings.installedPatches[editingPatchIdx].code = code;
                    expandedPatchIdxSet.add(editingPatchIdx);
                    editingPatchIdx = null;
                    saveSettings(); executeStoredPatches(); renderBody();
                    showToast(`💾 补丁【${name}】修改已保存并展开！`, "success");
                } else {
                    const newIdx = userSettings.installedPatches.length;
                    userSettings.installedPatches.push({ name, desc, code, disabled: false, ts: Date.now() });
                    expandedPatchIdxSet.add(newIdx);
                    saveSettings(); executeStoredPatches(); renderBody();
                    showToast(`✅ 补丁【${name}】安装成功并已在下方展开功能面板！`, "success");
                }
            };

            const urlInp = bodyEl.querySelector("#st-api-url"), keyInp = bodyEl.querySelector("#st-api-key"), modInp = bodyEl.querySelector("#st-api-mod"), modSel = bodyEl.querySelector("#st-api-model-sel"), autoApiChk = bodyEl.querySelector("#st-api-auto-chk");
            if (autoApiChk) autoApiChk.onchange = () => { userSettings.autoCallApiOnNewMsg = autoApiChk.checked; saveSettings(); };
            bodyEl.querySelector("#st-api-fetch-models").onclick = (e) => fetchModelList(e.target, modSel, urlInp);
            modSel.onchange = () => { modInp.value = modSel.value; };
            bodyEl.querySelector("#st-api-save-btn").onclick = () => {
                userSettings.apiUrl = urlInp.value.trim();
                userSettings.apiKey = keyInp.value.trim();
                userSettings.apiModel = modInp.value.trim();
                if (autoApiChk) userSettings.autoCallApiOnNewMsg = autoApiChk.checked;
                saveSettings();
                showToast("💾 已保存副 API 配置！", "success");
            };
            bodyEl.querySelector("#st-api-redraw-now-btn").onclick = (e) => {
                userSettings.apiUrl = urlInp.value.trim();
                userSettings.apiKey = keyInp.value.trim();
                userSettings.apiModel = modInp.value.trim();
                saveSettings();
                triggerSubApiUpdate(e.target);
            };

            bodyEl.querySelector("#st-cfg-export-json").onclick = () => {
                const blob = new Blob([JSON.stringify(curVars, null, 2)], { type: "application/json" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = `status_1.0_${u}_${Date.now()}.json`;
                a.click();
            };
            bodyEl.querySelector("#st-cfg-import-json").onclick = () => {
                let fileInp = document.getElementById("st-cfg-import-json-file");
                if (!fileInp) {
                    fileInp = document.createElement("input");
                    fileInp.id = "st-cfg-import-json-file";
                    fileInp.type = "file";
                    fileInp.accept = ".json,application/json";
                    fileInp.style.display = "none";
                    document.body.appendChild(fileInp);
                }
                fileInp.onchange = async (ev) => {
                    const f = ev.target.files?.[0];
                    if (!f) return;
                    try {
                        const raw = await f.text();
                        const parsed = repairAndParseJson(raw);
                        if (!parsed) throw new Error("JSON 格式无效");
                        pushUndoSnapshot(curVars);
                        curVars = normalizeVarsStructure({ ...getInitialVars(), ...parsed });
                        _organDevCache = { sig: "", res: null };
                        _appearMemoCache = { sig: "", res: null };
                        saveChatCache(curVars);
                        latestStatus = getFallbackData();
                        isSettingsOpen = false;
                        renderBody();
                        showToast("✅ 状态存档文件导入成功！", "success");
                    } catch (err) {
                        showToast("❌ 状态存档导入失败：" + err.message, "error");
                    }
                    fileInp.value = "";
                };
                fileInp.click();
            };
            bodyEl.querySelector("#st-cfg-reset-vars").onclick = async () => {
                if (!confirm(`确定要将【${u}】的所有状态数值与本局动态配图重置为 100% 清白初始状态吗？（注：永久复用图池与收藏夹不受影响）`)) return;
                viewingHistoryFloor = null;
                pushUndoSnapshot(curVars);
                const prefix = normalizeImgKey(`${getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-32)}_${u}_`);
                try {
                    const db = await openImageDB();
                    const tx = db.transaction(IDB_STORE, "readwrite"), store = tx.objectStore(IDB_STORE);
                    const allKnownKeys = new Set([...importedImgCache.keys(), ...dbKeyIndexSet]);
                    for (const k of allKnownKeys) {
                        if (k.startsWith(prefix)) {
                            store.delete(k);
                            importedImgCache.delete(k);
                            dbKeyIndexSet.delete(k);
                        }
                    }
                } catch (e) {}
                Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
                curVars = getInitialVars();
                curVars.上次清洗楼层 = safeCtx()?.chat?.length || 0;
                userSettings.edgingLockActive = false;
                userSettings.objectificationId = "free";
                userSettings.parasiteState = { type: "无寄生", lv: 0, eggCount: 0 };
                userSettings.clothDurability = 100;
                userSettings.hypnoTriggers = [];
                saveSettings();
                saveChatCache(curVars); latestStatus = getFallbackData(); isSettingsOpen = false; renderBody();
                showToast("🌸 已将数值、穿搭与本局配图全部重置为 100% 初始清白态！", "success");
            };
            bodyEl.querySelector("#st-cfg-exit-plugin").onclick = () => {
                setPluginEnabledState(false);
            };

            // 💎 设置中心四大板块高定美颜与点击折叠手风琴化（放在 mountPoolManagerInSettings 之后执行，确保图池管理区也完美受控折叠！）
            userSettings.collapsedCfgSections = userSettings.collapsedCfgSections || {};
            Array.from(bodyEl.querySelectorAll("div[style*='border-radius:11px']")).forEach((secDiv, sIdx) => {
                secDiv.classList.add("st-cfg-section");
                const headerEl = secDiv.firstElementChild;
                if (!headerEl) return;
                headerEl.style.cursor = "pointer";
                headerEl.style.userSelect = "none";
                headerEl.title = "点击折叠 / 展开此设置板块";
                const secKey = "sec_" + sIdx;
                const toggleHint = document.createElement("span");
                toggleHint.style.cssText = "font-size:10px;color:#fde047;background:rgba(253,224,71,0.14);border:1px solid rgba(253,224,71,0.35);padding:1px 7px;border-radius:99px;margin-left:auto;flex-shrink:0;";
                const applyCollapseState = () => {
                    const isCol = Boolean(userSettings.collapsedCfgSections[secKey]);
                    toggleHint.textContent = isCol ? "🔽 展开" : "🔼 收起";
                    Array.from(secDiv.children).forEach((ch, cIdx) => {
                        if (cIdx > 0) ch.style.display = isCol ? "none" : "";
                    });
                    headerEl.style.marginBottom = isCol ? "0px" : "8px";
                };
                if (headerEl.style.display !== "flex") {
                    headerEl.style.display = "flex";
                    headerEl.style.justifyContent = "space-between";
                    headerEl.style.alignItems = "center";
                }
                headerEl.appendChild(toggleHint);
                applyCollapseState();
                headerEl.onclick = (ev) => {
                    if (ev.target.closest("input, label, button, select")) return;
                    userSettings.collapsedCfgSections[secKey] = !userSettings.collapsedCfgSections[secKey];
                    saveSettings();
                    applyCollapseState();
                };
            });
        }

        function setPluginEnabledState(enableFlag) {
            userSettings.enabled = Boolean(enableFlag);
            saveSettings();
            const root = document.getElementById("st-v5-root");
            const panel = document.getElementById("st-v5-panel");
            const modal = document.getElementById("st-v5-modal");
            const pop = document.getElementById("st-tag-popover");
            const toastBox = document.getElementById("st-v10-toast");
            const extChk = document.getElementById("st-ext-menu-enable-chk");
            if (extChk) extChk.checked = userSettings.enabled;

            if (!userSettings.enabled) {
                isPanelOpen = false;
                if (panel) panel.style.display = "none";
                if (root) root.style.display = "none";
                if (modal) modal.style.display = "none";
                if (pop) pop.style.display = "none";
                if (toastBox) toastBox.style.display = "none";
            } else {
                if (root) root.style.display = "block";
                applyThemeAndSize();
                syncFromLatestChat(null);
                showToast("💗 状态栏 1.0 已重新开启！", "success", 2200);
            }
        }

        function mountExtensionMenuSwitch() {
            if (document.getElementById("st-ext-settings-drawer")) return;
            const container = document.getElementById("extensions_settings") || document.getElementById("extensions_settings2");
            if (!container) { setTimeout(mountExtensionMenuSwitch, 1500); return; }
            const wrap = document.createElement("div");
            wrap.id = "st-ext-settings-drawer";
            wrap.className = "inline-drawer";
            wrap.innerHTML = `
                <div class="inline-drawer-toggle inline-drawer-header">
                    <b>📊 状态栏 1.0 (全息内窥终极版)</b>
                    <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
                </div>
                <div class="inline-drawer-content" style="padding:8px 10px;display:flex;flex-direction:column;gap:8px;">
                    <label class="checkbox_label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                        <input id="st-ext-menu-enable-chk" type="checkbox" ${userSettings.enabled ? "checked" : ""}>
                        <span>🟢 启用状态栏 1.0（关闭后完全退出，停止一切界面显示、提示与后台更新）</span>
                    </label>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button id="st-ext-menu-open-btn" class="menu_button" type="button" style="width:auto;padding:4px 12px;">💗 立即开启并呼出状态栏</button>
                        <button id="st-ext-menu-reset-pos-btn" class="menu_button" type="button" style="width:auto;padding:4px 12px;">🎯 找回悬浮球位置</button>
                    </div>
                </div>
            `;
            container.appendChild(wrap);
            const chk = wrap.querySelector("#st-ext-menu-enable-chk");
            chk.onchange = () => setPluginEnabledState(chk.checked);
            wrap.querySelector("#st-ext-menu-open-btn").onclick = () => {
                if (!userSettings.enabled) setPluginEnabledState(true);
                const panel = document.getElementById("st-v5-panel");
                isPanelOpen = true;
                if (panel) panel.style.display = "flex";
                syncFromLatestChat(viewingHistoryFloor);
            };
            wrap.querySelector("#st-ext-menu-reset-pos-btn").onclick = () => {
                if (!userSettings.enabled) setPluginEnabledState(true);
                userSettings.btnX = Math.max(12, window.innerWidth - 68);
                userSettings.btnY = Math.max(80, Math.round(window.innerHeight * 0.25));
                saveSettings();
                const tb = document.getElementById("st-v5-toggle");
                if (tb) { tb.style.left = userSettings.btnX + "px"; tb.style.top = userSettings.btnY + "px"; tb.style.transform = "translateX(0px)"; tb.style.opacity = "1"; }
                showToast("🎯 悬浮球已复位到屏幕右侧！", "success");
            };
        }

        let isDirectorOpen = false;

        function renderBody() {
            const bodyEl = document.getElementById("st-v5-body"), tabsEl = document.getElementById("st-v5-tabs"), titleEl = document.getElementById("st-v5-title");
            if (!bodyEl || !tabsEl) return;
            if (!latestStatus) latestStatus = getFallbackData();
            const tc = THEMES[userSettings.theme] || THEMES["魅魔粉"], u = detectProtagonistName(curVars);

            if (titleEl) titleEl.innerHTML = `✨ 状态栏 1.0 · <span style="color:#fde047;">${u}</span> <span style="font-size:11px;color:${tc.sub};font-weight:normal;">(${latestStatus.floorId})</span>`;

            if (isSettingsOpen) {
                tabsEl.style.display = "none";
                renderSettingsView(bodyEl);
                return;
            }
            tabsEl.style.display = "flex";

            const cats = latestStatus.categories || [];
            if (!activeCat || !cats.some(c => c.title === activeCat)) activeCat = cats[0]?.title || "档案与风评";

            tabsEl.innerHTML = cats.map(c => {
                const act = (c.title === activeCat);
                return `<button type="button" class="st-tab-btn" data-cat="${c.title}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 4px;border-radius:10px;border:${act ? '1.5px solid ' + tc.prim : '1px solid transparent'};background:${act ? tc.hi : 'transparent'};color:${act ? '#fff' : tc.sub};cursor:pointer;font-size:11px;font-weight:${act ? 'bold' : 'normal'};transition:all 0.15s ease;"><span style="font-size:16px;">${c.icon}</span><span>${SHORT_NAMES[c.title] || c.title.slice(0, 2)}</span></button>`;
            }).join("");
            tabsEl.querySelectorAll(".st-tab-btn").forEach(b => {
                b.onclick = () => { activeCat = b.getAttribute("data-cat"); renderBody(); };
            });

            const dev = computeAllOrganDevelopments(curVars), caps = calcHoleCapacities(curVars), sp = curVars.体内精液存量 || {}, c = curVars.计数 || {}, mark = curVars.痕迹与标记 || {};
            const totalMl = safeNum(sp.口内毫升) + safeNum(sp.小穴毫升) + safeNum(sp.子宫毫升) + safeNum(sp.屁眼毫升);
            const buffs = computeActiveBuffs(curVars, dev);

            const painLv = Math.min(3, Math.floor((safeNum(mark.鞭痕与掌印) + safeNum(c.交易?.轮奸群交) * 2) / 4));
            const pleasLv = Math.min(3, Math.floor((safeNum(c.高潮?.总数) + safeNum(c.失控?.喷潮) * 2) / 5));
            const shameLv = Math.min(3, Math.floor((100 - safeNum(curVars.精神与心理?.羞耻度, 100)) / 30));
            const obeyLv = Math.min(3, Math.floor(safeNum(curVars.精神与心理?.服从度) / 30));
            const lewdLv = Math.min(3, Math.floor(safeNum(curVars.核心数值?.淫乱恶堕) / 30));
            const exposeRisk = Math.min(100, Math.round((totalMl > 0 ? 35 : 0) + ((userSettings.clothDurability || 100) < 60 ? 35 : 0) + (dev.vagObj.val >= 60 ? 30 : 0)));

            const asmrQuote = generateLiveASMRQuote(curVars, u);
            const curCatObj = cats.find(x => x.title === activeCat) || cats[0];
            const showXrayHere = userSettings.showXrayOnHome && (activeCat === "档案与风评");

            const wardrobeBarHtml = (activeCat === "全身穿搭") ? `
                <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;padding:6px 8px;background:rgba(244,114,182,0.12);border:1px dashed rgba(244,114,182,0.45);border-radius:10px;align-items:center;">
                    <span style="font-size:10.5px;color:#fde047;font-weight:bold;">👗 一键换装:</span>
                    ${WARDROBE_PRESETS.map((wp, idx) => `<button type="button" class="st-wardrobe-preset-btn st-pill-btn" data-widx="${idx}" style="padding:2px 8px;font-size:10.5px;">${wp.name}</button>`).join("")}
                </div>
            ` : "";

            const hypnoAndEdgingBarHtml = (activeCat === "恶堕与脑改") ? `
                <div style="margin-bottom:8px;padding:7px 9px;background:rgba(168,85,247,0.12);border:1px dashed rgba(192,132,252,0.45);border-radius:10px;display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
                        <span style="font-size:11px;color:#fde047;font-weight:bold;">🔔 催眠条件反射钢印 & 🔒 寸止地狱锁</span>
                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                            <button type="button" id="st-edging-lock-btn" class="st-pill-btn" style="padding:2px 8px;font-size:10.5px;background:${userSettings.edgingLockActive ? 'linear-gradient(135deg,#f59e0b,#e11d48)' : 'rgba(255,255,255,0.1)'};color:${userSettings.edgingLockActive ? '#fff' : '#fde047'};border-color:#fde047;">${userSettings.edgingLockActive ? "🔒 寸止锁开启中(卡99%)" : "🔓 开启寸止锁"}</button>
                            ${userSettings.edgingLockActive ? `<button type="button" id="st-edging-burst-btn" class="st-pill-btn" style="padding:2px 8px;font-size:10.5px;background:linear-gradient(135deg,#ec4899,#7e22ce);color:#fff;border:none;">💥 引爆连环绝顶</button>` : ""}
                            <button type="button" id="st-hypno-add-btn" class="st-pill-btn" style="padding:2px 7px;font-size:10px;">➕ 刻入新钢印</button>
                        </div>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        ${HYPNO_PRESET_LIBRARY.map((ht, idx) => {
                            const active = (userSettings.hypnoTriggers || []).includes(ht);
                            return `<button type="button" class="st-hypno-preset-pill st-pill-btn" data-hidx="${idx}" style="padding:2px 7px;font-size:10px;background:${active ? 'rgba(236,72,153,0.35)' : 'rgba(0,0,0,0.4)'};border-color:${active ? '#f472b6' : 'rgba(255,255,255,0.15)'};color:${active ? '#fff' : '#cbd5e1'};">${active ? "✅ " : ""}${ht.split("：")[0]}</button>`;
                        }).join("")}
                    </div>
                </div>
            ` : "";

            const bodyModStampBarHtml = (activeCat === "肉改与道具") ? `
                <div style="margin-bottom:8px;padding:7px 9px;background:rgba(225,29,72,0.12);border:1px dashed rgba(251,113,133,0.45);border-radius:10px;display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:11px;color:#fde047;font-weight:bold;">🪑 物化形态阶级:</span>
                        <select id="st-obj-tier-sel" style="background:#111;color:#fbcfe8;border:1px solid #f472b6;border-radius:6px;padding:2px 6px;font-size:11px;font-weight:bold;">
                            ${OBJECTIFICATION_TIERS.map(t => `<option value="${t.id}" ${userSettings.objectificationId === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
                        </select>
                        <button type="button" id="st-custom-graffiti-btn" class="st-pill-btn" style="padding:2px 7px;font-size:10px;margin-left:auto;">✍️ 自定义涂鸦</button>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <span style="font-size:10px;color:#fda4af;">✍️ 盖羞辱印章:</span>
                        ${BODY_WRITING_STAMPS.map((st, idx) => `<button type="button" class="st-stamp-pill st-pill-btn" data-sidx="${idx}" style="padding:1.5px 6px;font-size:10px;">${st}</button>`).join("")}
                    </div>
                </div>
            ` : "";

            const parasiteBarHtml = (activeCat === "苗床与受孕") ? `
                <div style="margin-bottom:8px;padding:7px 9px;background:rgba(192,132,252,0.12);border:1px dashed rgba(216,180,254,0.45);border-radius:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                        <span style="font-size:11px;color:#fde047;font-weight:bold;">🐙 异种寄生舱:</span>
                        <select id="st-para-type-sel" style="background:#111;color:#e9d5ff;border:1px solid #c084fc;border-radius:6px;padding:2px 6px;font-size:11px;">
                            ${PARASITE_TYPES.map(p => `<option value="${p.type}" ${userSettings.parasiteState?.type === p.type ? "selected" : ""}>${p.icon} ${p.type}</option>`).join("")}
                        </select>
                    </div>
                    <div style="display:flex;gap:4px;align-items:center;">
                        <button type="button" id="st-para-breed-btn" class="st-pill-btn" style="padding:2px 8px;font-size:10.5px;color:#f0abfc;">🥚 催熟产卵(+3颗)</button>
                        <button type="button" id="st-para-expel-btn" class="st-pill-btn" style="padding:2px 8px;font-size:10.5px;color:#fde047;">💦 挤压排卵高潮</button>
                    </div>
                </div>
            ` : "";

            const curDnaSummary = curVars.档案?.当前提取形象摘要 || summarizeDnaTagsToChinese(getLockedAppearanceTags(u, curVars));
            const historyBannerHtml = viewingHistoryFloor !== null ? `
                <div style="margin-bottom:8px;background:linear-gradient(90deg,rgba(245,158,11,0.32),rgba(225,29,72,0.32));border:1.5px solid #fde047;border-radius:10px;padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;box-shadow:0 0 14px rgba(245,158,11,0.4);">
                    <span style="font-size:11.5px;color:#fef08a;font-weight:bold;">🕰️ 正在回溯第 #${viewingHistoryFloor} 层历史状态 (只读预览)</span>
                    <button type="button" id="st-banner-back-now" style="background:#fde047;color:#111;border:none;border-radius:6px;padding:2px 9px;font-size:11px;font-weight:bold;cursor:pointer;">⚡ 返回实时层</button>
                </div>` : "";
            bodyEl.innerHTML = `
                ${historyBannerHtml}
                <!-- 👑 顶部角色形态与语音一体化高定胶囊舱 -->
                <div style="margin-bottom:8px;background:linear-gradient(145deg,rgba(32,14,48,0.88),rgba(12,6,22,0.94));border:1px solid rgba(244,114,182,0.42);border-radius:12px;padding:7px 10px;box-shadow:0 6px 18px rgba(0,0,0,0.45);">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:${userSettings.collapseTopHud ? '0px' : '5px'};">
                        <div style="display:flex;align-items:center;gap:5px;min-width:0;flex:1;">
                            <span id="st-top-dna-quick-pill" style="cursor:pointer;font-size:11px;background:rgba(253,224,71,0.16);border:1px solid rgba(253,224,71,0.45);color:#fde047;padding:1px 7px;border-radius:99px;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="点击立即从最新正文刷新提取外貌特征（当前：${curDnaSummary}）">🧬 ${curDnaSummary}</span>
                            <button id="st-top-quick-switch-role" type="button" title="点击快速切换本局监控角色" style="background:rgba(103,232,249,0.16);border:1px solid rgba(103,232,249,0.45);color:#67e8f9;padding:1px 6px;border-radius:99px;font-size:10px;font-weight:bold;cursor:pointer;flex-shrink:0;">🎯切角</button>
                        </div>
                        <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                            ${userSettings.personaMode === "contrast" ? `<button id="st-toggle-contrast-btn" type="button" style="background:#ec4899;color:#fff;border:none;border-radius:6px;padding:1.5px 7px;font-size:10px;font-weight:bold;cursor:pointer;">🎭切表/里</button>` : ""}
                            <button id="st-toggle-top-hud-btn" type="button" title="折叠或展开顶部语音、Buff栏与X-Ray内窥图，留出最大空间看卡片" style="background:rgba(255,255,255,0.1);color:#cbd5e1;border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:1.5px 7px;font-size:10px;cursor:pointer;">${userSettings.collapseTopHud ? "🔽 展开顶栏" : "🔼 精简顶栏"}</button>
                        </div>
                    </div>
                    ${!userSettings.collapseTopHud ? `
                    <div id="st-asmr-voice-bar" title="点击朗读语音心声" style="cursor:pointer;background:linear-gradient(90deg,rgba(244,114,182,0.16),rgba(192,132,252,0.1));border-left:3px solid ${tc.prim};border-radius:6px;padding:5px 8px;display:flex;align-items:center;gap:7px;font-size:11.3px;color:#ffe4e6;">
                        <span style="font-size:14px;">🎧</span>
                        <div style="flex:1;line-height:1.42;font-style:italic;">${asmrQuote}</div>
                    </div>` : ""}
                </div>

                ${(activeCat === "档案与风评" && !userSettings.collapseTopHud) ? `
                <div style="background:rgba(12,6,22,0.62);border:1px solid rgba(255,255,255,0.1);border-radius:11px;padding:6px 9px;margin-bottom:8px;display:flex;flex-direction:column;gap:5px;">
                    <div class="st-buff-strip" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
                        <span style="font-size:9.5px;color:#94a3b8;margin-right:2px;">⚡状态:</span>
                        ${buffs.map((b, idx) => `<span class="st-buff-pill" data-bidx="${idx}" style="background:${b.bg};border:1px solid ${b.border};color:${b.color};padding:1.5px 7px;border-radius:99px;font-size:10px;font-weight:bold;">${b.icon} ${b.name}</span>`).join("")}
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding-top:4px;border-top:1px dashed rgba(255,255,255,0.08);">
                        <span class="st-era-pill" data-k="pain" style="background:rgba(225,29,72,0.22);border:1px solid #fb7185;color:#fecdd3;padding:1px 6px;border-radius:99px;font-size:9.8px;">💮苦痛Lv.${painLv}</span>
                        <span class="st-era-pill" data-k="pleas" style="background:rgba(236,72,153,0.25);border:1px solid #f472b6;color:#fbcfe8;padding:1px 6px;border-radius:99px;font-size:9.8px;">💗快乐Lv.${pleasLv}</span>
                        <span class="st-era-pill" data-k="shame" style="background:rgba(168,85,247,0.25);border:1px solid #c084fc;color:#e9d5ff;padding:1px 6px;border-radius:99px;font-size:9.8px;">😳屈辱Lv.${shameLv}</span>
                        <span class="st-era-pill" data-k="obey" style="background:rgba(234,179,8,0.22);border:1px solid #facc15;color:#fef08a;padding:1px 6px;border-radius:99px;font-size:9.8px;">🙇顺从Lv.${obeyLv}</span>
                        <span class="st-era-pill" data-k="lewd" style="background:rgba(147,51,234,0.28);border:1px solid #e879f9;color:#f5d0fe;padding:1px 6px;border-radius:99px;font-size:9.8px;">🖤淫乱Lv.${lewdLv}</span>
                        <span class="st-era-pill" data-k="expose" style="background:rgba(239,68,68,0.25);border:1px solid #f87171;color:#fca5a5;padding:1px 7px;border-radius:99px;font-size:9.8px;margin-left:auto;font-weight:bold;">👀暴露${exposeRisk}%</span>
                    </div>
                </div>` : ""}

                <!-- 🛠️ 分类标题与多功能工具台一体化条 -->
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;gap:6px;flex-wrap:wrap;background:rgba(0,0,0,0.28);padding:5px 8px;border-radius:10px;border:1px solid rgba(255,255,255,0.07);">
                    <div style="font-size:12.5px;font-weight:bold;color:#fde047;display:flex;align-items:center;gap:4px;">
                        <span>${curCatObj?.icon || "✨"} ${curCatObj?.title || ""}</span>
                        <span style="font-size:10.5px;color:${tc.sub};font-weight:normal;">(${curCatObj?.summary || ""})</span>
                    </div>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" id="st-main-poster-btn" class="st-pill-btn" style="padding:2px 7px;font-size:10px;color:#fbcfe8;">📜鉴定</button>
                        <button type="button" id="st-main-api-redraw" class="st-pill-btn" style="padding:2px 7px;font-size:10px;background:rgba(103,232,249,0.18);border-color:#67e8f9;color:#67e8f9;">🤖重绘</button>
                        <button type="button" id="st-main-batch-gen-all" class="st-pill-btn" style="padding:2px 8px;font-size:10px;background:linear-gradient(135deg,rgba(245,158,11,0.32),rgba(236,72,153,0.32));border-color:#f472b6;color:#fde047;">${isBatchGeneratingAll ? "🛑停止" : "🎨全生图"}</button>
                        <button type="button" id="st-toggle-director" class="st-pill-btn" style="padding:2px 7px;font-size:10px;color:#fde047;">🎮导演${isDirectorOpen ? "▲" : "▼"}</button>
                        <button type="button" id="st-add-custom-btn" class="st-pill-btn" style="padding:2px 7px;font-size:10px;">➕</button>
                    </div>
                </div>

                <div id="st-director-drawer" style="display:${isDirectorOpen ? 'flex' : 'none'};flex-wrap:wrap;gap:5px;background:rgba(0,0,0,0.48);border:1px dashed rgba(251,191,36,0.45);border-radius:10px;padding:7px 9px;margin-bottom:8px;">
                    <button type="button" class="st-dir-act st-pill-btn" data-act="creampie">💦 灌满宫腔(+25ml)</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="orgasm">⚡ 强制绝顶潮吹</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="edging">${userSettings.edgingLockActive ? "💥 解锁引爆寸止" : "🔒 开启寸止锁"}</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="aphrodisiac" style="color:#e879f9;">🧪 喂食强效媚药</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="toy" style="color:#c084fc;">🎛️ 塞入高频跳蛋</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="tattoo" style="color:#f472b6;">🔮 烙印催情淫纹</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="tear">👗 撕裂衣装(-30%)</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="expose">📸 当众露出留影</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="edit_ledger" style="color:#fde047;border-color:#fde047;">🔢 自由改总账/储精</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="clean" style="color:#a6e3a1;">🛁 温水清洗排精</button>
                    <button type="button" class="st-dir-act st-pill-btn" data-act="preview_prompt" style="color:#67e8f9;border-color:#67e8f9;">👁️ 预览AI同步铁律</button>
                </div>

                ${wardrobeBarHtml}
                ${hypnoAndEdgingBarHtml}
                ${bodyModStampBarHtml}
                ${parasiteBarHtml}
                ${(showXrayHere && !userSettings.collapseTopHud) ? buildEnhancedTopXRayCenter(curVars, dev, caps) : ""}

                <div id="st-cards-container" style="display:${userSettings.wideGridCards ? 'grid' : 'flex'};${userSettings.wideGridCards ? 'grid-template-columns:repeat(auto-fill,minmax(235px,1fr));' : 'flex-direction:column;'}gap:8px;"></div>
            `;

            const backNowBannerBtn = bodyEl.querySelector("#st-banner-back-now");
            if (backNowBannerBtn) {
                backNowBannerBtn.onclick = () => syncFromLatestChat(null);
            }
            const topDnaQuickPill = bodyEl.querySelector("#st-top-dna-quick-pill");
            if (topDnaQuickPill) {
                topDnaQuickPill.onclick = () => {
                    _appearMemoCache = { sig: "", res: null };
                    aiLockAppearanceByChinese("", true);
                };
            }
            const topSwitchRoleBtn = bodyEl.querySelector("#st-top-quick-switch-role");
            if (topSwitchRoleBtn) {
                topSwitchRoleBtn.onclick = () => promptSwitchTargetCharacter();
            }
            const topHudToggleBtn = bodyEl.querySelector("#st-toggle-top-hud-btn");
            if (topHudToggleBtn) {
                topHudToggleBtn.onclick = () => {
                    userSettings.collapseTopHud = !userSettings.collapseTopHud;
                    saveSettings();
                    renderBody();
                };
            }
            const contrastToggleBtn = bodyEl.querySelector("#st-toggle-contrast-btn");
            if (contrastToggleBtn) {
                contrastToggleBtn.onclick = () => {
                    userSettings.contrastInnerActive = !userSettings.contrastInnerActive;
                    saveSettings();
                    latestStatus = getFallbackData();
                    renderBody();
                };
            }

            const voiceBar = bodyEl.querySelector("#st-asmr-voice-bar");
            if (voiceBar) {
                voiceBar.onclick = () => {
                    try {
                        if (window.speechSynthesis) {
                            if (window.speechSynthesis.speaking) {
                                window.speechSynthesis.cancel();
                                showToast("🔇 已停止语音朗读", "info", 1500);
                                return;
                            }
                            window.speechSynthesis.cancel();
                            const utter = new SpeechSynthesisUtterance(asmrQuote.replace(/[【】“”"♡💦🥵❤️💧]/g, ""));
                            utter.lang = "zh-CN";
                            const isLoliVoice = /娇小|贫乳|萝莉|petite|loli|small breasts/i.test(curDnaSummary);
                            const isMatureVoice = /爆乳|巨乳|熟女|美女蛇|huge|large/i.test(curDnaSummary);
                            const curCorr = safeNum(curVars.核心数值?.淫乱恶堕, 0);
                            utter.pitch = isLoliVoice ? 1.48 : (isMatureVoice ? 1.02 : 1.25);
                            utter.rate = curCorr >= 60 ? 0.86 : 0.96;
                            window.speechSynthesis.speak(utter);
                            showToast(`🎧 正在以【${isLoliVoice ? "娇嫩萝莉声线" : (isMatureVoice ? "微醺御姐声线" : "清甜少女声线")}】朗读实时心声...`, "info", 2400);
                        }
                    } catch (err) {}
                };
            }

            bodyEl.querySelectorAll(".st-buff-pill").forEach(el => {
                const b = buffs[parseInt(el.getAttribute("data-bidx"), 10)];
                if (b) bindLongPressOrClickTag(el, { title: `${b.icon} ${b.name}`, badge: b.badge, origin: b.origin, effect: b.effect, thought: b.thought });
            });

            const eraMeta = {
                pain:   { title: `💮 苦痛刻印 Lv.${painLv}`, badge: `Lv.${painLv} / 3`, origin: `累计承受鞭痕掌印 ${safeNum(mark.鞭痕与掌印)} 处、粗暴轮奸 ${safeNum(c.交易?.轮奸群交)} 次。`, effect: "痛觉神经与快感中枢交织，受到拍打或粗暴对待时会分泌肾上腺素与润滑液。", thought: "被打过的地方火辣辣地发烫，可是深处却跟着一起缩紧了💦……" },
                pleas:  { title: `💗 快乐刻印 Lv.${pleasLv}`, badge: `Lv.${pleasLv} / 3`, origin: `累计绝顶高潮 ${safeNum(c.高潮?.总数)} 次、潮吹 ${safeNum(c.失控?.喷潮)} 次。`, effect: "大脑皮层已被高浓度多巴胺冲刷重塑，高潮阈值大幅降低，极易连续绝顶。", thought: "只要回想起攀上巅峰时脑子一片空白的感觉，腿心就又开始发麻了😳💦！" },
                shame:  { title: `😳 屈辱刻印 Lv.${shameLv}`, badge: `Lv.${shameLv} / 3`, origin: `羞耻度跌至 ${safeNum(curVars.精神与心理?.羞耻度, 100)}%，累计失禁 ${safeNum(c.失控?.失禁)} 次。`, effect: "在羞耻姿势、失禁或暴露情境下，屈辱感会自动转化为强烈的催情兴奋。", thought: "明明是这么丢人现眼的姿态，为什么身体却反而兴奋得发抖呢🥵💦……" },
                obey:   { title: `🙇 顺从刻印 Lv.${obeyLv}`, badge: `Lv.${obeyLv} / 3`, origin: `当前服从度为 ${safeNum(curVars.精神与心理?.服从度)}%，在支配下逐步妥协。`, effect: "面对命令语气或肢体摆布时，肌肉会产生顺从配合的本能，难以有效反抗。", thought: "身体已经比脑子先一步学会乖乖听话摆好姿势了💦……" },
                lewd:   { title: `🖤 淫乱刻印 Lv.${lewdLv}`, badge: `Lv.${lewdLv} / 3`, origin: `当前淫乱恶堕度为 ${safeNum(curVars.核心数值?.淫乱恶堕)}%，内射 ${safeNum(c.射精?.内射)} 次。`, effect: "空虚时会自动产生索求与发情冲动，在情事中表现得更加主动粘人。", thought: "里面空落落的……好想被滚烫的东西满满地塞住呀🥵💦！" },
                expose: { title: `👀 社会暴露风险雷达 (${exposeRisk}%)`, badge: exposeRisk >= 50 ? "🚨 极易穿帮" : "⚠️ 存在异样", origin: `综合体内蓄精(${totalMl}ml)、衣装完好度(${userSettings.clothDurability || 100}%)与穴口闭合度计算。`, effect: "当暴露风险高于 35% 时，周围人极易从怪异走姿、衣衫湿痕或体味中察觉异样！", thought: "要是现在被人靠近看到我双腿发抖、里面还灌着精液的样子，绝对会彻底社死的😳💦！！" }
            };
            bodyEl.querySelectorAll(".st-era-pill").forEach(pill => {
                const k = pill.getAttribute("data-k");
                if (eraMeta[k]) bindLongPressOrClickTag(pill, eraMeta[k]);
            });

            const edgBtn = bodyEl.querySelector("#st-edging-lock-btn");
            if (edgBtn) {
                edgBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    userSettings.edgingLockActive = !userSettings.edgingLockActive;
                    if (userSettings.edgingLockActive) {
                        curVars.精神与心理.快感累积 = 99;
                        curVars.计数.高潮.寸止 = safeNum(curVars.计数.高潮.寸止) + 1;
                        dispatchDirectorActionToChat(`*${u}被施加了寸止地狱锁，无论受到多么剧烈的玩弄与抽插，快感都死死卡在99%临界点无法高潮，全身痉挛哭喊求饶*`);
                        showToast("🔒 已开启【寸止地狱锁】！快感锁死 99%（下一轮正文将自动实现）！", "warn", 2800);
                    } else {
                        dispatchDirectorActionToChat(`*${u}身上的寸止地狱锁已解除，恢复了正常高潮泄身能力*`);
                        showToast("🔓 已解除寸止锁（下一轮正文将自动实现）！", "info", 2000);
                    }
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                };
            }
            const burstBtn = bodyEl.querySelector("#st-edging-burst-btn");
            if (burstBtn) {
                burstBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    playSynthSound("spurt");
                    userSettings.edgingLockActive = false;
                    const bonus = Math.max(3, Math.min(10, safeNum(curVars.计数?.高潮?.寸止, 1) + 2));
                    curVars.计数.高潮.总数 = safeNum(curVars.计数.高潮.总数) + bonus;
                    curVars.计数.高潮.强制 = safeNum(curVars.计数.高潮.强制) + bonus;
                    curVars.计数.失控.喷潮 = safeNum(curVars.计数.失控.喷潮) + 2;
                    curVars.计数.失控.失禁 = safeNum(curVars.计数.失控.失禁) + 1;
                    curVars.精神与心理.快感累积 = 100;
                    curVars.身体.体力 = Math.max(0, safeNum(curVars.身体.体力, 100) - 35);
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    dispatchDirectorActionToChat(`*解开了${u}积攒已久的寸止禁制，令其当场爆发连续 ${bonus} 次剧烈的强制潮吹绝顶与失禁崩溃*`);
                    showToast(`💥 寸止禁制引爆！【${u}】瞬间爆发 ${bonus} 连发绝顶（下一轮正文将自动实现）！`, "error", 3500);
                };
            }
            bodyEl.querySelectorAll(".st-hypno-preset-pill").forEach(btn => {
                btn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const ht = HYPNO_PRESET_LIBRARY[parseInt(btn.getAttribute("data-hidx"), 10)];
                    if (!ht) return;
                    pushUndoSnapshot(curVars);
                    userSettings.hypnoTriggers = Array.isArray(userSettings.hypnoTriggers) ? userSettings.hypnoTriggers : [];
                    const idx = userSettings.hypnoTriggers.indexOf(ht);
                    if (idx >= 0) {
                        userSettings.hypnoTriggers.splice(idx, 1);
                        dispatchDirectorActionToChat(`*解除了${u}脑海中的催眠钢印「${ht}」*`);
                        showToast(`🔓 已移除催眠钢印（下一轮正文将自动同步）`, "info", 2200);
                    } else {
                        userSettings.hypnoTriggers.push(ht);
                        curVars.精神与心理扩展.催眠深度 = Math.min(100, safeNum(curVars.精神与心理扩展?.催眠深度) + 18);
                        curVars.精神与心理.沦陷度 = Math.min(100, safeNum(curVars.精神与心理?.沦陷度) + 12);
                        dispatchDirectorActionToChat(`*向${u}的潜意识深处刻入了新的绝对催眠钢印：「${ht}」，并在本轮立即触发验证该条件反射反应*`);
                        showToast(`🔔 已刻入催眠钢印（下一轮正文将自动触发实现）！`, "success", 2600);
                    }
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                };
            });
            const addHypnoBtn = bodyEl.querySelector("#st-hypno-add-btn");
            if (addHypnoBtn) {
                addHypnoBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const inp = prompt("🔔 请输入要刻入脑海的【催眠条件反射或常识改写铁律】（格式如：当听到XXX时 -> 身体立刻XXX）：", "");
                    if (!inp || !inp.trim()) return;
                    pushUndoSnapshot(curVars);
                    userSettings.hypnoTriggers = Array.isArray(userSettings.hypnoTriggers) ? userSettings.hypnoTriggers : [];
                    userSettings.hypnoTriggers.push(inp.trim());
                    curVars.精神与心理扩展.催眠深度 = Math.min(100, safeNum(curVars.精神与心理扩展?.催眠深度) + 20);
                    curVars.精神与心理.沦陷度 = Math.min(100, safeNum(curVars.精神与心理?.沦陷度) + 15);
                    dispatchDirectorActionToChat(`*向${u}的脑海刻入了全新催眠常识改写钢印：「${inp.trim()}」，并在本轮正文中立即生效体现*`);
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    showToast("🔔 新催眠条件反射钢印已刻入（下一轮正文将自动实现）！", "success");
                };
            }

            const objTierSel = bodyEl.querySelector("#st-obj-tier-sel");
            if (objTierSel) {
                objTierSel.onchange = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    userSettings.objectificationId = objTierSel.value;
                    const found = OBJECTIFICATION_TIERS.find(t => t.id === objTierSel.value);
                    if (found) {
                        curVars.体内道具与权限.肉体所有权 = found.label;
                        if (objTierSel.value !== "free") {
                            curVars.核心数值.淫乱恶堕 = Math.max(safeNum(curVars.核心数值.淫乱恶堕), 35);
                            curVars.精神与心理.服从度 = Math.max(safeNum(curVars.精神与心理.服从度), 45);
                        }
                        dispatchDirectorActionToChat(`*${u}的肉体所有权与物化阶级已被强制改造切换为【${found.label}】（${found.desc}），本轮正文必须立即体现该身份与姿态变化*`);
                    }
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    showToast(`🪑 已切换物化阶级为【${found?.label}】（下一轮正文将自动实现）！`, "info");
                };
            }
            bodyEl.querySelectorAll(".st-stamp-pill").forEach(btn => {
                btn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const stamp = BODY_WRITING_STAMPS[parseInt(btn.getAttribute("data-sidx"), 10)];
                    if (!stamp) return;
                    pushUndoSnapshot(curVars);
                    const curTxt = safeStr(curVars.痕迹与标记.公开涂鸦字迹, "无");
                    curVars.痕迹与标记.公开涂鸦字迹 = (curTxt === "无" || !curTxt) ? stamp : (curTxt.includes(stamp) ? curTxt : `${curTxt} ${stamp}`);
                    curVars.痕迹与标记.体表痕迹 = curVars.痕迹与标记.公开涂鸦字迹;
                    curVars.痕迹与标记.鞭痕与掌印 = safeNum(curVars.痕迹与标记.鞭痕与掌印) + 1;
                    curVars.精神与心理.羞耻度 = Math.max(0, safeNum(curVars.精神与心理.羞耻度, 100) - 10);
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    dispatchDirectorActionToChat(`*在${u}的皮肉上重重盖下${stamp}的羞辱字迹印章，令其身体因屈辱与敏感而剧烈颤抖*`);
                    showToast(`✍️ 已盖下羞辱涂鸦：${stamp}（下一轮正文将自动实现）`, "warn");
                };
            });
            const custGrafBtn = bodyEl.querySelector("#st-custom-graffiti-btn");
            if (custGrafBtn) {
                custGrafBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const inp = prompt("✍️ 请输入要写在角色身上的羞辱字迹与部位（如：【小腹：公用精盆】）：", curVars.痕迹与标记?.公开涂鸦字迹 !== "无" ? curVars.痕迹与标记?.公开涂鸦字迹 : "【小腹：正正正·内射专用】");
                    if (inp === null) return;
                    pushUndoSnapshot(curVars);
                    curVars.痕迹与标记.公开涂鸦字迹 = inp.trim() || "无";
                    curVars.痕迹与标记.体表痕迹 = curVars.痕迹与标记.公开涂鸦字迹;
                    if (curVars.痕迹与标记.公开涂鸦字迹 !== "无") {
                        curVars.痕迹与标记.鞭痕与掌印 = Math.max(1, safeNum(curVars.痕迹与标记.鞭痕与掌印));
                    }
                    dispatchDirectorActionToChat(`*在${u}的皮肤上写下了「${curVars.痕迹与标记.公开涂鸦字迹}」的醒目羞辱涂鸦字迹*`);
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    showToast("✍️ 已更新体表涂鸦字迹（下一轮正文将自动实现）！", "success");
                };
            }

            const paraSel = bodyEl.querySelector("#st-para-type-sel");
            if (paraSel) {
                paraSel.onchange = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    const val = paraSel.value;
                    userSettings.parasiteState = userSettings.parasiteState || { type: "无寄生", lv: 0, eggCount: 0 };
                    userSettings.parasiteState.type = val;
                    userSettings.parasiteState.lv = (val === "无寄生") ? 0 : Math.max(1, safeNum(userSettings.parasiteState.lv, 2));
                    const pObj = PARASITE_TYPES.find(p => p.type === val);
                    dispatchDirectorActionToChat(val === "无寄生" ? `*${u}体内的异种寄生生物已被清除排出*` : `*${u}的生殖腔与小腹内被植入了异种生物【${val}】（${pObj?.desc || "不断蠕动分泌催情粘液"}），本轮正文必须立即描写异物在体内蠕动吸吮的生理反应*`);
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    showToast(`🐙 体内寄生已切换为【${val}】（下一轮正文将自动实现）`, "info");
                };
            }
            const breedBtn = bodyEl.querySelector("#st-para-breed-btn");
            if (breedBtn) {
                breedBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    userSettings.parasiteState = userSettings.parasiteState || { type: "产卵魔虫母巢", lv: 2, eggCount: 0 };
                    if (userSettings.parasiteState.type === "无寄生") userSettings.parasiteState.type = "产卵魔虫母巢";
                    userSettings.parasiteState.lv = Math.min(6, safeNum(userSettings.parasiteState.lv, 1) + 1);
                    userSettings.parasiteState.eggCount = safeNum(userSettings.parasiteState.eggCount) + 3;
                    curVars.受孕与生理.怀孕进度 = Math.min(100, safeNum(curVars.受孕与生理.怀孕进度) + 18);
                    dispatchDirectorActionToChat(`*${u}体内的【${userSettings.parasiteState.type}】突然催熟并产下 3 颗膨胀的异种肉卵（当前体内共怀卵 ${userSettings.parasiteState.eggCount} 颗），将小腹撑得明显鼓起并引发阵阵痉挛*`);
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    showToast(`🥚 体内【${userSettings.parasiteState.type}】产卵 3 颗（下一轮正文将自动实现）！`, "warn");
                };
            }
            const expelBtn = bodyEl.querySelector("#st-para-expel-btn");
            if (expelBtn) {
                expelBtn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    pushUndoSnapshot(curVars);
                    playSynthSound("spurt");
                    const eggs = safeNum(userSettings.parasiteState?.eggCount, 0);
                    if (userSettings.parasiteState) userSettings.parasiteState.eggCount = 0;
                    curVars.受孕与生理.生产产卵次数 = safeNum(curVars.受孕与生理.生产产卵次数) + 1;
                    curVars.受孕与生理.怀孕进度 = 0;
                    curVars.计数.高潮.总数 = safeNum(curVars.计数.高潮.总数) + 1;
                    curVars.计数.失控.喷潮 = safeNum(curVars.计数.失控.喷潮) + 1;
                    saveSettings(); saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                    dispatchDirectorActionToChat(`*用力按压${u}鼓胀的小腹，令其伴随着剧烈的潮吹痉挛从松弛的穴口噗啾噗啾地排出了体内的 ${eggs || 1} 颗异种肉卵与大量浓稠白浊*`);
                    showToast(`💦 已强制排空 ${eggs || 1} 颗肉卵引发产卵绝顶（下一轮正文将自动实现）！`, "error", 3200);
                };
            }

            const xrayModeBtn = bodyEl.querySelector("#st-xray-mode-toggle");
            if (xrayModeBtn) {
                xrayModeBtn.onclick = () => {
                    xrayPlayMode = !xrayPlayMode;
                    renderBody();
                    showToast(xrayPlayMode ? "👆 已开启【X-Ray触控把玩模式】！现在点击器官将直接按压揉捏并自动同步到下一轮正文！" : "🔍 已切回【X-Ray详情查看模式】", "info", 2600);
                };
            }

            bodyEl.querySelectorAll(".st-xray-hotspot").forEach(hs => {
                hs.onclick = () => {
                    const targetKey = hs.getAttribute("data-key");
                    if (xrayPlayMode) {
                        if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                        pushUndoSnapshot(curVars);
                        playSynthSound("spurt");
                        hs.classList.remove("st-organ-squeeze-anim");
                        void hs.offsetWidth;
                        hs.classList.add("st-organ-squeeze-anim");

                        if (targetKey === "子宫实况" || targetKey === "受精断面" || targetKey === "排卵周期") {
                            if (safeNum(curVars.体内精液存量.子宫毫升) > 0) {
                                const squeezed = Math.min(curVars.体内精液存量.子宫毫升, 15);
                                curVars.体内精液存量.子宫毫升 -= squeezed;
                                curVars.体内精液存量.小穴毫升 = safeNum(curVars.体内精液存量.小穴毫升) + squeezed;
                                curVars.手动精液调整楼层 = safeCtx()?.chat?.length || 0;
                                dispatchDirectorActionToChat(`*隔着${u}微隆的小腹用力按压鼓胀的子宫，将宫腔内 ${squeezed}ml 浓稠滚烫的精液咕啾一声挤出宫颈口流入阴道*`);
                                showToast(`👆 按压子宫挤出 ${squeezed}ml 浓精（下一轮正文将自动实现）！`, "warn", 2800);
                            } else {
                                curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 18);
                                dispatchDirectorActionToChat(`*隔着小腹用力揉按${u}敏感的宫腔与卵巢位置，令其小腹一阵酸麻抽搐、快感飙升*`);
                                showToast(`👆 揉按敏感宫腔与卵巢，快感+18%（下一轮正文将自动实现）！`, "info", 2400);
                            }
                        } else if (targetKey === "小穴实况") {
                            if (safeNum(curVars.体内精液存量.小穴毫升) > 0) {
                                const drip = Math.min(curVars.体内精液存量.小穴毫升, 12);
                                curVars.体内精液存量.小穴毫升 -= drip;
                                curVars.手动精液调整楼层 = safeCtx()?.chat?.length || 0;
                                dispatchDirectorActionToChat(`*掰开并抠弄${u}泥泞不堪的蜜穴，令穴内积存的 ${drip}ml 白浊混杂着淫水顺着大腿根哗啦淌落*`);
                                showToast(`👆 掰开蜜穴淌出 ${drip}ml 白浊（下一轮正文将自动实现）！`, "warn", 2600);
                            } else {
                                curVars.核心数值.性欲程度 = Math.min(100, safeNum(curVars.核心数值.性欲程度) + 15);
                                dispatchDirectorActionToChat(`*揉弄抽插${u}充血外翻的花唇与蜜穴内壁，搅得透明淫水咕啾泛滥拉丝*`);
                                showToast(`👆 玩弄充血花唇，性欲+15%（下一轮正文将自动实现）！`, "info", 2400);
                            }
                        } else if (targetKey === "阴蒂尿道") {
                            if (userSettings.edgingLockActive) {
                                curVars.计数.高潮.寸止 = safeNum(curVars.计数.高潮.寸止) + 1;
                                curVars.精神与心理.快感累积 = 99;
                                dispatchDirectorActionToChat(`*恶劣地弹击揉搓${u}充血肿大的阴蒂，令其快感死死卡在99%寸止痉挛并渗出羞耻的尿珠*`);
                                showToast(`🔒 弹击肿大阴蒂卡在99%寸止（下一轮正文将自动实现）！`, "warn", 2800);
                            } else {
                                curVars.计数.高潮.总数 = safeNum(curVars.计数.高潮.总数) + 1;
                                curVars.计数.失控.喷潮 = safeNum(curVars.计数.失控.喷潮) + 1;
                                curVars.计数.失控.失禁 = safeNum(curVars.计数.失控.失禁) + 1;
                                curVars.精神与心理.快感累积 = 100;
                                dispatchDirectorActionToChat(`*用力弹击揉搓${u}肿大的阴蒂与松弛的尿道口，令其当场全身过电般痉挛潮吹并失禁漏尿*`);
                                showToast(`⛲ 弹击阴蒂引发潮吹与失禁漏尿（下一轮正文将自动实现）！`, "error", 2800);
                            }
                        } else if (targetKey === "胸部实况") {
                            curVars.计数.泌乳.喷乳次数 = safeNum(curVars.计数.泌乳.喷乳次数) + 1;
                            curVars.计数.泌乳.累计毫升 = safeNum(curVars.计数.泌乳.累计毫升) + 25;
                            dispatchDirectorActionToChat(`*用力抓揉挤压${u}饱满发胀的双乳与挺立乳尖，令其乳孔当场飙射出 25ml 温热甜腻的乳汁*`);
                            showToast(`🍼 抓揉双峰飙射 25ml 乳汁（下一轮正文将自动实现）！`, "info", 2600);
                        } else if (targetKey === "骚口实况") {
                            curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 15);
                            dispatchDirectorActionToChat(`*玩弄搅拌${u}湿热敏感的口腔与软舌，令其喉咙深处发出羞人的吞咽声并拉出晶莹涎丝*`);
                            showToast(`👄 玩弄口腔与软舌（下一轮正文将自动实现）！`, "info", 2400);
                        } else if (targetKey === "屁眼实况") {
                            curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 15);
                            dispatchDirectorActionToChat(`*按压撑弄${u}敏感的后庭菊穴括约肌，令其臀肉紧绷战栗、肠液不受控制地渗出*`);
                            showToast(`🕳️ 玩弄后庭菊穴（下一轮正文将自动实现）！`, "info", 2400);
                        } else {
                            curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 15);
                            dispatchDirectorActionToChat(`*深入玩弄了${u}的【${targetKey}】，令其身体剧烈战栗迎合*`);
                            showToast(`👆 玩弄【${targetKey}】（下一轮正文将自动实现）！`, "info", 2400);
                        }
                        saveChatCache(curVars);
                        latestStatus = getFallbackData();
                        setTimeout(() => renderBody(), 320);
                        return;
                    }
                    for (const cat of cats) {
                        const found = (cat.items || []).find(it => it.editKey === targetKey);
                        if (found) { playSynthSound("squelch"); showDetailPopup(found); break; }
                    }
                };
            });

            bodyEl.querySelectorAll(".st-wardrobe-preset-btn").forEach(btn => {
                btn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const wp = WARDROBE_PRESETS[parseInt(btn.getAttribute("data-widx"), 10)];
                    if (!wp) return;
                    pushUndoSnapshot(curVars);
                    curVars.穿搭 = { ...curVars.穿搭, ...wp.wear };
                    userSettings.clothDurability = wp.durability;
                    if (curVars.按钮详情) {
                        Object.keys(curVars.按钮详情).forEach(k => {
                            if (k.startsWith("穿搭_")) {
                                delete curVars.按钮详情[k].stage;
                                delete curVars.按钮详情[k].forceLatestImg;
                                delete curVars.按钮详情[k].imgUrl;
                                partRandomOffsetMap[k] = 0;
                            }
                        });
                    }
                    saveSettings();
                    saveChatCache(curVars);
                    latestStatus = getFallbackData();
                    renderBody();
                    dispatchDirectorActionToChat(`*让${u}全身换上了【${wp.name}】（当前衣装完好度 ${wp.durability}%），本轮正文必须按这套新穿搭描写她的外貌与羞耻感*`);
                    showToast(`👗 已一键换装为：【${wp.name}】（已自动切换对应款式配图并同步下一轮正文）！`, "success", 2800);
                };
            });

            bodyEl.querySelector("#st-main-poster-btn").onclick = () => generateAndDownloadPoster(curVars, dev, u);
            bodyEl.querySelector("#st-main-api-redraw").onclick = (e) => triggerSubApiUpdate(e.target);
            bodyEl.querySelector("#st-main-batch-gen-all").onclick = (e) => triggerBatchGenerateAllImages(e.target);
            bodyEl.querySelector("#st-toggle-director").onclick = () => { isDirectorOpen = !isDirectorOpen; renderBody(); };
            bodyEl.querySelector("#st-add-custom-btn").onclick = () => openAddCustomItemModal(curCatObj.title);
            const dirDrawer = bodyEl.querySelector("#st-director-drawer");
            customDirectorButtons.forEach((b) => {
                const btn = document.createElement("button");
                btn.type = "button"; btn.className = "st-pill-btn"; btn.style.color = "#fde047";
                btn.textContent = b.label;
                btn.onclick = () => b.onClickFn(window.ST_PatchAPI);
                dirDrawer.appendChild(btn);
            });
            dirDrawer.querySelectorAll(".st-dir-act").forEach(btn => {
                btn.onclick = () => {
                    if (viewingHistoryFloor !== null) viewingHistoryFloor = null;
                    const act = btn.getAttribute("data-act");
                    pushUndoSnapshot(curVars);
                    normalizeVarsStructure(curVars);
                    if (act === "creampie") {
                        curVars.体内精液存量.子宫毫升 = safeNum(curVars.体内精液存量.子宫毫升) + 25;
                        curVars.计数.射精.内射 = safeNum(curVars.计数.射精.内射) + 1;
                        curVars.断精回合数 = 0;
                        curVars.已手动清空精液 = false;
                        curVars.手动精液调整楼层 = safeCtx()?.chat?.length || 0;
                        _organDevCache = { sig: "", res: null };
                        if (curVars.按钮详情) {
                            ["子宫实况", "小穴实况", "受精断面", "精液归属", "孕肚进度"].forEach(k => {
                                if (curVars.按钮详情[k]) {
                                    delete curVars.按钮详情[k].forceLatestImg;
                                    delete curVars.按钮详情[k].imgUrl;
                                }
                            });
                        }
                        dispatchDirectorActionToChat(`*${u}的宫腔被直接灌入了25ml滚烫浓稠的精液（当前宫腔储精共${curVars.体内精液存量.子宫毫升}ml），下腹沉甸甸地坠胀发热*`);
                        showToast("💦 已向宫腔注入 25ml 浓精（配图已刷新，下一轮正文将自动同步体现）！", "info");
                    } else if (act === "orgasm") {
                        curVars.精神与心理.快感累积 = userSettings.edgingLockActive ? 99 : 100;
                        if (userSettings.edgingLockActive) {
                            curVars.计数.高潮.寸止 = safeNum(curVars.计数.高潮.寸止) + 1;
                            dispatchDirectorActionToChat(`*${u}受到剧烈刺激逼近巅峰，但因寸止禁制死死卡在99%快感无法泄身，全身痉挛哭喊求饶*`);
                            showToast("🔒 寸止锁生效中！快感卡在 99%（已同步至下一轮正文）！", "warn");
                        } else {
                            curVars.计数.高潮.总数 = safeNum(curVars.计数.高潮.总数) + 1;
                            curVars.计数.失控.喷潮 = safeNum(curVars.计数.失控.喷潮) + 1;
                            curVars.身体.体力 = Math.max(0, safeNum(curVars.身体.体力, 100) - 20);
                            dispatchDirectorActionToChat(`*${u}的最敏感处受到强烈冲击，当场全身剧烈痉挛着喷涌出大量潮吹水柱攀上绝顶高潮*`);
                            showToast("⚡ 已触发强制绝顶潮吹（下一轮正文将自动同步体现）！", "warn");
                        }
                    } else if (act === "edging") {
                        userSettings.edgingLockActive = !userSettings.edgingLockActive;
                        if (userSettings.edgingLockActive) {
                            curVars.精神与心理.快感累积 = 99;
                            curVars.计数.高潮.寸止 = safeNum(curVars.计数.高潮.寸止) + 1;
                            dispatchDirectorActionToChat(`*${u}被施加了寸止地狱锁，快感被强行卡死在99%临界点无法高潮*`);
                            showToast("🔒 已开启【寸止地狱锁】（已同步至下一轮正文）！", "warn");
                        } else {
                            curVars.计数.高潮.总数 = safeNum(curVars.计数.高潮.总数) + 5;
                            curVars.计数.失控.喷潮 = safeNum(curVars.计数.失控.喷潮) + 2;
                            curVars.精神与心理.快感累积 = 100;
                            dispatchDirectorActionToChat(`*${u}的寸止禁制被瞬间解开，积蓄的快感如决堤般引爆五连发绝顶潮吹崩溃*`);
                            showToast("💥 寸止解锁引爆五连绝顶潮吹（已同步至下一轮正文）！", "error");
                        }
                        saveSettings();
                    } else if (act === "tear") {
                        userSettings.clothDurability = Math.max(0, safeNum(userSettings.clothDurability, 100) - 30);
                        saveSettings();
                        dispatchDirectorActionToChat(`*${u}身上的衣物被刺啦一声粗暴撕裂（当前衣装完好度仅剩${userSettings.clothDurability}%），大片雪腻肌肤与私密处暴露在空气中*`);
                        showToast(`👗 衣装撕裂受损！完好度：${userSettings.clothDurability}%（已同步至下一轮正文）`, "warn");
                    } else if (act === "expose") {
                        curVars.计数.暴露.露出 = safeNum(curVars.计数.暴露.露出) + 1;
                        curVars.计数.暴露.被围观人次 = safeNum(curVars.计数.暴露.被围观人次) + 5;
                        curVars.计数.暴露.被拍摄留影 = safeNum(curVars.计数.暴露.被拍摄留影) + 1;
                        curVars.精神与心理.羞耻度 = Math.max(0, safeNum(curVars.精神与心理.羞耻度, 100) - 12);
                        dispatchDirectorActionToChat(`*在周围视线的围观与快门声下，${u}羞耻地暴露着泥泞私处被拍下高清把柄照片*`);
                        showToast("📸 已触发当众露出与留影（已同步至下一轮正文）！", "error");
                    } else if (act === "clean") {
                        curVars.体内精液存量 = { 口内毫升: 0, 小穴毫升: 0, 子宫毫升: 0, 屁眼毫升: 0 };
                        curVars.已手动清空精液 = true;
                        curVars.上次清洗楼层 = safeCtx()?.chat?.length || 0;
                        curVars.手动精液调整楼层 = safeCtx()?.chat?.length || 0;
                        curVars.本轮失控事件 = "";
                        _organDevCache = { sig: "", res: null };
                        if (curVars.历史最高崩坏度) {
                            delete curVars.历史最高崩坏度.preg_dna;
                            if (!curVars.受孕与生理?.子宫怀孕) delete curVars.历史最高崩坏度.preg_belly;
                        }
                        if (curVars.按钮详情) {
                            Object.keys(curVars.按钮详情).forEach(k => {
                                delete curVars.按钮详情[k].forceLatestImg;
                                if (k.startsWith("穿搭_") || k === "精液归属" || k === "孕肚进度" || k === "子宫实况" || k === "小穴实况" || k === "受精断面") {
                                    delete curVars.按钮详情[k].imgUrl;
                                }
                            });
                        }
                        userSettings.clothDurability = 100;
                        saveSettings();
                        dispatchDirectorActionToChat(`*${u}用温水彻底冲洗干净了体内的残留白浊，并换上了干爽整洁的衣物*`);
                        showToast("🛁 已温水清洗全身并整理好衣装（配图已同步恢复清爽）！", "success");
                    } else if (act === "aphrodisiac") {
                        curVars.精神与心理.媚药精液毒瘾 = Math.min(100, safeNum(curVars.精神与心理.媚药精液毒瘾) + 30);
                        curVars.核心数值.性欲程度 = Math.min(100, safeNum(curVars.核心数值.性欲程度) + 35);
                        curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 25);
                        curVars.调教进度.媚药与发情毒 = "高浓度催情媚药发作中";
                        dispatchDirectorActionToChat(`*给${u}喂下了高浓度强效催情媚药（当前毒瘾升至${curVars.精神与心理.媚药精液毒瘾}%），令其浑身肌肤滚烫泛红，私处不受控制地涌出大量透明淫水*`);
                        showToast("🧪 已喂食强效催情媚药！性欲与毒瘾大幅飙升！", "warn");
                    } else if (act === "toy") {
                        const hasToyNow = curVars.体内道具与权限.体内道具 && curVars.体内道具与权限.体内道具 !== "无";
                        if (hasToyNow) {
                            curVars.体内道具与权限.体内道具 = "无";
                            dispatchDirectorActionToChat(`*从${u}湿烂敏感的穴内拔出了还在嗡嗡震动的体内道具，带出一股粘稠拉丝的爱液*`);
                            showToast("🎛️ 已拔出体内震动道具！", "info");
                        } else {
                            curVars.体内道具与权限.体内道具 = "全功率高频震动无线跳蛋与扩穴假阳具";
                            curVars.精神与心理.快感累积 = Math.min(userSettings.edgingLockActive ? 99 : 100, safeNum(curVars.精神与心理.快感累积) + 22);
                            dispatchDirectorActionToChat(`*将一枚全功率高频震动的无线跳蛋与粗大仿真假阳具狠狠塞入${u}敏感的蜜穴深处死死抵住宫口，强烈的嗡鸣震得她双腿发软站立不稳*`);
                            showToast("🎛️ 已塞入高频震动跳蛋与假阳具（已同步至下一轮正文）！", "warn");
                        }
                    } else if (act === "tattoo") {
                        const hasTatNow = curVars.痕迹与标记.淫纹与刻印 && curVars.痕迹与标记.淫纹与刻印 !== "无";
                        if (hasTatNow) {
                            curVars.痕迹与标记.淫纹与刻印 = "无";
                            dispatchDirectorActionToChat(`*隐去了${u}下腹皮肤上的发光催情淫纹*`);
                            showToast("🔮 已隐去下腹淫纹", "info");
                        } else {
                            curVars.痕迹与标记.淫纹与刻印 = "下腹盛开的紫红发光魅魔立体淫纹";
                            curVars.核心数值.性欲程度 = Math.min(100, safeNum(curVars.核心数值.性欲程度) + 20);
                            dispatchDirectorActionToChat(`*在${u}平坦的小腹肚脐下方烙印上了一道妖异发光的紫红色魅魔催情淫纹，纹路随心跳一明一暗搏动，将子宫与私处的敏感度强行放大十倍*`);
                            showToast("🔮 已在小腹烙印发光催情淫纹（已同步至下一轮正文）！", "warn");
                        }
                    } else if (act === "edit_ledger") {
                        let lModal = document.getElementById("st-ledger-edit-modal");
                        if (!lModal) {
                            lModal = document.createElement("div");
                            lModal.id = "st-ledger-edit-modal";
                            lModal.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.84);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:12px;";
                            document.body.appendChild(lModal);
                        }
                        const cNow = curVars.计数 || {}, spNow = curVars.体内精液存量 || {};
                        const fields = [
                            ["vag", "🌺 小穴贯穿(次)", safeNum(cNow.性交?.小穴)],
                            ["creampie", "💦 无套内射(次)", safeNum(cNow.射精?.内射)],
                            ["mouth", "👄 深喉口交(次)", safeNum(cNow.性交?.口)],
                            ["swallow", "🥛 吞精次数(次)", safeNum(cNow.精液摄入?.吞精次数)],
                            ["anal", "🕳️ 后庭肛交(次)", safeNum(cNow.性交?.屁眼)],
                            ["tit", "🍒 乳交奉侍(次)", safeNum(cNow.性交?.乳穴)],
                            ["org", "⚡ 绝顶高潮(次)", safeNum(cNow.高潮?.总数)],
                            ["squirt", "⛲ 潮吹喷水(次)", safeNum(cNow.失控?.喷潮)],
                            ["leak", "💧 失禁漏尿(次)", safeNum(cNow.失控?.失禁)],
                            ["gang", "👥 多人轮奸(次)", safeNum(cNow.交易?.轮奸群交)],
                            ["wombMl", "🫀 宫腔储精(ml)", safeNum(spNow.子宫毫升)],
                            ["vagMl", "🌺 小穴储精(ml)", safeNum(spNow.小穴毫升)],
                            ["mouthMl", "👄 胃袋储精(ml)", safeNum(spNow.口内毫升)],
                            ["analMl", "🕳️ 直肠储精(ml)", safeNum(spNow.屁眼毫升)]
                        ];
                        lModal.innerHTML = `
                            <div style="background:linear-gradient(160deg,#27153b,#0d0618);border:2px solid #fde047;border-radius:15px;padding:14px;width:92vw;max-width:430px;max-height:86vh;overflow-y:auto;color:#fff;box-shadow:0 20px 60px #000;">
                                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;margin-bottom:10px;">
                                    <b style="color:#fde047;font-size:13.5px;">🔢 自由手改【${u}】总账次数与四穴储精量</b>
                                    <button id="st-lem-close" type="button" style="background:#ff003c;color:#fff;border:none;border-radius:6px;padding:2px 9px;cursor:pointer;font-weight:bold;">✕</button>
                                </div>
                                <div style="font-size:10.5px;color:#fbcfe8;margin-bottom:8px;">💡 修改下方次数后，状态栏将自动重算六孔崩坏度、解锁对应下流性癖，并同步至下一轮 AI 正文（也可将被误判虚高的次数改回 0）：</div>
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px;">
                                    ${fields.map(([k, lbl, val]) => `
                                        <div style="background:rgba(0,0,0,0.45);border:1px solid rgba(244,114,182,0.3);border-radius:8px;padding:5px 8px;display:flex;justify-content:space-between;align-items:center;gap:4px;">
                                            <span style="font-size:11px;color:#e2e8f0;white-space:nowrap;">${lbl}</span>
                                            <input type="number" min="0" max="99999" class="st-lem-inp" data-k="${k}" value="${val}" style="width:62px;background:#111;color:#fde047;border:1px solid #fde047;border-radius:5px;padding:2px 5px;font-size:12px;font-weight:bold;text-align:right;">
                                        </div>
                                    `).join("")}
                                </div>
                                <div style="display:flex;justify-content:space-between;gap:8px;">
                                    <button type="button" id="st-lem-zero-all" style="background:rgba(225,29,72,0.25);color:#fda4af;border:1px solid #e11d48;border-radius:8px;padding:7px 10px;font-size:11.5px;cursor:pointer;">🧹 全部清零</button>
                                    <button type="button" id="st-lem-save" style="flex:1;background:linear-gradient(135deg,#fde047,#f59e0b);color:#111;border:none;border-radius:8px;padding:7px 14px;font-size:12.5px;font-weight:bold;cursor:pointer;">💾 保存并重算全身状态</button>
                                </div>
                            </div>
                        `;
                        lModal.style.display = "flex";
                        lModal.querySelector("#st-lem-close").onclick = () => { lModal.style.display = "none"; };
                        lModal.onclick = (e) => { if (e.target === lModal) lModal.style.display = "none"; };
                        lModal.querySelector("#st-lem-zero-all").onclick = () => {
                            lModal.querySelectorAll(".st-lem-inp").forEach(inp => { inp.value = "0"; });
                        };
                        lModal.querySelector("#st-lem-save").onclick = () => {
                            const vals = {};
                            lModal.querySelectorAll(".st-lem-inp").forEach(inp => {
                                vals[inp.getAttribute("data-k")] = Math.max(0, parseInt(inp.value, 10) || 0);
                            });
                            curVars.计数.性交.小穴 = vals.vag;
                            curVars.计数.射精.内射 = vals.creampie;
                            curVars.计数.性交.口 = vals.mouth;
                            curVars.计数.精液摄入.吞精次数 = vals.swallow;
                            curVars.计数.精液摄入.累计毫升 = vals.swallow * 15;
                            curVars.计数.性交.屁眼 = vals.anal;
                            curVars.计数.性交.乳穴 = vals.tit;
                            curVars.计数.高潮.总数 = vals.org;
                            curVars.计数.失控.喷潮 = vals.squirt;
                            curVars.计数.失控.失禁 = vals.leak;
                            curVars.计数.交易.轮奸群交 = vals.gang;
                            curVars.体内精液存量.子宫毫升 = vals.wombMl;
                            curVars.体内精液存量.小穴毫升 = vals.vagMl;
                            curVars.体内精液存量.口内毫升 = vals.mouthMl;
                            curVars.体内精液存量.屁眼毫升 = vals.analMl;

                            const curLenNow = safeCtx()?.chat?.length || 0;
                            const totalMlNew = vals.wombMl + vals.vagMl + vals.mouthMl + vals.analMl;
                            curVars.已手动清空精液 = (totalMlNew === 0);
                            curVars.手动精液调整楼层 = curLenNow;
                            curVars.手动精液基准楼层 = curLenNow;
                            curVars.手动精液基准快照 = JSON.parse(JSON.stringify(curVars.体内精液存量));
                            curVars.手动总账基准楼层 = curLenNow;
                            curVars.手动总账基准快照 = JSON.parse(JSON.stringify(curVars.计数));
                            // 清空旧的历史最高崩坏度锁，让新的总账次数立即重新演算真实的六孔崩坏度！
                            curVars.历史最高崩坏度 = {};
                            if (totalMlNew === 0) curVars.上次清洗楼层 = curLenNow;

                            _organDevCache = { sig: "", res: null };
                            saveChatCache(curVars);
                            latestStatus = getFallbackData();
                            renderBody();
                            lModal.style.display = "none";
                            queueSilentChangeForNextTurn(`【${u}】的肉体经验总账与体内储精量已更新为：小穴贯穿${vals.vag}次、内射${vals.creampie}次、口交${vals.mouth}次、后庭${vals.anal}次、高潮${vals.org}次，当前宫腔储精${vals.wombMl}ml、小穴储精${vals.vagMl}ml、胃袋${vals.mouthMl}ml、直肠${vals.analMl}ml`);
                            showToast("✅ 总账次数与四穴储精量已精准锁定（改大改小均永久生效），全身崩坏阶位已重新演算！", "success", 3200);
                        };
                        return;
                    } else if (act === "preview_prompt") {
                        const fullRules = buildFullSystemPrompt(u, curVars);
                        showTagDetailPopover(
                            `👁️ 实时注入给 AI 的后台同步铁律 (${u})`,
                            userSettings.compactPromptMode ? "精简高敏模式" : "全量完整模式",
                            `每当你在酒馆发送消息时，状态栏会在后台自动将下方铁律注入给 AI，强制 AI 的正文描写与当前六孔阶位、储精量及你的导演台操作 100% 同步。`,
                            fullRules.replace(/\n+/g, " ｜ ").slice(0, 680) + "...",
                            "所有在状态栏点击的调教按钮都已经加入最高优先级同步队列啦！"
                        );
                        try { navigator.clipboard.writeText(fullRules); showToast("📋 已弹出预览并将完整 AI 同步铁律复制到剪贴板！", "success", 2800); } catch (e) {}
                        return;
                    }
                    saveChatCache(curVars); latestStatus = getFallbackData(); renderBody();
                };
            });

            const cardsWrap = bodyEl.querySelector("#st-cards-container");
            (curCatObj?.items || []).forEach(item => {
                const card = document.createElement("div");
                const realStg = getItemRealStageNum(item, curVars);
                const t = realStg - 1;
                const lvCls = t === 5 ? " st-corrupted-card-lv6" : (t === 4 ? " st-corrupted-card-lv5" : "");
                card.className = `st-v28-card${userSettings.compactCards ? " st-compact-card" : ""}${lvCls}`;
                card.style.cssText = `background:${tc.card};border:${tc.cardBorder};border-radius:14px;padding:10px 12px;cursor:pointer;display:flex;gap:10px;align-items:center;`;

                const parts = safeStr(item.desc).split("💭");
                const previewObj = safeStr(parts[0]).replace(/【.*?】：/g, "").replace(/\n+/g, " ").trim().slice(0, 62);
                const previewThought = parts[1] ? cleanThoughtText(parts[1].replace(/【.*?实时心声】：/g, "")).slice(0, 52) : "";

                card.innerHTML = `
                    <div class="st-card-thumb-wrap" style="display:none;width:68px;height:68px;flex-shrink:0;border-radius:10px;overflow:hidden;border:1.5px solid ${tc.prim};background:#090510;position:relative;">
                        <img style="width:100%;height:100%;object-fit:cover;display:block;" alt="thumb">
                    </div>
                    <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;">
                        ${item.keyHTML}
                        ${item.barHTML || ""}
                        <div class="st-card-preview" style="font-size:11.5px;color:#cbd5e1;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${previewObj}</div>
                        ${previewThought ? `<div class="st-card-preview" style="font-size:11px;color:#fbcfe8;font-style:italic;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">💭 “${previewThought}...”</div>` : ""}
                    </div>
                `;
                bindCardThumbnailElement(card.querySelector(".st-card-thumb-wrap"), item);

                const allTagSpans = Array.from(card.querySelectorAll("span")).filter(sp => {
                    const st = sp.getAttribute("style") || "";
                    const cls = sp.className || "";
                    return cls.includes("st-emo-") || cls.includes("st-stage") || st.includes("border-radius:6px") || st.includes("border-radius: 6px");
                });

                allTagSpans.forEach(tagEl => {
                    const tagTxt = tagEl.textContent.trim();
                    if (!tagTxt) return;
                    tagEl.classList.add("st-tag-pressable", "st-card-badge-stop");
                    tagEl.style.position = "relative";
                    tagEl.style.zIndex = "5";

                    const fullObjDesc = safeStr(parts[0]).replace(/【.*?】：/g, "").trim();
                    tagEl.onclick = (ev) => {
                        ev.stopPropagation();
                        ev.stopImmediatePropagation();
                        ev.preventDefault();
                        if (Date.now() - __stPopoverCloseCooldown < 600) return;
                        playSynthSound("squelch");
                        showTagDetailPopover(
                            `🏷️ ${item.cleanTitle || item.editKey} · 「${tagTxt}」`,
                            tagTxt,
                            `由【${item.cleanTitle || item.editKey}】当前累计开发次数、体液灌注量与器质崩坏度（第 ${realStg} 阶）实时演算生成的生理标签。`,
                            fullObjDesc || "该状态已在后台静默同步给 AI，正文中会自动体现对应的生理与外貌细节。",
                            previewThought || "身体深处正随着这个状态发生难以自控的变化💦……"
                        );
                    };
                });

                card.onclick = (e) => {
                    if (Date.now() - __stPopoverCloseCooldown < 600) return;
                    if (e.target.closest(".st-card-badge-stop, .st-tag-pressable, .st-card-thumb-wrap")) return;
                    playSynthSound("squelch");
                    showDetailPopup(item);
                };
                cardsWrap.appendChild(card);
            });
        }

        function scrubRawBlocksFromChatDOM(forceAll = false) {
            if (!userSettings.enabled || !userSettings.hideRawBlock) return;
            if (isGeneratingImageBusy && !forceAll) return;
            const allBlocks = document.querySelectorAll("#chat .mes_text");
            const mesBlocks = forceAll ? Array.from(allBlocks) : Array.from(allBlocks).slice(-5);
            const hashStr = "image" + "###";
            const imgTagOpen = "<" + "image>";
            const regStageBlockHtml = new RegExp("(?:<p>|<br\\\\s*/?>|\\\\n|\\\\s)*第[一二三四五六1-6]阶段：[^\\\\n<]*(?:<br\\\\s*/?>|\\\\n|\\\\s)*(?:(?:&lt;image&gt;|<" + "image>)[\\\\s\\\\S]*?(?:&lt;/image&gt;|</" + "image>))?(?:</p>)?", "gi");
            const regImgBlockHtml = new RegExp("(?:&lt;image&gt;|<" + "image>)[\\\\s\\\\S]*?(?:&lt;/image&gt;|</" + "image>)", "gi");
            const regHashHtml = new RegExp("image" + "###[\\\\s\\\\S]*?###", "gi");

            mesBlocks.forEach(el => {
                const rawHtml = el.innerHTML;
                if (!rawHtml) return;
                const sig = `${rawHtml.length}_${isGeneratingImageBusy}`;
                if (!forceAll && el.getAttribute("data-st-scrub-sig") === sig) return;

                if (rawHtml.includes("UpdateVariable") || rawHtml.includes("状态快照】") || rawHtml.includes("_.set(") || rawHtml.includes("_.add(") || rawHtml.includes("&lt;image&gt;") || rawHtml.includes(imgTagOpen) || rawHtml.includes(hashStr) || /第[一二三四五六1-6]阶段：/.test(rawHtml)) {
                    const parasites = isGeneratingImageBusy ? Array.from(el.querySelectorAll(".st-zhj-parasite-box, .st-zhj-hidden-node")) : [];
                    parasites.forEach(p => p.remove());

                    let curHtml = el.innerHTML;
                    let cleaned = curHtml
                        .replace(/【状态快照】[^\n<]*(?:<br\s*\/?>|\n)?/gi, "")
                        .replace(/\[系统后台只读状态参考[^\]]*\](?:<br\s*\/?>|\n)?/gi, "")
                        .replace(/&lt;UpdateVariable&gt;[\s\S]*?&lt;\/UpdateVariable&gt;/gi, "")
                        .replace(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, "")
                        .replace(/(?:<p>|<br\s*\/?>|\n|\s)*_\.(?:set|add)\s*\(\s*(?:['"`]|&quot;|&#39;)[\s\S]*?\)\s*;?(?:<\/p>|<br\s*\/?>|\n)?/gi, "")
                        .replace(regStageBlockHtml, "")
                        .replace(regImgBlockHtml, "")
                        .replace(regHashHtml, "")
                        .replace(/\[纯局部[^\]]*\]/gi, "");

                    if (cleaned !== curHtml) el.innerHTML = cleaned;
                    parasites.forEach(p => el.appendChild(p));
                }
                el.setAttribute("data-st-scrub-sig", `${el.innerHTML.length}_${isGeneratingImageBusy}`);
            });

            if (!isGeneratingImageBusy) {
                try {
                    const chatArr = safeCtx()?.chat || [];
                    const startIdx = forceAll ? 0 : Math.max(0, chatArr.length - 3);
                    const regRawStage = /\n*第[一二三四五六1-6]阶段：[^\n<]*\s*\x3cimage>[\s\S]*?\x3c\/image>/gi;
                    const regRawImg = /\n*\x3cimage>[\s\S]*?\x3c\/image>/gi;
                    for (let i = startIdx; i < chatArr.length; i++) {
                        const m = chatArr[i];
                        if (m && typeof m.mes === "string" && (/第[一二三四五六1-6]阶段：/.test(m.mes) || m.mes.includes(hashStr) || m.mes.includes(imgTagOpen))) {
                            m.mes = m.mes
                                .replace(regRawStage, "")
                                .replace(regRawImg, "")
                                .replace(regHashHtml, "");
                        }
                    }
                } catch (e) {}
            }
        }

        let savedLiveClothDurability = null;

        function syncFromLatestChat(forceFloor = null) {
            if (!userSettings.enabled) return;
            if (isGeneratingImageBusy && forceFloor === null) return;
            scrubRawBlocksFromChatDOM(false);
            const ctx = safeCtx(), chat = ctx?.chat || [];

            const prevViewingFloor = viewingHistoryFloor;
            viewingHistoryFloor = (forceFloor !== null && forceFloor !== undefined && !Number.isNaN(Number(forceFloor)))
                ? Math.max(0, Math.min(chat.length - 1, Number(forceFloor)))
                : null;

            const cached = loadChatCache();

            if (!cached && viewingHistoryFloor === null) {
                userSettings.hypnoTriggers = [];
                userSettings.parasiteState = { type: "无寄生", lv: 0, eggCount: 0 };
                userSettings.objectificationId = "free";
                userSettings.edgingLockActive = false;
                userSettings.clothDurability = 100;
            }

            if (!chat.length) {
                curVars = getInitialVars();
                if (cached) mergeUserCustomizations(curVars, cached, 0);
                latestStatus = getFallbackData();
                renderBody();
                return;
            }

            const freshVars = getInitialVars();

            if (cached) {
                const snap = cached.快照 || {};
                if (typeof snap.上次清洗楼层 === "number") {
                    freshVars.上次清洗楼层 = snap.上次清洗楼层;
                }
                if (typeof snap.角色创世楼层 === "number") {
                    freshVars.角色创世楼层 = snap.角色创世楼层;
                }
                if (typeof snap.手动总账基准楼层 === "number" && snap.手动总账基准快照) {
                    freshVars.手动总账基准楼层 = snap.手动总账基准楼层;
                    freshVars.手动总账基准快照 = JSON.parse(JSON.stringify(snap.手动总账基准快照));
                }
                if (typeof snap.手动精液基准楼层 === "number" && snap.手动精液基准快照) {
                    freshVars.手动精液基准楼层 = snap.手动精液基准楼层;
                    freshVars.手动精液基准快照 = JSON.parse(JSON.stringify(snap.手动精液基准快照));
                }
                if (snap.已手动清空精液) {
                    freshVars.已手动清空精液 = true;
                }
                if (Array.isArray(snap.已删除角色列表)) {
                    freshVars.已删除角色列表 = [...snap.已删除角色列表];
                }
                if (cached.角色独立槽位 && typeof cached.角色独立槽位 === "object") {
                    freshVars.角色独立槽位 = {};
                    Object.entries(cached.角色独立槽位).forEach(([rk, rv]) => {
                        if (isValidCharacterName(rk) && rv && typeof rv === "object") freshVars.角色独立槽位[rk] = JSON.parse(JSON.stringify(rv));
                    });
                }
                const extState = cached.玩法扩展状态 || snap.玩法扩展状态;
                if (viewingHistoryFloor === null && extState && typeof extState === "object") {
                    if (savedLiveClothDurability !== null) {
                        userSettings.clothDurability = savedLiveClothDurability;
                        savedLiveClothDurability = null;
                    }
                    userSettings.hypnoTriggers = Array.isArray(extState.hypnoTriggers) ? [...extState.hypnoTriggers] : [];
                    userSettings.parasiteState = extState.parasiteState ? { ...extState.parasiteState } : { type: "无寄生", lv: 0, eggCount: 0 };
                    userSettings.objectificationId = extState.objectificationId || "free";
                    userSettings.edgingLockActive = Boolean(extState.edgingLockActive);
                    userSettings.clothDurability = safeNum(extState.clothDurability, 100);
                }
                if (cached.手动锁定真名) {
                    freshVars.档案.手动锁定真名 = cached.手动锁定真名;
                    freshVars.档案.当前认知名字 = cached.手动锁定真名;
                }
                if (cached.快照?.档案?.手动锁死外貌Flag && cached.锁定外貌DNA) {
                    freshVars.档案.手动锁死外貌Flag = true;
                    freshVars.档案.锁定外貌DNA = cached.锁定外貌DNA;
                    freshVars.档案.当前提取形象摘要 = cached.快照.档案.当前提取形象摘要 || summarizeDnaTagsToChinese(cached.锁定外貌DNA);
                }
                const isFloorDeleted = (typeof cached.floorLen === "number" && cached.floorLen > chat.length);
                if (viewingHistoryFloor === null && cached.历史最高崩坏度 && !isFloorDeleted) {
                    freshVars.历史最高崩坏度 = { ...cached.历史最高崩坏度 };
                }
            }

            const maxLen = viewingHistoryFloor !== null ? Math.min(chat.length, viewingHistoryFloor + 1) : chat.length;
            const startScanFloor = (viewingHistoryFloor === null && typeof freshVars.角色创世楼层 === "number" && freshVars.角色创世楼层 <= maxLen)
                ? freshVars.角色创世楼层
                : 0;

            const ledgerBaseFloor = (viewingHistoryFloor === null && typeof freshVars.手动总账基准楼层 === "number" && freshVars.手动总账基准楼层 <= maxLen)
                ? freshVars.手动总账基准楼层 : -1;
            const semenBaseFloor = (viewingHistoryFloor === null && typeof freshVars.手动精液基准楼层 === "number" && freshVars.手动精液基准楼层 <= maxLen)
                ? freshVars.手动精液基准楼层 : -1;

            for (let i = startScanFloor; i < maxLen; i++) {
                // 当扫描到达玩家手改总账或手改精液的基准楼层时，直接重置为玩家手改的基准快照，后续新楼层在此基础上继续累加！
                if (i === ledgerBaseFloor && freshVars.手动总账基准快照) {
                    freshVars.计数 = JSON.parse(JSON.stringify(freshVars.手动总账基准快照));
                }
                if (i === semenBaseFloor && freshVars.手动精液基准快照) {
                    freshVars.体内精液存量 = JSON.parse(JSON.stringify(freshVars.手动精液基准快照));
                }
                const mesText = safeStr(chat[i]?.mes);
                if (!mesText) continue;
                const prevTotalMl = safeNum(freshVars.体内精液存量?.子宫毫升) + safeNum(freshVars.体内精液存量?.小穴毫升) + safeNum(freshVars.体内精液存量?.口内毫升) + safeNum(freshVars.体内精液存量?.屁眼毫升);
                const hasSet = parseSetCommands(mesText, freshVars);
                applyNaturalMetabolism(mesText, freshVars, hasSet, i === maxLen - 1, i);
                const afterTotalMl = safeNum(freshVars.体内精液存量?.子宫毫升) + safeNum(freshVars.体内精液存量?.小穴毫升) + safeNum(freshVars.体内精液存量?.口内毫升) + safeNum(freshVars.体内精液存量?.屁眼毫升);
                // 只有在严格晚于清洗楼层的新楼层（i >= 上次清洗楼层，而清洗时记录的是当时的 chat.length）真正新增了精液，才解除已清洗锁
                if (typeof freshVars.上次清洗楼层 === "number" && i >= freshVars.上次清洗楼层 && afterTotalMl > prevTotalMl) {
                    freshVars.已手动清空精液 = false;
                }
            }
            if (ledgerBaseFloor === maxLen && freshVars.手动总账基准快照) {
                freshVars.计数 = JSON.parse(JSON.stringify(freshVars.手动总账基准快照));
            }
            if (semenBaseFloor === maxLen && freshVars.手动精液基准快照) {
                freshVars.体内精液存量 = JSON.parse(JSON.stringify(freshVars.手动精液基准快照));
            }

            if (viewingHistoryFloor === null && cached) {
                const snap = cached.快照 || {};
                mergeUserCustomizations(freshVars, cached, chat.length);

                if (freshVars.已手动清空精液) {
                    freshVars.体内精液存量 = { 口内毫升: 0, 小穴毫升: 0, 子宫毫升: 0, 屁眼毫升: 0 };
                }
                if (Array.isArray(snap.待同步场外变动) && snap.待同步场外变动.length > 0) {
                    freshVars.待同步场外变动 = [...snap.待同步场外变动];
                }
            } else if (viewingHistoryFloor !== null) {
                if (prevViewingFloor === null) savedLiveClothDurability = userSettings.clothDurability;
                if (cached?.按钮详情) {
                    freshVars.按钮详情 = {};
                    for (const [bk, bObj] of Object.entries(cached.按钮详情)) {
                        if (!bObj || typeof bObj !== "object") continue;
                        freshVars.按钮详情[bk] = { ...bObj, forceLatestImg: "", imgUrl: "" };
                    }
                }
                if (Array.isArray(cached?.专属相册)) freshVars.专属相册 = [...cached.专属相册];
                calibrateMentalMetrics(freshVars);
                const histCorr = safeNum(freshVars.核心数值?.淫乱恶堕, 0);
                userSettings.clothDurability = histCorr < 15 ? 100 : Math.max(20, 100 - histCorr);
            }

            calibrateMentalMetrics(freshVars);
            curVars = normalizeVarsStructure(freshVars);

            // 🧬 物种形态突变自动感知锁：如果主角在中途变形（如从人类变成了美女蛇/触手怪/史莱姆），自动解除本局按钮上挂载的旧物种冲突视图！
            const uNow = detectProtagonistName(curVars);
            const latestDnaNow = getLockedAppearanceTags(uNow, curVars);
            const latestSpSigNow = getFullMorphFormSignature(latestDnaNow);
            const prevSpSig = cached?.快照?.档案?._lastSpeciesSig || "";
            if (curVars.档案) curVars.档案._lastSpeciesSig = latestSpSigNow;

            // ★ 当检测到主角在正文里发生了物种形态突变（含跨鬼怪变身、变植物娘、或变回普通人类），全自动清空旧形态的图片与旧文字描述缓存！
            if (prevSpSig && prevSpSig !== latestSpSigNow && viewingHistoryFloor === null) {
                _dynCtxCache = { sig: "", res: null };
                _appearMemoCache = { sig: "", res: null };
                if (curVars.按钮详情 && typeof curVars.按钮详情 === "object") {
                    Object.keys(curVars.按钮详情).forEach(k => {
                        delete curVars.按钮详情[k].forceLatestImg;
                        delete curVars.按钮详情[k].imgUrl;
                        delete curVars.按钮详情[k].stageImgs;
                        delete curVars.按钮详情[k].stageImgList;
                        if (!userSettings.pinnedItems?.[k]) {
                            delete curVars.按钮详情[k].desc;
                            delete curVars.按钮详情[k].thought;
                            delete curVars.按钮详情[k].stage;
                        }
                    });
                }
                const prefixToClear = normalizeImgKey(`${getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-32)}_${uNow}_`);
                for (const memK of Array.from(importedImgCache.keys())) {
                    if (memK.startsWith(prefixToClear)) {
                        importedImgCache.delete(memK);
                        dbKeyIndexSet.delete(memK);
                    }
                }
                Object.keys(partRandomOffsetMap).forEach(k => delete partRandomOffsetMap[k]);
                showToast(`🧬 检测到【${uNow}】形态已切换为「${curVars.档案?.当前提取形象摘要 || (latestSpSigNow === "human" ? "普通人类" : latestSpSigNow)}」，所有按钮描述与配图已自动同步！`, "info", 3200);
            }
           
            if (viewingHistoryFloor === null) {
                saveChatCache(curVars, chat.length);
                computeAndShowDeltaToast(curVars);
            }

            latestStatus = getFallbackData();
            renderBody();
            setTimeout(() => scrubRawBlocksFromChatDOM(false), 150);

            const u = detectProtagonistName(curVars);
            if (userSettings.autoGenEveryChange && forceFloor === null) {
                const allCandidates = [];
                (latestStatus.categories || []).forEach(cat => {
                    (cat.items || []).forEach(it => {
                        if (it.editKey && userSettings.autoGenItemMap?.[it.editKey]) allCandidates.push(it);
                    });
                });
                const chosenItem = (allCandidates.length ? allCandidates[(chat.length - 1) % allCandidates.length] : null) || latestStatus.categories?.[3]?.items?.[2] || latestStatus.categories?.[0]?.items?.[5];
                if (chosenItem) {
                    const realStageIdx = getItemRealStageNum(chosenItem, curVars);
                    silentBackgroundGenerateImage(chosenItem, realStageIdx, u, null);
                }
            } else {
                checkAndQueueMajorChangeAutoGen(latestStatus.categories, u);
            }
        }

        function applyEdgeDockStyle(btn) {
            if (!btn) return;
            const winW = window.innerWidth;
            const rect = btn.getBoundingClientRect();
            const curX = parseFloat(btn.style.left) || rect.left || 0;
            if (!userSettings.autoDockEdge) {
                btn.style.opacity = "1";
                btn.style.transform = "translateX(0px)";
                return;
            }
            const btnW = btn.offsetWidth || 48;
            if (curX <= 22) {
                userSettings.btnX = 0;
                btn.style.left = "0px";
                btn.style.transform = `translateX(-${Math.round(btnW * 0.52)}px)`;
                btn.style.opacity = "0.62";
            } else if (curX + btnW >= winW - 22) {
                userSettings.btnX = winW - btnW;
                btn.style.left = (winW - btnW) + "px";
                btn.style.transform = `translateX(${Math.round(btnW * 0.52)}px)`;
                btn.style.opacity = "0.62";
            } else {
                btn.style.transform = "translateX(0px)";
                btn.style.opacity = "1";
            }
        }

        function makeDraggable(handleEl, targetEl, onSavePos, isFloatingBall = false) {
            let startX = 0, startY = 0, initLeft = 0, initTop = 0, moved = false, dragging = false;
            handleEl.style.touchAction = "none";

            const onStart = (cx, cy, pointerId = null) => {
                dragging = true;
                moved = false;
                startX = cx; startY = cy;
                const rect = targetEl.getBoundingClientRect();
                initLeft = rect.left; initTop = rect.top;
                if (isFloatingBall) {
                    targetEl.style.transition = "none";
                    targetEl.style.transform = "translateX(0px)";
                    targetEl.style.opacity = "1";
                }
                if (pointerId !== null && handleEl.setPointerCapture) {
                    try { handleEl.setPointerCapture(pointerId); } catch (e) {}
                }
            };
            const onMove = (cx, cy) => {
                if (!dragging) return;
                const dx = cx - startX, dy = cy - startY;
                if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
                if (!moved) return;
                const w = targetEl.offsetWidth || 48;
                const nx = Math.max(0, Math.min(window.innerWidth - w, initLeft + dx));
                const ny = Math.max(0, Math.min(window.innerHeight - 48, initTop + dy));
                targetEl.style.left = nx + "px";
                targetEl.style.top = ny + "px";
                onSavePos(nx, ny);
            };
            const onEnd = () => {
                if (!dragging) return;
                dragging = false;
                if (isFloatingBall) {
                    targetEl.style.transition = "transform 0.25s ease, opacity 0.25s ease, left 0.2s ease";
                    applyEdgeDockStyle(targetEl);
                }
                if (moved) saveSettings();
            };

            handleEl.addEventListener("pointerdown", (e) => {
                if (!isFloatingBall && e.target.closest("button, input, select, textarea")) return;
                onStart(e.clientX, e.clientY, e.pointerId);
            });
            window.addEventListener("pointermove", (e) => { if (dragging) onMove(e.clientX, e.clientY); });
            window.addEventListener("pointerup", onEnd);
            window.addEventListener("pointercancel", onEnd);

            handleEl.addEventListener("touchstart", (e) => {
                if (!isFloatingBall && e.target.closest("button, input, select, textarea")) return;
                if (e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            handleEl.addEventListener("touchmove", (e) => {
                if (!dragging || !e.touches[0]) return;
                e.preventDefault();
                onMove(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: false });
            handleEl.addEventListener("touchend", onEnd);

            return () => moved;
        }

        function ensureUI() {
            if (document.getElementById("st-v5-root")) return;
            injectCustomStyles();
            const root = document.createElement("div");
            root.id = "st-v5-root";
            root.style.display = userSettings.enabled ? "block" : "none";
            root.innerHTML = `
                <button id="st-v5-toggle" type="button" title="打开状态栏 1.0" style="position:fixed;left:${userSettings.btnX}px;top:${userSettings.btnY}px;z-index:2147483640;width:48px;height:48px;border-radius:50%;border:2px solid #fff;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;">💗</button>
                <div id="st-v5-panel" style="position:fixed;left:${userSettings.panelX}px;top:${userSettings.panelY}px;z-index:2147483641;display:none;flex-direction:column;overflow:hidden;">
                    <div id="st-v5-header" style="padding:7px 10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:5px;cursor:move;user-select:none;touch-action:none;border-bottom:1px solid rgba(255,255,255,0.14);box-sizing:border-box;width:100%;">
                        <div id="st-v5-title" style="font-weight:bold;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:110px;">✨ 状态栏 1.0</div>
                        <div style="display:flex;align-items:center;justify-content:flex-end;gap:3px;flex-wrap:wrap;max-width:100%;">
                            <button id="st-hdr-undo" type="button" title="撤回上一步状态修改" style="background:rgba(255,255,255,0.12);color:#a6e3a1;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;cursor:pointer;">↩️撤回</button>
                            <button id="st-hdr-prev" type="button" title="回溯上一层" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;cursor:pointer;">◀</button>
                            <button id="st-hdr-now" type="button" title="回到实时最新层" style="background:rgba(255,255,255,0.12);color:#fde047;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;font-weight:bold;cursor:pointer;">实时</button>
                            <button id="st-hdr-cg" type="button" title="打开本局抓拍与永恒收藏夹" style="background:rgba(255,255,255,0.12);color:#fbcfe8;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;cursor:pointer;">📸相册</button>
                            <button id="st-hdr-grid" type="button" title="切换单列 / 双列并排宽屏画廊视图" style="background:rgba(255,255,255,0.12);color:#67e8f9;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;cursor:pointer;">🗖视图</button>
                            <button id="st-hdr-cfg" type="button" title="打开设置与补丁中心" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:6px;padding:3px 6px;font-size:10.5px;cursor:pointer;">⚙️设置</button>
                            <button id="st-hdr-close" type="button" title="最小化收起" style="background:#ff003c;color:#fff;border:1.5px solid #ffe4e6;border-radius:7px;padding:3px 9px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 0 8px rgba(255,0,60,0.75);margin-left:2px;flex-shrink:0;">✕</button>
                        </div>
                    </div>
                    <div id="st-v5-layout-wrap">
                        <div id="st-v5-tabs"></div>
                        <div id="st-v5-body"></div>
                    </div>
                    <div id="st-v5-resizer" title="按住拖拽可自由调整状态栏窗口大小" style="position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:nwse-resize;z-index:20;background:linear-gradient(135deg,transparent 50%,rgba(244,114,182,0.75) 50%);border-bottom-right-radius:12px;touch-action:none;"></div>
                </div>
                <div id="st-v5-modal" style="position:fixed;inset:0;z-index:2147483645;background:rgba(0,0,0,0.78);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:12px;">
                    <div class="st-modal-box" style="width:100%;max-width:480px;max-height:86vh;overflow-y:auto;border-radius:16px;padding:14px;box-sizing:border-box;"></div>
                </div>
            `;
            document.body.appendChild(root);
            applyThemeAndSize();

            const toggleBtn = document.getElementById("st-v5-toggle"), panel = document.getElementById("st-v5-panel"), header = document.getElementById("st-v5-header"), bodyArea = document.getElementById("st-v5-body");
            const wasBtnDragged = makeDraggable(toggleBtn, toggleBtn, (x, y) => { userSettings.btnX = x; userSettings.btnY = y; }, true);
            makeDraggable(header, panel, (x, y) => { userSettings.panelX = x; userSettings.panelY = y; }, false);
            applyEdgeDockStyle(toggleBtn);
            window.addEventListener("resize", () => applyEdgeDockStyle(toggleBtn));

            let swipeStartX = 0, swipeStartY = 0, swipeIgnoreFlag = false;
            bodyArea.addEventListener("touchstart", (e) => {
                if (e.target && e.target.closest("input, textarea, select, .st-horiz-scroll-strip, .st-buff-strip, #st-xray-svg-canvas")) {
                    swipeIgnoreFlag = true;
                    return;
                }
                swipeIgnoreFlag = false;
                if (e.touches[0]) { swipeStartX = e.touches[0].clientX; swipeStartY = e.touches[0].clientY; }
            }, { passive: true });
            bodyArea.addEventListener("touchend", (e) => {
                if (swipeIgnoreFlag || isSettingsOpen || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - swipeStartX;
                const dy = e.changedTouches[0].clientY - swipeStartY;
                if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 2.4) {
                    const cats = latestStatus?.categories || [];
                    if (!cats.length) return;
                    const curIdx = cats.findIndex(c => c.title === activeCat);
                    if (dx < 0 && curIdx < cats.length - 1) { activeCat = cats[curIdx + 1].title; renderBody(); }
                    else if (dx > 0 && curIdx > 0) { activeCat = cats[curIdx - 1].title; renderBody(); }
                }
            }, { passive: true });

            toggleBtn.onclick = () => {
                if (wasBtnDragged()) return;
                isPanelOpen = !isPanelOpen;
                panel.style.display = isPanelOpen ? "flex" : "none";
                if (!isPanelOpen) {
                    try { window.speechSynthesis?.cancel(); } catch (e) {}
                } else {
                    syncFromLatestChat(viewingHistoryFloor);
                    const curFloorLen = safeCtx()?.chat?.length || 0;
                    if (userSettings.apiUrl && userSettings.apiKey && curFloorLen > 0 && curVars?.档案?._dnaLockedAtFloor !== curFloorLen) {
                        aiLockAppearanceByChinese("", true, true);
                    }
                }
            };
            document.getElementById("st-hdr-undo").onclick = () => performUndoAction();
            document.getElementById("st-hdr-close").onclick = () => {
                isPanelOpen = false;
                panel.style.display = "none";
                try { window.speechSynthesis?.cancel(); } catch (e) {}
            };
            document.getElementById("st-hdr-cfg").onclick = () => { isSettingsOpen = !isSettingsOpen; renderBody(); };
            const gridBtn = document.getElementById("st-hdr-grid");
            if (gridBtn) {
                gridBtn.onclick = () => {
                    userSettings.wideGridCards = !userSettings.wideGridCards;
                    if (userSettings.wideGridCards && userSettings.width < 640 && window.innerWidth > 680) {
                        userSettings.width = Math.min(window.innerWidth - 24, 720);
                        applyThemeAndSize();
                    }
                    saveSettings();
                    renderBody();
                    showToast(userSettings.wideGridCards ? "🗖 已切换为【双列并排宽屏画廊视图】！" : "📋 已切换回【标准单列详细视图】！", "info", 1800);
                };
            }
            const resizerEl = document.getElementById("st-v5-resizer");
            if (resizerEl && panel) {
                let isResizing = false, startW = 0, startH = 0, startRX = 0, startRY = 0;
                resizerEl.addEventListener("pointerdown", (e) => {
                    e.stopPropagation();
                    isResizing = true;
                    startRX = e.clientX; startRY = e.clientY;
                    const rect = panel.getBoundingClientRect();
                    startW = rect.width; startH = rect.height;
                    try { resizerEl.setPointerCapture(e.pointerId); } catch (err) {}
                });
                window.addEventListener("pointermove", (e) => {
                    if (!isResizing) return;
                    userSettings.width = Math.max(330, Math.min(window.innerWidth - 12, Math.round(startW + (e.clientX - startRX))));
                    userSettings.height = Math.max(360, Math.min(window.innerHeight - 24, Math.round(startH + (e.clientY - startRY))));
                    panel.style.width = userSettings.width + "px";
                    panel.style.height = userSettings.height + "px";
                });
                window.addEventListener("pointerup", () => {
                    if (isResizing) { isResizing = false; saveSettings(); }
                });
            }
            document.getElementById("st-hdr-cg").onclick = () => openCgGalleryModal("chat");
            document.getElementById("st-hdr-prev").onclick = () => {
                const len = safeCtx()?.chat?.length || 0;
                if (!len) return;
                const cur = viewingHistoryFloor !== null ? viewingHistoryFloor : (len - 1);
                syncFromLatestChat(Math.max(0, cur - 1));
            };
            document.getElementById("st-hdr-now").onclick = () => syncFromLatestChat(null);
            document.getElementById("st-v5-modal").onclick = (e) => {
                if (e.target.id === "st-v5-modal") e.target.style.display = "none";
            };
        }

        async function autoPurgePollutedDBKeys() {
            try {
                const db = await openImageDB();
                const tx = db.transaction(IDB_STORE, "readwrite");
                const store = tx.objectStore(IDB_STORE);
                for (const k of Array.from(importedImgCache.keys())) {
                    if (k.includes("isolated") || k.includes("cache") || k.includes("status_bar_pool") || k.startsWith("/") || k.startsWith("global_pin_") || k.startsWith("fav_img_") || k.startsWith("cg_snap_") || k.startsWith("pool_") || /_[1-6]$/.test(k)) continue;
                    if (!isProtectedOriginalDefaultKey(k)) {
                        store.delete(k);
                        importedImgCache.delete(k);
                    }
                }
            } catch (e) {}
        }

        loadSettings();
        if (Array.isArray(userSettings.installedPatches)) {
            userSettings.installedPatches = userSettings.installedPatches.filter(p => !String(p?.code || "").includes("patch_manager_bar"));
            saveSettings();
        }

        async function restorePartImagesFromGallery(showSuccessToast = false) {
            const u = detectProtagonistName(curVars) || "角色";
            const uNoSpace = u.replace(/\s+/g, "");
            // 🔑 核心升级1：同时匹配【聊天ID+角色名】与【纯聊天ID前缀】（哪怕旧聊天以前识别错了角色名，只要属于这个聊天窗口生成的图，100%全都能捞回来！）
            const rawChatHash = normalizeImgKey(getChatStoreKey().replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, "_").slice(-32));
            const curChatPrefix = normalizeImgKey(`${rawChatHash}_${u}_`);
            curVars.按钮详情 = curVars.按钮详情 || {};

            if (!latestStatus) latestStatus = getFallbackData();
            const realStageMap = {};
            const dynamicPartKeys = [];
            (latestStatus.categories || []).forEach(cat => {
                (cat.items || []).forEach(it => {
                    if (!it.editKey || it.editKey.endsWith("_none")) return;
                    realStageMap[it.editKey] = getItemRealStageNum(it, curVars);
                    dynamicPartKeys.push(it.editKey);
                });
            });

            const defaultImgFpSet = new Set();
            importedImgCache.forEach((dUrl, dbKey) => {
                if (!dUrl) return;
                if (isProtectedOriginalDefaultKey(dbKey)) {
                    defaultImgFpSet.add(getImgFingerprint(dUrl));
                }
            });

            const cachedChat = loadChatCache();
            const rawList = [
                ...(Array.isArray(curVars.专属相册) ? curVars.专属相册 : []),
                ...(Array.isArray(cachedChat?.专属相册) ? cachedChat.专属相册 : []),
                ...(Array.isArray(cachedChat?.快照?.专属相册) ? cachedChat.快照.专属相册 : [])
            ];

            const cleanAlbum = [];
            const seenFp = new Set();

            // 🔑 核心升级2：异步从 IndexedDB 硬盘数据库直接拉取未预热进内存的老图片，绝对不再因为不在前600张内存里就把旧聊天相册洗空！
            const resolveImgFromAnywhere = async (keyOrUrl) => {
                if (!keyOrUrl) return "";
                const s = String(keyOrUrl).trim();
                if (s.startsWith("data:") || s.startsWith("http") || s.startsWith("blob:") || s.startsWith("/")) return s;
                const hitMem = queryImportedImage(s);
                if (hitMem) return hitMem;
                const hitDb = await fetchImageAsyncFromDB(s);
                return hitDb || "";
            };

            for (const g of rawList) {
                if (!g) continue;
                const realSrc = g.diskPath || await resolveImgFromAnywhere(g.dbKey) || await resolveImgFromAnywhere(g.src);
                if (!realSrc) continue;
                const fp = g.fp || getImgFingerprint(realSrc);
                if (defaultImgFpSet.has(fp) || seenFp.has(fp)) continue;
                seenFp.add(fp);
                cleanAlbum.push({ ...g, src: g.dbKey || g.src, fp });
            }

            const KNOWN_PART_KEYS = [...new Set([
                "排卵周期", "受精断面", "精液归属", "孕肚进度",
                "正字涂鸦", "淫纹烙印", "穿刺环饰", "体内道具",
                "骚口实况", "胸部实况", "小穴实况", "子宫实况", "阴蒂尿道", "屁眼实况",
                "穿搭_头饰", "穿搭_颈部", "穿搭_胸罩", "穿搭_上衣", "穿搭_内裤", "穿搭_下装", "穿搭_丝袜", "穿搭_鞋子",
                "身份与背景", "肉体外貌", "表里风评", "挂牌身价", "内心独白", "当前姿势",
                "cockLove", "lust", "corr", "shame", "obey", "pleas", "精神沦陷", "媚药毒瘾",
                "破瓜纪念", "六孔总账", "高潮总账", "射精总账", "露出总账",
                ...dynamicPartKeys
            ])];

            const curChatStoreRaw = localStorage.getItem(getChatStoreKey()) || "";

            // 🔑 核心升级3：扫描 IndexedDB 的全量 Key 索引 dbKeyIndexSet（而不只是 600 张内存缓存），把属于本聊天（含曾被误标其他名字）的所有图片全部捞出！
            const allDbKeys = new Set([...importedImgCache.keys(), ...dbKeyIndexSet]);
            for (const dbKey of allDbKeys) {
                if (!dbKey || isProtectedOriginalDefaultKey(dbKey) || dbKey.startsWith("pool_")) continue;
                const belongsToThisChat = dbKey.startsWith(curChatPrefix) || (rawChatHash.length >= 12 && dbKey.startsWith(rawChatHash + "_"));
                const isReferencedSnap = dbKey.startsWith("cg_snap_") && curChatStoreRaw.includes(dbKey);
                if (!belongsToThisChat && !isReferencedSnap) continue;

                const dUrl = await resolveImgFromAnywhere(dbKey);
                if (!dUrl) continue;
                const fp = getImgFingerprint(dUrl);
                if (defaultImgFpSet.has(fp) || seenFp.has(fp)) continue;

                if (belongsToThisChat) {
                    let hitPartKey = null;
                    for (const pk of KNOWN_PART_KEYS) {
                        const pkLow = pk.toLowerCase();
                        if (dbKey.includes(`_${pkLow}_`) || (dbKey.endsWith(`_${pkLow}`) && dbKey !== pkLow)) {
                            hitPartKey = pk;
                            break;
                        }
                    }
                    if (hitPartKey) {
                        seenFp.add(fp);
                        const stgMatch = dbKey.match(/_([1-6])(?:_m\d+)?$/);
                        const stgNum = stgMatch ? parseInt(stgMatch[1], 10) : (realStageMap[hitPartKey] || 1);
                        cleanAlbum.push({
                            id: "cg_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                            dbKey: dbKey,
                            fp: fp,
                            title: `${u} · ${hitPartKey}`,
                            editKey: hitPartKey,
                            stageIdx: stgNum,
                            src: dbKey,
                            corr: safeNum(curVars.核心数值?.淫乱恶堕, 0),
                            time: "本局生图",
                            quote: "当前角色本局部位生图"
                        });
                    }
                } else if (isReferencedSnap) {
                    const favHit = (userSettings.favoriteGallery || []).find(f => f && (f.dbKey === dbKey || f.fp === fp));
                    const recoveredTitle = favHit?.title || `${u} · 本局抓拍`;
                    const recoveredEditKey = favHit?.editKey || "";
                    const recoveredStageIdx = favHit?.stageIdx || 0;

                    seenFp.add(fp);
                    cleanAlbum.push({
                        id: dbKey,
                        dbKey: dbKey,
                        fp: fp,
                        title: recoveredTitle,
                        editKey: recoveredEditKey,
                        stageIdx: recoveredStageIdx || (recoveredEditKey ? realStageMap[recoveredEditKey] : 3),
                        src: dbKey,
                        corr: safeNum(curVars.核心数值?.淫乱恶堕, 0),
                        time: "本局抓拍",
                        quote: "当前角色本局抓拍图"
                    });
                }
            }

            // 🔑 核心升级4：从当前聊天的按钮详情（stageImgs / stageImgList / imgUrl）以及永久复用图池（按同名主角匹配）反向找回遗失的相册图！
            for (const [bKey, bObj] of Object.entries(curVars.按钮详情 || {})) {
                if (!bObj || typeof bObj !== "object") continue;
                const collectRefs = [];
                if (bObj.stageImgs && typeof bObj.stageImgs === "object") {
                    Object.entries(bObj.stageImgs).forEach(([sIdx, ref]) => { if (ref) collectRefs.push({ ref, stg: parseInt(sIdx, 10) || 1 }); });
                }
                if (bObj.imgUrl) collectRefs.push({ ref: bObj.imgUrl, stg: realStageMap[bKey] || 1 });
                for (const { ref, stg } of collectRefs) {
                    const dUrl = await resolveImgFromAnywhere(ref);
                    if (!dUrl) continue;
                    const fp = getImgFingerprint(dUrl);
                    if (defaultImgFpSet.has(fp) || seenFp.has(fp)) continue;
                    seenFp.add(fp);
                    cleanAlbum.push({
                        id: "cg_btn_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                        dbKey: String(ref).startsWith("data:") ? "" : ref,
                        fp,
                        title: `${u} · ${bKey}`,
                        editKey: bKey,
                        stageIdx: stg,
                        src: ref,
                        corr: safeNum(curVars.核心数值?.淫乱恶堕, 0),
                        time: "按钮配图",
                        quote: "从按钮存档找回"
                    });
                }
            }

            // 🔑 核心升级4：严格区分【自动启动/切卡】与【玩家手动点🔄刷图】！
            // 自动运行时（showSuccessToast === false），绝不从全局图池往新聊天里塞图，绝不篡改任何总账数值与阶位！
            const chatLenNow = safeCtx()?.chat?.length || 0;
            if (showSuccessToast && chatLenNow > 1 && cleanAlbum.length === 0 && Array.isArray(userSettings.reusableImgPool)) {
                for (const p of userSettings.reusableImgPool) {
                    if (!p || !p.editKey) continue;
                    const pCharNoSpace = safeStr(p.charName).replace(/\s+/g, "");
                    const isSameCharName = (uNoSpace && pCharNoSpace && pCharNoSpace === uNoSpace);
                    const isOrphanUnknownPic = /^(?:未知.*|主角|角色|无)$/.test(pCharNoSpace);
                    const isReferencedInBtn = curChatStoreRaw.includes(p.dbKey) || (p.diskPath && curChatStoreRaw.includes(p.diskPath));
                    if (!isSameCharName && !isOrphanUnknownPic && !isReferencedInBtn) continue;
                    if (isOrphanUnknownPic && uNoSpace && isValidCharacterName(uNoSpace)) p.charName = u;

                    const refKey = p.diskPath || p.dbKey;
                    const dUrl = await resolveImgFromAnywhere(refKey);
                    if (!dUrl) continue;
                    const fp = p.fp || getImgFingerprint(dUrl);
                    if (defaultImgFpSet.has(fp) || seenFp.has(fp)) continue;
                    seenFp.add(fp);
                    cleanAlbum.push({
                        id: "cg_pool_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                        dbKey: refKey,
                        fp,
                        title: `${u} · ${p.editKey}`,
                        editKey: p.editKey,
                        stageIdx: Number(p.stageNum) || realStageMap[p.editKey] || 1,
                        src: refKey,
                        corr: safeNum(curVars.核心数值?.淫乱恶堕, 0),
                        time: p.time || "图池找回",
                        quote: "从永久图池找回的专属生图"
                    });
                }
            }

            curVars.专属相册 = cleanAlbum;
            userSettings.cgGallery = cleanAlbum;

            const EXACT_TITLE_RULES = [
                { key: "排卵周期", kw: ["排卵周期", "卵巢异变", "卵巢"] },
                { key: "受精断面", kw: ["受精断面"] },
                { key: "精液归属", kw: ["精液归属", "白浊同化", "白浊"] },
                { key: "孕肚进度", kw: ["孕肚进度", "孕肚孵化巢", "孕肚"] },
                { key: "正字涂鸦", kw: ["正字涂鸦", "涂鸦与烙痕", "正字"] },
                { key: "淫纹烙印", kw: ["淫纹烙印", "淫纹"] },
                { key: "穿刺环饰", kw: ["穿刺环饰", "穿刺铁牢", "穿刺"] },
                { key: "体内道具", kw: ["体内道具", "机械填塞"] },
                { key: "骚口实况", kw: ["骚口实况", "骚口"] },
                { key: "胸部实况", kw: ["胸部实况", "丰乳"] },
                { key: "小穴实况", kw: ["小穴实况", "小穴"] },
                { key: "子宫实况", kw: ["子宫实况", "子宫"] },
                { key: "阴蒂尿道", kw: ["阴蒂尿道", "阴蒂与尿道", "阴蒂"] },
                { key: "屁眼实况", kw: ["屁眼实况", "屁眼"] },
                { key: "穿搭_头饰", kw: ["穿搭_头饰", "头部与面容", "头饰面容", "头饰"] },
                { key: "穿搭_颈部", kw: ["穿搭_颈部", "脖颈与锁骨", "脖颈锁骨", "脖颈"] },
                { key: "穿搭_胸罩", kw: ["穿搭_胸罩", "胸衣与内衬", "胸衣内衬", "胸衣"] },
                { key: "穿搭_上衣", kw: ["穿搭_上衣", "上衣与外衫", "上衣外衫", "上衣"] },
                { key: "穿搭_内裤", kw: ["穿搭_内裤", "底裤与私处", "底裤私处", "底裤"] },
                { key: "穿搭_下装", kw: ["穿搭_下装", "裙裤与臀部", "裙裤臀部", "裙裤"] },
                { key: "穿搭_丝袜", kw: ["穿搭_丝袜", "丝袜与双腿", "丝袜双腿", "丝袜"] },
                { key: "穿搭_鞋子", kw: ["穿搭_鞋子", "鞋履与玉足", "鞋履玉足", "鞋履"] },
                { key: "身份与背景", kw: ["身份与背景", "监控目标与身份", "监控身份"] },
                { key: "肉体外貌", kw: ["肉体外貌", "肉体敏感"] },
                { key: "表里风评", kw: ["表里风评", "社死风评"] },
                { key: "挂牌身价", kw: ["挂牌身价"] },
                { key: "内心独白", kw: ["内心独白"] },
                { key: "当前姿势", kw: ["当前姿势", "姿势与躯体机能", "实时交合姿势"] },
                { key: "cockLove", kw: ["cockLove", "阳具烙印"] },
                { key: "lust", kw: ["lust", "发情中枢"] },
                { key: "corr", kw: ["corr", "人格崩坏"] },
                { key: "shame", kw: ["shame", "羞耻防线"] },
                { key: "obey", kw: ["obey", "意志切除"] },
                { key: "pleas", kw: ["pleas", "脑髓熔断"] },
                { key: "精神沦陷", kw: ["精神沦陷", "脑实质沦陷"] },
                { key: "媚药毒瘾", kw: ["媚药毒瘾", "脑脊液毒瘾"] },
                { key: "破瓜纪念", kw: ["破瓜纪念"] },
                { key: "六孔总账", kw: ["六孔总账", "性交总账"] },
                { key: "高潮总账", kw: ["高潮总账", "高潮与失禁"] },
                { key: "射精总账", kw: ["射精总账", "射精与泌乳"] },
                { key: "露出总账", kw: ["露出总账", "接客与轮奸"] }
            ];

            let matchedCount = 0;
            const maxImgStageByPart = {};
            let maxOverallImgStage = 1;

            const curSpSigForRestore = getSpeciesSignatureFromDna(getLockedAppearanceTags(u, curVars));
            for (let i = cleanAlbum.length - 1; i >= 0; i--) {
                const g = cleanAlbum[i];
                if (!g) continue;
                if (g.speciesSig && g.speciesSig !== curSpSigForRestore && !UNIVERSAL_LOCAL_PARTS.has(g.editKey)) continue;
                const refKeyOrUrl = g.diskPath || g.dbKey || g.src;
                if (!refKeyOrUrl) continue;

                let matchedKey = (g.editKey && (KNOWN_PART_KEYS.includes(g.editKey) || String(g.editKey).startsWith("fetish_") || String(g.editKey).startsWith("client_"))) ? g.editKey : null;
                if (!matchedKey) {
                    const labelStr = `${g.title || ""} ${g.note || ""}`;
                    for (const rule of EXACT_TITLE_RULES) {
                        if (rule.kw.some(w => w.length >= 2 && labelStr.includes(w))) {
                            matchedKey = rule.key;
                            break;
                        }
                    }
                    if (!matchedKey) {
                        for (const pk of dynamicPartKeys) {
                            const pureName = pk.replace(/^(?:fetish_|client_)/, "");
                            if (pureName.length >= 2 && labelStr.includes(pureName)) {
                                matchedKey = pk;
                                break;
                            }
                        }
                    }
                }
                if (matchedKey) {
                    let stgNum = Number(g.stageIdx) || extractStageNumFromKey(refKeyOrUrl) || realStageMap[matchedKey] || 1;
                    g.editKey = matchedKey;
                    g.stageIdx = stgNum;

                    if (stgNum > (maxImgStageByPart[matchedKey] || 1)) maxImgStageByPart[matchedKey] = stgNum;
                    if (stgNum > maxOverallImgStage) maxOverallImgStage = stgNum;

                    const prev = curVars.按钮详情[matchedKey] || {};
                    const nextStageImgs = { ...(prev.stageImgs || {}), [stgNum]: refKeyOrUrl };
                    const prevList = Array.isArray(prev.stageImgList?.[stgNum]) ? prev.stageImgList[stgNum] : [];
                    const nextList = [refKeyOrUrl, ...prevList.filter(x => x !== refKeyOrUrl)];
                    curVars.按钮详情[matchedKey] = {
                        ...prev,
                        imgUrl: refKeyOrUrl,
                        forceLatestImg: refKeyOrUrl,
                        stageImgs: nextStageImgs,
                        stageImgList: { ...(prev.stageImgList || {}), [stgNum]: nextList }
                    };
                    matchedCount++;
                }
            }

            // 🔑 核心升级5：只有当玩家手动点击顶部的「🔄刷图」按钮（showSuccessToast === true），且当前旧聊天的总账全为 0 但找回了高阶图时，才弹窗询问玩家是否需要按图片恢复历史总账！平时绝对不允许自动篡改总账与阶位！
            const curTotalLedger = computeAllOrganDevelopments(curVars).totalLedgerCount;
            if (showSuccessToast && chatLenNow > 1 && matchedCount > 0 && curTotalLedger === 0) {
                if (confirm(`📊 已为【${u}】找回 ${matchedCount} 张历史部位配图！\n检测到当前聊天的【总账次数与器官阶位】为 0，是否需要根据找回的图片自动恢复匹配的历史总账与按钮阶位？\n（注：如果当前是全新清白开局，请点“取消”保持 0 初始态）`)) {
                    normalizeVarsStructure(curVars);
                    curVars.角色创世楼层 = 0;
                    delete curVars.手动总账基准楼层;
                    delete curVars.手动总账基准快照;
                    delete curVars.手动精液基准楼层;
                    delete curVars.手动精液基准快照;
                    curVars.上次清洗楼层 = -1;
                    curVars.已手动清空精液 = false;

                    const effMaxStg = Math.max(maxOverallImgStage, 3);
                    curVars.历史最高崩坏度 = curVars.历史最高崩坏度 || {};
                    const stageToMinScore = [0, 0, 26, 46, 66, 86, 100];
                    const dMult = Math.max(1, getDifficultyProfile().mult);
                    const stageToMinCount = [0, 0, Math.ceil(6 * dMult), Math.ceil(18 * dMult), Math.ceil(40 * dMult), Math.ceil(78 * dMult), Math.ceil(140 * dMult)];
                    const ensureMin = (obj, k, minVal) => { if (safeNum(obj[k], 0) < minVal) obj[k] = minVal; };

                    const vagStg  = Math.max(maxImgStageByPart["小穴实况"] || 1, 3);
                    const wombStg = Math.max(maxImgStageByPart["子宫实况"] || 1, 3);
                    ensureMin(curVars.历史最高崩坏度, "organ_vag", stageToMinScore[vagStg]);
                    ensureMin(curVars.计数.性交, "小穴", stageToMinCount[vagStg]);
                    ensureMin(curVars.历史最高崩坏度, "organ_womb", stageToMinScore[wombStg]);
                    ensureMin(curVars.计数.射精, "内射", stageToMinCount[wombStg]);
                    curVars.体内精液存量.子宫毫升 = (wombStg - 1) * 25;
                    curVars.体内精液存量.小穴毫升 = (wombStg - 1) * 12;
                    ensureMin(curVars.计数.高潮, "总数", stageToMinCount[effMaxStg]);
                    ensureMin(curVars.核心数值, "淫乱恶堕", stageToMinScore[effMaxStg]);
                    ensureMin(curVars.核心数值, "对肉棒好感度", stageToMinScore[effMaxStg]);
                    _organDevCache = { sig: "", res: null };
                    calibrateMentalMetrics(curVars);
                }
            }

            saveSettings();
            saveChatCache(curVars);
            latestStatus = getFallbackData();
            renderBody();

            if (showSuccessToast) {
                showToast(`🔄 刷图完成！已为【${u}】同步挂载 ${matchedCount} 张本局专属配图！`, "success", 3200);
            }
        }

        function injectQuickRefreshImgBtn() {
            const cgBtn = document.getElementById("st-hdr-cg");
            if (!cgBtn || document.getElementById("st-hdr-refresh-img")) return;
            const refBtn = document.createElement("button");
            refBtn.id = "st-hdr-refresh-img";
            refBtn.type = "button";
            refBtn.title = "一键从数据库找回相册图片并同步到所有部位按钮";
            refBtn.style.cssText = "background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;border-radius:6px;padding:3px 7px;font-size:11px;font-weight:bold;cursor:pointer;";
            refBtn.textContent = "🔄刷图";
            refBtn.onclick = (e) => {
                e.stopPropagation();
                restorePartImagesFromGallery(true);
            };
            cgBtn.parentNode.insertBefore(refBtn, cgBtn);
        }

        loadAllImportedImagesToMemory().then(async () => {
            if (Array.isArray(userSettings.reusableImgPool)) {
                let fixedPoolCnt = 0;
                userSettings.reusableImgPool.forEach(p => {
                    if (!p || !p.editKey) return;
                    // 1. 凡是用户手动排过（带有 goldenSnap 黄金基准快照）的图，启动时 100% 强制守护黄金基准，防止任何意外变动！
                    if (p.goldenSnap && typeof p.goldenSnap === "object") {
                        Object.assign(p, JSON.parse(JSON.stringify(p.goldenSnap)));
                        p.isUniversalOrgan = (p.universalMode === "all" || UNIVERSAL_LOCAL_PARTS.has(p.editKey));
                        return;
                    }
                    // 2. 补齐局部镜头解剖签名（不改动原有的 stageNum、isPureClean 或物种）
                    if (!p.partScopeSig) {
                        p.partScopeSig = getPartAnatomySignature(p.editKey, p.fullDna || p.skinDna || p.dna || "", p.wearSig || "");
                        fixedPoolCnt++;
                    }
                });
                if (fixedPoolCnt > 0) saveSettings();
            }

            autoPurgePollutedDBKeys();
            ensureUI();
            injectQuickRefreshImgBtn();
            mountExtensionMenuSwitch();
            executeStoredPatches();
            if (userSettings.enabled) {
                syncFromLatestChat(null);
                restorePartImagesFromGallery(false);
            }
        });

        let activeIsolatedKey = getChatStoreKey();
        let _lastTimerDomSig = "";
        if (window.__stZhjTimer) clearInterval(window.__stZhjTimer);
        window.__stZhjTimer = setInterval(() => {
            // 🔋 极致低消耗保护1：当手机锁屏、切到后台标签页或插件关闭时，0消耗直接休眠跳过！
            if (!userSettings.enabled || document.hidden) return;
            const nowKey = getChatStoreKey();
            if (nowKey !== activeIsolatedKey) {
                activeIsolatedKey = nowKey;
                _lastTimerDomSig = "";
                _organDevCache = { sig: "", res: null };
                _appearMemoCache = { sig: "", res: null };
                sessionRandomSeed = Math.floor(Math.random() * 10000);
                capturedZhjSrcSet.clear();
                curVars = getInitialVars();
                undoHistoryStack.length = 0;
                _dynCtxCache = { sig: "", res: null };
                userSettings.lockedAppearanceTags = "";
                viewingHistoryFloor = null;
                savedLiveClothDurability = null;
                prevSnapshotForDelta = null;
                prevRecordedTiersForAutoGen = {};
                const cached = loadChatCache();
                if (cached) mergeUserCustomizations(curVars, cached, safeCtx()?.chat?.length || 0);
                curVars.专属相册 = Array.isArray(curVars.专属相册) ? curVars.专属相册 : [];
                userSettings.cgGallery = curVars.专属相册;
                const curHeroine = detectProtagonistName(curVars);
                userSettings.lockedAppearanceTags = curVars.档案?.锁定外貌DNA || getLockedAppearanceTags(curHeroine, curVars);
                syncFromLatestChat(null);
                restorePartImagesFromGallery(false);
                return;
            }
            // 🔋 极致低消耗保护2：快速检查 #chat 最后一个消息节点的 HTML 长度与图片数量，如果毫无变化，直接 0 毫秒跳过 DOM 扫描！
            const chatEl = document.getElementById("chat");
            const lastMesEl = chatEl?.lastElementChild;
            const curDomSig = lastMesEl ? `${chatEl.childElementCount}_${lastMesEl.innerHTML.length}_${lastMesEl.querySelectorAll("img").length}_${isGeneratingImageBusy}` : "empty";
            if (curDomSig === _lastTimerDomSig) return;
            _lastTimerDomSig = curDomSig;

            scrubRawBlocksFromChatDOM(false);
            scanChatImagesForZhiHuiJi();
        }, 900);

        let lastMsgSyncTimestamp = 0;
        window.__stOnChatChanged = () => {
            sessionRandomSeed = Math.floor(Math.random() * 10000);
            _organDevCache = { sig: "", res: null };
            _appearMemoCache = { sig: "", res: null };
            _dynCtxCache = { sig: "", res: null };
            userSettings.lockedAppearanceTags = "";
            capturedZhjSrcSet.clear();
            autoGenQueue.length = 0;
            prevRecordedTiersForAutoGen = {};
            curVars = getInitialVars();
            userSettings.cgGallery = [];
            undoHistoryStack.length = 0;
            viewingHistoryFloor = null;
            savedLiveClothDurability = null;
            prevSnapshotForDelta = null;
            if (!userSettings.enabled) return;
            setTimeout(() => {
                syncFromLatestChat(null);
                restorePartImagesFromGallery(false);
            }, 280);
        };
        window.__stOnMessageReceived = () => {
            if (!userSettings.enabled) return;
            // 🛡️ 铁律护盾：后台生图期间以及生图刚结束的 3.5 秒内，严禁触发消息重扫，防止生图伪造的渲染事件把当前配图和等级洗掉！
            if (isGeneratingImageBusy || (Date.now() - lastImageGenFinishTime < 3500)) return;
            const now = Date.now();
            if (now - lastMsgSyncTimestamp < 1500) return;
            lastMsgSyncTimestamp = now;

            setTimeout(async () => {
                if (isGeneratingImageBusy || (Date.now() - lastImageGenFinishTime < 3500)) return;
                syncFromLatestChat(null);
                if (userSettings.autoCallApiOnNewMsg && userSettings.apiUrl && userSettings.apiKey) {
                    await triggerSubApiUpdate(null);
                }
                curVars.待同步场外变动 = [];
                delete curVars.本轮后台静默指令;
                saveChatCache(curVars);
            }, 350);
        };
        window.__stOnPromptReady = (evData) => {
            if (!userSettings.enabled) return;
            const u = detectProtagonistName(curVars);
            const inj = buildPromptInjection(u, curVars);
            if (evData && Array.isArray(evData.chat)) {
                const alreadyIn = evData.chat.some(m => String(m?.content || "").includes("[系统后台只读状态参考"));
                if (!alreadyIn) evData.chat.push({ role: "system", content: inj });
            }
        };

        const attachTavernEvents = () => {
            const ctx = safeCtx();
            if (!ctx?.eventSource || !ctx?.event_types) { setTimeout(attachTavernEvents, 1200); return; }
            if (window.__stEventsAttached) return;
            window.__stEventsAttached = true;

            if (ctx.event_types.CHAT_CHANGED) {
                ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => window.__stOnChatChanged && window.__stOnChatChanged());
            }
            const evs = [ctx.event_types.CHARACTER_MESSAGE_RENDERED, ctx.event_types.MESSAGE_RECEIVED].filter(Boolean);
            evs.forEach(ev => {
                ctx.eventSource.on(ev, () => window.__stOnMessageReceived && window.__stOnMessageReceived());
            });
            if (ctx.event_types.CHAT_COMPLETION_PROMPT_READY) {
                ctx.eventSource.on(ctx.event_types.CHAT_COMPLETION_PROMPT_READY, (evData) => window.__stOnPromptReady && window.__stOnPromptReady(evData));
            }
        };
        attachTavernEvents();

        window.ST_V10_COMPLETE_FLAG = true;
        window.ST_V20_COMPLETE_FLAG = true;
        console.log("✅ [状态栏 1.0 · 终极完美修复版] 加载成功！");
    } catch (err) {
        showDiagnosticError("初始化崩溃", err, "请检查代码是否已完整首尾拼接！");
    }
})();
