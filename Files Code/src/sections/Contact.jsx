import { useRef, useState } from 'react';
import { Icon } from '../components/Icons';
import { RoyalCharacter } from '../components/RoyalCharacters';
import { Suit } from '../components/Suit';
import { contact } from '../data/contact';
import { site } from '../data/site';
import { useSound } from '../sound/SoundProvider';

const FIELD_ORDER = ['name', 'email', 'message'];
const EMPTY_VALUES = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field, rawValue) {
  const value = rawValue.trim();

  if (field === 'name') {
    if (!value) return 'Please enter your name.';
    if (value.length < 2) return 'Please enter at least 2 characters.';
    return '';
  }

  if (field === 'email') {
    if (!value) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(value)) {
      return 'Please enter a valid email address (for example, you@example.com).';
    }
    return '';
  }

  if (field === 'message') {
    if (!value) return 'Please enter a message.';
    if (value.length < 10) {
      return 'Please add a little more detail (at least 10 characters).';
    }
    return '';
  }

  return '';
}

function validateAll(values) {
  return FIELD_ORDER.reduce((next, field) => {
    const message = validateField(field, values[field]);
    if (message) next[field] = message;
    return next;
  }, {});
}

/**
 * Optional delivery endpoint. When `VITE_CONTACT_FORM_ENDPOINT` is set the
 * form POSTs JSON and only reports success on a confirmed 2xx response.
 * Without it the form falls back to opening the visitor's email client
 * (mailto) and says exactly that — it never pretends a message was sent.
 */
const ENDPOINT = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '').trim();

