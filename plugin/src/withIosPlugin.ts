import {
  CodeGenerator,
  type ConfigPlugin,
  withInfoPlist,
  withPodfile
} from "expo/config-plugins";

import type { PluginProps } from "./options";

function toBooleanString(val: boolean) {
  return String(val);
}

const withIosPlugin: ConfigPlugin<PluginProps["ios"]> = (config, props) => {
  // validation
  if (!props.GADApplicationIdentifier) {
    throw new Error(
      "Please specify 'GADApplicationIdentifier' in the ios plugin section of 'react-native-admanager-mobile-ads'"
    );
  }

  const options = {
    asStaticFramework: false,
    ...props
  };

  // Add AppId to InfoPlist file
  const conf = withInfoPlist(config, (conf) => {
    conf.modResults.GADApplicationIdentifier = options.GADApplicationIdentifier;

    if (!conf.modResults.NSUserTrackingUsageDescription) {
      conf.modResults.NSUserTrackingUsageDescription =
        options.NSUserTrackingUsageDescription || "Used for tracking";
    }

    return conf;
  });

  // Update Podfile to allow modifying SDK Versions and usage of StaticFrameworks
  return withPodfile(conf, (config) => {
    let podfile = config.modResults.contents;

    const variablesToAdd = [
      `  $RNAdManagerMobileAdsAsStaticFramework=${toBooleanString(options.asStaticFramework)}`
    ];

    if (options.MobileAdsSDKVersion) {
      variablesToAdd.push(
        `  $RNAdManagerMobileAdsSDKVersion=${JSON.stringify(String(options.MobileAdsSDKVersion))}`
      );
    }
    if (options.GoogleUmpSDKVersion) {
      variablesToAdd.push(
        `  $RNGoogleUmpSDKVersion=${JSON.stringify(String(options.GoogleUmpSDKVersion))}`
      );
    }

    const results = CodeGenerator.mergeContents({
      tag: "react-native-admanager-mobile-ads",
      newSrc: variablesToAdd.join("\n"),
      anchor: /use_react_native/,
      offset: 0,
      src: podfile,
      comment: "#"
    });
    if (results.didMerge || results.didClear) {
      config.modResults.contents = results.contents;
    }
    return config;
  });
};

export default withIosPlugin;
