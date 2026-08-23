export function renderProposal(): string {
  return /* html */ `
<!-- 01 为什么是温哥华 -->
<div class="section-card">
  <h2><span class="num">01</span>为什么是温哥华、为什么是现在</h2>
  <ul>
    <li><strong>K3 之后的声量峰值</strong>——K3（7/17 WAIC 发布）后 Kimi 在北美开发者圈处于历史最高关注度，但北美尚无一场线下据点活动——先到者定义「Kimi 线下」长什么样。</li>
    <li><strong>直接服务战略漏斗</strong>——Moonshot 当前重心 = 海外 + 开发者 + API。本活动现场即注册、即付费转化（token 小票含注册码）。</li>
    <li><strong>温哥华的独特牌</strong>——北美华人开发者密度最高的城市之一，唯一能中英双语深聊 Kimi 的北美社区；主办人有本地多次活动操盘记录与现成社群渠道。</li>
    <li><strong>档期干净</strong>——9/26 当天温哥华 tech/AI 日历经扫描无冲突活动。</li>
  </ul>
</div>

<!-- 02 活动形态 -->
<div class="section-card">
  <h2><span class="num">02</span>活动形态</h2>
  <table class="brutal-table">
    <thead>
      <tr><th>项</th><th>内容</th><th>状态</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>时间</td>
        <td>10:00–16:00 全天 co-work + 16:00–19:00 happy hour（视场地延时）</td>
        <td><span class="badge badge-confirmed">已定</span></td>
      </tr>
      <tr>
        <td>主场地</td>
        <td>FUNK Coffee Bar（1025 Dunsmuir St，Burrard 站旁）：容量 138、酒牌、photobooth、tech 活动先例</td>
        <td><span class="badge badge-inquiry">询价中</span></td>
      </tr>
      <tr>
        <td>备选</td>
        <td>Nemesis GNW（室内仅 ~40 座）、MakerLabs（周六会员日冲突待确认）</td>
        <td><span class="badge badge-inquiry">询价中</span></td>
      </tr>
    </tbody>
  </table>

  <h3>核心体验模块</h3>
  <ul>
    <li><strong>Kimi 特调菜单</strong>——黑板 3–4 款特调按 espresso "tempos" 命名（Adagio → Vivace → Turbo），菜单牌做成 API 价目表；定制杯套贴纸。</li>
    <li><strong>Token Bar</strong>——进场扫码领个人 API key（绑 X handle）→ 贴进 Claude Code 即刷 K3。大屏实时 token 消耗排行榜（蹭 "tokenmaxxing" 梗），收班给 Top 3 颁刻名奖牌。</li>
    <li><strong>Merch 稀缺机制</strong>——限量 50 顶梗帽——策展席进场即得，drop-in 只能上榜解锁，主动制造售罄叙事。</li>
    <li><strong>压轴 demo</strong>——Claude Code 一行切 K3（约 Claude 1/3 价格）· OK Computer 一句话生成网站 · Agent Swarm 并行演示。</li>
    <li><strong>Photobooth + Kimi 相框</strong>——FUNK 店内现成设备，加品牌框即是打卡点。</li>
  </ul>

  <div class="drinks-menu">
    <h3>KIMI CAFÉ · DRINKS AS API PRICING</h3>
    <div class="drink-item">
      <span><span class="drink-name">K3 Espresso</span><span class="drink-desc"> — double shot, frontier grade</span></span>
      <span class="drink-price">$0.00 /M tok · bottomless</span>
    </div>
    <div class="drink-item">
      <span><span class="drink-name">Adagio Slow Brew</span><span class="drink-desc"> — 1M context, take your time</span></span>
      <span class="drink-price">$0.00 /M tok</span>
    </div>
    <div class="drink-item">
      <span><span class="drink-name">Vivace Latte</span><span class="drink-desc"> — turbo variant, 6x faster</span></span>
      <span class="drink-price">$0.00 /M tok</span>
    </div>
    <div class="drink-item">
      <span><span class="drink-name">Batch Cold Brew</span><span class="drink-desc"> — 40% off, overnight queue</span></span>
      <span class="drink-price">$0.00 /M tok</span>
    </div>
    <div class="drink-item">
      <span><span class="drink-name">Cache Hit Refill</span><span class="drink-desc"> — same cup, 90% off</span></span>
      <span class="drink-price">FREE</span>
    </div>
  </div>

  <div class="review-note">
    <strong>Review Note · 待你拍板</strong><br/>
    C4：全天 co-work vs 白天 co-work + 傍晚 happy hour——FUNK 延时谈成与否直接决定，先按后者写。<br/>
    C3：drop-in 开放度（纯街面自由进 vs 登记进）——影响 Luma 配置与保险人数口径。
  </div>
</div>

<!-- 03 参会结构 -->
<div class="section-card">
  <h2><span class="num">03</span>参会结构与策展漏斗</h2>
  <p>成功指标为 X impressions，故参会结构按内容产出能力设计：</p>
  <table class="brutal-table">
    <thead>
      <tr><th>层级</th><th>规模</th><th>机制</th><th>状态</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Tier 1</strong> 锚点直邀</td>
        <td>5–10 人</td>
        <td>4 位 10k+ 好友 + Andrew Wilkinson（385K）intro 进行中。鲸鱼窗口制（2–4pm）+ 每鲸一名 handler + 预热帖前置。</td>
        <td><span class="badge badge-inquiry">确认中</span></td>
      </tr>
      <tr>
        <td><strong>Tier 2</strong> 策展席</td>
        <td>40–50 席</td>
        <td>Luma Require Approval：X handle + GitHub 必填，「当天 ship 什么」「打算怎么分享」选填。锚点上页后再开放申请。</td>
        <td><span class="badge badge-confirmed">机制已定</span></td>
      </tr>
      <tr>
        <td><strong>Tier 3</strong> drop-in</td>
        <td>不设上限</td>
        <td>免审批、限量 credits；上排行榜可解锁限量帽。</td>
        <td><span class="badge badge-confirmed">机制已定</span></td>
      </tr>
    </tbody>
  </table>
  <p><strong>对外承诺口径</strong>（结构化，不拍总数）：Curated room：avg 5k+ following · 2+ anchor guests · 全部素材原创首发 X。</p>
</div>

<!-- 04 Moonshot Ask -->
<div class="section-card">
  <h2><span class="num">04</span>向 Moonshot 的请求（The Ask）</h2>
  <table class="brutal-table">
    <thead>
      <tr><th>#</th><th>项目</th><th>说明</th><th>状态</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>USD $2,000 报销</td>
        <td>覆盖场地/F&amp;B 最低消费保证 + 摄影，报销形式。</td>
        <td><span class="badge badge-pending">待谈</span></td>
      </tr>
      <tr>
        <td>2</td>
        <td>API credit 池 USD $2,000–3,000</td>
        <td>按真金充值入账。全天实际预计消耗 $800–2,500。</td>
        <td><span class="badge badge-pending">待谈</span></td>
      </tr>
      <tr>
        <td>3</td>
        <td>9/26 当天临时提额（书面）</td>
        <td>15–20M TPM / 500 并发，走 enterprise@moonshot.cn；credit ≠ 吞吐，<strong>这条是活动成败线</strong>。</td>
        <td><span class="badge badge-critical">成败线</span></td>
      </tr>
      <tr>
        <td>4</td>
        <td>KOL travel</td>
        <td>2–3 位跨城锚点机酒报销，市场费用口径。</td>
        <td><span class="badge badge-pending">口头可行</span></td>
      </tr>
      <tr>
        <td>5</td>
        <td>Merch 由 Kimi 设计并寄送</td>
        <td>帽/贴纸/杯套贴纸设计 + 生产 + 直邮温哥华。9/5 前到货，8 月内锁设计。</td>
        <td><span class="badge badge-pending">待谈</span></td>
      </tr>
      <tr>
        <td>6</td>
        <td>产品团队远程 Q&amp;A 15min + 官号联合宣发</td>
        <td>Ambassador 权益内既有项：预告 → 现场 → 48h 复盘三段联动。</td>
        <td><span class="badge badge-pending">待谈</span></td>
      </tr>
    </tbody>
  </table>
</div>

<!-- 05 Moonshot 获得什么 -->
<div class="section-card">
  <h2><span class="num">05</span>Moonshot 获得什么</h2>
  <ul>
    <li>北美开发者社区<strong>第一个线下据点</strong> + 完整可复制的 "Kimi Café" 活动模板。</li>
    <li><strong>X 曝光三段火箭</strong>：锚点 quote-RT 预热帖 → 现场原生素材（竖版短视频优先）→ 48h 数字复盘帖，中英双语。</li>
    <li><strong>内容资产包</strong>：现场照片 / 竖版短视频 / 排行榜数据，授权 Moonshot 官方使用。</li>
    <li><strong>直接漏斗</strong>：现场注册转化（token 小票含注册码）+ 一手开发者反馈。</li>
  </ul>
</div>

<!-- 06 预算 -->
<div class="section-card">
  <h2><span class="num">06</span>预算（USD）</h2>
  <p><strong>模式：最低消费保证（Minimum-Spend Guarantee）</strong>——参会者从咖啡单自由点单，记到主办方账上；主办方向场地保证一个最低消费额，实际低于则补差价——作为交换，场地时段费全免。</p>
  <table class="brutal-table">
    <thead>
      <tr><th>项</th><th>估算</th><th>备注</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>场地 + F&amp;B（最低消费保证）</td>
        <td>~$1,000</td>
        <td>时段费 waive，只兜底最低消费差额</td>
      </tr>
      <tr>
        <td>摄影 / 短视频</td>
        <td>$200</td>
        <td>朋友价</td>
      </tr>
      <tr>
        <td>Merch</td>
        <td>$0</td>
        <td>Kimi 设计 + 生产 + 直邮（Ask #5）</td>
      </tr>
      <tr>
        <td><strong>合计</strong></td>
        <td><strong>~$1,200</strong></td>
        <td>Ask #1 的 $2,000 全覆盖，留 ~$800 缓冲</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- 07 Token Bar -->
<div class="section-card">
  <h2><span class="num">07</span>Token Bar 技术方案</h2>
  <h3>架构</h3>
  <ul>
    <li>云 VM 跑 LiteLLM Proxy：per-user virtual key（key_alias = X handle）· max_budget $25/人 · rpm 30 · 24h 过期</li>
    <li>网关强制 max_tokens ≤ 8K——Moonshot TPM 按 max_completion_tokens 预扣，不加限制会提前触发 429</li>
    <li>大屏排行榜轮询 /spend/keys；进场动线：扫码 → 领 key → 贴进 Claude Code</li>
    <li>兜底：2–3 个账户分片负载；场地 WiFi + 自带路由 + 5G 应急</li>
  </ul>
  <h3>彩排（不可跳过）</h3>
  <ul>
    <li>T-2 周真 key 全流程彩排，模拟 30 并发长 prompt 会话压测</li>
    <li>已知坑写进 handout：Anthropic 兼容端点 WebFetch 不可用、subagent thinking 400</li>
  </ul>
</div>

<!-- 08 风险与红线 -->
<div class="section-card">
  <h2><span class="num">08</span>风险与红线</h2>

  <div class="redline-box">
    <h4>话术红线（写错 = 现场翻车或公关事故）</h4>
    <ul>
      <li>不写 "100tps"——官方 API 实测输出 24–43 tok/s，该数字是虚假宣传。统一口径 "Unlimited tokens, zero queue"。</li>
      <li>不写 "Kimi in Cursor"——结构性不支持换 base URL，Agent/Tab 全失效。演示只押 Claude Code 路线。</li>
      <li>不引用 K3 充值返利促销（已截止）；token bar 品牌绑 K3 不绑 K2.5。</li>
      <li>筛人对外话术永远是「按 builder 质量策展」，「按粉丝数筛」不出现在任何材料。</li>
      <li>活动定位「社区主办、Kimi 官方支持」；视觉走月球 / Pink Floyd 棱镜方向，不克隆 Claude Café 样式。</li>
    </ul>
  </div>

  <table class="brutal-table">
    <thead>
      <tr><th>级别</th><th>风险</th><th>对策</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><span class="badge badge-critical">P0</span></td>
        <td>无提额书面确认 → 现场 429 雪崩，传播反噬</td>
        <td>Ask #3 前置到本周；网关限流 + 账户分片双保险</td>
      </tr>
      <tr>
        <td><span class="badge badge-critical">P0</span></td>
        <td>场地零确认（FUNK 周六 4pm 打烊，延时未承诺）</td>
        <td>三家并行询价；happy hour 模块设为可摘除</td>
      </tr>
      <tr>
        <td><span class="badge badge-pending">P1</span></td>
        <td>Merch 依赖 Kimi 生产 + 国际直邮（清关/时效不可控）</td>
        <td>8 月内锁设计、9/5 到货死线；超期兜底本地贴纸 48h 加急</td>
      </tr>
      <tr>
        <td><span class="badge badge-pending">P1</span></td>
        <td>配置零实机验证（模型 ID 一个后缀错 = 大面积失败）</td>
        <td>T-2 周彩排为硬门禁，不彩排不开场</td>
      </tr>
      <tr>
        <td><span class="badge badge-inquiry">P2</span></td>
        <td>鲸鱼 no-show（曝光模型单点故障）</td>
        <td>每鲸 handler + 窗口制 + 预热帖前置锁定承诺</td>
      </tr>
      <tr>
        <td><span class="badge badge-inquiry">P2</span></td>
        <td>Moonshot 集群饱和日无 SLA</td>
        <td>书面确认当日配额；本地 K2.5 demo 站作叙事备胎</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- 09 时间线 -->
<div class="section-card">
  <h2><span class="num">09</span>时间线</h2>
  <div class="timeline">
    <div class="timeline-item">
      <div class="timeline-date">~8/17</div>
      <div class="timeline-desc">场地 / 保险 / merch 询价全部发出；4 位锚点口头确认；本提案发出</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">8/22</div>
      <div class="timeline-desc">Wilkinson intro 发出；Moonshot 提额书面确认目标日</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">8/29</div>
      <div class="timeline-desc">场地签约；Luma 页配置完成</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">9/5</div>
      <div class="timeline-desc">Merch 全部下单截止；锚点上页、开放申请</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">9/12</div>
      <div class="timeline-desc">Token bar 彩排（30 并发压测）；场地踩点 + WiFi 压测</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">9/19</div>
      <div class="timeline-desc">最终宣发 blast；T-7d 提醒序列启动</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">9/26</div>
      <div class="timeline-desc">活动日（T-48h 硬确认 / T-2h 发地址 + key 已完成）</div>
    </div>
    <div class="timeline-item">
      <div class="timeline-date">9/28</div>
      <div class="timeline-desc">48h 内数字复盘帖，中英双发</div>
    </div>
  </div>
</div>

<!-- 10 审阅状态板 -->
<div class="section-card">
  <h2><span class="num">10</span>审阅状态板</h2>
  <p>发出前需要 Jacky 逐项过目的开放项：</p>
  <div class="review-board">
    <div class="review-row">
      <span class="review-id">R1</span>
      <span class="review-text">credit 池要价 $2–3k 与提额数字（15–20M TPM / 500 并发）是否按此口径发给负责人</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
    <div class="review-row">
      <span class="review-id">R2</span>
      <span class="review-text">预算表是否向 Moonshot 全量展示（含缺口），还是只展示 Ask 相关部分</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
    <div class="review-row">
      <span class="review-id">R3</span>
      <span class="review-text">门票策略：drop-in 付费与否（影响「社区免费」观感）</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
    <div class="review-row">
      <span class="review-id">R4</span>
      <span class="review-text">happy hour（酒）是否写进给 Moonshot 的版本（中国公司对酒精环节的品牌敏感度）</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
    <div class="review-row">
      <span class="review-id">R5</span>
      <span class="review-text">锚点名单是否在提案中实名展示（vs "4 confirmed 10k+ builders"）</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
    <div class="review-row">
      <span class="review-id">R6</span>
      <span class="review-text">特调菜单饮品名最终定稿（当前为占位创意）</span>
      <span class="review-owner">Jacky</span>
      <span class="badge badge-pending">待审</span>
    </div>
  </div>
</div>
`;
}
