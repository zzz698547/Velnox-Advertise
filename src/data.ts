import {
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  CalendarDays,
  Calculator,
  CloudCog,
  DatabaseZap,
  Fingerprint,
  Gauge,
  Headphones,
  LayoutDashboard,
  Layers3,
  LineChart,
  Lock,
  Mail,
  Megaphone,
  MessageSquareMore,
  MonitorSmartphone,
  PlugZap,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  FileText,
  UserRound,
  Package,
  Inbox,
  ClipboardList,
  Warehouse,
  Settings2,
  BellRing,
  BadgeCheck,
  KanbanSquare,
  TabletSmartphone,
  Workflow as WorkflowIcon2,
  Workflow,
  Building2,
} from 'lucide-react';
import type { CaseStudy, FaqItem, FeatureCard, NavItem, PricingTier, ServiceCategory, ServiceGroup, TimelineStep } from './types';

export const LINE_URL = 'https://line.me/ti/p/LU8wTJb3wF';
export const PHONE_NUMBER = '0963025420';
export const PHONE_URL = `tel:${PHONE_NUMBER}`;
export const EMAIL_ADDRESS = 'jianglaifinance@gmail.com';
export const EMAIL_URL = `mailto:${EMAIL_ADDRESS}`;

export const navItems: NavItem[] = [
  { label: '首頁', path: '/' },
  { label: '服務', path: '/services' },
  { label: '案例', path: '/cases' },
  { label: '流程', path: '/process' },
  { label: '價格', path: '/pricing' },
  { label: '聯絡', path: '/contact' },
];

export const featureCards: FeatureCard[] = [
  { title: '需求診斷', description: '快速整理客戶流程與痛點，讓網站直接對準成交目標。', icon: Search },
  { title: '商業定位', description: '把品牌價值、差異化與信任元素放在最前面。', icon: BriefcaseBusiness },
  { title: '高轉換版型', description: '以 CTA、案例、FAQ 和表單形成完整成交路徑。', icon: LayoutDashboard },
  { title: '系統整合', description: '串接 CRM、API、金流、表單與通知工作流。', icon: PlugZap },
  { title: '儀表板', description: '讓內部維運者快速掌握訂單、詢價與用戶狀態。', icon: BarChart3 },
  { title: '資料庫', description: '可擴充資料結構，未來加功能不必重做首頁。', icon: DatabaseZap },
  { title: '雲端部署', description: '支援多環境、版本管理與安全上線流程。', icon: CloudCog },
  { title: '金流模組', description: '可整合訂金、付款連結、訂單確認與發票流程。', icon: ShoppingCart },
  { title: '權限控管', description: '後台與內部系統可依角色分級存取。', icon: ShieldCheck },
  { title: '多裝置響應', description: '手機、平板、桌機都維持高級視覺與可讀性。', icon: MonitorSmartphone },
  { title: '自動通知', description: '詢價後自動寄信、發 LINE、進工作群組。', icon: Mail },
  { title: '報表分析', description: '把轉換率、來源與熱門頁面清楚視覺化。', icon: LineChart },
  { title: 'SEO 架構', description: '標題層級、描述、OG 與結構化資訊一次做好。', icon: Sparkles },
  { title: '流程自動化', description: '減少人工重工，讓接案系統更省時間。', icon: Workflow },
  { title: '資安防護', description: '包含驗證、限制、日誌與表單安全機制。', icon: Lock },
  { title: '會員系統', description: '可擴充登入、註冊、權限與訂閱功能。', icon: Fingerprint },
  { title: '客製計算器', description: '價格估算與方案比較，幫助客戶先自我篩選。', icon: Calculator },
  { title: '客服支援', description: '提供 FAQ、聯絡工具與服務流程減少來回溝通。', icon: Headphones },
  { title: '通知中心', description: '把留言、案件與狀態整合到同一個介面。', icon: MessageSquareMore },
  { title: '成長模組', description: '預留 A/B test、行銷落地頁與活動頁面擴充。', icon: Megaphone },
  { title: '分析追蹤', description: '接 GA4、Meta Pixel、轉換事件與漏斗追蹤。', icon: Gauge },
  { title: '分層模組', description: '讓內容、元件與資料分層，方便後續維護。', icon: Layers3 },
  { title: '組件系統', description: '建立可複用卡片、按鈕、標題與區塊模板。', icon: Boxes },
  { title: '企業級流程', description: '從諮詢、設計、開發到上線全部有標準化節奏。', icon: Building2 },
];

