import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { usePlants } from '@/contexts/PlantContext';
import React from 'react';
import { ScrollView, View } from 'react-native';

export default function WateringScreen() {
  const { plants, getMostOverduePlant, waterPlant } = usePlants();
  const plantToWater = getMostOverduePlant();

  const handleWater = () => {
    if (plantToWater) {
      waterPlant(plantToWater.id);
    }
  };

  const getWateringStatus = () => {
    if (!plantToWater) return null;

    const now = new Date().getTime();
    const lastWateredTime = new Date(plantToWater.lastWatered).getTime();
    const nextWateringDue = lastWateredTime + plantToWater.waterInterval;
    const daysOverdue = Math.floor((now - nextWateringDue) / (1000 * 60 * 60 * 24));

    if (daysOverdue > 0) {
      return `Overdue by ${daysOverdue} day${daysOverdue === 1 ? '' : 's'}`;
    } else if (daysOverdue === 0) {
      return 'Due today';
    } else {
      return `Due in ${Math.abs(daysOverdue)} day${Math.abs(daysOverdue) === 1 ? '' : 's'}`;
    }
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center p-6">
        {plants.length > 0 ? (
          plantToWater ? (
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-center">Time to Water</CardTitle>
                <CardDescription className="text-center">{getWateringStatus()}</CardDescription>
              </CardHeader>
              <CardContent className="items-center gap-6">
                <Text className="text-center text-3xl font-bold text-primary">
                  {plantToWater.name}
                </Text>
                <Text className="text-center text-muted-foreground">
                  Last watered: {new Date(plantToWater.lastWatered).toLocaleDateString()}
                </Text>
                <Button size="lg" onPress={handleWater} className="w-full">
                  <Text className="text-xl">💧 Water</Text>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-center">No Plant Due</CardTitle>
            </CardHeader>
            <CardContent>
              <Text className="text-center text-muted-foreground">
                All plants are watered and happy right now! Check back later. 😊
              </Text>
            </CardContent>
          </Card>
          )
        ) : (
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-center">No Plants</CardTitle>
            </CardHeader>
            <CardContent>
              <Text className="text-center text-muted-foreground">
                Add some plants in the Plants tab to get started!
              </Text>
            </CardContent>
          </Card>
        )}
      </View>
    </ScrollView>
  );
}
