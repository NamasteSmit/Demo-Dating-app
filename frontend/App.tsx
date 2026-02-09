// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// import { registerRootComponent } from "expo";
// import React from "react";

// import React, { useState } from "react";
// import { StyleSheet, View } from "react-native";
// import ChatListScreen from "./app/chat/chatListScreen";
// import ChatScreen from "./app/chat/chatScreen";
// import HomeScreen from "./app/onboarding/homeScreen";
// import NavBottom from "./components/ui/bottomNav";

// type RootStackParamList = {
//   ChatList: undefined;
//   Chat: { userId: string };
// };

// const Stack = createStackNavigator<RootStackParamList>();

// function App() {
//   console.log("✅ App.tsx loaded");
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="ChatList" component={ChatListScreen} />
//         <Stack.Screen name="Chat" component={ChatScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// export default registerRootComponent(App);

// export default function App() {
//   const [activeScreen, setActiveScreen] = useState("home");

//   // 👇 simple navigation handler
//   const handleNavigate = (screen) => {
//     setActiveScreen(screen);
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.screenWrapper}>
//         {activeScreen === "home" && (
//           <HomeScreen
//             onViewProfile={(p) => console.log("View:", p.name)}
//             onMatch={(p) => console.log("Matched:", p.name)}
//             onNavigate={handleNavigate}
//           />
//         )}
//         {/* You can add more screens here like:
//             activeScreen === "settings" && <SettingsScreen />
//         */}
//       </View>

//       {/* ✅ Global bottom navigation */}
//       <NavBottom
//         activeScreen={activeScreen}
//         onNavigate={handleNavigate}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   screenWrapper: {
//     flex: 1,
//     marginBottom: 70, // space for bottom nav
//   },
// });
