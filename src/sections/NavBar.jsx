import { memo } from 'react';

const NavBar = memo(() => {
  return (
    <nav>
      <img src="/images/nav-logo.svg" alt="GTA VI" className="scale-90" loading="eager" decoding="async" />
      <img src="/images/menu.svg" alt="Menu" className="w-10" loading="eager" decoding="async" />
    </nav>
  );
});

NavBar.displayName = 'NavBar';
export default NavBar;