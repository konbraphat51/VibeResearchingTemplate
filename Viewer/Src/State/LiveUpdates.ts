/** Receives file-change events from the dev server and refreshes the index; pages watch {@link lastDocumentChange}. */
import { shallowRef } from "vue";

import { DOCUMENTS_CHANGED_EVENT, type DocumentsChangedPayload } from "../../Shared/ApiTypes.ts";
import { refreshDocumentIndex } from "./DocumentIndex.ts";

/** The latest batch of changed document paths, or null before the first change. */
export const lastDocumentChange = shallowRef<{ paths: string[]; receivedAt: number } | null>(null);

/** Starts listening; does nothing outside the dev server, where no change events exist. */
export function startLiveUpdates(): void {
  import.meta.hot?.on(DOCUMENTS_CHANGED_EVENT, (payload: DocumentsChangedPayload) => {
    lastDocumentChange.value = { paths: payload.paths, receivedAt: Date.now() };
    void refreshDocumentIndex();
  });
}
