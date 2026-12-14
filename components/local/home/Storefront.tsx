'use client'

import { CampaignPlayer } from '../../Discovery'
import { PerfumeCarousel } from '../../PerfumeCarousel'
import { House } from '../../global/layout'
import { AtelierSection, GiftingSection } from './EditorialSections'
import { FragranceCollection } from './FragranceCollection'

export default function Storefront() {
  return (
    <House overlay>
      {add => (
        <>
          <CampaignPlayer />
          <PerfumeCarousel />
          <FragranceCollection add={add} />
          <AtelierSection />
          <GiftingSection />
        </>
      )}
    </House>
  )
}
