import { useRouter, useFocusEffect } from 'expo-router';
import { saveJournalNote, getJournalNotes, JournalNote } from '../../utils/storage';
import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { MoodSlider } from '../../components/MoodSlider';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
    const [journalText, setJournalText] = useState('');
    const [recentNotes, setRecentNotes] = useState<JournalNote[]>([]);
    const [selectedMoodIndex, setSelectedMoodIndex] = useState(2);
    const router = useRouter();

    const fetchNotes = async () => {
        const notes = await getJournalNotes();
        setRecentNotes(notes.slice(0, 3));
    };

    useFocusEffect(
        useCallback(() => {
            fetchNotes();
        }, [])
    );

    const handleSaveNote = async () => {
        if (!journalText.trim()) {
            alert('Lütfen bir not yazın.');
            return;
        }
        const success = await saveJournalNote(journalText, selectedMoodIndex);
        if (success) {
            setJournalText('');
            alert('Not kaydedildi!');
            fetchNotes();
        } else {
            alert('Kaydedilirken bir hata oluştu.');
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    };

    const MOODS = ['😢', '😟', '😐', '😊', '😍'];

    return (
        <View style={{ flex: 1, backgroundColor: Colors.background }}>
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.welcomeSection}>
                    <View>
                        <Text style={styles.greeting}>Merhaba Anne,</Text>
                        <Text style={styles.date}>
                            {new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' })}
                        </Text>
                    </View>
                    <TouchableOpacity
                        style={styles.profileIcon}
                        onPress={() => router.push('/settings')}
                    >
                        <Ionicons name="person-circle-outline" size={40} color={Colors.primary} />
                    </TouchableOpacity>
                </View>

                <MoodSlider onMoodChange={(idx) => setSelectedMoodIndex(idx)} />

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
                    <TouchableOpacity
                        style={styles.saveJournalBtn}
                        onPress={handleSaveNote}
                    >
                        <Text style={styles.saveJournalText}>Kaydet</Text>
                    </TouchableOpacity>

                    {recentNotes.length > 0 && (
                        <View style={styles.recentNotesContainer}>
                            <Text style={styles.recentTitle}>Son Notlar</Text>
                            {recentNotes.map((note) => (
                                <View key={note.id} style={styles.noteCard}>
                                    <Text style={styles.noteEmoji}>{MOODS[note.moodIndex]}</Text>
                                    <View style={styles.noteContent}>
                                        <Text style={styles.noteText} numberOfLines={2}>{note.text}</Text>
                                        <Text style={styles.noteTime}>{formatDate(note.date)}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                <View style={styles.quickActions}>
                    <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
                    <View style={styles.actionRow}>

                        <TouchableOpacity
                            style={styles.actionCard}
                            onPress={() => router.push('/panas')}
                        >
                            <Ionicons name="fitness-outline" size={28} color={Colors.primary} />
                            <Text style={styles.actionLabel}>PANAS</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.actionCard, { backgroundColor: Colors.azure }]}
                            onPress={() => router.push('/feeding')}
                        >
                            <Ionicons name="nutrition-outline" size={28} color={Colors.secondary} />
                            <Text style={[styles.actionLabel, { color: Colors.secondary }]}>Besleme</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        padding: Spacing.lg,
        paddingTop: 60,
        paddingBottom: 160,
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
        height: 100,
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
    recentNotesContainer: {
        marginTop: Spacing.lg,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        paddingTop: Spacing.md,
    },
    recentTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textSecondary,
        marginBottom: Spacing.sm,
    },
    noteCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.xs,
    },
    noteEmoji: {
        fontSize: 24,
        marginRight: Spacing.sm,
    },
    noteContent: {
        flex: 1,
    },
    noteText: {
        fontSize: 14,
        color: Colors.text,
    },
    noteTime: {
        fontSize: 10,
        color: Colors.textSecondary,
        marginTop: 2,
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
