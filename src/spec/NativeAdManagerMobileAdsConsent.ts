import {
  TurboModuleRegistry,
  type CodegenTypes,
  type TurboModule
} from "react-native";
import type { AdsConsentInfo } from "../UserMessagingPlatform";

export interface Spec extends TurboModule {
  reset(): void;
  getTCString(): Promise<string>;
  getPurposeConsents(): Promise<string>;
  getGdprApplies(): Promise<boolean>;
  showForm(): Promise<AdsConsentInfo>;
  showPrivacyOptionsForm(): Promise<AdsConsentInfo>;
  getConsentInfo(): Promise<AdsConsentInfo>;
  loadAndShowConsentFormIfRequired(): Promise<AdsConsentInfo>;
  requestInfoUpdate(
    options: CodegenTypes.UnsafeObject
  ): Promise<AdsConsentInfo>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  "AdManagerMobileAdsConsent"
);
