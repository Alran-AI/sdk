import { embed } from '@alran/sdk';

declare const model: any;
declare const value: string;

const options = {
  model,
  value,
  onEnd: () => {},
};

await embed(options);
