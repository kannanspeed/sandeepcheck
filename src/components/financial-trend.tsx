import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { FinanceTrend } from "@/lib/types"

interface FinancialTrendProps {
  trend: FinanceTrend
  period: string
}

export function FinancialTrend({ trend, period }: FinancialTrendProps) {
  const isPositive = trend.trend_percentage > 0
  // const isNeutral = trend.trend_percentage === 0 // Unused variable removed
  const isNegative = trend.trend_percentage < 0

  const getTrendIcon = () => {
    if (isPositive) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (isNegative) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getTrendColor = () => {
    if (isPositive) return 'text-green-600'
    if (isNegative) return 'text-red-600'
    return 'text-muted-foreground'
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {period} Trend
        </CardTitle>
        {getTrendIcon()}
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Current Period</span>
            <span className="font-medium">{formatCurrency(trend.current_period)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Previous Period</span>
            <span className="font-medium">{formatCurrency(trend.previous_period)}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t">
            <span className="text-sm font-medium">Change</span>
            <span className={`font-bold ${getTrendColor()}`}>
              {isPositive ? '+' : ''}{trend.trend_percentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
