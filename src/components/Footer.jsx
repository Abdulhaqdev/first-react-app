import React from 'react';

const Footer = () => {
  const links = [
    { label: 'Home', href: '#' },
    { label: 'Categories', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ];

  return (
    <footer className="mt-16 border-t border-dark-border bg-dark-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#" className="text-lg font-bold text-white">
            NewsHub
          </a>
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-sm text-gray-400 transition hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex justify-center border-t border-dark-border pt-8">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} NewsHub. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
