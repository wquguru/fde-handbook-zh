<script setup lang="ts">
import { withBase } from 'vitepress'
import Journey from './Journey.vue'
import PhaseExplorer from './PhaseExplorer.vue'
import Sieve from './Sieve.vue'
import ShadowLanes from './ShadowLanes.vue'
const stats = [
  { n: '5', u: '个阶段', d: '从挑场景到长期维护' },
  { n: '13', u: '步', d: '每步一个关键动作' },
  { n: '11', u: '门课', d: '8 门免费，附官方链接' },
  { n: '5', u: '份模板', d: '复制就能用在项目里' },
]
const cards = [
  { k: '01', t: '学习路径', d: '11 门课按顺序排好，标出哪些免费、哪些只给合作伙伴，锁住的用公开资源补齐。', l: '/path/' },
  { k: '02', t: '13 步方法论', d: '5 个阶段逐步精读。每一步讲清做什么、为什么、最容易在哪翻车。', l: '/method/' },
  { k: '03', t: '贯穿案例', d: '用一个报销审核 agent 从第 1 步走到第 13 步，看方法落到项目里长什么样。', l: '/case/' },
  { k: '04', t: '拿走就用的模板', d: '适配度检查表、需求文档、验收标准、评估集规矩、上线清单。', l: '/templates/' },
]
const slow = ['环境搭建', '系统权限', '专家时间', '范围界定', '签字']
</script>

<template>
  <div class="home">
    <!-- HERO -->
    <section class="hero wrap">
      <div class="copy">
        <div class="eyebrow"><span class="dot"></span>非官方 · 中文 · 开源 · 持续更新</div>
        <h1>把 AI agent<br><span class="u">带进企业</span></h1>
        <p class="sub">Anthropic 的驻场工程师（FDE）怎么把一个想法做成生产里的 agent。<br class="br">5 个阶段、13 步、5 份模板，一个案例讲到底。</p>
        <div class="cta">
          <a class="btn primary" :href="withBase('/method/')">从全景图开始 →</a>
          <a class="btn ghost" href="https://github.com/wquguru/fde-handbook-zh" target="_blank" rel="noopener">★ Star on GitHub</a>
        </div>
        <div class="src">依据 Anthropic FDE 团队 2026-12-07 公开的方法论与 Claude Academy 课程整理</div>
      </div>
      <div class="art"><Journey /></div>
    </section>

    <!-- STATS -->
    <section class="stats wrap">
      <div v-for="s in stats" :key="s.u" class="stat">
        <div class="num"><b>{{ s.n }}</b><span>{{ s.u }}</span></div>
        <p>{{ s.d }}</p>
      </div>
    </section>

    <!-- QUOTE -->
    <section class="quote">
      <div class="wrap qin">
        <div class="qk">“</div>
        <blockquote>构建很少是最慢的一环。</blockquote>
        <p class="qs">拖慢 agent 项目的，往往是这五件事</p>
        <div class="chips"><span v-for="(c, i) in slow" :key="c" :style="{ animationDelay: i * .12 + 's' }">{{ c }}</span></div>
        <p class="qa">— Anthropic FDE 团队，《How Anthropic's engineers turn ideas into AI agents》</p>
      </div>
    </section>

    <!-- EXPLORER -->
    <section class="wrap sec">
      <div class="sh"><span class="k">全景</span><h2>5 个阶段，13 步，点开看</h2><p>每一步都配了一个关键动作。想系统读，就从阶段 1 开始。</p></div>
      <PhaseExplorer />
    </section>

    <!-- TWO LESSONS -->
    <section class="wrap sec two">
      <div>
        <div class="sh"><span class="k">第 1 课</span><h2>能写成代码的，<br>就别做成 agent</h2><p>最常见的翻车，是给一件事做了 agent，把规则写下来才发现它完全是确定的。</p><a class="more" :href="withBase('/method/01-prioritize')">读排优先级 →</a></div>
        <Sieve />
      </div>
      <div>
        <div class="sh"><span class="k">第 10 步</span><h2>先当影子，<br>再接方向盘</h2><p>agent 在真实案例上跑但不执行，专家用同一把尺子给它和现有流程打分。</p><a class="more" :href="withBase('/method/03-build-evaluate#step-10')">读影子模式 →</a></div>
        <ShadowLanes />
      </div>
    </section>

    <!-- CARDS -->
    <section class="wrap sec">
      <div class="sh"><span class="k">内容</span><h2>这本手册里有什么</h2></div>
      <div class="cards">
        <a v-for="c in cards" :key="c.k" class="card" :href="withBase(c.l)">
          <span class="ck">{{ c.k }}</span><h3>{{ c.t }}</h3><p>{{ c.d }}</p><span class="go">进入 →</span>
        </a>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="final">
      <div class="wrap fin">
        <h2>觉得有用，点个 Star</h2>
        <p>它能让更多想做 FDE、想把 agent 落地的人找到这本手册。更新和后续拆解在 X 上发。</p>
        <div class="cta center">
          <a class="btn light" href="https://github.com/wquguru/fde-handbook-zh" target="_blank" rel="noopener">★ Star on GitHub</a>
          <a class="btn outline" href="https://x.com/wquguru" target="_blank" rel="noopener">关注 @wquguru</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { --w: 1160px; padding-bottom: 0; }
