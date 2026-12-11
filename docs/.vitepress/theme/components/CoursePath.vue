<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
const A = 'https://academy.claude.com/courses/'
type C = { zh: string; t: string; url?: string; lock?: boolean; about: string; use: string; link: string; linkText: string }
const parts: { name: string; sub: string; items: C[] }[] = [
  { name: '打底', sub: '先知道模型能做什么', items: [
    { zh: '模型能做什么、做不到什么', t: 'AI capabilities and limitations', url: A + 'ai-capabilities-and-limitations',
      about: '建立对模型能力边界的直觉，知道哪些事它稳定能做、哪些事会出错。', use: '步骤 01 排优先级时，判断一件事像不像 agent 的活，靠的就是这份直觉。', link: '/method/01-prioritize#step-01', linkText: '读步骤 01 · 先排除' },
    { zh: '面向开发者的 AI Fluency', t: 'AI Fluency for builders', url: A + 'ai-fluency-for-builders',
      about: '用 4D 框架讲怎么有效、高效、负责任地和 AI 协作，这一版面向搭建者。', use: '贯穿整条路径的思维方式，适合在动手之前先过一遍。', link: '/guide/', linkText: '读什么是 FDE' },
    { zh: '平台与模型基础', t: 'Claude Platform and Model Foundations', lock: true,
      about: '写 prompt 之前先定四件事，入口、功能、模型、上下文。', use: '对应步骤 03 设计 agent 架构和 04 设计平台，手册里有公开整理。', link: '/method/02-discover-design#step-03', linkText: '读步骤 03 · 设计架构' },
    { zh: '怎么挑合适的 Claude 模型', t: 'Choosing the right Claude model', url: 'https://academy.claude.com/tutorials/choosing-the-right-claude-model',
      about: '在不同模型之间按任务权衡效果、成本和延迟。', use: '影子模式会量出每单成本和延迟，换模型前也要先跑回归评估。', link: '/method/03-build-evaluate#step-10', linkText: '读步骤 10 · 影子模式' },
  ]},
  { name: '动手', sub: '从 API 到 agent 循环', items: [
    { zh: 'Claude Platform 101', t: 'Claude Platform 101', url: A + 'claude-platform-101',
      about: '从第一次 API 调用、选模型，到什么时候自己跑 agent 循环、什么时候用托管 agent。', use: '步骤 06 第零天做原型，需要的就是这套基本功。', link: '/method/03-build-evaluate#step-06', linkText: '读步骤 06 · 做原型' },
    { zh: 'Claude Code 101', t: 'Claude Code 101', url: A + 'claude-code-101',
      about: 'Claude Code 入门。', use: '做原型、搭评估脚手架、改提示词和工具，都可以交给它。', link: '/method/03-build-evaluate#step-06', linkText: '读步骤 06 · 做原型' },
    { zh: 'Claude Code 实战', t: 'Claude Code in action', url: A + 'claude-code-in-action',
      about: '让 Claude Code 长时间放手跑，同时能引导、配置、自动化和验证它的工作，涉及权限模式和 hooks。', use: '步骤 08 对着评估爬坡是长时间的迭代循环，正好用得上。', link: '/method/03-build-evaluate#step-08', linkText: '读步骤 08 · 爬坡' },
    { zh: 'MCP 入门', t: 'Introduction to Model Context Protocol', url: A + 'introduction-to-model-context-protocol',
      about: '用 MCP 的工具、资源、提示词三种原语，把 Claude 接到外部系统。', use: '步骤 04 设计平台，通常一个源系统一个 MCP 服务。', link: '/method/02-discover-design#step-04', linkText: '读步骤 04 · 设计平台' },
    { zh: 'Agent Skills 入门', t: 'Introduction to agent skills', url: A + 'introduction-to-agent-skills',
      about: '怎么构建、配置和分享 Skills，把跑通的做法打包给团队复用。', use: '原型里就会用到 Skills，上线后维护时也靠它沉淀经验。', link: '/method/05-sustain#step-13', linkText: '读步骤 13 · 维护' },
  ]},
  { name: '交付', sub: '这份工作的大头', items: [
    { zh: '交付方法论', t: 'Delivery Methodology', lock: true,
      about: '判断场景、设计试点、测基线。', use: 'Anthropic FDE 团队公开了完整的 13 步方法论，本手册就是它的中文精读。', link: '/method/', linkText: '读 13 步全景' },
    { zh: '推动企业落地 Claude', t: 'Driving enterprise adoption of Claude', lock: true,
      about: '把客户从第一次用上带到规模化。', use: '对应阶段 5，放量方式、回滚条件和培训都在这里。', link: '/method/05-sustain#step-12', linkText: '读步骤 12 · 放量' },
  ]},
]
const open = ref<string | null>(null)
const toggle = (k: string) => { open.value = open.value === k ? null : k }
</script>

