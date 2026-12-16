// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI surfaces' HOST SEAM: the app owns navigation, thread addresses
 *  and the follow-up hand-off, so the overview card receives those
 *  callbacks through its host prop. */
export interface AiHost {
  search(params: { q: string; ai?: boolean; mode?: string }): void;
  /** open the thread page with the follow-up composer's picks */
  followupThread(threadId: string, followup: { q: string; mode?: string; attachments?: unknown[] }): void;
}
