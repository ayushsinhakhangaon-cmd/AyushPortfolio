import { Link } from 'wouter';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { profileData } from '@/lib/data';

const socialLinks = [
  { icon: Github, href: profileData.social.github, label: 'GitHub' },
  { icon: Linkedin, href: profileData.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: profileData.social.twitter, label: 'Twitter' },
  { icon: Mail, href: `mailto:${profileData.email}`, label: 'Email' },
];

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/">
              <span 
                className="font-mono text-xl font-bold text-foreground neon-text-pink cursor-pointer"
                data-testid="link-footer-logo"
              >
                AK<span className="text-neon-cyan">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs" data-testid="text-footer-tagline">
              {profileData.tagline}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm font-semibold text-foreground uppercase tracking-wider" data-testid="text-footer-quicklinks-heading">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span 
                      className="text-muted-foreground hover:text-neon-cyan transition-colors text-sm cursor-pointer"
                      data-testid={`link-footer-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm font-semibold text-foreground uppercase tracking-wider" data-testid="text-footer-connect-heading">
              Connect
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md bg-card border border-border/50 text-muted-foreground hover:text-neon-pink hover:border-neon-pink/50 transition-all duration-200 hover-elevate"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm" data-testid="text-footer-copyright">
              {currentYear} {profileData.name}. All rights reserved.
            </p>
            <p className="text-muted-foreground/60 text-xs font-mono" data-testid="text-footer-tech">
              Built with React + Three.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
