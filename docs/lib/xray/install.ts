const REPO_RAW = 'https://raw.githubusercontent.com/mhsanaei/3x-ui/master/install.sh';

export function buildScriptCommand(version: string): string {
  const tag = version.trim();
  const command = `bash <(curl -Ls ${REPO_RAW})`;
  if (tag === '' || tag.toLowerCase() === 'latest') {
    return command;
  }
  return `${command} ${tag}`;
}
