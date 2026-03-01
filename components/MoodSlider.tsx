import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';

import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';

const MOODS = [
    { emoji: '😢', label: 'Çok Mutsuz' },
    { emoji: '😟', label: 'Mutsuz' },
    { emoji: '😐', label: 'Nötr' },
    { emoji: '😊', label: 'Mutlu' },
    { emoji: '😍', label: 'Çok Mutlu' },
];

export const MoodSlider = ({ onMoodChange }: { onMoodChange: (index: number) => void }) => {
    const [activeIndex, setActiveIndex] = useState(2);
    const sliderWidth = 300;
    const stepWidth = sliderWidth / (MOODS.length - 1);

    const handlePress = (index: number) => {
        setActiveIndex(index);
        onMoodChange(index);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Nasıl Hissediyorum?</Text>

            <View style={styles.sliderContainer}>
                <View style={styles.track} />
                {MOODS.map((mood, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.stepContainer, { left: index * stepWidth }]}
                        onPress={() => handlePress(index)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.emoji,
                                activeIndex === index && styles.activeEmoji
                            ]}
                        >
                            {mood.emoji}
                        </Text>
                        {activeIndex === index && (
                            <Text style={styles.label}>{mood.label}</Text>
                        )}
                    </TouchableOpacity>
                ))}
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: Spacing.lg,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        ...Shadows.medium,
        marginVertical: Spacing.md,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.primary,
        marginBottom: Spacing.xl,
        textAlign: 'center',
    },
    sliderContainer: {
        height: 80,
        width: 300,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    track: {
        height: 4,
        backgroundColor: Colors.border,
        borderRadius: 2,
        position: 'absolute',
        left: 10,
        right: 10,
        top: 40,
    },
    stepContainer: {
        position: 'absolute',
        alignItems: 'center',
        width: 40,
        marginLeft: -20,
        top: 20,
    },
    emoji: {
        fontSize: 28,
        opacity: 0.5,
    },
    activeEmoji: {
        fontSize: 40,
        opacity: 1,
        transform: [{ translateY: -10 }],
    },
    label: {
        marginTop: Spacing.xs,
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
        position: 'absolute',
        top: 50,
        width: 100,
        textAlign: 'center',
    },
});
