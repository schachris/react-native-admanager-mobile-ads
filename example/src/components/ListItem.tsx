import { Text, TouchableOpacity, View, StyleSheet } from "react-native";

type ListItemProps = {
  title: string;
  onPress: () => void;
};

export function ListItem({ title, onPress }: ListItemProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.chevron}>{">"}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 4
  },
  container: {
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 6,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    fontSize: 20,
    fontWeight: "bold"
  },
  chevron: {
    fontSize: 16
  }
});
