export type Role = 'Guest' | 'Editor' | 'Admin';

export interface UserState {
  isAuthenticated: boolean;
  role: 'Guest' | 'Editor' | 'Admin';
}

const savedRole = localStorage.getItem('rol') as UserState['role'] | null;

let user: UserState = {
  isAuthenticated: false,
  role: savedRole ?? 'Guest',
};

export function getCurrentUser() {
  return user;
}

export function setCurrentUser(newUser: UserState) {
  user = newUser;
}

export function setUser(isAuthenticated: boolean, userRol: Role) {
  const newUser: UserState = {
    isAuthenticated,
    role: userRol,
  };

  user = newUser;
  localStorage.setItem('rol', userRol);

  return newUser;
}
