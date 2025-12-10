import { NextRequest, NextResponse } from 'next/server'

// Mock admin credentials - in production, this should be in a database
const ADMIN_CREDENTIALS = {
  email: 'admin@nuvate.com',
  password: 'admin123'
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Check credentials (in production, verify against database with hashed passwords)
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      // Generate a simple token (in production, use JWT with proper secret)
      const token = Buffer.from(`${email}:${Date.now()}`).toString('base64')
      
      return NextResponse.json({
        message: 'Login successful',
        token,
        user: {
          email,
          name: 'Admin User'
        }
      })
    }

    // Invalid credentials
    return NextResponse.json(
      { error: 'Invalid email or password' },
      { status: 401 }
    )
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}