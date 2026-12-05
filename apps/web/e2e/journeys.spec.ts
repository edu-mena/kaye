import type { Page } from '@playwright/test'
import { expect, expectAccessible, test } from './fixtures'

/**
 * The cards fade in: the contrast is only measured once they stopped. Endless animations (the floating cards of the
 * drawn pictures) never finish, so they are left out, as in expectAccessible.
 */
async function settled(page: Page) {
  const finish = () =>
    page
      .evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
            .map((animation) => animation.finished),
        ),
      )
      // A page that reloads under our feet (the service worker taking over) has nothing left to wait for.
      .catch(() => undefined)
  // Cards keep arriving while the data loads: finish, give them a moment, finish again.
  await finish()
  await page.waitForTimeout(1000)
  await finish()
}

test.describe('the first visit', () => {
  test.use({ signedIn: false })

  test('a short conversation ends in the plan and goes back to what was asked', async ({
    page,
    consoleErrors,
  }) => {
    test.slow()
    const proceed = () => page.getByRole('button', { name: 'Continuar', exact: true }).click()

    // A shared link to the test, opened by someone without an account: the conversation, then straight back.
    await page.goto('/entrar?next=%2Fteste')
    await expectAccessible(page)
    await page.getByRole('button', { name: 'Vamos lá' }).click()

    // The launch contact comes first.
    await page.getByLabel('Email').fill('joana@exemplo.ao')
    await page.getByLabel(/Aceito que o Kayé guarde este contacto/).check()
    await expectAccessible(page)
    // The contact goes to Laravel's waiting list (201, or 200 when this email is there from an earlier run).
    const signup = page.waitForResponse(
      (response) => response.url().endsWith('/api/v1/waitlist') && response.request().method() === 'POST',
    )
    await proceed()

    await expect(page.getByRole('heading', { name: 'Como queres que eu soe?' })).toBeVisible()
    expect((await signup).ok()).toBe(true)
    await proceed()
    await page.getByRole('button', { name: 'Procuro trabalho' }).click()
    await proceed()
    await page.getByRole('button', { name: 'Escolher um curso' }).click()
    await proceed()
    await proceed()
    await page.getByRole('button', { name: /^Saúde/ }).click()
    await expectAccessible(page)
    await proceed()
    await page.getByRole('group').getByRole('button').first().click()
    await proceed()
    await page.getByRole('button', { name: 'Estudo isto' }).click()
    await proceed()
    await page.getByRole('button', { name: 'Sim', exact: true }).click()

    await page.getByLabel('Como te chamas?').fill('Joana')
    await proceed()
    await page.getByLabel('Ano em que nasceste').selectOption(String(new Date().getFullYear() - 19))
    await page.getByLabel('Província').selectOption('Luanda')
    await proceed()
    await page.getByRole('button', { name: 'Licenciatura' }).click()
    await proceed()

    // Google cannot sign in a test: its page answers as Google does (back to `next` with a session),
    // and the account routes answer as Laravel does for that session (AndroidLoginTest, WebLoginTest
    // and UserDataTest test the real ones). On the context, which also sees the service worker's requests.
    const sent: { path: string; body: unknown }[] = []
    await page.context().route(/\/auth\/google\/redirect\?/, (route) =>
      route.fulfill({
        status: 302,
        headers: { location: new URL(route.request().url()).searchParams.get('next') ?? '/' },
      }),
    )
    await page.context().route(/\/api\/v1\/me(\/|$)/, (route) => {
      const path = new URL(route.request().url()).pathname.replace('/api/v1', '')
      const body: unknown = route.request().postDataJSON()
      sent.push({ path, body })
      if (path === '/me') return route.fulfill({ json: { id: 1, email: 'joana@exemplo.ao', consents: [] } })
      if (path === '/me/data/merge') return route.fulfill({ json: { version: 1, ...(body as object) } })
      return route.fulfill({ status: 201, json: {} })
    })

    await page.getByLabel(/Aceito os termos/).check()
    await expectAccessible(page)
    await page.getByRole('button', { name: 'Continuar com o Google' }).click()
    await expect(page).toHaveURL(/\/entrar\?plano=1&next=%2Fteste$/)
    await expect(page.getByRole('heading', { name: 'O teu plano, Joana' })).toBeVisible()
    // Back from Google, what the device has joins the account, and the accepted texts are recorded.
    await expect.poll(() => sent.map((call) => call.path)).toContain('/me/consents')
    const merge = sent.find((call) => call.path === '/me/data/merge')?.body as { data: { profile: unknown } }
    expect(merge.data.profile).toMatchObject({ name: 'Joana', province: 'Luanda' })
    await expectAccessible(page)
    await page.getByRole('link', { name: /Entrar no Kayé/ }).click()
    await expect(page).toHaveURL(/\/teste$/)
    expect(consoleErrors).toEqual([])
  })
})

