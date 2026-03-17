import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              E
            </div>
            <span className="text-xl font-bold">EduManage</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6 text-balance">Modern School Management Made Simple</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Streamline your school operations with our comprehensive platform for student enrollment, attendance tracking,
          grade management, and more.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="text-lg px-8">
              Start Free Trial
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Sign In
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need to Manage Your School</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">👥</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Student & Teacher Management</h3>
            <p className="text-muted-foreground">
              Easily manage student enrollments, teacher profiles, and staff information in one centralized system.
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">📅</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Class Scheduling</h3>
            <p className="text-muted-foreground">
              Create and manage class schedules with visual calendar views and automated conflict detection.
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">✓</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Attendance Tracking</h3>
            <p className="text-muted-foreground">
              Track student attendance in real-time with automated reports and parent notifications.
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">📊</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Grade Management</h3>
            <p className="text-muted-foreground">
              Manage grades, generate report cards, and track academic performance with detailed analytics.
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">👨‍👩‍👧</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Parent Portal</h3>
            <p className="text-muted-foreground">
              Give parents real-time access to their children's grades, attendance, and school announcements.
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">💳</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payment Processing</h3>
            <p className="text-muted-foreground">
              Handle tuition payments, fees, and invoices securely with integrated payment processing.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your School Management?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join hundreds of schools already using EduManage to streamline their operations.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 EduManage. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
