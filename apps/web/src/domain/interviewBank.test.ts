import { describe, expect, it } from 'vitest'
import { GENERAL_QUESTIONS } from '../data/demo/interviews'
import { buildBankInterview, buildIndex, parseArea, parseTitles, tagMatches } from './interviewBank'

const question = (number: number, text: string) =>
  `${number}. **${text}**\n   *Avalia:* objectivo ${number}.\n   *Boa resposta:* resposta ${number}.`

const AREA = `# Entrevistas: Teste

## TST-01 Grupo de teste

**Carreiras:** medico-cardiologista, medico-pediatra. **Roupa:** \`bata\`.
**Apresentação do Kayé:** "Prepara-te para casos clínicos."

### Comuns (C)

${question(1, 'Pergunta comum?')}

### Júnior

${question(2, 'Pergunta júnior?')}

### Pleno

${question(2, 'Pergunta pleno?')}
${question(3, '(Pediatria) Só para pediatras?')}

### Sénior

${question(2, 'Pergunta sénior?')}

### Por especialidade (juntam-se ao Pleno e Sénior)

- **(Cardiologia) Lê este ECG.** *Avalia:* leitura. *Boa resposta:* enfarte inferior.
`

describe('parseArea', () => {
  it('reads groups, careers, outfit, briefing, sections and tags', () => {
    const [group] = parseArea(AREA)
    expect(group).toMatchObject({
      id: 'TST-01',
      name: 'Grupo de teste',
      careers: ['medico-cardiologista', 'medico-pediatra'],
      outfit: 'bata',
      briefing: 'Prepara-te para casos clínicos.',
      extrasEveryLevel: false,
    })
    expect(group?.common).toEqual([
      { id: 'TST-01-c1', text: 'Pergunta comum?', goal: 'objectivo 1.', answer: 'resposta 1.' },
    ])
    expect(group?.levels.pleno[1]).toMatchObject({
      id: 'TST-01-p3',
      tag: 'Pediatria',
      text: 'Só para pediatras?',
    })
    expect(group?.extras[0]).toEqual({
      id: 'TST-01-x1',
      tag: 'Cardiologia',
      text: 'Lê este ECG.',
      goal: 'leitura.',
      answer: 'enfarte inferior.',
    })
  })

  it('marks subject extras as for every level', () => {
    const [group] = parseArea(AREA.replace('### Por especialidade', '### Por disciplina'))
    expect(group?.extrasEveryLevel).toBe(true)
  })

  it('refuses an unknown outfit, an unknown section and a group without careers or briefing', () => {
    expect(() => parseArea(AREA.replace('`bata`', '`pijama`'))).toThrow('unknown outfit')
    expect(() => parseArea(AREA.replace('### Pleno', '### Outro'))).toThrow('unknown section')
    expect(() => parseArea(AREA.replace(/\*\*Carreiras:.*\n/, ''))).toThrow('no careers')
    expect(() => parseArea(AREA.replace(/\*\*Apresentação.*\n/, ''))).toThrow('no briefing')
  })
})

describe('parseTitles and buildIndex', () => {
  const README = `| Área | Grupo | Carreiras | Júnior / Pleno / Sénior | Roupa | Estado |
|---|---|---|---|---|---|
| Teste | TST-01 Grupo de teste | medico-cardiologista | Interno / Especialista / Chefe de serviço | bata | Escrito |`

  it('reads the three titles of each group and maps careers to groups', () => {
    const titles = parseTitles(README)
    expect(titles['TST-01']).toEqual({ junior: 'Interno', pleno: 'Especialista', senior: 'Chefe de serviço' })
    const index = buildIndex([{ file: 'teste', groups: parseArea(AREA) }], titles)
    expect(index.careers['medico-pediatra']).toBe('TST-01')
    expect(index.groups['TST-01']).toMatchObject({ file: 'teste', outfit: 'bata' })
  })

  it('refuses a row without three titles, a group without titles and a career in two groups', () => {
    expect(() => parseTitles(README.replace(' / Chefe de serviço', ''))).toThrow('three titles')
    expect(() => buildIndex([{ file: 'teste', groups: parseArea(AREA) }], {})).toThrow('no titles')
    const twice = parseArea(AREA + AREA.replace(/TST-01/g, 'TST-02'))
    const titles = {
      'TST-01': { junior: 'a', pleno: 'b', senior: 'c' },
      'TST-02': { junior: 'a', pleno: 'b', senior: 'c' },
    }
    expect(() => buildIndex([{ file: 'teste', groups: twice }], titles)).toThrow('is in TST-01 and TST-02')
  })
})

describe('tagMatches', () => {
  it('matches a tag to the careers it names, with or without accents and word endings', () => {
    expect(tagMatches('Cardiologia', 'medico-cardiologista', 'Médico Cardiologista')).toBe(true)
    expect(tagMatches('Física', 'fisico', 'Físico')).toBe(true)
    expect(tagMatches('Mobile', 'desenvolvedor-mobile', 'Desenvolvedor Mobile')).toBe(true)
    expect(tagMatches('TI', 'comercial-de-ti', 'Comercial de TI')).toBe(true)
  })

  it('does not mix close words or other careers', () => {
    expect(tagMatches('Ortoprotesia', 'ortoptista', 'Ortoptista')).toBe(false)
    expect(tagMatches('Mobile', 'desenvolvedor-frontend', 'Desenvolvedor Frontend')).toBe(false)
    expect(tagMatches('Educação especial', 'educador-de-infancia', 'Educador de Infância')).toBe(false)
  })

  it('uses the list for tags no career name says', () => {
    expect(tagMatches('UCI', 'enfermeiro-cuidados-intensivos', 'Enfermeiro de Cuidados Intensivos')).toBe(
      true,
    )
    expect(tagMatches('UCI', 'instrumentista-cirurgico', 'Instrumentista Cirúrgico')).toBe(false)
  })
})

describe('buildBankInterview', () => {
  const [group] = parseArea(AREA)
  if (!group) throw new Error('fixture')
  const cardio = { slug: 'medico-cardiologista', name: 'Médico Cardiologista' }

  it('starts with two general questions and keeps tagged questions for their careers', () => {
    const questions = buildBankInterview(group, 'pleno', cardio, 1)
    const general = new Set(GENERAL_QUESTIONS.map((item) => item.id))
    expect(questions.slice(0, 2).every((item) => general.has(item.id))).toBe(true)
    const ids = questions.map((item) => item.id)
    expect(ids).toContain('TST-01-x1')
    expect(ids).not.toContain('TST-01-p3')
    expect(questions.find((item) => item.id === 'TST-01-x1')).toMatchObject({ model: 'enfarte inferior.' })
  })

  it('leaves specialty extras out of the Júnior, and is the same for the same seed', () => {
    expect(buildBankInterview(group, 'junior', cardio, 1).map((item) => item.id)).not.toContain('TST-01-x1')
    expect(buildBankInterview(group, 'senior', cardio, 7)).toEqual(
      buildBankInterview(group, 'senior', cardio, 7),
    )
  })
})
