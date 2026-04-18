declare module 'playwright-extra-plugin-stealth' {
  import type { BrowserContextPlugin } from 'playwright';

  type StealthPlugin = () => BrowserContextPlugin;

  const StealthPlugin: StealthPlugin;

  export default StealthPlugin;
}