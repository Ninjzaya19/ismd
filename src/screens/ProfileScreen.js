import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

function clamp(n) {
  return Math.max(1, Math.min(30, n));
}

export default function ProfileScreen({ navigation }) {
  const [bd, setBd] = useState(0); // 0 | 1 | 2 | 'custom'
  const [bdN, setBdN] = useState(2);
  const [bdUnit, setBdUnit] = useState('d'); // h | d | w

  const [sm, setSm] = useState(0);
  const [smN, setSmN] = useState(2);
  const [smUnit, setSmUnit] = useState('h'); // h | d

  const [ex, setEx] = useState(0);
  const [exN, setExN] = useState(2);
  const [exUnit, setExUnit] = useState('d'); // h | d | w

  const [scholarship, setScholarship] = useState(true);
  const [contest, setContest] = useState(true);
  const [events, setEvents] = useState(false);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>ТН</Text></View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.name}>Таны нэр</Text>
          <Text style={styles.meta}>Мэдээллийн системийн менежмент · 3-р курс</Text>
          <Text style={styles.meta}>info.system@ufe.edu.mn</Text>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 20, gap: 16 }}>
        <Section label="ЭХ СУРВАЛЖ">
          <SourceRow name="Moodle" desc="Курс, бие даалтын хугацаа" />
          <SourceRow name="InfoSys" desc="Курс, бүртгэл, шалгалтын хуваарь, тэтгэлэг" />
          <SourceRow name="Teams" desc="Семинар, тэнхмийн зарлал" />
        </Section>

        <Section label="САНУУЛГЫН ХУГАЦАА (ӨМНӨ)">
          <LeadGroup
            title="Бие даалт"
            options={['7 хоног', '3 хоног', '1 хоног']}
            value={bd}
            onSelect={setBd}
            customN={bdN}
            onMinus={() => setBdN(clamp(bdN - 1))}
            onPlus={() => setBdN(clamp(bdN + 1))}
            unit={bdUnit}
            onUnit={setBdUnit}
            units={['h', 'd', 'w']}
          />
          <LeadGroup
            title="Семинар"
            options={['1 цаг', '1 өдөр']}
            value={sm}
            onSelect={setSm}
            customN={smN}
            onMinus={() => setSmN(clamp(smN - 1))}
            onPlus={() => setSmN(clamp(smN + 1))}
            unit={smUnit}
            onUnit={setSmUnit}
            units={['h', 'd']}
          />
          <LeadGroup
            title="Шалгалт"
            options={['3 хоног', '1 долоо хоног']}
            value={ex}
            onSelect={setEx}
            customN={exN}
            onMinus={() => setExN(clamp(exN - 1))}
            onPlus={() => setExN(clamp(exN + 1))}
            unit={exUnit}
            onUnit={setExUnit}
            units={['h', 'd', 'w']}
          />
        </Section>

        <Section label="НЭМЭЛТ САНУУЛГА">
          <ToggleRow label="Тэтгэлэг" value={scholarship} onChange={setScholarship} />
          <ToggleRow label="Уралдаан, тэмцээн" value={contest} onChange={setContest} />
          <ToggleRow label="Арга хэмжээ" value={events} onChange={setEvents} />
          <Text style={styles.toggleNote}>Яаралтай зарлалыг унтраах боломжгүй.</Text>
        </Section>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.getParent()?.replace('Login') ?? navigation.replace('Login')}
        >
          <Text style={styles.logoutText}>Гарах</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ label, children }) {
  return (
    <View>
      <Text style={styles.sectionLabel}>{label}</Text>
      <View style={{ gap: 6 }}>{children}</View>
    </View>
  );
}

function SourceRow({ name, desc }) {
  return (
    <View style={styles.sourceRow}>
      <View>
        <Text style={styles.sourceName}>{name}</Text>
        <Text style={styles.sourceDesc}>{desc}</Text>
      </View>
      <View style={styles.connectedPill}><Text style={styles.connectedText}>Холбогдсон</Text></View>
    </View>
  );
}

