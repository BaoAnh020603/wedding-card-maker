import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

const Navbar = () => {
  const { t } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <Heart size={28} fill="#d4af37" color="#d4af37" />
          <span>Wedding Cards</span>
        </Link>

        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <Link to="/templates" className="nav-link">
                <LayoutTemplate size={20} />
                {t('nav.templates')}
              </Link>
              <Link to="/my-cards" className="nav-link">
                <FolderHeart size={20} />
                {t('nav.myCards')}
              </Link>
              <LanguageSwitcher />
              <div className="navbar-user">
                <span className="user-name">{user?.name}</span>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  <LogOut size={18} />
                  {t('nav.logout')}
                </button>
              </div>
            </>
          ) : (
            <>
              <LanguageSwitcher />
              <Link to="/login" className="btn btn-outline">
                {t('nav.login')}
              </Link>
              <Link to="/register" className="btn btn-primary">
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};