import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider'; // Assuming this is available, or use a custom one
import { Colors, Spacing, BorderRadius } from '../constants/Theme';

interface PanasItemProps {
    label: string;
    value: number;
    onValueChange: (val: number) => void;
}

export const PanasSlider = ({ label, value, onValueChange }: PanasItemProps) => {
    const intensityLabels = ['Hiç', 'Biraz', 'Orta', 'Oldukça', 'Çok Fazla'];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.valueText}>{value}</Text>
            </View>

            <View style={styles.sliderWrapper}>
                <View style={styles.trackLabels}>
                    {[0, 1, 2, 3, 4, 5].map((num) => (
                        <Text key={num} style={styles.tickText}>{num}</Text>
                    ))}
                </View>
                <Slider
                    minimumValue={0}
                    maximumValue={5}
                    step={1}
                    value={value}
                    onValueChange={onValueChange}
                    minimumTrackTintColor={Colors.primary}
                    maximumTrackTintColor={Colors.border}
                    thumbTintColor={Colors.primary}
                    style={styles.slider}
                />
                <View style={styles.intensityLabelWrapper}>
                    <Text style={styles.intensityLabel}>{intensityLabels[Math.min(value, 4)]}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.azure,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    label: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.primary,
    },
    valueText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
    },
    sliderWrapper: {
        paddingHorizontal: Spacing.xs,
    },
    trackLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        marginBottom: -5,
    },
    tickText: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    intensityLabelWrapper: {
        alignItems: 'center',
        marginTop: -5,
    },
    intensityLabel: {
        fontSize: 13,
        color: Colors.textSecondary,
        fontStyle: 'italic',
    },
});
