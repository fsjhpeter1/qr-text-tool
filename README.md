# qr-text-tool

Build the text payloads that go inside QR codes: Wi-Fi join, vCard
contact, phone, SMS, email, and geo location. Feed the returned string
to any QR encoder. No network, no dependencies.

```js
import { wifiQr, vcardQr } from 'qr-text-tool';
wifiQr({ ssid: 'Home', password: 'secret' });
// 'WIFI:T:WPA;S:Home;P:secret;;'
vcardQr({ name: '王小明', phone: '0912345678' });
// 'BEGIN:VCARD\nVERSION:3.0\nFN:王小明\nTEL:0912345678\nEND:VCARD'
```

Special characters in SSIDs/passwords and vCard fields are escaped
following the common QR payload conventions.

## Test

```bash
npm test
```

## License

MIT
