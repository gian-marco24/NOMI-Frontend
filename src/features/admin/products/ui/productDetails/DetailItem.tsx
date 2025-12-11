export const DetailItem = ({ icon: Icon, iconBg, iconColor, label, value }: {
  icon: React.ComponentType<{ className?: string }>
  iconBg: string
  iconColor: string
  label: string
  value: string | number
}) => (
  <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
    <div className={`w-10 h-10 ${iconBg} ${iconColor} rounded-lg flex items-center justify-center shrink-0`}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="text-lg font-semibold text-neutral-900">{value}</p>
    </div>
  </div>
)