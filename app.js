// Optional: fill in your Telegram username (without @) and/or work email to enable 1-click direct send buttons
const CONTACT = {
  telegramUsername: "",
  email: "",
  github: "https://github.com/hunter875"
};

const I18N = {
  en: {
    nav_services: "Services",
    nav_how: "Process",
    nav_proof: "Live Demos",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_cta: "Free Sample",
    hero_badge: "2 Project Slots Open This Week · 48–72h Turnaround",
    hero_title: "I automate repetitive data workflows & harden production web apps.",
    hero_sub:
      "Direct senior-level execution with zero agency overhead. Fixed-price Python/n8n pipelines, reliable scrapers, and actionable security & Core Web Vitals audits — always backed by a free working sample before you pay.",
    hero_cta_1: "Claim Your Free 10-Row Sample / 5-Min Audit",
    hero_cta_2: "Inspect Live Deliverables",
    m1_lbl: "Guaranteed Delivery",
    m2_lbl: "Working Sample Before Payment",
    m3_lbl: "No Endless Zoom Calls",
    m4_lbl: "Payoneer · Wise · Upwork",
    stack_lbl: "BATTLE-TESTED STACK:",
    cmp_eyebrow: "WHY PRODUCTIZED DIRECT EXECUTION",
    cmp_title: "Skip bloated agencies and unreliable hourly freelancers",
    c1_tag: "TRADITIONAL AGENCY",
    c1_title: "$1,500–$5,000+ & Slow",
    c1_b1: "Weeks of discovery calls before seeing 1 line of code",
    c1_b2: "Account managers mark up junior dev work 5x",
    c1_b3: "Locked into expensive monthly retainers",
    c2_tag: "RANDOM FREELANCERS",
    c2_title: "Unpredictable & Risky",
    c2_b1: "Hourly billing encourages slow, fragile scripts",
    c2_b2: "No error handling, no deduplication, no docs",
    c2_b3: "Ghosting right after delivery when something breaks",
    c3_tag: "HUNTER.OPS (DIRECT)",
    c3_title: "Fixed Price · Sample First",
    c3_b1: "Verify a real 10-row sample or 3 findings in 24h for $0",
    c3_b2: "Clean, self-healing code deployed to your repo/cloud",
    c3_b3: "48–72h SLA guarantee + 14-day bug-fix warranty",
    srv_eyebrow: "CORE CAPABILITIES",
    srv_title: "Two high-ROI problems I solve end-to-end",
    s1_title: "Data Scraping, API Integration & Workflow Automation",
    s1_desc:
      "Replace 10+ hours/week of copy-pasting with scheduled, self-healing pipelines that deliver clean CSV, Google Sheets, CRM records, or Telegram/Slack alerts.",
    s1_b1: "Public web & directory scraping (Python, Playwright, Apify Actors)",
    s1_b2: "PDF / Invoice / Document parsing into structured JSON & Sheets",
    s1_b3: "n8n / Webhook / REST API bridges (Shopify, Stripe, HubSpot, Notion)",
    s1_b4: "Automated deduplication, retry logic & $0/mo GitHub Actions cron",
    s2_title: "Authorized Security Checkups & Web Speed Optimization",
    s2_desc:
      "Built for startups, Shopify/WordPress stores, and fast-shipped AI apps that need to plug security leaks and turn red Lighthouse scores green fast.",
    s2_b1: "Defensive security audit: OWASP headers, CORS, exposed keys, Supabase/Firebase RLS",
    s2_b2: "Dependency CVE scan & API authentication / rate-limit review",
    s2_b3: "Core Web Vitals & Lighthouse speed fix (LCP, CLS, bundle & asset pruning)",
    s2_b4: "Actionable PDF report + copy-paste code patches + 1 free re-test",
    how_eyebrow: "HOW IT WORKS",
    how_title: "From messy task to automated system in 3 async steps",
    h1_title: "Send Target & Goal (5 mins)",
    h1_desc: "Drop your URL, sample file, or workflow pain point below. No mandatory discovery call required.",
    h2_title: "Verify Free Sample (24h)",
    h2_desc: "I send you 10 real extracted rows or 3 concrete security/speed findings so you verify quality at $0 risk.",
    h3_title: "Full Build & Handover (48–72h)",
    h3_desc: "You receive production code, deployment on your repo/cloud, a Loom walkthrough, and 14-day bug warranty.",
    proof_eyebrow: "PROOF OF WORK",
    proof_title: "Inspect real Input → Output deliverables",
    proof_sub: "Click any case study below to inspect the exact artifact format clients receive.",
    tab_1: "01. Lead & Price Scraper",
    tab_2: "02. Invoice PDF → JSON",
    tab_3: "03. Security & Speed Audit",
    price_eyebrow: "TRANSPARENT DIRECT PRICING",
    price_title: "Fixed scope. 5–10x less than agency overhead.",
    price_sub: "Direct solo-engineer rates — strictly capped at 2 active build slots per week to keep quality high.",
    p1_tag: "QUICK WIN",
    p1_name: "Single Script / Audit",
    p1_desc: "Ideal for a focused scraper, single API bridge, or full Security + Speed PDF audit with patch snippets.",
    p1_b1: "Free 10-row sample or 5-min check first",
    p1_b2: "48-hour delivery SLA",
    p1_b3: "Clean source code + setup guide",
    p2_tag: "MOST POPULAR",
    p2_name: "Production Pipeline / Fix",
    p2_desc: "End-to-end automated workflow deployed on your cloud/GitHub Actions, or hands-on security & Lighthouse remediation.",
    p2_b1: "Scheduled cron + dedup + error alerts",
    p2_b2: "72-hour delivery + Loom walkthrough",
    p2_b3: "14-day bug warranty + 1 free security re-test",
    p3_tag: "CUSTOM BUILD",
    p3_name: "Apify Actor / Micro-Tool",
    p3_desc: "Custom Chrome extension, Apify Actor, internal dashboard, or multi-step AI automation tailored to your ops.",
    p3_b1: "7-day MVP sprint with daily updates",
    p3_b2: "100% IP & source code transferred to you",
    p3_b3: "Optional monthly maintenance",
    per_proj: "/ project",
    p_cta: "Start with Free Sample",
    p3_cta: "Discuss Scope",
    g_badge: "IRONCLAD RISK-REVERSAL GUARANTEE",
    g1_t: "1. Zero-Risk Sample First",
    g1_d: "You pay $0 until you inspect a working 10-row sample or 3 concrete security/speed findings on your own target.",
    g2_t: "2. On-Time Delivery SLA",
    g2_d: "If I miss our agreed 48–72h delivery window due to my delay, you automatically get 50% off the invoice.",
    g3_t: "3. Free Re-Test & 14-Day Warranty",
    g3_d: "Security audits include 1 free remediation re-test within 30 days. Scrapers & pipelines include 14 days of free fixes.",
    faq_eyebrow: "FREQUENTLY ASKED QUESTIONS",
    faq_title: "Clear answers before we start",
    q1: "Do I own 100% of the source code and data?",
    a1: "Yes. Everything is delivered cleanly to your private GitHub repository or infrastructure with zero vendor lock-in and full documentation.",
    q2: "Will a security checkup break or take down my live website?",
    a2: "No. All security audits are strictly authorized, non-destructive, defensive checks (headers, CORS, RLS policies, exposed configs, dependency CVEs) with zero stress-testing or downtime risk.",
    q3: "What if a scraped website changes its layout later?",
    a3: "Every pipeline ships with error alerts (Telegram/Slack) so you know immediately, plus 14 days of free fixes. Optional low-cost monthly maintenance is available if you want hands-off upkeep.",
    q4: "Do we need long Zoom meetings to get started?",
    a4: "No. 95% of projects run asynchronously via brief + Loom video + chat so you save hours. A quick 10-minute fit call is available only if your scope genuinely needs it.",
    q5: "Why are your fixed prices lower than traditional agencies?",
    a5: "You work directly with the engineer building your system — no sales reps, no account managers, and no bloated office overhead. To maintain fast turnaround, I strictly cap intake at 2 projects per week.",
    c_eyebrow: "2 SLOTS OPEN THIS WEEK",
    c_title: "Send your task — get a free working sample in 24h",
    c_desc:
      "Fill in the 3 fields on the right to generate a clean brief, then send it directly via your preferred channel. Zero obligation until you see the sample.",
    c_pay: "Payoneer · Wise · Upwork Escrow",
    f_track: "What do you need?",
    f_url: "Target URL or Current Tool",
    f_goal: "Desired Output / Goal",
    f_copy: "Copy Brief",
    f_tg: "Send via Telegram",
    f_mail: "Send via Email",
    copied_msg: "Brief copied! Paste it into Telegram, Email, or Upwork."
  },
  vi: {
    nav_services: "Dịch vụ",
    nav_how: "Quy trình",
    nav_proof: "Demo thực tế",
    nav_pricing: "Bảng giá",
    nav_faq: "Hỏi đáp",
    nav_cta: "Nhận mẫu thử",
    hero_badge: "Mở 2 slot tuần này · Bàn giao 48–72 giờ",
    hero_title: "Tự động hóa quy trình dữ liệu & tối ưu bảo mật, tốc độ cho web thực chiến.",
    hero_sub:
      "Làm việc trực tiếp với kỹ sư, không phí trung gian agency. Giá trọn gói rõ ràng cho pipeline Python/n8n, tool cào dữ liệu sạch và audit bảo mật / tốc độ web — luôn có bản chạy thử miễn phí trước khi thanh toán.",
    hero_cta_1: "Nhận miễn phí 10 dòng data mẫu / Check web 5 phút",
    hero_cta_2: "Xem Demo Input → Output",
    m1_lbl: "Cam kết bàn giao",
    m2_lbl: "Xem mẫu trước khi trả",
    m3_lbl: "Không họp Zoom vòng vo",
    m4_lbl: "Payoneer · Wise · Bank VN",
    stack_lbl: "CÔNG NGHỆ THỰC CHIẾN:",
    cmp_eyebrow: "TẠI SAO NÊN LÀM TRỰC TIẾP",
    cmp_title: "Bỏ qua agency đắt đỏ và freelancer tính giờ thiếu ổn định",
    c1_tag: "AGENCY TRUYỀN THỐNG",
    c1_title: "$1,500–$5,000+ & Chậm",
    c1_b1: "Mất nhiều tuần họp hành trước khi thấy dòng code đầu tiên",
    c1_b2: "Đội ngũ quản lý đội giá nhân công lên gấp 5 lần",
    c1_b3: "Ép ký hợp đồng duy trì hàng tháng đắt đỏ",
    c2_tag: "FREELANCER GIÁ RẺ",
    c2_title: "Rủi ro & Hay đứt gãy",
    c2_b1: "Tính tiền theo giờ nên cố kéo dài thời gian",
    c2_b2: "Code chắp vá, không lọc trùng, không báo lỗi, không tài liệu",
    c2_b3: "Bàn giao xong là mất tích khi web nguồn thay đổi",
    c3_tag: "HUNTER.OPS (TRỰC TIẾP)",
    c3_title: "Giá cố định · Test mẫu trước",
    c3_b1: "Xem trước 10 dòng mẫu hoặc 3 lỗi thật trong 24h với giá 0đ",
    c3_b2: "Code sạch tự xử lý lỗi, deploy thẳng lên repo/cloud của bạn",
    c3_b3: "Cam kết đúng hẹn 48–72h + bảo hành fix lỗi 14 ngày",
    srv_eyebrow: "NĂNG LỰC CỐT LÕI",
    srv_title: "2 bài toán ROI cao nhất mình giải quyết trọn gói",
    s1_title: "Cào Dữ Liệu, Nối API & Tự Động Hóa Quy Trình",
    s1_desc:
      "Thay thế hơn 10 giờ/tuần copy-paste thủ công bằng hệ thống tự chạy định kỳ, xuất CSV/Google Sheets sạch, đẩy vào CRM hoặc bắn cảnh báo Telegram/Slack.",
    s1_b1: "Thu thập dữ liệu công khai sạch (Python, Playwright, Apify Actors)",
    s1_b2: "Đọc hóa đơn PDF / tài liệu lộn xộn → JSON chuẩn & Google Sheets",
    s1_b3: "Tích hợp n8n / Webhook / REST API (Shopify, Stripe, HubSpot, Notion)",
    s1_b4: "Tự lọc trùng, tự retry khi lỗi & chạy cron 0đ trên GitHub Actions",
    s2_title: "Audit Bảo Mật Phòng Thủ & Tối Ưu Tốc Độ Web",
    s2_desc:
      "Dành cho startup, chủ shop Shopify/WordPress và app làm nhanh bằng AI cần bịt lỗ hổng bảo mật cơ bản và kéo điểm tốc độ Lighthouse từ đỏ lên xanh.",
    s2_b1: "Kiểm tra bảo mật phòng thủ: OWASP headers, CORS, lộ key, phân quyền Supabase/Firebase",
    s2_b2: "Quét lỗ hổng thư viện (CVE) & kiểm tra xác thực / rate-limit API",
    s2_b3: "Tối ưu Core Web Vitals & Lighthouse (LCP, CLS, cắt giảm bundle & ảnh nặng)",
    s2_b4: "Xuất báo cáo PDF rõ ràng kèm code vá lỗi + tặng 1 lần re-test miễn phí",
    how_eyebrow: "QUY TRÌNH LÀM VIỆC",
    how_title: "Từ việc thủ công rối rắm đến hệ thống tự động trong 3 bước",
    h1_title: "Gửi Link & Mục tiêu (5 phút)",
    h1_desc: "Điền link web, file mẫu hoặc quy trình bạn cần tự động hóa. Không cần họp hành rườm rà.",
    h2_title: "Kiểm tra mẫu miễn phí (24h)",
    h2_desc: "Mình gửi lại 10 dòng dữ liệu thật hoặc 3 phát hiện lỗi cụ thể để bạn kiểm chứng chất lượng với 0đ rủi ro.",
    h3_title: "Bàn giao trọn gói (48–72h)",
    h3_desc: "Nhận toàn bộ mã nguồn sạch, deploy lên repo/cloud của bạn, video hướng dẫn Loom và bảo hành 14 ngày.",
    proof_eyebrow: "BẰNG CHỨNG THỰC TẾ",
    proof_title: "Xem trực tiếp định dạng bàn giao Input → Output",
    proof_sub: "Bấm từng case bên dưới để xem đúng cấu trúc kết quả khách hàng nhận được.",
    tab_1: "01. Cào Data & Canh Giá",
    tab_2: "02. Hóa Đơn PDF → JSON",
    tab_3: "03. Audit Bảo Mật & Tốc Độ",
    price_eyebrow: "BẢNG GIÁ TRỰC TIẾP MINH BẠCH",
    price_title: "Giá trọn gói. Rẻ hơn Agency 5–10 lần vì không qua trung gian.",
    price_sub: "Làm trực tiếp với kỹ sư — giới hạn tối đa 2 dự án/tuần để đảm bảo đúng tiến độ và chất lượng.",
    p1_tag: "NHANH GỌN",
    p1_name: "1 Script / Báo Cáo Audit",
    p1_desc: "Phù hợp cho 1 tool cào data gọn, 1 cầu nối API, hoặc trọn bộ báo cáo Audit Bảo Mật + Tốc Độ kèm code vá.",
    p1_b1: "Tặng trước 10 dòng mẫu hoặc check nhanh 5 phút",
    p1_b2: "Cam kết bàn giao trong 48 giờ",
    p1_b3: "Full mã nguồn sạch + hướng dẫn chạy",
    p2_tag: "PHỔ BIẾN NHẤT",
    p2_name: "Hệ Thống Tự Chạy / Fix Trọn Gói",
    p2_desc: "Triển khai workflow tự chạy định kỳ trên cloud/GitHub Actions, hoặc trực tiếp vá lỗi bảo mật & kéo tốc độ web.",
    p2_b1: "Cron tự động + lọc trùng + báo lỗi Telegram/Slack",
    p2_b2: "Bàn giao 72 giờ + video hướng dẫn Loom",
    p2_b3: "Bảo hành fix bug 14 ngày + 1 lần re-test miễn phí",
    p3_tag: "THEO YÊU CẦU",
    p3_name: "Apify Actor / Micro-Tool",
    p3_desc: "Xây Chrome Extension, Apify Actor, dashboard nội bộ hoặc hệ thống AI automation nhiều bước theo quy trình riêng.",
    p3_b1: "Sprint 7 ngày ra MVP, cập nhật mỗi ngày",
    p3_b2: "Bàn giao 100% quyền sở hữu mã nguồn",
    p3_b3: "Tùy chọn bảo trì hằng tháng",
    per_proj: "/ dự án",
    p_cta: "Nhận mẫu thử miễn phí",
    p3_cta: "Trao đổi phạm vi",
    g_badge: "CAM KẾT ĐẢO NGƯỢC RỦI RO",
    g1_t: "1. Xem mẫu thật trước — 0đ rủi ro",
    g1_d: "Bạn chỉ thanh toán sau khi đã xem 10 dòng dữ liệu chạy thật hoặc 3 phát hiện lỗi cụ thể trên chính sản phẩm của bạn.",
    g2_t: "2. Cam kết đúng hẹn 48–72h",
    g2_d: "Nếu bàn giao trễ hạn đã thống nhất do lỗi từ phía mình, tự động giảm ngay 50% tổng giá trị đơn hàng.",
    g3_t: "3. Tặng Re-Test & Bảo hành 14 ngày",
    g3_d: "Gói bảo mật tặng 1 lần kiểm tra lại miễn phí trong 30 ngày sau khi vá. Gói automation bảo hành fix lỗi 14 ngày.",
    faq_eyebrow: "CÂU HỎI THƯỜNG GẶP",
    faq_title: "Rõ ràng mọi điều khoản trước khi bắt đầu",
    q1: "Tôi có sở hữu 100% mã nguồn và dữ liệu không?",
    a1: "Có. Toàn bộ mã nguồn được bàn giao thẳng vào GitHub/hạ tầng riêng của bạn kèm tài liệu hướng dẫn, không khóa chân nhà cung cấp.",
    q2: "Audit bảo mật có làm chậm hay sập web đang chạy không?",
    a2: "Không. Mọi kiểm tra đều có sự đồng ý của chủ sở hữu và chỉ chạy kiểm tra phòng thủ không phá hoại (headers, CORS, RLS, cấu hình hở, CVE thư viện).",
    q3: "Nếu trang web nguồn đổi giao diện làm hỏng scraper thì sao?",
    a3: "Mỗi pipeline đều có cảnh báo lỗi tức thì qua Telegram/Slack và được bảo hành sửa miễn phí 14 ngày. Sau đó bạn có thể chọn gói bảo trì nhẹ nếu muốn rảnh tay hoàn toàn.",
    q4: "Có cần họp Zoom nhiều lần không?",
    a4: "Không. 95% dự án trao đổi gọn qua brief, chat và video Loom để tiết kiệm thời gian cho bạn. Chỉ gọi 10 phút khi yêu cầu thật sự phức tạp.",
    q5: "Tại sao giá thấp hơn nhiều so với các Agency?",
    a5: "Bạn làm trực tiếp với người viết code — không tốn chi phí đội ngũ sales, quản lý hay văn phòng. Mình giới hạn chỉ nhận tối đa 2 slot/tuần để giữ tốc độ giao hàng 48–72h.",
    c_eyebrow: "CÒN 2 SLOT TUẦN NÀY",
    c_title: "Gửi yêu cầu — nhận bản chạy thử miễn phí sau 24h",
    c_desc:
      "Điền 3 dòng bên phải để tạo brief chuẩn, rồi gửi qua kênh bạn tiện nhất. Không có bất kỳ ràng buộc nào trước khi bạn xem mẫu chạy thử.",
    c_pay: "Payoneer · Wise · Bank VN · Upwork",
    f_track: "Bạn đang cần xử lý việc gì?",
    f_url: "Link web mục tiêu hoặc công cụ đang dùng",
    f_goal: "Đầu ra mong muốn / Mục tiêu",
    f_copy: "Copy Brief chuẩn",
    f_tg: "Gửi qua Telegram",
    f_mail: "Gửi qua Email",
    copied_msg: "Đã copy Brief! Bạn chỉ cần dán gửi qua Telegram / Email / Upwork."
  }
};

