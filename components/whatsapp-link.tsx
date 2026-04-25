'use client'

import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface WhatsAppLinkProps extends ButtonProps {
  phoneNumber?: string
  message?: string
  children: React.ReactNode
}

export function WhatsAppLink({
  phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '447700900000',
  message = 'Hi, I would like to connect.',
  children,
  className,
  ...props
}: WhatsAppLinkProps) {
  // Remove all non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '')
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`

  return (
    <Button asChild className={cn('', className)} {...props}>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  )
}
