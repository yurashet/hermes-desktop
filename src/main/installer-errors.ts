/** Recovery guidance follows the installer platform without guessing a cause. */
export function buildInstallErrorMessage(
  exitCode: number | null,
  platform: NodeJS.Platform = process.platform,
): string {
  const status =
    exitCode === null ? "was interrupted" : `failed (exit code ${exitCode})`;
  const shell = platform === "win32" ? "PowerShell" : "a terminal";
  return `Усталяванне ${status}.

Праверце журнал усталявання вышэй, каб знайсці каманду, якая не выканалася. Пераканайцеся ў наяўнасці сеткавага падключэння і правоў на запіс у каталог усталявання, затым паўтарыце.

Для ручнога ўсталявання адкрыйце ${shell} і выканайце інструкцыі для вашай платформы на https://github.com/NousResearch/hermes-agent#installation.

Пры вырашэнні праблем захоўвайце існуючую канфігурацыю Hermes і дадзеныя размоў.`;
}
