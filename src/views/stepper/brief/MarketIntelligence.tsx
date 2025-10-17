import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown, Download, Plus, SquarePen } from 'lucide-react'
import { useState } from 'react'
import { ModalAudience } from './ModalAudience'
import { Checkbox } from '@/components/ui/checkbox'

export function MarketIntelligence() {
  const [showModalAudience, setShowModalAudience] = useState(false)
  return (
    <div className='mx-auto bg-white space-y-6'>
      <div className='flex justify-between items-center'>
        <div className=''>
          <h2 className='text-xl font-semibold text-gray-800'>Marker Intelligence</h2>
          <div className='text-[9pt] text-gray-500 mb-1'>
            Provide esential info about client, product, and resources.
          </div>
        </div>
        <button className='px-4 py-3 bg-gray-100 text-[11pt] text-gray-900 rounded-2xl min-w-30 flex items-center gap-2'>
          <Download size='18' />
          <div className='font-semibold'>Import Brief</div>
        </button>
      </div>

      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Market & Product Background</div>
        TechNova operates in the growing SaaS automation market, valued at $20B with an annual
        growth rate of 12%. Customers perceive workflow automation as essential for scaling
        operations but cite integration complexity as a challenge. Opportunities exist in mid-sized
        enterprises adopting digital transformation, while prevailing trends...
      </div>
      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Competitors</div>
        Direct competitors include Zapier and Integromat in local markets, while UiPath and
        Microsoft Power Automate dominate globally. Competitors are strong in ecosystem integrations
        and brand awareness, but many lack AI-powered predictive insights and user-friendly
        onboarding.
      </div>
      <div className='bg-gray-100 text-gray-900 rounded-md text-sm'>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <div className='flex items-center justify-between p-4'>
              <div className=''>
                <div className='text-[9pt] font-medium mb-1'>Target Audience</div>
                <div className='font-semibold'>Solo Living</div>
              </div>
              <ChevronDown size='18' />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-[var(--radix-dropdown-menu-trigger-width)]' align='end'>
            <DropdownMenuItem
              onSelect={() => setShowModalAudience(true)}
              className='flex items-center gap-2 font-medium py-2'>
              <Plus size='18' className='text-gray-900' />
              <div className=''>Create New Audience</div>
            </DropdownMenuItem>
            <DropdownMenuGroup>
              {['Solo Living', 'Enterpreneur', 'Designer', 'Developer', 'Marketer'].map((item) => (
                <DropdownMenuItem
                  key={item.replace(' ', '').toLowerCase()}
                  onSelect={() => setShowModalAudience(true)}
                  className='flex items-center justify-between py-2'>
                  <div className='flex items-center gap-2'>
                    <Checkbox />
                    <div className=''>{item}</div>
                  </div>
                  <SquarePen />
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <ModalAudience show={showModalAudience} setShow={setShowModalAudience} />
      </div>
      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Previous Campaigns & Learnings</div>
        The 2024 campaign generated 5,000 qualified leads with a 12% conversion rate. What worked:
        product demo webinars and targeted LinkedIn ads. What didn't: generic email outreach with
        low engagement. Key lesson: personalized campaigns and industry-focused messaging
        significantly outperform broad targeting.
      </div>
    </div>
  )
}
