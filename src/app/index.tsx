import { Alert, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app_text';

import { Screen } from '@/components/screen';
import { useTheme } from '@/theme';
import { useState } from 'react';
import { Door } from '@/components/door';
import { hues, Hue } from '@/theme/colors';
import { Grid } from '@/components/grid';
import { Button } from '@/components/button';
import { Snowflake } from '@/components/snowflake';

export default function Index() {
  
  const { colors } = useTheme();

  const [activeDoor, setActiveDoor] = useState(undefined as number | undefined);

  const numDoors = 24;

  const doorFunctions = {
    1: () => { Alert.alert("This is Door 1!") },
    default: () => console.log('Door opened'),
  }

  const handleDoorPress = (doorNumber: number) => {
    setActiveDoor((prev) => prev === doorNumber ? undefined : doorNumber);
  }
  
  const openDoor = (doorNumber: number) => {
    doorFunctions[doorNumber as keyof typeof doorFunctions]?.();
  }

  return (
    <Screen
    footer={activeDoor && <Button backgroundColor={'text'} borderColor={'background'} title="Open Door" onPress={() => openDoor(activeDoor)} />}
    edges={[]}
    snow
    > 

      <Grid>

        {Array.from({ length: numDoors }).map((_, i) => {

          return (
            <Door key={i} number={i + 1} onPress={() => handleDoorPress(i + 1)} activeDoor={activeDoor} />
          );
        })}
        
      </Grid>

    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  }
});
