/**
 * EcoDB — localStorage-backed mini database for EcoTrade
 */
const EcoDB = (function () {

  const KEYS = {
    USERS:   'ecotrade_users',
    SESSION: 'ecotrade_session',
    NEXT_ID: 'ecotrade_next_id',
  };

  // ── Seed data ──────────────────────────────────────────────
  const SEED_USERS = [
    {
      id: 1,
      first_name: 'Juan',
      last_name: 'Dela Cruz',
      email: 'juan@example.com',
      password: 'password123',
      role: 'Seller',
      district: 'Poblacion',
      status: 'Active',
      joined: '2024-01-15',
    },
    {
      id: 2,
      first_name: 'Maria',
      last_name: 'Santos',
      email: 'maria@example.com',
      password: 'password123',
      role: 'Buyer',
      district: 'Buhangin',
      status: 'Active',
      joined: '2024-03-22',
    },
  ];

  function _init() {
    if (!localStorage.getItem(KEYS.USERS)) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(SEED_USERS));
    }
    if (!localStorage.getItem(KEYS.NEXT_ID)) {
      localStorage.setItem(KEYS.NEXT_ID, JSON.stringify({ user: SEED_USERS.length + 1 }));
    }
  }

  // ── Users ──────────────────────────────────────────────────
  function getUsers() {
    _init();
    return JSON.parse(localStorage.getItem(KEYS.USERS)) || [];
  }

  function saveUsers(users) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  }

  // ── Auth ───────────────────────────────────────────────────
  function login(email, password) {
    const users = getUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (user) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify({ id: user.id, email: user.email }));
    }
    return user || null;
  }

  function logout() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function getCurrentUser() {
    const session = localStorage.getItem(KEYS.SESSION);
    if (!session) return null;
    const { id } = JSON.parse(session);
    return getUsers().find(u => u.id === id) || null;
  }

  // ── ID helpers ─────────────────────────────────────────────
  function _getNextId() {
    _init();
    return JSON.parse(localStorage.getItem(KEYS.NEXT_ID));
  }

  function _saveNextId(ids) {
    localStorage.setItem(KEYS.NEXT_ID, JSON.stringify(ids));
  }

  // ── Public API ─────────────────────────────────────────────
  return {
    getUsers,
    saveUsers,
    login,
    logout,
    getCurrentUser,
    _getNextId,
    _saveNextId,
  };
})();