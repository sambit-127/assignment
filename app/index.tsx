import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Button, StatusBar, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

const WEBSITE_URI = "https://expo.dev"; 


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,  
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,    
  }),
});

export default function WebViewScreen() {

  // Function to send a notification
  const triggerNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title: "App Notification", body: message },
      trigger: { seconds: 3 } as Notifications.NotificationTriggerInput,
    });
  };

  // Send notification on page mount
  useEffect(() => {
    triggerNotification("Welcome! This notification appeared on page mount.");
  }, []);

  return (
    <View style={styles.container}>
      <WebView source={{ uri: WEBSITE_URI }} style={styles.webview} />
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.buttonContainer}>
        
        <Button
          title="Notification 1"
          onPress={() =>
            triggerNotification("This is the first distinct notification message!")
          }
          color="#4CAF50"
        />
        <Button
          title="Notification 2"
          onPress={() =>
            triggerNotification("This is the second distinct notification message!")
          }
          color="#2196F3"
        />
       
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  webview: { flex: 1, borderBottomWidth: 1, borderBottomColor: "#ddd" },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
});
