import React, { Suspense } from 'react'
import { Hero_annonces } from '@/components/features'
import Main_annonces from '@/components/features/Main_annonces'
import { AnnouncementsSection } from '@/components/features/annoncements/annoncementSession'

function Annonces_pages() {
  return (
    <>
    <Hero_annonces />
    {/* <Main_annonces /> */}
    {/* Main Announcements Section */}
      <Suspense fallback={<div>Loading announcements...</div>}>
        <AnnouncementsSection limit={8} showHeader={true} />
      </Suspense>
    </>
  )
}

export default  Annonces_pages