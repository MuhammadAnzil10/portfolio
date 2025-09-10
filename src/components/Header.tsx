import { navItems } from "../constants/navItems";
import { userDetails } from "../data/userDetails";

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-white tracking-wider">
            {userDetails.name.split(' ').map(n => n[0]).join('')}
          </div>
          <nav className="hidden md:flex space-x-4">
            {navItems.map(item => (
              <a
                key={item}
                href={`#${item}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-300 capitalize ${
                  activeSection === item
                    ? 'text-white bg-gray-800'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
    