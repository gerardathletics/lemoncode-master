import { expect, test } from '@playwright/test';

test('inicia sesión y muestra los módulos con credenciales válidas', async ({
  page,
}) => {
  // Arrange
  await page.goto('/login');

  // Act
  await page.getByLabel('Usuario *').fill('admin');
  await page.getByLabel('Contraseña *').fill('test');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assert
  await expect(page).toHaveURL(/#\/submodule-list$/);
  await expect(page.getByText('Proyectos', { exact: true })).toBeVisible();
});

test('muestra un error y permanece en el login si la contraseña es incorrecta', async ({
  page,
}) => {
  await page.goto('/#/login');

  await page.getByLabel('Usuario *').fill('admin');
  await page.getByLabel('Contraseña *').fill('incorrecta');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Usuario y/o password no válidos', { exact: true })
  ).toBeVisible();
  await expect(page).toHaveURL(/#\/login$/);
});
