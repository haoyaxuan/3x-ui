import { describe, it, expect } from 'vitest';
import { buildScriptCommand } from './install';

describe('buildScriptCommand', () => {
  it.each(['', ' Latest '])('uses the main install.sh for version %j', (version) => {
    expect(buildScriptCommand(version)).toBe(
      'bash <(curl -Ls https://raw.githubusercontent.com/haoyaxuan/3x-ui/main/install.sh)',
    );
  });

  it('pins a specific version by passing the tag to main install.sh', () => {
    expect(buildScriptCommand('v3.4.1')).toBe(
      'bash <(curl -Ls https://raw.githubusercontent.com/haoyaxuan/3x-ui/main/install.sh) v3.4.1',
    );
  });

  it('supports the rolling dev-latest build', () => {
    expect(buildScriptCommand('dev-latest')).toBe(
      'bash <(curl -Ls https://raw.githubusercontent.com/haoyaxuan/3x-ui/main/install.sh) dev-latest',
    );
  });
});
