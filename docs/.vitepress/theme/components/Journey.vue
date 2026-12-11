<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { phases } from '../data'
// 13 个节点沿一条蛇形路径排开
const pts = [
  [60,60],[180,60],[300,60],[420,60],[540,60],
  [540,170],[420,170],[300,170],[180,170],[60,170],
  [60,280],[180,280],[300,280],
]
const steps = phases.flatMap(p => p.steps.map(s => ({ ...s, color: p.color, phase: p.name })))
const d = 'M60 60 H540 C600 60 600 170 540 170 H60 C0 170 0 280 60 280 H300'
const active = ref(0)
let t: any
onMounted(() => { t = setInterval(() => { active.value = (active.value + 1) % 13 }, 1600) })
onUnmounted(() => clearInterval(t))
</script>

<template>
  <div class="journey">
    <svg viewBox="0 0 600 340" role="img" aria-label="5 个阶段 13 步的路线图">
      <path :d="d" class="track" />
      <path :d="d" class="draw" />
      <g v-for="(p, i) in pts" :key="i" @mouseenter="active = i" style="cursor:pointer">
        <circle :cx="p[0]" :cy="p[1]" :r="i === active ? 24 : 17" :fill="i <= active ? steps[i].color : 'var(--vp-c-bg)'" :stroke="steps[i].color" stroke-width="3" class="node" />
        <text :x="p[0]" :y="p[1] + 5" text-anchor="middle" class="no" :fill="i <= active ? '#fff' : steps[i].color">{{ steps[i].no }}</text>
      </g>
      <g class="flag"><circle cx="340" cy="280" r="7" fill="var(--clay)"/><text x="356" y="286">上线后持续运营</text></g>
    </svg>
    <div class="cap">
      <span class="ph" :style="{ background: steps[active].color }">{{ steps[active].phase }}</span>
      <b>步骤 {{ steps[active].no }} · {{ steps[active].title }}</b>
      <p>{{ steps[active].key }}</p>
    </div>
  </div>
</template>

<style scoped>
.journey { width: 100%; }
svg { width: 100%; height: auto; overflow: visible; }
.track { fill: none; stroke: var(--line); stroke-width: 6; stroke-linecap: round; }
.draw { fill: none; stroke: var(--clay); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 1800; stroke-dashoffset: 1800; animation: draw 3.2s ease forwards .3s; }
@keyframes draw { to { stroke-dashoffset: 0; } }
.node { transition: all .35s cubic-bezier(.2,.8,.2,1); }
.no { font-size: 13px; font-weight: 700; pointer-events: none; transition: fill .3s; font-family: ui-monospace, Menlo, monospace; }
.flag text { font-size: 15px; fill: var(--mute); }
.cap { min-height: 104px; margin-top: 8px; padding: 16px 18px; border-radius: 16px; background: var(--vp-c-bg); border: 1px solid var(--line); box-shadow: 0 10px 30px rgba(20,20,19,.06); }
.cap .ph { display: inline-block; color: #fff; font-size: 12px; padding: 2px 10px; border-radius: 999px; margin-right: 8px; vertical-align: 2px; }
.cap b { font-size: 16px; }
.cap p { margin: 6px 0 0; color: var(--vp-c-text-2); font-size: 14px; line-height: 1.6; }
</style>
