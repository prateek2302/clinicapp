import { useAuthStore } from '../src/store/useAuthStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ isLoggedIn: false, role: 'receptionist' });
  });

  it('starts logged out with the receptionist role', () => {
    const { isLoggedIn, role } = useAuthStore.getState();
    expect(isLoggedIn).toBe(false);
    expect(role).toBe('receptionist');
  });

  it('logs in with the default role', () => {
    useAuthStore.getState().login();
    expect(useAuthStore.getState()).toMatchObject({ isLoggedIn: true, role: 'receptionist' });
  });

  it('logs in with an explicit role', () => {
    useAuthStore.getState().login('doctor');
    expect(useAuthStore.getState()).toMatchObject({ isLoggedIn: true, role: 'doctor' });
  });

  it('logs out', () => {
    useAuthStore.getState().login('patient');
    useAuthStore.getState().logout();
    expect(useAuthStore.getState().isLoggedIn).toBe(false);
  });
});
