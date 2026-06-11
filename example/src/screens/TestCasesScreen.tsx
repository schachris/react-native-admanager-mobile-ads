import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Button,
  Image,
  SafeAreaView,
  ScrollView,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewStyle
} from "react-native";
import {
  AdManager,
  AdQueueLoader,
  AdsConsent,
  AdTrackingTransparencyStatus,
  type GADInitializationStatus,
  type GADNativeAdImageProps
} from "react-native-admanager-mobile-ads";
import {
  CustomNativeAdContainer,
  useAd
} from "../components/CustomNativeAdContainer";
import { LogBox } from "../components/LogBox";
import { Section } from "../components/Section";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  actionWithNoteContainer: {
    paddingVertical: 8,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: "gray",
    paddingHorizontal: 12,
    flexDirection: "row"
  },
  rowAction: {
    paddingHorizontal: 4,
    flex: 1,
    flexShrink: 1,
    flexDirection: "column"
  }
});

type CustomAdFormat = {
  title: string;
  subtitle: string;

  callToActionTitle?: string;
  callToActionSubtitle?: string;
  contentImage?: GADNativeAdImageProps;
  titleIcon?: GADNativeAdImageProps;
};

type CustomTargeting = { t: "d" | "l" };

const adUnitId = "/22248153318/test_native_ad";
const formatIds = ["12008639"];

export function TestCasesScreen() {
  const [log, setLog] = useState<any[]>([]);
  const addLog = (...addedLogs: any[]) =>
    setLog((logs) => [...logs, "\n", ...addedLogs]);

  const isMobileAdsStartCalledRef = useRef(false);

  const [allowedToRequestAds, setAllowedToRequestAds] = useState(false);
  //   const [withATT, setUseATT] = useState(false);
  //   async function startAdManager() {
  //     if (withATT) {
  //       AdManager.setOnlyRequestAdsAfterATTFinished(true);
  //       const status = await new Promise((resolve) => {
  //         AdManager.requestAdTrackingTransparency((resultStatus) =>
  //           resolve(resultStatus)
  //         );
  //       });
  //       addLog(`Requested ATT with Status: ${status}`);
  //     } else {
  //       addLog(`Run without ATT`);
  //     }

  //     const startResult = await new Promise((resolve) => {
  //       AdManager.startWithCallback((result) => {
  //         resolve(result);
  //       });
  //     });
  //     addLog(`Started SDK with result`, startResult);
  //   }

  async function startGoogleMobileAdsSDK() {
    addLog("try startGoogleMobileAdsSDK");
    const consentInfo = await AdsConsent.getConsentInfo();
    addLog(`consentInfo: ${JSON.stringify(consentInfo)}`);
    if (!consentInfo.canRequestAds) {
      addLog(`startGoogleMobileAdsSDK stopped -> cant request ads`);
      return;
    } else if (isMobileAdsStartCalledRef.current) {
      addLog(`startGoogleMobileAdsSDK stopped -> already called`);
    }

    isMobileAdsStartCalledRef.current = true;

    // (Optional, iOS) Handle Apple's App Tracking Transparency manually.
    const gdprApplies = await AdsConsent.getGdprApplies();
    addLog(`gdprApplies: ${String(gdprApplies)}`);
    const purposeConsent = await AdsConsent.getPurposeConsents();
    addLog(`purposeConsent: ${purposeConsent}`);
    const hasConsentForPurposeOne =
      gdprApplies && purposeConsent.startsWith("1");
    if (!gdprApplies || hasConsentForPurposeOne) {
      addLog(`requires ATT`);
      // Request ATT...
      const status = await new Promise<AdTrackingTransparencyStatus>(
        (resolve) => {
          AdManager.requestAdTrackingTransparency((resultStatus) =>
            resolve(resultStatus)
          );
        }
      );

      addLog(`Requested ATT with Status: ${status}`);
    }

    addLog(`initialize SDK`);
    // Initialize the Google Mobile Ads SDK.
    const startResult = await new Promise<GADInitializationStatus>(
      (resolve) => {
        AdManager.startWithCallback((result) => {
          resolve(result);
        });
      }
    );
    addLog(`Started SDK with result`, startResult);

    // Request an ad...
    setAllowedToRequestAds(true);
  }

  async function gatherConsent() {
    addLog("gatherConsent");
    const consentInfoUpdate = await AdsConsent.requestConsentInfoUpdate({
      // debugGeography
      // tagForUnderAgeOfConsent
    });
    addLog(`ConsentInfoUpdate: ${JSON.stringify(consentInfoUpdate)}`);
    addLog(`loadAndShowConsentFormIfRequired`);
    const result = await AdsConsent.loadAndShowConsentFormIfRequired();
    addLog(`ConsentFormResult: ${JSON.stringify(result)}`);
  }

  function start() {
    // Request consent information and load/present a consent form if necessary.
    gatherConsent()
      .then(startGoogleMobileAdsSDK)
      .catch((error) => console.error("Consent gathering failed:", error));

    // This sample attempts to load ads using consent obtained in the previous session.
    // We intentionally use .then() chaining (instead of await) to ensure parallel execution.
    startGoogleMobileAdsSDK();
  }

  const adSpecification = {
    adUnitId,
    formatIds
  };

  const queueRef = useRef<AdQueueLoader<
    CustomAdFormat,
    CustomTargeting
  > | null>(null);
  const [currentTargeting, setCurrentTargeting] = useState<
    undefined | CustomTargeting
  >(undefined);

  if (!queueRef.current && allowedToRequestAds) {
    addLog(`Create AdQueueLoader ${adSpecification}`);
    queueRef.current = new AdQueueLoader<CustomAdFormat, CustomTargeting>(
      adSpecification,
      {
        //Always keep 1 item in the loader
        length: 1
      },
      {
        targeting: currentTargeting
      }
    );
  }
  const queueLoader = queueRef.current;

  function setTargeting(t?: CustomTargeting) {
    setCurrentTargeting(t);
    queueLoader?.setOptions({ targeting: t });
  }

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <LogBox logs={log} />

      <ScrollView>
        <ActionWithNote
          title="Start"
          note={`Will initialize the sdk.\n(checks for consent, requests ATT if needed)`}
          onPress={() => {
            start();
          }}
        />

        <ActionWithNote
          title="Clear"
          note="Clear Consent, clear AdManager, you should still restart the app afterwards"
          onPress={() => {
            AdManager.clearAll();
            AdsConsent.reset();
            addLog("cleared");
          }}
        />

        <ActionWithNote
          title="Clear Logs"
          note="Clears the console"
          onPress={() => setLog([])}
        />

        <Section>
          <Text>
            Preferred Targeting: {JSON.stringify(currentTargeting || "none")}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <ActionWithNote
              title="T=d"
              note="Targeting dark mode"
              style={styles.rowAction}
              onPress={() => setTargeting({ t: "d" })}
            />
            <ActionWithNote
              title="T=l"
              note="Targeting light mode"
              style={styles.rowAction}
              onPress={() => setTargeting({ t: "l" })}
            />
            <ActionWithNote
              title="No targeting"
              note="Targeting dark mode"
              style={styles.rowAction}
              onPress={() => setTargeting(undefined)}
            />
          </View>
        </Section>

        <View style={{ paddingVertical: 4, alignItems: "center" }}>
          <Text>Allowed to request Ads: {String(allowedToRequestAds)}</Text>
          <Text>Has Loader: {String(Boolean(queueLoader))}</Text>
        </View>

        {queueLoader ? (
          <CustomNativeAdContainer
            adLoader={queueLoader}
            identifier={"CustomNativeAdContainer"}
            targeting={currentTargeting}
          >
            <AdLayout />
          </CustomNativeAdContainer>
        ) : (
          <View>
            <Text>No Loader yet</Text>
          </View>
        )}

        {/* <Section>
        <Text>Should request ATT before load</Text>
        <Switch
          onValueChange={(val) => {
            AdManager.setOnlyRequestAdsAfterATTFinished(val);
            setUseATT(val);
          }}
          value={withATT}
        />
      </Section> */}
        <View style={{ height: 400 }} />
      </ScrollView>
    </View>
  );
}

