import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="form-page container">
      <section className="form-card">
        <p className="eyebrow">JOIN THE COMMUNITY</p>
        <h1>Create account</h1>
        <p className="form-intro">Fill in the details below to create your account.</p>
        <form onSubmit={handleSubmit}>
          <label>Full name<input type="text" placeholder="Your name" required /></label>
          <label>Email address<input type="email" placeholder="you@example.com" required /></label>
          <label>Password<input type="password" placeholder="At least 6 characters" required minLength="6" /></label>
          <button className="primary-button full-button" type="submit">Create account</button>
        </form>
        {submitted && <p className="status-message" role="status">Demo only: registration form submitted. No account was created.</p>}
        <p className="form-switch">Already registered? <Link to="/login">Login</Link></p>
      </section>
    </main>
  )
}