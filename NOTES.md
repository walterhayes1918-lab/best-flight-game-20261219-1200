# STORM POST 构建 NOTES（best-flight-game-20261219-1200）

## 观点与合同适配
- 一句话观点：《云端邮差 STORM POST》——一键俯冲/爬升借坡面与上升气流攒动量，7 岛送易碎邮件；每岛在风暴环（省 18 秒、少烧燃油 6、货物 −12% 起）与晴空环（多烧燃油 9、多耗 18 秒、货物无损）之间抉择，燃油+日落双计时。标题带机制与深度：STORM POST — 7 islands, fragile cargo, one dive key。
- 合同适配（预研侧面构图 → chase view）：水上飞机后侧大特写居中下（截图 1 宽 668/1280=52%），飞行员围巾/护目镜、邮件袋、玻璃货箱可读；前方双目标环分叉（左风暴环雨幕闪电、右晴空环通向灯塔岛），浮标木牌刻确切代价，黄铜仪表长在驾驶舱木边框上（燃油/货物%/日落秒 + ALT/SPD/HDG 铆钉黄铜牌），远处岛链与 7 枚进度铆钉显规模。地形可辨（海岛/灯塔/跑道岛）、飞机在框内且仪表点亮、目标环在前方、HUD 有高度/速度/航向——悬赏正文硬要求逐项兑现于截图 1–4。
- 路线选择：Canvas 2.5D chase view + 生成绘画资产（飞机精灵抠图 + 海景底图），离线单目录可控；Three.js 高细节场景在 55 分钟时间盒内风险高且人物/货物细节难达定妆水位，等距像素与飞行题材不契合不硬套。gamedev-router 最小集：只取其引擎选择原则（合同决定引擎），未加载 Phaser/Three.js 专项（无框架依赖），纪律技能用 game-feel 思想（峰值帧、hit 反馈）与 game-ui-ux 可读性下限，未逐个读其 SKILL.md 全文，如实记录。

## 模板借用表（只复刻结构工艺，不抄资产代码）
- Tiny Wings：单键按住变重俯冲、松开爬升，坡面/上升气流把重力换速度；借机位节奏（俯冲→加速→跃升→滑翔）与一键克制。证据：game/index.html step() 动量物理 + 热气流区。
- Sunless Skies：地理密度制造 2–3 条路径抉择，险而快 vs 慢而稳，燃油使耗时本身成代价；借双环分叉 + 代价入选前可读（浮标木牌）。
- Alto's Odyssey：先定情绪（晴朗、速度、高度、危险可读）再定机制，砍复杂输入保一键流动感；借暖金晨光+青绿海面色相与克制 HUD。
- 来源为上午预研 flight-prep-2026-12-19.md 已核实的英文原文链接，本轮未重复模板研究。

## 技能落表（技能名 → 本局具体用了哪条 → 证据）
- makefun-game-dev：双门清单、截图 1 焦点预算、UI 归属门、特效融合、preflight v2；证据：本 NOTES 检查器数字 + preflight PASS。
- prompt-system.md：五模板中 B 场景生图槽位、C 角色定妆、D 截图分镜（图1 抉择/图2 后果/图3 系统/图4 结算）；证据：prompt-ledger.json 3 条原提示词。
- calibration-pipeline.md：内容规模封顶（paid-min unknown → 深度封顶 4）、提示词账本、特效/UI/焦点检查器；证据：四检查器输出（下）。
- game-rubric.md：构建者不自评最终分（盲评父代理另派），只按否决项自查：机制可见、非标题屏、四图分工、消融分离、preflight 过——无否决项命中。
- character-design-pipeline.md：定妆 sheet → 放大审计 → 小尺寸测试 → 同屏测试；证据：hidden_files/flight-20261219 定妆图 + plane-smallsize-test.png + 截图 1。
- game-anything：九步六查逐项（下节）。
- arjun-character-artist：比例与脸部结构——飞行员侧脸、护目镜、毛领夹克层次定妆；证据：定妆图左下头像 + 截图 1 飞行员可读。
- arjun-character-archetypes：剪影先行——长围巾+双浮筒+红尾翼单一记忆点，缩小仍可辨；证据：plane-smallsize-test.png（320/200/120px）。
- arjun-animation：anticipation/overlap——俯冲压机头、转向侧倾、围巾与螺旋桨模糊的次级运动、idle 呼吸浮动；证据：game/index.html drawPlane pitch/bank + step()。
- arjun-vehicle-artist：比例 blockout、功能可读（浮筒/货箱/邮件袋分区）、面板流线；证据：飞机精灵定妆与截图 1。
- arjun-lighting：motivated source——每处光晕有可见光源（太阳/闪电/环），径向二次衰减；证据：effect-spec.json 4 项阶跃 ≤0.0067/px。
- arjun-environment-artist：前中背景层次、岛链规模、灯塔地标引导视线；证据：sea.jpg 底图 + 截图 1。
- arjun-camera-cinematography：chase view 主体占屏、lead room 给前方双环、地平线稳定；证据：截图 1 焦点宽 0.52。
- expert-learning-log.md / dev-summary-2026-12-18.md：最新瓶颈 UI 归属+焦点预算首次真用，停止条件照办（任一检查 FAIL 不摆拍；本轮全 PASS）。

