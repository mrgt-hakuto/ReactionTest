import type { Config } from 'stylelint';

export default {
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  rules: {
    'comment-empty-line-before': null,
    'font-family-name-quotes': 'always-unless-keyword',
  },
  ignoreFiles: ['dist/**/*', 'coverage/**/*'],
} satisfies Config;
