/** Shared labels for the callback request form and its API route. */
export const callbackRequestTypes = {
  'new-patient': 'New patient / family doctor registration',
  appointment: 'Appointment request',
  other: 'Other question'
} as const

export const callbackPreferredTimes = { any: 'Any time', morning: 'Morning', afternoon: 'Afternoon' } as const
