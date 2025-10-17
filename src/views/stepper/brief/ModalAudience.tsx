import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CampaignBasics } from './CampaignBasics'
import { type ReactNode } from 'react'
import { BarChart, Book, Briefcase, Link, MapPin, Rocket, Target, User } from 'lucide-react'
import { useStepper } from '@/hooks/StepperContext'

interface Props {
  show: boolean
  setShow: (e: boolean) => void
}

interface DetailItemProps {
  icon: ReactNode
  label: string
  value: string
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className='flex items-start space-x-2'>
      <div className='bg-white p-2 rounded-lg border'>
        <div className='mt-0.5 text-gray-500'>{icon}</div>
      </div>
      <div>
        <div className='font-medium text-black text-sm'>{value}</div>
        <div className='text-xs text-gray-400'>{label}</div>
      </div>
    </div>
  )
}

function RightSide() {
  return (
    <div className='max-w-3xl mx-auto bg-white rounded-xl shadow border'>
      <div className='border-b bg-gray-100 inline-flex items-center p-1 rounded-[8px] m-3'>
        <div className='px-4 py-2 rounded-md text-sm font-medium bg-white text-black shadow'>
          Persona Detail
        </div>
        <div className='px-4 py-2 rounded-md text-sm font-medium text-gray-900'>Live Chat</div>
      </div>

      <div className='pt-6 bg-gray-50 p-6'>
        <div className=''>
          <div className='w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center'>
            <User size={30} className='text-gray-400' />
          </div>
          <div className='mt-2'>
            <div className='font-semibold'>Marly Queen</div>
            <p className='text-sm text-gray-500 mt-1'>
              “I thrive on connecting with people and staying ahead of new ideas.”
            </p>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-2 mt-5 text-sm text-gray-700'>
          <DetailItem icon={<User size={16} />} label='Gender' value='Female' />
          <DetailItem icon={<BarChart size={16} />} label='Age' value='34 Years Old' />
          <DetailItem icon={<MapPin size={16} />} label='Location' value='Urban city' />
          <DetailItem icon={<Link size={16} />} label='Relationship status' value='Single' />
          <DetailItem icon={<Briefcase size={16} />} label='Title' value='Marketing Manager' />
          <DetailItem
            icon={<Book size={16} />}
            label='Education'
            value='Bachelor’s Degree in Marketing'
          />
        </div>

        {/* Description */}
        <div className='text-sm text-gray-700 mt-6 space-y-4'>
          <p>
            Marly Queen is a 34-year-old extroverted woman living solo in the city and working as a
            marketing manager. She enjoys socializing with colleagues after work, attending
            networking events, and investing in her personal and professional growth. Marly thrives
            in dynamic environments where creativity and collaboration are highly valued.
          </p>
          <p>
            She actively experiments with new tools and strategies, keeping herself at the forefront
            of marketing innovations, and sees technology as a way to enhance (not replace) human
            creativity.
          </p>
        </div>

        <div className='bg-white rounded-xl border mt-6 p-4'>
          <h3 className='flex items-center font-semibold mb-3 gap-2'>
            <div className='bg-white p-2 rounded-lg border'>
              <Target size={14} />
            </div>
            Goals
          </h3>
          <ul className='list-disc pl-6 text-sm space-y-1 text-gray-700'>
            <li>Expand her professional network</li>
            <li>Stay updated with the latest marketing trends</li>
            <li>Achieve career growth and leadership roles</li>
            <li>Stay updated with the latest marketing trends</li>
          </ul>
        </div>

        <div className='bg-white rounded-xl border mt-4 p-4'>
          <h3 className='flex items-center font-semibold mb-3 gap-2'>
            <div className='bg-white p-2 rounded-lg border'>
              <Rocket size={14} />
            </div>
            Motivations
          </h3>
          <ul className='list-disc pl-6 text-sm space-y-1 text-gray-700'>
            <li>Growing her career and achieving recognition in her field</li>
            <li>Building strong professional and social connections</li>
            <li>Staying ahead of marketing trends and innovations</li>
            <li>Personal development and self-improvement</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export function ModalAudience({ show, setShow }: Props) {
  const { handleNext } = useStepper()
  return (
    <Dialog open={show} onOpenChange={setShow}>
      <DialogContent className='!max-w-[calc(100vw-50px)] h-[calc(100vh-50px)] p-6'>
        <div className='flex flex-col'>
          <DialogHeader>
            <DialogTitle>Solo Living</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          <div className='flex-1 py-4'>
            <div className='flex gap-5 custom-scrollbar overflow-y-auto max-h-[77vh]'>
              <CampaignBasics />
              <RightSide />
            </div>
          </div>
          <DialogFooter className='!flex-col'>
            <div className='flex items-center justify-end gap-4'>
              <DialogClose asChild>
                <Button variant='outline'>Remove</Button>
              </DialogClose>
              <Button
                onClick={() => {
                  handleNext()
                  setShow(false)
                }}>
                Save Changes
              </Button>
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