<template>
  <div class="cp">
    <div v-for="(p, i) in parts" :key="i" class="part">
      <div class="ph"><span class="k">第 {{ i + 1 }} 段</span><b>{{ p.name }}</b><em>{{ p.sub }}</em></div>
      <div v-for="c in p.items" :key="c.t" class="c" :class="{ lock: c.lock, on: open === c.t }">
        <button class="hd" :aria-expanded="open === c.t" @click="toggle(c.t)">
          <span class="zh">{{ c.zh }}</span>
          <span class="en">{{ c.t }}</span>
          <span class="st">{{ c.lock ? '🔒 限合作伙伴 · 看手册替代' : '免费 · 点开看导读' }}<i>{{ open === c.t ? '−' : '+' }}</i></span>
        </button>
        <div v-if="open === c.t" class="bd">
          <p><b>讲什么</b>{{ c.about }}</p>
          <p><b>用在哪</b>{{ c.use }}</p>
          <a class="go" :href="withBase(c.link)">{{ c.linkText }} →</a>
          <a v-if="c.url" class="off" :href="c.url" target="_blank" rel="noopener">官方课程页</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cp { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; margin: 24px 0; align-items: start; }
.part { display: flex; flex-direction: column; gap: 10px; }
.ph { padding: 4px 2px 6px; border-bottom: 2px solid var(--vp-c-text-1); }
.ph .k { font-size: 12px; color: var(--clay-deep); letter-spacing: 1px; display: block; }
.ph b { font-family: var(--serif); font-size: 22px; margin-right: 8px; }
.ph em { font-style: normal; font-size: 13px; color: var(--vp-c-text-3); }
.c { border-radius: 12px; border: 1px solid var(--line); background: var(--vp-c-bg); transition: border-color .2s, box-shadow .2s; }
.c:hover, .c.on { border-color: var(--clay); box-shadow: 0 8px 20px rgba(217,119,87,.12); }
.c.lock { border-style: dashed; background: transparent; }
.hd { display: flex; flex-direction: column; gap: 3px; width: 100%; text-align: left; padding: 12px 14px; }
.zh { font-size: 14.5px; font-weight: 600; line-height: 1.45; }
.en { font-size: 12px; color: var(--vp-c-text-3); }
.st { display: flex; justify-content: space-between; font-size: 12px; color: var(--olive); font-weight: 600; }
.st i { font-style: normal; font-size: 16px; line-height: 1; color: var(--vp-c-text-3); }
.lock .st { color: var(--clay-deep); }
.bd { padding: 0 14px 14px; border-top: 1px dashed var(--line); margin-top: 2px; }
.bd p { margin: 10px 0 0 !important; font-size: 13.5px; line-height: 1.65 !important; color: var(--vp-c-text-2); }
.bd b { display: block; font-size: 12px; color: var(--vp-c-text-3); font-weight: 600; letter-spacing: 1px; }
.go { display: inline-block; margin-top: 12px; padding: 6px 14px; border-radius: 999px; background: var(--vp-c-text-1); color: var(--vp-c-bg) !important; font-size: 13px; font-weight: 600; text-decoration: none !important; }
.off { display: block; margin-top: 10px; font-size: 12px; color: var(--vp-c-text-3) !important; text-decoration: underline; text-decoration-color: var(--line); }
@media (max-width: 760px) { .cp { grid-template-columns: 1fr; } }
</style>
