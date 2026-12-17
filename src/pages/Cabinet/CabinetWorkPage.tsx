import { jobs } from '../../data/work'
import { JobView, WorkView } from '../../sections/cabinet/Work/Work'
import { CabinetLayout } from './CabinetLayout'

/** Məlumatlar və xidmətlər · Məşğulluq (Figma 522:522); with a job id — that workplace (522:1182). An unknown id shows the category. */
export function CabinetWorkPage({ jobId }: { jobId?: string }) {
  const job = jobs.find((item) => item.id === jobId)
  return <CabinetLayout current="xidmetler" inner>{job ? <JobView job={job} /> : <WorkView />}</CabinetLayout>
}
