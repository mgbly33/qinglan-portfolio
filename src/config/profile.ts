/**
 * ============================================================================
 * 青岚造物 · QINGLAN — 个人与工作室集中配置中心
 * ----------------------------------------------------------------------------
 * 只需修改本文件（以及 src/data/projects.ts 中的项目链接），30 秒即可将整站
 * 完整替换为你自己的工作室名号、联系方式、档期状态与服务报价。
 * ============================================================================
 */

export interface BilingualText {
  zh: string;
  en: string;
}

export interface ServiceOffering {
  id: 'brand-flagship' | 'commercial-saas' | 'ai-workflow';
  numeral: string;
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  idealFor: BilingualText;
  deliverables: {
    zh: string[];
    en: string[];
  };
  timeline: BilingualText;
  budget: BilingualText;
  accentNote: BilingualText;
}

export interface TrustMetric {
  value: string;
  unit?: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface CapabilityGroup {
  id: string;
  numeral: string;
  title: BilingualText;
  summary: BilingualText;
  skills: string[];
}

export interface ClientQuote {
  id: string;
  quote: BilingualText;
  author: BilingualText;
  role: BilingualText;
  projectTag: string;
}

export const STUDIO_PROFILE = {
  /** 工作室名号与印章刻字 */
  studio: {
    nameZh: '青岚造物',
    nameEn: 'QINGLAN',
    fullNameEn: 'QINGLAN STUDIO',
    /** 朱砂印章上的 2~4 个汉字 */
    sealText: '青岚',
    /** Hero 右侧竖排题识 */
    verticalInscriptionZh: '丙午新艺 · 以码绘境 · 器成商业',
    verticalInscriptionEn: 'DIGITAL ARTIFACTS · FULL-STACK CRAFT',
    founderTitle: {
      zh: '独立数字造物工作室 · 全栈架构与交互设计',
      en: 'Independent Digital Craft Studio · Full-Stack Engineering & Interactive Design',
    },
    location: {
      zh: '中国 · 上海 / 杭州（支持全球远程协作）',
      en: 'Shanghai & Hangzhou, China · Remote Worldwide',
    },
    timezone: 'UTC+8',
  },

  /** 当前接单档期状态（控制顶部、Hero 与约稿区的呼吸徽章） */
  availability: {
    open: true,
    badge: {
      zh: '开放 2026 Q4 档期 · 仅余 2 席',
      en: 'Open for 2026 Q4 · 2 Slots Left',
    },
    responseTime: {
      zh: '工作日 24 小时内由主理人 1v1 深度回复',
      en: 'Direct 1-on-1 response from the founder within 24h',
    },
  },

  /** 联系方式与约稿表单接口（替换为你的真实信息） */
  contact: {
    email: 'hello@qinglan.studio',
    wechat: 'QinglanStudio_Art',
    githubUrl: 'https://github.com/mgbly33',
    githubHandle: 'github.com/mgbly33',
    /**
     * 可选：配置 Formspree / Resend / 飞书机器人 Webhook URL，即可真实异步投递约稿表单。
     * 留空 "" 时将自动启用「优雅需求简报生成 + 一键复制发微信/邮件」兜底模式，永不报错。
     */
    formWebhookUrl: '',
  },

  /** 第三幕：三大高客单价接单服务方向 */
  services: [
    {
      id: 'brand-flagship',
      numeral: '壹',
      index: '01',
      title: {
        zh: '品牌旗舰官网与交互定制',
        en: 'Flagship Brand Websites & 3D Craft',
      },
      subtitle: {
        zh: '从视觉美术指导到 WebGL / 3D 产品定制全链路落成',
        en: 'Art direction, bespoke motion & interactive 3D configurators',
      },
      idealFor: {
        zh: '适合：高端消费电子、新锐设计品牌、融资期科技企业与出海硬件团队',
        en: 'Ideal for: Premium hardware, design-led brands & funded tech ventures',
      },
      deliverables: {
        zh: [
          '专属视觉体系与博物馆级动效交互设计',
          'WebGL / Three.js 3D 展陈或实时定制器',
          '响应式双语官网 + 无头 CMS / 订单后台',
          'SEO / OpenGraph 与 95+ Lighthouse 性能调优',
        ],
        en: [
          'Bespoke visual identity & museum-grade motion choreography',
          'Interactive WebGL / Three.js 3D showcase or product configurator',
          'Bilingual responsive storefront + headless CMS & order backend',
          'Technical SEO, OpenGraph & 95+ Lighthouse optimization',
        ],
      },
      timeline: {
        zh: '3 – 5 周交付',
        en: '3 – 5 Weeks',
      },
      budget: {
        zh: '¥35,000 – ¥85,000+',
        en: '$5,000 – $12,000+',
      },
      accentNote: {
        zh: '代表作：AURA 声学旗舰定制站',
        en: 'Featured: AURA Acoustic Flagship',
      },
    },
    {
      id: 'commercial-saas',
      numeral: '贰',
      index: '02',
      title: {
        zh: '商业 SaaS 与企业级管理系统',
        en: 'Commercial SaaS & Enterprise Platforms',
      },
      subtitle: {
        zh: '高密度数据可视化、多租户权限与高可靠前后端分离工程',
        en: 'Multi-tenant architecture, RBAC & high-density analytics',
      },
      idealFor: {
        zh: '适合：B2B 增长平台、企业数字化中台、订阅制软件与内部运营工具',
        en: 'Ideal for: B2B SaaS startups, ops platforms & enterprise dashboards',
      },
      deliverables: {
        zh: [
          '完整产品信息架构与高可读性设计系统',
          'Node.js / Fastify + Prisma + PostgreSQL 后端',
          '多租户隔离、RBAC 细粒度权限与审计日志',
          '实时数据看板、报表导出与容器化部署脚本',
        ],
        en: [
          'Scalable information architecture & clean design system',
          'Node.js / Fastify + Prisma + PostgreSQL production API',
          'Multi-tenant isolation, granular RBAC & audit logging',
          'Real-time analytics dashboards, exports & Docker deployment',
        ],
      },
      timeline: {
        zh: '5 – 8 周交付',
        en: '5 – 8 Weeks',
      },
      budget: {
        zh: '¥60,000 – ¥150,000+',
        en: '$8,500 – $22,000+',
      },
      accentNote: {
        zh: '代表作：PulseOps 商业增长 SaaS',
        en: 'Featured: PulseOps Growth SaaS',
      },
    },
    {
      id: 'ai-workflow',
      numeral: '叁',
      index: '03',
      title: {
        zh: 'AI 智能体与定制化工作流系统',
        en: 'AI Agents & Visual Workflow Systems',
      },
      subtitle: {
        zh: '可视化节点编排、多模型调度、RAG 知识库与 SSE 流式体验',
        en: 'Node-based orchestration, multi-LLM routing, RAG & SSE streaming',
      },
      idealFor: {
        zh: '适合：AI 原生创业产品、企业知识自动化、内容与研发提效平台',
        en: 'Ideal for: AI-native products, enterprise automation & knowledge ops',
      },
      deliverables: {
        zh: [
          'React Flow 可视化画布与交互式调试台',
          'Python FastAPI 异步编排引擎与 SSE 实时流推送',
          '多模型路由（OpenAI / Gemini / DeepSeek / 本地模型）',
          'Token 成本观测、知识库向量检索与权限管控',
        ],
        en: [
          'React Flow visual node canvas & live execution debugger',
          'Python FastAPI async orchestrator with SSE token streaming',
          'Multi-model router (OpenAI / Gemini / DeepSeek / local models)',
          'Token telemetry, RAG vector retrieval & workspace governance',
        ],
      },
      timeline: {
        zh: '4 – 7 周交付',
        en: '4 – 7 Weeks',
      },
      budget: {
        zh: '¥50,000 – ¥120,000+',
        en: '$7,000 – $18,000+',
      },
      accentNote: {
        zh: '代表作：SynthFlow 智能体编排引擎',
        en: 'Featured: SynthFlow AI Orchestrator',
      },
    },
  ] as ServiceOffering[],

  /** 第五幕：信赖指标 */
  metrics: [
    {
      value: '100',
      unit: '%',
      label: { zh: '全栈源码完整交付', en: 'Full Source Code Ownership' },
      detail: { zh: '无加密绑定，附清晰架构与部署文档', en: 'Clean repos, architecture notes & deploy guides' },
    },
    {
      value: '95',
      unit: '+',
      label: { zh: 'Lighthouse 性能基准', en: 'Lighthouse Performance' },
      detail: { zh: '兼顾艺术视觉张力与毫秒级首屏体验', en: 'Art-grade visuals tuned for crisp speed' },
    },
    {
      value: '1v1',
      label: { zh: '创作者直连沟通', en: 'Founder-Direct Collaboration' },
      detail: { zh: '设计即工程，杜绝层层传话与需求失真', en: 'Zero agency handoff loss from design to prod' },
    },
  ] as TrustMetric[],

  /** 第五幕：技艺图谱 */
  capabilities: [
    {
      id: 'frontend-art',
      numeral: '艺',
      title: { zh: '交互与视觉工程', en: 'Interactive & Visual Engineering' },
      summary: {
        zh: '以美术指导思维构建高帧率、高辨识度的现代 Web 体验',
        en: 'Art-directed web interfaces built for 60fps fluidity',
      },
      skills: [
        'React 19',
        'TypeScript',
        'Three.js / WebGL',
        'HTML5 Canvas',
        'Framer Motion',
        'Tailwind CSS',
        'React Flow',
        'Vite / Next.js',
      ],
    },
    {
      id: 'backend-arch',
      numeral: '构',
      title: { zh: 'Node.js & Python 双栈后端', en: 'Node.js & Python Backend' },
      summary: {
        zh: '面向商业生产环境的严谨数据模型、安全鉴权与高并发接口',
        en: 'Production-grade APIs, relational modeling & RBAC security',
      },
      skills: [
        'Node.js / Fastify',
        'Python / FastAPI',
        'PostgreSQL',
        'Prisma ORM',
        'Redis',
        'JWT & RBAC',
        'REST / SSE',
        'Webhooks',
      ],
    },
    {
      id: 'ai-cloud',
      numeral: '器',
      title: { zh: 'AI 工程与云原生部署', en: 'AI Engineering & Cloud Ops' },
      summary: {
        zh: '从多智能体工作流编排到自动化构建、监控与全球边缘发布',
        en: 'Agentic DAG orchestration, RAG & resilient cloud delivery',
      },
      skills: [
        'LLM Orchestration',
        'RAG / Vector DB',
        'Prompt Systems',
        'Docker / Compose',
        'Vercel / Cloudflare',
        'Nginx / Linux',
        'CI/CD Pipelines',
        'Observability',
      ],
    },
  ] as CapabilityGroup[],

  /** 第五幕：精选合作寄语 */
  testimonials: [
    {
      id: 't1',
      quote: {
        zh: '“青岚不仅把我们的声学硬件做出了美术馆级的 3D 线上展厅，更在五周内把定制下单与后台交付跑通。上线首月，官网高意向询盘提升了 2.4 倍。”',
        en: '"QINGLAN turned our flagship acoustic hardware into a museum-caliber 3D online experience—and wired the full customizer backend in five weeks. Qualified inquiries rose 2.4x in month one."',
      },
      author: { zh: '林致远', en: 'Zhiyuan Lin' },
      role: { zh: 'AURA 声学联合创始人', en: 'Co-founder, AURA Acoustics' },
      projectTag: 'AURA',
    },
    {
      id: 't2',
      quote: {
        zh: '“很少见到既懂审美留白、又能写扎实多租户 RBAC 后端的创作者。PulseOps 的界面让投资人和企业客户一眼就觉得我们是成熟团队。”',
        en: '"Rare to find a craftsperson who pairs editorial restraint with rock-solid multi-tenant RBAC engineering. PulseOps immediately gave our enterprise buyers confidence."',
      },
      author: { zh: '陈嘉宁', en: 'Jianing Chen' },
      role: { zh: 'PulseOps 产品副总裁', en: 'VP of Product, PulseOps' },
      projectTag: 'PulseOps',
    },
    {
      id: 't3',
      quote: {
        zh: '“我们的 AI 工作流平台既有复杂节点画布，又要保证流式输出零卡顿。青岚从架构选型到 SSE 调试台一气呵成，交付源码干净得像教科书。”',
        en: '"Our AI platform needed both a complex node graph and buttery SSE token streaming. QINGLAN architected the FastAPI engine and canvas cleanly—source code reads like a textbook."',
      },
      author: { zh: '顾明哲', en: 'Mingzhe Gu' },
      role: { zh: 'SynthFlow 研发负责人', en: 'Head of Engineering, SynthFlow' },
      projectTag: 'SynthFlow',
    },
  ] as ClientQuote[],

  /** 约稿表单预算区间选项 */
  budgetOptions: [
    { id: 'tier-1', zh: '¥3万 – ¥6万', en: '$5k – $9k' },
    { id: 'tier-2', zh: '¥6万 – ¥12万', en: '$9k – $18k' },
    { id: 'tier-3', zh: '¥12万以上', en: '$18k+' },
    { id: 'tier-flex', zh: '待共创评估', en: 'To Be Scoped' },
  ],

  /** 约稿表单上线周期选项 */
  timelineOptions: [
    { id: 'asap', zh: '1 个月内启动', en: 'Within 1 Month' },
    { id: 'quarter', zh: '1 – 2 个月内', en: '1 – 2 Months' },
    { id: 'flexible', zh: '时间充裕，重在打磨', en: 'Flexible / Craft-First' },
  ],
} as const;
