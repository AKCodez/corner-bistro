"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const menuItems = [
  { name: "Garlic Bread", description: "Toasted bread with garlic and herbs", price: "5" },
  { name: "Bruschetta", description: "Crispy bread with tomatoes and basil", price: "7" },
  { name: "Mozzarella Sticks", description: "Fried mozzarella served with marinara sauce", price: "8" },
  { name: "Shrimp Cocktail", description: "Chilled shrimp with cocktail sauce", price: "12" },
  { name: "House Salad", description: "Mixed greens with vinaigrette dressing", price: "10" },
  { name: "Caesar Salad", description: "Romaine lettuce with Caesar dressing and croutons", price: "12" },
  { name: "Grilled Chicken Breast", description: "Tender grilled chicken with seasonal vegetables", price: "22" },
  { name: "Pan-Seared Salmon", description: "Fresh salmon fillet with lemon butter sauce", price: "26" },
  { name: "Ribeye Steak", description: "Premium cut ribeye with mashed potatoes and gravy", price: "32" },
  { name: "Pasta Carbonara", description: "Classic creamy pasta with bacon and parmesan", price: "18" },
  { name: "Seafood Risotto", description: "Creamy arborio rice with shrimp and scallops", price: "24" },
  { name: "Herb Roasted Turkey", description: "Traditional herb-roasted turkey breast with stuffing", price: "21" },
  { name: "Beef Meatballs", description: "Homemade meatballs in rich tomato sauce", price: "16" },
  { name: "Chicken Parmesan", description: "Breaded chicken with marinara and melted cheese", price: "20" },
  { name: "Grilled Vegetables", description: "Seasonal vegetables grilled to perfection", price: "14" },
  { name: "Chocolate Cake", description: "Rich chocolate cake with frosting", price: "7" },
  { name: "Apple Pie", description: "Warm apple pie served with vanilla ice cream", price: "6" },
  { name: "Cheesecake", description: "New York style cheesecake with berry topping", price: "8" },
  { name: "Tiramisu", description: "Classic Italian dessert with layers of cream and cocoa", price: "7" },
  { name: "Ice Cream", description: "Choice of vanilla, chocolate, or strawberry", price: "5" },
]

export default function MenuPage() {
  const [isSignedIn, setIsSignedIn] = useState(false)

  useEffect(() => {
    // Check if user is signed in
    if (typeof window !== "undefined") {
      const signedIn = localStorage.getItem("signedIn") === "true"
      setIsSignedIn(signedIn)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="border-b border-gray-800 bg-black">
        <div className="mx-auto max-w-5xl px-8 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
            <Image 
              src="/logo.png" 
              alt="The Corner Bistro Logo" 
              width={50} 
              height={50}
              className="object-contain"
            />
            <h1 className="text-4xl font-bold text-white">The Corner Bistro</h1>
          </Link>
          <nav className="flex items-center gap-8">
            <span className="text-base text-gray-300 font-medium">Est. 1987</span>
            {!isSignedIn && (
              <Link href="/signup" className="text-base font-semibold text-white hover:text-gray-300 transition">
                Sign Up
              </Link>
            )}
          </nav>
        </div>
      </header>

      {!isSignedIn && (
        <Link href="/signup">
          <div className="relative bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white py-5 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden group">
            {/* Decorative overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-950/20 via-transparent to-rose-950/20"></div>
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="relative mx-auto max-w-5xl px-8">
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl animate-bounce" style={{ animationDelay: '0s' }}>🎉</span>
                <div className="text-center">
                  <h2 className="text-2xl font-bold tracking-tight">Sign Up Now to Get <span className="text-yellow-300 font-extrabold">50% off</span> your first meal!</h2>
                  <p className="text-sm text-rose-100 mt-1 font-medium">Limited time offer • Join The Corner Bistro today</p>
                </div>
                <span className="text-3xl animate-bounce" style={{ animationDelay: '0.3s' }}>✨</span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Menu Content */}
      <main className="mx-auto max-w-5xl px-8 py-12">
        {/* Appetizers */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-primary mb-8 pb-3 border-b-2 border-border">Appetizers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.slice(0, 5).map((item, idx) => (
              <MenuItem key={idx} {...item} />
            ))}
          </div>
        </section>

        {/* Main Courses */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-primary mb-8 pb-3 border-b-2 border-border">Main Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.slice(5, 15).map((item, idx) => (
              <MenuItem key={idx} {...item} />
            ))}
          </div>
        </section>

        {/* Desserts */}
        <section className="mb-14">
          <h2 className="text-3xl font-bold text-primary mb-8 pb-3 border-b-2 border-border">Desserts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.slice(15).map((item, idx) => (
              <MenuItem key={idx} {...item} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 p-8 bg-card rounded border border-border">
          <h3 className="text-2xl font-bold text-primary mb-3">Ready to Join?</h3>
          <p className="text-foreground mb-6 text-base">Create an account today and receive 50% off your first meal</p>
          <Link href="/signup">
            <Button className="bg-primary hover:bg-accent text-white font-semibold px-8 py-2 h-auto text-base">
              Sign Up Now
            </Button>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16 py-6">
        <div className="mx-auto max-w-5xl px-8 text-center text-sm text-foreground">
          <p className="text-base">The Corner Bistro • 123 Main Street • New York, NY 10001</p>
          <p className="mt-2 text-base">(212) 555-0123 • Open Daily 11am - 10pm</p>
        </div>
      </footer>
    </div>
  )
}

function MenuItem({ name, description, price }: { name: string; description: string; price: string }) {
  return (
    <div className="pb-4 border-b border-border">
      <div className="flex justify-between items-start gap-4 mb-2">
        <h3 className="text-lg font-bold text-primary">{name}</h3>
        <span className="text-lg font-bold text-primary whitespace-nowrap">${price}</span>
      </div>
      <p className="text-base text-foreground">{description}</p>
    </div>
  )
}
