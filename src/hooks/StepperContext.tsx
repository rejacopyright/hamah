import { createContext, useContext, useState, type ReactNode } from 'react'
import type { StepData } from '@/components/layouts/Stepper'
import { stepItems } from '@/lib/data/stepper/steps'

interface StepperContextProps {
  steps: StepData[]
  activeStep: number
  activeSubIndex: number
  canGoNext: boolean
  canGoPrev: boolean
  handleNext: () => void
  handlePrev: () => void
  handleStepChange: (e: number) => void
  handleSubStepSelect: (stepIndex: number, subIndex: number) => void
}

const StepperContext = createContext<StepperContextProps | null>(null)

export function StepperProvider({ children }: { children: ReactNode }) {
  const [steps, setSteps] = useState<StepData[]>(stepItems)
  const [activeStep, setActiveStep] = useState(0)
  const [activeSubIndex, setActiveSubIndex] = useState(0)

  function setActiveAndResetForward(stepIndex: number, subIndex: number) {
    const updatedSteps = steps.map((step, sIdx) => {
      if (sIdx < stepIndex) {
        const allCompletedItems = step.items.map((item) => ({
          ...item,
          completed: true,
        }))
        return { ...step, items: allCompletedItems }
      }

      if (sIdx === stepIndex) {
        const updatedItems = step.items.map((item, iIdx) => {
          if (iIdx <= subIndex) {
            return { ...item, completed: true }
          }
          return { ...item, completed: false }
        })
        return { ...step, items: updatedItems }
      }

      const resetItems = step.items.map((item) => ({
        ...item,
        completed: false,
      }))
      return { ...step, items: resetItems }
    })

    setSteps(updatedSteps)
    setActiveStep(stepIndex)
    setActiveSubIndex(subIndex)
  }

  function handleNext() {
    const currentStep = steps[activeStep]
    const currentSubItems = currentStep.items

    const isLastSub = activeSubIndex === currentSubItems.length - 1
    const isLastStep = activeStep === steps.length - 1

    if (!isLastSub) {
      setActiveAndResetForward(activeStep, activeSubIndex + 1)
    } else if (!isLastStep) {
      setActiveAndResetForward(activeStep + 1, 0)
    }
  }

  function handlePrev() {
    if (activeSubIndex > 0) {
      setActiveAndResetForward(activeStep, activeSubIndex - 1)
    } else if (activeStep > 0) {
      const prevStep = steps[activeStep - 1]
      const lastSub = prevStep.items.length - 1
      setActiveAndResetForward(activeStep - 1, lastSub)
    }
  }

  function handleSubStepSelect(stepIndex: number, subIndex: number) {
    setActiveAndResetForward(stepIndex, subIndex)
  }

  function handleStepChange(stepIndex: number) {
    setActiveStep(stepIndex)
    setActiveSubIndex(0)
  }

  const canGoNext = !(
    activeStep === steps.length - 1 &&
    activeSubIndex === steps[activeStep].items.length - 1 &&
    steps[activeStep].items.every((item) => item.completed)
  )

  const canGoPrev = !(activeStep === 0 && activeSubIndex === 0)

  const stateAndDispatcher = {
    steps,
    activeStep,
    activeSubIndex,
    canGoNext,
    canGoPrev,
    handleNext,
    handlePrev,
    handleStepChange,
    handleSubStepSelect,
  }

  return <StepperContext.Provider value={stateAndDispatcher}>{children}</StepperContext.Provider>
}

export function useStepper() {
  const context = useContext(StepperContext)
  if (!context) throw new Error('useStepper must be used inside StepperProvider')
  return context
}
