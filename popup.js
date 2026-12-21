'use strict';
const $ = id => document.getElementById(id);
let requestNumber = 0;
function reset() {
  $('session').value = '';
  $('accessToken').value = '';
  $('refreshToken').value = '';
  $('cookie').value = '';
  $('copySession').disabled = true;
  $('copyAccessToken').disabled = true;
  $('copyRefreshToken').disabled = true;
  $('copyCookie').disabled = true;
}
async function readCurrent() {
  const request = ++requestNumber;
  reset();
  $('status').textContent = '正在读取当前网站…';
  try {
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
    const url = new URL(tab?.url || '');
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('unsupported');
    $('site').textContent = url.hostname;
    $('site').title = url.origin;
    const stores = await chrome.cookies.getAllCookieStores();
    const store = stores.find(s => s.tabIds.includes(tab.id));
    const details = {url:tab.url};
    if (store) details.storeId = store.id;
    const all = await chrome.cookies.getAll(details);
    if (request !== requestNumber) return;
    const rows = all.filter(c => !c.partitionKey).sort((a,b) => b.path.length-a.path.length);
    // Do not mislabel unrelated tokens as sessionid.
    const session = rows.find(c => c.name === 'sessionid')
      || rows.find(c => c.name.toLowerCase() === 'sessionid');
    $('session').value = session?.value || '';
    $('session').placeholder = '当前网站未找到 sessionid';
    const accessToken = rows.find(c => /^access[_-]?token$/i.test(c.name));
    $('accessToken').value = accessToken?.value || '';
    $('accessToken').placeholder = accessToken ? '' : '当前网站未找到 Access Token';
    const refreshToken = rows.find(c => /^refresh[_-]?token$/i.test(c.name));
    $('refreshToken').value = refreshToken?.value || '';
    $('refreshToken').placeholder = refreshToken ? '' : '当前网站未找到 Refresh Token';
    $('cookie').value = rows.map(c => c.name+'='+c.value).join('; ');
    $('cookie').placeholder = '当前网址没有可读取的 Cookie';
    $('copySession').disabled = !session?.value;
    $('copyAccessToken').disabled = !accessToken?.value;
    $('copyRefreshToken').disabled = !refreshToken?.value;
    $('copyCookie').disabled = !rows.length;
    $('status').textContent = rows.length
      ? '不要分享登录凭据。复制后请注意系统剪贴板历史。'
      : '请确认已登录；不是所有网站都有 sessionid。';
  } catch {
    if (request !== requestNumber) return;
    reset();
    $('session').placeholder = '无法读取';
    $('accessToken').placeholder = '无法读取';
    $('refreshToken').placeholder = '无法读取';
    $('cookie').placeholder = '请在普通网站页面打开扩展';
    $('status').textContent = '请检查扩展网站访问权限；浏览器设置页等特殊页面不支持。';
  }
}
async function copy(id, label) {
  const field = $(id);
  if (!field.value) return;
  try {
    await navigator.clipboard.writeText(field.value);
    $('status').textContent = label + ' 已复制';
  } catch {
    field.focus(); field.select();
    $('status').textContent = '请按 Ctrl+C 复制已选内容';
  }
}
$('refresh').addEventListener('click', readCurrent);
$('copySession').addEventListener('click', () => copy('session', 'sessionid'));
$('copyAccessToken').addEventListener('click', () => copy('accessToken', 'Access Token'));
$('copyRefreshToken').addEventListener('click', () => copy('refreshToken', 'Refresh Token'));
$('copyCookie').addEventListener('click', () => copy('cookie', 'Cookie'));
readCurrent();
