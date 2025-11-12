"use client"

import Navbar from "@/components/navbar"
import { useEffect, useState } from "react"

interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  description: string
}

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const demoProducts: Product[] = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      category: "Electronics",
      price: 299.99,
      image: "/wireless-headphones.png",
      description: "High-quality sound with noise cancellation",
    },
    {
      id: 2,
      name: "Ergonomic Office Chair",
      category: "Furniture",
      price: 449.99,
      image: "/ergonomic-office-chair.png",
      description: "Comfortable seating for long work hours",
    },
    {
      id: 3,
      name: "4K Webcam",
      category: "Electronics",
      price: 199.99,
      image: "/4k-webcam.png",
      description: "Crystal clear video for professional meetings",
    },
    {
      id: 4,
      name: "Mechanical Keyboard",
      category: "Electronics",
      price: 179.99,
      image: "/mechanical-keyboard.png",
      description: "Responsive keys for faster typing",
    },
    {
      id: 5,
      name: "Standing Desk Converter",
      category: "Furniture",
      price: 399.99,
      image: "/standing-desk-converter.jpg",
      description: "Adjustable height for healthier working",
    },
    {
      id: 6,
      name: "USB-C Hub",
      category: "Supplies",
      price: 79.99,
      image: "/usb-c-hub.png",
      description: "Multiple ports for maximum connectivity",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <div className="flex items-center justify-center min-h-[50vh] px-4">
          <div className="text-center">
            <h1
              className={`text-6xl md:text-7xl font-bold text-foreground mb-4 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: "0s" }}
            >
              Welcome to Aldamia's
            </h1>
            <p
              className={`text-xl md:text-2xl text-accent mb-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: "0.2s" }}
            >
              Your premium business solutions provider
            </p>
            <div
              className={`inline-block px-8 py-4 border-2 border-accent text-accent font-bold text-lg hover:bg-accent hover:text-primary transition-all duration-300 cursor-pointer ${
                isVisible ? "animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              Explore Now
            </div>
          </div>
        </div>

        {/* Featured Products Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-accent mb-2 text-center">Featured Products</h2>
            <p className="text-center text-foreground mb-12">Discover our premium collection of business essentials</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {demoProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                    isVisible ? "animate-fade-in-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <div className="relative h-64 bg-primary overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                      <span className="text-xs font-semibold text-accent bg-primary px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <p className="text-foreground/80 text-sm mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-accent">${product.price.toFixed(2)}</span>
                      <button className="px-4 py-2 bg-accent hover:bg-yellow-600 text-primary font-bold rounded-lg transition-all duration-300">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-4">500+</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Premium Products</h3>
                <p className="text-foreground/80">Quality items carefully curated for your business</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-4">10K+</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Happy Customers</h3>
                <p className="text-foreground/80">Trusted by businesses worldwide</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-4">24/7</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Customer Support</h3>
                <p className="text-foreground/80">Always here to help you succeed</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
