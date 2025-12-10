import { NextRequest, NextResponse } from 'next/server'

// Mock storage for registered users - in production, this should be a database
const registeredUsers = new Map()

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists (in production, query database)
    if (registeredUsers.has(email)) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // In production, you would:
    // 1. Hash the password
    // 2. Store user in database
    // 3. Send verification email
    
    // For demo purposes, we'll just store the user (without password hashing)
    registeredUsers.set(email, {
      name,
      email,
      createdAt: new Date().toISOString()
    })

    // Generate a simple token (in production, use JWT with proper secret)
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64')
    
    console.log('New admin registered:', { name, email })
    
    return NextResponse.json({
      message: 'Registration successful',
      token,
      user: {
        name,
        email
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}