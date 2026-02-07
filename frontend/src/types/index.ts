// Cost Data Types
export interface CostDataPoint {
    date: string;
    cost: number;
    service?: string;
    region?: string;
}

export interface ServiceCost {
    service: string;
    cost: number;
    percentage: number;
    change: number;
    color: string;
}

export interface RegionalCost {
    region: string;
    cost: number;
    percentage: number;
}

export interface BudgetInfo {
    name: string;
    limit: number;
    actual: number;
    forecasted: number;
    utilizationPercentage: number;
    status: 'healthy' | 'warning' | 'critical';
}

export interface Anomaly {
    id: string;
    date: string;
    service: string;
    expectedCost: number;
    actualCost: number;
    deviation: number;
    severity: 'low' | 'medium' | 'high';
    description: string;
}

export interface OptimizationRecommendation {
    id: string;
    title: string;
    description: string;
    potentialSavings: number;
    category: 'rightsizing' | 'reserved' | 'spot' | 'unused' | 'scheduling';
    priority: 'low' | 'medium' | 'high';
    affectedResources: number;
}

export interface CostSummary {
    currentMonthSpend: number;
    previousMonthSpend: number;
    monthOverMonthChange: number;
    forecastedMonthEnd: number;
    budgetUtilization: number;
    dailyAverage: number;
    yearToDate: number;
    remainingBudget: number;
}

export interface CostData {
    summary: CostSummary;
    dailyCosts: CostDataPoint[];
    monthlyCosts: CostDataPoint[];
    serviceBreakdown: ServiceCost[];
    regionalBreakdown: RegionalCost[];
    budgets: BudgetInfo[];
    anomalies: Anomaly[];
    recommendations: OptimizationRecommendation[];
    lastUpdated: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    timestamp: string;
}

// UI Types
export type TabId = 'overview' | 'trends' | 'services' | 'optimization' | 'anomalies' | 'budgets';

export interface TabConfig {
    id: TabId;
    label: string;
    icon: string;
}

export type ThemeMode = 'light' | 'dark';

export interface AppState {
    theme: ThemeMode;
    activeTab: TabId;
    isRefreshing: boolean;
    lastRefresh: Date | null;
    isShortcutModalOpen: boolean;
}
