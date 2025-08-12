describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp({ delete: true });
  });

  it('should login with valid credentials', async () => {
    await element(by.id('username-input')).typeText('testuser');
    await element(by.id('password-input')).typeText('123456');
    await element(by.id('remember-switch')).tap();
    await element(by.id('login-title')).tap();
    await element(by.id('login-button')).tap();
    await expect(element(by.text('Kayıtlar'))).toBeVisible();
  });
  it('should go to add screen and add a new item', async () => {
    await element(by.id('go-add-button')).tap();

    await element(by.id('title-input')).typeText('Deneme Başlık');
    await element(by.id('description-input')).typeText('Bu bir açıklamadır');
    await element(by.id('save-button')).tap();
    await expect(element(by.text('Deneme Başlık'))).toBeVisible();
    await expect(element(by.text('Genel'))).toBeVisible();
  });
   it('should filter the list by search text', async () => {
    await element(by.id('search-input')).typeText('Deneme');
    await expect(element(by.text('Deneme Başlık'))).toBeVisible();
    await expect(element(by.text('Genel'))).toBeVisible();
    await element(by.id('search-input')).replaceText('');
  });
});



