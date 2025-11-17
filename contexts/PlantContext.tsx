import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Plant {
  id: string;
  name: string;
  lastWatered: Date;
  waterInterval: number; // milliseconds
}

interface PlantContextType {
  plants: Plant[];
  addPlant: (name: string, lastWatered: Date, waterInterval: number) => void;
  waterPlant: (id: string) => void;
  getMostOverduePlant: () => Plant | null;
}

const PlantContext = createContext<PlantContextType | undefined>(undefined);

export const usePlants = () => {
  const context = useContext(PlantContext);
  if (!context) {
    throw new Error('usePlants must be used within PlantProvider');
  }
  return context;
};

export const PlantProvider = ({ children }: { children: ReactNode }) => {
  const [plants, setPlants] = useState<Plant[]>([]);

  const addPlant = (name: string, lastWatered: Date, waterInterval: number) => {
    const newPlant: Plant = {
      id: Date.now().toString(),
      name,
      lastWatered,
      waterInterval,
    };
    setPlants((prev) => [...prev, newPlant]);
  };

  const waterPlant = (id: string) => {
    setPlants((prev) =>
      prev.map((plant) =>
        plant.id === id ? { ...plant, lastWatered: new Date() } : plant
      )
    );
  };

  const getMostOverduePlant = (): Plant | null => {
    if (plants.length === 0) return null;

    const now = new Date().getTime();
    
    // Calculate urgency for each plant (today - (lastWatered + waterInterval))
    const plantsWithUrgency = plants.map((plant) => {
      const lastWateredTime = new Date(plant.lastWatered).getTime();
      const nextWateringDue = lastWateredTime + plant.waterInterval;
      const urgency = now - nextWateringDue; // Higher = more overdue
      return { plant, urgency };
    });

    // Sort by urgency descending (most overdue first)
    plantsWithUrgency.sort((a, b) => b.urgency - a.urgency);
     
    if (plantsWithUrgency[0].urgency < 0) {
      // No plants are overdue
      return null;
    }

    return plantsWithUrgency[0].plant;
  };

  return (
    <PlantContext.Provider value={{ plants, addPlant, waterPlant, getMostOverduePlant }}>
      {children}
    </PlantContext.Provider>
  );
};
