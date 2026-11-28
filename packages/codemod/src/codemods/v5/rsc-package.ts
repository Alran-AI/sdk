import { createTransformer } from '../lib/create-transformer';

/*
The `@alran/rsc` export has been extracted to a separate package `@alran/rsc`

Before:

```jsx
import { createStreamableValue } from '@alran/rsc';
```

After:

```bash
pnpm add @alran/rsc
```

```jsx
import { createStreamableValue } from '@alran/rsc';
```

Commit: https://github.com/vercel/ai/pull/5542
*/

export default createTransformer((fileInfo, api, options, context) => {
  const { j, root } = context;

  root
    .find(j.ImportDeclaration)
    .filter(path => path.node.source.value === '@alran/rsc')
    .forEach(path => {
      path.node.source.value = '@alran/rsc';
      context.hasChanges = true;
    });
});
