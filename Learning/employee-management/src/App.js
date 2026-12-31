import { useEffect, useState } from 'react';
import './App.css';
import users from './data/users.json';
import User from './components/User';
import UserDetail from './components/UserDetail';

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (!selectedUser) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedUser(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedUser]);

  const closeDetail = () => setSelectedUser(null);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-content">
          <p className="site-brand">Employee Management</p>
          <p className="site-tagline">Thông tin và hồ sơ nhân viên</p>
        </div>
      </header>

      <main className="App">
        <h1>Quản lý nhân viên</h1>
        <section className="user-list" aria-label="Danh sách nhân viên">
          {users.map((user) => (
            <User key={user.code} user={user} onOpenDetail={setSelectedUser} />
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Employee Management</p>
      </footer>

      <UserDetail user={selectedUser} onClose={closeDetail} />
    </div>
  );
}

export default App;
