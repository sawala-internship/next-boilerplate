import { expect, test } from '@playwright/test'

test('overview, guide, and mobile navigation remain usable', async ({
  page,
}) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: 'A good place to build.' }),
  ).toBeVisible()
  await page
    .getByRole('link', { name: 'Developer guide', exact: true })
    .last()
    .click()
  await expect(
    page.getByRole('heading', { name: 'Build with a shared playbook.' }),
  ).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page
    .getByRole('dialog')
    .getByRole('link', { name: 'Example feature' })
    .click()
  await expect(
    page.getByRole('heading', { name: 'A little practice. A real pattern.' }),
  ).toBeVisible()
  await expect(page.getByRole('dialog')).not.toBeVisible()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true)
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('class', /dark|light/)
})

test('create, persist, edit, cancel delete, and delete a task', async ({
  page,
}) => {
  await page.goto('/tasks')
  await expect(
    page.getByText('Get to know the codebase', { exact: true }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'New task' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Create task', exact: true }).click()
  await expect(dialog.getByRole('alert')).toHaveText(
    'Use at least 3 characters.',
  )
  await dialog.getByLabel('Title').fill('My first contribution')
  await dialog.getByLabel('Description').fill('A full vertical slice')
  await dialog.getByRole('button', { name: 'Create task', exact: true }).click()
  await expect(dialog).not.toBeVisible()
  await expect(
    page.getByText('My first contribution', { exact: true }),
  ).toBeVisible()
  await page.reload()
  await expect(
    page.getByText('My first contribution', { exact: true }),
  ).toBeVisible()
  await page
    .getByRole('button', { name: 'Edit My first contribution', exact: true })
    .click()
  await dialog.getByLabel('Title').fill('Reviewed contribution')
  await dialog.getByRole('button', { name: 'Save changes' }).click()
  await expect(
    page.getByText('Reviewed contribution', { exact: true }),
  ).toBeVisible()
  await page
    .getByRole('button', { name: 'Delete Reviewed contribution', exact: true })
    .click()
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Cancel' })
    .click()
  await expect(
    page.getByText('Reviewed contribution', { exact: true }),
  ).toBeVisible()
  await page
    .getByRole('button', { name: 'Delete Reviewed contribution', exact: true })
    .click()
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Delete task' })
    .click()
  await expect(
    page.getByText('Reviewed contribution', { exact: true }),
  ).not.toBeVisible()
})

test('search, status filtering, and empty states are distinct', async ({
  page,
}) => {
  await page.goto('/tasks')
  await page.getByRole('combobox', { name: 'Filter by status' }).click()
  await page.getByRole('option', { name: 'Done', exact: true }).click()
  await expect(
    page.getByText('Get to know the codebase', { exact: true }),
  ).toBeVisible()
  await expect(
    page.getByText('Build your first feature', { exact: true }),
  ).not.toBeVisible()
  await page
    .getByRole('textbox', { name: 'Search tasks' })
    .fill('does-not-exist')
  await expect(
    page.getByRole('heading', { name: 'No matching tasks' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(
    page.getByText('Build your first feature', { exact: true }),
  ).toBeVisible()
  await page.evaluate(() =>
    localStorage.setItem('sawala-starter:tasks:v1', '[]'),
  )
  await page.reload()
  await expect(
    page.getByRole('heading', { name: 'A fresh start' }),
  ).toBeVisible()
})

test('corrupt stored data is disclosed as an error, not an empty result', async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem('sawala-starter:tasks:v1', 'broken'),
  )
  await page.goto('/tasks')
  await expect(page.getByRole('main').getByRole('alert')).toContainText(
    'Demo data could not be read.',
  )
  await expect(
    page.getByRole('heading', { name: 'A fresh start' }),
  ).not.toBeVisible()
})