export const serviceCategories: ServiceCategory[] = [
  { title: '客製化網站開發', description: '依照品牌需求打造專屬網站與功能型平台，不套模板，重視轉換率與品牌形象。', icon: Sparkles },
  { title: '會員系統', description: '建立註冊登入、會員權限、會員資料、等級制度與專屬內容管理。', icon: UserRound },
  { title: '電商購物平台', description: '整合商品展示、購物車、訂單流程、金流、物流與促銷功能。', icon: ShoppingCart },
  { title: '預約 / 報名系統', description: '支援時段預約、報名流程、名額控管與自動通知，提升管理效率。', icon: CalendarDays },
  { title: 'CRM 客戶管理系統', description: '整合客戶資料、追蹤紀錄、商機進度與業務管理流程。', icon: BriefcaseBusiness },
  { title: '訂單管理系統', description: '集中管理訂單狀態、付款情況、出貨流程與歷史紀錄。', icon: ClipboardList },
  { title: '庫存管理系統', description: '追蹤商品數量、進出貨紀錄、庫存警示與報表分析。', icon: Warehouse },
  { title: '後台管理系統', description: '建立完整後台，方便管理商品、會員、權限、內容與各項資料。', icon: Settings2 },
  { title: '自動化流程系統', description: '將重複性工作自動化，例如通知、匯整、同步、排程與狀態更新。', icon: Workflow },
  { title: 'API 串接服務', description: '串接 LINE、金流、物流、Email、地圖、簡訊、社群平台與內部系統。', icon: PlugZap },
  { title: 'LINE 官方整合', description: '支援 LINE Login、LINE 通知、LINE 導流、LINE 客服按鈕與即時聯絡。', icon: MessageSquareMore },
  { title: '表單 / 問卷系統', description: '建立需求蒐集表單、聯絡表單、申請表單與可自訂欄位流程。', icon: FileText },
  { title: '通知推播系統', description: '支援 Email、LINE、簡訊與站內通知，提高訊息傳遞效率。', icon: BellRing },
  { title: '數據報表系統', description: '將訂單、會員、營運與轉換數據視覺化，協助商業決策。', icon: BarChart3 },
  { title: '權限分級管理', description: '依照不同角色設定可操作權限與可見內容，提升系統安全與管理性。', icon: BadgeCheck },
  { title: '手機版響應式介面', description: '確保系統在手機、平板、桌機都保持流暢、美觀與易操作。', icon: TabletSmartphone },
  { title: '商業流程數位化', description: '把傳統人工流程線上化，包含簽核、追蹤、任務分配與狀態管理。', icon: KanbanSquare },
  { title: '客製化企業系統', description: '依據不同產業需求，打造專屬管理平台與商業工具。', icon: Building2 },
  { title: '客戶入口網站', description: '讓客戶可登入查詢進度、文件、通知與專屬資訊，提升服務體驗。', icon: Inbox },
  { title: '文件管理系統', description: '集中管理合約、報價單、檔案版本與內部文件，降低混亂與遺漏。', icon: FileText },
  { title: '任務派工系統', description: '將任務分派、追蹤與完成狀態整合，讓團隊協作更有效率。', icon: WorkflowIcon2 },
  { title: '簽核流程系統', description: '支援簽核、覆核與審批流程，讓企業作業更標準化。', icon: BadgeCheck },
  { title: '數位活動頁面', description: '打造高轉換的活動頁、專案頁與促案頁，支援短期行銷需求。', icon: Megaphone },
  { title: '客製化資料中心', description: '將跨系統資料集中、整理與同步，方便營運與報表分析。', icon: Package },
];

