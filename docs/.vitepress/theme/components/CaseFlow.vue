<script setup lang="ts">
const steps = [
  { s: '收到发票', who: '调一次 API', note: '抽出金额、日期、商户', c: 'var(--sky)' },
  { s: '核对金额', who: '写代码', note: '和报销单逐项比对', c: '#8A8880' },
  { s: '查重', who: '写代码', note: '同一张票不能报两次', c: '#8A8880' },
  { s: '判断合不合规', who: 'agent', note: '政策有例外，要看上下文', c: 'var(--clay)', hot: true },
  { s: '特殊情况', who: '交给人', note: '超标、无票、跨部门', c: 'var(--olive)' },
]
</script>

<template>
  <figure class="cf">
    <div class="tag">虚构示例 · 报销审核</div>
    <div class="row">
      <div v-for="(x, i) in steps" :key="i" class="st" :class="{ hot: x.hot }">
        <div class="box">{{ x.s }}</div>
        <div class="stem" :style="{ background: x.c }"></div>
        <div class="who" :style="{ background: x.c }">{{ x.who }}</div>
        <div class="note">{{ x.note }}</div>
      </div>
    </div>
    <figcaption>agent 只接剩下那块需要判断的活</figcaption>
  </figure>
</template>

<style scoped>
.cf { margin: 28px 0; padding: 22px; border-radius: 20px; background: var(--cream); border: 1px solid var(--line); }
.tag { font-size: 12px; letter-spacing: 1px; color: var(--vp-c-text-3); margin-bottom: 14px; }
.row { display: grid; grid-template-columns: repeat(5, minmax(0,1fr)); gap: 10px; }
.st { text-align: center; }
.box { height: 70px; display: flex; align-items: center; justify-content: center; border-radius: 14px; border: 1px solid var(--line); background: var(--vp-c-bg); font-weight: 700; font-size: 15px; padding: 0 6px; }
.hot .box { border: 3px solid var(--clay); box-shadow: 0 10px 26px rgba(217,119,87,.25); }
.stem { width: 2px; height: 18px; margin: 0 auto; }
.who { display: inline-block; color: #fff; font-size: 13px; font-weight: 700; padding: 4px 12px; border-radius: 999px; white-space: nowrap; }
.note { margin-top: 8px; font-size: 12.5px; color: var(--vp-c-text-2); line-height: 1.5; }
figcaption { margin-top: 16px; text-align: center; font-family: var(--serif); font-size: 18px; }
@media (max-width: 640px) {
  .row { grid-template-columns: 1fr; }
  .st { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 4px 10px; text-align: left; }
  .box { height: 52px; justify-content: flex-start; padding: 0 14px; }
  .stem { display: none; }
  .note { grid-column: 1 / -1; margin: 0 0 6px 14px; }
}
</style>
