import arrowRight from '../../../assets/icons/chevron-right.svg'
import { Button } from '../../../components/Button/Button'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { ListFields, ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { TextButton } from '../../../components/TextButton/TextButton'
import { workHref } from '../../../data/cabinetHome'
import { catalogEntry } from '../../../data/categoryHub'
import type { CitizenDocument } from '../../../data/documents'
import { contractHref, iconContract, jobActions, jobs, servicesHref, workNotices, workRequests, workServices, type Job } from '../../../data/work'
import { Notice } from '../CategoryHub/HubCard'
import { Card, ExpiredCard, PageHeader } from '../PageParts/PageParts'
import s from './Work.module.css'

const { layers, tint } = catalogEntry('Məşğulluq')
const services = { label: 'Məlumatlar və xidmətlər', href: servicesHref }

const rowStatus = (status?: Job['status']) => status && <Lozenge type={status.type}>{status.label}</Lozenge>

/** Məşğulluq: the workplace, what needs attention, requests in progress and every service of the category. */
export function WorkView() {
  return (
    <>
      <PageHeader links={[services]} title="Məşğulluq" />
      {jobs.map((job) => (
        <article key={job.id} aria-labelledby={`is-yeri-${job.id}`} className={s.job}>
          <div className={s.jobInfo}>
            <IllustrationBadge layers={layers} background={tint} className={s.art} />
            <div className={s.jobMain}>
              <div className={s.jobText}>
                <h2 id={`is-yeri-${job.id}`} className={s.jobTitle}>
                  {job.employer}
                </h2>
                <p className={s.jobMeta}>
                  {job.position} · {job.experience}
                </p>
              </div>
              {rowStatus(job.status)}
            </div>
          </div>
          <div className={s.jobActions}>
            <Button href="#" aria-label={`${job.employer} — arayış al`}>
              Arayış al
            </Button>
            <TextButton href={job.href} iconRight={arrowRight}>
              Ətraflı<span className="visually-hidden">: {job.employer}</span>
            </TextButton>
          </div>
        </article>
      ))}
      {workNotices.length > 0 && (
        <Card id="mesgulluq-bildirisler" title="Bildirişlər">
          <div className={s.notices}>
            {workNotices.map((notice) => (
              <Notice key={notice.id} tone="warning" text={notice.text} action={notice.action} />
            ))}
          </div>
        </Card>
      )}
      <Card id="mesgulluq-muracietler" title="Müraciətlərim">
        <ListItems>
          {workRequests.map(({ status, ...request }) => (
            <ListItem key={request.subtitle} {...request} status={rowStatus(status)} />
          ))}
        </ListItems>
      </Card>
      <Card id="mesgulluq-xidmetler" title="Məlumat və xidmətlər">
        <ListItems columns>
          {workServices.map(({ status, ...service }) => (
            <ListItem key={service.title} {...service} status={rowStatus(status)} />
          ))}
        </ListItems>
      </Card>
    </>
  )
}

function Contracts({ contracts }: { contracts: CitizenDocument[] }) {
  return (
    <ListItems>
      {contracts.map((contract) => (
        <ListItem
          key={contract.id}
          href={contractHref(contract)}
          icon={iconContract}
          title={contract.title}
          subtitle={contract.period?.join(' – ')}
          status={<Lozenge type={contract.state === 'active' ? 'positive' : contract.state === 'pending' ? 'warning' : 'negative'}>{contract.status}</Lozenge>}
        />
      ))}
    </ListItems>
  )
}

/** One workplace: quick actions, what the employer reported, and the contracts with this employer. */
export function JobView({ job }: { job: Job }) {
  const current = job.contracts.filter((contract) => contract.state !== 'expired')
  const expired = job.contracts.filter((contract) => contract.state === 'expired')
  return (
    <>
      <PageHeader links={[services, { label: 'Məşğulluq', href: workHref }]} title={job.employer} status={rowStatus(job.status)} />
      <div className={s.job}>
        <div className={s.jobInfo}>
          <IllustrationBadge layers={layers} background={tint} className={s.art} />
          <div className={s.jobText}>
            <p className={s.jobTitle}>{job.position}</p>
            <p className={s.jobMeta}>İş stajınız: {job.experience}</p>
          </div>
        </div>
      </div>
      <Card>
        <ListItems columns label="Əməliyyatlar">
          {jobActions.map((action) => (
            <ListItem key={action.title} href={action.href} icon={action.icon} title={action.title} />
          ))}
        </ListItems>
      </Card>
      <Card id="is-yeri-melumatlari" title="İş yeri məlumatları">
        <ListFields fields={job.details} />
      </Card>
      {current.length > 0 && (
        <Card id="is-yeri-muqavileler" title="Əmək müqavilələrim">
          <Contracts contracts={current} />
        </Card>
      )}
      {expired.length > 0 && (
        <ExpiredCard count={expired.length}>
          <Contracts contracts={expired} />
        </ExpiredCard>
      )}
    </>
  )
}
