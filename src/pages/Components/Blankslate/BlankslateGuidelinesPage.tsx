import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function BlankslateGuidelinesPage() {
  return (
    <ComponentPage
      name="Blankslate"
      slug="blankslate"
      description="Blankslate is used as a placeholder to tell people why content is missing and what to do next"
      status="Experimental"
      source="src/components/molecules/Blankslate"
      storybookId="molecules-blankslate"
    >
      <p>An empty state explains the feature and helps people start using it.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Visual</b> (optional): an icon that matches the content.</li>
          <li><b>Heading</b>: why there is nothing here.</li>
          <li><b>Description</b> (optional): short, without repeating the heading.</li>
          <li><b>Primary action</b> (optional): one, to create or set up.</li>
          <li><b>Secondary action</b> (optional): a link to learn more.</li>
          <li><b>Border</b> (optional): when there are other things on the screen.</li>
        </ul>
      </DocsSection>

      <DocsSection id="writing" title="Writing">
        <DoDont
          do="Say what is missing and what to do."
          dont="Do not only say there is no data."
          doSample={
            <Blankslate size="sm">
              <Blankslate.Heading as="h3">No interviews scheduled</Blankslate.Heading>
              <Blankslate.Description>Add a date when a company replies.</Blankslate.Description>
            </Blankslate>
          }
          dontSample={
            <Blankslate size="sm">
              <Blankslate.Heading as="h3">No data</Blankslate.Heading>
            </Blankslate>
          }
        />
      </DocsSection>

      <DocsSection id="cases" title="Common cases">
        <ul>
          <li><b>First use:</b> welcome the person and explain the feature in simple words.</li>
          <li><b>No results:</b> name the search or the filter, and offer to clear it.</li>
          <li><b>Everything done or removed:</b> say so. An action may not be needed.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