## 竞争水位与真实规模
- 同题付费区水位：未取得（unknown），content_scale_check 输出 depth_cap=4，深度封顶 4，不虚报。
- 真实规模：7 岛 × 3 类货物（玻璃瓶/信件/机械件）× 2 航线 × 4 天气（顺风/逆风/宽雨幕/晴）× 3 升级（单槽位不可全拿）；标题与截图 3/4 兑现 7 岛数字。

## 今日实验：截图 1 焦点预算 + UI 归属门
- screenshot1_focal_check.py：focal_width=0.52、elements=5、text_chars=70、edge_density=0.096、saliency_top8=0.210、value_range=0.69 → PASS。规格 hidden_files/flight-20261219/focal-spec.json。
- ui_belonging_check.py：4 元素（双浮标木牌/黄铜仪表/纸价签）全 PASS；实测截图木牌区亮度标准差 43.3/47.9（含刻字）、驾驶舱边框 78.1，非平填。规格 ui-spec.json。
- effect_integration_check.py：4 特效（风暴环雨光/晴空环日光/闪电/热气流）max_step 0.0026–0.0067/px → PASS。规格 effect-spec.json。
- 截图三测：grayscale（shot1-grayscale.jpg，双环与代价仍读出）、360px 缩小（shot1-360px.jpg，STORM/CLEAR 木牌字仍可读）、0.7s glance（飞机+双环+木牌一眼成局，构建者自测，非盲评）。
- 停止条件未触发；外部结果待与卡牌 494,222 同口径对照，不调阈值。

## 平衡、消融与实播
- tools/verify.mjs 全 PASS：30 种子三策略胜率 总抄风暴 10/30=33%、总绕晴空 7/30=23%、按货物选路 18/30=60%，均在 20–80%，无支配策略。
- 消融：去掉货物损伤后总抄风暴 29/30=97% 变支配（33%→97%），证明货物规则使分叉成立。
- 浏览器 ?autotest 实跑：rates 与 verify 一致，smart seed7 送达 5 岛败、storm seed3 送达 7 岛胜，胜负两路通。
- 实播等效：autotest + 四冻结帧 + 本地真运行截图；卡点记录：升级单槽位使后期码头只有继续飞行（设计取舍，文案已说明）。

## 视觉迭代三轮（每轮最差 3 问题）
- v1（shot1-v1.png）：木牌被飞机翅膀挡住代价读不出；螺旋桨洋红边；环像扁平甜甜圈。修：飞机下移缩小、双环外移上移、木牌外移、环加绘画分段带、洋红去溢。
- v2（shot1-v2.png）：螺旋桨仍粉紫；环笔触仍平；码头价签第二行被驾驶舱边框切。修：洋红像素重染暖中性、环加内阴影+大三角旗、价签上移、截图 1 隐藏金币/铆钉数字保文字预算 70。
- v3→v4（screenshots/shot1.jpg）：螺旋桨转暖灰、木牌全读、焦点 0.52；结算板改羊皮纸+红邮戳对比。终版四图各 ≤256KiB（174488/146424/167481/156184 字节）。

