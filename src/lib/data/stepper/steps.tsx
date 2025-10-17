import type { StepData } from '@/components/layouts/Stepper'
import { FileSpreadsheet, Lightbulb, Rocket, Target } from 'lucide-react'
import { BriefSummary, ConceptSummary, ExecutionSummary, StrategySummary } from './summary'
import { CampaignBasics } from '@/views/stepper/brief/CampaignBasics'
import { MarketIntelligence } from '@/views/stepper/brief/MarketIntelligence'
import { StrategicObjectives } from '@/views/stepper/brief/StrategicObjectives'
import { Positioning } from '@/views/stepper/strategy/Positioning'
import { Targeting } from '@/views/stepper/strategy/Targeting'
import { Tagline } from '@/views/stepper/concept/Tagline'
import { VisualDirection } from '@/views/stepper/concept/VisualDirection'
import { AssetsProduction } from '@/views/stepper/execution/AssetsProduction'
import { LaunchPlan } from '@/views/stepper/execution/LaunchPlan'

export const stepItems: StepData[] = [
  {
    title: 'Step 1',
    label: 'Brief',
    icon: FileSpreadsheet,
    description: 'The more details you provide, the more accurate your generated strategy will be.',
    summary: BriefSummary,
    items: [
      { label: 'Campaign Basics', completed: false, page: CampaignBasics },
      { label: 'Market Intelligence', completed: false, page: MarketIntelligence },
      { label: 'Strategic Objectives', completed: false, page: StrategicObjectives },
    ],
  },
  {
    title: 'Step 2',
    label: 'Strategy',
    icon: Target,
    description: `We've designed strategies aligned with your objectives. Pick the one that feels right.`,
    summary: StrategySummary,
    items: [
      { label: 'Positioning', completed: false, page: Positioning },
      { label: 'Targeting', completed: false, page: Targeting },
    ],
  },
  {
    title: 'Step 3',
    label: 'Concept',
    icon: Lightbulb,
    description: 'Concept for your selected strategy.',
    summary: ConceptSummary,
    items: [
      { label: 'Tagline', completed: false, page: Tagline },
      { label: 'Visual Direction', completed: false, page: VisualDirection },
    ],
  },
  {
    title: 'Step 4',
    label: 'Execution',
    icon: Rocket,
    description: 'Your selected concept, now broken down into creative executions.',
    summary: ExecutionSummary,
    items: [
      { label: 'Assets Production', completed: false, page: AssetsProduction },
      { label: 'Launch Plan', completed: false, page: LaunchPlan },
    ],
  },
]
