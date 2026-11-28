// @ts-nocheck
import { LanguageModelV2 } from '@alran/provider';
import { LanguageModelV2 } from '@alran/provider';
import { LanguageModelV2Middleware } from '@alran/provider';
import { LanguageModelV2Middleware } from '@alran/provider';
import { someOtherFunction } from '@alran/sdk';

// Multiple imports in one declaration
import {
  LanguageModelV2 as LMV1Multi,
  LanguageModelV2 as LMV2Multi,
  LanguageModelV2Middleware as LMV1MiddlewareMulti,
  LanguageModelV2Middleware as LMV2MiddlewareMulti,
} from '@alran/provider';

import { anotherFunction } from '@alran/sdk';

// Import with alias
import { LanguageModelV2 as LMV1 } from '@alran/provider';

// Mixed imports
import { LanguageModelV2 as LMV1Mixed } from '@alran/provider';

import { generateText } from '@alran/sdk';

// Should not affect other packages
import { LanguageModelV1 as LMV1Other } from 'some-other-package';
import { LanguageModelV2 as LMV2Other } from 'another-package';
