import { useEffect, useState, type ReactNode } from 'react'
import iconFolder from '../../../assets/cabinet/icons/folder-24.svg'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { ListFields, ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { LoadError } from '../../../components/LoadError/LoadError'
import { Lozenge, type LozengeType } from '../../../components/Lozenge/Lozenge'
import { Bar, SkeletonRows } from '../../../components/Skeleton/Skeleton'
import { TextButton } from '../../../components/TextButton/TextButton'
import { catalogEntry } from '../../../data/categoryHub'
import type { CitizenDocument } from '../../../data/documents'
import {
  contractHref,
  contractsService,
  iconContract,
  jobCertificateHref,
  jobs,
  newContractHref,
  servicesHref,
  startJob,
  workContracts,
  workRequests,
  workServices,
  workVariation,
  type Job,
} from '../../../data/work'
import { useContractState } from '../../../lib/contracts'
import { cx } from '../../../lib/cx'
import { Card, ExpiredCard, PageHead } from '../PageParts/PageParts'
import s from './Work.module.css'

const { layers, tint } = catalogEntry('Məşğulluq')
const services = { label: 'Məlumatlar və xidmətlər', href: servicesHref }

/** Demo answer time after "Yenilə", ms. */
const ANSWER_AFTER = 900

export const contractLozenge: Record<CitizenDocument['state'], LozengeType> = { pending: 'warning', active: 'positive', expired: 'negative' }

const rowStatus = (status?: { label: string; type: LozengeType }) => status && <Lozenge type={status.type}>{status.label}</Lozenge>

type Load = 'ready' | 'loading' | 'error'
const failed = workVariation === 'xeta' || workVariation === 'sehife-xetasi'

/**
 * Məşğulluq (Figma KwvFUEN7PmgmTli9lBhUzL, 1:5, y -3480): the workplace with everything the employer reported, the contracts,
 * requests in progress and every service of the category. Several workplaces — selector cards and one card for the chosen one.
 */
export function WorkView() {
  const [load, setLoad] = useState<Load>(failed ? 'error' : workVariation === 'yuklenir' ? 'loading' : 'ready')
  const [retried, setRetried] = useState(false)
  const wholePage = workVariation === 'sehife-xetasi' || workVariation === 'yuklenir'

  useEffect(() => {
    if (!retried || load !== 'loading') return
    const timer = window.setTimeout(() => setLoad('ready'), ANSWER_AFTER)
    return () => window.clearTimeout(timer)
  }, [retried, load])

  // The card that held the focus is gone
  useEffect(() => {
    if (retried && load === 'ready') document.getElementById('is-yeri')?.focus({ preventScroll: true })
  }, [retried, load])

  const retry = () => {
    setRetried(true)
    setLoad('loading')
  }

  const status = (
    <p role="status" className="visually-hidden">
      {load === 'loading' ? 'Yüklənir' : retried ? 'Məlumat yükləndi' : ''}
    </p>
  )

  if (wholePage && load !== 'ready') {
    return (
      <>
        <PageHead large links={[services]} title="Məşğulluq" />
        {status}
        {load === 'loading' ? (
          <PageSkeleton />
        ) : (
          <Plain>
            <LoadError subject="Məşğulluq" title="Səhifə yüklənmədi" note="Xəta baş verdi, bir azdan yeniləyin" onRetry={retry} />
          </Plain>
        )}
      </>
    )
  }

  const working = load === 'ready' && workVariation !== 'yoxdur'
  const list = working ? workServices : [...workServices, contractsService]
  return (
    <>
      <PageHead large links={[services]} title="Məşğulluq" />
      {status}
      {load === 'loading' ? (
        <JobSkeleton />
      ) : load === 'error' ? (
        <Plain>
          <LoadError layout="wide" subject="iş yeri" onRetry={retry} />
        </Plain>
      ) : working ? (
        <Workplaces />
      ) : (
        <Plain>
          <div className={s.none}>
            <IconBig src={iconFolder} />
            <p>Məşğulluq və ya pensiya mövcud deyil</p>
          </div>
        </Plain>
      )}
      {working && <Contracts />}
      <Card id="mesgulluq-muracietler" title="Müraciətlərim" small>
        <ListItems>
          {workRequests.map(({ status: state, ...request }) => (
            <ListItem key={request.subtitle} {...request} status={rowStatus(state)} />
          ))}
        </ListItems>
      </Card>
      <Card id="mesgulluq-xidmetler" title="Məlumat və xidmətlər" small>
        <ListItems columns>
          {list.map(({ status: state, ...service }) => (
            <ListItem key={service.title} {...service} status={rowStatus(state)} />
          ))}
        </ListItems>
      </Card>
    </>
  )
}

/* ── İş yeri ──────────────────────────────────────────── */

function JobActions({ job }: { job: Job }) {
  return (
    <div className={s.jobActions}>
      <Button href={jobCertificateHref(job)} aria-label={`${job.employer} — arayış al`}>
        Arayış al
      </Button>
      <Button href="#" variant="secondary">
        Əməkhaqqı kartını dəyiş
      </Button>
    </div>
  )
}

function Workplaces() {
  const [selected, setSelected] = useState(startJob)
  if (jobs.length === 1) {
    const [job] = jobs
    return (
      <article aria-labelledby="is-yeri" className={s.job}>
        <div className={s.jobInfo}>
          <IllustrationBadge layers={layers} background={tint} className={s.art} />
          <div className={s.jobMain}>
            <div className={s.jobText}>
              <h2 id="is-yeri" tabIndex={-1} className={s.jobTitle}>
                {job.employer}
              </h2>
              <p className={s.jobMeta}>
                {job.position} · {job.experience}
              </p>
            </div>
            {rowStatus(job.status)}
          </div>
        </div>
        <div className={s.jobFields}>
          <ListFields fields={job.details} />
        </div>
        <JobActions job={job} />
      </article>
    )
  }

  const job = jobs.find(({ id }) => id === selected)!
  return (
    <>
      <section aria-labelledby="is-yerlerim" className={s.selector}>
        <h2 id="is-yerlerim" className={s.selectorTitle}>
          İş yerlərim ({jobs.length})
        </h2>
        <div role="group" aria-labelledby="is-yerlerim" className={s.choices}>
          {jobs.map(({ id, employer, role }) => (
            <button key={id} type="button" aria-pressed={id === selected} className={cx(s.choice, id === selected && s.chosen)} onClick={() => setSelected(id)}>
              <IllustrationBadge layers={layers} background={tint} />
              <span className={s.choiceText}>
                <span className={s.choiceTitle}>{employer}</span>
                <span className={s.choiceNote}>{role}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="is-yeri-melumatlari" className={s.job}>
        <h2 id="is-yeri-melumatlari" className={s.fieldsTitle}>
          İş yeri məlumatları
        </h2>
        <div className={cx(s.jobFields, s.titled)}>
          <ListFields fields={[{ label: 'Vəzifə', value: job.position, wide: true }, ...job.details]} />
        </div>
        <JobActions job={job} />
      </section>
    </>
  )
}

/* ── Əmək müqavilələrim ───────────────────────────────── */

function ContractRow({ contract }: { contract: CitizenDocument }) {
  const { state, status } = useContractState(contract)
  return <ListItem href={contractHref(contract)} icon={iconContract} title={contract.title} subtitle={contract.period?.join(' – ')} status={<Lozenge type={contractLozenge[state]}>{status}</Lozenge>} />
}

const rows = (list: CitizenDocument[]) => (
  <ListItems>
    {list.map((contract) => (
      <ContractRow key={contract.id} contract={contract} />
    ))}
  </ListItems>
)

function Contracts() {
  const expired = workContracts.filter((contract) => contract.state === 'expired')
  return (
    <Card id="mesgulluq-muqavileler" title="Əmək müqavilələrim" small action={<TextButton href={newContractHref}>Yeni müqavilə</TextButton>}>
      {rows(workContracts.filter((contract) => contract.state !== 'expired'))}
      {expired.length > 0 && (
        <ExpiredCard inside count={expired.length}>
          {rows(expired)}
        </ExpiredCard>
      )}
    </Card>
  )
}

/* ── Loading and errors ───────────────────────────────── */

/** White card, 16 around one grey plate. It keeps the focus when "Yenilə" goes away. */
function Plain({ children }: { children: ReactNode }) {
  return (
    <div data-load-card="" tabIndex={-1} className={cx(s.job, s.plain)}>
      {children}
    </div>
  )
}

function JobSkeleton() {
  return (
    <div data-load-card="" tabIndex={-1} aria-hidden="true" className={s.job}>
      <div className={s.jobInfo}>
        <Bar width={64} height={64} />
        <div className={s.barText}>
          <Bar width="min(180px, 100%)" height={14} />
          <Bar width="min(260px, 100%)" height={12} />
        </div>
      </div>
      <div className={s.jobFields}>
        <div className={s.barFields}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={s.barField}>
              <Bar width={80} />
              <Bar width="min(160px, 100%)" height={12} />
            </div>
          ))}
        </div>
      </div>
      <div className={s.jobActions}>
        <Bar width={120} height={40} />
        <Bar width={80} height={40} />
      </div>
    </div>
  )
}

function PageSkeleton() {
  return (
    <>
      <JobSkeleton />
      {[3, 2, 5].map((count) => (
        <div key={count} aria-hidden="true">
          <Card>
            <div className={s.barTitle}>
              <Bar width={170} height={16} />
            </div>
            {count === 5 ? (
              <div className={s.barColumns}>
                <SkeletonRows rows={count} />
                <SkeletonRows rows={count} />
              </div>
            ) : (
              <SkeletonRows rows={count} />
            )}
          </Card>
        </div>
      ))}
    </>
  )
}
