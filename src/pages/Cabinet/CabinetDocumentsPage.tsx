import type { ReactNode } from 'react'
import { documentTypes, idCards, NEW } from '../../data/documents'
import { DocumentDetails, DocumentNotFound, DocumentsHome, DocumentTypeView, IdCardDetails, NewDocumentView } from '../../sections/cabinet/Documents/Documents'
import { CabinetLayout } from './CabinetLayout'

/** `''` → home; `vesiqe/<id>` → an ID card; `<type>` → its list; `<type>/yeni` → a new one; `<type>/<id>` → details. */
function view(path: string): ReactNode {
  if (!path) return <DocumentsHome />
  const [first, second, ...rest] = path.split('/')
  if (rest.length > 0) return <DocumentNotFound />

  if (first === 'vesiqe') {
    const card = idCards.find((item) => item.id === second)
    return card ? <IdCardDetails card={card} /> : <DocumentNotFound />
  }

  const type = documentTypes.find((item) => item.id === first)
  if (!type) return <DocumentNotFound />
  if (!second) return <DocumentTypeView type={type} />
  if (second === NEW && type.create) return <NewDocumentView type={type} />
  for (const category of type.categories) {
    const document = category.documents.find((item) => item.id === second)
    if (document) return <DocumentDetails type={type} category={category} document={document} />
  }
  return <DocumentNotFound />
}

/** Şəxsi kabinet · Sənədlərim (Figma page 512:1818). `path` is the part of the address after `…/senedler/`. */
export function CabinetDocumentsPage({ path }: { path: string }) {
  return (
    <CabinetLayout current="senedlerim" inner={path !== ''}>
      {view(path)}
    </CabinetLayout>
  )
}
