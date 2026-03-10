"use server"

import { revalidatePath } from 'next/cache'
// import { prisma } from '@/lib/prisma'

export async function createBooking(formData) {
  const propertyId = formData.get('propertyId')
  const startDate = formData.get('startDate')
  const endDate = formData.get('endDate')
  const customerName = formData.get('customerName')
  const customerEmail = formData.get('customerEmail')

  // Mock processing delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  console.log("Booking created:", {
    propertyId,
    startDate,
    endDate,
    customerName,
    customerEmail,
  })

  /* 
  await prisma.booking.create({
    data: {
      propertyId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      customerName,
      customerEmail,
      totalPrice: 1500, // Would be calculated
    }
  })
  */

  revalidatePath(`/property/${propertyId}`)
  return { success: true, message: "Booking request sent successfully!" }
}
