import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { MoodSlider } from '../../components/MoodSlider';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
    const [journalText, setJournalText] = useState('');

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.welcomeSection}>
                <View>
                    <Text style={styles.greeting}>Merhaba Anne,</Text>
                    <Text style={styles.date}>1 Mart Pazar</Text>
                </View>
                <TouchableOpacity style={styles.profileIcon}>
                    <Ionicons name="person-circle-outline" size={40} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            <MoodSlider onMoodChange={(idx) => console.log('Mood:', idx)} />

            <View style={styles.journalSection}>
                <Text style={styles.sectionTitle}>Günlük Notlarım</Text>
                <TextInput
                    style={styles.journalInput}
                    placeholder="Bebeğim için bugün..."
                    placeholderTextColor={Colors.textSecondary}
                    multiline
                    numberOfLines={4}
                    value={journalText}
                    onChangeText={setJournalText}
                />
                <TouchableOpacity style={styles.saveJournalBtn}>
                    <Text style={styles.saveJournalText}>Kaydet</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.quickActions}>
                <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionCard}>
                        <Ionicons name="fitness-outline" size={28} color={Colors.primary} />
                        <Text style={styles.actionLabel}>PANAS</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionCard, { backgroundColor: Colors.azure }]}>
                        <Ionicons name="nutrition-outline" size={28} color={Colors.secondary} />
                        <Text style={[styles.actionLabel, { color: Colors.secondary }]}>Besleme</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: Spacing.lg,
        paddingTop: 60,
    },
    welcomeSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    greeting: {
        fontSize: 26,
        fontWeight: '800',
        color: Colors.primary,
    },
    date: {
        fontSize: 16,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    profileIcon: {
        ...Shadows.soft,
        backgroundColor: '#FFF',
        borderRadius: 20,
    },
    journalSection: {
        marginTop: Spacing.lg,
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        ...Shadows.medium,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: Spacing.md,
    },
    journalInput: {
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        fontSize: 16,
        color: Colors.text,
        height: 120,
        textAlignVertical: 'top',
        borderColor: Colors.border,
        borderWidth: 1,
    },
    saveJournalBtn: {
        marginTop: Spacing.md,
        backgroundColor: Colors.accent,
        paddingVertical: 12,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
    },
    saveJournalText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 16,
    },
    quickActions: {
        marginTop: Spacing.xl,
    },
    actionRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#E8F5E9',
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
        ...Shadows.soft,
    },
    actionLabel: {
        marginTop: Spacing.sm,
        fontWeight: '700',
        color: Colors.primary,
    },
});
