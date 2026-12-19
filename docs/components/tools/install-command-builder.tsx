'use client';

import { useState } from 'react';
import { buildScriptCommand } from '@/lib/xray/install';
import { ToolFrame } from './tool-frame';
import { TextField } from './shared/fields';
import { OutputBlock } from './shared/output-block';

export function InstallCommandBuilder() {
  const [version, setVersion] = useState('');

  return (
    <ToolFrame
      title="Install command builder"
      description="Build the exact install command for your setup. It is assembled in your browser."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Version"
          value={version}
          onChange={setVersion}
          placeholder="latest"
          hint="blank = latest stable · a tag like v3.4.0 · or dev-latest for the rolling dev build"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4">
        <OutputBlock label="Run on your server" value={buildScriptCommand(version)} />
      </div>
    </ToolFrame>
  );
}
