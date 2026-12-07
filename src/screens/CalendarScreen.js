import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import Icon from '../components/Icon';

const WEEKS = [
  { label: '12-р сар · 7–13', start: 7, sel: 0, dots: [['#1D4ED8'], [], ['#7C3AED', '#B91C1C'], [], [], [], []] },
  { label: '12-р сар · 14–20', start: 14, sel: -1, dots: [['#B91C1C'], ['#15803D'], [], [], [], [], ['#B45309']] },
];
const DAY_LABELS = ['Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя', 'Ня'];

const CFG = {
  sem: { title: 'Семинарын сануулга', opt0: '1 цаг', opt1: '1 өдөр', unit: 'цаг', max: 48 },
  bd: { title: 'Бие даалтын сануулга', opt0: '7 хоног', opt1: '3 хоног', unit: 'хоног', max: 30 },
  exam: { title: 'Шалгалтын сануулга', opt0: '3 хоног', opt1: '1 долоо хоног', unit: 'хоног', max: 30 },
};

export default function CalendarScreen({ navigation }) {
  const [week, setWeek] = useState(0);
  const [rem, setRem] = useState({ sem: false, bd: true, reg: true, exam: true });
  const [lead, setLead] = useState({ sem: 0, bd: 0, exam: 0 });
  const [customN, setCustomN] = useState({ sem: 2, bd: 2, exam: 5 });
  const [modal, setModal] = useState(null); // 'sem' | 'bd' | 'exam' | null

  const W = WEEKS[week];

  const leadText = (key) => {
    const c = CFG[key];
    const l = lead[key];
    if (l === 2) return `${customN[key]} ${c.unit}ийн өмнө сануулна`;
    return `${l === 0 ? c.opt0 : c.opt1}ийн өмнө сануулна`;
  };

  const onBellPress = (key) => {
    if (key === 'reg') {
      setRem((r) => ({ ...r, reg: !r.reg }));
      return;
    }
    if (rem[key]) {
      setModal(key);
    } else {
      setRem((r) => ({ ...r, [key]: true }));
    }
  };

  const clamp = (n, max) => Math.max(1, Math.min(max, n));

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Календарь</Text>
          <View style={styles.toggle}>
            <View style={styles.toggleActive}><Text style={styles.toggleActiveText}>Долоо хоног</Text></View>
            <TouchableOpacity onPress={() => navigation.navigate('CalendarMonth')}>
              <Text style={styles.toggleText}>Сар</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.subtitle}>Moodle, InfoSys, Teams-ээс нэгтгэсэн</Text>

        <View style={styles.weekNav}>
          <TouchableOpacity disabled={week === 0} onPress={() => setWeek(0)} style={styles.navBtn}>
            <Text style={[styles.navBtnText, { opacity: week === 0 ? 0.3 : 1 }]}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.weekLabel}>{W.label}</Text>
          <TouchableOpacity disabled={week === 1} onPress={() => setWeek(1)} style={styles.navBtn}>
            <Text style={[styles.navBtnText, { opacity: week === 1 ? 0.3 : 1 }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.daysRow}>
          {DAY_LABELS.map((d, i) => {
            const selected = i === W.sel;
            return (
              <View key={i} style={styles.dayCol}>
                <Text style={styles.dayLabel}>{d}</Text>
                <View style={[styles.dayCircle, selected && { backgroundColor: colors.accent }]}>
                  <Text style={[styles.dayNum, selected && { color: '#FFFFFF' }]}>{W.start + i}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 3, height: 5 }}>
                  {W.dots[i].map((c, j) => (
                    <View key={j} style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: c }} />
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 20, paddingTop: 12, gap: 14 }}>
        <View style={styles.filterRow}>
          <View style={[styles.filterChip, styles.filterChipActive]}><Text style={styles.filterChipActiveText}>Бүгд</Text></View>
          <View style={styles.filterChip}><Text style={styles.filterChipText}>Семинар</Text></View>
          <View style={styles.filterChip}><Text style={styles.filterChipText}>Бие даалт</Text></View>
          <View style={styles.filterChip}><Text style={styles.filterChipText}>Шалгалт</Text></View>
        </View>

        {week === 0 && (
          <View style={{ gap: 14 }}>
            <EventItem
              color="#1D4ED8"
              label="СЕМИНАР · 1"
              time="09:00"
              title="Мэдээллийн системийн менежмент, 13-р семинар"
              meta={rem.sem ? `Өнөөдөр · Teams · ${leadText('sem')}` : 'Өнөөдөр · Teams'}
              active={rem.sem}
              onBell={() => onBellPress('sem')}
            />
            <EventItem
              color="#7C3AED"
              label="БИЕ ДААЛТ · 1"
              time="23:59"
              title="Статистик, бие даалт 2"
              meta={rem.bd ? `12.09 · Moodle · ${leadText('bd')}` : '12.09 · Moodle'}
              active={rem.bd}
              onBell={() => onBellPress('bd')}
            />
            <EventItem
              color="#B91C1C"
              label="БҮРТГЭЛ · 1"
              time="18:00"
              title="Хаврын улирлын бүртгэл хаагдана"
              meta={rem.reg ? '12.09 · Бүртгэлийн алба · Яаралтай · сануулна' : '12.09 · Бүртгэлийн алба · Яаралтай'}
              active={rem.reg}
              onBell={() => onBellPress('reg')}
            />
          </View>
        )}

        {week === 1 && (
          <View style={{ gap: 14 }}>
            <EventItem
              color="#B91C1C"
              label="ШАЛГАЛТ · 1"
              time="10:00"
              title="Статистикийн шалгалт"
              meta={rem.exam ? `12.14 · InfoSys · ${leadText('exam')}` : '12.14 · InfoSys'}
              active={rem.exam}
              onBell={() => onBellPress('exam')}
            />

            <View>
              <Text style={styles.sectionLabel}>НЭМЭЛТ САНУУЛГА · СОНГОСОН</Text>
              <View style={{ marginTop: 6, gap: 8 }}>
                <View style={styles.extraCard}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.extraTitle}>Тэтгэлэг: өргөдлийн эцсийн өдөр</Text>
                    <Text style={styles.extraMeta}>12.15 · InfoSys-ээс · 3 хоногийн өмнө сануулна</Text>
                  </View>
                  <View style={[styles.extraDot, { backgroundColor: colors.success }]} />
                </View>
                <View style={styles.extraCard}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.extraTitle}>Уралдаан: хөтөлбөрийн эссэ</Text>
                    <Text style={styles.extraMeta}>12.20 · 1 долоо хоногийн өмнө сануулна</Text>
                  </View>
                  <View style={[styles.extraDot, { backgroundColor: colors.amber }]} />
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {modal && (
        <ReminderModal
          cfgKey={modal}
          cfg={CFG[modal]}
          lead={lead[modal]}
          customN={customN[modal]}
          onSelectPreset={(i) => {
            setLead((l) => ({ ...l, [modal]: i }));
            setModal(null);
          }}
          onSelectCustom={() => setLead((l) => ({ ...l, [modal]: 2 }))}
          onCustomChange={(delta) =>
            setCustomN((c) => ({ ...c, [modal]: clamp(c[modal] + delta, CFG[modal].max) }))
          }
          onApplyCustom={() => setModal(null)}
          onTurnOff={() => {
            setRem((r) => ({ ...r, [modal]: false }));
            setModal(null);
          }}
          onClose={() => setModal(null)}
        />
      )}
    </SafeAreaView>
  );
}

