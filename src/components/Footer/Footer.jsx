import Button from '../common/Button';
import { footerLinks } from '../../data/footerLinks';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cta">
        <h2>Do you have Questions ?</h2>
        <Button variant="white">Connect Us Today</Button>
      </div>
      <div className="footer__links">
        <div className="footer__links-inner">
          {footerLinks.map((widget) => (
            <div key={widget.title} className="footer__widget">
              <h4>{widget.title}</h4>
              <ul>
                {widget.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <span>&copy; Copyright 2022, All Rights Reserved</span>
        <span>Privacy Policy &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Terms &amp; Conditions</span>
      </div>
    </footer>
  );
}
