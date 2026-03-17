// Database types for the school management system

export type UserRole = "admin" | "teacher" | "student" | "parent"

export interface User {
  id: string
  email: string
  role: UserRole
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface School {
  id: string
  name: string
  address: string
  phone: string
  email: string
  website?: string
  logo?: string
  createdAt: Date
  updatedAt: Date
}

export interface Student {
  id: string
  userId: string
  schoolId: string
  studentNumber: string
  dateOfBirth: Date
  grade: string
  enrollmentDate: Date
  status: "active" | "inactive" | "graduated" | "transferred"
  emergencyContact?: {
    name: string
    phone: string
    relationship: string
  }
  medicalInfo?: string
  createdAt: Date
  updatedAt: Date
}

export interface Teacher {
  id: string
  userId: string
  schoolId: string
  employeeNumber: string
  department: string
  subjects: string[]
  hireDate: Date
  status: "active" | "inactive" | "on_leave"
  qualifications?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Parent {
  id: string
  userId: string
  schoolId: string
  studentIds: string[]
  relationship: "mother" | "father" | "guardian" | "other"
  occupation?: string
  createdAt: Date
  updatedAt: Date
}

export interface Class {
  id: string
  schoolId: string
  name: string
  grade: string
  section: string
  academicYear: string
  teacherId: string
  room?: string
  capacity: number
  schedule?: ClassSchedule[]
  createdAt: Date
  updatedAt: Date
}

export interface ClassSchedule {
  dayOfWeek: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday"
  startTime: string
  endTime: string
  subject: string
}

export interface Subject {
  id: string
  schoolId: string
  name: string
  code: string
  description?: string
  credits: number
  createdAt: Date
  updatedAt: Date
}

export interface Enrollment {
  id: string
  studentId: string
  classId: string
  enrollmentDate: Date
  status: "active" | "dropped" | "completed"
  createdAt: Date
  updatedAt: Date
}

export interface Attendance {
  id: string
  studentId: string
  classId: string
  date: Date
  status: "present" | "absent" | "late" | "excused"
  notes?: string
  markedBy: string
  createdAt: Date
  updatedAt: Date
}

export interface Grade {
  id: string
  studentId: string
  classId: string
  subjectId: string
  assessmentType: "quiz" | "test" | "exam" | "assignment" | "project" | "midterm" | "final"
  assessmentName: string
  score: number
  maxScore: number
  percentage: number
  letterGrade?: string
  date: Date
  teacherId: string
  comments?: string
  createdAt: Date
  updatedAt: Date
}

export interface Payment {
  id: string
  studentId: string
  schoolId: string
  amount: number
  currency: string
  type: "tuition" | "fees" | "books" | "uniform" | "transport" | "other"
  status: "pending" | "completed" | "failed" | "refunded"
  dueDate: Date
  paidDate?: Date
  stripePaymentId?: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

export interface Announcement {
  id: string
  schoolId: string
  title: string
  content: string
  authorId: string
  targetRoles: UserRole[]
  priority: "low" | "medium" | "high"
  publishDate: Date
  expiryDate?: Date
  createdAt: Date
  updatedAt: Date
}
