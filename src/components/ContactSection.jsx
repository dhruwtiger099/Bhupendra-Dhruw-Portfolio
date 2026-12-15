import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (validatedPayload) {
      setValidatedPayload(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPayload(null);
      return;
    }

    setErrors({});
    setValidatedPayload({
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    });
  };

  const buildMailtoHref = () => {
    if (!validatedPayload) return `mailto:${PROFILE.email}`;
    const subject = encodeURIComponent(validatedPayload.subject);
    const body = encodeURIComponent(
      `Name: ${validatedPayload.name}\nEmail: ${validatedPayload.email}\n\n${validatedPayload.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    if (!validatedPayload) return;
    const formatted = `To: ${PROFILE.email}\nFrom: ${validatedPayload.name} (${validatedPayload.email})\nSubject: ${validatedPayload.subject}\n\n${validatedPayload.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="jack-section">
      <div className="container jack-two-col jack-contact-layout">
        <div className="jack-content-col">
          <div className="jack-section-intro-wrap">
            <p className="jack-vertical-tag">CONTACT</p>
            <h2 className="jack-section-title">
              Have a Project or Opportunity? Please Drop a Message
            </h2>
          </div>

          <p className="jack-body-copy">
            Get in touch for MIS reporting automation, operational dashboards,
            or React business applications.
          </p>

          <ul className="jack-contact-list">
            <li className="jack-contact-item">
              <span className="jack-contact-icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="jack-contact-label">Address:</h3>
                <p className="jack-contact-val">{PROFILE.location}</p>
              </div>
            </li>

            <li className="jack-contact-item">
              <span className="jack-contact-icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="jack-contact-label">Phone:</h3>
                <a
                  href={`tel:+91${PROFILE.phoneRaw}`}
                  className="jack-contact-val jack-contact-link"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </li>

            <li className="jack-contact-item">
              <span className="jack-contact-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="jack-contact-label">Email:</h3>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="jack-contact-val jack-contact-link"
                >
                  {PROFILE.email}
                </a>
              </div>
            </li>

            <li className="jack-contact-item">
              <span className="jack-contact-icon">
                <GitHubIcon size={18} />
              </span>
              <div>
                <h3 className="jack-contact-label">GitHub:</h3>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jack-contact-val jack-contact-link"
                >
                  {PROFILE.githubUrl}
                </a>
              </div>
            </li>

            <li className="jack-contact-item">
              <span className="jack-contact-icon">
                <LinkedInIcon size={18} />
              </span>
              <div>
                <h3 className="jack-contact-label">LinkedIn:</h3>
                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jack-contact-val jack-contact-link"
                  >
                    {PROFILE.linkedinUrl}
                  </a>
                ) : (
                  <p className="jack-contact-placeholder">
                    {PROFILE.linkedinPlaceholder}
                  </p>
                )}
              </div>
            </li>
          </ul>
        </div>

        <form className="jack-contact-form" onSubmit={handleSubmit} noValidate>
          <div className="jack-form-field">
            <label htmlFor="contact-name" className="jack-form-label">
              Name
            </label>
            <div className="jack-input-wrap">
              <User size={16} className="jack-input-icon" aria-hidden="true" />
              <input
                id="contact-name"
                name="name"
                type="text"
                className={`jack-input ${errors.name ? 'has-error' : ''}`}
                placeholder="e.g. Rajesh Verma"
                value={formValues.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
            </div>
            {errors.name && (
              <span className="jack-field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.name}
              </span>
            )}
          </div>

          <div className="jack-form-field">
            <label htmlFor="contact-email" className="jack-form-label">
              Email
            </label>
            <div className="jack-input-wrap">
              <Mail size={16} className="jack-input-icon" aria-hidden="true" />
              <input
                id="contact-email"
                name="email"
                type="email"
                className={`jack-input ${errors.email ? 'has-error' : ''}`}
                placeholder="e.g. name@company.com"
                value={formValues.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
            </div>
            {errors.email && (
              <span className="jack-field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.email}
              </span>
            )}
          </div>

          <div className="jack-form-field">
            <label htmlFor="contact-subject" className="jack-form-label">
              Subject
            </label>
            <div className="jack-input-wrap">
              <MessageSquare
                size={16}
                className="jack-input-icon"
                aria-hidden="true"
              />
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`jack-input ${errors.subject ? 'has-error' : ''}`}
                placeholder="MIS Automation / Dashboard / React App"
                value={formValues.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
            </div>
            {errors.subject && (
              <span className="jack-field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.subject}
              </span>
            )}
          </div>

          <div className="jack-form-field">
            <label htmlFor="contact-message" className="jack-form-label">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className={`jack-input jack-textarea ${
                errors.message ? 'has-error' : ''
              }`}
              placeholder="Write your message..."
              value={formValues.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && (
              <span className="jack-field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.message}
              </span>
            )}
          </div>

          <button type="submit" className="jack-btn jack-btn-submit">
            <Send size={16} aria-hidden="true" />
            <span>SEND</span>
          </button>

          {validatedPayload && (
            <div className="jack-inline-notice is-info is-col" role="status">
              <div className="jack-notice-head">
                <Info size={16} aria-hidden="true" />
                <strong>
                  No backend email server is connected on this static site.
                </strong>
              </div>
              <p>
                Your message passed validation. Open it directly in your email
                app or copy it to send to{' '}
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
              </p>
              <div className="jack-notice-actions">
                <a
                  href={buildMailtoHref()}
                  className="jack-btn jack-btn-primary jack-btn-sm"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  className="jack-btn jack-btn-outline jack-btn-sm"
                  onClick={handleCopyMessage}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
