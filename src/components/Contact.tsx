import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiAtSign, FiMail, FiMessageSquare, FiSend, FiShield, FiType, FiUser } from 'react-icons/fi';
import type { ContactInfo, PortfolioCopy } from '../data';
import '../styles/Contact.css';

interface ContactProps {
  copy: PortfolioCopy['contact'];
  contact: ContactInfo;
}

export function Contact({ copy, contact }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const body = `${copy.form.mailBodyName}: ${formData.name}\n${copy.form.mailBodyEmail}: ${formData.email}\n\n${formData.message}`;
    const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="contact-page page-content">
      <div className="contact-container">
        <div className="contact-header">
          <span className="section-label">{copy.label}</span>
          <h1 id="contact-title">{copy.title}</h1>
          <p>{copy.description}</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-block info-block-primary">
              <div className="info-icon">
                <FiMail aria-hidden="true" />
              </div>
              <h3>{copy.endpointTitle}</h3>
              <a href={`mailto:${contact.email}`} className="email-link">
                {contact.email}
              </a>
            </div>

            <div className="info-block">
              <h3>{copy.networkTitle}</h3>
              <div className="social-grid">
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="social-card">
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="social-card">
                  <FaLinkedinIn aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <FiUser aria-hidden="true" />
              <input type="text" name="name" placeholder={copy.form.name} value={formData.name} onChange={handleChange} required />
            </label>

            <label className="form-group">
              <FiAtSign aria-hidden="true" />
              <input type="email" name="email" placeholder={copy.form.email} value={formData.email} onChange={handleChange} required />
            </label>

            <label className="form-group">
              <FiType aria-hidden="true" />
              <input type="text" name="subject" placeholder={copy.form.subject} value={formData.subject} onChange={handleChange} required />
            </label>

            <label className="form-group form-group-message">
              <FiMessageSquare aria-hidden="true" />
              <textarea name="message" placeholder={copy.form.message} rows={6} value={formData.message} onChange={handleChange} required />
            </label>

            <div className="form-footer">
              <span className="encryption-note">
                <FiShield aria-hidden="true" />
                {copy.form.secureNote}
              </span>
              <button type="submit" className="btn btn-send">
                {copy.form.submit}
                <FiSend aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
