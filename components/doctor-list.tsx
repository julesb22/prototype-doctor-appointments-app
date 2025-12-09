"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AppointmentBooking } from "@/components/appointment-booking"

interface Doctor {
  id: string
  name: string
  specialty: string
  qualification: string
  experience: number
  rating: number
  consultationFee: number
  image: string
  languages: string[]
  availability: string
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Mitchell",
    specialty: "Cardiology",
    qualification: "MD, FACC",
    experience: 15,
    rating: 4.9,
    consultationFee: 150,
    image: "/female-doctor.png",
    languages: ["English", "Spanish"],
    availability: "Mon, Wed, Fri",
  },
  {
    id: "2",
    name: "Dr. James Rodriguez",
    specialty: "Neurology",
    qualification: "MD, PhD",
    experience: 12,
    rating: 4.7,
    consultationFee: 180,
    image: "/male-doctor.png",
    languages: ["English", "Portuguese"],
    availability: "Tue, Thu, Sat",
  },
  {
    id: "3",
    name: "Dr. Emily Chen",
    specialty: "Orthopedics",
    qualification: "MD, FAAOS",
    experience: 10,
    rating: 4.8,
    consultationFee: 160,
    image: "/asian-female-doctor.jpg",
    languages: ["English", "Mandarin"],
    availability: "Mon, Wed, Fri",
  },
  {
    id: "4",
    name: "Dr. Michael Thompson",
    specialty: "Internal Medicine",
    qualification: "MD, FACP",
    experience: 18,
    rating: 4.6,
    consultationFee: 140,
    image: "/senior-male-doctor.png",
    languages: ["English"],
    availability: "Daily",
  },
]

export function DoctorList({
  hospital,
  specialtyFilter = "",
}: {
  hospital: { id: string; name: string }
  specialtyFilter?: string
}) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [localSpecialtyFilter, setLocalSpecialtyFilter] = useState(specialtyFilter)

  if (selectedDoctor) {
    return (
      <div>
        <button
          onClick={() => setSelectedDoctor(null)}
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to doctors
        </button>
        <AppointmentBooking doctor={selectedDoctor} hospital={hospital} />
      </div>
    )
  }

  const filteredDoctors = localSpecialtyFilter
    ? mockDoctors.filter((doctor) =>
        doctor.specialty.toLowerCase().includes(localSpecialtyFilter.toLowerCase())
      )
    : mockDoctors

  const uniqueSpecialties = Array.from(new Set(mockDoctors.map((doctor) => doctor.specialty)))

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-balance text-2xl font-bold text-foreground">Available Doctors</h3>
        <p className="mt-1 text-pretty text-muted-foreground">Select a doctor to view available time slots</p>
        <div className="mt-4 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by specialty..."
              value={localSpecialtyFilter}
              onChange={(e) => setLocalSpecialtyFilter(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        {uniqueSpecialties.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {uniqueSpecialties.map((specialty) => (
              <Badge
                key={specialty}
                variant={localSpecialtyFilter === specialty ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() =>
                  setLocalSpecialtyFilter(localSpecialtyFilter === specialty ? "" : specialty)
                }
              >
                {specialty}
              </Badge>
            ))}
          </div>
        )}
      </div>
      {filteredDoctors.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">No doctors found matching "{localSpecialtyFilter}"</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredDoctors.map((doctor) => (
          <Card
            key={doctor.id}
            className="cursor-pointer transition-all hover:border-primary hover:shadow-md"
            onClick={() => setSelectedDoctor(doctor)}
          >
            <CardHeader>
              <div className="flex gap-4">
                <img
                  src={doctor.image || "/placeholder.svg"}
                  alt={doctor.name}
                  className="h-20 w-20 rounded-lg border bg-muted object-cover"
                />
                <div className="flex-1">
                  <CardTitle className="text-balance">{doctor.name}</CardTitle>
                  <CardDescription className="mt-1">{doctor.qualification}</CardDescription>
                  <div className="mt-2 flex items-center gap-1">
                    <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
                    <span className="text-sm text-muted-foreground">({doctor.experience} years exp.)</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{doctor.specialty}</Badge>
                  {doctor.languages.map((lang) => (
                    <Badge key={lang} variant="outline">
                      {lang}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{doctor.availability}</span>
                  </div>
                  <div className="text-lg font-semibold text-foreground">${doctor.consultationFee}</div>
                </div>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      )}
    </div>
  )
}
