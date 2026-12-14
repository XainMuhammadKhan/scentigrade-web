'use client'

import { Drawer } from '../ui'
import { FragranceSearch } from '../../FragranceSearch'

type SearchDrawerProps = {
  open: boolean
  onClose: () => void
}

export function SearchDrawer({ open, onClose }: SearchDrawerProps) {
  return (
    <Drawer open={open} onClose={onClose} title="Search" variant="search">
      <FragranceSearch onChoose={onClose} />
    </Drawer>
  )
}
