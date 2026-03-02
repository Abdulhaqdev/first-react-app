import React from 'react';

const Nav = () => {
  const links = [
    { label: 'Home', href: '#' },
    { label: 'Categories', href: '#' },
    { label: 'Tech', href: '#' },
    { label: 'Science', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-dark-border bg-dark-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <a href="#" className="text-xl font-bold text-white transition hover:text-accent">
          NewsHub
        </a>
        <ul className="flex items-center gap-8">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm font-medium text-gray-300 transition hover:text-accent hover:underline underline-offset-4"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
