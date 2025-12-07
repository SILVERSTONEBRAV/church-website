import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

// Default social links (defined outside component to avoid re-creation on each render)
const defaultSocialLinks = [
  { platform: 'Facebook', url: 'https://facebook.com/ctkparish', icon: 'fab fa-facebook-f' },
  { platform: 'Twitter', url: 'https://twitter.com/ctkparish', icon: 'fab fa-twitter' },
  { platform: 'Instagram', url: 'https://instagram.com/ctkparish', icon: 'fab fa-instagram' },
  { platform: 'YouTube', url: 'https://youtube.com/@ctkparish', icon: 'fab fa-youtube' },
  { platform: 'WhatsApp', url: 'https://wa.me/254700000000', icon: 'fab fa-whatsapp' }
];

const Footer = () => {
  const [socialLinks, setSocialLinks] = useState([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    // Try to fetch social links from admin settings
    axios.get(`${API_URL}/api/social-links/`)
      .then(res => {
        const activeLinks = res.data.filter(link => link.is_active);
        if (activeLinks.length > 0) {
          setSocialLinks(activeLinks.map(l => ({
            platform: l.platform,
            url: l.url,
            icon: getIconForPlatform(l.platform)
          })));
        } else {
          setSocialLinks(defaultSocialLinks);
        }
      })
      .catch(() => {
        // Use defaults if API fails
        setSocialLinks(defaultSocialLinks);
      });
  }, []);

  const getIconForPlatform = (platform) => {
    const icons = {
      facebook: 'fab fa-facebook-f',
      twitter: 'fab fa-twitter',
      instagram: 'fab fa-instagram',
      youtube: 'fab fa-youtube',
      whatsapp: 'fab fa-whatsapp',
      tiktok: 'fab fa-tiktok',
      linkedin: 'fab fa-linkedin-in',
      email: 'fas fa-envelope'
    };
    return icons[platform.toLowerCase()] || 'fas fa-link';
  };

  return (
    <footer className="footer-section">
      <style jsx="true">{`
        .footer-section {
          background: linear-gradient(135deg, #4B2E5A 0%, #3B1E4A 100%);
          color: white;
          padding: 50px 0 20px 0;
          margin-top: auto;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .footer-top {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-section-title {
          color: #D4A017;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
          letter-spacing: 1px;
        }
        .footer-text {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.8;
          font-size: 14px;
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 12px;
        }
        .footer-links a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 14px;
        }
        .footer-links a:hover {
          color: #D4A017;
          padding-left: 5px;
        }
        .social-links {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: white;
          text-decoration: none;
          font-size: 20px;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        .social-link:hover {
          background: #D4A017;
          transform: translateY(-3px);
          border-color: rgba(255, 255, 255, 0.3);
        }
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 15px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
        }
        .contact-icon {
          font-size: 18px;
          color: #D4A017;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 25px;
          text-align: center;
        }
        .footer-copyright {
          color: rgba(255, 255, 255, 0.6);
          font-size: 14px;
          margin: 0;
        }
        .footer-tagline {
          color: #D4A017;
          font-style: italic;
          font-size: 13px;
          margin-top: 8px;
        }
      `}</style>

      <div className="footer-container">
        <div className="footer-top">
          {/* About Section */}
          <div className="footer-about">
            <h4 className="footer-section-title">✝ Christ the King</h4>
            <p className="footer-text">
              Welcome to Christ the King Catholic Parish. We are a vibrant community of faith,
              united in worship and service to God and one another.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-quick-links">
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/events">Upcoming Events</a></li>
              <li><a href="/sermons">Sermons</a></li>
              <li><a href="/give">Give / Donate</a></li>
              <li><a href="/prayer">Prayer Request</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4 className="footer-section-title">Contact Us</h4>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>123 Church Street, Nairobi, Kenya</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+254 700 000 000</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <span>info@ctk-church.org</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <span>Mass: Sun 8AM, 10AM, 12PM</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <h4 className="footer-section-title">Connect With Us</h4>
            <div className="social-links">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.platform}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Christ the King Catholic Parish. All rights reserved.
          </p>
          <p className="footer-tagline">
            "Proclaiming Christ's Reign in Love"
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
