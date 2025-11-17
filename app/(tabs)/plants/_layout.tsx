import { Stack } from 'expo-router';

import React from 'react';

export default function PlantsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen 
        name="add" 
        options={{ 
          presentation: 'modal',
          headerShown: true,
          headerTitle: 'Add Plant'
        }} 
      />
    </Stack>
  );
}
