"use client"

interface ConfirmationModalProps {
  isOpen: boolean
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmationModal({ isOpen, message, onConfirm, onCancel }: ConfirmationModalProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-40" onClick={onCancel}></div>
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
        <div className="bg-card rounded-lg p-8 w-full max-w-sm border border-border shadow-lg">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-yellow-500/20">
              <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4v2m0-12a9 9 0 110 18 9 9 0 010-18z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-foreground">Confirm Action</h3>
              <p className="mt-2 text-sm text-muted-foreground">{message}</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3 justify-end">
            <button
              onClick={onCancel}
              className="px-4 py-2 bg-secondary hover:bg-muted text-foreground font-medium rounded-lg transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-accent hover:bg-yellow-600 text-primary font-medium rounded-lg transition-all duration-300"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
