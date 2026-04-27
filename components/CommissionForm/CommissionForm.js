'use client'

import { useState } from 'react'
import styles from './CommissionForm.module.css'

const initialState = {
  name: '',
  email: '',
  projectType: '',
  details: '',
  timeline: '',
  budget: '',
}

export default function CommissionForm() {
  const [fields, setFields] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const res = await fetch('/api/commission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrorMessage(data.error || 'Something went wrong.')
        setStatus('error')
        return
      }

      setStatus('success')
      setFields(initialState)
    } catch {
      setErrorMessage('Could not send your message. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.success}>
        <p>Thank you — we'll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={fields.name}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>Email *</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={fields.email}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="projectType" className={styles.label}>Project type</label>
        <select
          id="projectType"
          name="projectType"
          value={fields.projectType}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="">Select one</option>
          <option value="zine">Zine</option>
          <option value="poster">Poster</option>
          <option value="art-print">Art print</option>
          <option value="merch">Merch</option>
          <option value="publication">Short-run publication</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="details" className={styles.label}>Project details *</label>
        <textarea
          id="details"
          name="details"
          required
          rows={6}
          value={fields.details}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="Describe your project — size, quantity, number of colors, any reference images, etc."
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="timeline" className={styles.label}>Timeline</label>
        <input
          id="timeline"
          name="timeline"
          type="text"
          value={fields.timeline}
          onChange={handleChange}
          className={styles.input}
          placeholder="e.g. Need by end of September"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="budget" className={styles.label}>Budget</label>
        <input
          id="budget"
          name="budget"
          type="text"
          value={fields.budget}
          onChange={handleChange}
          className={styles.input}
          placeholder="Approximate budget in USD"
        />
      </div>

      {status === 'error' && (
        <p className={styles.error} role="alert">{errorMessage}</p>
      )}

      <button
        type="submit"
        className={styles.submit}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending…' : 'Send inquiry'}
      </button>
    </form>
  )
}
