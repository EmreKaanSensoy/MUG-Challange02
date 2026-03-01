import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
    const settingsItems = [
        { icon: 'person-outline', label: 'Profil Bilgileri' },
        { icon: 'notifications-outline', label: 'Bildirimler' },
        { icon: 'color-palette-outline', label: 'Tema Değiştir' },
        { icon: 'help-circle-outline', label: 'Yardım' },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ayarlar</Text>
            <ScrollView contentContainerStyle={styles.content}>
                {settingsItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.item}>
                        <Ionicons name={item.icon as any} size={24} color={Colors.primary} />
                        <Text style={styles.label}>{item.label}</Text>
                        <Ionicons name="chevron-forward" size={20} color={Colors.border} />
                    </TouchableOpacity>
                ))}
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
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.primary,
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
    content: {
        padding: Spacing.lg,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        ...Shadows.soft,
    },
    label: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
        marginLeft: Spacing.md,
        fontWeight: '500',
    },
});
