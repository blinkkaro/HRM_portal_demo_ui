import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Admin from './Navigation/Admin';
import Leader from './Navigation/Leader';
import Employee from './Navigation/Employee';

const SideBar = ({ isSidebarMini }) => {
  const { user } = useSelector(state => state.authSlice);

  return (
    <div className={`main-sidebar ${isSidebarMini ? 'sidebar-mini' : ''}`}>
      <aside id="sidebar-wrapper">
        {/* Brand */}
        <div className="sidebar-brand" style={{ padding: '2px 24px 16px', borderBottom: '1px solid var(--border)' }}>
          <NavLink
            to="/home"
            style={{
              display: 'flex',
              alignItems: 'center',
              // gap: '10px',
              textDecoration: 'none',
              color: 'var(--primary)',
              fontWeight: 700,
              fontSize: '16px',
              letterSpacing: '-0.3px',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {/* <span style={{
              width: '32px', height: '12px',
              background: 'var(--primary)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '14px', fontWeight: 800, flexShrink: 0
            }}>
              TM
            </span> */}
            Target Management
          </NavLink>
        </div>

        <div className="sidebar-brand sidebar-brand-sm" style={{padding: '20px 10px 16px'}}>
          <NavLink to="/home" style={{ textDecoration: 'none' }}>
            <span style={{
              width: '32px', height: '32px',
              background: 'var(--primary)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '14px', fontWeight: 800
            }}>
              TM
            </span>
          </NavLink>
        </div>

        {/* Role-based navigation */}
        <nav style={{ padding: '12px 0', flex: 1 }}>
          {(user.type === 'Admin') ? <Admin /> : (user.type === 'Leader') ? <Leader /> : <Employee />}
        </nav>

      </aside>
    </div>
  );
};

export default SideBar;