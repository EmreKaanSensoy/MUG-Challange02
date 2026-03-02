import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Share, Modal, TextInput, Switch } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import {
    clearPanasResults,
    clearFeedingRecords,
    clearJournalNotes,
    getUserInfo,
    saveUserInfo,
    UserInfo
} from '../../utils/storage';

export default function SettingsScreen() {
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isInfoModalVisible, setIsInfoModalVisible] = useState(false);
    const [infoModalContent, setInfoModalContent] = useState({ title: '', body: '' });

    const [tempMotherName, setTempMotherName] = useState('');
    const [tempBabyName, setTempBabyName] = useState('');
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        const info = await getUserInfo();
        setUserInfo(info);
        if (info) {
            setTempMotherName(info.motherName);
            setTempBabyName(info.babyName);
        }
    };

    const handleSaveProfile = async () => {
        if (!tempMotherName.trim() || !tempBabyName.trim()) {
            Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
            return;
        }
        const success = await saveUserInfo({ motherName: tempMotherName, babyName: tempBabyName });
        if (success) {
            setUserInfo({ motherName: tempMotherName, babyName: tempBabyName });
            setIsEditModalVisible(false);
            Alert.alert('Başarılı', 'Profil bilgileriniz güncellendi.');
        }
    };

    const handleClearAllData = () => {
        Alert.alert(
            'Verileri Temizle',
            'Tüm PANAS testleri, besleme kayıtları ve günlük notlarınız kalıcı olarak silinecektir. Emin misiniz?',
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Evet, Sil',
                    style: 'destructive',
                    onPress: async () => {
                        await clearPanasResults();
                        await clearFeedingRecords();
                        await clearJournalNotes();
                        Alert.alert('Başarılı', 'Tüm veriler temizlendi.');
                    }
                }
            ]
        );
    };

    const handleShareApp = async () => {
        try {
            await Share.share({
                message: 'Anne ve Bebek Bakım asistanını sen de dene! Sağlıklı bir takip için mükemmel.',
            });
        } catch (error) {
            console.log(error);
        }
    };

    const showInfoModal = (title: string, body: string) => {
        setInfoModalContent({ title, body });
        setIsInfoModalVisible(true);
    };

    const sections = [
        {
            title: 'HESAP VE PROFİL',
            items: [
                { id: 'profile', icon: 'person-outline', label: 'Profil Düzenle', color: Colors.primary, action: () => setIsEditModalVisible(true) },
                { id: 'baby', icon: 'heart-outline', label: 'Bebek Bilgileri', color: Colors.secondary, action: () => setIsEditModalVisible(true) },
            ]
        },
        {
            title: 'UYGULAMA AYARLARI',
            items: [
                {
                    id: 'notifications',
                    icon: 'notifications-outline',
                    label: 'Bildirimler',
                    color: '#FF9500',
                    hasSwitch: true,
                    value: isNotificationsEnabled,
                    action: () => setIsNotificationsEnabled(!isNotificationsEnabled)
                },
                { id: 'theme', icon: 'color-palette-outline', label: 'Tema Değiştir (Mavi)', color: '#5856D6', action: () => showInfoModal('Tema Ayarları', 'Şu an varsayılan olarak Modern Mavi tema kullanılmaktadır. Yakında yeni renk seçenekleri (Pembe, Yeşil) eklenecektir.') },
                { id: 'language', icon: 'globe-outline', label: 'Dil: Türkçe', color: '#007AFF', action: () => showInfoModal('Dil Seçimi', 'Uygulama şu an tam Türkçe desteği ile çalışmaktadır. Diğer diller bir sonraki güncelleme ile eklenecektir.') },
            ]
        },
        {
            title: 'DESTEK VE YARDIM',
            items: [
                { id: 'share', icon: 'share-social-outline', label: 'Uygulamayı Paylaş', color: Colors.success, action: handleShareApp },
                { id: 'help', icon: 'help-circle-outline', label: 'Yardım Merkezi', color: Colors.textSecondary, action: () => showInfoModal('Yardım Merkezi', 'Herhangi bir sorun yaşarsanız destek@mugapp.com adresinden bize ulaşabilirsiniz. En kısa sürede yanıt vereceğiz.') },
                { id: 'about', icon: 'information-circle-outline', label: 'Hakkımızda', color: Colors.textSecondary, action: () => showInfoModal('Hakkımızda', 'Bu uygulama, annelerin doğum sonrası süreçlerini kolaylaştırmak ve bebeklerinin gelişimini takip etmelerine yardımcı olmak amacıyla geliştirilmiştir.') },
            ]
        },
        {
            title: 'GÜVENLİK',
            items: [
                { id: 'clear', icon: 'trash-bin-outline', label: 'Tüm Verileri Sıfırla', color: Colors.error, action: handleClearAllData },
            ]
        }
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Ayarlar</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <TouchableOpacity style={styles.profileSummary} onPress={() => setIsEditModalVisible(true)}>
                    <View style={styles.avatar}>
                        <Ionicons name="person" size={40} color={Colors.primary} />
                    </View>
                    <View>
                        <Text style={styles.userName}>{userInfo?.motherName || 'Hoş Geldiniz'}</Text>
                        <Text style={styles.userSub}>{userInfo?.babyName ? `${userInfo.babyName} Takip Ediliyor` : 'Profilini güncelle'}</Text>
                    </View>
                    <Ionicons name="create-outline" size={20} color={Colors.border} style={{ marginLeft: 'auto' }} />
                </TouchableOpacity>

                {sections.map((section, sIdx) => (
                    <View key={sIdx} style={styles.section}>
                        <Text style={styles.sectionHeader}>{section.title}</Text>
                        <View style={styles.card}>
                            {section.items.map((item, iIdx) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.item, iIdx === section.items.length - 1 && { borderBottomWidth: 0 }]}
                                    onPress={item.action}
                                    activeOpacity={0.6}
                                >
                                    <View style={[styles.iconBg, { backgroundColor: `${item.color}15` }]}>
                                        <Ionicons name={item.icon as any} size={20} color={item.color} />
                                    </View>
                                    <Text style={styles.label}>{item.label}</Text>
                                    {item.hasSwitch ? (
                                        <Switch
                                            value={item.value}
                                            onValueChange={item.action}
                                            trackColor={{ false: Colors.border, true: Colors.success }}
                                            thumbColor="#FFF"
                                        />
                                    ) : (
                                        <Ionicons name="chevron-forward" size={18} color={Colors.border} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                <Text style={styles.version}>Versiyon 1.0.0</Text>
            </ScrollView>

            {/* Profil Düzenleme Modalı */}
            <Modal
                visible={isEditModalVisible}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setIsEditModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Profil Bilgileri</Text>

                        <Text style={styles.inputLabel}>İsminiz</Text>
                        <TextInput
                            style={styles.input}
                            value={tempMotherName}
                            onChangeText={setTempMotherName}
                            placeholder="Anne ismi"
                        />

                        <Text style={styles.inputLabel}>Bebeğin İsmi</Text>
                        <TextInput
                            style={styles.input}
                            value={tempBabyName}
                            onChangeText={setTempBabyName}
                            placeholder="Bebeğin ismi"
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalBtn, styles.cancelBtn]}
                                onPress={() => setIsEditModalVisible(false)}
                            >
                                <Text style={styles.cancelBtnText}>Vazgeç</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalBtn, styles.saveBtn]}
                                onPress={handleSaveProfile}
                            >
                                <Text style={styles.saveBtnText}>Kaydet</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Bilgi Modalı (Yardım, Hakkımızda vb.) */}
            <Modal
                visible={isInfoModalVisible}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setIsInfoModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{infoModalContent.title}</Text>
                        <Text style={styles.modalBodyText}>{infoModalContent.body}</Text>
                        <TouchableOpacity
                            style={[styles.modalBtn, styles.saveBtn, { marginTop: Spacing.lg }]}
                            onPress={() => setIsInfoModalVisible(false)}
                        >
                            <Text style={styles.saveBtnText}>Tamam</Text>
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
        marginBottom: Spacing.md,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.primary,
    },
    content: {
        padding: Spacing.lg,
        paddingBottom: 120,
    },
    profileSummary: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.xl,
        ...Shadows.medium,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.azure,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    userSub: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    section: {
        marginBottom: Spacing.lg,
    },
    sectionHeader: {
        fontSize: 13,
        fontWeight: '800',
        color: Colors.textSecondary,
        letterSpacing: 1,
        marginBottom: Spacing.sm,
        marginLeft: 4,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        ...Shadows.soft,
        overflow: 'hidden',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.background,
    },
    iconBg: {
        width: 38,
        height: 38,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    label: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
        fontWeight: '500',
    },
    version: {
        textAlign: 'center',
        marginTop: Spacing.md,
        color: Colors.border,
        fontSize: 12,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        padding: Spacing.xl,
    },
    modalContent: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        ...Shadows.medium,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.primary,
        marginBottom: Spacing.md,
        textAlign: 'center',
    },
    modalBodyText: {
        fontSize: 16,
        color: Colors.textSecondary,
        lineHeight: 24,
        textAlign: 'center',
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.textSecondary,
        marginBottom: 6,
        marginTop: Spacing.md,
    },
    input: {
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        fontSize: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginTop: Spacing.xl,
    },
    modalBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
    },
    cancelBtn: {
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    saveBtn: {
        backgroundColor: Colors.primary,
    },
    cancelBtnText: {
        color: Colors.textSecondary,
        fontWeight: '700',
    },
    saveBtnText: {
        color: '#FFF',
        fontWeight: '700',
    }
});
