import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { colors } from './src/theme';
import Icon from './src/components/Icon';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import CalendarMonthScreen from './src/screens/CalendarMonthScreen';
import AskScreen from './src/screens/AskScreen';
import SavedScreen from './src/screens/SavedScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import DetailScreen from './src/screens/DetailScreen';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICON = {
  Нүүр: 'home',
  Календарь: 'calendar',
  'AI туслах': 'chat',
  Хадгалсан: 'bookmark',
  Профайл: 'person',
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: { height: 76, paddingTop: 8, paddingBottom: 18, borderTopColor: colors.border },
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIcon: ({ color, focused }) => (
          <Icon name={TAB_ICON[route.name]} size={22} color={color} filled={focused && route.name === 'Хадгалсан'} />
        ),
      })}
    >
      <Tab.Screen name="Нүүр" component={HomeScreen} />
      <Tab.Screen name="Календарь" component={CalendarScreen} />
      <Tab.Screen name="AI туслах" component={AskScreen} />
      <Tab.Screen name="Хадгалсан" component={SavedScreen} />
      <Tab.Screen name="Профайл" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Login" component={LoginScreen} />
        <RootStack.Screen name="Main" component={MainTabs} />
        <RootStack.Screen name="Detail" component={DetailScreen} />
        <RootStack.Screen name="CalendarMonth" component={CalendarMonthScreen} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
