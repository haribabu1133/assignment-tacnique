const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

const DEPARTMENTS = [
  'Engineering',
  'Product Management',
  'UX/UI Design',
  'Marketing',
  'Sales Development',
  'Customer Success',
  'Human Resources',
  'Finance & Operations',
  'Data Science',
  'Legal'
];

/**
 * Maps JSONPlaceholder user response to dashboard user structure.
 */
export const mapApiUser = (user) => {
  const fullName = user.name || '';
  const nameParts = fullName.trim().split(/\s+/);
  
  let firstName = '';
  let lastName = '';
  
  if (nameParts.length === 1) {
    firstName = nameParts[0];
  } else if (nameParts.length > 1) {
    firstName = nameParts[0];
    lastName = nameParts.slice(1).join(' ');
  }

  // Use company name if it exists and looks like a department, otherwise assign a mock department based on ID
  let department = '';
  if (user.department) {
    department = user.department;
  } else {
    department = DEPARTMENTS[user.id % DEPARTMENTS.length];
  }

  return {
    id: user.id,
    firstName,
    lastName,
    email: user.email || '',
    department,
  };
};

/**
 * Fetch all users from mock API
 */
export const getUsers = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }
  const data = await response.json();
  return data.map(mapApiUser);
};

/**
 * Add a new user (simulate post)
 */
export const createUser = async (userData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: `${userData.firstName} ${userData.lastName}`.trim(),
      email: userData.email,
      // Pass other fields to check in response
      department: userData.department,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create user: ${response.statusText}`);
  }

  const data = await response.json();
  // JSONPlaceholder returns { id: 11, name: "...", email: "..." }
  return {
    ...userData,
    id: data.id, // Will be 11 or similar
  };
};

/**
 * Update user details (simulate put/patch)
 */
export const updateUser = async (id, userData) => {
  // If the user was added locally, its ID might be > 10.
  // JSONPlaceholder only has users 1-10. Calling PUT/PATCH on id > 10 will fail with 404.
  // So we mock a successful network call for custom local users.
  if (id > 10) {
    await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate network latency
    return { id, ...userData };
  }

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id,
      name: `${userData.firstName} ${userData.lastName}`.trim(),
      email: userData.email,
      department: userData.department,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to update user: ${response.statusText}`);
  }

  const data = await response.json();
  return {
    ...userData,
    id: data.id || id,
  };
};

/**
 * Delete user (simulate delete)
 */
export const deleteUser = async (id) => {
  // If ID > 10, it's local only, mock network success.
  if (id > 10) {
    await new Promise((resolve) => setTimeout(resolve, 200)); // Simulate latency
    return true;
  }

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete user: ${response.statusText}`);
  }

  return true;
};

export { DEPARTMENTS };
