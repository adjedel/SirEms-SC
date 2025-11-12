"use client"

interface InventoryItem {
  id: string
  trackingNo: string
  description: string
  price: number
  date: string
  quantity: number
  category: string
}

interface ItemInventoryViewModalProps {
  isOpen: boolean
  item: InventoryItem | null
  onClose: () => void
}

export default function ItemInventoryViewModal({ isOpen, item, onClose }: ItemInventoryViewModalProps) {
  if (!isOpen || !item) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-40" onClick={onClose}></div>
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
        <div className="bg-card rounded-lg p-8 w-full max-w-md border border-border">
          <h2 className="text-2xl font-bold text-accent mb-6">Item Details</h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Tracking No</label>
              <p className="text-foreground text-lg">{item.trackingNo}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <p className="text-foreground">{item.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Price</label>
                <p className="text-foreground text-lg font-semibold">${item.price.toFixed(2)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Quantity</label>
                <p className="text-foreground text-lg font-semibold">{item.quantity}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Category</label>
                <p className="text-foreground">{item.category}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Date</label>
                <p className="text-foreground">{item.date}</p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-8 px-4 py-2 bg-accent hover:bg-yellow-600 text-primary font-bold rounded-lg transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>
    </>
  )
}
