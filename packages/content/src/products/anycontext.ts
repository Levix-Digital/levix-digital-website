import type { Product } from '../types'

/**
 * Source: AnyContext README (install scripts for Windows and Linux; the installer and release notes on the any-context-releases latest release page).
 * The site offers no download while the product is shown as coming soon (owner's decision).
 * Organizations use local models or a model server in their own VPC; individuals may also use a cloud provider.
 */
export const anycontext: Product = {
  id: 'anycontext',
  name: 'AnyContext',
  line: 'documents',
  statement:
    'Answers from your own folders and documentation, citing the files. In organizations the models run locally or in your own VPC; individuals may also choose a cloud provider.',
  status: 'in-development',
  site: 'https://anycontext.levix.digital',
  // Installer asset names from AnyContext's release workflow (.github/workflows/release.yml).
  releases: {
    repository: 'Levix-Digital/any-context-releases',
    downloads: { windows: 'actx-installer.exe', linux: 'actx-installer' },
  },
}
