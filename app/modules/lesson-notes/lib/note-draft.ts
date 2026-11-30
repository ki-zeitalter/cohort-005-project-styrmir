import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraftStatus =
  | "empty"
  | "saved"
  | "unsaved"
  | "blank"
  | "too-long";

export type NoteDraft = {
  /** Characters that will be saved: the server trims the note first. */
  length: number;
  maxLength: number;
  canSave: boolean;
  status: NoteDraftStatus;
};

export const BLANK_NOTE_MESSAGE = "Write something before saving your note.";
export const NOTE_TOO_LONG_MESSAGE = `Your note is over ${MAX_NOTE_LENGTH.toLocaleString("en")} characters.`;

export function describeNoteDraft(draft: string, saved: string): NoteDraft {
  const body = draft.trim();
  const status = draftStatus(body, saved.trim());

  return {
    length: body.length,
    maxLength: MAX_NOTE_LENGTH,
    canSave: status === "unsaved",
    status,
  };
}

function draftStatus(body: string, saved: string): NoteDraftStatus {
  if (body.length > MAX_NOTE_LENGTH) return "too-long";
  if (body === saved) return saved.length > 0 ? "saved" : "empty";
  // The server rejects an empty note, so clearing one cannot be saved.
  return body.length === 0 ? "blank" : "unsaved";
}
