import { Package } from 'lucide-react'

interface StatsProps {
  stats: {
    label: string
    value: number
    color: string
  }[]
}

export const OrdersStats = ({ stats }: StatsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">{stat.label}</p>
              <p className="text-3xl font-bold text-neutral-900 mt-1">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
              <Package className="w-6 h-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