.wrap { max-width: var(--w); margin: 0 auto; padding: 0 28px; }
/* hero */
.hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 56px; align-items: center; padding-top: 72px; padding-bottom: 48px; }
.eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--vp-c-bg); color: var(--vp-c-text-2); }
.eyebrow .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--clay); box-shadow: 0 0 0 4px rgba(217,119,87,.18); animation: pulse 2s infinite; }
@keyframes pulse { 50% { box-shadow: 0 0 0 8px rgba(217,119,87,0); } }
h1 { font-family: var(--serif); font-weight: 900; font-size: clamp(44px, 7vw, 84px); line-height: 1.08; letter-spacing: -1px; margin: 22px 0 20px; }
h1 .u { background: linear-gradient(transparent 64%, var(--clay-soft) 64%); }
.sub { font-size: 19px; line-height: 1.8; color: var(--vp-c-text-2); margin: 0; }
.cta { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 30px; }
.cta.center { justify-content: center; }
.btn { display: inline-flex; align-items: center; height: 48px; padding: 0 22px; border-radius: 999px; font-weight: 600; font-size: 15px; text-decoration: none; transition: all .2s; }
.btn.primary { background: var(--vp-c-text-1); color: var(--vp-c-bg); }
.btn.primary:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(20,20,19,.2); }
.btn.ghost { border: 1px solid var(--line); color: var(--vp-c-text-1); background: var(--vp-c-bg); }
.btn.ghost:hover { border-color: var(--clay); color: var(--clay-deep); }
.src { margin-top: 18px; font-size: 13px; color: var(--vp-c-text-3); }
/* stats */
.stats { margin-top: 24px; display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding-top: 28px; padding-bottom: 28px; }
.stat { padding: 0 20px; border-left: 1px solid var(--line); }
.stat:first-child { border-left: none; padding-left: 0; }
.num b { font-family: var(--serif); font-size: 56px; font-weight: 900; line-height: 1; color: var(--clay); }
.num span { font-size: 16px; margin-left: 6px; font-weight: 600; }
.stat p { margin: 8px 0 0; font-size: 14px; color: var(--vp-c-text-3); }
/* quote */
.quote { margin-top: 72px; background: #141413; color: #F0EEE6; }
.qin { padding-top: 72px; padding-bottom: 72px; position: relative; }
.qk { position: absolute; top: -18px; right: 28px; font-family: var(--serif); font-size: 220px; line-height: 1; color: var(--clay); opacity: .35; }
blockquote { margin: 0; font-family: var(--serif); font-weight: 900; font-size: clamp(34px, 5.4vw, 64px); line-height: 1.2; position: relative; }
.qs { margin: 26px 0 14px; color: #A8A69E; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; }
.chips span { padding: 10px 18px; border-radius: 999px; border: 1px solid #3A3935; font-size: 16px; animation: rise .6s ease both; }
@keyframes rise { from { opacity: 0; transform: translateY(10px); } }
.qa { margin-top: 26px; font-size: 13px; color: #8A8880; }
/* sections */
.sec { padding-top: 88px; }
.sh .k { font-size: 13px; letter-spacing: 2px; color: var(--clay-deep); font-weight: 600; }
.sh h2 { font-family: var(--serif); font-weight: 900; font-size: clamp(28px, 3.6vw, 40px); line-height: 1.25; margin: 8px 0 10px; }
.sh p { color: var(--vp-c-text-2); line-height: 1.8; margin: 0; max-width: 640px; }
.more { display: inline-block; margin-top: 10px; font-weight: 600; color: var(--vp-c-brand-1); text-decoration: none; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.cards { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 16px; margin-top: 24px; }
.card { display: flex; flex-direction: column; padding: 24px 22px; border-radius: 20px; border: 1px solid var(--line); background: var(--vp-c-bg); text-decoration: none; color: inherit; transition: all .25s; min-height: 240px; }
.card:hover { transform: translateY(-4px); border-color: var(--clay); box-shadow: 0 16px 36px rgba(217,119,87,.14); }
.ck { font-family: ui-monospace, Menlo, monospace; font-size: 13px; color: var(--clay-deep); }
.card h3 { font-family: var(--serif); font-size: 22px; font-weight: 900; margin: 10px 0 8px; }
.card p { font-size: 14.5px; line-height: 1.7; color: var(--vp-c-text-2); margin: 0; flex: 1; }
.go { margin-top: 14px; font-weight: 600; font-size: 14px; color: var(--vp-c-brand-1); }
/* final */
.final { margin-top: 96px; background: var(--clay); color: #fff; }
.fin { text-align: center; padding-top: 64px; padding-bottom: 72px; }
.fin h2 { font-family: var(--serif); font-weight: 900; font-size: clamp(30px, 4vw, 44px); line-height: 1.3; margin: 0 0 16px; border: none; padding: 0; }
.fin p { opacity: .9; line-height: 1.8; max-width: 560px; margin: 0 auto; }
.btn.light { background: #fff; color: #141413; }
.btn.outline { border: 1px solid rgba(255,255,255,.6); color: #fff; }
.btn.light:hover, .btn.outline:hover { transform: translateY(-2px); }
/* responsive */
@media (max-width: 960px) {
  .hero { grid-template-columns: 1fr; gap: 28px; padding-top: 40px; }
  .two { grid-template-columns: 1fr; gap: 24px; }
  .cards { grid-template-columns: repeat(2, minmax(0,1fr)); }
}
@media (max-width: 640px) {
  .wrap { padding: 0 20px; }
  .sub { font-size: 17px; } .br { display: none; }
  .btn { height: 46px; padding: 0 18px; }
  .stats { grid-template-columns: repeat(2, minmax(0,1fr)); row-gap: 22px; }
  .stat:nth-child(3) { border-left: none; padding-left: 0; }
  .num b { font-size: 44px; }
  .quote { margin-top: 48px; } blockquote { font-size: 30px; } .qk { font-size: 160px; } .qin { padding-top: 56px; padding-bottom: 56px; }
  .sec { padding-top: 64px; }
  .cards { grid-template-columns: 1fr; } .card { min-height: 0; }
  .final { margin-top: 72px; }
}
</style>
