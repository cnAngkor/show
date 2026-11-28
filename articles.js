// 提示词：
// 任务：生成JS模板字符串内使用的HTML正文片段。
// 约束：
// 1. 只输出HTML，不要content=、不要JS代码、不要```标记；
// 2. 禁止内容里出现反引号`；
// 3. 超链接<a>必须加 target="_blank"；
// 4. img标签写上alt描述，使用picsum图片链接；
// 5. 支持段落、二级标题、三级标题、有序列表、无序列表、引用块、粗体、斜体、行内代码；
// 6. 排版段落间距符合网页阅读习惯。
// 文章主题：【文章主题】
const articles = [
{
title:"置顶：科技新闻",
date:"2026-11-28",
desc:"科技、经济、生活",
content:`
<h2>今日科技圈热点：太空计算升空，AI交易回暖</h2>

<p>2026年11月28日，科技圈在周五的忙碌中迎来多条重磅消息。从北京发布太空数据中心试验平台，到美股AI板块集体反弹，再到华为芯片出海与巨头人事震荡，今日的热点既指向遥远的轨道，也落在现实的产线与财报之中。以下是今日值得关注的科技要闻。</p>

<h3>太空计算从验证走向组网，北京发布在轨试验平台</h3>

<p>北京市今日正式发布太空数据中心在轨技术试验平台。这一动作紧随2026世界计算大会释放的信号：中国预计到2030年建成千星规模太空计算商用组网，在轨算力达万P级。与此同时，美国联邦通信委员会（FCC）主席卡尔公开表态，称市场对地面数据中心的悲观情绪已经见顶，太空数据中心很可能成为地球数据中心的绝佳补充。此前FCC已授权SpaceX为AI计算部署多达100万颗卫星。天地一体化算力体系的竞争，正在从技术验证阶段加速滑向规模化部署的前夜。</p>

<h3>美股AI交易全面回暖，芯片与存储板块领涨</h3>

<p>隔夜美股三大股指集体收高，纳指大涨2.31%，费城半导体指数涨近5%。AI龙头Anthropic收涨10.98%，股价重回90美元上方；存储与光通信板块表现尤为强势，闪迪涨近16%，美光科技、SK海力士均涨超7%。热门中概股同步走强，知乎因与DeepSeek达成内容合作，美股收涨8.76%。市场情绪的回暖在一定程度上缓解了此前对AI资本开支放缓与举债融资风险的担忧，但分析人士仍提醒，利率预期与中期选举后的政策变数尚未完全定价。</p>

<h3>华为昇腾芯片进入韩国市场，国产算力出海迈出实质一步</h3>

<p>据韩国媒体披露，华为已通过当地分销渠道在韩国销售昇腾950系列AI芯片，并向客户推介Atlas 950超节点。此次进入韩国市场的包括侧重推理的950PR与支持训练及推理解码的950DT，一套Atlas 950超节点最多可连接8192颗950DT芯片。在海外出口管制持续收紧的背景下，国产AI芯片以超节点整体方案的形式切入成熟半导体市场，其后续表现值得持续观察。</p>

<h3>SAP启动大规模重组，AI转型伴随万人裁员</h3>

<p>企业软件巨头SAP正制定一项裁减至少1万个岗位的计划，以推动软件业务向人工智能时代转型。知情人士称，此次重组将影响至少9%的全球员工。SAP在声明中表示，将持续审视组织架构以确保与战略和客户需求一致。这并非孤例：从Salesforce到Workday，传统软件厂商在AI原生应用的挤压下正被迫重构成本结构。SAP的举动表明，AI对白领岗位的替代效应正在从边缘创新蔓延至核心ERP领域。</p>

<h3>具身智能落地提速：智元机器人进入精密装配产线</h3>

<p>智元今日宣布，旗下机器人精灵G2在龙旗科技产线的部署取得新突破。在质检上下料工序稳定运行的基础上，G2已正式承担喇叭BOX安装任务并实现并线生产。从搬运、质检到精密装配，具身智能正在消费电子制造场景中逐步跨越“演示可行”与“产线可靠”之间的鸿沟。与此同时，世界计算大会上传出的信息显示，具身智能有效数据供需缺口仍达两个数量级，真机数据采集成本高企仍是规模化的主要瓶颈。</p>

<h3>其他值得关注的消息</h3>

<ul>
<li><strong>腾讯混元发布3D大模型Hy3D 3.6</strong>：重点优化高模与PBR材质贴图生成能力，已上线腾讯云Token Hub对外提供API服务。</li>
<li><strong>OpenAI反诉苹果</strong>：指控苹果通过回聘员工获取其未发布硬件设备的机密信息，苹果方面否认指控。</li>
<li><strong>小红书披露AI治理数据</strong>：今年以来处置AI仿冒名人、虚假人设等违规笔记合计超18万篇，并配合警方抓捕相关犯罪团伙。</li>
<li><strong>长鑫科技将纳入科创50</strong>：上交所与中证指数公司公布新一轮样本调整，长鑫科技与拓荆科技、源杰科技分别调入科创50和上证50，12月11日生效。</li>
</ul>

<blockquote>从太空数据中心到产线上的机械臂，从SAP的万人裁员到昇腾芯片的出海，今日的科技热点共同勾勒出一个清晰的轮廓：算力基础设施正在挣脱地面的物理约束，而AI对产业结构的重塑，才刚刚进入深水区。</blockquote>
`
}
,
{
title:"国际局势",
date:"2026-11-28",
desc:"社会",
content:`
<h2>今日国际局势：中东暗流涌动，俄乌冬季博弈开局</h2>

<p>2026年11月28日，国际局势在多个热点地区 simultaneously 呈现紧张态势。科威特遭遇无人机袭击引发外交连锁反应，加沙地带的定点清除与幸存事件交织，俄乌双方则在冬季来临前加紧调整战线。以下是今日值得关注的国际要闻。</p>

<h3>科威特无人机袭击震动海湾，联合国紧急发声</h3>

<p>当地时间11月26日，针对科威特的无人机袭击造成两名意大利公民死亡，一名科威特公民和一名巴基斯坦公民受伤。联合国秘书长古特雷斯于27日通过发言人发表声明，对袭击予以谴责，并向遇难者家属致以慰问。古特雷斯对该地区局势持续升级“深感担忧”，呼吁各方保持克制，避免采取任何可能破坏地区和平与安全、危及正在进行的外交努力的行动。他重申，对话与外交仍然是实现该地区持久和平的唯一可行途径。</p>

<p>事态并未止步于谴责。科威特已就此次无人机袭击事件召见伊朗大使，显示海湾国家正将矛头指向德黑兰。伊朗外长则回应称事件“疑点重重”，表示愿意合作查明原因。这一外交摩擦发生在敏感节点，为本已复杂的中东安全格局增添了新的不确定性。</p>

<h3>加沙：以军定点清除持续，哈马斯领导人之子险中逃生</h3>

<p>加沙地带的军事行动与政治暗杀仍在交替上演。哈马斯高级官员纳伊姆27日证实，哈马斯领导人哈亚的儿子当天凌晨在加沙城里马尔社区一处公寓遭以军空袭，但本人及其家人均在袭击中幸存。纳伊姆将此次袭击定性为“国家恐怖主义”，并警告称只要以色列持续此类行动且不受追究，中东地区就无法实现真正的安全与稳定。</p>

<p>同日，以色列国防军发表声明称，以军上周在加沙地带打死4名哈马斯成员，其中包括哈马斯“努赫巴”部队副指挥官优素福·阿伊迪，并摧毁4个武器库。此前，以总理内塔尼亚胡已确认打死哈马斯经济和教育部门负责人哈立德·阿布·纳达。哈马斯方面则指责以军的“系统性暗杀”是对停火协议的“公然违反”。一边是定点清除的持续推进，一边是高层亲属的险中逃生，加沙局势的脆弱平衡正被反复拉扯。</p>

<h3>俄乌战场：南线补缝与北线反压，冬季战役轮廓初现</h3>

<p>随着冬季临近，俄乌双方均在为封冻期的军事行动抢占有利位置。在南线扎波罗热方向，俄军东部集群于11月24日拿下巴尔维诺夫卡村，将此前沿韦尔赫尼亚特尔萨河右岸的防线缺口补上，使沃斯克列先卡、瓦西里科沃与巴尔维诺夫卡连成一片。这一战术动作虽非重大突破，但理顺了俄军的沿河防线，为后续轮换和补给提供了便利。</p>

<p>北线苏梅方向则呈现相反态势。乌军在此集结了约三个旅的预备队，向奥列克西伊夫卡、瓦拉奇诺一带的俄军缓冲区施加压力。俄空天军以FAB重磅炸弹回应，试图遏制乌军的反压势头。与此同时，俄军宣布对乌克兰国防工业设施、交通基础设施及后勤网络发动了无人机集群打击，打击范围扩展至黑海区域；乌方则确认部分设施受损。</p>

<p>在外交层面，乌克兰外长瑟比加27日表示，乌方已向合作伙伴提交关于黑海潜在停火条件的提案，正在等待俄方回应。然而，战场上的冬季布局与谈判桌上的试探同步进行，短期内达成实质进展的前景并不明朗。</p>

<h3>其他值得关注的动态</h3>

<ul>
<li><strong>英国政府网站遭网络事件</strong>：英国工作与养老金部宣布，在发现影响系统的“网络事件”后，已下线部分在线服务，正与国家网络安全中心合作调查并尽快恢复。</li>
<li><strong>西班牙海域移民船悲剧</strong>：一艘从冈比亚出发的移民船在西班牙耶罗岛附近海域被发现漂流，造成14人死亡，90人获救。初步调查显示发动机在被发现前三天已故障。</li>
<li><strong>斯洛伐克罗姆人定居点火灾</strong>：斯洛伐克普雷绍夫地区一罗姆人定居点发生火灾，造成3名儿童死亡，14座房屋被毁，约50名儿童无家可归。</li>
</ul>

<blockquote>从中东的无人机残骸到黑海的停火提案，从加沙的定点清除到苏梅的冬季布阵，今日的国际局势呈现出一种共同的节奏：各方都在为即将到来的变局抢占身位，而外交渠道的试探与战场上的动作，不过是同一枚硬币的两面。</blockquote>
`
}
,
{
title:"使用说明",
date:"2026-10-1",
desc:"如何使用本站",
content:`
<h2>个人资源分享网站使用说明</h2>
<p>欢迎访问本站！这是一个部署在 <strong>GitHub Pages</strong> 上的个人资源分享站点，用于整理和分享我收集的各类学习资料、工具与素材。为了让你更快上手，请花几分钟阅读以下说明。</p>

<h3>一、网站能做什么</h3>
<p>本站主要提供以下类型的内容：</p>
<ul>
  <li>学习笔记与教程文档</li>
  <li>常用软件与开发工具安装包</li>
  <li>设计素材、图标与字体资源</li>
  <li>开源项目推荐与配置文件模板</li>
</ul>
<p>所有资源均以静态文件形式托管，访问速度快，且无需注册登录。</p>

<h3>二、如何浏览与下载</h3>
<ol>
  <li>选择你感兴趣的<strong>内容</strong>。</li>
  <li>点击资源标题，进入详情页查看说明。</li>
  <li>点击页面中的<strong>下载按钮</strong>或文件链接即可获取资源（部分没有）。</li>
  <li>若文件较大，建议使用下载工具，并注意核对文件<em>校验值</em>。</li>
</ol>


<h3>三、常见问题</h3>
<p><strong>1. 下载链接失效怎么办？</strong><br>由于 GitHub Pages 的静态特性，部分外链可能因源站调整而失效。你可以通过<a href="https://github.com" target="_blank">GitHub 仓库</a>提交 Issue，我会尽快修复。</p>
<p><strong>2. 资源可以商用吗？</strong><br>除非特别注明，本站分享的资源仅供个人学习与研究使用。商用请自行联系原作者获取授权。</p>
<p><strong>3. 如何反馈问题或建议？</strong><br>欢迎在仓库中提交 Issue，或发送邮件至示例邮箱。你的反馈会让本站变得更好。</p>

<h3>四、免责声明</h3>
<p>本站所有资源均来自互联网公开渠道或本人原创整理，仅供学习交流，请于下载后 <strong>24 小时内</strong> 删除。若无意侵犯了你的权益，请及时联系我，我会立即处理。</p>
<p>感谢你的访问，祝你使用愉快！</p>
`
}
,
{
title:"友情链接",
date:"2026-09-30 上传",
desc:"常用网站链接",
content:`
<h2>友情链接说明</h3>

<p>以上链接均为各平台<strong>官方主站</strong>，推荐优先通过官方渠道访问，以确保账号安全与内容正版。</p>

<ul>
  <li><strong>视频与社交</strong>：哔哩哔哩、抖音提供视频内容消费与创作服务；</li>
  <li><strong>阅读与学习</strong>：番茄小说为免费网文阅读平台，多邻国提供语言学习课程；</li>
  <li><strong>开发工具</strong>：Python 为编程语言官网，Visual Studio Code 为代码编辑器官网；</li>
  <li><strong>搜索引擎与综合服务</strong>：谷歌、微软、腾讯网分别为搜索、软件生态与新闻门户的入口。</li>
</ul>

<blockquote>
  <p>建议将这些链接添加至浏览器书签，方便日常快速访问。若发现链接失效或跳转异常，请以平台 App 或官方公告为准。</p>
</blockquote>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://www.bilibili.com/favicon.ico" alt="哔哩哔哩图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">哔哩哔哩</p>
    <p style="margin:0;font-size:14px;color:#666;">国内知名的视频弹幕网站，涵盖动画、番剧、游戏、知识、生活等多元内容分区，年轻用户聚集的文化社区。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.bilibili.com/" target="_blank">www.bilibili.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://www.douyin.com/favicon.ico" alt="抖音图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">抖音</p>
    <p style="margin:0;font-size:14px;color:#666;">短视频记录与分享平台，用户可通过短视频记录生活点滴，涵盖娱乐、知识、电商、直播等多种场景。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.douyin.com/" target="_blank">www.douyin.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://ts4.tc.mm.bing.net/th/id/OIP-C.y3I7LNs1Yy0rBSjNJHQo3AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="多邻国图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">多邻国</p>
    <p style="margin:0;font-size:14px;color:#666;">全球流行的语言学习平台，以游戏化方式提供英语、日语、法语、西班牙语等多语种课程，免费且科学有效。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.duolingo.com/" target="_blank">www.duolingo.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://ts4.tc.mm.bing.net/th/id/OIP-C.-ecn234u43SLC-vPZu_ofgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="番茄小说图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">番茄小说</p>
    <p style="margin:0;font-size:14px;color:#666;">字节跳动旗下的免费网文阅读平台，提供海量正版小说资源，涵盖都市高武、悬疑脑洞、豪门总裁、玄幻仙侠等热门分类。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://fanqienovel.com/" target="_blank">fanqienovel.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://www.python.org/static/favicon.ico" alt="Python图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">Python</p>
    <p style="margin:0;font-size:14px;color:#666;">一种易学易用的通用编程语言，广泛应用于数据科学、人工智能、Web开发、自动化脚本等领域，拥有庞大活跃的社区生态。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.python.org/" target="_blank">www.python.org</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://code.visualstudio.com/favicon.ico" alt="Visual Studio Code图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">Visual Studio Code</p>
    <p style="margin:0;font-size:14px;color:#666;">微软出品的免费开源代码编辑器，轻量但功能强大，支持 Windows、macOS 和 Linux 平台，通过丰富插件可适配几乎所有主流编程语言。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://code.visualstudio.com/" target="_blank">code.visualstudio.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://ts1.tc.mm.bing.net/th/id/OIP-C.8ejT325Sn_NQakb9Hv2G5QHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="谷歌图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">谷歌</p>
    <p style="margin:0;font-size:14px;color:#666;">全球最大的搜索引擎公司，提供搜索、地图、邮箱、云盘、翻译、办公套件等互联网服务，同时也是 Android 系统和 Chrome 浏览器的开发者。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.google.com/" target="_blank">www.google.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://www.microsoft.com/favicon.ico" alt="微软图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">微软</p>
    <p style="margin:0;font-size:14px;color:#666;">全球领先的科技公司，旗下拥有 Windows 操作系统、Office 办公套件、Azure 云服务、Surface 硬件以及 GitHub 等核心产品与服务。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.microsoft.com/" target="_blank">www.microsoft.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://ts1.tc.mm.bing.net/th/id/OIP-C.MPL812O4BGYHlAiTyhfGHQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="腾讯网图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">腾讯网</p>
    <p style="margin:0;font-size:14px;color:#666;">腾讯公司旗下的综合门户网站，集新闻信息、互动社区、娱乐产品于一体，为全球华人用户提供实时新闻和深度资讯服务。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://www.qq.com/" target="_blank">www.qq.com</a></p>
`
}
,
{
title:"操作技巧",
date:"2026-09-30",
desc:"如何让操作更有含金量",
content:`
<h2>实用操作技巧</h2>
<h3>1.浏览器批量添加书签</h3>
<p>如果你希望把上面全部链接一次性导入浏览器书签，可以使用书签导入导出功能。</p>
<ul>
<li>Chrome / Edge：右上角三点 → 书签和清单 → 书签管理器 → 右上角三个点 → <strong>导入书签</strong></li>
<li>Firefox：书签管理 → 从HTML文件导入</li>
</ul>
<blockquote>
<p>小提示：导出的书签为HTML格式，可以备份保存到本地，重装浏览器直接恢复全部收藏网站。</p>
</blockquote>

<h3>2.快速打开链接：浏览器关键词别名</h3>
<p>Chrome/Edge支持给网站设置自定义关键字，地址栏输入简短字符即可直接跳转。</p>
<ol>
<li>打开设置 → 搜索引擎 → 管理搜索引擎和站点搜索</li>
<li>找到对应网站，点击编辑，填写“关键字”，例如给B站设置关键字 <code>b</code></li>
<li>之后地址栏输入 <code>b</code> 按下回车，直接打开哔哩哔哩主页</li>
</ol>

<h2>链接安全校验小知识</h2>
<ul>
<li><strong>认准域名</strong>：访问前检查浏览器地址栏域名，钓鱼网站经常使用近似混淆域名。</li>
<li><strong>HTTPS锁图标</strong>：地址栏出现小锁代表加密连接；没有锁尽量不要输入账号密码。</li>
<li><strong>不要点开聊天收到的短链接</strong>，不确定的链接可以使用在线网址解析工具展开真实地址。</li>
</ul>

<h2>推荐网络工具站点（补充友情链接）</h2>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://pic.mksucai.com/00/20/53/7505c45ec7640e8a.webp" alt="Can I Use图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">Can I Use</p>
    <p style="margin:0;font-size:14px;color:#666;">前端开发必备，查询CSS、JS特性在各个浏览器的兼容情况。写网页时用来判断API是否可以直接使用。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://caniuse.com/" target="_blank">caniuse.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://ts4.tc.mm.bing.net/th/id/OIP-C.nHjXHoFuxF2afs4lObgJ2wAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Regex101图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">Regex101</p>
    <p style="margin:0;font-size:14px;color:#666;">正则表达式在线调试工具。可以编写、测试正则，附带解释、匹配示例，写脚本处理文本非常实用。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://regex101.com/" target="_blank">regex101.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://pic.pngsucai.com/00/65/43/f928f04a8359c04b.webp" alt="JSONLint图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">JSONLint</p>
    <p style="margin:0;font-size:14px;color:#666;">JSON在线校验格式化工具。复制粘贴JSON，自动找出语法错误、格式化压缩JSON文本，调试接口数据必备。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://jsonlint.com/" target="_blank">jsonlint.com</a></p>

<div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
  <img src="https://convertio.co/favicon.ico" alt="Convertio图标" style="width:48px;height:48px;border-radius:8px;">
  <div>
    <p style="margin:0 0 6px 0;font-size:16px;font-weight:600;">Convertio</p>
    <p style="margin:0;font-size:14px;color:#666;">在线文件格式转换，支持图片、文档、音视频之间互相转换，无需安装本地软件。</p>
  </div>
</div>
<p style="margin:0 0 24px 64px;"><a href="https://convertio.co/" target="_blank">convertio.co</a></p>
`
}
];
