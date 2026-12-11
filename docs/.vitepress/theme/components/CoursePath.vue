<script setup lang="ts">
const A = 'https://academy.claude.com/courses/'
const parts = [
  { name: '打底', sub: '先知道模型能做什么', items: [
    { t: 'AI capabilities and limitations', zh: '模型能做什么、做不到什么', url: A + 'ai-capabilities-and-limitations' },
    { t: 'AI Fluency for builders', zh: '面向开发者的 AI Fluency（4D 框架）', url: A + 'ai-fluency-for-builders' },
    { t: 'Claude Platform and Model Foundations', zh: '写 prompt 前先定入口、功能、模型、上下文', url: '', lock: true },
    { t: 'Choosing the right Claude model', zh: '怎么挑合适的 Claude 模型', url: 'https://academy.claude.com/tutorials/choosing-the-right-claude-model', tutorial: true },
  ]},
  { name: '动手', sub: '从 API 到 agent 循环', items: [
    { t: 'Claude Platform 101', zh: '从第一次 API 调用到 agent 循环、工具、托管 agent', url: A + 'claude-platform-101' },
    { t: 'Claude Code 101', zh: 'Claude Code 入门', url: A + 'claude-code-101' },
    { t: 'Claude Code in action', zh: '长时间放手跑、权限模式、hooks', url: A + 'claude-code-in-action' },
    { t: 'Introduction to Model Context Protocol', zh: '用 MCP 把 Claude 接进客户系统', url: A + 'introduction-to-model-context-protocol' },
    { t: 'Introduction to agent skills', zh: '把跑通的做法打包成 Skills 给团队复用', url: A + 'introduction-to-agent-skills' },
  ]},
  { name: '交付', sub: '这份工作的大头', items: [
    { t: 'Delivery Methodology', zh: '判断场景、设计试点、测基线', url: '', lock: true },
    { t: 'Driving enterprise adoption of Claude', zh: '把客户从第一次用上带到规模化', url: '', lock: true },
  ]},
]
</script>

<template>
  <div class="cp">
    <div v-for="(p, i) in parts" :key="i" class="part">
      <div class="ph"><span class="k">第 {{ i + 1 }} 段</span><b>{{ p.name }}</b><em>{{ p.sub }}</em></div>
      <component :is="c.url ? 'a' : 'div'" v-for="c in p.items" :key="c.t" class="c" :class="{ lock: c.lock }" :href="c.url || undefined" target="_blank" rel="noopener">
        <span class="zh">{{ c.zh }}</span>
        <span class="en">{{ c.t }}</span>
        <span class="st">{{ c.lock ? '🔒 限合作伙伴' : c.tutorial ? '免费教程 ↗' : '免费 ↗' }}</span>
      </component>
    </div>
  </div>
</template>

<style scoped>
.cp { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; margin: 24px 0; }
.part { display: flex; flex-direction: column; gap: 10px; }
.ph { padding: 4px 2px 6px; border-bottom: 2px solid var(--vp-c-text-1); }
.ph .k { font-size: 12px; color: var(--clay-deep); letter-spacing: 1px; display: block; }
.ph b { font-family: var(--serif); font-size: 22px; margin-right: 8px; }
.ph em { font-style: normal; font-size: 13px; color: var(--vp-c-text-3); }
.c { display: flex; flex-direction: column; gap: 3px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--line); background: var(--vp-c-bg); text-decoration: none !important; color: inherit !important; transition: all .2s; }
a.c:hover { border-color: var(--clay); transform: translateY(-2px); box-shadow: 0 8px 20px rgba(217,119,87,.14); }
.c.lock { border-style: dashed; background: transparent; }
.zh { font-size: 14.5px; font-weight: 600; line-height: 1.45; }
.en { font-size: 12px; color: var(--vp-c-text-3); }
.st { font-size: 12px; color: var(--olive); font-weight: 600; }
.lock .st { color: var(--clay-deep); }
@media (max-width: 760px) { .cp { grid-template-columns: 1fr; } }
</style>
