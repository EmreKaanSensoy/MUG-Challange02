import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import { PanasSlider } from '../components/PanasSlider';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { savePanasResult } from '../utils/storage';



const PANAS_ITEMS = [
    { id: 1, label: 'İlgili' },
    { id: 2, label: 'Sıkıntılı' },
    { id: 3, label: 'Heyecanlı' },
    { id: 4, label: 'Güçlü' },
    { id: 5, label: 'Suçlu' },
];

export default function PANASScreen() {
    const router = useRouter();
    const [scores, setScores] = useState<Record<number, number>>({
        1: 0, 2: 0, 3: 0, 4: 0, 5: 0
    });


    const updateScore = (id: number, val: number) => {
        setScores(prev => ({ ...prev, [id]: val }));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="chevron-back" size={24} color={Colors.primary} />
                </TouchableOpacity>

                <Text style={styles.title}>PANAS Testi</Text>
                <Ionicons name="information-circle-outline" size={24} color={Colors.primary} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={true}
            >

                <Text style={styles.description}>
                    Son 24 saat içinde aşağıdaki duyguları ne düzeyde hissettiğinizi belirtiniz.
                </Text>

                {PANAS_ITEMS.map((item) => (
                    <PanasSlider
                        key={item.id}
                        label={`${item.id}. ${item.label}`}
                        value={scores[item.id]}
                        onValueChange={(val) => updateScore(item.id, val)}
                    />
                ))}

                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={async () => {
                        const success = await savePanasResult(scores);
                        if (success) {
                            alert('Test başarıyla kaydedildi!');
                            router.replace('/(tabs)/history');
                        } else {
                            alert('Kaydedilirken bir hata oluştu.');
                        }
                    }}
                >
                    <Text style={styles.submitButtonText}>Testi Tamamla</Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingTop: 60,
    },
    scrollView: {
        flex: 1,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: Colors.surface,
        ...Shadows.soft,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.primary,
    },
    scrollContent: {
        flexGrow: 1,
        padding: Spacing.lg,
        paddingBottom: 100,
    },

    description: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: Spacing.xl,
        lineHeight: 22,
        textAlign: 'center',
    },
    submitButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
        marginTop: Spacing.xl,
        ...Shadows.medium,
    },
    submitButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
});
