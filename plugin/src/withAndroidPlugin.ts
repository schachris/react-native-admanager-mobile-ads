import {
  AndroidConfig,
  type ConfigPlugin,
  withAndroidManifest
} from "expo/config-plugins";

import type { PluginProps } from "./options";

const withAndroidPlugin: ConfigPlugin<PluginProps["android"]> = (
  config,
  props
) => {
  return withAndroidManifest(config, (config) => {
    if (!props.GADApplicationIdentifier) {
      throw new Error(
        "Please specify 'GADApplicationIdentifier' in the android plugin section of 'react-native-admanager-mobile-ads'"
      );
    }

    const options = {
      ...props
    };

    // Ad AppId to AndroidManifest file
    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(
      config.modResults
    );
    AndroidConfig.Manifest.addMetaDataItemToMainApplication(
      mainApplication,
      "com.google.android.gms.ads.APPLICATION_ID",
      options.GADApplicationIdentifier,
      "value"
    );

    return config;
  });
};

export default withAndroidPlugin;
