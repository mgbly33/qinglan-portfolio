import type { BilingualText } from '../config/profile';

/**
 * ============================================================================
 * 典藏作品数据中心（AURA / PulseOps / SynthFlow）
 * ----------------------------------------------------------------------------
 * 替换指南：
 * 1. 将 `liveUrl` 与 `repoUrl` 替换为你真实部署后的线上地址与 GitHub 链接。
 * 2. 若需展示真实项目截图或录屏动图，将图片放入 `public/previews/` 并在下方填入
 *    `previewImage: '/previews/aura.png'`；留空则自动渲染高定可交互微缩应用！
 * ============================================================================
 */

export type ProjectPreviewKind = 'aura' | 'pulseops' | 'synthflow';

export interface ProjectMetric {
  value: string;
  label: BilingualText;
}

export interface ArchNodeDetail {
  name: string;
  protocol: string;
  sla: string;
  responsibility: BilingualText;
}

export interface ArchLayer {
  layer: BilingualText;
  nodes: ArchNodeDetail[];
  note: BilingualText;
}

export interface CodeExcerpt {
  filename: string;
  language: string;
  caption: BilingualText;
  code: string;
}

export interface ProjectItem {
  id: ProjectPreviewKind;
  numeral: string;
  indexLabel: string;
  name: string;
  filterKey: 'brand' | 'saas' | 'ai';
  category: BilingualText;
  year: string;
  tagline: BilingualText;
  summary: BilingualText;
  previewKind: ProjectPreviewKind;
  /** 可选：填入真实截图路径（如 '/previews/aura.webp'）后将自动替换内置微缩交互应用 */
  previewImage?: string;
  liveUrl: string;
  repoUrl: string;
  techStack: string[];
  metrics: ProjectMetric[];
  demoCredentials: {
    role: BilingualText;
    account: string;
    password: string;
    hint: BilingualText;
  };
  caseStudy: {
    businessContext: BilingualText;
    architectureHighlights: {
      zh: string[];
      en: string[];
    };
    databaseAndSecurity: BilingualText;
    breakthrough: BilingualText;
    architectureDiagram: ArchLayer[];
    codeExcerpt: CodeExcerpt;
  };
}

