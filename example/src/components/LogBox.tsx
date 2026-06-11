import { useEffect, useRef } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type LogEntry = string | Record<string, unknown> | unknown;

type LogBoxProps = {
  logs: LogEntry[];
};

export function LogBox({ logs }: LogBoxProps) {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);

    return () => clearTimeout(timeout);
  }, [logs]);

  const renderLogItem = (item: LogEntry, index: number) => {
    if (item === "\n") {
      return <View key={index} style={styles.separator} />;
    }

    const text =
      typeof item === "string" ? item : JSON.stringify(item, null, 2);

    return (
      <View key={index} style={styles.logItem}>
        <Text selectable selectionColor="#45342155" style={styles.text}>
          {text}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView ref={scrollRef} style={styles.scroll}>
        {logs.map(renderLogItem)}
      </ScrollView>

      <Text style={styles.title}>logs:</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 6,
    marginHorizontal: 4,
    borderWidth: 2,
    borderRadius: 6,
    borderColor: "gray",
    minHeight: 60
  },
  scroll: {
    height: 260
  },
  logItem: {
    marginBottom: 4
  },
  separator: {
    height: 1,
    width: "100%",
    backgroundColor: "lightgray",
    marginVertical: 4
  },
  text: {
    color: "black"
  },
  title: {
    position: "absolute",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 6,
    padding: 3,
    marginHorizontal: 12,
    color: "#919191"
  }
});
