import { createTransformer } from '../lib/create-transformer';

/**
 * Migrates from ai/react to @alran/react:
 * - import { useChat } from 'ai/react' → import { useChat } from '@alran/react'
 */
export default createTransformer((fileInfo, api, options, context) => {
  const { j, root } = context;

  // Transform imports from 'ai/react' to '@alran/react'
  root
    .find(j.ImportDeclaration, {
      source: {
        value: 'ai/react',
      },
    })
    .forEach((path: any) => {
      path.node.source.value = '@alran/react';
      context.hasChanges = true;
    });
});
