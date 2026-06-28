const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const DEPARTMENTS = [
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
 * Indian name override table.
 * Each entry maps to one of the 10 users returned by JSONPlaceholder (id 1–10).
 * Emails follow the pattern: firstname.lastname@company.in
 */
const INDIAN_USERS = {
  1:  { firstName: 'Tharun',    lastName: 'Reddy',     email: 'tharun.reddy@techcorp.in',      department: 'Engineering' },
  2:  { firstName: 'Vasu',      lastName: 'Krishnan',  email: 'vasu.krishnan@techcorp.in',     department: 'Product Management' },
  3:  { firstName: 'Rishi',     lastName: 'Sharma',    email: 'rishi.sharma@techcorp.in',      department: 'UX/UI Design' },
  4:  { firstName: 'Hari',      lastName: 'Babu',      email: 'hari.babu@techcorp.in',         department: 'Marketing' },
  5:  { firstName: 'Sathish',   lastName: 'Kumar',     email: 'sathish.kumar@techcorp.in',     department: 'Sales Development' },
  6:  { firstName: 'Prashanth', lastName: 'Nair',      email: 'prashanth.nair@techcorp.in',    department: 'Customer Success' },
  7:  { firstName: 'Venu',      lastName: 'Gopal',     email: 'venu.gopal@techcorp.in',        department: 'Human Resources' },
  8:  { firstName: 'Aravind',   lastName: 'Menon',     email: 'aravind.menon@techcorp.in',     department: 'Finance & Operations' },
  9:  { firstName: 'Sujith',    lastName: 'Pillai',    email: 'sujith.pillai@techcorp.in',     department: 'Data Science' },
  10: { firstName: 'Karthick',  lastName: 'Rajan',     email: 'karthick.rajan@techcorp.in',    department: 'Legal' },
};

/**
 * Maps a raw JSONPlaceholder user to our dashboard user structure.
 * If the ID is in the override table (1–10), use Indian names.
 * Locally added users (id > 10) pass through as-is.
 */
export const mapApiUser = (user) => {
  // If we have an Indian name override for this ID, use it
  if (INDIAN_USERS[user.id]) {
    return {
      id: user.id,
      ...INDIAN_USERS[user.id],
    };
  }

  // Fallback for any user outside the 1–10 range (locally added users)
  const fullName = user.name || '';
  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  const department = user.department || DEPARTMENTS[user.id % DEPARTMENTS.length];

  return {
    id: user.id,
    firstName,
    lastName,
    email: user.email || '',
    department,
  };
};

/**
 * Fetch all users from JSONPlaceholder, then remap to Indian names.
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
 * Add a new user (simulate POST — JSONPlaceholder always returns id: 11).
 */
export const createUser = async (userData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: `${userData.firstName} ${userData.lastName}`.trim(),
      email: userData.email,
      department: userData.department,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create user: ${response.statusText}`);
  }

  const data = await response.json();
  return {
    ...userData,
    id: data.id, // Will be 11 from JSONPlaceholder
  };
};

/**
 * Update user details (simulate PUT).
 * IDs > 10 are local-only — skip the real network call.
 */
export const updateUser = async (id, userData) => {
  if (id > 10) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { id, ...userData };
  }

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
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
  return { ...userData, id: data.id || id };
};

/**
 * Delete user (simulate DELETE).
 * IDs > 10 are local-only — mock the network call.
 */
export const deleteUser = async (id) => {
  if (id > 10) {
    await new Promise((resolve) => setTimeout(resolve, 200));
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
