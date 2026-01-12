import CustomIcon from "@/src/shared/component/custom-icon";
import { useTheme } from "@/src/theme/useTheme";
import { Tabs } from "expo-router";
import { Dimensions, StyleSheet } from "react-native";

// Floating
//  tabBarStyle: {
//           position: "absolute",
//           bottom: 32,
//           width: width * 0.62,
//           marginHorizontal: width * 0.18,
//           justifyContent: "center",
//           alignSelf: "center",
//           borderRadius: 100,
//           height: 75,
//           backgroundColor: "white",
//           borderTopWidth: 0,
//           shadowColor: "#000",
//           shadowOffset: {
//             width: 0,
//             height: 4,
//           },
//           shadowOpacity: 0.03,
//           shadowRadius: 12,
//           elevation: 5,
//           paddingBottom: 0,
//           paddingHorizontal: 16,
//         },
//         tabBarItemStyle: {
//           height: 75,
//           paddingVertical: 8,
//         },
//         tabBarLabelStyle: {
//           fontSize: 14,
//           fontFamily: "Inter_400Regular",
//           marginTop: 4,
//         },
//         tabBarActiveTintColor: "#1a2c3aff",
//         tabBarInactiveTintColor: "#1a2c3aff",
const { width } = Dimensions.get("window");
export default function TabLayout() {
  const { themeStyles } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          ...themeStyles.bottomTabs,
          height: 75,
        },
        tabBarLabelStyle: {
          marginTop: 5,
        },
        tabBarActiveTintColor: themeStyles.secondaryIcon.color,
        tabBarInactiveTintColor: themeStyles.secondaryIcon.color,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Library",
          tabBarIcon: ({ color, size, focused }) => (
            <CustomIcon
              name={focused ? "library-filled" : "library-outlined"}
              size={28}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: "Events",
          tabBarIcon: ({ color, size, focused }) => (
            <CustomIcon
              name={focused ? "calendar-filled" : "calendar-outlined"}
              size={28}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <CustomIcon
              name={focused ? "profile-filled" : "profile-outlined"}
              size={28}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({});
