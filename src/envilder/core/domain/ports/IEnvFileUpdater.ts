/** Writes variables into the content of a `.env` file without losing any. */
export interface IEnvFileUpdater {
  /**
   * The new content of the file: only the assignments of `variables` change and
   * the new ones are appended. `existingContent` is `null` when there is no
   * file yet. Throws when a value cannot be written without altering another.
   */
  update(
    existingContent: string | null,
    variables: Record<string, string>,
  ): string;
}