export function Contact() {
  const { playClick } = useSound();

  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | mailto
  const [feedback, setFeedback] = useState('');
  const [lastMailto, setLastMailto] = useState('');

  const fieldRefs = useRef({});

  const buildMailto = (payload) => {
    const subject = `Portfolio message from ${payload.name}`;
    const body = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    playClick();

    const nextErrors = validateAll(values);
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus('idle');
      setFeedback('');
      const node = fieldRefs.current[firstInvalid];
      if (node) node.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    const mailtoHref = buildMailto(payload);
    setLastMailto(mailtoHref);

    // No form provider configured → honest email-client hand-off.
    if (!ENDPOINT) {
      setStatus('mailto');
      setFeedback(
        "Your email app should now open with this message ready to send. Nothing has been sent from this page yet — press Send in your email app to deliver it. If nothing opened, use the link below or email heyaryaidn@gmail.com directly.",
      );
      window.location.href = mailtoHref;
      return;
    }

    setStatus('sending');
    setFeedback('Sending your message…');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          _subject: `Portfolio message from ${payload.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setFeedback(
        "Thank you — your message has been sent. I'll get back to you as soon as I can.",
      );
      setValues(EMPTY_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      setStatus('error');
      setFeedback(
        "Your message could not be sent, so it has not been delivered. Your text is still here — please try again in a moment, or email me directly at heyaryaidn@gmail.com.",
      );
    }
  };

  const statusIcon =
    status === 'success'
      ? 'check'
      : status === 'error'
        ? 'alert'
        : status === 'mailto'
          ? 'mail'
          : 'send';

  const isSending = status === 'sending';

  return (
    <section
      id="contact"
      className="section contact"
      data-cinema="contact"
      aria-labelledby="contact-title"
    >
      <div className="royal-character royal-character--joker" aria-hidden="true">
        <RoyalCharacter character="joker" />
      </div>
      <div className="container contact__grid">
        <div className="contact__info">
          <div className="section-head contact__head" data-reveal>
            <p className="eyebrow">
              <Suit name="club" className="eyebrow__suit" />
              <span>{contact.eyebrow}</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </p>
            <h2 className="section-title" id="contact-title">
              {contact.titleLead} <em>{contact.titleAccent}</em>
            </h2>
            <p className="section-lead">{contact.intro}</p>
          </div>

          <div className="contact__channels" data-reveal data-reveal-delay="0.08">
            <a className="contact__email" href={`mailto:${site.email}`} onClick={playClick}>
              <span className="contact__email-icon" aria-hidden="true">
                <Icon name="mail" size={19} />
              </span>
              <span className="contact__email-text">
                <span className="contact__email-label">Email me directly</span>
                <span className="contact__email-address">{site.email}</span>
              </span>
              <Icon name="arrowUpRight" size={18} className="contact__email-arrow" />
            </a>

            <div className="contact__socials-block">
              <p className="contact__socials-label">
                <span aria-hidden="true" />
                Find me online
              </p>
              <ul className="contact__socials">
                {contact.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      className={`social-link social-link--${social.id}`}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      onClick={playClick}
                    >
                      <span className="social-link__icon" aria-hidden="true">
                        <Icon name={social.icon} size={17} />
                      </span>
                      <span className="social-link__label">{social.label}</span>
                      <Icon
                        name="arrowUpRight"
                        size={14}
                        className="social-link__arrow"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="contact__form-wrap" data-reveal data-reveal-delay="0.12">
          <div className="contact__decor on-ivory" aria-hidden="true">
            <span className="contact__decor-corner">
              A
              <Suit name="club" />
            </span>
            <span className="contact__decor-text">
              Let&rsquo;s
              <br />
              talk
            </span>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSending}
            aria-labelledby="contact-form-title"
          >
            <div className="contact-form__head">
              <h3 className="contact-form__title" id="contact-form-title">
                {contact.form.title}
              </h3>
              <p className="contact-form__subtitle">{contact.form.subtitle}</p>
            </div>

            <div className="contact-form__row">
              <div className={`contact-field${errors.name ? ' has-error' : ''}`}>
                <label className="contact-field__label" htmlFor="contact-name">
                  {contact.form.labels.name}
                </label>
                <input
                  className="contact-field__input"
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={contact.form.placeholders.name}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  ref={(el) => {
                    fieldRefs.current.name = el;
                  }}
                  disabled={isSending}
                />
                {errors.name && (
                  <p className="contact-field__error" id="contact-name-error">
                    <Icon name="alert" size={13} />
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`contact-field${errors.email ? ' has-error' : ''}`}>
                <label className="contact-field__label" htmlFor="contact-email">
                  {contact.form.labels.email}
                </label>
                <input
                  className="contact-field__input"
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={contact.form.placeholders.email}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  ref={(el) => {
                    fieldRefs.current.email = el;
                  }}
                  disabled={isSending}
                />
                {errors.email && (
                  <p className="contact-field__error" id="contact-email-error">
                    <Icon name="alert" size={13} />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className={`contact-field${errors.message ? ' has-error' : ''}`}>
              <label className="contact-field__label" htmlFor="contact-message">
                {contact.form.labels.message}
              </label>
              <textarea
                className="contact-field__input contact-field__textarea"
                id="contact-message"
                name="message"
                rows="5"
                placeholder={contact.form.placeholders.message}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                disabled={isSending}
              />
              {errors.message && (
                <p className="contact-field__error" id="contact-message-error">
                  <Icon name="alert" size={13} />
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn--primary contact-form__submit"
              disabled={isSending}
              aria-disabled={isSending}
            >
              {isSending ? (
                <>
                  <span className="contact-form__spinner" aria-hidden="true" />
                  {contact.form.sendingLabel}
                </>
              ) : (
                <>
                  {contact.form.submitLabel}
                  <Icon name="send" size={17} />
                </>
              )}
            </button>

            <p className="contact-form__mode">
              <Icon name="mail" size={13} />
              {ENDPOINT
                ? 'Messages go directly to heyaryaidn@gmail.com.'
                : 'No form service is connected right now — submitting opens your email app with the message ready to send.'}
            </p>

            <div
              className="contact-form__status-wrap"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {status !== 'idle' && (
                <div className={`contact-form__status is-${status}`}>
                  <span className="contact-form__status-icon" aria-hidden="true">
                    {isSending ? (
                      <span className="contact-form__spinner contact-form__spinner--dark" />
                    ) : (
                      <Icon name={statusIcon} size={17} />
                    )}
                  </span>
                  <div className="contact-form__status-copy">
                    <p>{feedback}</p>
                    {status === 'mailto' && lastMailto && (
                      <a className="contact-form__status-link" href={lastMailto}>
                        Open email app again
                        <Icon name="arrowUpRight" size={13} />
                      </a>
                    )}
                    {status === 'error' && (
                      <a
                        className="contact-form__status-link"
                        href={`mailto:${site.email}`}
                      >
                        Email {site.email} directly
                        <Icon name="arrowUpRight" size={13} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
