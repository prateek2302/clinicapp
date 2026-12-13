import { Alert, Linking } from 'react-native';
import { generateUPIQRData, payWithUPIApp } from '../src/utils/payment';

jest.mock('react-native-razorpay', () => ({ open: jest.fn() }));

describe('generateUPIQRData', () => {
  it('builds a UPI payment string with the default VPA', () => {
    expect(generateUPIQRData(500)).toBe('upi://pay?pa=clinic@upi&pn=ClinicApp&am=500&cu=INR');
  });

  it('uses a custom UPI id', () => {
    expect(generateUPIQRData(250, 'doc@bank')).toContain('pa=doc@bank');
  });
});

describe('payWithUPIApp', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('opens the payment app when it is installed', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await payWithUPIApp('gpay', 300);
    expect(open).toHaveBeenCalledTimes(1);
    expect(open.mock.calls[0][0]).toContain('gpay://upi/pay?');
    expect(open.mock.calls[0][0]).toContain('am=300');
  });

  it('prompts to install when the app is missing', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(false);
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await payWithUPIApp('phonepe', 100);
    expect(alert).toHaveBeenCalledWith(
      'PhonePe is not installed',
      expect.any(String),
      expect.any(Array),
    );
  });

  it('shows an error alert when opening fails', async () => {
    jest.spyOn(Linking, 'canOpenURL').mockRejectedValue(new Error('boom'));
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await payWithUPIApp('paytm', 100);
    expect(alert).toHaveBeenCalledWith('Payment app unavailable', 'Unable to open Paytm.');
  });
});
