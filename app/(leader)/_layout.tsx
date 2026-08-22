import React from "react";
import { Tabs } from "expo-router";
import { colors } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";

export default function LeaderLayout() {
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
        name="enroll"
        options={{
          title: "Enroll",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="person-add" size={size} color={color} />
          ),
          tabBarItemStyle: ({ focused }: { focused: boolean }) => ({
            backgroundColor: focused ? colors.safeBg : "transparent",
            margin: 4,
            borderRadius: 8,
          }),
        } as any}
      />
      <Tabs.Screen
        name="verify"
        options={{
          title: "Verify",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="scan" size={size} color={color} />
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
          title: "Zones",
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
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Audit Trail",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="receipt" size={size} color={color} />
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