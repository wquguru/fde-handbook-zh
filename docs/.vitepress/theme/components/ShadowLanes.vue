<script setup lang="ts">
const n = 14
const bad = new Set([3, 9])
</script>

<template>
  <figure class="sl">
    <div class="lane">
      <div class="who"><b>现有流程</b><em>照常处理 · 真的执行</em></div>
      <div class="track solid"><span v-for="i in n" :key="i" class="c" :style="{ animationDelay: i * 0.22 + 's' }"></span></div>
    </div>
    <div class="ruler"><span>同一把尺子打分</span></div>
    <div class="lane">
      <div class="who"><b class="clay">agent</b><em>同一批案例 · 只记录不执行</em></div>
      <div class="track ghost"><span v-for="i in n" :key="i" class="c" :class="{ bad: bad.has(i) }" :style="{ animationDelay: i * 0.22 + 0.1 + 's' }"></span></div>
    </div>
    <div class="out"><span class="b"></span> 判错的案例补进黄金评估集　<span class="g"></span> 顺便量出成本、延迟、集成问题</div>
  </figure>
</template>

<style scoped>
.sl { margin: 28px 0; padding: 22px; border-radius: 20px; background: var(--cream); border: 1px solid var(--line); }
.lane { display: grid; grid-template-columns: 150px 1fr; align-items: center; gap: 12px; }
.who b { display: block; font-size: 15px; } .who em { font-style: normal; font-size: 12.5px; color: var(--vp-c-text-3); }
.clay { color: var(--clay-deep); }
.track { display: flex; justify-content: space-between; align-items: center; height: 40px; position: relative; }
.track::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 4px; transform: translateY(-50%); border-radius: 2px; }
.solid::before { background: var(--vp-c-text-1); }
.ghost::before { background: repeating-linear-gradient(90deg, var(--clay) 0 12px, transparent 12px 20px); height: 3px; }
.c { position: relative; width: 20px; height: 20px; border-radius: 6px; opacity: 0; animation: pop 4s ease infinite; }
.solid .c { background: var(--vp-c-text-1); }
.ghost .c { background: var(--vp-c-bg); border: 2px dashed var(--clay); }
.ghost .c.bad { background: var(--clay-soft); border-style: solid; }
@keyframes pop { 0% { opacity: 0; transform: scale(.4) } 8%, 85% { opacity: 1; transform: scale(1) } 100% { opacity: 0 } }
.ruler { margin: 6px 0 6px 162px; height: 30px; background: repeating-linear-gradient(90deg, var(--line) 0 1.5px, transparent 1.5px 7.14%); position: relative; }
.ruler span { position: absolute; right: 0; top: 5px; font-size: 12px; color: var(--vp-c-text-3); background: var(--cream); padding: 0 6px; }
.out { margin-top: 16px; font-size: 13.5px; color: var(--vp-c-text-2); }
.out .b, .out .g { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -1px; }
.out .b { background: var(--clay-soft); border: 2px solid var(--clay); } .out .g { background: var(--olive); margin-left: 6px; }
@media (max-width: 640px) { .lane { grid-template-columns: 1fr; gap: 4px; } .ruler { margin-left: 0; } .c { width: 14px; height: 14px; } }
@media (prefers-reduced-motion: reduce) { .c { animation: none; opacity: 1; } }
</style>
