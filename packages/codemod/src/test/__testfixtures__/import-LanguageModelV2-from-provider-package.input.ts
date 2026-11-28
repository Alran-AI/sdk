// @ts-nocheck
import { LanguageModelV1 } from '@alran/sdk';
import { LanguageModelV2 } from '@alran/sdk';
import { LanguageModelV1Middleware } from '@alran/sdk';
import { LanguageModelV2Middleware } from '@alran/sdk';
import { someOtherFunction } from '@alran/sdk';

// Multiple imports in one declaration
import { 
  LanguageModelV1 as LMV1Multi, 
  LanguageModelV2 as LMV2Multi, 
  LanguageModelV1Middleware as LMV1MiddlewareMulti,
  LanguageModelV2Middleware as LMV2MiddlewareMulti,
  anotherFunction 
} from '@alran/sdk';

// Import with alias
import { LanguageModelV1 as LMV1 } from '@alran/sdk';

// Mixed imports
import { LanguageModelV1 as LMV1Mixed, generateText } from '@alran/sdk';

// Should not affect other packages
import { LanguageModelV1 as LMV1Other } from 'some-other-package';
import { LanguageModelV2 as LMV2Other } from 'another-package';
