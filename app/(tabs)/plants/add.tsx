import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { usePlants } from '@/contexts/PlantContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';

export default function AddPlantModal() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [waterIntervalDays, setWaterIntervalDays] = useState('7');
  const [lastWateredDate, setLastWateredDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleAddPlant = () => {
    if (!name.trim()) {
      alert('Please enter a plant name');
      return;
    }

    const intervalDays = parseInt(waterIntervalDays);
    if (isNaN(intervalDays) || intervalDays <= 0) {
      alert('Please enter a valid watering interval');
      return;
    }

    const lastWatered = new Date(lastWateredDate);
    if (isNaN(lastWatered.getTime())) {
      alert('Please enter a valid date');
      return;
    }

    // Convert days to milliseconds
    const waterInterval = intervalDays * 24 * 60 * 60 * 1000;
    
    addPlant(name, lastWatered, waterInterval);
    router.back();
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 p-6 gap-6">
        <View className="gap-2">
          <Label nativeID="plant-name">Plant Name</Label>
          <Input
            placeholder="e.g. Spider Plant"
            value={name}
            onChangeText={setName}
            aria-labelledby="plant-name"
          />
        </View>

        <View className="gap-2">
          <Label nativeID="water-interval">Watering Interval (days)</Label>
          <Input
            placeholder="e.g. 7"
            value={waterIntervalDays}
            onChangeText={setWaterIntervalDays}
            keyboardType="numeric"
            aria-labelledby="water-interval"
          />
        </View>

        <View className="gap-2">
          <Label nativeID="last-watered">Last Watered Date</Label>
          <Input
            placeholder="YYYY-MM-DD"
            value={lastWateredDate}
            onChangeText={setLastWateredDate}
            aria-labelledby="last-watered"
          />
          <Text className="text-xs text-muted-foreground">
            Format: YYYY-MM-DD (e.g. {new Date().toISOString().split('T')[0]})
          </Text>
        </View>

        <View className="flex-row gap-3">
          <Button
            variant="outline"
            onPress={() => router.back()}
            className="flex-1">
            <Text>Cancel</Text>
          </Button>
          <Button
            onPress={handleAddPlant}
            className="flex-1">
            <Text>Add Plant</Text>
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}

