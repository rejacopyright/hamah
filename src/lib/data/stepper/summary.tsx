export function BriefSummary() {
  return (
    <div className='bg-gray-50 rounded-2xl p-4 w-full mt-2'>
      <div className='mb-2'>
        <p className='text-[10pt] text-gray-400'>Client</p>
        <p className='text-sm font-medium text-gray-900'>National Bank of Saudi Arabia</p>
      </div>
      <div className='mb-2'>
        <p className='text-[10pt] text-gray-400'>Audience</p>
        <p className='text-sm font-medium text-gray-900'>
          Saudi nationals aged 25-40, tech-savvy, urban
        </p>
      </div>
      <div className='mb-2'>
        <p className='text-[10pt] text-gray-400'>Budget</p>
        <p className='text-sm font-medium text-gray-900'>$2M</p>
      </div>
      <div>
        <p className='text-[10pt] text-gray-400'>Timeline</p>
        <p className='text-sm font-medium text-gray-900'>12 weeks</p>
      </div>
    </div>
  )
}

export function StrategySummary() {
  return (
    <div className='bg-gray-50 rounded-2xl p-4 w-full mt-2'>
      <div className='inline-block border border-gray-300 text-sm text-gray-700 px-3 py-1 rounded-full mb-4'>
        Selected Strategy
      </div>
      <div className='font-semibold text-gray-900 line-clamp-1'>
        Cultural Authenticity with Mo...
      </div>
      <p className='text-sm text-gray-500 line-clamp-2'>
        Position NBSA's digital platform as the perfect harmony between...
      </p>
      <button className='mt-4 block ms-auto text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-purple-500 to-blue-500'>
        Change Strategy
      </button>
    </div>
  )
}

export function ConceptSummary() {
  return (
    <div className='bg-gray-50 rounded-2xl p-4 w-full mt-2'>
      <div className='inline-block border border-gray-300 text-sm text-gray-700 px-3 py-1 rounded-full mb-4'>
        Selected Concept
      </div>
      <div className='font-semibold text-gray-900 line-clamp-1'>Heritage Digital Club</div>
      <p className='text-sm text-gray-500 line-clamp-2'>
        Position NBSA's digital platform as the perfect harmony between...
      </p>
      <button className='mt-4 block ms-auto text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-purple-500 to-blue-500'>
        Change Concept
      </button>
    </div>
  )
}

export function ExecutionSummary() {
  return (
    <div className='bg-amber-300/10 rounded-2xl p-4 w-full mt-2'>
      <div className='font-semibold text-gray-900 pb-1'>Execution</div>
      <p className='text-sm text-gray-500 line-clamp-2'>Your selected concept, now broken clear</p>
    </div>
  )
}