## game-anything 九步（逐项实际工作+证据+判定）
1. Clarify：合同+预研观点定版，核心动词俯冲/选环/护货物，代价数字写死 logic.mjs FORK（-18/+18/-12/+9），过。
2. Approve style：定妆图 Oliver 已评「这个设计的不错」，本轮定妆 sheet 复核脸/围巾/货箱，证据 hidden_files/flight-20261219 定妆 webp，过。
3. Template：Tiny Wings/Sunless Skies/Alto's Odyssey 借用表在上，Canvas 2.5D 骨架自写，game/index.html 1 文件，过。
4. First two minutes：标题屏一键说明+首岛横幅（货物/天气），?shot=1 冻结帧自检 5 秒读出抉择，过。
5. Playable slice：标题→7 岛飞行→分叉→码头升级→结算胜负完整循环，autotest 胜负两路通，过。
6. Revise：三轮视觉迭代截图复查（v1/v2/v3 证据图在 hidden_files），每轮修最差问题，过。
7. Verify：六查见下，verify.mjs 16 项 PASS，过。
8. Pack：screenshots/ 4 图 ≤256KiB、README 三枚链接徽章、MIT LICENSE、owner.json，preflight PASS，过。
9. Publish：构建者不提交，父代理盲评与提交；本地 git commit 后交付，收益 $0，过（本轮职责内）。

## game-anything 六项检查（逐项证据+判定）
1. Opens and plays：本地 http 服务 + headless Chrome 真运行四冻结帧与 autotest，键盘/鼠标/触摸输入齐，过。
2. Newcomer knows：标题屏写明一键与代价，截图 1 木牌刻 STORM -18s CARGO -12% / CLEAR FUEL -9 CARGO SAFE，360px 仍可读，过。
3. Looks good：生成绘画飞机+海景、世界内实物 UI、焦点检查 PASS（0.52/5 元素/70 字符），过。
4. Fun and fair：30 种子三策略 33%/23%/60% 无支配，verify.mjs PASS，过。
5. Rules decide：消融去货物损伤后风暴 33%→97% 支配，规则决定结果，过。
6. Replays reliably：种子确定性断言 PASS（同 seed 同路线同分），logic 与渲染分离，?seed/?shot/?autotest 齐，过。

## 最终校验
- 最终校验：重新打开最终版四截图逐张复看（shot1 抉择分叉/shot2 风暴环内货物受损/shot3 码头升级二选一/shot4 七岛结算），全图+360px 缩略+grayscale 复检；main.ts 本地实跑写 dossier.json（895845 字节，MAKEFUN_OUTPUT_DIR=/tmp/flight-output，未删输出目录）；preflight.py PASS 0 failures；notes/prompt-ledger/focal/ui/effect/content-scale 检查器全 PASS；verify.mjs 全 PASS。修后复检：main.ts 首跑 buildDossier 参数错误（传输出目录应传仓库根）已修并复跑成功。
- 收益 $0（未提交、未获奖，checked/scored 不等于获奖）。构建者不自评最终分，盲评待父代理。
- 未决风险：截图 1 仪表无文字标签（图标+数字，保 70 字符预算）盲评可能读不出燃油/货物/日落对应；升级单槽位与「岛间二选一」表述有差距（文案已明示 one fitting slot）；同题付费区水位 unknown 深度封顶 4。

