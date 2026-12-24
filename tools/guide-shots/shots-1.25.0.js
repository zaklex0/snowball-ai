'use strict';

module.exports = async ({ main, page, shot }) => {
  await page.until('!!document.querySelector("#tabs .tab.on")');
  await main.ev("process.mainModule.require('electron').BrowserWindow.getAllWindows()[0].setContentSize(1280,820)");
  await page.ev("vsApi.saveProfile({ name: 'Гость' })");
  await page.send('Page.reload', {});
  await page.until("document.querySelector('#side-name')?.textContent === 'Гость'");
  await page.ev(`(() => {
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    document.querySelector('#capture-shortcut-notice').hidden = true;
    document.querySelector('#banner-close').click();
    document.querySelector('#menu-btn').click();
    document.querySelector('#menu [data-sub="theme"]').click();
    return true;
  })()`);
  await shot('01-theme', {
    profile: '#menu-btn',
    theme: '#menu [data-sub="theme"]',
    choices: '#menu [data-sub-of="theme"]'
  });
  await page.ev(`document.querySelector('#menu button[data-theme=dark]').click(); true`);
  await page.until("document.documentElement.dataset.theme === 'dark'");
  await page.ev(`document.querySelector('#menu-btn').click(); true`);
  await shot('02-dark', { page: '#view-home .home-heading', profile: '#menu-btn' });
  return shot.boxes;
};
