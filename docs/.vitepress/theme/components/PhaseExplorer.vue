<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { phases } from '../data'
const cur = ref(0)
const p = computed(() => phases[cur.value])
</script>

<template>
  <div class="px">
    <div class="tabs" role="tablist">
      <button v-for="(ph, i) in phases" :key="ph.no" role="tab" :aria-selected="i === cur" :class="{ on: i === cur }" :style="i === cur ? { '--c': ph.color } : {}" @click="cur = i">
        <span class="n">{{ ph.no }}</span><span class="t">{{ ph.name }}</span><span class="c">{{ ph.steps.length }} 步</span>
      </button>
    </div>
    <div class="panel" :style="{ '--c': p.color }">
      <div class="head"><span class="en">Phase {{ p.no }} · {{ p.en }}</span><a :href="withBase(p.link)">读这一阶段 →</a></div>
      <div class="steps">
        <div v-for="s in p.steps" :key="s.no" class="step">
          <div class="sn">{{ s.no }}</div>
          <div><h4>{{ s.title }}</h4><p>{{ s.one }}</p><div class="key">{{ s.key }}</div></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.px { margin: 24px 0; }
.tabs { display: grid; grid-template-columns: repeat(5, minmax(0,1fr)); gap: 8px; }
.tabs button { text-align: left; padding: 12px 12px 10px; border-radius: 14px; border: 1px solid var(--line); background: var(--vp-c-bg); transition: all .2s; position: relative; overflow: hidden; }
.tabs button:hover { transform: translateY(-2px); }
.tabs button.on { background: var(--c); border-color: var(--c); color: #fff; box-shadow: 0 10px 24px color-mix(in srgb, var(--c) 35%, transparent); }
.tabs .n { display: block; font-family: var(--serif); font-size: 22px; font-weight: 900; line-height: 1; }
.tabs .t { display: block; font-size: 14px; font-weight: 600; margin-top: 6px; }
.tabs .c { display: block; font-size: 12px; opacity: .7; }
.panel { margin-top: 12px; border-radius: 18px; border: 1px solid var(--line); border-top: 4px solid var(--c); background: var(--vp-c-bg); padding: 18px 22px 8px; }
.head { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--vp-c-text-3); letter-spacing: 1px; text-transform: uppercase; }
.head a { text-transform: none; letter-spacing: 0; font-weight: 600; color: var(--vp-c-brand-1); text-decoration: none; font-size: 14px; }
.step { display: grid; grid-template-columns: 52px 1fr; gap: 14px; padding: 16px 0; border-bottom: 1px dashed var(--line); }
.step:last-child { border-bottom: none; }
.sn { width: 44px; height: 44px; border-radius: 12px; background: color-mix(in srgb, var(--c) 14%, transparent); color: var(--c); font: 700 16px ui-monospace, Menlo, monospace; display: flex; align-items: center; justify-content: center; }
.step h4 { margin: 0; font-size: 17px; }
.step p { margin: 4px 0 8px !important; font-size: 15px; line-height: 1.65 !important; color: var(--vp-c-text-2); }
.key { display: inline-block; font-size: 13.5px; line-height: 1.5; padding: 4px 12px; border-radius: 8px; background: var(--cream); color: var(--vp-c-text-1); }
.key::before { content: '关键动作 · '; color: var(--c); font-weight: 600; }
@media (max-width: 640px) {
  .tabs { grid-template-columns: repeat(5, 96px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 4px; }
  .tabs button { scroll-snap-align: start; }
  .panel { padding: 14px 14px 4px; }
}
</style>
