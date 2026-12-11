import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, Drawer, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (path) => (location.pathname === path ? 'active' : '');

  const closeDrawer = () => setDrawerOpen(false);

  const navItems = (
    <>
      <li>
        <Link to="/" className={isActive('/')} onClick={closeDrawer}>
          Home
        </Link>
      </li>
      <li>
        <Link to="/products" className={isActive('/products')} onClick={closeDrawer}>
          Products
        </Link>
      </li>
      <li>
        <Link to="/services" className={isActive('/services')} onClick={closeDrawer}>
          Services
        </Link>
      </li>
      <li>
        <Link to="/about" className={isActive('/about')} onClick={closeDrawer}>
          About
        </Link>
      </li>
      <li>
        <Link to="/contact" className={`btn-primary ${isActive('/contact')}`} onClick={closeDrawer}>
          Contact Us
        </Link>
      </li>
    </>
  );

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo" onClick={closeDrawer}>
          <img src={`${import.meta.env.BASE_URL}assets/logos/logo.jpg`} alt="Sharp Computers Logo" />
        </Link>
        <nav className="navbar">
          <ul className="nav-links nav-links--desktop">{navItems}</ul>

          <button
            type="button"
            className={`hamburger ${drawerOpen ? 'active' : ''}`}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={closeDrawer}
            className="nav-drawer-root"
            PaperProps={{ className: 'nav-drawer-paper' }}
            ModalProps={{ keepMounted: true }}
          >
            <Box className="nav-drawer">
              <IconButton
                className="nav-drawer-close"
                onClick={closeDrawer}
                aria-label="Close menu"
                size="small"
              >
                <CloseIcon />
              </IconButton>
              <ul className="nav-links nav-links--drawer">
                {navItems}
              </ul>
            </Box>
          </Drawer>
        </nav>
      </div>
    </header>
  );
};

export default Header;