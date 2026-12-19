import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { UnderlinePanels } from '../../../components/molecules/UnderlinePanels/UnderlinePanels.tsx'

export function ControlledTabs() {
  const [index, setIndex] = useState(0)

  return (
    <Stack>
      <UnderlinePanels aria-label="Bills" selectedIndex={index} onSelect={setIndex}>
        <UnderlinePanels.Tab>Pending</UnderlinePanels.Tab>
        <UnderlinePanels.Tab>Paid</UnderlinePanels.Tab>
        <UnderlinePanels.Panel>Bills waiting for payment.</UnderlinePanels.Panel>
        <UnderlinePanels.Panel>Bills you have paid.</UnderlinePanels.Panel>
      </UnderlinePanels>
      <Stack direction="horizontal">
        <Button size="sm" onClick={() => setIndex(1)}>Open Paid</Button>
      </Stack>
    </Stack>
  )
}
