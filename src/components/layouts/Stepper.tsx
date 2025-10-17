import { CheckCircle2, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ElementType, FC, ReactNode } from 'react'

export type StepData = {
  title: string
  label: string
  icon: ElementType
  description?: ReactNode
  summary: FC
  items: {
    label: string
    completed: boolean
    page: FC
  }[]
}

type StepperProps = {
  steps: StepData[]
  activeStep: number
  activeSubIndex: number
  onStepChange: (index: number) => void
  onSubStepChange: (stepIndex: number, subIndex: number) => void
}

export function Stepper({
  steps,
  activeStep,
  activeSubIndex,
  onStepChange,
  onSubStepChange,
}: StepperProps) {
  return (
    <div className=''>
      {steps?.map((step, i) => {
        const isActive = i === activeStep
        const isLast = i === steps.length - 1
        const isCompletedStep = step.items.every((item) => item.completed)
        const shouldExpand = isActive || isCompletedStep
        const stepIsDone = (isCompletedStep && !isActive) || (isLast && isCompletedStep)

        const Icon = step.icon
        const Summary = step.summary

        return (
          <div key={step.label} className='mb-1 last:mb-0 flex'>
            <div className='relative flex flex-col items-center mr-3'>
              <div
                className={cn(
                  'rounded-[7px] w-10 h-10 p-[2px] text-sm font-semibold transition-colors z-10',
                  shouldExpand ? 'border border-gray-500' : ''
                )}>
                <div
                  className={cn(
                    'flex items-center justify-center w-full h-full rounded-[5px] border',
                    shouldExpand
                      ? 'bg-primary text-white'
                      : 'bg-white group-hover:bg-primary text-gray-500'
                  )}>
                  {step.icon ? <Icon className='w-4 h-4' /> : i + 1}
                </div>
              </div>
              {!isLast && (
                <div
                  className={cn('w-[0px] flex-1 mt-1', stepIsDone ? 'bg-gray-700' : 'bg-gray-300')}
                />
              )}
            </div>

            <div className='flex-1 mb-3'>
              <button
                onClick={() => onStepChange(i)}
                className='w-full text-left group'
                type='button'>
                <p className='text-xs text-gray-400'>{step.title}</p>
                <p className={cn('font-medium')}>{step.label}</p>
              </button>

              {stepIsDone ? (
                <div className='ms-[-32px] ps-[32px] border-l-2 border-black'>
                  <Summary />
                </div>
              ) : (
                <>
                  {shouldExpand && step.description && (
                    <div className='ms-[-32px] ps-[32px] border-l-2 border-black mb-2'>
                      <p className='text-muted-foreground text-xs mt-2'>{step.description}</p>
                    </div>
                  )}

                  {shouldExpand && step.items && (
                    <div className='space-y-0'>
                      {step.items.map((item, idx) => {
                        const isActiveSub = isActive && idx === activeSubIndex
                        return (
                          <div
                            key={item.label}
                            className={cn(
                              'ms-[-32px] ps-[32px] border-l-2 pt-4 mt-[-15px]',
                              item.completed ? 'border-black' : 'border-gray-300'
                            )}>
                            <button
                              onClick={() => {
                                onStepChange(i)
                                onSubStepChange(i, idx)
                              }}
                              type='button'
                              className={cn(
                                'flex items-center justify-between w-full p-2 rounded-[7px] hover:bg-gray-50',
                                isActiveSub && 'bg-gray-100'
                              )}>
                              <p className='text-start font-medium text-[10pt]'>{item.label}</p>
                              {item.completed ? (
                                <CheckCircle2 className='bg-green-500 text-white w-5 h-5 rounded-full' />
                              ) : (
                                <Circle className='text-gray-400 w-4 h-4' />
                              )}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
