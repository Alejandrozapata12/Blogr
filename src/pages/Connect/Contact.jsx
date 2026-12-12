import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function Contact() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') === 'careers' ? 'Careers' : '';
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(
      'Demo mode: your message was not sent or stored. Connect a contact service to receive submissions.',
    );
    event.currentTarget.reset();
  };

  return (
    <main className="content-page contact-page">
      <div className="page-heading">
        <p className="page-eyebrow">Connect</p>
        <h1>Let&apos;s talk.</h1>
        <p className="page-lead">
          Have a question, an idea, or feedback? Send us a note using the form below.
        </p>
      </div>

      <form className="form-card form-stack" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          What would you like to discuss?
          <select name="topic" defaultValue={initialTopic} required>
            <option value="" disabled>Select a topic</option>
            <option value="General question">General question</option>
            <option value="Product feedback">Product feedback</option>
            <option value="Careers">Careers</option>
            <option value="Partnership">Partnership</option>
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows="5" minLength="10" required />
        </label>
        <button className="primary-button" type="submit">Send message</button>
        <p className="form-status" role="status" aria-live="polite">{message}</p>
        <p className="demo-notice">
          This form is interactive but not connected to an inbox. Your details are not sent or saved.
        </p>
      </form>
    </main>
  );
}

export default Contact;