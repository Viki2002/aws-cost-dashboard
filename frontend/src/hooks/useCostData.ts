import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { CostData, ApiResponse } from '@/types'
import { useAppStore } from '@/store/appStore'

const MOCK_DATA: CostData = {
    summary: {
        currentMonthSpend: 47832.45,
        previousMonthSpend: 42156.78,
        monthOverMonthChange: 13.47,
        forecastedMonthEnd: 52450.00,
        budgetUtilization: 78.5,
        dailyAverage: 1594.42,
        yearToDate: 389456.23,
        remainingBudget: 12167.55,
    },
    dailyCosts: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(2026, 1, i + 1).toISOString().split('T')[0],
        cost: 1200 + Math.random() * 800 + (i > 20 ? 200 : 0),
    })),
    monthlyCosts: [
        { date: '2025-09', cost: 38456.78 },
        { date: '2025-10', cost: 41234.56 },
        { date: '2025-11', cost: 39876.43 },
        { date: '2025-12', cost: 44521.89 },
        { date: '2026-01', cost: 42156.78 },
        { date: '2026-02', cost: 47832.45 },
    ],
    serviceBreakdown: [
        { service: 'Amazon EC2', cost: 18532.45, percentage: 38.7, change: 12.3, color: '#FF9900' },
        { service: 'Amazon RDS', cost: 8956.78, percentage: 18.7, change: -2.4, color: '#3B82F6' },
        { service: 'Amazon S3', cost: 6234.12, percentage: 13.0, change: 8.7, color: '#22C55E' },
        { service: 'AWS Lambda', cost: 4521.89, percentage: 9.5, change: 24.5, color: '#A855F7' },
        { service: 'Amazon CloudFront', cost: 3456.78, percentage: 7.2, change: -5.2, color: '#EC4899' },
        { service: 'Amazon DynamoDB', cost: 2876.43, percentage: 6.0, change: 15.8, color: '#06B6D4' },
        { service: 'Other Services', cost: 3254.00, percentage: 6.8, change: 3.2, color: '#6366F1' },
    ],
    regionalBreakdown: [
        { region: 'us-east-1', cost: 21456.78, percentage: 44.9 },
        { region: 'us-west-2', cost: 12345.67, percentage: 25.8 },
        { region: 'eu-west-1', cost: 7654.32, percentage: 16.0 },
        { region: 'ap-southeast-1', cost: 4231.56, percentage: 8.8 },
        { region: 'ap-northeast-1', cost: 2144.12, percentage: 4.5 },
    ],
    budgets: [
        {
            name: 'Monthly Total',
            limit: 60000,
            actual: 47832.45,
            forecasted: 52450.00,
            utilizationPercentage: 79.7,
            status: 'healthy',
        },
        {
            name: 'EC2 Compute',
            limit: 20000,
            actual: 18532.45,
            forecasted: 21500.00,
            utilizationPercentage: 92.7,
            status: 'warning',
        },
        {
            name: 'Data Transfer',
            limit: 5000,
            actual: 5234.56,
            forecasted: 6100.00,
            utilizationPercentage: 104.7,
            status: 'critical',
        },
        {
            name: 'Storage',
            limit: 10000,
            actual: 6234.12,
            forecasted: 7200.00,
            utilizationPercentage: 62.3,
            status: 'healthy',
        },
    ],
    anomalies: [
        {
            id: 'anom-001',
            date: '2026-02-05',
            service: 'Amazon EC2',
            expectedCost: 580.00,
            actualCost: 892.45,
            deviation: 53.9,
            severity: 'high',
            description: 'Unusual spike in EC2 On-Demand instance hours in us-east-1',
        },
        {
            id: 'anom-002',
            date: '2026-02-03',
            service: 'AWS Lambda',
            expectedCost: 142.00,
            actualCost: 198.76,
            deviation: 40.0,
            severity: 'medium',
            description: 'Increased Lambda invocations detected in production environment',
        },
        {
            id: 'anom-003',
            date: '2026-02-01',
            service: 'Amazon S3',
            expectedCost: 205.00,
            actualCost: 256.34,
            deviation: 25.0,
            severity: 'low',
            description: 'Higher than expected data transfer out from S3 buckets',
        },
    ],
    recommendations: [
        {
            id: 'rec-001',
            title: 'Rightsize EC2 Instances',
            description: 'Downsize 12 underutilized instances from m5.xlarge to m5.large based on 30-day CPU utilization below 20%',
            potentialSavings: 2456.78,
            category: 'rightsizing',
            priority: 'high',
            affectedResources: 12,
        },
        {
            id: 'rec-002',
            title: 'Purchase Reserved Instances',
            description: 'Convert 8 steady-state EC2 instances to 1-year Reserved Instances for 42% savings',
            potentialSavings: 4521.34,
            category: 'reserved',
            priority: 'high',
            affectedResources: 8,
        },
        {
            id: 'rec-003',
            title: 'Use Spot Instances',
            description: 'Migrate dev/test workloads to Spot Instances with 70% average discount',
            potentialSavings: 1876.45,
            category: 'spot',
            priority: 'medium',
            affectedResources: 15,
        },
        {
            id: 'rec-004',
            title: 'Delete Unused EBS Volumes',
            description: 'Remove 23 unattached EBS volumes totaling 2.3 TB of storage',
            potentialSavings: 345.67,
            category: 'unused',
            priority: 'medium',
            affectedResources: 23,
        },
        {
            id: 'rec-005',
            title: 'Schedule Non-Production Resources',
            description: 'Implement automated start/stop schedules for development and staging environments',
            potentialSavings: 1234.56,
            category: 'scheduling',
            priority: 'medium',
            affectedResources: 34,
        },
    ],
    lastUpdated: new Date().toISOString(),
}

async function fetchCostData(): Promise<CostData> {
    try {
        const response = await fetch('/api/cost-data')

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const result: ApiResponse<CostData> = await response.json()

        if (!result.success) {
            throw new Error(result.message || 'Failed to fetch cost data')
        }

        return result.data
    } catch (error) {
        console.warn('Using mock data due to API error:', error)
        // Return mock data for demo purposes
        return {
            ...MOCK_DATA,
            lastUpdated: new Date().toISOString(),
        }
    }
}

export function useCostData() {
    const { setIsRefreshing, setLastRefresh } = useAppStore()

    return useQuery({
        queryKey: ['costData'],
        queryFn: async () => {
            setIsRefreshing(true)
            try {
                const data = await fetchCostData()
                setLastRefresh(new Date())
                return data
            } finally {
                setIsRefreshing(false)
            }
        },
        refetchInterval: 5 * 60 * 1000, // 5 minutes
        staleTime: 4 * 60 * 1000, // 4 minutes
    })
}

export function useRefreshCostData() {
    const queryClient = useQueryClient()
    const { setIsRefreshing, setLastRefresh } = useAppStore()

    return async () => {
        setIsRefreshing(true)
        try {
            await queryClient.invalidateQueries({ queryKey: ['costData'] })
            setLastRefresh(new Date())
        } finally {
            setIsRefreshing(false)
        }
    }
}
