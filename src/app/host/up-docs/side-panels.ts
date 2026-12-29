/**
 * Whether the side panels show when a document opens. Inside an UP Docs page a design opens with
 * them hidden, so the canvas has the room, until the person shows them; that choice is then kept
 * for the designs opened next. Outside UP Docs the document's own profile decides.
 */
import { resolveEditorProfile, type EditorState } from '@open-pencil/core'

import { isUpDocsHost } from '@/app/host/up-docs/channel'
import { loadUpDocsSidePanels, saveUpDocsSidePanels } from '@/app/shell/layout-storage'

export function sidePanelsOpen(state: EditorState): boolean {
  const { panelsOpen } = resolveEditorProfile(state)
  return panelsOpen && (!isUpDocsHost() || loadUpDocsSidePanels())
}

/** Keeps the choice made inside UP Docs. A board always opens without panels, so it is no choice. */
export function rememberSidePanels(state: EditorState, shown: boolean): void {
  if (isUpDocsHost() && resolveEditorProfile(state).panelsOpen) saveUpDocsSidePanels(shown)
}
