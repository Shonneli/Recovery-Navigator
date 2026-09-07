import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";
import SettingsScreen from "./screens/SettingsScreen";
import AddEntryScreen from "./screens/AddEntryScreen";
import EditEntryScreen from "./screens/EditEntryScreen";
import colors from "./theme/colors";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: "Recovery Navigator",
            headerRight: () => (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons
                  name="add-circle-outline"
                  size={26}
                  color="#fff"
                  onPress={() => navigation.navigate("AddEntry")}
                  style={{ marginRight: 16 }}
                />
                <Ionicons
                  name="settings-outline"
                  size={24}
                  color="#fff"
                  onPress={() => navigation.navigate("Settings")}
                  style={{ marginRight: 10 }}
                />
              </View>
            ),
          })}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: "Entry Details" }}
        />
        <Stack.Screen
          name="AddEntry"
          component={AddEntryScreen}
          options={{ title: "New Entry" }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: "Your Profile" }}
        />
        <Stack.Screen
        name="EditEntry"
        component={EditEntryScreen}
        options={{ title: "Edit Entry" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}