export const serviceGroups: ServiceGroup[] = [
  {
    title: '前台成交型',
    description: '適合直接面向客戶、強調詢價與品牌形象的高轉換模組。',
    items: serviceCategories.slice(0, 6),
  },
  {
    title: '營運管理型',
    description: '適合管理訂單、庫存、後台與團隊作業的核心系統。',
    items: serviceCategories.slice(6, 12),
  },
  {
    title: '通知與決策型',
    description: '把數據、通知、權限與追蹤整合進營運流程。',
    items: serviceCategories.slice(12, 18),
  },
  {
    title: '進階擴充型',
    description: '適合需要入口網站、文件、派工、簽核與客製資料中心的企業。',
    items: serviceCategories.slice(18, 24),
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: 'B2B 系統整合官網',
    client: '製造業 SaaS',
    summary: '重整品牌定位與詢價流程後，網站詢單量提升 2.4 倍。',
    outcome: '高價詢問比例明顯提升，業務跟進時間減少 37%。',
    stack: ['React', 'TailwindCSS', 'CRM API', 'GA4'],
    details: [
      '首頁改成單一主訴求，減少訪客迷路。',
      '加入案例與 FAQ 區塊，提高信任感。',
      '表單與 CRM 同步，讓業務能立即跟進。',
    ],
  },
  {
    title: '預約型服務官網',
    client: '健康顧問團隊',
    summary: '用流程說明與價格透明化，提升預約轉換率。',
    outcome: '詢問更精準，無效來信下降 41%。',
    stack: ['React', 'Framer Motion', 'Form API'],
    details: [
      '把服務分層，讓客戶快速找到適合方案。',
      '加入時間軸與保證機制，降低不信任感。',
      '手機版 CTA 固定顯示，提升行動裝置轉換。',
    ],
  },
  {
    title: '接案品牌形象站',
    client: '設計工作室',
    summary: '黑金高級感視覺包裝，讓品牌更像精品服務。',
    outcome: '平均停留時間上升 68%，頁面跳出率下降。',
    stack: ['React', 'SEO', 'Content Strategy'],
    details: [
      '使用玻璃卡片與金色光暈建立視覺記憶。',
      '文案結構更聚焦結果而非堆疊功能。',
      '重點 CTA 放在首屏與頁尾雙曝光。',
    ],
  },
  {
    title: '企業會員平台',
    client: '教育科技品牌',
    summary: '重做登入、會員分級與內容權限後，訂閱續費率提升 29%。',
    outcome: '會員黏著度提高，後台營運更穩定。',
    stack: ['React', 'Auth', 'Role Management'],
    details: [
      '會員等級與權限分層設計清楚。',
      '專屬內容頁與通知流程串接完成。',
      '介面維持高級感，同時顧到操作效率。',
    ],
  },
  {
    title: '電商購物平台',
    client: '生活選物品牌',
    summary: '商品、購物車、金流與物流整合後，結帳流失率下降 23%。',
    outcome: '交易流程更順，客訴與漏單明顯降低。',
    stack: ['React', 'Payments', 'Shipping API'],
    details: [
      '商品頁資訊層級重新整理。',
      '結帳流程縮短，手機版更順手。',
      '促銷與通知模組同步設計。',
    ],
  },
  {
    title: '預約 / 報名系統',
    client: '顧問與課程團隊',
    summary: '預約名額、時段與通知整合，讓人工確認流程大幅減少。',
    outcome: '行政處理時間降低，預約成功率提高。',
    stack: ['React', 'Calendar', 'Notification'],
    details: [
      '支援時段選擇與名額控管。',
      '成功後自動發送確認通知。',
      '後台可直接檢視報名紀錄。',
    ],
  },
  {
    title: 'CRM 客戶管理系統',
    client: '業務導向公司',
    summary: '把潛在客戶與跟進紀錄集中管理，銷售追蹤更明確。',
    outcome: '業務效率提升，重複溝通明顯下降。',
    stack: ['React', 'CRM', 'Workflow'],
    details: [
      '名單來源與互動歷程一目了然。',
      '商機階段追蹤更標準化。',
      '讓主管掌握銷售漏斗。',
    ],
  },
  {
    title: '訂單管理系統',
    client: '批發供應商',
    summary: '訂單、付款與出貨狀態集中管理，處理流程更透明。',
    outcome: '訂單錯漏減少，回覆速度提升。',
    stack: ['React', 'Orders', 'Status Tracking'],
    details: [
      '訂單狀態與付款資訊整合。',
      '支援歷史紀錄查詢。',
      '客服與倉儲同步更方便。',
    ],
  },
  {
    title: '庫存管理系統',
    client: '零售通路品牌',
    summary: '即時庫存、進出貨紀錄與警示功能上線後，備貨更準確。',
    outcome: '缺貨風險下降，盤點效率更高。',
    stack: ['React', 'Inventory', 'Reports'],
    details: [
      '商品數量與異動紀錄即時更新。',
      '低庫存警示減少缺貨。',
      '搭配報表更容易補貨決策。',
    ],
  },
  {
    title: '後台管理系統',
    client: '多品牌集團',
    summary: '將商品、會員、內容與權限統整進單一後台。',
    outcome: '內部操作一致，教育成本降低。',
    stack: ['React', 'Admin', 'Permissions'],
    details: [
      '後台導航與角色操作清楚。',
      '權限分級讓不同職務各司其職。',
      '內容維護速度提升。',
    ],
  },
  {
    title: '自動化流程系統',
    client: '營運團隊',
    summary: '通知、同步、排程與狀態更新自動化後，人工工作量明顯下降。',
    outcome: '流程處理更穩定，漏件率下降。',
    stack: ['React', 'Automation', 'Webhook'],
    details: [
      '重複任務由系統自動執行。',
      '通知與資料同步減少人工作業。',
      '排程執行更容易維護。',
    ],
  },
  {
    title: 'API 串接服務',
    client: '平台型服務商',
    summary: '把 LINE、Email、地圖與金流等外部服務串接到同一平台。',
    outcome: '系統整合後，維運流程更完整。',
    stack: ['React', 'API', 'Integrations'],
    details: [
      '統一不同供應商的資料流程。',
      '前後台資料同步穩定。',
      '方便後續加新服務。',
    ],
  },
  {
    title: 'LINE 官方整合',
    client: '服務型品牌',
    summary: 'LINE Login、通知與客服導流串接後，聯絡轉換更順。',
    outcome: '客戶回覆速度加快，導流路徑更完整。',
    stack: ['LINE', 'Messaging', 'OAuth'],
    details: [
      '支援 LINE 立即聯絡動線。',
      '通知與登入流程更順暢。',
      '提升社群溝通效率。',
    ],
  },
];

