
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ULTRON AI',
    short_name: 'ULTRON',
    description: 'Your Personal AI Voice Assistant',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#000000',
    theme_color: '#ff0000',
  }
}
