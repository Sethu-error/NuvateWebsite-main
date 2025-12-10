describe('Contact Page', () => {
  beforeEach(() => {
    cy.visit('/contact')
    cy.wait(1000) // Wait for page to load
  })

  it('displays contact form and information', () => {
    // Check that we're on the contact page
    cy.url().should('include', '/contact')

    // Check basic page elements exist (simplified test)
    cy.get('body').should('exist')
    cy.get('h1').should('contain', 'Get In Touch')
    cy.get('form').should('exist')

    // Check that form inputs exist (not necessarily visible)
    cy.get('input[name="name"]').should('exist')
    cy.get('input[name="email"]').should('exist')
    cy.get('input[name="company"]').should('exist')
    cy.get('input[name="subject"]').should('exist')
    cy.get('textarea[name="message"]').should('exist')

    // Check contact information text exists
    cy.contains('Contact Information').should('exist')
    cy.contains('hello@nuvate.com').should('exist')
    cy.contains('+1 (555) 123-4567').should('exist')
  })

  it('validates required fields', () => {
    // Try to submit empty form
    cy.get('button[type="submit"]').contains('Send Message').click()

    // Check for validation errors
    cy.contains('Name must be at least 2 characters').should('be.visible')
    cy.contains('Invalid email address').should('be.visible')
    cy.contains('Subject must be at least 5 characters').should('be.visible')
    cy.contains('Message must be at least 10 characters').should('be.visible')
  })

  it('submits form successfully with valid data', () => {
    // Intercept API call
    cy.intercept('POST', '/api/contact', {
      statusCode: 200,
      body: {
        message: 'Thank you for your message!',
        success: true,
      },
    }).as('contactSubmit')

    // Fill in form
    cy.get('input[name="name"]').type('John Doe')
    cy.get('input[name="email"]').type('john@example.com')
    cy.get('input[name="company"]').type('Acme Corp')
    cy.get('input[name="subject"]').type('Interested in your services')
    cy.get('textarea[name="message"]').type(
      'I would like to discuss a potential project with your team.'
    )

    // Submit form
    cy.get('button[type="submit"]').contains('Send Message').click()

    // Wait for API call
    cy.wait('@contactSubmit')

    // Check success message
    cy.contains('Thank you').should('be.visible')
  })

  it('opens booking placeholder', () => {
    // Check booking section exists
    cy.contains('Schedule a Meeting').should('be.visible')
    cy.contains('Book a Consultation').should('be.visible')

    // Check for booking button
    cy.contains('button', 'Book Your Free Consultation').should('be.visible')
  })

  it('navigates between pages correctly', () => {
    // Test navigation links
    cy.get('nav').contains('Services').click()
    cy.url().should('include', '/services')
    cy.contains('h1', 'Our Services').should('be.visible')

    cy.get('nav').contains('FAQ').click()
    cy.url().should('include', '/faq')
    cy.contains('h1', 'Frequently Asked Questions').should('be.visible')

    cy.get('nav').contains('Home').click()
    cy.url().should('eq', Cypress.config().baseUrl + '/')
    cy.contains('Transform Your Ideas Into').should('be.visible')
  })
})
