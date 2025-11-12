"use client"

import type React from "react"

import { useState, useEffect } from "react"

interface InventoryItem {
  trackingNo: string
  description: string
  price: number
  date: string
  quantity: number
  category: string
  lowStockThreshold: number
}

interface EditingItem extends InventoryItem {
  id: string
}

interface AddItemInventoryModalProps {
  isOpen: boolean
  onClose: () => void
  onAddItem: (item: InventoryItem) => void
  editingItem?: EditingItem | null
}

export default function AddItemInventoryModal({ isOpen, onClose, onAddItem, editingItem }: AddItemInventoryModalProps) {
  const [formData, setFormData] = useState<InventoryItem>({
    trackingNo: "",
    description: "",
    price: 0,
    date: new Date().toISOString().split("T")[0],
    quantity: 1,
    category: "",
    lowStockThreshold: 5,
  })

  useEffect(() => {
    if (editingItem) {
      setFormData({
        trackingNo: editingItem.trackingNo,
        description: editingItem.description,
        price: editingItem.price,
        date: editingItem.date,
        quantity: editingItem.quantity,
        category: editingItem.category,
        lowStockThreshold: editingItem.lowStockThreshold,
      })
    } else {
      setFormData({
        trackingNo: "",
        description: "",
        price: 0,
        date: new Date().toISOString().split("T")[0],
        quantity: 1,
        category: "",
        lowStockThreshold: 5,
      })
    }
  }, [editingItem, isOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "quantity" || name === "lowStockThreshold" ? Number.parseFloat(value) || 0 : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.trackingNo && formData.description && formData.price > 0 && formData.category) {
      onAddItem(formData)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-40" onClick={onClose}></div>
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
        <div className="bg-card rounded-lg p-8 w-full max-w-md max-h-[90vh] overflow-y-auto border border-border">
          <h2 className="text-2xl font-bold text-accent mb-6">
            {editingItem ? "Edit Inventory Item" : "Add Inventory Item"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tracking No (PR or OR#)</label>
              <input
                type="text"
                name="trackingNo"
                placeholder="e.g., PR-001 or OR-001"
                value={formData.trackingNo}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea
                name="description"
                placeholder="Enter item description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Price</label>
              <input
                type="number"
                name="price"
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Quantity</label>
              <input
                type="number"
                name="quantity"
                placeholder="1"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                min="1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                required
              >
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Supplies">Supplies</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Low Stock Threshold</label>
              <input
                type="number"
                name="lowStockThreshold"
                placeholder="5"
                value={formData.lowStockThreshold}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                min="1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-accent hover:bg-yellow-600 text-primary font-bold rounded-lg transition-all duration-300"
              >
                {editingItem ? "Update Item" : "Add Item"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-secondary hover:bg-muted text-foreground font-bold rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
