import { Download, UploadCloud } from 'lucide-react'

export function CampaignBasics() {
  return (
    <div className='max-w-4xl mx-auto bg-white space-y-6'>
      <div className='flex justify-between items-center'>
        <div className=''>
          <h2 className='text-xl font-semibold text-gray-800'>Campaign Basics</h2>
          <div className='text-[9pt] text-gray-500 mb-1'>
            Provide esential info about client, product, and resources.
          </div>
        </div>
        <button className='px-4 py-3 bg-gray-100 text-[11pt] text-gray-900 rounded-2xl min-w-30 flex items-center gap-2'>
          <Download size='18' />
          <div className=''>Import Brief</div>
        </button>
      </div>

      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Client Details</div>
        TechNova Inc. - a global SaaS company specializing in AI-driven business solutions. Their
        platform helps enterprises streamline operations, reduce costs, and scale efficiently.
        Previous projects include launching workflow automation tools and cloud integration
        campaigns. Core brand values: Innovation, Reliability, and Customer-Centricity.
      </div>

      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Product/Service</div>
        The focus of this campaign is NovaFlow, TechNova's new AI-powered workflow automation
        product. It targets mid-to-large enterprises seeking to optimize repetitive tasks, integrate
        with existing CRMs, and enhance operational efficiency. Key features: AI-driven task
        automation, predictive analytics, and seamless multi-platform integration.
      </div>

      <div className='bg-gray-100 text-gray-900 p-4 rounded-md text-sm'>
        <div className='text-[9pt] font-medium mb-1'>Mandatory Requirements</div>
        Must include TechNova's primary logo and tagline: “Smarter Workflows, Stronger Growth.”.
        Visual elements should align with the official blue-and-white brand palette. Avoid direct
        competitor comparisons (e.g., Zapier, UiPath). Ensure compliance with GDPR, data privacy
        regulations, and disclaimers on AI predictions.
      </div>

      {/* File Upload */}
      <div>
        <div className='font-medium'>Available Assets & Resources</div>
        <div className='text-[9pt] text-gray-500 mb-3'>
          Add all relevant doocuments such as logos, images, research, or references.
        </div>
        <div className='border-dashed border-3 border-gray-200 rounded-md p-6 text-center bg-gray-50'>
          <div className='flex flex-col items-center mb-3'>
            <button className='w-10 h-10 bg-gray-200 text-[11pt] text-gray-900 rounded-full flex items-center justify-center'>
              <UploadCloud size='25' />
            </button>
          </div>
          <p className='text-sm text-gray-600'>Click to upload your file or drag & drop here</p>
          <p className='text-xs text-gray-400 mt-1'>
            Supported file PDF, XLSX, WORD and maximum size 5MB
          </p>
        </div>
      </div>
    </div>
  )
}
