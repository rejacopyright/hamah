import { Stepper } from '@/components/layouts/Stepper'
import { StepperProvider, useStepper } from '@/hooks/StepperContext'
import { createFileRoute } from '@tanstack/react-router'
import { memo, useRef } from 'react'

export const Route = createFileRoute('/')({ component: App })

function AppPage() {
  const scrollTargetRef = useRef<HTMLDivElement>(null)

  const {
    steps,
    activeStep,
    activeSubIndex,
    handleNext,
    handlePrev,
    handleStepChange,
    handleSubStepSelect,
  } = useStepper()

  const Page = memo(steps[activeStep].items[activeSubIndex].page)

  return (
    <div className='flex flex-wrap md:flex-nowrap gap-8'>
      <div className='md:w-[35vw] bg-white p-6 border-r sticky h-[calc((100vh_-_var(--spacing)_*_16)_-_18px)] top-0 overflow-y-auto custom-scrollbar'>
        <Stepper
          steps={steps}
          activeStep={activeStep}
          activeSubIndex={activeSubIndex}
          onStepChange={handleStepChange}
          onSubStepChange={handleSubStepSelect}
        />
        <div ref={scrollTargetRef} />
      </div>
      <div className='w-full'>
        <Page />
        <div className='sticky bottom-0'>
          <div className='bg-white p-5 mt-5 rounded-tr-2xl rounded-tl-2xl border'>
            <div className='flex items-center justify-between'>
              <button
                onClick={handlePrev}
                disabled={activeStep === 0 && activeSubIndex === 0}
                className='px-4 py-2 bg-gray-100 text-gray-900 rounded-xl disabled:opacity-50 min-w-30 h-12'>
                Previous
              </button>
              <button
                onClick={() => {
                  handleNext()
                  setTimeout(() => {
                    if (scrollTargetRef.current) {
                      scrollTargetRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }
                  }, 300)
                }}
                disabled={
                  activeStep === steps.length - 1 &&
                  activeSubIndex === steps[activeStep].items.length - 1 &&
                  steps[activeStep].items.every((item) => item.completed)
                }
                className='px-4 py-2 bg-primary text-white rounded-xl disabled:opacity-50 min-w-30 h-12'>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <StepperProvider>
      <AppPage />
    </StepperProvider>
  )
}
