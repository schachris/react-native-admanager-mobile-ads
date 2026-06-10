import { useState } from "react";
import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";

import {
  AdAssets,
  AdDetails,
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
  tracker: {
    renew_counter: number;
    renew_afterError: number;
    impressions: number;
  };

  style?: StyleProp<ViewStyle>;

  adUnitId: string;
  formatId: string;

  targeting?: AdTargetingFields;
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
  color?: string;
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={{ paddingVertical: 5, paddingHorizontal: 4 }}
      onPress={() => {
        onPress();
      }}
    >
      <Text onPress={onPress} style={{ color, fontSize: 15 }}>
        {title}
      </Text>
    </TouchableOpacity>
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

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <View
      style={[
        style,
        {
          marginHorizontal: 8,
          borderWidth: 2,
          borderColor: "gray",
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 4,
          minWidth: 280
        }
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          gap: 3,
          justifyContent: "space-between",
          backgroundColor: "white"
        }}
      >
        <Button
          title="default"
          onPress={() => setSelectedIndex(0)}
          color={selectedIndex === 0 ? "green" : "blue"}
        />
        <Button
          title="base"
          onPress={() => setSelectedIndex(1)}
          color={selectedIndex === 1 ? "green" : "blue"}
        />
        <Button
          title="details"
          onPress={() => setSelectedIndex(2)}
          color={selectedIndex === 2 ? "green" : "blue"}
        />
        <Button
          title="targeting"
          onPress={() => setSelectedIndex(3)}
          color={selectedIndex === 3 ? "green" : "blue"}
        />
        <Button
          title="actions"
          onPress={() => setSelectedIndex(4)}
          color={selectedIndex === 4 ? "green" : "blue"}
        />
      </View>
      {selectedIndex === 0 ? (
        <View>
          <Text>
            visible: {String(adVisible)} Impressions: {tracker.impressions}{" "}
          </Text>
        </View>
      ) : selectedIndex === 1 ? (
        <View>
          <Text>visible: {String(adVisible)}</Text>
          <Text>{String(adUnitId)}</Text>
          <Text>formatId: {String(formatId)}</Text>
          <Text>State: {adStateToString(state)}</Text>
          <Text>Error: {error ? error.toString() : "-"}</Text>
          <Text>Renews: {tracker.renew_counter}</Text>
          <Text>Renews after Error: {tracker.renew_afterError}</Text>
          <Text>Impressions: {tracker.impressions}</Text>
        </View>
      ) : selectedIndex === 2 ? (
        <View>
          <Text>ID: {adId}</Text>
          <Text>AD: {JSON.stringify(ad || {})}</Text>
        </View>
      ) : selectedIndex === 3 ? (
        <View style={{ flexDirection: "row" }}>
          <View style={{ flex: 1, paddingRight: 6 }}>
            <Text>Targeting:</Text>
            {Object.keys(usedTargeting || {})
              .sort()
              .map((key) => {
                return (
                  <View
                    key={key}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between"
                    }}
                  >
                    <Text>{key}</Text>
                    <Text>
                      {
                        // @ts-ignore
                        usedTargeting![key]
                      }
                    </Text>
                  </View>
                );
              })}
          </View>
          <View style={{ flex: 1 }}>
            <Text>Preffered:</Text>
            {Object.keys(targeting || {})
              .sort()
              .map((key) => {
                return (
                  <View
                    key={key}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between"
                    }}
                  >
                    <Text>{key}</Text>
                    <Text>
                      {
                        // @ts-ignore
                        targeting![key]
                      }
                    </Text>
                  </View>
                );
              })}
          </View>
        </View>
      ) : (
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            paddingVertical: 8,
            justifyContent: "center"
          }}
        >
          <Button title="renew" onPress={renew} />
          <Button title="outdated" onPress={outdated} />
          <Button title="click" onPress={() => click()} />
        </View>
      )}
    </View>
  );
}
