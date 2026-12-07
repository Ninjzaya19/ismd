import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import Icon from '../components/Icon';

const LESSONS = [
  { title: 'Статистик, бие даалт 2', meta: 'Бие даалт · Moodle · 12.09 23:59', chip: '2 хоног', chipBg: colors.dangerChipBg, chipColor: colors.danger },
];
const ANNOUNCEMENTS = [
  { title: 'Хаврын улирлын бүртгэл хаагдана', meta: 'Бүртгэлийн алба · 12.09 18:00', chip: '2 хоног', chipBg: colors.dangerChipBg, chipColor: colors.danger },
  { title: 'Тэтгэлэг: өргөдлийн эцсийн өдөр', meta: 'InfoSys · 12.15', chip: '8 хоног', chipBg: colors.neutralChipBg, chipColor: colors.textMuted },
  { title: 'Статистикийн шалгалтын хуваарь өөрчлөгдлөө', meta: 'Багш · 12.06', chip: null },
];
const EVENTS = [
  { title: 'Карьерын өдөр', meta: 'Сургууль · 12.12', chip: '5 хоног', chipBg: colors.amberBg, chipColor: colors.amberText },
  { title: 'Уралдаан: хөтөлбөрийн эссэ', meta: 'Уралдаан · 12.20', chip: '13 хоног', chipBg: colors.neutralChipBg, chipColor: colors.textMuted },
];

export default function SavedScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Хадгалсан</Text>
          <Text style={styles.count}>6 зүйл</Text>
        </View>
        <Text style={styles.subtitle}>Ангиллаар, хугацааг нь ойртсоныг эхэнд харуулна</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 20, gap: 16 }}>
        <View style={styles.chipsRow}>
          <View style={[styles.chip, styles.chipActive]}><Text style={styles.chipActiveText}>Бүгд 6</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Хичээл 1</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Зарлал 3</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>Арга хэмжээ 2</Text></View>
        </View>

        <TouchableOpacity style={styles.urgentCard} onPress={() => navigation.navigate('Detail')}>
          <View style={styles.urgentTop}>
            <Text style={styles.urgentEyebrow}>УДАХГҮЙ ДУУСНА · Бүртгэлийн алба</Text>
            <View style={styles.urgentPill}><Text style={styles.urgentPillText}>2 хоног үлдсэн</Text></View>
          </View>
          <Text style={styles.urgentTitle}>Хаврын улирлын бүртгэл хаагдана</Text>
          <Text style={styles.urgentMeta}>Хугацаа: 2026.12.09, 18:00</Text>
        </TouchableOpacity>

        <Section label="ХИЧЭЭЛ · 1" color={colors.purple} items={LESSONS} />
        <Section label="ЗАРЛАЛ · 3" color={colors.textFaint} items={ANNOUNCEMENTS} />
        <Section label="АРГА ХЭМЖЭЭ · 2" color={colors.amber} items={EVENTS} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ label, color, items }) {
  return (
    <View>
      <View style={styles.sectionLabelRow}>
        <View style={[styles.sectionDot, { backgroundColor: color }]} />
        <Text style={[styles.sectionLabel, { color }]}>{label}</Text>
      </View>
      <View style={{ gap: 8 }}>
        {items.map((it, i) => (
          <View key={i} style={styles.itemRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{it.title}</Text>
              <Text style={styles.itemMeta}>{it.meta}</Text>
            </View>
            {it.chip && (
              <View style={[styles.itemChip, { backgroundColor: it.chipBg }]}>
                <Text style={[styles.itemChipText, { color: it.chipColor }]}>{it.chip}</Text>
              </View>
            )}
            <Icon name="bookmark" size={20} color={colors.accent} filled />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTop: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: '700', color: colors.text },
  count: { fontSize: 13, fontWeight: '600', color: colors.textMuted },
  subtitle: { marginTop: 2, fontSize: 12, color: colors.textMuted },
  body: { flex: 1 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.borderStrong },
  chipActive: { backgroundColor: colors.text, borderColor: colors.text },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.text },
  chipActiveText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  urgentCard: { padding: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: colors.dangerBg, borderWidth: 1, borderColor: colors.dangerBorder },
  urgentTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  urgentEyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4, color: colors.danger, flexShrink: 1 },
  urgentPill: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.danger },
  urgentPillText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  urgentTitle: { marginTop: 6, fontSize: 16, fontWeight: '600', lineHeight: 22, color: colors.text },
  urgentMeta: { marginTop: 6, fontSize: 13, color: colors.textMuted },
  sectionLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  sectionDot: { width: 8, height: 8, borderRadius: 4 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  itemTitle: { fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  itemMeta: { marginTop: 2, fontSize: 12, color: colors.textFaint },
  itemChip: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 999 },
  itemChipText: { fontSize: 11, fontWeight: '600' },
});
