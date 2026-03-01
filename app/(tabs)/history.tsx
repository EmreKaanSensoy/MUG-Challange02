import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { getPanasResults, PanasResult, clearPanasResults, getFeedingRecords, FeedingRecord, clearFeedingRecords, getJournalNotes, JournalNote, clearJournalNotes } from '../../utils/storage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

type HistoryType = 'All' | 'Panas' | 'Feeding' | 'Journal';

export default function HistoryScreen() {
    const [allResults, setAllResults] = useState<(PanasResult | FeedingRecord | JournalNote)[]>([]);
    const [filteredResults, setFilteredResults] = useState<(PanasResult | FeedingRecord | JournalNote)[]>([]);
    const [activeTab, setActiveTab] = useState<HistoryType>('All');
    const [refreshing, setRefreshing] = useState(false);

    const fetchResults = async () => {
        const panasData = await getPanasResults();
        const feedingData = await getFeedingRecords();
        const journalData = await getJournalNotes();

        const combined = [...panasData, ...feedingData, ...journalData].sort((a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        setAllResults(combined);
        filterItems(combined, activeTab);
    };

    const filterItems = (items: (PanasResult | FeedingRecord | JournalNote)[], type: HistoryType) => {
        let filtered = items;
        if (type === 'Panas') {
            filtered = items.filter(item => 'positiveScore' in item);
        } else if (type === 'Feeding') {
            filtered = items.filter(item => 'type' in item && !('moodIndex' in item));
        } else if (type === 'Journal') {
            filtered = items.filter(item => 'text' in item);
        }
        setFilteredResults(filtered);
    };

    useEffect(() => {
        filterItems(allResults, activeTab);
    }, [activeTab]);

    useFocusEffect(
        useCallback(() => {
            fetchResults();
        }, [activeTab])
    );

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await fetchResults();
        setRefreshing(false);
    }, [activeTab]);

    const handleClear = async () => {
        if (activeTab === 'Panas') await clearPanasResults();
        else if (activeTab === 'Feeding') await clearFeedingRecords();
        else if (activeTab === 'Journal') await clearJournalNotes();
        else {
            await clearPanasResults();
            await clearFeedingRecords();
            await clearJournalNotes();
        }
        fetchResults();
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    };

    const tabs: { key: HistoryType; label: string; icon: any }[] = [
        { key: 'All', label: 'Hepsi', icon: 'list' },
        { key: 'Panas', label: 'PANAS', icon: 'fitness' },
        { key: 'Feeding', label: 'Besleme', icon: 'nutrition' },
        { key: 'Journal', label: 'Günlük', icon: 'journal' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Geçmiş</Text>
                {filteredResults.length > 0 && (
                    <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
                        <Ionicons name="trash-outline" size={20} color={Colors.error} />
                        <Text style={styles.clearText}>Temizle</Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.tabBar}>
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab.key}
                        style={[styles.tabItem, activeTab === tab.key && styles.activeTabItem]}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <Ionicons
                            name={activeTab === tab.key ? tab.icon : `${tab.icon}-outline`}
                            size={18}
                            color={activeTab === tab.key ? Colors.secondary : Colors.textSecondary}
                        />
                        <Text style={[styles.tabLabel, activeTab === tab.key && styles.activeTabLabel]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >

                {filteredResults.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="document-text-outline" size={64} color={Colors.border} />
                        <Text style={styles.placeholder}>Henüz bir kayıt bulunmamaktadır.</Text>
                    </View>
                ) : (
                    filteredResults.map((item) => {
                        const isPanas = 'positiveScore' in item;
                        const isJournal = 'text' in item;
                        const bgColor = isPanas ? Colors.azure : (isJournal ? '#FFF3E0' : '#E8F5E9');
                        const badgeColor = isPanas ? Colors.secondary : (isJournal ? '#F57C00' : Colors.primary);
                        const badgeLabel = isPanas ? 'PANAS' : (isJournal ? 'GÜNLÜK' : 'BESLEME');

                        return (
                            <View key={item.id} style={styles.card}>
                                <View style={styles.cardHeader}>
                                    <Text style={styles.cardDate}>{formatDate(item.date)}</Text>
                                    <View style={[styles.badge, { backgroundColor: bgColor }]}>
                                        <Text style={[styles.badgeText, { color: badgeColor }]}>
                                            {badgeLabel}
                                        </Text>
                                    </View>
                                </View>
                                {isPanas ? (
                                    <View style={styles.scoreRow}>
                                        <View style={styles.scoreItem}>
                                            <Text style={styles.scoreLabel}>Pozitif Duygu</Text>
                                            <Text style={[styles.scoreValue, { color: Colors.success }]}>
                                                {(item as PanasResult).positiveScore}
                                            </Text>
                                        </View>
                                        <View style={styles.divider} />
                                        <View style={styles.scoreItem}>
                                            <Text style={styles.scoreLabel}>Negatif Duygu</Text>
                                            <Text style={[styles.scoreValue, { color: Colors.error }]}>
                                                {(item as PanasResult).negativeScore}
                                            </Text>
                                        </View>
                                    </View>
                                ) : isJournal ? (
                                    <View style={styles.journalRow}>
                                        <Text style={styles.journalEmoji}>
                                            {['😢', '😟', '😐', '😊', '😍'][(item as JournalNote).moodIndex]}
                                        </Text>
                                        <Text style={styles.journalText}>{(item as JournalNote).text}</Text>
                                    </View>
                                ) : (
                                    <View style={styles.scoreRow}>
                                        <View style={styles.scoreItem}>
                                            <Text style={styles.scoreLabel}>Tür</Text>
                                            <Text style={[styles.scoreValue, { color: Colors.secondary }]}>
                                                {(item as FeedingRecord).type}
                                            </Text>
                                        </View>
                                        <View style={styles.divider} />
                                        <View style={styles.scoreItem}>
                                            <Text style={styles.scoreLabel}>
                                                {(item as FeedingRecord).type === 'Biberon' ? 'Miktar' : 'Süre'}
                                            </Text>
                                            <Text style={[styles.scoreValue, { color: Colors.primary }]}>
                                                {(item as FeedingRecord).type === 'Biberon'
                                                    ? `${(item as FeedingRecord).volume} mL`
                                                    : `${(item as FeedingRecord).duration} dk`}
                                            </Text>
                                        </View>
                                    </View>
                                )}
                            </View>
                        );
                    })
                )}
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.primary,
    },
    clearBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    clearText: {
        color: Colors.error,
        fontSize: 14,
        fontWeight: '600',
    },
    tabBar: {
        flexDirection: 'row',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        gap: Spacing.xs,
    },
    tabItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 6,
        ...Shadows.soft,
    },
    activeTabItem: {
        backgroundColor: Colors.azure,
        borderColor: Colors.secondary,
        borderWidth: 1,
    },
    tabLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    activeTabLabel: {
        color: Colors.secondary,
    },
    content: {
        padding: Spacing.lg,
        paddingBottom: 120,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
        opacity: 0.6,
    },
    placeholder: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: Spacing.md,
        textAlign: 'center',
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        ...Shadows.soft,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.background,
        paddingBottom: Spacing.xs,
    },
    cardDate: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    scoreRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginTop: Spacing.xs,
    },
    scoreItem: {
        alignItems: 'center',
        flex: 1,
    },
    scoreLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    scoreValue: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    divider: {
        width: 1,
        height: '80%',
        backgroundColor: Colors.border,
    },
    journalRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.sm,
    },
    journalEmoji: {
        fontSize: 28,
        marginRight: Spacing.md,
    },
    journalText: {
        flex: 1,
        fontSize: 15,
        color: Colors.text,
        lineHeight: 20,
    },
});
