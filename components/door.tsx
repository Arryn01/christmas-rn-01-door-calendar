import { useTheme } from '@/theme';
import { Text, StyleSheet, TouchableOpacity, type StyleProp, type ViewStyle, Image } from 'react-native';
import { AppText } from './app_text';

type DoorProps = {
    style?: StyleProp<ViewStyle>;
    number?: number;
    onPress?: () => void;
    activeDoor?: number;
};

export const Door = ({ style, number, onPress, activeDoor }: DoorProps) => {

    const { radius, fontWeight, colors } = useTheme();

    return (
        <TouchableOpacity style={[styles.door, !activeDoor ? styles.doorUndefined : activeDoor && (activeDoor === number) ? styles.doorActive : styles.doorInactive, { borderRadius: radius.sm }, style]} onPress={onPress}>
            <Image source={require('@/assets/images/door.png')} style={{ position: 'absolute', width: '100%', height: '100%' }} />
            <AppText color={'text'} style={[styles.number, { fontWeight: fontWeight.bold }]}>{number}</AppText>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    door: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 150,
    },
    number: {
        fontSize: 42,    },
    doorActive: {
        opacity: 1,
        transform: [{ scale: 1.05 }],
    },
    doorInactive: {
        opacity: 0.4,
    },
    doorUndefined: {
        opacity: 1,
    }
});