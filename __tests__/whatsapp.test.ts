import { Alert, Linking } from 'react-native';
import { sendWhatsAppMessage, sendBillOnWhatsApp } from '../src/utils/whatsapp';

jest.mock('react-native-fs', () => ({}));

const flush = () => new Promise(resolve => setImmediate(resolve));

describe('whatsapp helpers', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('adds the India country code to 10-digit numbers and strips symbols', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    sendWhatsAppMessage('98765-43210', 'Hello there');
    await flush();
    expect(open).toHaveBeenCalledWith('whatsapp://send?phone=919876543210&text=Hello%20there');
  });

  it('keeps numbers that already include a country code', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    sendWhatsAppMessage('+91 98765 43210', 'Hi');
    await flush();
    expect(open.mock.calls[0][0]).toContain('phone=919876543210');
  });

  it('alerts when WhatsApp is not installed', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(false);
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    sendWhatsAppMessage('9876543210', 'Hi');
    await flush();
    expect(alert).toHaveBeenCalledWith('WhatsApp not installed', 'Please install WhatsApp');
  });

  it('includes the invoice id and amount in a bill message', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    sendBillOnWhatsApp('9876543210', 'INV-12', 750);
    await flush();
    const url = decodeURIComponent(open.mock.calls[0][0] as string);
    expect(url).toContain('INV-12');
    expect(url).toContain('750');
  });
});
