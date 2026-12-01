import { useTheme } from '@/theme';
import { View, StyleSheet } from 'react-native';

type GridProps = {
    children: React.ReactNode;
};

export const Grid = ({ children }: GridProps) => {

    const { spacing } = useTheme();

    return (
        <View style={[styles.grid, { gap: spacing.lg }]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
    },
});