"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface TimeSlot {
  id: string
  time: string
  available: boolean
}

interface Doctor {
  id: string
  name: string
  specialty: string
  consultationFee: number
  image: string
}

interface Hospital {
  id: string
  name: string
}

// Generate mock time slots for the next 7 days
const generateTimeSlots = (): { date: string; slots: TimeSlot[] }[] => {
  const days = []
  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]

  for (let i = 0; i < 7; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)
    const dateString = date.toISOString().split("T")[0]

    const slots = timeSlots.map((time, index) => ({
      id: `${dateString}-${index}`,
      time,
      available: Math.random() > 0.3, // 70% of slots are available
    }))

    days.push({
      date: dateString,
      slots,
    })
  }

  return days
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) {
    return "Today"
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow"
  } else {
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  }
}

export function AppointmentBooking({ doctor, hospital }: { doctor: Doctor; hospital: Hospital }) {
  const [availableSlots] = useState(generateTimeSlots())
  const [selectedDate, setSelectedDate] = useState<string>(availableSlots[0].date)
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [isBooked, setIsBooked] = useState(false)

  const handleBooking = () => {
    if (selectedSlot) {
      setIsBooked(true)
    }
  }

  if (isBooked && selectedSlot) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <CardTitle className="text-2xl text-balance">Appointment Confirmed!</CardTitle>
          <CardDescription>Your appointment has been successfully booked</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-center gap-4 border-b pb-4">
              <img
                src={doctor.image || "/placeholder.svg"}
                alt={doctor.name}
                className="h-16 w-16 rounded-lg border bg-muted object-cover"
              />
              <div>
                <h4 className="font-semibold text-foreground">{doctor.name}</h4>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
            </div>
            <div className="space-y-3 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Hospital</span>
                <span className="font-medium text-foreground">{hospital.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Date</span>
                <span className="font-medium text-foreground">{formatDate(selectedDate)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Time</span>
                <span className="font-medium text-foreground">{selectedSlot.time}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-3">
                <span className="text-sm text-muted-foreground">Consultation Fee</span>
                <span className="text-lg font-semibold text-foreground">${doctor.consultationFee}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsBooked(false)} variant="outline" className="flex-1">
              Book Another
            </Button>
            <Button onClick={() => window.location.reload()} className="flex-1">
              Go to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const currentDateSlots = availableSlots.find((day) => day.date === selectedDate)?.slots || []

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <img
              src={doctor.image || "/placeholder.svg"}
              alt={doctor.name}
              className="h-20 w-20 rounded-lg border bg-muted object-cover"
            />
            <div>
              <CardTitle className="text-balance">{doctor.name}</CardTitle>
              <CardDescription>{doctor.specialty}</CardDescription>
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="secondary">{hospital.name}</Badge>
                <span className="text-sm font-semibold text-foreground">${doctor.consultationFee}</span>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Select Date</CardTitle>
          <CardDescription>Choose a date for your appointment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {availableSlots.map((day) => {
              const isSelected = day.date === selectedDate
              const availableCount = day.slots.filter((slot) => slot.available).length

              return (
                <button
                  key={day.date}
                  onClick={() => {
                    setSelectedDate(day.date)
                    setSelectedSlot(null)
                  }}
                  className={`flex min-w-[120px] flex-col items-center rounded-lg border p-3 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  <span className="text-sm font-medium">{formatDate(day.date)}</span>
                  <span className="mt-1 text-xs text-muted-foreground">{availableCount} slots</span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Time Slots</CardTitle>
          <CardDescription>Select a convenient time for your appointment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {currentDateSlots.map((slot) => {
              const isSelected = selectedSlot?.id === slot.id

              return (
                <button
                  key={slot.id}
                  onClick={() => slot.available && setSelectedSlot(slot)}
                  disabled={!slot.available}
                  className={`rounded-lg border p-3 text-center transition-all ${
                    !slot.available
                      ? "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-50"
                      : isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  <span className="text-sm font-medium">{slot.time}</span>
                </button>
              )
            })}
          </div>

          {selectedSlot && (
            <div className="mt-6 flex items-center justify-between rounded-lg border bg-muted/30 p-4">
              <div>
                <p className="text-sm text-muted-foreground">Selected Time</p>
                <p className="font-semibold text-foreground">
                  {formatDate(selectedDate)} at {selectedSlot.time}
                </p>
              </div>
              <Button onClick={handleBooking} size="lg">
                Confirm Booking
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
