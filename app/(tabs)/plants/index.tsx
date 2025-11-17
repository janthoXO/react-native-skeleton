import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { usePlants } from '@/contexts/PlantContext';
import { Link } from 'expo-router';
import { PlusIcon } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

export default function PlantsScreen() {
  const { plants } = usePlants();

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };

  const getDaysInterval = (milliseconds: number) => {
    return Math.round(milliseconds / (1000 * 60 * 60 * 24));
  };

  const getNextWateringDate = (lastWatered: Date, waterInterval: number) => {
    const nextDate = new Date(new Date(lastWatered).getTime() + waterInterval);
    return nextDate.toLocaleDateString();
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <View className="flex-1 gap-4 p-6">
          {plants.length === 0 ? (
            <View className="flex-1 items-center justify-center py-12">
              <Text className="text-center text-muted-foreground">
                No plants yet. Add your first plant!
              </Text>
            </View>
          ) : (
            plants.map((plant) => (
              <Card key={plant.id}>
                <CardHeader>
                  <CardTitle>{plant.name}</CardTitle>
                </CardHeader>
                <CardContent className="gap-2">
                  <View className="flex-row justify-between">
                    <Text className="text-muted-foreground">Last Watered:</Text>
                    <Text>{formatDate(plant.lastWatered)}</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-muted-foreground">Water Every:</Text>
                    <Text>{getDaysInterval(plant.waterInterval)} days</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-muted-foreground">Next Watering:</Text>
                    <Text>{getNextWateringDate(plant.lastWatered, plant.waterInterval)}</Text>
                  </View>
                </CardContent>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
      
      {/* Floating Add Button */}
      <View className="absolute bottom-6 right-6">
        <Link href="/plants/add" asChild>
          <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Icon as={PlusIcon} size={24} className="text-primary-foreground" />
          </Button>
        </Link>
      </View>
    </View>
  );
}

