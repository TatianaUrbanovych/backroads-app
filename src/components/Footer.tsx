import React, { JSX } from 'react'
import { pageLinks, socialLinks } from '../utils/data'

const Footer = (): JSX.Element => {
  return (
    <footer className="section footer">
      <ul className="footer-links">
        {pageLinks.map((link) => {
          return (
            <li>
              <a href={link.href} className="footer-link">
                {link.text}
              </a>
            </li>
          )
        })}
      </ul>
      <ul className="footer-icons">
        {socialLinks.map((link) => {
          return (
            <li>
              <a
                href={link.href}
                target="_blank"
                className="footer-icon"
                rel="noreferrer"
              >
                <i className={link.icon}></i>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="copyright">
        copyright &copy; Backroads travel tours company
        <br />
        All rights reserved
        <br />
        <span id="date">{new Date().getFullYear()}</span>
      </p>
    </footer>
  )
}

export default Footer
