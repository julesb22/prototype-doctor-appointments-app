"use client"

import { useState } from "react"
import { Sparkles, Search } from "lucide-react"
import { HospitalList } from "@/components/hospital-list"
import { SettingsDialog } from "@/components/settings-dialog"
import { Input } from "@/components/ui/input"

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [specialtySearch, setSpecialtySearch] = useState("")

  return (
    <div className="min-h-screen bg-background">
      {/* BLACKFRIDAY Banner */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-3 px-4 text-center relative overflow-hidden">
        <div className="container mx-auto flex items-center justify-center gap-3 flex-wrap">
          <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
          <span className="text-xl font-bold tracking-wider uppercase">BLACKFRIDAY</span>
          <span className="text-base font-bold bg-red-600 px-4 py-1.5 rounded-md shadow-lg animate-pulse">-50%</span>
          <span className="text-sm font-medium">sur toutes les consultations</span>
        </div>
      </div>
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg className="h-6 w-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h1 className="text-xl font-semibold text-foreground">HealthCare</h1>
          </div>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border bg-background hover:bg-accent"
          >
            <svg className="h-5 w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-balance text-3xl font-bold text-foreground">Find Your Hospital</h2>
          <p className="mt-2 text-pretty text-muted-foreground">
            Select a hospital to view available doctors and book your appointment
          </p>
          <div className="mt-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by specialty (e.g., Cardiology, Neurology...)"
                value={specialtySearch}
                onChange={(e) => setSpecialtySearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
        <HospitalList specialtyFilter={specialtySearch} />
      </main>
      <SettingsDialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </div>
  )
}
