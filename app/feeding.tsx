import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, Platform } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';

export default function FeedingScreen() {
    const [activeTab, setActiveTab] = useState('Meme');
    const [modalVisible, setModalVisible] = useState(false);
    const [volume, setVolume] = useState(120);
    const [duration, setDuration] = useState(15);

    const tabs = ['Meme', 'Biberon', 'Mama'];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Besleme Takibi</Text>
            </View>

            <View style={styles.tabContainer}>
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tab,
                            activeTab === tab && styles.activeTab
                        ]}
                        onPress={() => {
                            setActiveTab(tab);
                            if (tab === 'Biberon') setModalVisible(true);
                        }}
                    >
                        <Text style={[
                            styles.tabText,
                            activeTab === tab && styles.activeTabText
                        ]}>{tab}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.historyContainer}>
                <Text style={styles.subtitle}>Geçmiş Kayıtlar</Text>
                {[1, 2, 3].map((i) => (
                    <View key={i} style={styles.historyCard}>
                        <View style={styles.historyIcon}>
                            <Ionicons name="water" size={24} color={Colors.secondary} />
                        </View>
                        <View style={styles.historyDetails}>
                            <Text style={styles.historyTitle}>Biberon - {150 - i * 10}mL</Text>
                            <Text style={styles.historyTime}>Bugün, 14:30</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Biberon Kayıt Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Biberon Kayıt</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Ionicons name="close" size={24} color={Colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.sliderGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.modalLabel}>Miktar (mL)</Text>
                                <Text style={styles.modalValue}>{volume} mL</Text>
                            </View>
                            <Slider
                                style={styles.modalSlider}
                                minimumValue={0}
                                maximumValue={300}
                                step={5}
                                value={volume}
                                onValueChange={setVolume}
                                minimumTrackTintColor={Colors.secondary}
                                thumbTintColor={Colors.secondary}
                            />
                        </View>

                        <View style={styles.sliderGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.modalLabel}>Süre (dk)</Text>
                                <Text style={styles.modalValue}>{duration} dk</Text>
                            </View>
                            <Slider
                                style={styles.modalSlider}
                                minimumValue={0}
                                maximumValue={60}
                                step={1}
                                value={duration}
                                onValueChange={setDuration}
                                minimumTrackTintColor={Colors.secondary}
                                thumbTintColor={Colors.secondary}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={styles.saveButtonText}>Kaydet</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.primary,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: Colors.azure,
        marginHorizontal: Spacing.lg,
        padding: 6,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.xl,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: BorderRadius.lg,
    },
    activeTab: {
        backgroundColor: Colors.surface,
        ...Shadows.soft,
    },
    tabText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    activeTabText: {
        color: Colors.secondary,
    },
    historyContainer: {
        paddingHorizontal: Spacing.lg,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: Spacing.md,
    },
    historyCard: {
        flexDirection: 'row',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        alignItems: 'center',
        ...Shadows.soft,
    },
    historyIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.azure,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    historyDetails: {
        flex: 1,
    },
    historyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    historyTime: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        padding: Spacing.xl,
        paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.xl,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.primary,
    },
    sliderGroup: {
        marginBottom: Spacing.xl,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.sm,
    },
    modalLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    modalValue: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.secondary,
    },
    modalSlider: {
        width: '100%',
        height: 40,
    },
    saveButton: {
        backgroundColor: Colors.secondary,
        paddingVertical: 16,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        ...Shadows.medium,
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },
});
