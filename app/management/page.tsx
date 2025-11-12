"use client"

import Navbar from "@/components/navbar"
import Link from "next/link"
import { useState } from "react"

export default function Management() {
  const [isClicked, setIsClicked] = useState(false)

  const handleInventoryClick = () => {
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 300)
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow flex items-center justify-center pt-16 px-6 py-12">
        <Link href="/management/inventory">
          <button
            onClick={handleInventoryClick}
            className={`px-8 py-4 bg-accent hover:bg-yellow-600 text-primary font-bold text-lg rounded-lg transition-all duration-300 ${
              isClicked ? "animate-button-click" : ""
            }`}
          >
            Inventory
          </button>
        </Link>
      </main>
    </div>
  )
}
