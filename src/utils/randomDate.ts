export const generateRandomDate = (): string => {
  // Random year between 2019-2024

  const year = Math.floor(Math.random() * 2) + new Date().getFullYear()
  // Random month and day
  const month = Math.floor(Math.random() * 12)
  const day = Math.floor(Math.random() * 28) + 1 // 1-28 to be safe

  const date = new Date(year, month, day)

  // Format the date
  const monthName = date.toLocaleString('en-US', { month: 'long' })
  const dayWithSuffix = getDaySuffix(day)

  return `${monthName} ${dayWithSuffix}, ${year}`
}

// Add ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
const getDaySuffix = (day: number): string => {
  if (day >= 11 && day <= 13) {
    return `${day}th`
  }

  switch (day % 10) {
    case 1:
      return `${day}st`
    case 2:
      return `${day}nd`
    case 3:
      return `${day}rd`
    default:
      return `${day}th`
  }
}
