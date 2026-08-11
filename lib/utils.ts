import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { RESTAURANT_INFO } from "./data"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatGHS(amount: number): string {
  return `GHS ${amount.toFixed(0)}`
}

export function getWhatsappLink(dishOrSubject?: string): string {
  const number = RESTAURANT_INFO.whatsapp
  let text = `Hello ${RESTAURANT_INFO.name}, I would like to make an enquiry.`
  
  if (dishOrSubject) {
    text = `Hello ${RESTAURANT_INFO.name}, I would like to order ${dishOrSubject}. Please let me know availability and total price.`
  }
  
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export function getPhoneCallLink(): string {
  return `tel:${RESTAURANT_INFO.phone.replace(/[^0-9+]/g, '')}`
}

