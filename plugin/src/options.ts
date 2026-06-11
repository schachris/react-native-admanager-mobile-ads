export type PluginProps = {
  ios: {
    asStaticFramework?: boolean;
    MobileAdsSDKVersion?: string;
    GoogleUmpSDKVersion?: string;
    GADApplicationIdentifier: string;
    NSUserTrackingUsageDescription?: string;
  };
  android: {
    MobileAdsSDKVersion?: string;
    GoogleUmpSDKVersion?: string;
    GADApplicationIdentifier: string;
  };
};