function ActionWithNote({
  title,
  onPress,
  note,
  style
}: {
  title: string;
  onPress: () => void;
  note: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.actionWithNoteContainer, style]}>
      <View style={{ width: 100 }}>
        <Button onPress={onPress} title={title} />
      </View>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text textBreakStrategy="simple">{note}</Text>
      </View>
    </View>
  );
}

function AdLayout() {
  const ad = useAd<CustomAdFormat>();
  if (!ad) {
    return <ActivityIndicator />;
  }
  return (
    <View
      style={{ marginHorizontal: 8, borderWidth: 2, borderColor: "orange" }}
    >
      <View style={{ flexDirection: "row", gap: 8 }}>
        {ad.assets.titleIcon ? (
          <Image
            source={{ uri: ad.assets.titleIcon.uri }}
            style={{
              width: 40,
              height: 40
            }}
          />
        ) : undefined}
        <View>
          <Text style={{ fontSize: 16, fontWeight: "700" }}>
            {ad.assets.title}
          </Text>
          <Text style={{ fontSize: 14 }}>{ad.assets.subtitle}</Text>
        </View>
      </View>
      {ad.assets.contentImage ? (
        <Image
          source={{ uri: ad.assets.contentImage.uri }}
          style={{
            width: "100%",
            aspectRatio:
              ad.assets.contentImage.width / ad.assets.contentImage.height
          }}
        />
      ) : undefined}
      <Text>{ad.assets.callToActionTitle}</Text>
      <Text>{ad.assets.callToActionSubtitle}</Text>
    </View>
  );
}