export const timeline: TimelineStep[] = [
  { title: '需求訪談', description: '釐清目標客群、轉換路徑與功能範圍。', duration: 'Day 1-2' },
  { title: '資訊架構', description: '規劃頁面層級、內容順序與 CTA 分布。', duration: 'Day 3-4' },
  { title: 'UI 設計', description: '建立黑金科技感介面與元件規格。', duration: 'Day 5-7' },
  { title: '前端開發', description: '切版、動畫、響應式與互動元件完成。', duration: 'Week 2' },
  { title: '表單與整合', description: '串接 Email / API / 通知流程。', duration: 'Week 2-3' },
  { title: '測試與優化', description: '修正裝置差異、效能與 SEO 基本設定。', duration: 'Week 3' },
  { title: '上線交付', description: '正式部署、文件整理與後續維護建議。', duration: 'Week 3' },
];

export const pricing: PricingTier[] = [
  {
    title: '啟動版',
    range: 'NT$ 38,000 - 68,000',
    description: '適合快速建立品牌入口與詢價頁面。',
    features: ['單頁或少頁型網站', '響應式切版', '基礎 SEO', '詢價表單'],
  },
  {
    title: '成長版',
    range: 'NT$ 88,000 - 180,000',
    description: '適合需要案例、服務與轉換漏斗的商業網站。',
    features: ['多頁架構', '動畫與互動', '案例與 FAQ', 'API 串接'],
    highlighted: true,
  },
  {
    title: '企業版',
    range: 'NT$ 220,000+',
    description: '適合有後台、會員、流程與內部系統整合需求。',
    features: ['客製後台', '權限控管', '資料整合', '持續優化'],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: '網站多久可以完成？',
    answer: '依規模不同，簡易成交型網站通常 2 - 4 週；含系統整合與後台的專案大約 4 - 8 週。',
  },
  {
    question: '可以幫我串接 Email 或 API 嗎？',
    answer: '可以，表單可對接自訂 API、Email 通知、CRM 或外部自動化工具。',
  },
  {
    question: '可以依品牌色做客製化嗎？',
    answer: '可以。這個版本以黑金高級感為主，但所有色彩、字體與動效都能依品牌調整。',
  },
  {
    question: '後續能擴充會員或後台嗎？',
    answer: '可以，架構已預留擴充空間，後續能接登入、權限、訂單、數據儀表板等功能。',
  },
  {
    question: '有提供維護嗎？',
    answer: '可提供上線後的內容更新、功能擴充與技術維運建議。',
  },
];

export const contactChannels = [
  {
    label: 'LINE',
    href: LINE_URL,
    icon: MessageSquareMore,
  },
  {
    label: '電話',
    href: PHONE_URL,
    icon: Smartphone,
  },
  {
    label: 'Gmail',
    href: EMAIL_URL,
    icon: Mail,
  },
];
