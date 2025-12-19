import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-col gap-5">
      <Button variant="primary" size="lg" rounded="full">
        Guardar cambios
      </Button>
      <hr />
      <Button iconLeft={<Loader2 className="h-4 w-4 animate-spin" />}>Cargando</Button>
    </div>
  )
}
