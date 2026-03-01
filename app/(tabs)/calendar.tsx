import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import {
    getPanasResults,
    getFeedingRecords,
    getJournalNotes,
    PanasResult,
    FeedingRecord,
    JournalNote
} from '../../utils/storage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

// Türkçeleştirme
LocaleConfig.locales['tr'] = {
    monthNames: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
    monthNamesShort: ['Oca.', 'Şub.', 'Mar.', 'Nis.', 'May.', 'Haz.', 'Tem.', 'Ağu.', 'Eyl.', 'Eki.', 'Kas.', 'Ara.'],
    dayNames: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
    dayNamesShort: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
    today: 'Bugün'
};
LocaleConfig.defaultLocale = 'tr';

type UnifiedRecord = (PanasResult | FeedingRecord | JournalNote) & { recordType: 'Panas' | 'Feeding' | 'Journal' };

export default function CalendarScreen() {
    const getLocalDateKey = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const [selectedDate, setSelectedDate] = useState(getLocalDateKey(new Date()));
    const [allRecords, setAllRecords] = useState<Record<string, UnifiedRecord[]>>({});
    const [markedDates, setMarkedDates] = useState<any>({});

    const fetchData = async () => {
        const panas = await getPanasResults();
        const feeding = await getFeedingRecords();
        const journal = await getJournalNotes();

        const grouped: Record<string, UnifiedRecord[]> = {};
        const marks: any = {};

        const addRecord = (item: any, type: 'Panas' | 'Feeding' | 'Journal') => {
            const dateKey = getLocalDateKey(new Date(item.date));
            if (!grouped[dateKey]) grouped[dateKey] = [];
            grouped[dateKey].push({ ...item, recordType: type });

            if (!marks[dateKey]) {
                marks[dateKey] = { dots: [] };
            }

            const dotColor = type === 'Panas' ? Colors.secondary : (type === 'Journal' ? '#F57C00' : Colors.primary);
            if (!marks[dateKey].dots.find((d: any) => d.color === dotColor)) {
                marks[dateKey].dots.push({ key: type, color: dotColor });
            }
        };

        panas.forEach(r => addRecord(r, 'Panas'));
        feeding.forEach(r => addRecord(r, 'Feeding'));
        journal.forEach(r => addRecord(r, 'Journal'));

        // Highlight selected day
        if (marks[selectedDate]) {
            marks[selectedDate] = { ...marks[selectedDate], selected: true, selectedColor: Colors.azure, selectedTextColor: Colors.secondary };
        } else {
            marks[selectedDate] = { selected: true, selectedColor: Colors.azure, selectedTextColor: Colors.secondary };
        }

        setAllRecords(grouped);
        setMarkedDates(marks);
    };

    useFocusEffect(
        useCallback(() => {
            fetchData();
        }, [selectedDate])
    );

    const onDayPress = (day: any) => {
        setSelectedDate(day.dateString);
    };

    const renderRecord = (item: UnifiedRecord) => {
        const isPanas = item.recordType === 'Panas';
        const isJournal = item.recordType === 'Journal';
        const bgColor = isPanas ? Colors.azure : (isJournal ? '#FFF3E0' : '#E8F5E9');
        const badgeColor = isPanas ? Colors.secondary : (isJournal ? '#F57C00' : Colors.primary);
        const icon = isPanas ? 'fitness' : (isJournal ? 'journal' : 'nutrition');

        return (
            <View key={item.id} style={styles.recordCard}>
                <View style={[styles.cardIcon, { backgroundColor: bgColor }]}>
                    <Ionicons name={icon} size={20} color={badgeColor} />
                </View>
                <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.recordType}>{item.recordType === 'Panas' ? 'PANAS Testi' : (item.recordType === 'Journal' ? 'Günlük Not' : 'Besleme')}</Text>
                        <Text style={styles.recordTime}>{new Date(item.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</Text>
                    </View>
                    {isPanas ? (
                        <Text style={styles.cardDesc}>Pozitif: {(item as PanasResult).positiveScore} | Negatif: {(item as PanasResult).negativeScore}</Text>
                    ) : isJournal ? (
                        <Text style={styles.cardDesc} numberOfLines={1}>{(item as JournalNote).text}</Text>
                    ) : (
                        <Text style={styles.cardDesc}>{(item as FeedingRecord).type} - {(item as FeedingRecord).volume || (item as FeedingRecord).duration} {(item as FeedingRecord).volume ? 'mL' : 'dk'}</Text>
                    )}
                </View>
            </View>
        );
    };

    const dayRecords = allRecords[selectedDate] || [];

    return (
        <View style={styles.container}>
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={styles.mainScrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>Etkinlik Takvimi</Text>

                <Calendar
                    theme={{
                        backgroundColor: Colors.background,
                        calendarBackground: Colors.surface,
                        textSectionTitleColor: Colors.textSecondary,
                        selectedDayBackgroundColor: Colors.azure,
                        selectedDayTextColor: Colors.secondary,
                        todayTextColor: Colors.secondary,
                        dayTextColor: Colors.text,
                        textDisabledColor: Colors.border,
                        dotColor: Colors.secondary,
                        monthTextColor: Colors.primary,
                        indicatorColor: Colors.primary,
                        textDayFontWeight: '600',
                        textMonthFontWeight: 'bold',
                        textDayHeaderFontWeight: '800',
                        textDayFontSize: 14,
                        textMonthFontSize: 18,
                        textDayHeaderFontSize: 12,
                    }}
                    markingType={'multi-dot'}
                    markedDates={markedDates}
                    onDayPress={onDayPress}
                    firstDay={1}
                />

                <View style={styles.detailSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>
                            {new Date(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' })}
                        </Text>
                        <View style={styles.countBadge}>
                            <Text style={styles.countText}>{dayRecords.length} Kayıt</Text>
                        </View>
                    </View>

                    <View style={styles.recordListContainer}>
                        {dayRecords.length === 0 ? (
                            <View style={styles.emptyContainer}>
                                <Ionicons name="calendar-outline" size={48} color={Colors.border} />
                                <Text style={styles.emptyText}>Bu güne ait kayıt bulunmamaktadır.</Text>
                            </View>
                        ) : (
                            dayRecords.map(renderRecord)
                        )}
                    </View>
                </View>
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
    mainScrollContent: {
        paddingBottom: 110,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.primary,
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
    detailSection: {
        backgroundColor: Colors.surface,
        marginTop: Spacing.lg,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        padding: Spacing.lg,
        ...Shadows.medium,
        minHeight: 300,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    countBadge: {
        backgroundColor: Colors.azure,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    countText: {
        fontSize: 12,
        fontWeight: '700',
        color: Colors.secondary,
    },
    recordListContainer: {
        // No longer a ScrollView, just a container
    },
    recordCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    cardContent: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    recordType: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.text,
    },
    recordTime: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    cardDesc: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
        opacity: 0.5,
    },
    emptyText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: Spacing.sm,
    },
});
