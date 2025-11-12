"use client"

import Navbar from "@/components/navbar"
import { useState, useMemo } from "react"
import AddItemInventoryModal from "@/components/add-item-inventory-modal"
import ItemInventoryViewModal from "@/components/item-inventory-view-modal"
import ConfirmationModal from "@/components/confirmation-modal"

interface InventoryItem {
  id: string
  trackingNo: string
  description: string
  price: number
  date: string
  quantity: number
  category: string
  lowStockThreshold: number
}

type SortKey = "trackingNo" | "price" | "quantity" | "date"

export default function Inventory() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState<() => void>(() => {})
  const [confirmMessage, setConfirmMessage] = useState("")
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortKey, setSortKey] = useState<SortKey | null>(null)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  const [items, setItems] = useState<InventoryItem[]>([
    {
      id: "1",
      trackingNo: "PR-001",
      description: "Laptop",
      price: 1200,
      date: "2024-01-15",
      quantity: 5,
      category: "Electronics",
      lowStockThreshold: 10,
    },
    {
      id: "2",
      trackingNo: "OR-001",
      description: "Office Chair",
      price: 350,
      date: "2024-01-10",
      quantity: 12,
      category: "Furniture",
      lowStockThreshold: 5,
    },
  ])

  const getStockStatus = (quantity: number, threshold: number) => {
    if (quantity < threshold) return { status: "Low Stock", color: "text-red-500" }
    if (quantity < threshold * 1.5) return { status: "Good Stock", color: "text-yellow-400" }
    return { status: "High Stock", color: "text-green-500" }
  }

  const filteredAndSortedItems = useMemo(() => {
    const filtered = items.filter(
      (item) =>
        item.trackingNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    if (sortKey) {
      filtered.sort((a, b) => {
        let aValue = a[sortKey]
        let bValue = b[sortKey]

        if (typeof aValue === "string") {
          aValue = aValue.toLowerCase()
          bValue = (bValue as string).toLowerCase()
        }

        if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
        if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
        return 0
      })
    }

    return filtered
  }, [items, searchQuery, sortKey, sortOrder])

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("asc")
    }
  }

  const showConfirmation = (message: string, onConfirm: () => void) => {
    setConfirmMessage(message)
    setConfirmAction(() => onConfirm)
    setIsConfirmOpen(true)
  }

  const handleAddItem = (newItem: Omit<InventoryItem, "id">) => {
    if (editingItem) {
      setItems(items.map((item) => (item.id === editingItem.id ? { ...newItem, id: editingItem.id } : item)))
      setEditingItem(null)
      setIsModalOpen(false)
      setSelectedItem(null)
    } else {
      const item: InventoryItem = {
        ...newItem,
        id: Date.now().toString(),
      }
      setItems([...items, item])
      setIsModalOpen(false)
    }
  }

  const handleViewItem = (item: InventoryItem) => {
    setSelectedItem(item)
    setIsViewModalOpen(true)
  }

  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleDeleteItem = (id: string) => {
    showConfirmation("Are you sure you want to delete this item?", () => {
      setItems(items.filter((item) => item.id !== id))
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 py-8">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 px-2">
            <h1 className="text-4xl font-bold text-accent">Inventory Management</h1>
            <button
              onClick={() => {
                setEditingItem(null)
                setIsModalOpen(true)
              }}
              className="px-6 py-3 bg-accent hover:bg-yellow-600 text-primary font-bold rounded-lg transition-all duration-300"
            >
              + Add Item
            </button>
          </div>

          <div className="mb-6 px-2">
            <input
              type="text"
              placeholder="Search by tracking no, description, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-primary text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="overflow-x-auto bg-card rounded-lg border border-border">
            <table className="w-full text-foreground">
              <thead className="bg-primary border-b border-border">
                <tr>
                  <th
                    onClick={() => handleSort("trackingNo")}
                    className="px-6 py-4 text-left font-bold text-accent cursor-pointer hover:bg-secondary transition-colors"
                  >
                    Tracking No {sortKey === "trackingNo" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-accent">Description</th>
                  <th
                    onClick={() => handleSort("price")}
                    className="px-6 py-4 text-left font-bold text-accent cursor-pointer hover:bg-secondary transition-colors"
                  >
                    Price {sortKey === "price" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th
                    onClick={() => handleSort("quantity")}
                    className="px-6 py-4 text-left font-bold text-accent cursor-pointer hover:bg-secondary transition-colors"
                  >
                    Quantity {sortKey === "quantity" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-accent">Category</th>
                  <th
                    onClick={() => handleSort("date")}
                    className="px-6 py-4 text-left font-bold text-accent cursor-pointer hover:bg-secondary transition-colors"
                  >
                    Date {sortKey === "date" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-accent">Status</th>
                  <th className="px-6 py-4 text-left font-bold text-accent">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedItems.map((item) => {
                  const { status, color } = getStockStatus(item.quantity, item.lowStockThreshold)
                  return (
                    <tr key={item.id} className="border-b border-border hover:bg-secondary transition-colors">
                      <td className="px-6 py-4">{item.trackingNo}</td>
                      <td className="px-6 py-4">{item.description}</td>
                      <td className="px-6 py-4">${item.price.toFixed(2)}</td>
                      <td className="px-6 py-4">{item.quantity}</td>
                      <td className="px-6 py-4">{item.category}</td>
                      <td className="px-6 py-4">{item.date}</td>
                      <td className={`px-6 py-4 font-semibold ${color}`}>{status}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewItem(item)}
                            title="View"
                            className="p-2 text-accent hover:bg-secondary rounded transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleEditItem(item)}
                            title="Edit"
                            className="p-2 text-yellow-400 hover:bg-secondary rounded transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            title="Delete"
                            className="p-2 text-red-500 hover:bg-secondary rounded transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <AddItemInventoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingItem(null)
        }}
        onAddItem={handleAddItem}
        editingItem={editingItem}
      />
      <ItemInventoryViewModal isOpen={isViewModalOpen} item={selectedItem} onClose={() => setIsViewModalOpen(false)} />
      <ConfirmationModal
        isOpen={isConfirmOpen}
        message={confirmMessage}
        onConfirm={() => {
          confirmAction()
          setIsConfirmOpen(false)
        }}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  )
}
