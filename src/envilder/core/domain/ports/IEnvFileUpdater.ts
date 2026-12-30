export interface IEnvFileUpdater {
  update(
    existingContent: string | null,
    variables: Record<string, string>,
  ): string;
}
