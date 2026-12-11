<script setup lang="ts">
const layers = [
  { name: '已有的 Claude 产品能做', to: '直接用现成产品' },
  { name: '规则写下来就是固定流程', to: '写代码' },
  { name: '本质是在做预测', to: '机器学习模型' },
  { name: '本质是在做优化排程', to: '运筹求解器' },
  { name: '一次分类或摘要就完', to: '调一次 API' },
]
// 每个点在哪一层被接住（-1 = 落到底部交给 agent）
const dots = Array.from({ length: 24 }, (_, i) => ({ x: 6 + ((i * 37) % 88), stop: [0,1,1,2,1,4,3,1,4,-1,0,1,2,4,1,-1,3,1,4,0,-1,1,4,-1][i], delay: (i % 8) * 0.35 + Math.floor(i / 8) * 0.18 }))
</script>

<template>
  <figure class="sv">
    <div class="field">
      <div v-for="(l, i) in layers" :key="i" class="layer" :style="{ top: 60 + i * 52 + 'px' }">
        <span class="bar"></span>
        <span class="lab"><b>{{ l.name }}</b><em>→ {{ l.to }}</em></span>
      </div>
      <div class="bowl"><span>五层都不中，才交给 agent</span></div>
      <span v-for="(d, i) in dots" :key="i" class="dot" :class="{ hot: d.stop === -1 }"
        :style="{ left: d.x * 0.42 + '%', '--end': (d.stop === -1 ? 60 + 5 * 52 + 22 : 60 + d.stop * 52 - 10) + 'px', animationDelay: d.delay + 's' }"></span>
    </div>
    <figcaption>每个环节逐层过筛，能被前面接走的就别做成 agent</figcaption>
  </figure>
</template>

<style scoped>
.sv { margin: 28px 0; padding: 22px; border-radius: 20px; background: var(--cream); border: 1px solid var(--line); }
.field { position: relative; height: 400px; }
.layer { position: absolute; left: 0; right: 0; display: flex; align-items: center; gap: 16px; }
.bar { width: 44%; flex: none; height: 3px; background: repeating-linear-gradient(90deg, var(--vp-c-text-1) 0 34px, transparent 34px 46px); border-radius: 2px; }
.lab { display: flex; flex-direction: column; font-size: 14px; line-height: 1.35; }
.lab b { font-weight: 600; }
.lab em { font-style: normal; color: var(--vp-c-text-3); font-size: 13px; }
.bowl { position: absolute; left: 0; width: 44%; top: 330px; height: 52px; border: 3px solid var(--clay); border-top: none; border-radius: 0 0 60px 60px; }
.bowl span { position: absolute; left: calc(100% + 16px); top: 14px; white-space: nowrap; color: var(--clay-deep); font-weight: 700; font-size: 15px; }
.dot { position: absolute; top: 0; width: 12px; height: 12px; border-radius: 50%; background: var(--vp-c-text-1); opacity: 0; animation: fall 4.2s cubic-bezier(.5,0,.6,1) infinite; }
.dot.hot { background: var(--clay); width: 14px; height: 14px; }
@keyframes fall { 0% { transform: translateY(0); opacity: 0 } 10% { opacity: .85 } 70%,92% { transform: translateY(var(--end)); opacity: .85 } 100% { transform: translateY(var(--end)); opacity: 0 } }
figcaption { margin-top: 6px; font-size: 13px; color: var(--vp-c-text-3); text-align: center; }
@media (max-width: 640px) { .bar, .bowl { width: 36%; } .lab { font-size: 13px; } .bowl span { font-size: 13px; white-space: normal; width: 150px; } }
@media (prefers-reduced-motion: reduce) { .dot { animation: none; opacity: .8; transform: translateY(var(--end)); } }
</style>
