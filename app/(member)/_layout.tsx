import React from "react";
import { Tabs } from "expo-router";
import { colors } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";

export default function MemberLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 65,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
      <Tabs.Screen
        name="id-card"
        options={{
          title: "My ID",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="id-card" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
      <Tabs.Screen
        name="payouts"
        options={{
          title: "Payouts",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="wallet" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
      <Tabs.Screen
        name="zone"
        options={{
          title: "Zone",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="map" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
      <Tabs.Screen
        name="disaster"
        options={{
          title: "Disaster",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="thunderstorm" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
    </Tabs>
  );
}