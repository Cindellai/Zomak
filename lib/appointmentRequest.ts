/** Shared labels for the appointment request form and its API route. */
export const appointmentRequestTypes = {
  'new-patient': 'New patient / family doctor registration',
  appointment: 'Appointment request',
  other: 'Other question'
} as const

export const appointmentPreferredTimes = { any: 'Any time', morning: 'Morning', afternoon: 'Afternoon' } as const
