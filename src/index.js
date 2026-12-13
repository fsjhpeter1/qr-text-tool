const escWifi=s=>String(s).replace(/([\\;,:"])/g,'\\$1');
export function wifiQr({ssid,password='',security='WPA',hidden=false}={}){
  if(!ssid) throw new RangeError('ssid is required');
  const type=security==='nopass'?'nopass':security;
  let out=`WIFI:T:${type};S:${escWifi(ssid)};`;
  if(type!=='nopass') out+=`P:${escWifi(password)};`;
  if(hidden) out+='H:true;';
  return out+';';
}
const escV=s=>String(s).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/([,;])/g,'\\$1');
export function vcardQr({name,phone='',email='',org='',url=''}={}){
  if(!name) throw new RangeError('name is required');
  const lines=['BEGIN:VCARD','VERSION:3.0',`FN:${escV(name)}`];
  if(org) lines.push(`ORG:${escV(org)}`);
  if(phone) lines.push(`TEL:${escV(phone)}`);
  if(email) lines.push(`EMAIL:${escV(email)}`);
  if(url) lines.push(`URL:${escV(url)}`);
  lines.push('END:VCARD');
  return lines.join('\n');
}
export const telQr=phone=>`tel:${String(phone).replace(/[\s-]/g,'')}`;
export const smsQr=(phone,body='')=>`SMSTO:${String(phone).replace(/[\s-]/g,'')}:${body}`;
export const mailQr=(email,subject='',body='')=>{
  const q=new URLSearchParams();
  if(subject) q.set('subject',subject);
  if(body) q.set('body',body);
  const s=q.toString();
  return `mailto:${email}`+(s?`?${s}`:'');
};
export const geoQr=(lat,lng)=>`geo:${lat},${lng}`;
