'use client'

import { CampaignPlayer } from '../../Discovery'
import { PerfumeCarousel } from '../../PerfumeCarousel'
import { House } from '../../global/layout'
import { ChapterStage, KineticMarquee, StickyBackdropStage } from '../../global/motion'
import { AtelierSection, GiftingSection } from './EditorialSections'
import { FragranceCollection } from './FragranceCollection'

const marqueeNotes = [
  'Extrait de Parfum',
  'Aged Cambodian Oud',
  'Smoked Damask Rose',
  'Hand-Poured in Small Batches',
  'Saffron & Amber Woods',
  'Sealed at the Atelier',
]

export default function Storefront() {
  return (
    <House overlay>
      {add => (
        <div className="story-flow">
          {/* Chapter 1: Pinned Hero that recedes as Chapter 2 glides over it */}
          <StickyBackdropStage>
            <CampaignPlayer />
          </StickyBackdropStage>

          {/* Chapter 2: 3D Coverflow Orbital Stage overlapping the Hero */}
          <ChapterStage overlap zIndex={2} className="chapter-carousel">
            <PerfumeCarousel />
            <KineticMarquee items={marqueeNotes} />
          </ChapterStage>

          {/* Chapter 3: 3D Interactive Fragrance Collection */}
          <ChapterStage overlap={false} zIndex={3} className="chapter-collection">
            <FragranceCollection add={add} />
          </ChapterStage>

          {/* Chapter 4: Pinned Atelier Editorial that hands off into Gifting */}
          <StickyBackdropStage>
            <AtelierSection />
          </StickyBackdropStage>

          {/* Chapter 5: Gifting Curtain overlapping the Atelier */}
          <ChapterStage overlap zIndex={4} className="chapter-gifting">
            <GiftingSection />
          </ChapterStage>
        </div>
      )}
    </House>
  )
}
