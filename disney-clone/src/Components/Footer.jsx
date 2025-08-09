import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10">
      <p className="text-sm">&copy; {new Date().getFullYear()} Disney+ Hotstar Clone. All rights reserved.</p>
      <p className="text-xs mt-1">This is a student project for Phase 1 submission.</p>
    </footer>
  );
}

export default Footer;