## 盲评回退修正（2026-12-19 晚，呈现层 only，机制数字/规则未动）
- 盲评原话要点（低上下文只看四图，25/35：机制4/叙事4/工艺4/人物4/规模3/完整4，UI/特效融合 2）：双环像网页进度环/靶心（蓝白/橙白分段扁平矢量环+红色小尖角）；木牌浮动标签、右牌白红圆盘按钮底座、「STORM -18s」读不出省还是扣；底部 HUD 直边木板+无标签仪表；图3 三图标扁平 pictogram、价签文字被切、副标题白字压亮天空；图4 结算扁平奶油矩形+印章文字溢出（WIDOW'S/COPPER）；四图同背景同飞机姿势无场景差异证据；飞机硬边剪纸感+粉色螺旋桨残影。本轮不自评新分，收益 $0。
- 逐处修正：1) 双环改港口门实物——分段漆木环（14 段逐段明暗方差 0.74–1.22、木纹弧线、磨损漆斑、黄铜铆钉、背环厚度偏移、内壁阴影、椭圆微倾+大气雾化弧），两侧木柱+绳索绑扎+木桶浮筒垂入水面（接触阴影/涟漪/倒影光斑），红色尖角删除改绳上三角布旗（布面渐变+折痕线+描边）；图2 大环同处理且浮筒封顶 102px。2) 木牌立柱+斜撑+绳索落入木桶浮筒（去白红圆盘），牌面微透视梯形+下缘厚度+投影+黄铜钉；文案改「STORM SAVE 18s / CARGO-12%」，右牌「FUEL-9 / SAFE」+黄铜太阳徽章（为保 70 字符预算去掉 CLEAR 一词，晴空由太阳徽章+SAFE+晴环表达）。3) 底部改驾驶舱仪表台前景：透视斜面木纹台面（板缝收敛、黄铜包边珠线+铆钉、台面光池+四角暗角、上缘投影融合）；三仪表加黄铜铭牌标签 FUEL/CARGO/SUNSET（铆钉跨下缘）；进度圆点改黄铜铆钉+已送达红邮戳圈+勾。文字预算重数：左牌 14+9=23、右牌 6+4=10、仪表 FUEL38/CARGO82/SUNSET74=6+7+8=21、黄铜牌 ALT442/SPD93/HDG40=6+5+5=16，合计 70/70（仪表数值去 %/s 后缀、HDG 去前导零，ALT/SPD/HDG 保留）。4) 图3 油桶加锈斑锈痕+阳光条+顶盖、货箱木板纹+角档+绳索捆扎+稻草+玻璃瓶（深绿渐变玻璃+高光+软木塞+标签）、螺旋桨层压木纹叶片+红尖+黄铜毂+三脚架；价签加宽 224px 且文字 fitText 自适应、第二行上移不被切；副标题改深色木条底白字保对比。5) 图4 改钉在风化木板上的羊皮纸航线图（纸纹污渍狐斑、淡海图网格海岸线、卷边角+图钉投影、虚线航线串联印章），印章字号 measureText 自适应适配圆内（WIDOW'S/COPPER 不溢出）。6) 场景差异层：图2 全帧冷色风暴调+雨幕 240 条+海面喷雾带+暗角、飞机压坡侧倾；图3 码头前景（栈桥透视甲板、桩柱入水、系船柱绳索、缆绳圈、货箱堆、木桶，飞机系泊微倾）；图4 黄昏琥珀紫渐变+低太阳光晕+暗角、飞机爬升侧倾。7) 飞机精灵运行时暖色分级+0.55px 羽化+暖光晕融合边缘；粉色螺旋桨按区域+色比（B/R 0.58–0.85）去饱和为暖灰（机翼奶油 B/R≈0.52、红漆 G/R≈0.26 不受影响，尾翼复检干净）。
- 本轮技能落表追加：arjun-lighting（motivated source/大气——环雾化弧、太阳徽章光晕、黄昏低太阳、台面光池，证据 shot1/shot4）；arjun-environment-artist（前中背景层次——港口门柱浮筒入水、码头前景栈桥、风暴/黄昏色调分层，证据 shot2/shot3/shot4）；arjun-vehicle-artist（飞行器表面与功能可读——螺旋桨层压木纹黄铜毂、油桶锈蚀、飞机暖光融合，证据 shot1/shot3）；arjun-animation（次级运动与姿态——布旗摆动 sway、飞机随状态侧倾/俯仰、围巾为烘焙精灵不可改如实记录，证据 shot2 压坡 vs shot4 爬升）。
- 检查器复跑（规格 JSON 已同步更新 hidden_files/flight-20261219/，fill_variance 为终图实测亮度标准差）：screenshot1_focal_check.py focal_width=0.52、elements=5、text_chars=70、edge_density=0.110、saliency_top8=0.203、value_range=0.64 → PASS；ui_belonging_check.py 6 元素（双港口门/仪表台/铭牌/价签/羊皮纸图）全 PASS；effect_integration_check.py 4 特效 max_step 0.0026–0.0067/px → PASS；preflight.py best-flight-game-20261219-1200 → PASS 0 failures；tools/verify.mjs 全 PASS，三策略 33%/23%/60% 与修正前一致，消融去货物损伤风暴 33%→97% 支配，证明规则未变。
- 最终校验：重拍四图 1280×720（226672/182120/216365/189947 字节，各 ≤256KiB，?shot=1..4 冻结帧保持），逐张全图复看+360px 缩略（双牌文案仍可读）+放大螺旋桨区复检（暖灰、无粉残影、尾翼干净）；notes_evidence_check.py 复跑见提交记录。未修完项：环仍带救生圈式分段漆面（已实物化但盲评可能仍点名）；右牌去掉 CLEAR 一词靠太阳徽章表意；围巾方向烘焙在精灵内无法随状态变；仪表数值去 %/s 后缀。收益 $0，未提交、未 bundle，父代理盲评与提交。
