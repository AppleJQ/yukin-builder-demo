import { test, expect } from '@playwright/test'

test.describe('妙码无代码平台通用测试', () => {
    // 打开页面
    test('打开妙码无代码平台首页', async ({ page }) => {
        await page.goto('http://localhost:3000/app/layout')
        // const titleBlock = await page.getByTitle('妙码学院——让进取的人更具职业价值')
        const titleBlock = await page.getByRole('heading', {
            name: '妙码学院——让进取的人更具职业价值'
        })
        await expect(titleBlock).toBeVisible()
    })

    // 打开动作流配置页面
    test('打开动作流配置页面', async ({ page }) => {
        // 第一步输入 url
        await page.goto('http://localhost:3000/app/actions')
        const emptyText = await page.getByText('Select an action to view or edit')
        await expect(emptyText).toBeVisible()
    })
})