const DEMOS = {
  pipeline: {
    title: {
      en: "Automated B2B Lead & Competitor Price Monitor",
      vi: "Hệ thống cào Leads B2B & Theo dõi giá đối thủ tự động"
    },
    summary: {
      en: "Scheduled zero-cost pipeline scraping public product/directory listings, deduplicating records against state memory, and firing instant Telegram/Slack alerts on changes.",
      vi: "Pipeline tự chạy định kỳ 0đ server, lọc trùng URL đã quét, làm sạch dữ liệu ra CSV/Google Sheets và bắn cảnh báo Telegram ngay khi có biến động."
    },
    stats: ["12h/wk → 0h manual", "$0/mo GitHub Actions", "Dedup + Retry Built-in"],
    stack: "Stack: Python stdlib · Cron · Dedup JSON State · Telegram / Webhook API",
    filename: "competitor_monitor_output.json",
    code: `{
  "run_at": "2026-11-29T09:00:04Z",
  "fresh_records": 48,
  "skipped_duplicates": 312,
  "alerts_triggered": 2,
  "sample_record": {
    "vendor": "acme-shopify-app",
    "plan": "Pro Monthly",
    "old_price_usd": 29,
    "new_price_usd": 49,
    "rating_30d": 3.4,
    "top_complaint": "Price jumped 68% with no CSV export fix"
  }
}`
  },
  invoice: {
    title: {
      en: "Messy PDF / Invoice → Validated JSON & Google Sheets",
      vi: "Chuyển hóa đơn PDF lộn xộn → JSON chuẩn & Google Sheets"
    },
    summary: {
      en: "Extracts line items, tax IDs, and totals from multi-layout PDFs with deterministic schema validation (flags mismatches automatically) at ~$0.002/document.",
      vi: "Tự động bóc tách mã số thuế, từng dòng hàng và tổng tiền từ nhiều mẫu PDF khác nhau, tự đối chiếu tổng cộng để chống sai sót với chi phí chỉ ~$0.002/tài liệu."
    },
    stats: ["99.2% schema accuracy", "~$0.002 / document", "Auto-sync Google Sheets"],
    stack: "Stack: Python · Structured JSON Validation · n8n / Webhook · Sheets API",
    filename: "parsed_invoice_validated.json",
    code: `{
  "invoice_no": "INV-2026-0891",
  "vendor": "CloudHost EU GmbH",
  "currency": "USD",
  "line_items": [
    { "desc": "Dedicated NVMe Node", "qty": 2, "unit_price": 85.00 },
    { "desc": "Managed Backups", "qty": 1, "unit_price": 19.00 }
  ],
  "subtotal": 189.00,
  "tax": 0.00,
  "total": 189.00,
  "math_check_passed": true
}`
  },
  audit: {
    title: {
      en: "Defensive Security & Core Web Vitals Remediation",
      vi: "Báo cáo Audit Bảo Mật Phòng Thủ & Kéo Tốc Độ Lighthouse"
    },
    summary: {
      en: "Pinpoints high-impact security misconfigurations (exposed keys, weak RLS, missing headers) and performance bottlenecks — delivered with ready-to-paste code patches.",
      vi: "Chỉ rõ các lỗ hổng cấu hình dễ bị khai thác nhất (lộ key, hở RLS, thiếu header bảo mật) và điểm nghẽn làm chậm web — kèm sẵn đoạn code vá copy-paste dùng ngay."
    },
    stats: ["Lighthouse 44 → 97", "LCP 4.8s → 1.1s", "4 Critical Leaks Patched"],
    stack: "Stack: OWASP Checklist · Supabase/CORS Check · Lighthouse · Asset Pruning",
    filename: "security_speed_audit.json",
    code: `{
  "target": "https://client-saas-app.com",
  "lighthouse_before_after": { "performance": "44 -> 97", "lcp": "4.8s -> 1.1s" },
  "critical_findings": [
    {
      "severity": "HIGH",
      "issue": "Public Supabase table 'leads' missing RLS SELECT policy",
      "fix": "ALTER TABLE leads ENABLE ROW LEVEL SECURITY; ..."
    },
    {
      "severity": "MEDIUM",
      "issue": "Missing CSP, HSTS, and X-Frame-Options headers",
      "fix": "Added strict response headers in next.config.mjs / Cloudflare"
    }
  ]
}`
  }
};

