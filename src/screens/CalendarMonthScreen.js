import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

// December 2026 starts on a Tuesday (index 1, Mon=0) and has 31 days.
const FIRST_WEEKDAY = 1; // Мя
const DAYS_IN_MONTH = 31;
const DAY_LABELS = ['Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя', 'Ня'];

// day -> array of dot colors
const DOTS = {
  7: ['#1D4ED8'],
  9: ['#7C3AED', '#B91C1C'],
  14: ['#B91C1C'],
  15: ['#15803D'],
  20: ['#B45309'],
};
const SELECTED_DAY = 7;

export default function CalendarMonthScreen({ navigation }) {
  const [selected, setSelected] = useState(SELECTED_DAY);

  const cells = [];
  for (let i = 0; i < FIRST_WEEKDAY; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Календарь</Text>
          <View style={styles.toggle}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.toggleText}>Долоо хоног</Text>
            </TouchableOpacity>
            <View style={styles.toggleActive}><Text style={styles.toggleActiveText}>Сар</Text></View>
          </View>
        </View>

        <View style={styles.monthNav}>
          <TouchableOpacity style={styles.navBtn}>
            <Text style={styles.navBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.monthLabel}>2026 · 12-р сар</Text>
          <TouchableOpacity style={styles.navBtn}>
            <Text style={styles.navBtnText}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.weekdayRow}>
          {DAY_LABELS.map((d) => (
            <Text key={d} style={styles.weekdayLabel}>{d}</Text>
          ))}
        </View>

        <View style={styles.grid}>
          {cells.map((day, i) => {
            const isSelected = day === selected;
            const dots = day ? DOTS[day] : null;
            return (
              <TouchableOpacity
                key={i}
                style={styles.cell}
                disabled={!day}
                onPress={() => setSelected(day)}
              >
                {day ? (
                  <>
                    <View style={[styles.dayCircle, isSelected && { backgroundColor: colors.accent }]}>
                      <Text style={[styles.dayNum, isSelected && { color: '#FFFFFF', fontWeight: '700' }]}>{day}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 3, height: 5, marginTop: 2 }}>
                      {(dots || []).map((c, j) => (
                        <View key={j} style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: c }} />
                      ))}
                    </View>
                  </>
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 20, gap: 10 }}>
        <Text style={styles.agendaLabel}>12 сарын {selected} · өдрийн хуваарь</Text>
        {selected === 7 ? (
          <View style={styles.eventCard}>
            <Text style={styles.eventTime}>09:00</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.eventTitle}>Мэдээллийн системийн менежмент, 13-р семинар</Text>
              <Text style={styles.eventMeta}>Семинар · Teams</Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Энэ өдөр төлөвлөгдсөн зүйл алга</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const CELL_SIZE = `${100 / 7}%`;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: '700', color: colors.text },
  toggle: { flexDirection: 'row', padding: 3, borderRadius: 999, backgroundColor: colors.neutralChipBg },
  toggleActive: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#FFFFFF' },
  toggleActiveText: { fontSize: 12, fontWeight: '600', color: colors.text },
  toggleText: { fontSize: 12, fontWeight: '600', color: colors.textFaint, paddingVertical: 5, paddingHorizontal: 12 },
  monthNav: { marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  navBtnText: { fontSize: 18, color: colors.text },
  monthLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  weekdayRow: { marginTop: 12, flexDirection: 'row' },
  weekdayLabel: { width: CELL_SIZE, textAlign: 'center', fontSize: 11, color: colors.textFaint },
  grid: { marginTop: 4, flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: CELL_SIZE, height: 44, alignItems: 'center', paddingTop: 2 },
  dayCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dayNum: { fontSize: 13, color: colors.text },
  body: { flex: 1 },
  agendaLabel: { fontSize: 13, fontWeight: '700', color: colors.textFaint },
  eventCard: { flexDirection: 'row', gap: 12, padding: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  eventTime: { width: 44, fontSize: 13, fontWeight: '700', color: colors.text },
  eventTitle: { fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  eventMeta: { marginTop: 3, fontSize: 12, color: colors.textFaint },
  emptyCard: { padding: 20, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.borderStrong, borderStyle: 'dashed', alignItems: 'center' },
  emptyText: { fontSize: 13, color: colors.textMuted },
});
