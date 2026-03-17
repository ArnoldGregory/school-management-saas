export interface Assessment {
  score: number
  maxScore: number
  weight: number
}

export function calculateWeightedAverage(assessments: Assessment[]): number {
  const totalWeight = assessments.reduce((sum, a) => sum + a.weight, 0)
  const weightedSum = assessments.reduce((sum, a) => {
    const percentage = (a.score / a.maxScore) * 100
    return sum + percentage * a.weight
  }, 0)

  return totalWeight > 0 ? weightedSum / totalWeight : 0
}

export function getLetterGrade(percentage: number): string {
  if (percentage >= 97) return "A+"
  if (percentage >= 93) return "A"
  if (percentage >= 90) return "A-"
  if (percentage >= 87) return "B+"
  if (percentage >= 83) return "B"
  if (percentage >= 80) return "B-"
  if (percentage >= 77) return "C+"
  if (percentage >= 73) return "C"
  if (percentage >= 70) return "C-"
  if (percentage >= 67) return "D+"
  if (percentage >= 63) return "D"
  if (percentage >= 60) return "D-"
  return "F"
}

export function calculateGPA(letterGrade: string): number {
  const gradePoints: Record<string, number> = {
    "A+": 4.0,
    A: 4.0,
    "A-": 3.7,
    "B+": 3.3,
    B: 3.0,
    "B-": 2.7,
    "C+": 2.3,
    C: 2.0,
    "C-": 1.7,
    "D+": 1.3,
    D: 1.0,
    "D-": 0.7,
    F: 0.0,
  }

  return gradePoints[letterGrade] || 0.0
}

export function calculateCumulativeGPA(courses: Array<{ grade: string; credits: number }>): number {
  const totalPoints = courses.reduce((sum, course) => {
    return sum + calculateGPA(course.grade) * course.credits
  }, 0)

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

  return totalCredits > 0 ? totalPoints / totalCredits : 0.0
}
