"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export default function SignUpForm() {
  const { toast } = useToast()
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "john.doe@example.com",
    password: "SecurePass123!",
    confirmPassword: "SecurePass123!",
    cardNumber: "4532 1234 5678 9010",
    cardExpiry: "12/25",
    cardCVV: "123",
    addressLine1: "123 Main Street",
    addressLine2: "Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "United States",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Mark user as signed in
    localStorage.setItem("signedIn", "true")
    toast({
      title: "Account created",
      description: "Your account has been successfully created. Enjoy the 50% off your first meal!",
    })
    // Redirect to home page after a short delay
    setTimeout(() => {
      router.push("/")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black">
        <div className="mx-auto max-w-2xl px-8 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
            <Image 
              src="/logo.png" 
              alt="The Corner Bistro Logo" 
              width={40} 
              height={40}
              className="object-contain"
            />
            <h1 className="text-3xl font-bold text-white">The Corner Bistro</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-2xl px-8 py-12">
        <div className="bg-card rounded border border-border p-10">
          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-primary mb-3">Join The Corner Bistro</h2>
            <p className="text-foreground text-base">
              Sign up to unlock exclusive member benefits and 50% off your first meal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Section */}
            <div>
              <label className="block text-base font-bold text-primary mb-2">Email Address</label>
              <Input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
              />
            </div>

            {/* Password Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-bold text-primary mb-2">Password</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-primary mb-2">Confirm Password</label>
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border my-6" />
            <h3 className="text-xl font-bold text-primary">Payment Information</h3>

            {/* Credit Card Section */}
            <div>
              <label className="block text-base font-bold text-primary mb-2">Card Number</label>
              <Input
                type="text"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={formData.cardNumber}
                onChange={handleChange}
                maxLength={19}
                className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-bold text-primary mb-2">Expiry Date</label>
                <Input
                  type="text"
                  name="cardExpiry"
                  placeholder="MM/YY"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  maxLength={5}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-primary mb-2">CVV</label>
                <Input
                  type="text"
                  name="cardCVV"
                  placeholder="123"
                  value={formData.cardCVV}
                  onChange={handleChange}
                  maxLength={4}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border my-6" />
            <h3 className="text-xl font-bold text-primary">Billing Address</h3>

            {/* Address Section */}
            <div>
              <label className="block text-base font-bold text-primary mb-2">Street Address</label>
              <Input
                type="text"
                name="addressLine1"
                placeholder="123 Main Street"
                value={formData.addressLine1}
                onChange={handleChange}
                className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
              />
            </div>

            <div>
              <label className="block text-base font-bold text-primary mb-2">Apartment, suite, etc. (optional)</label>
              <Input
                type="text"
                name="addressLine2"
                placeholder="Apartment or suite"
                value={formData.addressLine2}
                onChange={handleChange}
                className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-bold text-primary mb-2">City</label>
                <Input
                  type="text"
                  name="city"
                  placeholder="New York"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-primary mb-2">State / Province</label>
                <Input
                  type="text"
                  name="state"
                  placeholder="NY"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-bold text-primary mb-2">ZIP / Postal Code</label>
                <Input
                  type="text"
                  name="zipCode"
                  placeholder="10001"
                  value={formData.zipCode}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-primary mb-2">Country</label>
                <Input
                  type="text"
                  name="country"
                  placeholder="United States"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full border border-border rounded px-4 py-3 text-base bg-white text-foreground"
                />
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3 mt-6">
              <input
                type="checkbox"
                id="terms"
                defaultChecked
                className="mt-1 w-5 h-5 border border-border rounded cursor-pointer"
              />
              <label htmlFor="terms" className="text-base text-foreground leading-relaxed">
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <Link href="/" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border border-border text-primary hover:bg-border bg-white text-base font-semibold py-3 h-auto"
                >
                  Back to Menu
                </Button>
              </Link>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-accent text-white font-semibold py-3 h-auto text-base"
              >
                Create Account
              </Button>
            </div>

            {/* Login Link */}
            <p className="text-center text-base text-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:text-accent font-bold">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  )
}