test.describe('journeys', () => {
  test('from the test to the result, a career and the fit', async ({ page, consoleErrors }) => {
    test.slow()
    await page.goto('/teste')
    await page.getByRole('button', { name: 'Começar' }).click()
    // Statements alternate R, I, A, S, E, C; strong Investigative and Artistic sides, where Frontend fits (the
    // health careers, high on Investigative, also need a strong Social side). In every situation the card of
    // the Investigative interest is picked: card k of situation n belongs to interest (k + n) mod 6.
    let statements = 0
    let situations = 0
    for (let index = 0; index < 42; index++) {
      await expect(page.getByText(`Pergunta ${index + 1} de 42`)).toBeVisible()
      if (await page.getByText('Quanto gostas de…').isVisible()) {
        const strong = statements % 6 === 1 || statements % 6 === 2
        await page.getByRole('button', { name: strong ? /Muito/ : /Pouco/ }).click()
        statements++
      } else {
        await page
          .locator('fieldset button')
          .nth((((1 - situations) % 6) + 6) % 6)
          .click()
        situations++
      }
    }
    expect([statements, situations]).toEqual([30, 12])
    await page.getByRole('button', { name: /Ver o resultado/ }).click()

    // Part 2, the strengths, comes next; the interests' result is already there.
    await expect(page).toHaveURL(/\/teste\/valencias$/)
    await expectAccessible(page)
    await page.goto('/teste/resultado')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^O teu perfil: I/)
    await expectAccessible(page)

    await page
      .getByRole('link', { name: /Combina com o teu lado/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/carreiras\//)
    const fit = page.getByRole('region', { name: 'O meu encaixe' })
    await expect(fit.getByText(/^Combina (muito|em parte|pouco)$/)).toBeVisible()
    await expectAccessible(page)
    expect(consoleErrors).toEqual([])
  })

  test('marking skills updates the fit, inside an accessible dialog', async ({ page, consoleErrors }) => {
    await page.goto('/carreiras/desenvolvedor-frontend')
    const fit = page.getByRole('region', { name: 'O meu encaixe' })
    await expect(fit.getByText('Já tens 0 de 6 essenciais')).toBeVisible()

    await fit.getByRole('button', { name: 'Marcar o que sei' }).click()
    const dialog = page.getByRole('dialog', { name: 'O que já sabes?' })
    await dialog.getByRole('group', { name: 'JavaScript' }).getByRole('button', { name: 'Domino' }).click()
    await expectAccessible(page)
    await page.keyboard.press('Escape')

    await expect(dialog).toBeHidden()
    await expect(fit.getByText('Já tens 1 de 6 essenciais')).toBeVisible()
    expect(consoleErrors).toEqual([])
  })

  // "Comparar" (the Programa-based ranking and its compare tray) has no data to show while
  // the fictional demo programs catalogue (data/demo/programs.ts) is empty; coverage for it
  // returns once that ranking has real courses behind it again.

  test('a model CV becomes the start of the person’s own CV', async ({ page, consoleErrors }) => {
    await page.goto('/cv/modelos/frontend-primeiro-emprego')
    // The model comes from the API: wait for the page to be drawn before measuring it.
    await expect(page.getByRole('button', { name: 'Começar a partir deste modelo' })).toBeVisible()
    await expectAccessible(page)
    await page.getByRole('button', { name: 'Começar a partir deste modelo' }).click()

    await expect(page).toHaveURL(/\/cv\/editar$/)
    await expect(page.getByText(/Dica do modelo/).first()).toBeVisible()

    await page.getByLabel('Título profissional').fill('Desenvolvedora Frontend')
    await page.reload()
    await expect(page.getByLabel('Título profissional')).toHaveValue('Desenvolvedora Frontend')
    await expectAccessible(page)
    expect(consoleErrors).toEqual([])
  })

  test('a CV makes itself step by step, and the PDF still downloads with no network', async ({
    page,
    consoleErrors,
  }) => {
    test.slow()
    const proceed = () => page.getByRole('button', { name: 'Continuar', exact: true }).click()
    const question = (name: string) => page.getByRole('heading', { level: 1, name })

    await page.goto('/cv/passo-a-passo')
    // It starts made: the profile is already in, and the CV is beside (on a phone, under) the question.
    await expect(question('Como te chamas?')).toBeVisible()
    await expect(page.getByLabel('Nome')).toHaveValue('Joana')
    await expect(page.getByText(/Já preenchemos o que sabemos de ti/)).toBeVisible({ timeout: 60_000 })
    await expect(page.getByText(/O teu CV está \d+% forte/)).toBeVisible()
    const next = await page.getByRole('button', { name: 'Continuar', exact: true }).boundingBox()
    const preview = await page.getByRole('heading', { name: 'Pré-visualização' }).boundingBox()
    expect(preview!.y).toBeGreaterThan(next!.y)
    await expectAccessible(page)

    await proceed()
    await page.getByLabel('Título profissional').fill('Designer UI/UX')
    await proceed()
    await expect(page.getByText('Boa! +10 pontos no teu CV.')).toBeVisible()
    await page.getByLabel('Contacto').fill('joana@exemplo.ao')
    await proceed()
    await page
      .getByRole('textbox', { name: 'Resumo' })
      .fill('Estudante de design, procuro o meu primeiro estágio.')
    await proceed()
    await expect(page.getByLabel('Título').first()).toHaveValue('Ensino médio técnico (13.ª classe)')
    await proceed()

    // No experience yet: ideas for it, one tap each.
    await expect(question('O que já fizeste?')).toBeVisible()
    await page.getByRole('button', { name: 'Juntar: Projeto da escola' }).click()
    await expect(page.getByLabel('Título').first()).toHaveValue('Projeto da escola')
    await expectAccessible(page)
    await proceed()
    await page.getByRole('textbox', { name: 'Competências' }).fill('Figma, Canva, Excel')
    await proceed()
    await page.getByRole('button', { name: 'Juntar: Umbundu' }).click()
    await expect(page.getByRole('textbox', { name: 'Línguas' })).toHaveValue('Umbundu')
    await proceed()

    // Own order and look for each section.
    await expect(question('Organiza o teu CV')).toBeVisible()
    // By keyboard: the floating bar at the bottom of a phone covers the rows that scroll under it.
    const press = async (name: string, role: 'button' | 'switch' = 'button') => {
      await page.getByRole(role, { name }).first().focus()
      await page.keyboard.press('Enter')
    }
    await press('Descer Resumo')
    await press('Com pontos')
    await press('Mostrar Línguas', 'switch')
    await expect(page.getByRole('switch', { name: 'Mostrar Línguas' })).not.toBeChecked()
    await expectAccessible(page)
    await proceed()

    await expect(question('Escolhe o modelo')).toBeVisible()
    await page.getByRole('button', { name: /Moderno/ }).click()
    await expect(page.getByRole('button', { name: /Moderno/, pressed: true })).toBeVisible()
    await expectAccessible(page)
    await proceed()
    await expect(question('O teu CV está pronto')).toBeVisible()

    // It was all saved on the device.
    await page.reload()
    await page.goto('/cv/editar')
    await expect(page.getByLabel('Título profissional')).toHaveValue('Designer UI/UX')

    // The PDF is made on the device: it needs no network.
    await page.goto('/cv/passo-a-passo')
    await expect(page.getByLabel('Nome')).toBeVisible()
    const online = consoleErrors.length
    await page.context().setOffline(true)
    for (let step = 0; step < 10; step += 1) await proceed()
    const download = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Descarregar PDF' }).click()
    expect((await download).suggestedFilename()).toBe('cv-joana.pdf')
    await page.context().setOffline(false)
    // Offline the browser logs the fonts it could not fetch (the CV falls back to another font): nothing else.
    const offline = consoleErrors.splice(online)
    expect(offline.every((message) => message.includes('net::ERR_FAILED'))).toBe(true)
    expect(consoleErrors).toEqual([])
  })

  test('the person can erase everything the app keeps', async ({ page, consoleErrors }) => {
    await page.goto('/perfil')
    await expect(page.getByText('Joana')).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('tab', { name: 'Privacidade' }).click()
    await page.getByRole('button', { name: 'Apagar os meus dados' }).click()
    await page
      .getByRole('dialog', { name: 'Apagar tudo?' })
      .getByRole('button', { name: 'Sim, apagar' })
      .click()
    // Nothing is left: the person is back on the landing page, also after a reload.
    const landing = page.getByRole('heading', {
      level: 1,
      name: 'Todo o jovem merece saber o próximo passo.',
    })
    await expect(landing).toBeVisible()
    await page.reload()
    await expect(landing).toBeVisible()
    expect(consoleErrors).toEqual([])
  })

  test('settings lead to the privacy policy and the terms', async ({ page, consoleErrors }) => {
    await page.goto('/configuracoes')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Configurações')
    // The notices are consents on the account: without a session the group says so, with no switches.
    await expect(
      page.getByText('Entra com a tua conta para receberes avisos por email ou no browser.'),
    ).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Política de privacidade' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Política de privacidade')
    await page
      .getByRole('navigation', { name: 'Nesta página' })
      .getByRole('link', { name: /Os teus direitos/ })
      .click()
    await expect(page).toHaveURL(/\/privacidade#direitos$/)
    await expect(page.getByRole('heading', { name: '13. Os teus direitos' })).toBeInViewport()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Termos de uso' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Termos de uso')
    await expectAccessible(page)
    expect(consoleErrors).toEqual([])
  })

  test('searching from the bottom bar, opening a result and coming back', async ({ page, consoleErrors }) => {
    await page.goto('/')
    await page
      .getByRole('navigation', { name: 'Navegação principal' })
      .getByRole('link', { name: 'Pesquisa' })
      .click()
    const field = page.getByRole('searchbox', { name: 'Pesquisar no Kayé' })
    await expect(field).toBeFocused()
    await expectAccessible(page)

    await page.keyboard.type('dados')
    await expect(page.getByText('12 resultados para «dados»')).toBeVisible()
    await expectAccessible(page)
    await page.getByRole('link', { name: /Analista de Dados/ }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Analista de Dados')

    await page.goBack()
    await expect(field).toHaveValue('dados')
    await field.fill('')
    await expect(
      page.getByRole('region', { name: 'Pesquisas recentes' }).getByRole('button', { name: 'dados' }),
    ).toBeVisible()
    expect(consoleErrors).toEqual([])
  })

  test('the market and the news, from the menu, lead to their pages', async ({ page, consoleErrors }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('navigation', { name: 'Mais opções' }).getByRole('link', { name: 'Mercado' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mercado')
    await expect(page.getByRole('tab', { name: 'Resumo', selected: true })).toBeVisible()
    await expectAccessible(page)

    // Nothing wider than the phone: below lg, the areas are cards instead of the table.
    await page.getByRole('tab', { name: 'Por área' }).click()
    await expect(page.getByRole('heading', { level: 2, name: 'Por área' })).toBeAttached()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      await page.evaluate(() => document.documentElement.clientWidth),
    )
    await expectAccessible(page)

    await page.getByRole('tab', { name: 'Vagas' }).click()
    await expect(page.getByRole('region', { name: 'Vagas por área' })).toBeVisible()
    await page
      .getByRole('region', { name: /^Mais procuradas em tecnologia/ })
      .getByRole('link', { name: /^(?!Ver todas)/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/carreiras\//)

    await page.goto('/novidades')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Novidades')
    await expectAccessible(page)
    await page.getByRole('button', { name: /^Empresas/ }).click()
    await expect(page).toHaveURL(/tipo=empresas/)
    // A piece opens on its own page, with its source.
    await page.getByRole('article').first().getByRole('link').first().click()
    await expect(page).toHaveURL(/\/novidades\/[a-z0-9-]+$/)
    await expect(page.getByRole('link', { name: /^Fonte:/ })).toBeVisible()
    await expectAccessible(page)
    expect(consoleErrors).toEqual([])
  })
})

test.describe('the links in the emails', () => {
  test.use({ signedIn: false })

  test('a link that was changed opens the server page, styled under the CSP', async ({ page }) => {
    const csp: string[] = []
    page.on('console', (message) => {
      if (message.text().includes('Content Security Policy')) csp.push(message.text())
    })

    // No signature: refused before anything else (docs/seguranca.md, "Avisos").
    const response = await page.goto('/unsubscribe/user-1?kind=email_marketing')

    expect(response?.status()).toBe(403)
    expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Este link não é válido')
    // public/notices.css loaded: the page has the site's paper colour, not the browser's white.
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(247, 244, 238)')
    await expectAccessible(page)
    expect(csp).toEqual([])
  })
})

test.describe('the home, the menu and the links between careers and institutes', () => {
  test('the phone menu reaches the CV and the courses, which are also on the bottom bar', async ({
    page,
    consoleErrors,
  }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    const menu = page.getByRole('navigation', { name: 'Mais opções' })
    await expect(menu.getByRole('link', { name: 'Cursos' })).toBeVisible()
    await expectAccessible(page)
    await menu.getByRole('link', { name: 'CV' }).click()
    await expect(page).toHaveURL(/\/cv$/)
    expect(consoleErrors).toEqual([])
  })

  test('the home shows the news of the person and answers the challenge of the day', async ({
    page,
    consoleErrors,
  }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Olá, Joana!' })).toBeVisible()
    await expect(page.getByRole('region', { name: 'Novidades' })).toBeVisible()
    await expect(page.getByRole('region', { name: 'Para ti' })).toBeVisible()
    await settled(page)
    await expectAccessible(page)

    const challenge = page.getByRole('group', { name: 'Escolhe uma resposta' })
    await expect(challenge).toBeVisible()
    await challenge.getByRole('radio').first().check({ force: true })
    await expect(page.getByText('Amanhã há outro desafio.')).toBeVisible()
    await expect(challenge.getByRole('radio').first()).toBeDisabled()
    await settled(page)
    await expectAccessible(page)

    // Doing something counts for the streak; the home never did.
    await expect(page.getByRole('region', { name: /dia seguido/ })).toBeVisible()
    expect(consoleErrors).toEqual([])
  })

  test('from a career to an institute that teaches it, and back to the career', async ({
    page,
    consoleErrors,
  }) => {
    await page.goto('/carreiras/desenvolvedor-frontend?secao=study')
    const rail = page.getByRole('region', { name: 'Onde estudar' }).first()
    await expect(rail).toBeVisible()
    await rail.getByRole('list').getByRole('link').first().click()
    await expect(page).toHaveURL(/\/academias\/[^?]+\?carreira=desenvolvedor-frontend$/)
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Voltar a Desenvolvedor Frontend' }).click()
    await expect(page).toHaveURL(/\/carreiras\/desenvolvedor-frontend/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Desenvolvedor Frontend')
    expect(consoleErrors).toEqual([])
  })

  test('a long career name fits its card on the phone, under the way back', async ({
    page,
    consoleErrors,
  }) => {
    await page.goto('/carreiras/inspector-de-aviacao-civil')
    const hero = page.locator('header').filter({ has: page.getByRole('heading', { level: 1 }) })
    const title = hero.getByRole('heading', { level: 1, name: 'Inspector da Aviação Civil' })
    await expect(title).toBeVisible()

    const card = await hero.boundingBox()
    const name = await title.boundingBox()
    const back = await hero.getByRole('link', { name: 'Carreiras' }).boundingBox()
    const actions = await hero.getByRole('button', { name: /Guardar|Guardada/ }).boundingBox()
    if (!card || !name || !back || !actions) throw new Error('the career card is not laid out')
    // The whole name inside the card, below the "Carreiras" link, and the buttons inside it too.
    expect(name.y).toBeGreaterThanOrEqual(back.y + back.height)
    expect(name.y + name.height).toBeLessThanOrEqual(card.y + card.height)
    expect(actions.y + actions.height).toBeLessThanOrEqual(card.y + card.height)
    expect(name.x + name.width).toBeLessThanOrEqual(card.x + card.width)
    // Nothing of the card covers the way back.
    await hero.getByRole('link', { name: 'Carreiras' }).click()
    await expect(page).toHaveURL(/\/carreiras$/)
    expect(consoleErrors).toEqual([])
  })

  test('an area leads to its page, on the phone', async ({ page, consoleErrors }) => {
    await page.goto('/areas')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.goto('/areas/health')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Saúde')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      await page.evaluate(() => document.documentElement.clientWidth),
    )
    await expectAccessible(page)
    expect(consoleErrors).toEqual([])
  })
})
