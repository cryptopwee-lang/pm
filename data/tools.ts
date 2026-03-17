export type Platform = "Polymarket" | "Kalshi" | "Manifold" | "Opinion" | "Metaculus" | "Other";
export type Category =
  | "Analytics"
  | "Trading Bots"
  | "Dashboards"
  | "Whale Tracking"
  | "APIs"
  | "Alerts"
  | "AI Agents"
  | "Portfolio Tracking"
  | "DeFi";

export interface FAQ {
  question: string;
  answer: string;
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  categories: Category[];
  platforms: Platform[];
  websiteUrl: string;
  twitterHandle?: string;
  logoUrl?: string;
  features: string[];
  faq: FAQ[];
  featured: boolean;
  createdAt: string;
}

export const CATEGORIES: Category[] = [
  "Analytics",
  "Trading Bots",
  "Dashboards",
  "Whale Tracking",
  "APIs",
  "Alerts",
  "AI Agents",
  "Portfolio Tracking",
  "DeFi",
];

export const tools: Tool[] = [
  {
    id: "1",
    slug: "polytracker-pro",
    name: "PolyTracker Pro",
    tagline: "Real-time analytics and whale tracking for Polymarket",
    description:
      "PolyTracker Pro is the go-to analytics suite for serious Polymarket traders. Track whale wallets, monitor liquidity flows, and get instant alerts when large positions are opened or closed.",
    longDescription:
      "PolyTracker Pro was built by a team of DeFi veterans who saw the need for professional-grade tooling in the prediction market space. With over 50,000 wallets indexed and real-time block monitoring, you'll never miss a significant market move again.\n\nThe platform features an intuitive dashboard where you can set custom alerts on any market or wallet. Whether you're tracking a specific whale's portfolio or monitoring the entire liquidity landscape of a category, PolyTracker Pro gives you the data edge.\n\nAdvanced charting tools let you visualize price history, volume, and open interest over custom timeframes. Export any dataset to CSV for your own analysis pipelines. The API tier gives programmatic access to all data endpoints.\n\nPolyTracker Pro integrates directly with Polymarket's on-chain data via a custom indexer, ensuring sub-second data freshness. The team ships new features weekly based on community feedback.",
    categories: ["Analytics", "Whale Tracking", "Alerts"],
    platforms: ["Polymarket"],
    websiteUrl: "https://polyttrackerpro.example.com",
    twitterHandle: "@polyttrackerpro",
    features: [
      "Real-time whale wallet tracking with custom threshold alerts",
      "Interactive charts with volume, OI, and liquidity metrics",
      "Portfolio P&L tracker across all your Polymarket positions",
      "CSV data export and API access for power users",
      "Discord and Telegram bot integrations for instant alerts",
    ],
    faq: [
      {
        question: "How fresh is the data?",
        answer:
          "PolyTracker Pro indexes Polymarket on-chain events with sub-second latency using a dedicated Polygon node cluster. Dashboard data refreshes every 5 seconds.",
      },
      {
        question: "Can I track multiple wallets simultaneously?",
        answer:
          "Yes. The Pro tier allows you to create watchlists with unlimited wallets. You'll receive alerts whenever any tracked wallet makes a significant move.",
      },
      {
        question: "Is there a free tier?",
        answer:
          "The free tier includes basic market analytics and up to 5 wallet alerts. Upgrade to Pro for unlimited alerts, API access, and full historical data.",
      },
      {
        question: "Do you support Kalshi or other platforms?",
        answer:
          "Currently we focus exclusively on Polymarket. Kalshi support is on the roadmap for Q3 2025 pending API availability.",
      },
    ],
    featured: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    slug: "kalshi-edge",
    name: "Kalshi Edge",
    tagline: "Automated trading strategies and analytics for Kalshi markets",
    description:
      "Kalshi Edge provides sophisticated trading bots, strategy backtesting, and real-time analytics tailored specifically for the Kalshi regulated prediction market platform.",
    longDescription:
      "Kalshi Edge was founded by quantitative traders from traditional finance who recognized the unique opportunity in regulated prediction markets. The platform bridges the gap between institutional trading techniques and the emerging prediction market landscape.\n\nAt its core, Kalshi Edge offers a no-code bot builder that lets you define entry/exit conditions, position sizing rules, and risk limits without writing a single line of code. Advanced users can deploy custom Python strategies via the SDK.\n\nThe backtesting engine runs your strategy against full historical Kalshi data, giving you confidence before deploying real capital. Detailed performance metrics including Sharpe ratio, max drawdown, and win rate help you refine your edge.\n\nRisk management tools enforce hard stops and exposure limits, protecting your account from runaway strategies. All bots run on Kalshi Edge's cloud infrastructure — no need to keep your machine running 24/7.",
    categories: ["Trading Bots", "Analytics"],
    platforms: ["Kalshi"],
    websiteUrl: "https://kalshiedge.example.com",
    twitterHandle: "@kalshiedge",
    features: [
      "No-code strategy builder with visual logic flow editor",
      "Full historical backtesting with detailed performance analytics",
      "Cloud-hosted bots with 99.9% uptime guarantee",
      "Risk management with hard stops and daily loss limits",
      "Python SDK for custom strategy development",
    ],
    faq: [
      {
        question: "Do I need to share my Kalshi API key?",
        answer:
          "Yes, Kalshi Edge uses OAuth-style API key delegation. Your key is encrypted at rest and used only to execute trades on your behalf. You can revoke access at any time from your Kalshi account settings.",
      },
      {
        question: "What markets can my bot trade?",
        answer:
          "Your bot can trade any market available on Kalshi that your account has access to, including financial, weather, and political event markets.",
      },
      {
        question: "How is pricing structured?",
        answer:
          "Kalshi Edge charges a flat monthly subscription plus a small performance fee (0.5%) on profitable months only. There is no fee on losing months.",
      },
      {
        question: "Can I run multiple bots simultaneously?",
        answer:
          "Pro subscribers can run up to 10 concurrent bots. Enterprise plans offer unlimited concurrent strategies with dedicated infrastructure.",
      },
    ],
    featured: true,
    createdAt: "2024-02-01",
  },
  {
    id: "3",
    slug: "manifold-dash",
    name: "ManifoldDash",
    tagline: "Beautiful dashboards and leaderboards for Manifold Markets",
    description:
      "ManifoldDash transforms your Manifold Markets activity into stunning visual dashboards. Track your calibration score, browse community leaderboards, and analyze your prediction history.",
    longDescription:
      "ManifoldDash was built by a Manifold power user frustrated with the platform's limited analytics. What started as a personal side project grew into a community favorite with over 15,000 active users.\n\nThe dashboard automatically syncs with your Manifold account and generates a comprehensive view of your forecasting performance. See your calibration curve, profit/loss over time, and breakdown by market category.\n\nCommunity leaderboards rank users by profit, calibration accuracy, and volume — all with customizable time windows. Follow your favorite forecasters and get notified when they make new predictions.\n\nMarket discovery features surface trending questions, underexplored topics, and markets where the crowd might be wrong based on calibration data. ManifoldDash makes it easier to find your edge on the platform.",
    categories: ["Dashboards", "Analytics", "Portfolio Tracking"],
    platforms: ["Manifold"],
    websiteUrl: "https://manifolddash.example.com",
    twitterHandle: "@manifolddash",
    features: [
      "Automatic sync with Manifold Markets via public API",
      "Calibration curve analysis with historical accuracy scoring",
      "Community leaderboards with customizable time windows",
      "Market discovery feed with crowd-wisdom outlier detection",
      "Follow system to track your favorite forecasters",
    ],
    faq: [
      {
        question: "Does ManifoldDash require a paid Manifold account?",
        answer:
          "No. ManifoldDash works with any Manifold account including free accounts. We use Manifold's public API which doesn't require special permissions.",
      },
      {
        question: "How often does my data sync?",
        answer:
          "Data syncs automatically every 15 minutes. You can also trigger a manual sync from your dashboard settings at any time.",
      },
      {
        question: "Is ManifoldDash affiliated with Manifold Markets?",
        answer:
          "ManifoldDash is an independent third-party tool and is not affiliated with or endorsed by Manifold Markets, Inc.",
      },
      {
        question: "Can I embed my dashboard on my website or blog?",
        answer:
          "Yes! Pro subscribers get shareable dashboard links and embeddable widgets that can be added to any website with a simple iframe snippet.",
      },
    ],
    featured: false,
    createdAt: "2024-02-20",
  },
  {
    id: "4",
    slug: "metacast-ai",
    name: "MetaCast AI",
    tagline: "AI-powered forecasting assistant trained on superforecaster data",
    description:
      "MetaCast AI combines large language models with structured probabilistic reasoning to help you make better predictions on Metaculus, Manifold, and other forecasting platforms.",
    longDescription:
      "MetaCast AI was developed by a team of researchers with backgrounds in machine learning and forecasting science. The system was trained on thousands of resolved Metaculus questions along with publicly available superforecaster reasoning to develop a deep understanding of what makes predictions accurate.\n\nThe core product is an AI assistant that helps you research any question, identify base rates, consider reference classes, and structure your reasoning in a way that leads to calibrated probability estimates. Think of it as having a superforecaster in your pocket.\n\nBeyond individual question assistance, MetaCast AI tracks your predictions across platforms and provides ongoing coaching based on your patterns. If you consistently underestimate tail risks or anchor too heavily on base rates, MetaCast will identify these biases and help you correct them.\n\nThe platform integrates with Metaculus, Manifold, and Kalshi APIs to automatically import your predictions and track outcomes, building a comprehensive picture of your forecasting performance over time.",
    categories: ["AI Agents", "Analytics"],
    platforms: ["Metaculus", "Manifold", "Kalshi"],
    websiteUrl: "https://metacastai.example.com",
    twitterHandle: "@metacastai",
    features: [
      "AI research assistant specialized in probabilistic reasoning",
      "Base rate database covering thousands of historical question types",
      "Cognitive bias detection and personalized coaching",
      "Cross-platform prediction tracking and performance analytics",
      "Integration with Metaculus, Manifold, and Kalshi APIs",
    ],
    faq: [
      {
        question: "What AI model powers MetaCast?",
        answer:
          "MetaCast uses a combination of frontier LLMs fine-tuned on forecasting-specific data, combined with retrieval-augmented generation over a database of historical forecasting research.",
      },
      {
        question: "Can MetaCast automatically submit predictions on my behalf?",
        answer:
          "MetaCast can draft predictions and show you the interface to submit, but it never submits automatically without your explicit confirmation. You remain in full control.",
      },
      {
        question: "How does the platform handle my prediction history?",
        answer:
          "Your prediction history is used only to improve your personal coaching experience. It is never shared with other users or used to train shared models without your consent.",
      },
      {
        question: "Is there a free trial?",
        answer:
          "Yes, new users get a 14-day free trial with full access to all features. No credit card required to start.",
      },
    ],
    featured: true,
    createdAt: "2024-03-05",
  },
  {
    id: "5",
    slug: "predmarket-api",
    name: "PredMarket API",
    tagline: "Unified REST API aggregating data from all major prediction markets",
    description:
      "PredMarket API gives developers a single endpoint to query market data, odds, and outcomes across Polymarket, Kalshi, Manifold, Metaculus, and Opinion Markets with one consistent schema.",
    longDescription:
      "PredMarket API was born out of the frustration of having to maintain separate integrations for every prediction market platform. Each platform has different data formats, authentication methods, and rate limits — making cross-platform analysis unnecessarily complex.\n\nWith PredMarket API, you send one request and get back normalized data in a consistent JSON schema regardless of which platforms you're querying. Market IDs, probability formats, timestamps, and outcome structures are all standardized.\n\nThe API covers market listings, current odds, historical price series, order books (where available), resolved outcomes, and user positions (with proper OAuth). Webhook support lets you subscribe to real-time updates without polling.\n\nBuilt for developers, the API includes comprehensive documentation, SDKs for Python, TypeScript, and Go, and a Postman collection to get you started quickly. Used by trading firms, research organizations, and independent developers worldwide.",
    categories: ["APIs"],
    platforms: ["Polymarket", "Kalshi", "Manifold", "Metaculus", "Opinion"],
    websiteUrl: "https://predmarketapi.example.com",
    twitterHandle: "@predmarketapi",
    features: [
      "Single unified endpoint for all major prediction market platforms",
      "Normalized data schema — no per-platform parsing required",
      "Webhook subscriptions for real-time market event notifications",
      "SDKs for Python, TypeScript, and Go",
      "Generous free tier: 10,000 requests/month at no cost",
    ],
    faq: [
      {
        question: "How do you handle rate limits from upstream platforms?",
        answer:
          "PredMarket API maintains a shared pool of API connections to each platform and implements intelligent request batching and caching to stay within upstream rate limits while maximizing throughput.",
      },
      {
        question: "What is the latency on market data?",
        answer:
          "On-chain platforms (Polymarket) have sub-second latency. Off-chain platforms (Kalshi, Manifold) are typically within 5–15 seconds of live data due to their API polling constraints.",
      },
      {
        question: "Do you support historical data?",
        answer:
          "Yes. Historical price data is available back to each platform's launch for most markets. Bulk historical exports are available to Business and Enterprise subscribers.",
      },
      {
        question: "Can I use PredMarket API in a commercial application?",
        answer:
          "Commercial use is permitted on all paid tiers. Please review the terms of service for each upstream platform to ensure your use case complies with their policies as well.",
      },
    ],
    featured: false,
    createdAt: "2024-01-28",
  },
  {
    id: "6",
    slug: "whalescope",
    name: "WhaleScope",
    tagline: "Follow the money — real-time large trader tracking across platforms",
    description:
      "WhaleScope automatically identifies and tracks large traders across Polymarket and Opinion Markets, giving retail traders transparency into where sophisticated money is moving.",
    longDescription:
      "WhaleScope was created by a team of on-chain analysts who believe that transparency in prediction markets levels the playing field for retail traders. By surfacing the activity of large, historically profitable wallets, WhaleScope lets anyone trade alongside the best.\n\nThe platform uses a proprietary scoring algorithm to identify 'whale' wallets based on position size, historical accuracy, and trading frequency. These wallets are continuously monitored and their activity is aggregated into an easy-to-read feed.\n\nThe Whale Activity Feed shows you every significant position change in real time. Filter by market category, platform, or specific wallet to focus on what matters to you. The 'Whale Sentiment' indicator aggregates the net positioning of all tracked whales on any given market to give you a directional signal.\n\nEmail, SMS, and push notification alerts let you know the moment a whale opens or closes a position above your configured threshold. WhaleScope also provides weekly digests summarizing the biggest moves and most active traders.",
    categories: ["Whale Tracking", "Alerts", "Analytics"],
    platforms: ["Polymarket", "Opinion"],
    websiteUrl: "https://whalescope.example.com",
    twitterHandle: "@whalescope",
    features: [
      "Proprietary whale identification algorithm based on size and accuracy",
      "Real-time activity feed with category and platform filters",
      "Whale Sentiment indicator for aggregate directional signals",
      "Multi-channel alerts: email, SMS, push, Discord, and Telegram",
      "Weekly digest reports with biggest moves and trending wallets",
    ],
    faq: [
      {
        question: "How do you define a 'whale'?",
        answer:
          "WhaleScope uses a dynamic threshold that considers position size relative to market liquidity, historical win rate, and trading frequency. The minimum position size to qualify varies by market size but is typically $10,000+.",
      },
      {
        question: "Can I remain anonymous as a tracked whale?",
        answer:
          "WhaleScope tracks public on-chain wallet addresses. If you are concerned about your activity being tracked, you can use multiple wallets to distribute your positions. We do not associate wallets with real-world identities.",
      },
      {
        question: "How far back does whale history go?",
        answer:
          "Full whale history is available back to Polymarket's launch in 2020 and Opinion Markets' launch in 2023.",
      },
      {
        question: "Do you offer institutional or API access?",
        answer:
          "Yes. Enterprise plans include full API access to whale data with custom rate limits and dedicated support. Contact us for institutional pricing.",
      },
    ],
    featured: true,
    createdAt: "2024-02-10",
  },
  {
    id: "7",
    slug: "alertify-pm",
    name: "Alertify PM",
    tagline: "Never miss a market move — smart alerts for prediction market traders",
    description:
      "Alertify PM is a cross-platform alert engine that lets prediction market traders set sophisticated conditional alerts on price movements, volume spikes, and resolution events.",
    longDescription:
      "Alertify PM was designed for traders who can't watch the markets 24/7 but still want to react quickly to important events. The platform supports complex conditional logic — not just simple price thresholds — so you can create alerts that trigger only when multiple conditions are met simultaneously.\n\nSupported alert types include: price crosses a threshold, probability moves by X% in Y minutes, a new market is created in a category, a market resolves, volume exceeds a daily target, and many more. Combine conditions with AND/OR logic for sophisticated triggers.\n\nAlerts can be delivered via email, SMS, WhatsApp, Discord, Telegram, Slack, or webhook — whatever fits your workflow. Templates let you reuse alert configurations across multiple markets without reconfiguring from scratch.\n\nAlertify PM monitors Polymarket, Kalshi, and Manifold simultaneously from a single dashboard. Create market groups to monitor entire topics across platforms and get a unified alert when any market in the group moves significantly.",
    categories: ["Alerts"],
    platforms: ["Polymarket", "Kalshi", "Manifold"],
    websiteUrl: "https://alertifypm.example.com",
    twitterHandle: "@alertifypm",
    features: [
      "Complex conditional alerts with AND/OR logic builder",
      "9 delivery channels: email, SMS, WhatsApp, Discord, Telegram, Slack, webhook, push, and RSS",
      "Cross-platform market groups to monitor topics across platforms",
      "Alert templates for quick reuse across similar markets",
      "Alert history and delivery confirmation logs",
    ],
    faq: [
      {
        question: "How quickly are alerts delivered?",
        answer:
          "Push notifications and webhooks are delivered within 10 seconds of trigger. Email and SMS delivery targets under 60 seconds. Actual delivery depends on carrier and network conditions.",
      },
      {
        question: "Can I create alerts without an account?",
        answer:
          "You can preview the alert builder without an account. To activate and receive alerts, a free account is required.",
      },
      {
        question: "Is there a limit on the number of alerts I can create?",
        answer:
          "Free accounts can create up to 10 active alerts. Pro subscribers get unlimited alerts. Note: SMS delivery is charged per message on all plans.",
      },
      {
        question: "Can I use Alertify PM alerts to trigger automated trading?",
        answer:
          "Alertify PM supports webhook delivery which can integrate with any trading bot or automation platform. We provide documentation and examples for common integrations.",
      },
    ],
    featured: false,
    createdAt: "2024-03-15",
  },
  {
    id: "8",
    slug: "portfolio-oracle",
    name: "Portfolio Oracle",
    tagline: "All your prediction market positions unified in one portfolio tracker",
    description:
      "Portfolio Oracle aggregates your positions across Polymarket, Kalshi, Manifold, and Opinion Markets into a single portfolio view with real-time P&L, risk metrics, and performance analytics.",
    longDescription:
      "Portfolio Oracle solves the fragmentation problem that every active prediction market trader faces — positions scattered across multiple platforms with no unified view of total exposure and performance.\n\nConnect your accounts securely via read-only API keys or OAuth and Portfolio Oracle will automatically import all your open and closed positions. The unified portfolio view shows your total exposure by category, platform, and resolution date, giving you a clear picture of your risk profile.\n\nReal-time P&L updates reflect current market prices so you always know where you stand. Historical performance charts break down your returns by platform, category, and time period to reveal where you're generating alpha and where you're losing it.\n\nRisk analytics include correlation analysis between your positions (markets covering similar underlying events may be more correlated than they appear), and exposure concentration warnings when you're too heavy in a single outcome or event cluster.\n\nTax reporting tools generate IRS-compatible transaction summaries at year-end, saving you hours of manual record-keeping.",
    categories: ["Portfolio Tracking", "Analytics"],
    platforms: ["Polymarket", "Kalshi", "Manifold", "Opinion"],
    websiteUrl: "https://portfoliooracle.example.com",
    twitterHandle: "@portfoliooracle",
    features: [
      "Unified portfolio across Polymarket, Kalshi, Manifold, and Opinion",
      "Real-time P&L with unrealized and realized breakdowns",
      "Position correlation analysis and concentration risk warnings",
      "Performance attribution by platform, category, and time period",
      "Year-end tax reporting with IRS-compatible transaction summaries",
    ],
    faq: [
      {
        question: "How do you access my accounts on other platforms?",
        answer:
          "Portfolio Oracle uses read-only API keys or OAuth tokens. We request only the minimum permissions needed to read your positions and transaction history. We cannot place trades on your behalf.",
      },
      {
        question: "How is my data protected?",
        answer:
          "API keys are encrypted at rest using AES-256. All communication uses TLS 1.3. Portfolio Oracle is SOC 2 Type II compliant and undergoes annual third-party security audits.",
      },
      {
        question: "Does Portfolio Oracle work with wallets that used multiple addresses?",
        answer:
          "Yes. You can add multiple wallet addresses per platform and Portfolio Oracle will aggregate them into a single portfolio view.",
      },
      {
        question: "How accurate is the P&L calculation?",
        answer:
          "P&L is calculated using actual cost basis from your transaction history and current market mid-prices. Accuracy depends on complete transaction history being available via the platform API.",
      },
    ],
    featured: false,
    createdAt: "2024-02-25",
  },
  {
    id: "9",
    slug: "polydefi-yield",
    name: "PolyDeFi Yield",
    tagline: "Earn yield on idle Polymarket USDC with DeFi integrations",
    description:
      "PolyDeFi Yield automatically routes your idle Polymarket collateral into vetted DeFi yield strategies while keeping it instantly available for market opportunities.",
    longDescription:
      "PolyDeFi Yield addresses one of the most overlooked inefficiencies in prediction market trading: idle capital. Most traders keep large USDC balances in their Polymarket wallets 'just in case', earning nothing while waiting for the right market. PolyDeFi Yield puts that capital to work.\n\nThe platform integrates with leading DeFi protocols on Polygon — Aave, Compound, and Uniswap V3 — to generate yield on your collateral without removing it from the prediction market ecosystem. Smart contract logic ensures your funds can be recalled within a single transaction when you want to enter a market.\n\nYield strategies are vetted by the PolyDeFi security team and capped in size to minimize smart contract risk concentration. You can choose your risk preference from Conservative (stablecoin lending only) to Growth (includes liquidity provision with managed IL exposure).\n\nReal-time yield dashboards show your current APY, total interest earned, and the underlying protocol allocation. All smart contracts are open source and audited by Certik and Trail of Bits.",
    categories: ["DeFi", "Portfolio Tracking"],
    platforms: ["Polymarket"],
    websiteUrl: "https://polydefiyield.example.com",
    twitterHandle: "@polydefiyield",
    features: [
      "Automatic yield generation on idle Polymarket USDC collateral",
      "Instant withdrawal — funds available in one transaction",
      "Multiple risk tiers from conservative lending to active LP strategies",
      "Integration with Aave, Compound, and Uniswap V3 on Polygon",
      "Open-source smart contracts audited by Certik and Trail of Bits",
    ],
    faq: [
      {
        question: "Is my capital at risk?",
        answer:
          "DeFi carries inherent smart contract and protocol risks. PolyDeFi Yield mitigates this through audited contracts, protocol diversification, and position size caps, but risk cannot be eliminated entirely. Only participate with funds you can afford to lose.",
      },
      {
        question: "What is the expected yield?",
        answer:
          "Yield varies with DeFi market conditions. Historically, the Conservative strategy has generated 4–8% APY and the Growth strategy 8–15% APY. Past performance does not guarantee future results.",
      },
      {
        question: "Are there any fees?",
        answer:
          "PolyDeFi Yield charges a 10% performance fee on yield generated. There are no fees if no yield is earned. Gas costs for deposits and withdrawals are paid by the user.",
      },
      {
        question: "Do I need to give up control of my keys?",
        answer:
          "No. PolyDeFi Yield uses non-custodial smart contracts. You retain full control of your wallet at all times. The contracts can only move funds according to the strategy logic you approved on deposit.",
      },
    ],
    featured: false,
    createdAt: "2024-03-20",
  },
  {
    id: "10",
    slug: "forecastbot",
    name: "ForecastBot",
    tagline: "AI agent that researches and trades prediction markets autonomously",
    description:
      "ForecastBot is an autonomous AI agent that researches political, economic, and sports events, forms probability estimates, and executes trades on Kalshi and Manifold on your behalf.",
    longDescription:
      "ForecastBot represents the cutting edge of AI-assisted prediction market trading. The system continuously monitors news sources, academic publications, government data releases, and social media to build a comprehensive picture of real-world events relevant to open prediction markets.\n\nUsing a multi-agent reasoning architecture, ForecastBot decomposes complex questions into sub-questions, researches each independently, then synthesizes a calibrated probability estimate. The estimates are compared against current market prices to identify opportunities where the bot's research suggests the market is mispriced.\n\nWhen an opportunity is identified above a configurable confidence threshold, ForecastBot executes a trade sized according to your Kelly criterion preferences and risk parameters. All reasoning traces are logged and available for your review, so you understand exactly why every trade was made.\n\nForecastBot learns from outcomes: when markets resolve, the system analyzes what its reasoning got right or wrong and updates its research strategies accordingly. Over time, it develops specialized domain knowledge in the categories where it trades most frequently.",
    categories: ["AI Agents", "Trading Bots"],
    platforms: ["Kalshi", "Manifold"],
    websiteUrl: "https://forecastbot.example.com",
    twitterHandle: "@forecastbot",
    features: [
      "Autonomous research across news, data feeds, and academic sources",
      "Multi-agent reasoning with full transparency and audit logs",
      "Kelly criterion position sizing with configurable risk parameters",
      "Continuous learning from resolved market outcomes",
      "Paper trading mode to test performance without real capital",
    ],
    faq: [
      {
        question: "Can I review trades before they are executed?",
        answer:
          "ForecastBot offers both autonomous mode (trades execute immediately when thresholds are met) and review mode (trades require your approval). New users are encouraged to start in review mode.",
      },
      {
        question: "What categories does ForecastBot perform best in?",
        answer:
          "Based on internal benchmarks, ForecastBot performs strongest in political elections, economic data releases, and sports outcomes — categories with abundant public data and clear resolution criteria.",
      },
      {
        question: "How do I control maximum exposure?",
        answer:
          "You set a maximum portfolio exposure percentage (e.g., 20% of your account) and a per-trade maximum. ForecastBot will never exceed these limits regardless of its confidence level.",
      },
      {
        question: "Is ForecastBot profitable?",
        answer:
          "In internal testing, ForecastBot achieved positive returns in 7 of 8 evaluated quarters. However, past performance does not guarantee future results, and prediction markets are inherently uncertain.",
      },
    ],
    featured: true,
    createdAt: "2024-03-01",
  },
  {
    id: "11",
    slug: "opinion-insights",
    name: "Opinion Insights",
    tagline: "Deep analytics and social sentiment for Opinion Markets",
    description:
      "Opinion Insights provides traders on Opinion Markets with deep-dive analytics, social sentiment tracking, and market intelligence tools not available on the native platform.",
    longDescription:
      "Opinion Insights was built by early adopters of Opinion Markets who wanted the same quality of third-party tooling that Polymarket traders had access to. The platform fills that gap with a comprehensive analytics suite.\n\nThe social sentiment tracker aggregates mentions, discussions, and sentiment from Twitter/X, Reddit, and Telegram related to Opinion Markets questions. See whether public discourse is trending toward YES or NO before the price moves.\n\nMarket intelligence features include liquidity depth analysis, maker/taker ratio tracking, and identification of market makers versus retail flow. Understanding who is on the other side of your trade is crucial for opinion markets where information asymmetry can be significant.\n\nThe Opportunity Scanner automatically flags markets where implied probability significantly diverges from quantitative models, external prediction market equivalents, or recent news sentiment — helping you find edges systematically rather than by manual browsing.",
    categories: ["Analytics", "Dashboards"],
    platforms: ["Opinion"],
    websiteUrl: "https://opinioninsights.example.com",
    twitterHandle: "@opinioninsights",
    features: [
      "Social sentiment tracker aggregating Twitter, Reddit, and Telegram",
      "Liquidity depth analysis and market maker flow identification",
      "Opportunity Scanner with multi-signal divergence detection",
      "Custom watchlists with real-time price and volume monitoring",
      "Historical data export for quantitative research",
    ],
    faq: [
      {
        question: "How does the social sentiment tracker work?",
        answer:
          "Opinion Insights uses the Twitter and Reddit APIs combined with custom keyword extraction to identify relevant conversations about market topics. Sentiment is scored using a fine-tuned NLP model.",
      },
      {
        question: "How accurate is the Opportunity Scanner?",
        answer:
          "The Opportunity Scanner is a research aid, not a guaranteed signal. In backtesting, flagged opportunities resolved in the scanner's favor approximately 62% of the time — a meaningful edge but not certainty.",
      },
      {
        question: "Does Opinion Insights have Opinion Markets official endorsement?",
        answer:
          "Opinion Insights is an independent third-party platform and is not affiliated with or endorsed by Opinion Markets.",
      },
      {
        question: "What is the pricing model?",
        answer:
          "Opinion Insights offers a 7-day free trial followed by a monthly or annual subscription. Annual subscribers save 30% compared to monthly billing.",
      },
    ],
    featured: false,
    createdAt: "2024-03-10",
  },
  {
    id: "12",
    slug: "metaculus-tracker",
    name: "Metaculus Tracker",
    tagline: "Track Metaculus forecasts, calibration trends, and community benchmarks",
    description:
      "Metaculus Tracker provides forecasters with advanced calibration analysis, peer comparison tools, and question discovery features to improve their long-run accuracy on Metaculus.",
    longDescription:
      "Metaculus Tracker was built for the serious forecaster who wants to go beyond the native Metaculus interface to truly understand and improve their prediction performance. The platform has become popular in the superforecasting community for its rigorous calibration analysis.\n\nThe calibration analyzer bins your predictions by confidence decile and shows how your stated probabilities compare to actual outcomes. Most forecasters systematically over or underestimate certainty in specific ranges — Metaculus Tracker reveals these patterns clearly so you can correct them.\n\nPeer comparison tools let you compare your calibration, Brier scores, and resolution accuracy against the Metaculus community, top-quartile forecasters, and specific peers you follow. Anonymous benchmarking is also available if you prefer not to share your username.\n\nQuestion discovery helps you find markets in your expertise areas where your informed opinion can have the most impact — and where the crowd's estimate may be furthest from the truth. The interface surfaces questions with high uncertainty, high community disagreement, and recent news relevance.",
    categories: ["Analytics", "Portfolio Tracking", "Dashboards"],
    platforms: ["Metaculus"],
    websiteUrl: "https://metaculustracker.example.com",
    twitterHandle: "@metaculustracker",
    features: [
      "Detailed calibration analysis broken down by confidence decile",
      "Brier score tracking and comparison against community benchmarks",
      "Question discovery filtered by expertise area and resolution date",
      "Peer comparison with anonymized and public ranking modes",
      "Export calibration data for academic research or personal records",
    ],
    faq: [
      {
        question: "How do you access my Metaculus data?",
        answer:
          "Metaculus Tracker uses the public Metaculus API. Only your public predictions and profile are accessed — the same information visible to any Metaculus user visiting your profile page.",
      },
      {
        question: "How is the Brier score calculated?",
        answer:
          "We use the standard Brier score formula: (forecast - outcome)^2 averaged across all resolved predictions. Lower is better. We also display Brier skill score normalized against a baseline reference forecaster.",
      },
      {
        question: "Can I track questions from Manifold or other platforms alongside Metaculus?",
        answer:
          "Cross-platform tracking is on our roadmap. Currently, Metaculus Tracker is focused exclusively on the Metaculus platform to ensure the deepest possible integration.",
      },
      {
        question: "Is Metaculus Tracker free?",
        answer:
          "Core calibration and tracking features are free for all users. Advanced features like peer benchmarking and question discovery require a Pro subscription at $9/month.",
      },
    ],
    featured: false,
    createdAt: "2024-01-20",
  },
];

export const PLATFORM_COLORS: Record<Platform, string> = {
  Polymarket: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Kalshi: "bg-green-500/20 text-green-300 border-green-500/30",
  Manifold: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Opinion: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Metaculus: "bg-red-500/20 text-red-300 border-red-500/30",
  Other: "bg-gray-500/20 text-gray-300 border-gray-500/30",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  Analytics: "bg-violet-500/20 text-violet-300",
  "Trading Bots": "bg-cyan-500/20 text-cyan-300",
  Dashboards: "bg-indigo-500/20 text-indigo-300",
  "Whale Tracking": "bg-teal-500/20 text-teal-300",
  APIs: "bg-yellow-500/20 text-yellow-300",
  Alerts: "bg-pink-500/20 text-pink-300",
  "AI Agents": "bg-emerald-500/20 text-emerald-300",
  "Portfolio Tracking": "bg-sky-500/20 text-sky-300",
  DeFi: "bg-amber-500/20 text-amber-300",
};
