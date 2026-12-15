import {useEffect, useRef, useState} from 'react';
import BurgerIcon from '@/components/NavBar/BurgerIcon';
import Navbar from '@/components/NavBar/Navbar';

const NAV_PANEL_ID = 'main-navigation';

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', closeOnOutsideClick);

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
    };
  }, []);

  return (
    <nav ref={navRef} className="navbar" aria-label="Main">
      <BurgerIcon
        open={open}
        controls={NAV_PANEL_ID}
        onToggle={() => setOpen(isOpen => !isOpen)}
      />
      <Navbar id={NAV_PANEL_ID} open={open} onClose={() => setOpen(false)} />
      <style jsx>
        {`
          .navbar {
            position: fixed;
            width: 320px;
            background-color: #051923;
            height: 100vh;
            z-index: 2;
          }
          @media (max-width: 1199.98px) {
            .navbar {
              width: 80px;
            }
          }
          @media (max-width: 767.98px) {
            .navbar {
              height: 60px;
              width: 100%;
              z-index: 2;
            }
          }
        `}
      </style>
    </nav>
  );
};

export default NavBar;
