import type { Config } from 'prettier';

export default {
  trailingComma: 'all',
  semi: true,
  singleQuote: true,
  jsxSingleQuote: false,
  arrowParens: 'always',
  bracketSpacing: true,
  bracketSameLine: false,
  quoteProps: 'as-needed',
} satisfies Config;