let currentLang = localStorage.getItem("hunter_lang") || "en";
let currentDemo = "pipeline";

function renderLang() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("lang-toggle").textContent = currentLang === "en" ? "VI" : "EN";
  renderDemo(currentDemo);
}

function renderDemo(key) {
  currentDemo = key;
  const d = DEMOS[key];
  document.querySelectorAll(".demo-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.demo === key);
  });
  document.getElementById("demo-title").textContent = d.title[currentLang];
  document.getElementById("demo-summary").textContent = d.summary[currentLang];
  document.getElementById("demo-stack").textContent = d.stack;
  document.getElementById("demo-filename").textContent = d.filename;
  document.getElementById("demo-code").textContent = d.code;
  document.getElementById("demo-stats").innerHTML = d.stats
    .map((s) => `<span class="pill">${s}</span>`)
    .join("");
}

function buildBriefText() {
  const track = document.getElementById("f-track").value;
  const url = document.getElementById("f-url").value.trim() || "(not provided)";
  const goal = document.getElementById("f-goal").value.trim() || "(not provided)";
  return `[FREE SAMPLE REQUEST]\nTrack: ${track}\nTarget: ${url}\nGoal: ${goal}`;
}

function syncDirectContactButtons() {
  const tgBtn = document.getElementById("btn-tg");
  const mailBtn = document.getElementById("btn-mail");
  const linksWrap = document.getElementById("direct-links");
  const brief = buildBriefText();

  if (CONTACT.telegramUsername) {
    tgBtn.classList.remove("hidden");
    tgBtn.href = `https://t.me/${CONTACT.telegramUsername}?text=${encodeURIComponent(brief)}`;
    if (!document.getElementById("chip-tg")) {
      const a = document.createElement("a");
      a.id = "chip-tg";
      a.className = "chip-link";
      a.href = `https://t.me/${CONTACT.telegramUsername}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = `Telegram: @${CONTACT.telegramUsername}`;
      linksWrap.prepend(a);
    }
  }

  if (CONTACT.email) {
    mailBtn.classList.remove("hidden");
    mailBtn.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Free Sample Request — HUNTER.OPS")}&body=${encodeURIComponent(brief)}`;
    if (!document.getElementById("chip-mail")) {
      const a = document.createElement("a");
      a.id = "chip-mail";
      a.className = "chip-link";
      a.href = `mailto:${CONTACT.email}`;
      a.textContent = CONTACT.email;
      linksWrap.prepend(a);
    }
  }
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "vi" : "en";
  localStorage.setItem("hunter_lang", currentLang);
  renderLang();
});

document.querySelectorAll(".demo-tab").forEach((btn) => {
  btn.addEventListener("click", () => renderDemo(btn.dataset.demo));
});

document.querySelectorAll("[data-select-plan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const goal = document.getElementById("f-goal");
    if (!goal.value.trim()) {
      goal.value = `Interested in: ${btn.dataset.selectPlan}. `;
      syncDirectContactButtons();
    }
  });
});

["f-track", "f-url", "f-goal"].forEach((id) => {
  document.getElementById(id).addEventListener("input", syncDirectContactButtons);
});

document.getElementById("brief-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  syncDirectContactButtons();
  try {
    await navigator.clipboard.writeText(buildBriefText());
  } catch (_) {}
  document.getElementById("copy-status").textContent = I18N[currentLang].copied_msg;
});

document.getElementById("year").textContent = new Date().getFullYear();
renderLang();
syncDirectContactButtons();
