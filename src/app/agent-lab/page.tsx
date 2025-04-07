'use client'

import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import Masthead from '@/sections/agent-lab/index'
import Agents from '@/sections/agent-lab/Agents'
import Infra from '@/sections/agent-lab/Infra'
import Unique from '@/sections/agent-lab/Unique'
import Roadmap from '@/sections/agent-lab/Roadmap'
import Partner from '@/sections/agent-lab/Partner'

export default function AgentLab() {
  return (
    <div className="bg-[#15142A] font-Exo2">
      <Header />
      <Masthead />
      <Agents />
      <Infra />
      <Unique />
      <Roadmap />
      <Partner />
      <Footer appearance="normal" />
    </div>
  )
}
