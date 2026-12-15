import { DELETION } from './deletion'
import { LegalDocument } from './LegalDocument'

/** /eliminar-conta: how to delete an account without the app, the address given to Google Play. */
export default function DeletionPage() {
  return <LegalDocument kind="deletion" doc={DELETION} />
}
