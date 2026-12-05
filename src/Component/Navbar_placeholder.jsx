import './Navbar_placeholder.css';

function scrollToSection(event) {
  const sectionId = event.currentTarget.hash.slice(1);
  const section = document.getElementById(sectionId);

  if (!section) return;

  event.preventDefault();
  section.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

const Navbar = () => {
  const linkProps = { onClick: scrollToSection };

  return (
    <header className="navbar">
      <a className="navbar-name" href="#top" {...linkProps}>Darcy Nicole Bartolome</a>
      <nav aria-label="Main navigation">
        <ul className="navbar-links">
          <li><a href="#about" {...linkProps}>About Me</a></li>
          <li><a href="#skills" {...linkProps}>Skills</a></li>
          <li><a href="#selected-works" {...linkProps}>Selected Works</a></li>
          <li><a href="#contact" {...linkProps}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
