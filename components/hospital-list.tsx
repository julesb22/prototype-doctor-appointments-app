"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DoctorList } from "@/components/doctor-list"

interface Hospital {
  id: string
  name: string
  address: string
  city: string
  specialties: string[]
  rating: number
  doctorCount: number
}

const mockHospitals: Hospital[] = [
  {
    id: "1",
    name: "City General Hospital",
    address: "123 Medical Center Drive",
    city: "New York, NY",
    specialties: ["Cardiology", "Neurology", "Orthopedics"],
    rating: 4.5,
    doctorCount: 45,
  },
  {
    id: "2",
    name: "Metropolitan Medical Center",
    address: "456 Healthcare Blvd",
    city: "Los Angeles, CA",
    specialties: ["Pediatrics", "Internal Medicine", "Surgery"],
    rating: 4.8,
    doctorCount: 62,
  },
  {
    id: "3",
    name: "Riverside Health Institute",
    address: "789 Wellness Road",
    city: "Chicago, IL",
    specialties: ["Dermatology", "Oncology", "Psychiatry"],
    rating: 4.3,
    doctorCount: 38,
  },
  {
    id: "4",
    name: "Sunshine Community Hospital",
    address: "321 Care Street",
    city: "Miami, FL",
    specialties: ["Family Medicine", "Emergency Care", "Radiology"],
    rating: 4.6,
    doctorCount: 51,
  },
]

export function HospitalList({ specialtyFilter = "" }: { specialtyFilter?: string }) {
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)

  if (selectedHospital) {
    return (
      <div>
        <button
          onClick={() => setSelectedHospital(null)}
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to hospitals
        </button>
        <DoctorList hospital={selectedHospital} specialtyFilter={specialtyFilter} />
      </div>
    )
  }

  const filteredHospitals = specialtyFilter
    ? mockHospitals.filter((hospital) =>
        hospital.specialties.some((specialty) =>
          specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
        )
      )
    : mockHospitals

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {filteredHospitals.length === 0 ? (
        <div className="col-span-2 py-12 text-center">
          <p className="text-muted-foreground">No hospitals found matching "{specialtyFilter}"</p>
        </div>
      ) : (
        filteredHospitals.map((hospital) => (
        <Card
          key={hospital.id}
          className="cursor-pointer transition-all hover:border-primary hover:shadow-md"
          onClick={() => setSelectedHospital(hospital)}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-balance">{hospital.name}</CardTitle>
                <CardDescription className="mt-1">{hospital.address}</CardDescription>
                <CardDescription>{hospital.city}</CardDescription>
              </div>
              <div className="flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1">
                <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium text-primary">{hospital.rating}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {hospital.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span>{hospital.doctorCount} doctors available</span>
              </div>
            </div>
          </CardContent>
        </Card>
        ))
      )}
    </div>
  )
}
