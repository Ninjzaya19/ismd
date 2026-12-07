import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

export default function DetailScreen({ navigation }) {
  const [acked, setAcked] = useState(false);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Буцах</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.eyebrow}>ЯАРАЛТАЙ · Бүртгэлийн алба · 12.07</Text>
        <Text style={styles.title}>Хаврын улирлын хичээлийн бүртгэл 2 өдрийн дараа хаагдана</Text>
        <Text style={styles.paragraph}>
          Бүртгэлээ 2026.12.09, 18:00 цагаас өмнө баталгаажуулна уу. Хугацаа өнгөрсний дараа хичээл нэмэх
          боломжгүй.
        </Text>

        <View style={styles.deadlineCard}>
          <Text style={styles.deadlineLabel}>Хугацаа</Text>
          <Text style={styles.deadlineValue}>2026.12.09, 18:00 хүртэл</Text>
        </View>

        <Text style={styles.statusLabel}>Таны төлөв</Text>
        <View style={{ marginTop: 8, gap: 10 }}>
          <StatusRow dot={colors.success} text="Нийтлэгдсэн · 12.07, 09:10" />
          <StatusRow dot={colors.success} text="Нээсэн · 12.07, 09:14" />
          {acked ? (
            <StatusRow dot={colors.success} text="Ойлгосон · баталгаажлаа" />
          ) : (
            <StatusRow dot={colors.borderStrong} text="Ойлгоогүй байна" muted />
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {acked ? (
          <View style={styles.ackedBanner}>
            <Text style={styles.ackedBannerText}>Ойлгосон · баталгаажлаа</Text>
          </View>
        ) : (
          <TouchableOpacity style={styles.ackBtn} onPress={() => setAcked(true)}>
            <Text style={styles.ackBtnText}>Ойлголоо</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

function StatusRow({ dot, text, muted }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: dot }} />
      <Text style={{ fontSize: 14, color: muted ? colors.textFaint : colors.text }}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    padding: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: { fontSize: 14, fontWeight: '600', color: colors.accent },
  body: { flex: 1 },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4, color: colors.danger },
  title: { marginTop: 8, fontSize: 22, lineHeight: 29, fontWeight: '700', color: colors.text },
  paragraph: { marginTop: 12, fontSize: 15, lineHeight: 22, color: '#44403C' },
  deadlineCard: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  deadlineLabel: { fontSize: 12, color: colors.textFaint },
  deadlineValue: { marginTop: 2, fontSize: 16, fontWeight: '700', color: colors.text },
  statusLabel: { marginTop: 18, fontSize: 13, color: colors.textFaint },
  footer: {
    padding: 14,
    paddingHorizontal: 20,
    paddingBottom: 22,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  ackBtn: { width: '100%', paddingVertical: 14, borderRadius: 12, backgroundColor: colors.accent, alignItems: 'center' },
  ackBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  ackedBanner: { width: '100%', paddingVertical: 14, borderRadius: 12, backgroundColor: colors.successBg, alignItems: 'center' },
  ackedBannerText: { color: colors.successText, fontSize: 15, fontWeight: '600' },
});
