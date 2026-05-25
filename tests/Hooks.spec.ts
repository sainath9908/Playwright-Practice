import { test } from '@playwright/test';
test.beforeAll(async () => {
  console.log('Open Application');
});
test.beforeEach(async ({ page }) => {
  console.log('Login completed');
});
test('Hooks Example name', async ({ page }) => {
  console.log("Suresh IT Academy")
}
)
test('Location', async ({ page }) => {
  console.log("Suresh IT Academy in Hyderabad")
}
)
test.afterEach(async ({ page }) => {
  console.log('logout completed');
});
test.afterAll(async () => {
  console.log('Close Application');
});