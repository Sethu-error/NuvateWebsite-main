'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Settings, Users, FileText, MessageSquare, BarChart3, LogOut, User, Edit, Eye, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AdminSidebar } from '@/components/AdminSidebar'
import { ThemeToggle } from '@/components/ThemeToggle'

interface DashboardStats {
  totalUsers: number
  totalPosts: number
  totalMessages: number
  totalViews: number
}

export default function AdminDashboard() {
  const [_dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalPosts: 0,
    totalMessages: 0,
    totalViews: 0,
  })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const stats = [
    { title: 'Total Users', value: '1,247', icon: Users, color: 'bg-blue-500', trend: 12 },
    { title: 'Total Posts', value: '89', icon: FileText, color: 'bg-green-500', trend: 8 },
    { title: 'Messages', value: '456', icon: MessageSquare, color: 'bg-orange-500', trend: -3 },
    { title: 'Page Views', value: '15,234', icon: BarChart3, color: 'bg-purple-500', trend: 24 }
  ]

  const recentUsers = [
    { name: 'John Doe', email: 'john@example.com', date: '2 hours ago' },
    { name: 'Jane Smith', email: 'jane@example.com', date: '5 hours ago' },
    { name: 'Mike Johnson', email: 'mike@example.com', date: '1 day ago' },
    { name: 'Sarah Williams', email: 'sarah@example.com', date: '2 days ago' }
  ]

  const recentPosts = [
    { title: 'Getting Started with Next.js', author: 'Admin', date: '1 day ago' },
    { title: 'Best Practices for React Development', author: 'Admin', date: '3 days ago' },
    { title: 'Understanding TypeScript', author: 'Admin', date: '1 week ago' },
    { title: 'CSS Grid vs Flexbox', author: 'Admin', date: '2 weeks ago' }
  ]

  const quickActions = [
    { title: 'Edit Homepage', icon: Edit, color: 'bg-blue-500' },
    { title: 'View Messages', icon: MessageSquare, color: 'bg-orange-500' },
    { title: 'Preview Site', icon: Eye, color: 'bg-green-500' },
    { title: 'Site Settings', icon: Settings, color: 'bg-red-500' }
  ]

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('admin_token')
    if (!token) {
      router.push('/admin')
      return
    }
    setIsAuthenticated(true)

    // Load dashboard data
    loadDashboardData()
  }, [router])

  const loadDashboardData = async () => {
    try {
      // In a real application, this would fetch from your API
      // For now, we'll use mock data
      setDashboardStats({
        totalUsers: 1247,
        totalPosts: 89,
        totalMessages: 456,
        totalViews: 15234,
      })
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    router.push('/admin')
  }

  

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Or a loading spinner
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex h-screen">
        {/* Sidebar */}
        <AdminSidebar />
        
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <header className="glass border-b border-gray-200 dark:border-gray-700 px-6 py-4 mx-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gradient">Dashboard</h1>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Welcome back, Admin!
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6">
             {/* Stats Grid */}
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
             >
               {stats.map((stat, index) => (
                 <motion.div
                   key={stat.title}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: index * 0.1 }}
                   className="glass p-6 rounded-xl hover-scale"
                 >
                   <div className="flex items-center justify-between mb-4">
                     <div className={cn("p-3 rounded-lg", stat.color)}>
                       <stat.icon className="w-6 h-6 text-white" />
                     </div>
                     <span className={cn("text-sm font-medium", stat.trend > 0 ? "text-green-600" : "text-red-600")}>
                       {stat.trend > 0 ? "+" : ""}{stat.trend}%
                     </span>
                   </div>
                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
                   <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                 </motion.div>
               ))}
             </motion.div>

            {/* Management Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Recent Users */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Users</h3>
                  <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {recentUsers.map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{user.email}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-500">{user.date}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Posts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Posts</h3>
                  <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {recentPosts.map((post, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{post.title}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">by {post.author} • {post.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-green-600 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass p-6 rounded-xl"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    className="flex flex-col items-center gap-3 p-4 bg-gray-500 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className={cn("p-3 rounded-lg group-hover:scale-110 transition-transform", action.color)}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{action.title}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