export const CURATED_PROJECTS: ProjectItem[] = [
  {
    id: 'aura',
    numeral: '壹',
    indexLabel: 'EXHIBIT 01',
    name: 'AURA',
    filterKey: 'brand',
    category: {
      zh: '高端品牌旗舰站 & 3D 声学定制平台',
      en: 'Flagship Brand Storefront & 3D Customizer',
    },
    year: '2026',
    tagline: {
      zh: '以精密工业美学与实时 3D 定制体验，重塑高端声学硬件线上成交闭环',
      en: 'Precision acoustic storytelling paired with real-time 3D hardware customization',
    },
    summary: {
      zh: '面向新锐高定声学品牌打造的旗舰官网与个性化定制平台。集成了 Three.js 实时材质/声学腔体 3D 预览、激光铭文定制、以及基于 Fastify + Prisma 的定制订单与库存配置后台。',
      en: 'A flagship digital atelier for a precision audio brand. Combines real-time Three.js material & acoustic chamber customization, live engraving previews, and a Fastify + Prisma order engine.',
    },
    previewKind: 'aura',
    previewImage: '',
    liveUrl: 'https://aura-acoustic-demo.qinglan.studio',
    repoUrl: 'https://github.com/mgbly33/aura-acoustic',
    techStack: ['React 19', 'Three.js', 'WebGL PBR', 'Node.js / Fastify', 'Prisma', 'PostgreSQL'],
    metrics: [
      { value: '60 fps', label: { zh: '3D 实时 PBR 渲染', en: 'Real-time 3D PBR' } },
      { value: '+140%', label: { zh: '高客单定制转化', en: 'Configurator Conv.' } },
      { value: '< 1.2s', label: { zh: '首屏可交互耗时', en: 'First Interactive' } },
    ],
    demoCredentials: {
      role: { zh: '品牌管理后台演示账号', en: 'Admin Studio Demo Account' },
      account: 'curator@aura-audio.demo',
      password: 'AuraStudio#2026',
      hint: {
        zh: '前台 3D 定制器可直接免登录体验，后台支持查看实时定制单与 SKU 库存。',
        en: '3D storefront is open without sign-in; use credentials above for order & SKU studio.',
      },
    },
    caseStudy: {
      businessContext: {
        zh: '传统高端硬件官网常停留在静态产品图册，用户难以感知金属阳极氧化质感、声学格栅材质差异与个性化铭文效果，导致高客单价（¥8,000+）线上决策周期过长。项目目标是将线下体验店的「触感与仪式感」完整搬至浏览器，并打通后端定制报价与生产工单。',
        en: 'Luxury audio websites often stop at static lookbooks, leaving buyers uncertain about anodized finishes, grille weaves, and custom engravings for $1,200+ gear. AURA brings flagship showroom tactility into the browser and links every visual choice straight to production orders.',
      },
      architectureHighlights: {
        zh: [
          '采用按需加载的 Three.js / WebGL 材质管线与 Draco 几何压缩，在保持微米级金属拉丝高光的同时控制 3D 资源体积在 2.8MB 以内。',
          '前后端完全分离：前端通过声明式配置状态机实时计算定制价与交期，后端 Fastify API 实施价格二次核验与幂等下单锁，杜绝篡改。',
          '内置品牌管理台支持实时上下架限定配色、管理预约试听与导出定制铭文生产清单。',
        ],
        en: [
          'On-demand Three.js PBR material pipeline with Draco compression delivers crisp brushed-metal reflections within a 2.8MB asset budget.',
          'Clean frontend-backend separation: client state drives instant 3D previews while Fastify verifies pricing rules and enforces idempotent order creation.',
          'Integrated studio back-office manages limited finishes, showroom bookings, and engraving production sheets.',
        ],
      },
      databaseAndSecurity: {
        zh: '基于 Prisma + PostgreSQL 构建 SKU 组合变体、定制订单与试听预约表；使用 Zod 强类型入参校验、JWT 双令牌鉴权与基于速率限制保护下单接口。',
        en: 'Relational SKU variant, bespoke order, and booking schema via Prisma & PostgreSQL; guarded with Zod schema validation, JWT auth, and rate-limited checkout endpoints.',
      },
      breakthrough: {
        zh: '通过环境贴图烘焙 + 动态光照衰减策略，在核显轻薄本与主流手机上均实现稳定 60fps 旋转与材质切换，同时为不支持 WebGL 的环境自动降级为高清序列帧展台。',
        en: 'Baked HDR environment lighting paired with adaptive DPR scaling maintains 60fps across laptops and phones, with graceful high-res frame fallback for constrained GPUs.',
      },
      architectureDiagram: [
        {
          layer: { zh: '体验展示层', en: 'Experience Layer' },
          nodes: [
            {
              name: 'React 19 Storefront',
              protocol: 'ESM + Lazy Hydration',
              sla: 'FCP < 0.9s',
              responsibility: {
                zh: '承载品牌叙事长卷与配置状态机，仅在 3D 视口进入视野时按需挂载渲染引擎。',
                en: 'Manages editorial storefront & configurator state, hydrating 3D stage lazily on intersection.',
              },
            },
            {
              name: 'Three.js PBR Canvas',
              protocol: 'WebGL2 + Draco',
              sla: '60 fps locked',
              responsibility: {
                zh: '实时计算阳极氧化金属粗糙度、环境贴图反射与自定义激光铭文贴图合成。',
                en: 'Renders anodized metal roughness, baked HDR reflections & live engraving decal maps.',
              },
            },
            {
              name: 'Scroll Choreography',
              protocol: 'Lenis + Motion',
              sla: '0 layout shift',
              responsibility: {
                zh: '驱动声学腔体爆炸视图拆解动画，随滚动进度平滑映射相机机位。',
                en: 'Drives exploded acoustic-chamber camera keyframes synced to smooth scroll progress.',
              },
            },
          ],
          note: { zh: '60fps 3D 交互与材质实时切换', en: '60fps 3D rendering & live finish switching' },
        },
        {
          layer: { zh: '商业服务层', en: 'Commerce API Layer' },
          nodes: [
            {
              name: 'Fastify REST API',
              protocol: 'HTTPS / JSON + Zod',
              sla: 'P95 < 35ms',
              responsibility: {
                zh: '提供高吞吐商品配置、预约试听与管理台接口，全路由严格 Schema 校验。',
                en: 'High-throughput storefront, booking & admin APIs with strict Zod runtime validation.',
              },
            },
            {
              name: 'Pricing Rule Engine',
              protocol: 'Server-Verified',
              sla: '100% tamper-proof',
              responsibility: {
                zh: '服务端根据材质、铭文与限量版系数二次重算金额，杜绝前端篡改报价。',
                en: 'Recomputes finish, engraving & limited-edition totals server-side before checkout.',
              },
            },
            {
              name: 'Idempotent Checkout',
              protocol: 'Idempotency-Key',
              sla: 'Zero double-charge',
              responsibility: {
                zh: '采用幂等键 + 数据库行锁扣减限量版库存，保障高并发抢购零超卖。',
                en: 'Uses idempotency keys & row-level inventory locks to eliminate overselling.',
              },
            },
          ],
          note: { zh: '价格核验、定制单生成与鉴权控制', en: 'Server-side pricing validation & auth' },
        },
        {
          layer: { zh: '数据与资产层', en: 'Data & Assets' },
          nodes: [
            {
              name: 'PostgreSQL + Prisma',
              protocol: 'ACID Transactions',
              sla: '99.95% uptime',
              responsibility: {
                zh: '持久化 SKU 变体、定制铭文工单、试听日历与管理员操作审计。',
                en: 'Stores SKU variants, engraving work-orders, showroom schedules & audit trails.',
              },
            },
            {
              name: 'CDN Draco Models',
              protocol: 'HTTP/3 Edge Cache',
              sla: '2.8MB total',
              responsibility: {
                zh: '全球边缘节点缓存 Draco 压缩几何与 KTX2 纹理，跨区加载秒开。',
                en: 'Edge-cached Draco meshes and KTX2 textures for instant global asset delivery.',
              },
            },
          ],
          note: { zh: 'SKU 变体管理与全球边缘模型分发', en: 'Variant inventory & edge-cached 3D assets' },
        },
      ],
      codeExcerpt: {
        filename: 'server/routes/custom-order.ts',
        language: 'TypeScript · Fastify + Prisma',
        caption: {
          zh: '服务端价格二次核验与幂等事务锁，确保高客单 3D 定制订单零篡改、零超卖',
          en: 'Server-side pricing verification and atomic inventory lock for bespoke 3D orders',
        },
        code: `export async function createBespokeOrder(req: FastifyRequest, reply: FastifyReply) {
  const payload = BespokeOrderSchema.parse(req.body);
  const idempotencyKey = req.headers['x-idempotency-key'] as string;

  return prisma.$transaction(async (tx) => {
    const existing = await tx.order.findUnique({ where: { idempotencyKey } });
    if (existing) return reply.code(200).send(existing);

    const sku = await tx.finishSku.findUniqueOrThrow({ where: { code: payload.finish } });
    if (sku.stock < 1) throw new HttpError(409, 'LIMITED_FINISH_SOLD_OUT');

    // Never trust client total — recompute finish + engraving surcharges server-side
    const verifiedTotalCents = sku.basePriceCents + (payload.engraving ? 48000 : 0);

    await tx.finishSku.update({ where: { id: sku.id }, data: { stock: { decrement: 1 } } });
    return tx.order.create({
      data: { idempotencyKey, skuId: sku.id, engraving: payload.engraving, totalCents: verifiedTotalCents },
    });
  });
}`,
      },
    },
  },
  {
    id: 'pulseops',
    numeral: '贰',
    indexLabel: 'EXHIBIT 02',
    name: 'PulseOps',
    filterKey: 'saas',
    category: {
      zh: '企业级商业增长 SaaS 平台',
      en: 'Enterprise Revenue & Growth SaaS',
    },
    year: '2026',
    tagline: {
      zh: '为高成长 B2B 团队打造的实时营收洞察、漏斗归因与多租户协作中枢',
      en: 'Real-time MRR intelligence, cohort attribution & multi-tenant team governance',
    },
    summary: {
      zh: '一套完整前后端分离的商业增长 SaaS 系统。涵盖高密度实时营收看板、客户生命周期留存分析、多租户工作空间切换、细粒度 RBAC 权限矩阵以及可追踪的团队操作审计日志。',
      en: 'A full-stack B2B growth platform featuring high-density revenue telemetry, cohort retention analytics, multi-tenant workspace isolation, fine-grained RBAC, and complete audit trails.',
    },
    previewKind: 'pulseops',
    previewImage: '',
    liveUrl: 'https://pulseops-saas-demo.qinglan.studio',
    repoUrl: 'https://github.com/mgbly33/pulseops-saas',
    techStack: ['React 19', 'TypeScript', 'Recharts', 'Node.js / Fastify', 'RBAC', 'PostgreSQL'],
    metrics: [
      { value: '48 ms', label: { zh: '聚合看板 P95 响应', en: 'Dashboard API P95' } },
      { value: 'RBAC', label: { zh: '多租户 4 级权限', en: '4-Tier Multi-Tenant' } },
      { value: '100%', label: { zh: '关键动作审计追踪', en: 'Audited Mutations' } },
    ],
    demoCredentials: {
      role: { zh: '多角色 SaaS 体验账号（支持切换管理员/分析师）', en: 'Multi-Role Demo Workspace' },
      account: 'owner@pulseops.demo',
      password: 'PulseOps#2026',
      hint: {
        zh: '登录后可在工作台一键体验 Owner / Analyst 权限隔离差异与实时 CSV 报表导出。',
        en: 'Sign in to inspect Owner vs. Analyst permission boundaries and live CSV reporting.',
      },
    },
    caseStudy: {
      businessContext: {
        zh: '成长型 SaaS 企业的营收、渠道投放与客户留存数据往往割裂在多个表格中，管理层每周需要耗费数小时手工拼表。PulseOps 将核心北极星指标（MRR、NRR、CAC 回收期与队列留存）收敛为克制清晰、毫秒级筛选的决策中台。',
        en: 'Scaling B2B teams frequently juggle fragmented spreadsheets for MRR, channel CAC, and churn. PulseOps unifies North Star metrics into a calm, sub-50ms analytical workspace built for executive clarity.',
      },
      architectureHighlights: {
        zh: [
          '设计多租户上下文中间件，所有数据库查询强制注入 `workspaceId` 隔离边界，从架构根源杜绝跨租户数据越权。',
          '实现声明式 RBAC 权限策略引擎（Owner / Admin / Analyst / Viewer），前后端同源校验按钮可见性与接口访问权。',
          '采用时间窗口预聚合 + Recharts 渐进渲染策略，面对十万级订单流水依然保持丝滑的区间筛选与环比对比。',
        ],
        en: [
          'Strict tenant-scoping middleware injects workspace boundaries on every query to eliminate cross-tenant data leakage by design.',
          'Declarative RBAC engine (Owner / Admin / Analyst / Viewer) synchronizes UI capability guards with backend route policies.',
          'Pre-aggregated time-bucket queries paired with responsive Recharts layers keep multi-quarter slicing smooth over 100k+ records.',
        ],
      },
      databaseAndSecurity: {
        zh: 'PostgreSQL 联合索引优化时间序列聚合；密码采用强哈希存储，支持 Access/Refresh Token 轮换与完整敏感操作审计表（记录操作人、IP、变更前后快照）。',
        en: 'Composite time-series indexes in PostgreSQL; hardened password hashing, rotating refresh tokens, and an immutable audit log recording actor, IP, and before/after diffs.',
      },
      breakthrough: {
        zh: '在保持高信息密度的同时摒弃花哨仪表盘噪音，通过“墨线网格 + 单主色指标高亮 + 异常波动静默标红”的视觉层级，让核心营收异常在 3 秒内被定位。',
        en: 'Balanced high analytical density with serene visual hierarchy—subtle ink grids, restrained accent telemetry, and muted cinnabar anomaly callouts surface revenue shifts in under 3 seconds.',
      },
      architectureDiagram: [
        {
          layer: { zh: '分析交互层', en: 'Analytics UI Layer' },
          nodes: [
            {
              name: 'React Workspace',
              protocol: 'Tenant-Scoped State',
              sla: '60 fps slicing',
              responsibility: {
                zh: '支持多工作空间秒级切换，自动隔离本地查询缓存防止租户数据串读。',
                en: 'Switches tenants cleanly while resetting scoped client caches to prevent cross-view leaks.',
              },
            },
            {
              name: 'Recharts Telemetry',
              protocol: 'SVG Responsive',
              sla: 'Zero jitter',
              responsibility: {
                zh: '承载 MRR 趋势、队列留存热力图与渠道归因拆解，支持悬停精确读数。',
                en: 'Visualizes MRR curves, cohort matrices & channel attribution with crisp hover tooltips.',
              },
            },
            {
              name: 'Role-Aware Views',
              protocol: 'RBAC Hooks',
              sla: 'UI ↔ API parity',
              responsibility: {
                zh: '根据当前成员角色动态控制导出、计费修改与成员邀请等敏感能力。',
                en: 'Dynamically gates CSV exports, billing edits & invites based on verified role claims.',
              },
            },
          ],
          note: { zh: '多维度指标切片、队列热力与报表导出', en: 'Multi-slice charts, cohort matrix & exports' },
        },
        {
          layer: { zh: '租户与治理层', en: 'Tenant & Governance' },
          nodes: [
            {
              name: 'Fastify API Gateway',
              protocol: 'JWT + Rotation',
              sla: 'P95 48ms',
              responsibility: {
                zh: '统一鉴权、速率限流与租户上下文解析，向业务层注入不可伪造的 TenantContext。',
                en: 'Handles auth, rate-limiting & binds immutable TenantContext into every request.',
              },
            },
            {
              name: 'RBAC Policy Guard',
              protocol: 'Declarative Matrix',
              sla: '100% coverage',
              responsibility: {
                zh: '按 `resource:action` 细粒度断言权限，拒绝一切越权读/写请求。',
                en: 'Enforces `resource:action` capability guards across all protected endpoints.',
              },
            },
            {
              name: 'Audit Interceptor',
              protocol: 'Async Append-Only',
              sla: 'Zero data loss',
              responsibility: {
                zh: '自动捕获所有敏感写操作，记录操作者、时间、IP 及字段变更 Diff。',
                en: 'Captures actor, timestamp, IP & JSON diff snapshots for every privileged mutation.',
              },
            },
          ],
          note: { zh: '租户隔离、细粒度鉴权与全链路审计', en: 'Tenant scoping, RBAC checks & audit hooks' },
        },
        {
          layer: { zh: '数据存储层', en: 'Persistence Layer' },
          nodes: [
            {
              name: 'PostgreSQL Indexes',
              protocol: 'B-Tree Composite',
              sla: '100k+ rows < 40ms',
              responsibility: {
                zh: '围绕 `(workspace_id, occurred_at)` 建立复合索引，大幅加速区间营收汇总。',
                en: 'Composite `(workspace_id, occurred_at)` indexes keep range aggregations sub-40ms.',
              },
            },
            {
              name: 'CSV Job Stream',
              protocol: 'Node Stream',
              sla: 'Low memory',
              responsibility: {
                zh: '以流式背压方式导出大体积财务明细，避免大报表 OOM 阻塞事件循环。',
                en: 'Streams large financial ledger exports with backpressure to keep API memory flat.',
              },
            },
          ],
          note: { zh: '毫秒级时间序列汇总与流式导出', en: 'Fast rollups & streaming report exports' },
        },
      ],
      codeExcerpt: {
        filename: 'server/middleware/rbac-tenant-guard.ts',
        language: 'TypeScript · Multi-Tenant RBAC',
        caption: {
          zh: '多租户隔离与声明式 RBAC 路由守卫，并自动写入不可变审计日志',
          en: 'Tenant-scoped RBAC route guard with automatic immutable audit logging',
        },
        code: `export function requireCapability(capability: Capability) {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    const { userId, workspaceId, role } = req.tenantContext;
    if (!ROLE_MATRIX[role].includes(capability)) {
      await auditLog.record({ workspaceId, actorId: userId, action: capability, outcome: 'DENIED' });
      return reply.code(403).send({ error: 'FORBIDDEN_CAPABILITY', required: capability });
    }
    req.scopedPrisma = createTenantScopedClient(workspaceId);
  };
}`,
      },
    },
  },
  {
    id: 'synthflow',
    numeral: '叁',
    indexLabel: 'EXHIBIT 03',
    name: 'SynthFlow',
    filterKey: 'ai',
    category: {
      zh: 'AI 智能体与可视化工作流引擎',
      en: 'AI Agent & Visual Workflow Engine',
    },
    year: '2026',
    tagline: {
      zh: '所见即所得的多智能体 DAG 编排画布，打通流式推理、知识检索与实时观测',
      en: 'Visual multi-agent DAG canvas with SSE token streaming, RAG nodes & live tracing',
    },
    summary: {
      zh: '面向 AI 应用团队的可视化工作流编排与调试引擎。前端基于 React Flow 打造低延迟节点连线画布，后端采用 Python FastAPI 异步执行 DAG 有向无环图，并通过 SSE 将每个节点的思考过程、Token 消耗与流式输出实时回传。',
      en: 'A visual AI orchestration workbench. Features a crisp React Flow node studio backed by an asynchronous Python FastAPI DAG runtime that streams node states, token usage, and LLM outputs live over SSE.',
    },
    previewKind: 'synthflow',
    previewImage: '',
    liveUrl: 'https://synthflow-ai-demo.qinglan.studio',
    repoUrl: 'https://github.com/mgbly33/synthflow-ai',
    techStack: ['React Flow', 'TypeScript', 'Python FastAPI', 'SSE Streaming', 'DAG Engine', 'RAG'],
    metrics: [
      { value: '< 180ms', label: { zh: '首字 SSE 推流延迟', en: 'First-Token SSE' } },
      { value: 'DAG', label: { zh: '异步拓扑并行编排', en: 'Async Parallel DAG' } },
      { value: 'Multi-LLM', label: { zh: '多模型无缝路由', en: 'Unified Model Router' } },
    ],
    demoCredentials: {
      role: { zh: '画布免密体验 + 内置 Mock/真实双模推理', en: 'Instant Canvas + Dual-Mode Runtime' },
      account: 'architect@synthflow.demo',
      password: 'SynthFlow#2026',
      hint: {
        zh: '未填写个人 API Key 时自动启用高拟真流式演示引擎，完整复现节点点亮与 Token 观测。',
        en: 'Works out-of-the-box with realistic simulated streaming when no API key is configured.',
      },
    },
    caseStudy: {
      businessContext: {
        zh: '企业在落地大模型应用时，往往需要将 Prompt 改写、私有知识库检索（RAG）、条件路由与结构化输出串联成稳定流水线。硬编码脚本难以调试且缺乏可观测性，SynthFlow 将复杂的多智能体协作转化为可拖拽、可单步回放的可视化工程资产。',
        en: 'Production LLM workflows chain prompt rewriting, RAG lookup, conditional routing, and structured parsing. Hardcoded scripts become opaque fast; SynthFlow turns multi-agent pipelines into inspectable, replayable visual assets.',
      },
      architectureHighlights: {
        zh: [
          'Python FastAPI 基于拓扑排序实现异步 DAG 调度器：无依赖分支自动 `asyncio.gather` 并行执行，显著缩短复杂链条总耗时。',
          '采用统一 SSE 事件协议（`node_start` / `token_delta` / `node_complete` / `run_summary`），画布节点随后端推理实时点亮并显示毫秒耗时。',
          '抽象统一模型适配层，支持在单个工作流内按任务成本混编不同大模型，并提供无 Key 演示沙箱模式保障零门槛体验。',
        ],
        en: [
          'Topological async DAG executor in Python FastAPI automatically parallelizes independent branches via `asyncio.gather`.',
          'Structured SSE event stream (`node_start`, `token_delta`, `node_complete`) lights up live canvas edges and per-node latency in real time.',
          'Unified provider adapter mixes models per node for optimal cost/quality, plus a deterministic sandbox mode for frictionless demos.',
        ],
      },
      databaseAndSecurity: {
        zh: '工作流 JSON Schema 版本化持久化存储，支持一键回滚历史版本；用户自定义模型密钥采用服务端加密存储且永不明文回传前端，执行沙箱严格限制超长循环与并发配额。',
        en: 'Versioned workflow JSON schemas with instant rollback; API keys stay encrypted server-side and never echo to clients, while execution guards enforce cycle detection and timeout quotas.',
      },
      breakthrough: {
        zh: '解决高频 SSE 字符流导致 React Flow 画布重渲染掉帧的经典难题——将高频 Token 缓冲与拓扑节点状态解耦，流式输出百字/秒时画布拖拽缩放依然保持满帧顺滑。',
        en: 'Solved React Flow frame drops during high-velocity token streaming by decoupling buffered text streams from graph layout state, preserving 60fps panning while tokens stream live.',
      },
      architectureDiagram: [
        {
          layer: { zh: '可视化编排层', en: 'Visual Studio Layer' },
          nodes: [
            {
              name: 'React Flow Canvas',
              protocol: 'Decoupled Store',
              sla: '60 fps @ 400 tok/s',
              responsibility: {
                zh: '拖拽节点连线、环路实时校验与执行态高亮，与高频 Token 流隔离渲染。',
                en: 'Handles drag-and-drop DAG editing & cycle guards isolated from high-rate token streams.',
              },
            },
            {
              name: 'SSE Stream Console',
              protocol: 'EventSource / Fetch',
              sla: 'TTFT < 180ms',
              responsibility: {
                zh: '实时呈现多智能体思考过程、引用文档片段与精确到节点的毫秒耗时。',
                en: 'Streams agent reasoning, retrieved RAG citations & per-node latency in real time.',
              },
            },
          ],
          note: { zh: '拖拽连线、节点实时态反馈与参数调试', en: 'Drag-and-drop DAG editor & live trace console' },
        },
        {
          layer: { zh: '异步推理引擎', en: 'Async DAG Runtime' },
          nodes: [
            {
              name: 'Python FastAPI',
              protocol: 'ASGI + StreamingResponse',
              sla: 'Async non-blocking',
              responsibility: {
                zh: '接收工作流图谱 JSON，校验拓扑合法性并建立长连接 SSE 推流通道。',
                en: 'Validates graph schemas and serves non-blocking ASGI SSE execution streams.',
              },
            },
            {
              name: 'Topological Scheduler',
              protocol: 'Kahn + asyncio.gather',
              sla: 'Parallel branches',
              responsibility: {
                zh: '按入度分层调度，同层无依赖节点并发执行并汇合上下文传递给下游。',
                en: 'Executes independent DAG layers concurrently and merges branch outputs downstream.',
              },
            },
          ],
          note: { zh: '并行分支执行与低延迟事件推送', en: 'Parallel branch execution & SSE event bus' },
        },
        {
          layer: { zh: '模型与知识层', en: 'Models & Knowledge' },
          nodes: [
            {
              name: 'Multi-LLM Router',
              protocol: 'Unified Adapter',
              sla: 'Auto failover',
              responsibility: {
                zh: '按节点配置无缝路由 Gemini / OpenAI / DeepSeek，失败自动降级备选模型。',
                en: 'Routes per-node calls across Gemini, OpenAI & DeepSeek with automatic fallback.',
              },
            },
            {
              name: 'Vector RAG Store',
              protocol: 'Cosine Top-K',
              sla: '< 25ms recall',
              responsibility: {
                zh: '切分企业私有知识库并召回高相关段落，为智能体注入可追溯依据。',
                en: 'Retrieves top-K grounded chunks with source citations to eliminate hallucinations.',
              },
            },
          ],
          note: { zh: '多模型路由、向量检索与 Token 审计', en: 'Provider routing, RAG lookup & token ledger' },
        },
      ],
      codeExcerpt: {
        filename: 'backend/engine/dag_runner.py',
        language: 'Python · FastAPI + Asyncio SSE',
        caption: {
          zh: '基于拓扑分层的异步并行 DAG 调度器，实时向前端推送节点事件与 Token 流',
          en: 'Layer-parallel async DAG scheduler streaming node telemetry & tokens over SSE',
        },
        code: `async def execute_workflow_sse(graph: WorkflowGraph, prompt: str):
    layers = topological_layers(graph)  # Raises CycleError if cyclic
    context: dict[str, Any] = {"input": prompt}

    for layer in layers:
        yield sse_event("layer_start", {"nodes": [n.id for n in layer]})
        results = await asyncio.gather(*(run_node(node, context) for node in layer))
        for node, output in zip(layer, results):
            context[node.id] = output.text
            yield sse_event("node_complete", {
                "node_id": node.id, "latency_ms": output.latency_ms, "tokens": output.tokens
            })`,
      },
    },
  },
];
