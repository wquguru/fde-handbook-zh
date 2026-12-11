export interface Step { no: string; title: string; one: string; key: string }
export interface Phase { no: number; name: string; en: string; color: string; link: string; steps: Step[] }

export const phases: Phase[] = [
  { no: 1, name: '排优先级', en: 'Prioritize', color: '#D97757', link: '/method/01-prioritize', steps: [
    { no: '01', title: '给场景排优先级', one: '两道检查点：像不像 agent 的活、现在能不能开建。', key: '能写成代码的先拆出去，权限和安全评审第一天就启动' },
  ]},
  { no: 2, name: '发现与设计', en: 'Discover & design', color: '#788C5D', link: '/method/02-discover-design', steps: [
    { no: '02', title: '摸清场景', one: '和专家一起把真实工作流从头看到尾，记下基线。', key: '需求文档 ARD 第一天就开，空白处就是下次访谈的议程' },
    { no: '03', title: '设计 agent 架构', one: '先重画目标流程，再定触发、工具、决策点和升级路径。', key: '目标流程写得和现状一样细，专家才能逐条对比' },
    { no: '04', title: '设计 agent 平台', one: 'MCP 服务、运行时、基础设施和托管方式。', key: '一个企业或事业部一套平台，用例在上面复用' },
    { no: '05', title: '定验收标准', one: '准确率、关键错误、人工确认点、权限边界，书面签字。', key: '进生产测试前锁死，标准一直变是延期的常见原因' },
  ]},
  { no: 3, name: '构建、评估、验证', en: 'Build, evaluate, prove', color: '#6A9BCC', link: '/method/03-build-evaluate', steps: [
    { no: '06', title: '做原型', one: '照着 SOP 和需求文档，第零天就做出能演示的原型。', key: '专家对着演示给反馈，比读规格书快得多' },
    { no: '07', title: '建评估集', one: '用真实生产快照做黄金集，把验收标准变成评分器。', key: '合成数据只用在最早的原型' },
    { no: '08', title: '对着评估爬坡', one: '整套跑、读轨迹、聚类失败、修最常见的、整套回归。', key: '先定预算和停止条件，版本化发布' },
    { no: '09', title: '搭生产环境', one: '把工具指向真实系统，接好身份、权限和触发。', key: '上线前跑一次生产冒烟测试' },
    { no: '10', title: '影子模式', one: '在真实案例上跑但不执行，和现有流程用同一把尺子比。', key: '越早进影子模式越好' },
  ]},
  { no: 4, name: '上线', en: 'Go live', color: '#D97757', link: '/method/04-go-live', steps: [
    { no: '11', title: '上线签字', one: '拿证据对一遍早已约定的标准，业务和治理方签字。', key: '决策应当近乎机械' },
  ]},
  { no: 5, name: '持续运营', en: 'Sustain', color: '#788C5D', link: '/method/05-sustain', steps: [
    { no: '12', title: '规划放量', one: '一次全切、按案例类型逐步放，或限时试点。', key: '回滚条件具体到值班的人不开会就能执行' },
    { no: '13', title: '维护 agent', one: '上线前指定负责人，任何改动先过评估再分批发布。', key: '换模型也要跑回归评估' },
  ]},
]