function EventItem({ color, label, time, title, meta, active, onBell }) {
  return (
    <View>
      <View style={styles.eventLabelRow}>
        <View style={[styles.eventDot, { backgroundColor: color }]} />
        <Text style={[styles.eventLabel, { color }]}>{label}</Text>
      </View>
      <View style={styles.eventCard}>
        <Text style={styles.eventTime}>{time}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.eventTitle}>{title}</Text>
          <Text style={styles.eventMeta}>{meta}</Text>
        </View>
        <TouchableOpacity onPress={onBell} style={styles.bellBtn}>
          <Icon name="bell" size={20} color={active ? colors.accent : '#A8A29E'} filled={active} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ReminderModal({ cfg, lead, customN, onSelectPreset, onSelectCustom, onCustomChange, onApplyCustom, onTurnOff, onClose }) {
  const optStyle = (active) => ({
    borderColor: active ? colors.accent : colors.borderStrong,
    backgroundColor: active ? colors.accent : '#FFFFFF',
  });
  const optText = (active) => ({ color: active ? '#FFFFFF' : colors.text });

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <Text style={styles.sheetTitle}>{cfg.title}</Text>
        <Text style={styles.sheetSubtitle}>Хэдий хугацааны өмнө сануулах вэ?</Text>
        <View style={styles.sheetOptionsRow}>
          <TouchableOpacity style={[styles.sheetOption, optStyle(lead === 0)]} onPress={() => onSelectPreset(0)}>
            <Text style={optText(lead === 0)}>{cfg.opt0}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.sheetOption, optStyle(lead === 1)]} onPress={() => onSelectPreset(1)}>
            <Text style={optText(lead === 1)}>{cfg.opt1}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.sheetOption, optStyle(lead === 2)]} onPress={onSelectCustom}>
            <Text style={optText(lead === 2)}>Өөрөө</Text>
          </TouchableOpacity>
        </View>

        {lead === 2 && (
          <>
            <View style={styles.stepperRow}>
              <TouchableOpacity style={styles.stepperBtn} onPress={() => onCustomChange(-1)}>
                <Text style={styles.stepperBtnText}>–</Text>
              </TouchableOpacity>
              <Text style={styles.stepperValue}>{customN}</Text>
              <TouchableOpacity style={styles.stepperBtn} onPress={() => onCustomChange(1)}>
                <Text style={styles.stepperBtnText}>+</Text>
              </TouchableOpacity>
              <Text style={styles.stepperUnit}>{cfg.unit}-ийн өмнө</Text>
            </View>
            <TouchableOpacity style={styles.applyBtn} onPress={onApplyCustom}>
              <Text style={styles.applyBtnText}>Болгох</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity style={styles.turnOffBtn} onPress={onTurnOff}>
          <Text style={styles.turnOffBtnText}>Сануулгыг унтраах</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: '700', color: colors.text },
  toggle: { flexDirection: 'row', padding: 3, borderRadius: 999, backgroundColor: colors.neutralChipBg },
  toggleActive: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#FFFFFF' },
  toggleActiveText: { fontSize: 12, fontWeight: '600', color: colors.text },
  toggleText: { fontSize: 12, fontWeight: '600', color: colors.textFaint, paddingVertical: 5, paddingHorizontal: 12 },
  subtitle: { marginTop: 2, fontSize: 12, color: colors.textMuted },
  weekNav: { marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  navBtnText: { fontSize: 18, color: colors.text },
  weekLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  daysRow: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  dayCol: { flex: 1, alignItems: 'center', gap: 4 },
  dayLabel: { fontSize: 11, color: colors.textFaint },
  dayCircle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  dayNum: { fontSize: 14, fontWeight: '600', color: colors.text },
  body: { flex: 1 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterChip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.borderStrong },
  filterChipActive: { backgroundColor: colors.text, borderColor: colors.text },
  filterChipText: { fontSize: 12, color: colors.text },
  filterChipActiveText: { fontSize: 12, color: '#FFFFFF' },
  eventLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  eventDot: { width: 8, height: 8, borderRadius: 4 },
  eventLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4 },
  eventCard: { marginTop: 6, flexDirection: 'row', gap: 10, alignItems: 'center', padding: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  eventTime: { width: 44, fontSize: 13, fontWeight: '700', color: colors.text },
  eventTitle: { fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  eventMeta: { marginTop: 3, fontSize: 12, color: colors.textFaint },
  bellBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4, color: colors.textFaint },
  extraCard: { flexDirection: 'row', gap: 12, padding: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  extraTitle: { fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  extraMeta: { marginTop: 3, fontSize: 12, color: colors.textFaint },
  extraDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(28,25,23,0.45)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 30 },
  sheetHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginBottom: 14 },
  sheetTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  sheetSubtitle: { marginTop: 2, fontSize: 12, color: colors.textFaint },
  sheetOptionsRow: { marginTop: 12, flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  sheetOption: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5 },
  stepperRow: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepperBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  stepperBtnText: { fontSize: 16, color: colors.text },
  stepperValue: { minWidth: 48, textAlign: 'center', fontSize: 15, fontWeight: '700', color: colors.text },
  stepperUnit: { fontSize: 13, color: colors.textMuted },
  applyBtn: { marginTop: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: colors.accent, alignItems: 'center' },
  applyBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  turnOffBtn: { marginTop: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF', alignItems: 'center' },
  turnOffBtnText: { color: colors.danger, fontSize: 13, fontWeight: '600' },
});
