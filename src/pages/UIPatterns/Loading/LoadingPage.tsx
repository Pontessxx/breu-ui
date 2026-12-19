import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { ProgressBar } from '../../../components/atoms/ProgressBar/ProgressBar.tsx'
import { SkeletonAvatar } from '../../../components/atoms/SkeletonAvatar/SkeletonAvatar.tsx'
import { SkeletonText } from '../../../components/atoms/SkeletonText/SkeletonText.tsx'
import { Spinner } from '../../../components/atoms/Spinner/Spinner.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { InlineMessage } from '../../../components/molecules/InlineMessage/InlineMessage.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { Toast } from '../../../components/molecules/Toast/Toast.tsx'
import { useToast } from '../../../components/molecules/Toast/useToast.ts'
import { Table } from '../../../components/organisms/Table/Table.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './LoadingPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

/** O ciclo todo, de verdade: o botão carrega, a ação termina e um toast confirma. */
function LifecycleDemo() {
  const toast = useToast()
  const [saving, setSaving] = useState(false)
  const save = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.show(
        <Toast variant="success">
          <Toast.Title>Changes saved</Toast.Title>
        </Toast>,
      )
    }, 1600)
  }
  return (
    <Button variant="primary" loading={saving} loadingAnnouncement="Saving changes" onClick={save}>
      {saving ? 'Saving…' : 'Save changes'}
    </Button>
  )
}

function SkeletonCard() {
  return (
    <div className="loading-page__skeleton-card">
      <SkeletonAvatar size="2rem" />
      <div className="loading-page__skeleton-lines">
        <SkeletonText maxWidth="45%" />
        <SkeletonText lines={2} />
      </div>
    </div>
  )
}

