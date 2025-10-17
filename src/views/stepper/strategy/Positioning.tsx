import { StrategySummary } from '@/lib/data/stepper/summary'

export function Positioning() {
  return (
    <div className=''>
      <div className='mb-5'>
        <h2 className='text-xl font-semibold text-gray-800'>Positioning</h2>
        <div className='text-[9pt] text-gray-500 mb-1'>
          Provide esential info about client, product, and resources.
        </div>
      </div>
      <div className='grid grid-cols-3 space-x-5 space-y-5'>
        {Array(9)
          .fill('')
          .map((_, key) => (
            <div key={key} className=''>
              <StrategySummary />
            </div>
          ))}
      </div>
    </div>
  )
}
