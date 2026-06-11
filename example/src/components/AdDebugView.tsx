import { useState } from "react";
import {
  type StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ViewStyle
} from "react-native";

import {
  type AdAssets,
  type AdDetails,
  AdState,
  adStateToString
} from "react-native-admanager-mobile-ads";

export interface AdDebugViewProps<
  AdFormatType extends AdAssets,
  AdTargetingFields
> {
  state: AdState;
  adId: string;
  ad?: AdDetails<AdFormatType>;
  usedTargeting: AdTargetingFields;
  targeting?: AdTargetingFields;

  tracker: {
    renew_counter: number;
    renew_afterError: number;
    impressions: number;
  };

  style?: StyleProp<ViewStyle>;

  adUnitId: string;
  formatId: string;

  adVisible?: boolean;

  renew: () => void;
  click: (assetKey?: string) => void;
  outdated: () => void;
  error?: Error;
}

function Button({
  title,
  color,
  onPress
}: {
  title: string;
  color?: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={[styles.buttonText, color ? { color } : null]}>{title}</Text>
    </TouchableOpacity>
  );
}

function KeyValueRow({ k, v }: { k: string; v: any }) {
  return (
    <View style={styles.kvRow}>
      <Text>{k}</Text>
      <Text>{String(v)}</Text>
    </View>
  );
}

export function AdDebugView<AdFormatType extends AdAssets, AdTargetingFields>(
  props: AdDebugViewProps<AdFormatType, AdTargetingFields>
) {
  const {
    style,
    targeting,
    adUnitId,
    formatId,
    ad,
    state,
    tracker,
    usedTargeting,
    adId,
    adVisible,
    click,
    outdated,
    renew,
    error
  } = props;

  const [tab, setTab] = useState(0);

  const renderTab = () => {
    switch (tab) {
      case 0:
        return (
          <Text>
            visible: {String(adVisible)} impressions: {tracker.impressions}
          </Text>
        );

      case 1:
        return (
          <>
            <Text>visible: {String(adVisible)}</Text>
            <Text>{adUnitId}</Text>
            <Text>formatId: {formatId}</Text>
            <Text>state: {adStateToString(state)}</Text>
            <Text>error: {error ? error.toString() : "-"}</Text>
            <Text>renews: {tracker.renew_counter}</Text>
            <Text>renews after error: {tracker.renew_afterError}</Text>
            <Text>impressions: {tracker.impressions}</Text>
          </>
        );

      case 2:
        return (
          <>
            <Text>ID: {adId}</Text>
            <Text>AD: {JSON.stringify(ad ?? {}, null, 2)}</Text>
          </>
        );

      case 3:
        return (
          <View style={styles.twoColumn}>
            <View style={styles.column}>
              <Text>Targeting:</Text>
              {Object.keys(usedTargeting ?? {})
                .sort()
                .map((key) => (
                  <KeyValueRow
                    key={key}
                    k={key}
                    v={(usedTargeting as any)?.[key]}
                  />
                ))}
            </View>

            <View style={styles.column}>
              <Text>Preferred:</Text>
              {Object.keys(targeting ?? {})
                .sort()
                .map((key) => (
                  <KeyValueRow
                    key={key}
                    k={key}
                    v={(targeting as any)?.[key]}
                  />
                ))}
            </View>
          </View>
        );

      default:
        return (
          <View style={styles.actions}>
            <Button title="renew" onPress={renew} />
            <Button title="outdated" onPress={outdated} />
            <Button title="click" onPress={() => click()} />
          </View>
        );
    }
  };

  const tabs = ["default", "base", "details", "targeting", "actions"];

  return (
    <View style={[styles.container, style as any]}>
      <View style={styles.tabRow}>
        {tabs.map((t, i) => (
          <Button
            key={t}
            title={t}
            onPress={() => setTab(i)}
            color={tab === i ? "green" : "blue"}
          />
        ))}
      </View>

      {renderTab()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    borderWidth: 2,
    borderColor: "gray",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 280
  },

  tabRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white"
  },

  button: {
    paddingVertical: 5,
    paddingHorizontal: 6
  },

  buttonText: {
    fontSize: 15
  },

  twoColumn: {
    flexDirection: "row"
  },

  column: {
    flex: 1,
    paddingRight: 6
  },

  kvRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  actions: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 8,
    justifyContent: "center"
  }
});
