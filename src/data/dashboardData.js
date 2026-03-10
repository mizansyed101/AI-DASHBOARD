export const mockDashboardData = {
    meta: {
        title: "Q3 2026 Core Operations Analysis",
        documentType: "Financial Report",
        industry: "finance",
        audience: "executives",
        date: "October 14, 2026",
        source: "Uploaded Document",
        overallScore: {
            value: 7.8,
            rationale: "Strong top-line revenue growth masked by underlying operational inefficiencies and rising customer acquisition costs in the APAC region."
        },
        sentiment: "defensive",
        tldr: "While Q3 achieved record high revenue ($14.2M), it was driven entirely by price hikes rather than organic volume growth. Margins are contracting.",
        keyQuote: {
            text: "We expect these temporary headwinds to normalize by mid-next year, assuming macro stabilization.",
            location: "Page 14, Forward Guidance"
        }
    },
    kpis: [
        {
            id: "k1",
            label: "Gross Revenue",
            value: "$14.2",
            unit: "M",
            delta: "+12.4%",
            deltaDirection: "up",
            tooltip: { content: "Total recognized revenue excluding deferred contracts.", whyItMatters: "Indicates top-line health.", source: "Page 3", confidence: "High" }
        },
        {
            id: "k2",
            label: "Operating Margin",
            value: "18.4",
            unit: "%",
            delta: "-3.2%",
            deltaDirection: "down",
            tooltip: { content: "Operating income divided by net sales.", whyItMatters: "Core indicator of operational efficiency.", source: "Page 4", confidence: "High" }
        },
        {
            id: "k3",
            label: "Customer CAC",
            value: "$845",
            unit: "",
            delta: "+24.1%",
            deltaDirection: "down",
            tooltip: { content: "Fully loaded customer acquisition cost.", whyItMatters: "Spiking CAC threatens long-term unit economics.", source: "Page 11, Footnote 3", confidence: "Medium" }
        }
    ],
    insights: [
        {
            id: "i1",
            title: "Growth is purely price-driven",
            body: "The 12.4% revenue increase correlates exactly with the Q2 pricing restructure. Actual transaction volume declined 2.1% year-over-year.",
            importance: "critical",
            confidence: "High",
            source: "Pages 3-5"
        },
        {
            id: "i2",
            title: "Unaccounted APAC drag",
            body: "Expansion into the APAC region consumed 40% of the quarter's marketing budget but yielded only 8% of new enterprise logos.",
            importance: "high",
            confidence: "Medium",
            source: "Page 11 (Buried)"
        }
    ],
    charts: [
        {
            id: "c1",
            type: "TrendLine",
            title: "Revenue vs Cost Trajectory (TTM)",
            xKey: "month",
            data: [
                { month: "Jan", revenue: 11200, costs: 8000 },
                { month: "Feb", revenue: 11400, costs: 8100 },
                { month: "Mar", revenue: 12000, costs: 8500 },
                { month: "Apr", revenue: 11900, costs: 8700 },
                { month: "May", revenue: 12500, costs: 9200 },
                { month: "Jun", revenue: 13000, costs: 10100 },
                { month: "Jul", revenue: 13800, costs: 11200 },
                { month: "Aug", revenue: 14000, costs: 11900 },
                { month: "Sep", revenue: 14200, costs: 12600 }
            ],
            lines: [
                { key: "revenue", name: "Revenue ($)", color: "var(--semantic-neutral)" },
                { key: "costs", name: "Operating Costs ($)", color: "var(--semantic-negative)" }
            ],
            sourceNote: "Aggregated from Q1-Q3 financial appendices."
        },
        {
            id: "c2",
            type: "BarComparison",
            layout: "horizontal",
            title: "Regional Performance Breakdown",
            xKey: "region",
            data: [
                { region: "North America", target: 5000, actual: 5400 },
                { region: "EMEA", target: 3500, actual: 3200 },
                { region: "APAC", target: 2000, actual: 800 },
                { region: "LATAM", target: 1000, actual: 1100 }
            ],
            bars: [
                { key: "target", name: "Target", color: "var(--bg-elevated)" },
                { key: "actual", name: "Actual", color: "var(--accent-primary)" }
            ],
            sourceNote: "Page 8: Global Operations Matrix."
        }
    ],
    hiddenSignals: [
        {
            id: "h1",
            type: "contradiction",
            title: "EVP departures missing from narrative",
            body: "The opening letter praises 'steady leadership,' yet the regulatory filings appended list three executive departures in August.",
            severity: "high"
        },
        {
            id: "h2",
            type: "language",
            title: "Hedging around Q4 guidance",
            body: "Unusually frequent use of qualifiers: 'assuming', 'potentially', 'if conditions permit' when discussing Q4 targets.",
            severity: "medium"
        }
    ],
    verdict: {
        recommendation: "neutral",
        summary: "The business is fundamentally sound but running hot. The current strategy of masking volume declines with price hikes is unsustainable beyond another 1-2 quarters.",
        topReasons: ["Record top-line revenue", "Strong NA and LATAM performance"],
        topConcerns: ["Spiking customer acquisition costs", "Failed APAC ROI", "Executive turnover"],
        conditions: ["Immediate audit of APAC marketing spend", "Freeze on further price increases until Q2 2027"]
    }
};