function Pill({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.pill, { borderColor: active ? colors.accent : colors.borderStrong, backgroundColor: active ? colors.accent : '#FFFFFF' }]}
    >
      <Text style={{ fontSize: 12, fontWeight: '600', color: active ? '#FFFFFF' : colors.text }}>{label}</Text>
    </TouchableOpacity>
  );
}

function UnitPill({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.unitPill, { borderColor: active ? colors.accent : colors.borderStrong, backgroundColor: active ? colors.accent : '#FFFFFF' }]}
    >
      <Text style={{ fontSize: 11, fontWeight: '600', color: active ? '#FFFFFF' : colors.textMuted }}>{label}</Text>
    </TouchableOpacity>
  );
}

const UNIT_LABELS = { h: 'цаг', d: 'хоног', w: 'долоо хоног' };

function LeadGroup({ title, options, value, onSelect, customN, onMinus, onPlus, unit, onUnit, units }) {
  const isCustom = value === 'custom';
  return (
    <View style={{ marginBottom: 6 }}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.pillsRow}>
        {options.map((label, i) => (
          <Pill key={i} label={label} active={value === i} onPress={() => onSelect(i)} />
        ))}
        <Pill label="Өөрөө" active={isCustom} onPress={() => onSelect('custom')} />
      </View>
      {isCustom && (
        <View style={styles.customRow}>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepperBtn} onPress={onMinus}>
              <Text style={styles.stepperBtnText}>–</Text>
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{customN}</Text>
            <TouchableOpacity style={styles.stepperBtn} onPress={onPlus}>
              <Text style={styles.stepperBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {units.map((u) => (
              <UnitPill key={u} label={UNIT_LABELS[u]} active={unit === u} onPress={() => onUnit(u)} />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <TouchableOpacity style={styles.toggleRow} onPress={() => onChange(!value)} activeOpacity={0.8}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <View style={[styles.switchTrack, { backgroundColor: value ? colors.accent : colors.borderStrong }]}>
        <View style={[styles.switchThumb, { alignSelf: value ? 'flex-end' : 'flex-start' }]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 20, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  meta: { marginTop: 2, fontSize: 12, color: colors.textFaint },
  body: { flex: 1 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4, color: colors.textFaint, marginBottom: 8 },
  sourceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  sourceName: { fontSize: 14, fontWeight: '600', color: colors.text },
  sourceDesc: { fontSize: 12, color: colors.textFaint },
  connectedPill: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.successBg },
  connectedText: { fontSize: 12, fontWeight: '600', color: colors.successText },
  groupTitle: { fontSize: 13, fontWeight: '600', marginBottom: 6, color: colors.text },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, borderWidth: 1 },
  customRow: { marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 2, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: 999, padding: 2 },
  stepperBtn: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.neutralChipBg, alignItems: 'center', justifyContent: 'center' },
  stepperBtnText: { fontSize: 15, fontWeight: '700', color: colors.text },
  stepperValue: { width: 28, textAlign: 'center', fontSize: 13, fontWeight: '700', color: colors.text },
  unitPill: { paddingVertical: 5, paddingHorizontal: 9, borderRadius: 999, borderWidth: 1 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border },
  toggleLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  switchTrack: { width: 40, height: 22, borderRadius: 999, padding: 2, justifyContent: 'center' },
  switchThumb: { width: 18, height: 18, borderRadius: 9, backgroundColor: '#FFFFFF' },
  toggleNote: { marginTop: 4, fontSize: 12, color: colors.textFaint },
  logoutBtn: { marginTop: 4, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.dangerBorder, backgroundColor: '#FFFFFF', alignItems: 'center' },
  logoutText: { color: colors.danger, fontSize: 14, fontWeight: '600' },
});
