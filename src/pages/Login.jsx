import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="form-page container">
      <section className="form-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Login</h1>
        <p className="form-intro">Type in your email and password to access your account.</p>
        <form onSubmit={handleSubmit}>
          <label>Email address<input type="email" placeholder="you@example.com" required /></label>
          <label>Password<input type="password" placeholder="Enter your password" required minLength="6" /></label>
          <button className="primary-button full-button" type="submit">Login</button>
        </form>
        {submitted && <p className="status-message" role="status">Demo only: your form was submitted successfully.</p>}
        <p className="form-switch">New to CineScope? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  )
}