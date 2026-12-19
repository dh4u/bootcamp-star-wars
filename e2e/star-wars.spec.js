import { test, expect } from '@playwright/test'

test('lists characters and opens a character detail page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Star Wars API Demo - 5 Random Characters' })).toBeVisible()
  await expect(page.locator('li a')).toHaveCount(5)
  await page.getByRole('link', { name: 'Luke Skywalker' }).click()
  await expect(page.getByRole('heading', { name: 'Star Wars API Demo - Luke Skywalker' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Tatooine' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Episode 4 - A New Hope' }).first()).toBeVisible()
})

test('opens a direct character URL and returns home', async ({ page }) => {
  await page.goto('/person/2')
  await expect(page.getByRole('heading', { name: 'Star Wars API Demo - Leia Organa' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Human' })).toBeVisible()
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Star Wars API Demo - 5 Random Characters' })).toBeVisible()
})
