import { useState } from 'react';
import { Mail, MapPin, MessageSquare } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './InfoPages.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedNote, setSubmittedNote] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submittedNote) setSubmittedNote('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please fill in all fields before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    setError('');
    setSubmittedNote(
      'Your message passed validation! Note: No backend /api/contact endpoint is connected yet, so this form is currently a local preview.'
    );
    setForm(INITIAL_FORM);
  };

  return (
    <div className="info-page">
      <header className="info-hero">
        <div className="info-hero-inner">
          <Badge variant="success">GET IN TOUCH</Badge>
          <h1>Contact EcoSaathi</h1>
          <p>
            Have questions about society partnerships, sustainability initiatives,
            or platform feedback? Reach out using the form below.
          </p>
        </div>
      </header>

      <section className="info-section container">
        <div className="contact-layout">
          <Card padding="lg">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Society partnership, feedback, or question"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  required
                />
              </div>

              {error && (
                <div className="contact-feedback contact-feedback--error" role="alert">
                  {error}
                </div>
              )}

              {submittedNote && (
                <div className="contact-feedback contact-feedback--info" role="status">
                  {submittedNote}
                </div>
              )}

              <div>
                <Button type="submit" variant="primary" size="lg">
                  Send Message
                </Button>
              </div>
            </form>
          </Card>

          <div className="contact-info-stack">
            <Card padding="md" className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <h3>Community &amp; Partnerships</h3>
              <p>
                Interested in onboarding your residential society or campus?
                Share your society details in the form.
              </p>
            </Card>

            <Card padding="md" className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <MessageSquare size={20} />
              </div>
              <h3>Platform Feedback</h3>
              <p>
                Suggestions for new daily habits, nature categories, or
                accessibility improvements are always welcome.
              </p>
            </Card>

            <Card padding="md" className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <h3>EcoSaathi Initiative</h3>
              <p>
                Built for everyday sustainability across neighborhoods and
                communities.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
