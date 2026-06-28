import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { UserTable } from './components/UserTable';
import { UserCard } from './components/UserCard';
import { UserModal } from './components/UserModal';
import { TableSkeleton, CardSkeleton } from './components/Skeleton';
import { ToastContainer } from './components/Toast';
import { Pagination } from './components/Pagination';
import { ConfirmDialog } from './components/ConfirmDialog';
import * as api from './services/api';
import './styles/dashboard.css';

function App() {
  // --- Data and Loading State ---
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // --- Search, Filter & Sort States ---
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });
  const [sortState, setSortState] = useState({
    key: 'id',
    direction: 'asc'
  });

  // --- Pagination States ---
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // --- Layout Preferences ---
  const [viewMode, setViewMode] = useState('table');
  const [theme, setTheme] = useState(() => {
    // Detect system theme or load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // --- Modal & Toast States ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [toasts, setToasts] = useState([]);

  // --- Confirm Delete Dialog State ---
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, userId: null, userName: '' });

  // --- Toast Trigger Helper ---
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Theme Effect ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // --- Fetch Initial Users ---
  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await api.getUsers();
      setUsers(data);
      addToast('Successfully synced with user database.', 'success');
    } catch (error) {
      console.error(error);
      addToast(error.message || 'Failed to fetch user database.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // --- Filter and Sort Core Pipeline ---
  const processedUsers = useMemo(() => {
    let result = [...users];

    // 1. Search Query Filter (Searches across all fields)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (user) =>
          user.firstName?.toLowerCase().includes(query) ||
          user.lastName?.toLowerCase().includes(query) ||
          user.email?.toLowerCase().includes(query) ||
          user.department?.toLowerCase().includes(query)
      );
    }

    // 2. Specific Popover Filters (First Name, Last Name, Email, Department)
    if (filters.firstName.trim()) {
      const fName = filters.firstName.toLowerCase().trim();
      result = result.filter((u) => u.firstName?.toLowerCase().includes(fName));
    }
    if (filters.lastName.trim()) {
      const lName = filters.lastName.toLowerCase().trim();
      result = result.filter((u) => u.lastName?.toLowerCase().includes(lName));
    }
    if (filters.email.trim()) {
      const email = filters.email.toLowerCase().trim();
      result = result.filter((u) => u.email?.toLowerCase().includes(email));
    }
    if (filters.department) {
      result = result.filter((u) => u.department === filters.department);
    }

    // 3. Sorting logic
    const { key, direction } = sortState;
    result.sort((a, b) => {
      let valA = a[key];
      let valB = b[key];

      // Handle cases where string comparisons should be case-insensitive
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, searchQuery, filters, sortState]);

  // --- Paginated Subset ---
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedUsers.slice(startIndex, startIndex + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  // --- Handlers for Toolbar & Sorting ---
  const handleSortChange = (key, direction) => {
    setSortState({ key, direction: direction || 'asc' });
  };

  const handleToolbarSortChange = (key, direction) => {
    setSortState({ key, direction });
  };

  // --- CRUD Operation Handlers ---

  const handleOpenAddModal = () => {
    setUserToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setUserToEdit(user);
    setIsModalOpen(true);
  };

  const handleSaveUser = async (formData) => {
    setIsSaving(true);
    const isEditing = !!formData.id;

    try {
      if (isEditing) {
        // Edit User
        const updatedUser = await api.updateUser(formData.id, formData);
        setUsers((prev) =>
          prev.map((u) => (u.id === formData.id ? updatedUser : u))
        );
        addToast(`Successfully updated details for ${formData.firstName}.`, 'success');
      } else {
        // Create User
        const createdUser = await api.createUser(formData);
        
        // Assign a unique local ID (Vite returns standard mock IDs like 11)
        // Ensure no collision if users keep adding local entries
        const existingIds = users.map((u) => u.id);
        const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
        const finalUser = {
          ...createdUser,
          id: Math.max(createdUser.id, maxId + 1),
        };

        setUsers((prev) => [finalUser, ...prev]);
        addToast(`Successfully added user ${formData.firstName} ${formData.lastName}.`, 'success');
        
        // Confetti burst for celebrating new user creation!
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 }
        });
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      addToast(error.message || 'Operation failed. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteUser = (id) => {
    const targetUser = users.find((u) => u.id === id);
    const name = targetUser ? `${targetUser.firstName} ${targetUser.lastName}` : 'this user';
    setConfirmDialog({ isOpen: true, userId: id, userName: name });
  };

  const handleConfirmDelete = async () => {
    const { userId, userName } = confirmDialog;
    setConfirmDialog({ isOpen: false, userId: null, userName: '' });
    try {
      await api.deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      addToast(`User ${userName} deleted successfully.`, 'success');
    } catch (error) {
      console.error(error);
      addToast(error.message || `Failed to delete ${userName}.`, 'error');
    }
  };

  const handleCancelDelete = () => {
    setConfirmDialog({ isOpen: false, userId: null, userName: '' });
  };

  // Reset pagination page when filters or searches modify results length
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  return (
    <div className="dashboard-layout">
      {/* Header with quick stats */}
      <Header users={users} theme={theme} toggleTheme={toggleTheme} />

      {/* Main dashboard content */}
      <main className="dashboard-main">
        {/* Toolbar: Search, Filters popup trigger, views and sort selectors */}
        <Toolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filters}
          onFilterChange={setFilters}
          sortState={sortState}
          onSortChange={handleToolbarSortChange}
          onAddClick={handleOpenAddModal}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* User Content Representation Area */}
        <div className="dashboard-content-area">
          {isLoading ? (
            viewMode === 'table' ? <TableSkeleton rows={pageSize} /> : <CardSkeleton count={6} />
          ) : viewMode === 'table' ? (
            <UserTable
              users={paginatedUsers}
              sortState={sortState}
              onSortChange={handleSortChange}
              onEditClick={handleOpenEditModal}
              onDeleteClick={handleDeleteUser}
            />
          ) : (
            <UserCard
              users={paginatedUsers}
              onEditClick={handleOpenEditModal}
              onDeleteClick={handleDeleteUser}
            />
          )}

          {/* Pagination Controls */}
          {!isLoading && processedUsers.length > 0 && (
            <Pagination
              totalItems={processedUsers.length}
              currentPage={currentPage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
            />
          )}
        </div>
      </main>

      {/* Add / Edit Form Dialog Modal */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userToEdit={userToEdit}
        onSave={handleSaveUser}
        isSaving={isSaving}
      />

      {/* Custom Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title="Delete User"
        message={`Are you sure you want to permanently delete ${confirmDialog.userName}? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onCloseToast={removeToast} />
    </div>
  );
}

export default App;
