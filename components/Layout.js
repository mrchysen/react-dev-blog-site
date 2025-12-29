import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

const Layout = ({ children, title = 'My Blog Website' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} - My Blog Website</title>
      </Head>

      <header>
        <nav className="navbar navbar-expand-sm navbar-toggleable-sm navbar-light bg-white border-bottom box-shadow mb-3">
          <div className="container">
            <Link className="navbar-brand" href="/">My Blog Website</Link>
            <button
              className="navbar-toggler"
              type="button"
              onClick={toggleMenu}
              aria-controls="navbarSupportedContent"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className={`navbar-collapse collapse ${isMenuOpen ? 'show' : ''} d-sm-inline-flex justify-content-between`}>
              <ul className="navbar-nav flex-grow-1">
                <li className="nav-item">
                  <Link className="nav-link" href="/">Блог</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/admin/posts">Админка</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <div className="container flex-grow-1">
        <main role="main" className="pb-3">
          {children}
        </main>
      </div>

      <footer className="border-top footer text-muted mt-auto py-4">
        <div className="container">
          &copy; 2025 - My Blog Website - <Link href="/admin/posts">Admin</Link>
        </div>
      </footer>
    </div>
  );
};

export default Layout;