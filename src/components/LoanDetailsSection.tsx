import type React from "react"
import { Edit } from "lucide-react"

interface LoanDetailsSectionProps {
  title: string
  children: React.ReactNode
  onEdit?: () => void
}

export default function LoanDetailsSection({ title, children, onEdit }: LoanDetailsSectionProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm mb-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-gray-900">{title}</h2>
        {onEdit && (
          <button
            onClick={onEdit}
            className="inline-flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors cursor-pointer"
          >
            <Edit className="w-4 h-4" />
            Edit Details
          </button>
        )}
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}
