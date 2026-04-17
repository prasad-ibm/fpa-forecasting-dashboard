/* FP&A Forecasting Agent — Demo Data */
window.DASHBOARD_DATA = {
  meta: {
    title: 'FP&A Forecasting Agent',
    subtitle: 'Planning · Plan to Perform',
    period: 'FY 2026 · Q2 Rolling Forecast',
    version: '1.0.0',
    regions: ['Global', 'North America', 'EMEA', 'Asia Pacific', 'Latin America']
  },
  theme: {
    accent: '#8A3FFC',
    accentSoft: '#F4EEFF',
    logo: 'FP'
  },

  processFlow: {
    title: 'Rolling Forecast — End-to-End Flow',
    subtitle: 'AI-generated driver-based forecasts with natural-language variance narratives and continuous refresh on material P&L lines.',
    phases: ['Ingest', 'Model', 'Narrate', 'Publish'],
    steps: [
      { phase: 'Ingest', name: 'Close Actuals Load', desc: 'Pull finalized actuals from GL / consolidation', systems: ['SAP', 'OneStream'] },
      { phase: 'Ingest', name: 'Driver Harvest', desc: 'Gather operational drivers (volume, price, mix, headcount)', systems: ['Data Lake'], ai: true },
      { phase: 'Ingest', name: 'Macro Signal Feed', desc: 'Ingest FX, commodity, rates, category indices', systems: ['External APIs'], ai: true },

      { phase: 'Model', name: 'Materiality Filter', desc: 'Focus modeling on top-20 P&L drivers by EBITDA impact', systems: ['Planning Cube'], ai: true },
      { phase: 'Model', name: 'ML Ensemble', desc: 'Blend XGBoost + Prophet + LLM judgment per driver', systems: ['ML Platform'], ai: true },
      { phase: 'Model', name: 'Scenario Compose', desc: 'Generate base / upside / downside with confidence intervals', systems: ['Planning Cube'], ai: true },

      { phase: 'Narrate', name: 'Variance Explainer', desc: 'Generate NL narrative for every material variance', systems: ['LLM'], ai: true },
      { phase: 'Narrate', name: 'Driver Attribution', desc: 'Attribute EBITDA variance to specific drivers with quant weight', systems: ['LLM'], ai: true },

      { phase: 'Publish', name: 'Leader Review', desc: 'BU leads review and override where local knowledge differs', systems: ['Workflow'] },
      { phase: 'Publish', name: 'Distribute', desc: 'Push commentary + charts to CFO pack, dashboards, and ops partners', systems: ['BI', 'Teams'] }
    ]
  },

  analysis: {
    kpis: [
      { label: 'Forecast MAPE', value: '4.8%', delta: '▼ 2.1 pts YoY', trend: 'up' },
      { label: 'Refresh Frequency', value: 'Weekly', delta: 'was Quarterly', trend: 'up' },
      { label: 'Lines Auto-Narrated', value: '94%', delta: '▲ 18 pts', trend: 'up' },
      { label: 'FY EBITDA Forecast', value: '$1.48B', delta: '▲ $42M vs Plan', trend: 'up' }
    ],
    table: {
      title: 'P&L Line — Forecast Health',
      subtitle: 'Top drivers, showing actual vs forecast with confidence band.',
      columns: [
        { key: 'line', label: 'P&L Line' },
        { key: 'actual', label: 'YTD Actual', kind: 'num' },
        { key: 'forecast', label: 'FY Forecast', kind: 'num' },
        { key: 'plan', label: 'Plan', kind: 'num' },
        { key: 'variance', label: 'Var vs Plan', kind: 'num' },
        { key: 'confidence', label: 'Conf.', kind: 'num' },
        { key: 'status', label: 'Signal', kind: 'pill', pillClassKey: 'statusClass' }
      ],
      rows: [
        { line: 'Revenue — Industrial', actual: '$412M', forecast: '$1,284M', plan: '$1,240M', variance: '+$44M', confidence: '92%', status: 'Above Plan', statusClass: 'good' },
        { line: 'Revenue — Consumer', actual: '$308M', forecast: '$896M', plan: '$920M', variance: '−$24M', confidence: '88%', status: 'Below Plan', statusClass: 'warn' },
        { line: 'COGS — Materials', actual: '$196M', forecast: '$612M', plan: '$598M', variance: '−$14M', confidence: '86%', status: 'Watch', statusClass: 'warn' },
        { line: 'COGS — Labor', actual: '$84M', forecast: '$244M', plan: '$250M', variance: '+$6M', confidence: '91%', status: 'On Plan', statusClass: 'good' },
        { line: 'SG&A — Sales', actual: '$62M', forecast: '$188M', plan: '$182M', variance: '−$6M', confidence: '89%', status: 'On Plan', statusClass: 'good' },
        { line: 'SG&A — IT', actual: '$34M', forecast: '$108M', plan: '$96M', variance: '−$12M', confidence: '84%', status: 'Above Plan', statusClass: 'bad' },
        { line: 'R&D', actual: '$48M', forecast: '$152M', plan: '$148M', variance: '−$4M', confidence: '93%', status: 'On Plan', statusClass: 'good' },
        { line: 'Interest Expense', actual: '$18M', forecast: '$58M', plan: '$54M', variance: '−$4M', confidence: '96%', status: 'Watch', statusClass: 'warn' }
      ]
    },
    barChart: {
      title: 'EBITDA Driver Contribution — vs Plan',
      subtitle: 'Bar length = absolute $ impact on FY EBITDA',
      data: [
        { label: 'Volume (Industrial)', value: 48, valueLabel: '+$48M' },
        { label: 'Price (Industrial)', value: 22, valueLabel: '+$22M' },
        { label: 'FX tailwind', value: 18, valueLabel: '+$18M' },
        { label: 'Commodity inflation', value: 16, valueLabel: '−$16M' },
        { label: 'Consumer volume', value: 14, valueLabel: '−$14M' },
        { label: 'IT reinvestment', value: 12, valueLabel: '−$12M' },
        { label: 'Other', value: 6, valueLabel: '−$6M' }
      ]
    },
    donut: {
      title: 'Forecast Confidence — FY EBITDA',
      subtitle: 'Share of forecasted EBITDA by model confidence tier',
      data: [
        { label: 'High (>90%)', value: 62, valueLabel: '62%', color: '#8A3FFC' },
        { label: 'Medium (75-90%)', value: 28, valueLabel: '28%', color: '#B388F9' },
        { label: 'Low (<75%)', value: 10, valueLabel: '10%', color: '#F96167' }
      ]
    }
  },

  agentInsight: {
    title: 'Agent Insight',
    subtitle: 'AI-generated variance explanations, driver attributions, and scenario narratives for the rolling forecast.',
    stats: [
      { label: 'Narratives Generated', value: '184', color: 'var(--accent)' },
      { label: 'Material Variances', value: '12', color: 'var(--alert)' },
      { label: 'Auto-Accepted', value: '164', color: 'var(--success)' },
      { label: 'Avg Confidence', value: '88%', color: 'var(--accent)' }
    ],
    insights: [
      {
        title: 'Consumer revenue miss — price/volume attribution',
        subject: 'YTD Consumer revenue −$24M vs plan',
        priority: 'High', priorityClass: 'bad',
        agent: 'Driver Attribution Agent', timestamp: '12 min ago',
        body: 'Variance decomposition: −$38M from volume in North America (−4.1% vs plan) partially offset by +$14M from pricing in EMEA (+2.8%). Volume softness concentrated in personal care (−7.2%) matching category IRI data. Recommend a category-specific promo plan review and a downside scenario with −3% FY volume.',
        confidence: 92
      },
      {
        title: 'FY EBITDA upgrade — Industrial segment momentum',
        subject: 'FY EBITDA forecast raised $42M',
        priority: 'Medium', priorityClass: 'good',
        agent: 'ML Ensemble', timestamp: '40 min ago',
        body: 'Four consecutive weeks of positive order momentum in Industrial combined with stable raw material prices lift the FY outlook by $42M. Model ensemble confidence 91% — driven by Industrial volume model (XGBoost) with corroborating sell-through signals. Narrative attached for CFO pack.',
        confidence: 91
      },
      {
        title: 'IT overspend — cloud migration acceleration',
        subject: 'SG&A IT tracking $12M above plan',
        priority: 'Medium', priorityClass: 'warn',
        agent: 'Variance Explainer', timestamp: '1 hr ago',
        body: 'Cloud infrastructure costs running $1.4M/mo over plan, consistent with the accelerated migration timeline approved in Q4. Not a true variance — recommend moving $12M from the contingency reserve and reclassifying as strategic reinvestment for transparency.',
        confidence: 95
      },
      {
        title: 'Commodity pressure — steel and resin up',
        subject: 'COGS materials −$14M FY',
        priority: 'High', priorityClass: 'bad',
        agent: 'Macro Signal Agent', timestamp: '2 hr ago',
        body: 'LME steel +8.2% QoQ and PP resin +6.1% feeding into H2 COGS. Hedged positions cover 62% of Q3 needs. Exposure: $18M H2 if prices hold. Recommend forward-buy another 15% of PP volume and pass-through negotiation on 3 industrial OEM contracts.',
        confidence: 86
      },
      {
        title: 'FX tailwind — EUR strength',
        subject: 'FY revenue +$18M from FX',
        priority: 'Low', priorityClass: 'neutral',
        agent: 'Macro Signal Agent', timestamp: '3 hr ago',
        body: 'EUR/USD running 1.11 vs plan assumption 1.07 adds $18M translation benefit to FY revenue. Recommend not flowing through to EBITDA guidance — treat as a non-operational tailwind in MD&A commentary.',
        confidence: 94
      },
      {
        title: 'Week-over-week model drift detected',
        subject: 'Consumer volume model error rising',
        priority: 'Medium', priorityClass: 'warn',
        agent: 'Model Health Agent', timestamp: '6 hr ago',
        body: 'Consumer volume model MAPE rose from 3.2% → 5.8% over 3 weeks, coinciding with a competitor price move. Recommend retraining with the new competitive feature set or switching to the LLM-judgment fallback for next refresh.',
        confidence: 81
      }
    ]
  },

  agents: {
    title: 'Agentic Orchestration',
    subtitle: 'Seven coordinated agents deliver rolling forecasts with natural-language narrative, refreshed continuously.',
    roster: [
      { id: 'orch', name: 'Orchestrator', phase: 'Control', role: 'Orchestrates the forecast cycle, manages model lineage, and tracks override decisions.', tools: ['Workflow', 'Lineage DB'], color: '#8A3FFC', simAction: 'initializing forecast cycle...' },
      { id: 'actuals', name: 'Actuals Loader', phase: 'Ingest', role: 'Pulls closed-month actuals from GL and consolidation systems.', tools: ['SAP', 'OneStream'], color: '#0F62FE', simAction: 'loading March actuals...' },
      { id: 'driver', name: 'Driver Harvester', phase: 'Ingest', role: 'Aggregates operational drivers (volume, price, mix, headcount, utilization).', tools: ['Data Lake'], color: '#0F62FE', simAction: 'harvesting 42 drivers...' },
      { id: 'macro', name: 'Macro Signal Agent', phase: 'Ingest', role: 'Monitors FX, commodities, rates, and category indices; flags regime changes.', tools: ['Market APIs'], color: '#0F62FE', simAction: 'ingesting market signals...' },
      { id: 'filter', name: 'Materiality Filter', phase: 'Model', role: 'Prioritizes top-20 EBITDA drivers for deep modeling.', tools: ['Planning Cube'], color: '#8A3FFC', simAction: 'selecting top-20 material drivers...' },
      { id: 'ensemble', name: 'ML Ensemble', phase: 'Model', role: 'Blends XGBoost, Prophet, and LLM judgment per driver with confidence bands.', tools: ['ML Platform'], color: '#8A3FFC', simAction: 'running ensemble across 20 drivers...' },
      { id: 'explain', name: 'Variance Explainer', phase: 'Narrate', role: 'Writes plain-English narrative for every material variance with driver attribution.', tools: ['LLM'], color: '#00875a', simAction: 'generating variance narratives...' },
      { id: 'health', name: 'Model Health Agent', phase: 'Narrate', role: 'Monitors model drift and flags when retraining is needed.', tools: ['MLflow'], color: '#b45309', simAction: 'checking model drift...' },
      { id: 'publish', name: 'Publisher', phase: 'Publish', role: 'Distributes forecast, commentary, and charts to CFO pack, BI, and partners.', tools: ['BI', 'Teams'], color: '#8A3FFC', simAction: 'publishing to CFO pack & dashboards...' }
    ],
    edges: [
      ['orch', 'actuals'],
      ['orch', 'driver'],
      ['orch', 'macro'],
      ['actuals', 'filter'],
      ['driver', 'filter'],
      ['macro', 'filter'],
      ['filter', 'ensemble'],
      ['ensemble', 'explain'],
      ['ensemble', 'health'],
      ['explain', 'publish'],
      ['health', 'publish']
    ]
  }
};
