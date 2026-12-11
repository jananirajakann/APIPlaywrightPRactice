import { test as base, expect } from '@playwright/test';
import { CommonUtil } from '../utils/CommonUtil';

type CommonFixtures = {
  commonUtil: CommonUtil;
};

export const test = base.extend<CommonFixtures>({
  commonUtil: async ({}, use) => {
    await use(new CommonUtil());
  },
});

export { expect };