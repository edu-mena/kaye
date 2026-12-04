import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, type IconName } from '../../components/icons'
import { InstallButton } from '../../components/InstallApp'
import { startTour } from '../../lib/tourRestart'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { useInstall } from '../../lib/install'
import { useAccount } from '../../state/accountSync'
import { PseudonymForm } from '../ranking/PseudonymForm'
import { stagger } from '../../lib/ui'
import { InterestSettings } from './InterestSettings'
import { StudyHourSettings } from '../prep/StudyHour'
import { NoticePreferences } from './NoticePreferences'
import {
  AccountRow,
  DataSaverSwitch,
  EraseButton,
  ExportButton,
  LanguagePicker,
  LegalLinks,
  ServiceStatus,
} from './SettingsParts'

type GroupProps = {
  id: string
  icon: IconName
  title: string
  index: number
  note?: ReactNode
  children: ReactNode
}

/** A titled group of settings: a small heading over one white card, its rows divided by lines. */
function Group({ id, icon, title, index, note, children }: GroupProps) {
  return (
    <section aria-labelledby={id} className="rise" style={stagger(index)}>
      <h2 id={id} className="mb-2 flex items-center gap-2 px-1 text-sm font-semibold text-night">
        <span className="grid size-6 place-items-center rounded-full bg-blue text-white">
          <Icon name={icon} className="size-3.5" />
        </span>
        {title}
      </h2>
      <div className="divide-y divide-line overflow-hidden rounded-2xl bg-surface shadow-card">
        {children}
      </div>
      {note && <div className="mt-2 space-y-1 px-1 text-xs font-light text-muted">{note}</div>}
    </section>
  )
}

/** One setting: what it is and its action on the right; with a line on what it does, the action goes below. */
function Row({ title, body, action }: { title: string; body?: string; action: ReactNode }) {
  return (
    <div
      className={`px-4 py-3 ${body ? 'space-y-3' : 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2'}`}
    >
      <div className="min-w-0">
        <p className="text-sm text-night">{title}</p>
        {body && <p className="mt-0.5 text-xs font-light text-muted">{body}</p>}
      </div>
      {action}
    </div>
  )
}

/** The hour of the daily study reminder (ADR 0033), only with an account. */
function StudyHourRow() {
  const { t } = useTranslation()
  const { status } = useAccount()
  if (status !== 'signedIn') return null
  return (
    <Row title={t('studyHour.title')} body={t('studyHour.settingsBody')} action={<StudyHourSettings />} />
  )
}

/** The language, the person's data (a copy, deleting it, the legal texts) and the notifications. */
export default function SettingsPage() {
  const { t } = useTranslation()
  const [erased, setErased] = useState(false)
  const { method: installMethod } = useInstall()
  const { status, me } = useAccount()
  // The pseudonym is public, so adults with an account only (ADR 0033).
  const ranked = status === 'signedIn' && me !== null && !me.minor

  return (
    <>
      <PageHeader compact title={t('nav.settings')} subtitle={t('settings.subtitle')} />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Group id="language" icon="globe" title={t('profile.language')} index={0}>
            <div className="p-3">
              <LanguagePicker />
            </div>
          </Group>
          <Group id="interests" icon="compass" title={t('interest.settingsGroup')} index={1}>
            <InterestSettings />
          </Group>
          <Group id="data-saver" icon="wallet" title={t('dataSaver.group')} index={1}>
            <Row title={t('dataSaver.title')} body={t('dataSaver.body')} action={<DataSaverSwitch />} />
          </Group>
          <Group
            id="data"
            icon="shield"
            title={t('profile.data')}
            index={2}
            note={
              <>
                {/* Always there, so screen readers hear the message when it appears. */}
                <output className="block text-sm font-semibold text-night">
                  {erased && t('settings.erased')}
                </output>
                <p>{t('profile.privacyRights')}</p>
                <p>{t('profile.dataBody')}</p>
              </>
            }
          >
            <AccountRow />
            <Row title={t('profile.exportTitle')} body={t('profile.exportBody')} action={<ExportButton />} />
            <Row
              title={t('profile.eraseHeading')}
              body={t('profile.eraseShort')}
              action={<EraseButton onErased={() => setErased(true)} />}
            />
          </Group>
        </div>

        <div className="space-y-6">
          <Group id="legal" icon="document" title={t('settings.legalTitle')} index={3}>
            <LegalLinks />
          </Group>
          {ranked && (
            <Group id="ranking" icon="star" title={t('ranking.title')} index={3}>
              <div className="p-4">
                <PseudonymForm />
              </div>
            </Group>
          )}
          <Group id="notifications" icon="bell" title={t('profile.notificationsTitle')} index={4}>
            <NoticePreferences />
            <StudyHourRow />
          </Group>
          <Group id="about" icon="info" title={t('profile.about')} index={5}>
            {installMethod && (
              <Row title={t('install.title')} body={t('install.body')} action={<InstallButton />} />
            )}
            <Row
              title={t('settings.tourTitle')}
              action={
                <Button variant="secondary" size="sm" onClick={startTour}>
                  <Icon name="path" className="size-4" />
                  {t('settings.tourAction')}
                </Button>
              }
            />
            <Row title={t('app.tagline')} action={<ServiceStatus />} />
          </Group>
        </div>
      </div>
    </>
  )
}
