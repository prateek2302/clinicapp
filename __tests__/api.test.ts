import { api } from '../src/utils/api';

const mockFetch = (ok: boolean, body: unknown) => {
  (global as any).fetch = jest.fn().mockResolvedValue({ ok, json: async () => body });
  return (global as any).fetch as jest.Mock;
};

describe('api client', () => {
  it('posts credentials to the login endpoint', async () => {
    const fetchMock = mockFetch(true, { token: 't', user: { id: '1', email: 'a@b.c', name: 'A', role: 'doctor' } });
    const res = await api.login('a@b.c', 'secret');
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/auth\/login$/);
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({ email: 'a@b.c', password: 'secret' });
    expect(res.token).toBe('t');
  });

  it('encodes the patient search query', async () => {
    const fetchMock = mockFetch(true, []);
    await api.getPatients('john doe');
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/patients\?q=john%20doe$/);
  });

  it('fetches all patients when there is no query', async () => {
    const fetchMock = mockFetch(true, []);
    await api.getPatients();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/patients$/);
  });

  it('throws the server message when a request fails', async () => {
    mockFetch(false, { message: 'Invalid credentials' });
    await expect(api.login('x', 'y')).rejects.toThrow('Invalid credentials');
  });

  it('falls back to a default error message', async () => {
    mockFetch(false, {});
    await expect(api.getAppointments()).rejects.toThrow('API request failed');
  });
});
