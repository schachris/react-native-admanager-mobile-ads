import { router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { ListItem } from "../components/ListItem";

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.container} contentContainerStyle={{}}>
        <ListItem title="Ad Screen" onPress={() => router.navigate("/ad")} />
        <ListItem title="Ads Screen" onPress={() => router.navigate("/ads")} />
        <ListItem
          title="Manager Screen"
          onPress={() => router.navigate("/manager")}
        />
        <ListItem
          title="AdConsent Screen"
          onPress={() => router.navigate("/ad-consent")}
        />
        <ListItem
          title="Test Cases Screen"
          onPress={() => router.navigate("/test-cases")}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "lightgray"
  }
});
