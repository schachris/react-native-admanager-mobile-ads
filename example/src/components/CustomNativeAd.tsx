import React, { useCallback, useState } from "react";

import { Text, View, type StyleProp, type ViewStyle } from "react-native";

import {
  useVisibleCustomNativeAd,
  type AdAssets,
  type CustomNativeAdHookReturnType
} from "react-native-admanager-mobile-ads";
import { VisibilityAwareView } from "react-native-visibility-aware-view";

import type { AdQueueLoader } from "../../../src/AdQueueLoader";
import { AdDebugView } from "./AdDebugView";

export type CustomNativeAdProps<AdFormatType extends AdAssets, Targeting> = {
  children?: (
    props: CustomNativeAdHookReturnType<AdFormatType, Targeting> & {
      visible: boolean;
    }
  ) => React.ReactNode;
  style?: StyleProp<ViewStyle>;

  adLoader: AdQueueLoader<AdFormatType, Targeting>;
  msToDisplayTillImpressionRecording?: number;
  msToDisplayTillRenew?: number;

  identifier?: string;
};

export function CustomNativeAd<AdFormatType extends AdAssets, Targeting>(
  props: CustomNativeAdProps<AdFormatType, Targeting>
) {
  const {
    children,
    adLoader,
    style,
    msToDisplayTillImpressionRecording = 2000,
    msToDisplayTillRenew = 30 * 1000,
    identifier
  } = props;

  const [visible, setVisibility] = useState<boolean>(false);
  const onBecomeVisible = useCallback(() => {
    setVisibility(true);
  }, [setVisibility]);
  const onBecomeInvisible = useCallback(() => {
    setVisibility(false);
  }, [setVisibility]);

  const customAdProps = useVisibleCustomNativeAd({
    visible,
    msToDisplayTillRenew,
    msToDisplayTillImpressionRecording,
    adLoader,
    log: !!identifier,
    identifier
  });

  const adSpecification = adLoader.getSpecification();

  return (
    <View>
      <VisibilityAwareView
        minVisibleArea={0.5}
        style={style}
        onBecomeVisible={onBecomeVisible}
        onBecomeInvisible={onBecomeInvisible}
      >
        <Text>visible: {String(visible)}</Text>
        {children?.({ visible, ...customAdProps })}
      </VisibilityAwareView>
      <AdDebugView
        error={customAdProps.error}
        adUnitId={adSpecification.adUnitId}
        state={customAdProps.state}
        adId={customAdProps.id}
        targeting={adLoader.getOptions()?.targeting}
        usedTargeting={customAdProps.targeting}
        tracker={customAdProps.tracker}
        formatId={adSpecification.formatIds[0]!}
        renew={customAdProps.renew}
        click={customAdProps.click}
        outdated={customAdProps.outdated}
        adVisible={visible}
      />
    </View>
  );
}
