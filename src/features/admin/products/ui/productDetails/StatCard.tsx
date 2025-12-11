export const StatCard = ({ label, value, icon: Icon, iconBg, iconColor }: {
  label: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  iconBg: string
  iconColor: string
}) => (
  <div className="bg-white rounded-xl shadow-lg p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-neutral-500 mb-1">{label}</p>
        <p className="text-3xl font-bold text-neutral-900">{value}</p>
      </div>
      <div className={`w-12 h-12 ${iconBg} ${iconColor} rounded-lg flex items-center justify-center`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </div>
)