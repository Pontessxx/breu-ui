import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'

export function ControlledTabs() {
  const [index, setIndex] = useState(0)

  return (
    <Stack>
      <UnderlineTabs aria-label="Bills" selectedIndex={index} onSelect={setIndex}>
        <UnderlineTabs.Item>Pending</UnderlineTabs.Item>
        <UnderlineTabs.Item>Paid</UnderlineTabs.Item>
        <UnderlineTabs.Panel>Bills waiting for payment.</UnderlineTabs.Panel>
        <UnderlineTabs.Panel>Bills you have paid.</UnderlineTabs.Panel>
      </UnderlineTabs>
      <Stack direction="horizontal">
        <Button size="sm" onClick={() => setIndex(1)}>Open Paid</Button>
      </Stack>
    </Stack>
  )
}
