import React from 'react';

export const AUTHOR_URL = 'https://ai-aarti.com';

interface AuthorLinkProps {
  className?: string;
  children?: React.ReactNode;
}

export const AuthorLink: React.FC<AuthorLinkProps> = ({
  className = '',
  children = 'Aarti S Ravikumar',
}) => (
  <a
    href={AUTHOR_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
  >
    {children}
  </a>
);
