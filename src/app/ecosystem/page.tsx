'use client'

import { useEffect, useState } from 'react'
import { request } from '@/apis/request'
import { ECOSYSTEM_API } from '@/apis/constants'

import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import Background from '@/sections/ecosystem/Background'
import Masthead from '@/sections/ecosystem/Masthead'
import Content from '@/sections/ecosystem/Content'

export default function Ecosystem() {
  const list = useData()

  return (
    <div className="relative bg-[#0D0C00] font-Exo2">
      <Header />

      <Background />

      <Masthead />
      <Content list={list} />

      <Footer appearance="simple" />
    </div>
  )
}

function useData() {
  const [list, setList] = useState<Record<string, any>[]>([])

  useEffect(() => {
    async function fetchData() {
      const res = await request(ECOSYSTEM_API)
      const data = (res.data || {}) as Record<string, any>
      const list = Object.keys(data).map((key) => {
        const item = data[key]
        item.name = key
        return item
      })
      setList(list)
    }
    fetchData()
  }, [])

  return list
}
