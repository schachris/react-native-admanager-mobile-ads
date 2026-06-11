import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

import type { CodegenTypes } from "react-native";

type LoaderDetails = {
  id: string;
  adUnitId: string;
  formatIds: string[];
  state: CodegenTypes.Int32;
  ad?: CodegenTypes.UnsafeObject;
  // {
  //   formatId: string;
  //   responseInfo: { [key: string]: Object };
  //   assets: AdAssets;
  //   assetKeys: string[];
  // };
};

export interface Spec extends TurboModule {
  start(): void;
  clearAll(): void;
  startWithCallback(
    callback: (status: CodegenTypes.UnsafeObject) => void
  ): void;
  setTestDeviceIds(testDeviceIds: ReadonlyArray<string>): void;

  requestAdTrackingTransparency(
    callback: (status: CodegenTypes.Int32) => void
  ): void;
  requestAdTrackingTransparencyBeforeAdLoad(shouldRequestATT: boolean): void;

  setCustomDefaultClickHandler(): Promise<void>;
  removeCustomDefaultClickHandler(): Promise<void>;

  createAdLoader(options: {
    adUnitId: string;
    formatIds: ReadonlyArray<string>;
    videoConfig?: {
      startMuted?: boolean;
      customControlsRequested?: boolean;
      clickToExpandRequested?: boolean;
    };
    /**
     * iOS only as android is managed differently
     * see GADAdRequestOptions for Android config
     */
    imageConfig?: {
      disableImageLoading?: boolean;
      shouldRequestMultipleImages?: boolean;
    };
  }): Promise<LoaderDetails>;
  loadRequest(
    adLoaderId: string,
    options: CodegenTypes.UnsafeObject
  ): Promise<LoaderDetails & { targeting: Object }>;

  removeAdLoader(loaderId: string): Promise<ReadonlyArray<string>>;

  getAvailableAdLoaderIds(): Promise<string[]>;
  getAdLoaderDetails(adLoaderId: string): Promise<LoaderDetails>;

  setIsDisplayingForLoader(loaderId: string): Promise<LoaderDetails>;
  setIsDisplayingOnViewForLoader(
    loaderId: string,
    viewTag: CodegenTypes.Int32
  ): Promise<LoaderDetails>;
  makeLoaderOutdated(loaderId: string): Promise<LoaderDetails>;
  destroyLoader(loaderId: string): Promise<LoaderDetails>;

  recordImpression(adLoaderId: string): Promise<LoaderDetails>;

  setCustomClickHandlerForLoader(loaderId: string): Promise<void>;
  removeCustomClickHandlerForLoader(loaderId: string): Promise<void>;

  recordClick(
    adLoaderId: string
  ): Promise<LoaderDetails & { assetKey: string }>;
  recordClickOnAssetKey(
    adLoaderId: string,
    assetKey: string
  ): Promise<LoaderDetails & { assetKey: string }>;

  // event emitter
  addListener: (eventName: string) => void;
  removeListeners: (count: number) => void;
}

export default TurboModuleRegistry.getEnforcing<Spec>("AdManagerMobileAds");
