import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from "@angular/core";
import { createConsoleLogger, LogLevel } from "@configcat/sdk";
import { OpenFeatureModule } from "@openfeature/angular-sdk";
import { ConfigCatWebProvider } from "@openfeature/config-cat-web-provider";

const configCatProvider = ConfigCatWebProvider.create("configcat-sdk-1/PKDVCLf-Hq-h-kCzMp-L7Q/tiOvFw5gkky9LFu1Duuvzw", {
  logger: createConsoleLogger(LogLevel.Info),
  pollIntervalSeconds: 5,
});

async function initializeAsync() {
  try {
    // This calls `ConfigCatClient.waitForReady` under the hood, which waits for loading cached
    // config data from localStorage if it's up-to-date (i.e., not older than `pollIntervalSeconds`),
    // or if it's not, waits for the first config data fetch from the ConfigCat CDN.
    await configCatProvider.initialize();

    // **This is the key step**: Switching the underlying client to offline mode stops further polling.
    // However, the client will still be able to evaluate feature flags using the config data acquired
    // during initialization.
    configCatProvider.configCatClient!.setOffline();
  } catch (err) {
    console.log(err);
  } finally {
    document.body.classList.remove("loading");
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => initializeAsync()),
    provideBrowserGlobalErrorListeners(),
    importProvidersFrom(
      OpenFeatureModule.forRoot({
        provider: configCatProvider,
      }),
    ),
  ],
};