export function LoadingPage() {
  return (
    <DocsPage title="Loading" description="How to show that something is loading, without making the wait feel longer">
      <p>
        Speed comes first. When a wait cannot be avoided, show what is happening, so that people do not think the product
        stopped. Without any sign, a slow request looks like a failure.
      </p>
      <Banner>
        <Banner.Title as="h2">Not defined in the design system yet</Banner.Title>
        <Banner.Description>
          The Breu design system does not have loading rules yet. The time limits, the skeleton pulse and the sizes on this
          page are a proposal, based on the Primer pattern, and need to be confirmed.
        </Banner.Description>
      </Banner>

      <DocsSection id="loading-indicators" title="Loading indicators">
        <p>
          An indicator tells people that the request is running, sets what to expect from the wait and can make it feel
          shorter. Keep the animation subtle and use it only when needed.
        </p>
        <DocsSubsection id="determinate" title="Determinate">
          <p>
            Use it when the progress or the time is known or can be estimated. It works best for waits of about 3 seconds
            or more, because a shorter wait leaves no time to read the progress. Use the {c('ProgressBar')}.
          </p>
          <DocsExample layout="row">
            <div className="loading-page__sample">
              <ProgressBar progress={64} aria-label="Uploading 9 of 14 photos" />
              <span className="loading-page__row">Uploading 9 of 14 photos</span>
            </div>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="indeterminate" title="Indeterminate">
          <p>
            Use it when the time or the progress is unknown or changes. It shows activity, but not how long it will take.
          </p>
          <h4>Spinner</h4>
          <p>
            The most flexible one. It can replace the content that is loading, or sit next to a message. It takes the color
            of the text around it, and has four sizes that follow the icons.
          </p>
          <DocsExample layout="row">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </DocsExample>
          <h4>Content skeleton</h4>
          <p>
            For large areas, replace the content with a vague shape of what will come. It can make the page feel faster.
            The skeleton pulses in opacity. Breu has no gradients, so there is no shine moving across it.
          </p>
          <DocsExample layout="row">
            <div className="loading-page__sample">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </DocsExample>
          <h4>Loading text</h4>
          <p>Text can go with any indicator to add context. Say what is loading and keep it short.</p>
          <DocsExample layout="row">
            <span className="loading-page__row">
              <Spinner size="sm" srText={null} /> Loading status checks
            </span>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="wait-times" title="Adapting to different wait times">
        <p>
          These limits are a general guide. The network, the device and the server change from one person to another.
        </p>
        <DocsTable
          columns={['Wait', 'What to show']}
          rows={[
            ['Under 1 second', 'Nothing. A flash of indicator is distracting and makes the product look slower.'],
            ['1 to 3 seconds', 'An indeterminate indicator: a spinner or a skeleton.'],
            ['3 to 10 seconds', 'A determinate indicator, if it is possible, to explain the wait.'],
            [
              'Over 10 seconds',
              'A determinate indicator. If you can, run it in the background, so the person can keep working.',
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="lifecycle" title="Lifecycle of a loading state">
        <p>A process has four stages, and each one needs its own feedback.</p>
        <div className="loading-page__stages">
          <ShowcaseItem title="1. Initiated" caption="The moment before loading, like a click or a submit. The button already says what is happening.">
            <Button variant="primary" loading loadingAnnouncement="Saving changes">
              Saving…
            </Button>
          </ShowcaseItem>
          <ShowcaseItem title="2. In progress" caption="The wait. Use the indicator that fits the time.">
            <ProgressBar progress={40} aria-label="Saving changes" />
          </ShowcaseItem>
          <ShowcaseItem title="3. Completed" caption="If the page does not change, confirm it with a cue, like a toast. If nothing came back, show an empty state.">
            <Toast variant="success">
              <Toast.Title>Changes saved</Toast.Title>
            </Toast>
          </ShowcaseItem>
          <ShowcaseItem title="4. Failed" caption="Say what went wrong and what to do. Offer a retry if it is possible.">
            <InlineMessage variant="critical">Could not save. Check your connection and try again.</InlineMessage>
          </ShowcaseItem>
        </div>
      </DocsSection>

      <DocsSection id="try-it" title="Try the lifecycle">
        <p>
          The button changes its label and shows a spinner while it works, and stays focusable. When the work ends, a toast
          confirms it. Nothing else on the page moves.
        </p>
        <DocsExample>
          <LifecycleDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="incremental-loading" title="Incremental loading">
        <p>
          Show each item of a collection as soon as it arrives, instead of waiting for the whole list. Load the most
          important data first.
        </p>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Show content as soon as it is loaded.">
            <div className="loading-page__stack">
              <SkeletonCard />
              <span className="loading-page__row">Loaded card</span>
            </div>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="Do not wait for the whole collection before showing anything.">
            <div className="loading-page__center">
              <Spinner size="md" />
            </div>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="scoping" title="Scoping loading indicators to page content">
        <p>
          Put the indicator as close as possible to the content it replaces, so the layout does not jump when the content
          arrives. Replace the indicator with the content, or with an error, as soon as you can.
        </p>
        <DocsSubsection id="interstitial" title="Interstitial loading screen">
          <p>
            A full-page transition. Use it rarely, because it interrupts more than an indicator in place. It fits
            processes of about 3 seconds or more that cause a big change, or when the interface must be blocked so
            nothing changes in the meantime.
          </p>
        </DocsSubsection>
        <DocsSubsection id="large-areas" title="Large areas">
          <p>Center the indicator in the area, and keep it visible in the viewport.</p>
          <DocsExample>
            <div className="loading-page__center">
              <Spinner size="md" srText="Loading status checks" />
            </div>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="small-areas" title="Small areas">
          <p>Replace a series of close indicators with one.</p>
          <DocsExample layout="row">
            <ShowcaseItem title="Do" tone="do" caption="Reduce the number of indicators on a page.">
              <span className="loading-page__row">
                <Spinner size="sm" srText={null} /> Loading details
              </span>
            </ShowcaseItem>
            <ShowcaseItem title="Don’t" tone="dont" caption="Do not show an indicator for every piece of content.">
              <div className="loading-page__stack">
                <span className="loading-page__row"><Spinner size="sm" srText={null} /> Loading name</span>
                <span className="loading-page__row"><Spinner size="sm" srText={null} /> Loading status</span>
                <span className="loading-page__row"><Spinner size="sm" srText={null} /> Loading owner</span>
              </div>
            </ShowcaseItem>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="tables-and-lists" title="Tables and lists">
        <p>
          Keep the column headers and replace the rows with {c('Table.Loading')}, so the layout does not jump when the data
          arrives. Set {c('aria-busy')} on the table. See <Link inline to="/patterns/tables-and-lists">Tables and lists</Link> for the
          other states, and <Link inline to="/patterns/empty-states">Empty states</Link> for when the answer is nothing.
        </p>
        <DocsExample>
          <Table.Container>
            <Table aria-label="Loading transactions" aria-busy="true" size="sm">
              <Table.Head>
                <Table.Row>
                  <Table.Header>Description</Table.Header>
                  <Table.Header>Category</Table.Header>
                  <Table.Header align="end">Amount</Table.Header>
                </Table.Row>
              </Table.Head>
              <Table.Body>
                <Table.Loading columns={3} rows={3} />
              </Table.Body>
            </Table>
          </Table.Container>
        </DocsExample>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsSubsection id="conveying-indicators" title="Conveying loading indicators">
          <p>
            Every indicator must reach assistive technology. The {c('Spinner')} carries a hidden text, set
            by {c('srText')}, and the {c('ProgressBar')} has {c('role="progressbar"')} with its values. Use a generic
            label like “Loading”, but be specific when you can, like “Loading status checks”.
          </p>
        </DocsSubsection>
        <DocsSubsection id="over-announcing" title="Avoid over-announcing">
          <p>
            With many indicators, especially skeletons, announce once for the whole group, not once for each piece. The{' '}
            {c('SkeletonText')}, {c('SkeletonBox')} and {c('SkeletonAvatar')} are hidden from assistive technology on purpose: put the announcement on the region around it.
          </p>
        </DocsSubsection>
        <DocsSubsection id="conveying-status" title="Conveying status">
          <p>
            Announce when a process starts, progresses, finishes or fails. A page load or a new focused element does not
            need an extra announcement. For the rest, use {c('role="status"')} or an {c('aria-live')} region. The region
            must always be in the page, not created only when there is a message.
          </p>
          <p>
            When filtering takes time, announce the number of results, like “5 items match the filter” or “No items match
            the filter”.
          </p>
        </DocsSubsection>
        <DocsSubsection id="partial-content" title="Partially loaded content">
          <p>
            Set {c('aria-busy="true"')} on a live region while it updates, and {c('aria-busy="false"')} when it is done,
            so that partial updates are not announced.
          </p>
        </DocsSubsection>
        <DocsSubsection id="focus" title="Focus management">
          <p>
            Follow the focus pattern of the component. After a failure with a validation message, move focus to the first
            focusable element in the error. When new content loads, move focus to its first focusable element.
          </p>
        </DocsSubsection>
        <DocsSubsection id="disabling" title="Disabling controls during loading">
          <p>
            The fields of a form can be disabled after the submit, so people know the edits are being saved. The button that
            started the process must not use {c('aria-disabled')}: keep it focusable and change its label, like “Saving…”.
          </p>
        </DocsSubsection>
        <DocsSubsection id="motion" title="Motion">
          <p>
            Do not turn off loading animations for people who prefer reduced motion. They show that the system did not
            freeze. Keep them as subtle as possible: under {c('prefers-reduced-motion')}, the spinner and the skeleton only
            get slower.
          </p>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
