import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import Icon from '../components/Icon';

const CARD_W = 250;
const CARD_GAP = 12;

const POSTERS = [
  {
    key: '1',
    image: require('../../assets/posters/poster-1.png'),
    badge: 'Арга хэмжээ',
    title: 'ISMD Hackathon',
    meta: '12 сарын 7 · 4C 10–18',
    saved: true,
  },
  {
    key: '2',
    image: require('../../assets/posters/poster-2.png'),
    badge: 'Семинар',
    title: 'Оюутны хөгжлийн семинар',
    meta: '2026.10.16 · 16:00–17:00',
    saved: false,
  },
  {
    key: '3',
    image: require('../../assets/posters/poster-3.png'),
    badge: 'Бүртгэл',
    title: 'Төгсөх оюутны бүртгэл эхэллээ',
    meta: 'UFE · Мэдээллийн системийн тэнхим',
    saved: false,
  },
  {
    key: '4',
    image: require('../../assets/posters/poster-4.png'),
    badge: 'Уралдаан',
    title: 'Project Management Case Competition 2026',
    meta: 'Оюутнуудад нээлттэй',
    saved: false,
  },
];

const ANNOUNCEMENTS = [
  { source: 'Тэнхим · 12.07', tag: 'Шинэ', tagColor: colors.infoText, text: 'Мэдээллийн системийн менежментийн 13-р семинарын даалгавар нэмэгдлээ' },
  { source: 'Багш · 12.06', tag: 'Ойлгосон', tagColor: colors.successText, text: 'Статистикийн шалгалтын хуваарь өөрчлөгдлөө: шинэ цаг 12.14, 10:00' },
  { source: 'Засвар · Тэнхим · 12.05', tag: 'Засвар', tagColor: colors.amberText, text: '12.10-ны семинар цуцлагдлаа. Өмнөх зарлалд 12.11 гэж бичсэн байсан.' },
];

const UPCOMING = [
  { date: '12 сарын 8 · Мягмар гараг', badge: 'ИС', badgeBg: '#DBEAFE', badgeFg: colors.infoText, title: 'SQL Query оновчлолын лаборатори №6 илгээх', meta: 'Семинар · ISM302', due: 'Хугацаа: Маргааш 23:59' },
  { date: '12 сарын 11 · Баасан гараг', badge: 'ИС', badgeBg: '#DBEAFE', badgeFg: colors.infoText, title: 'Багийн веб төслийн GitHub репозитори ба API баримт', meta: 'Бие даалт · ISM308', due: 'Хугацаа: 18:00' },
  { date: '12 сарын 13 · Ням гараг', badge: 'ИС', badgeBg: '#DBEAFE', badgeFg: colors.infoText, title: 'ERP процессийн BPMN диаграмм зурах', meta: 'Бие даалт · ISM315 · Хугацаа: 17:00' },
];

const COMPLETED = [
  { date: '12 сарын 5 · Бямба гараг', badge: 'ФИ', badgeBg: '#DCFCE7', badgeFg: colors.successText, title: 'WACC болон NPV тооцоолол, бодлого №4', meta: 'Бие даалт · FIN204 · Илгээсэн 22:10' },
  { date: '12 сарын 2 · Лхагва гараг', badge: 'ИС', badgeBg: '#DCFCE7', badgeFg: colors.successText, title: 'Семинар 12 бэлтгэл даалгавар', meta: 'Семинар · ISM302 · Илгээсэн 20:40' },
];

export default function HomeScreen({ navigation }) {
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState(0);
  const listRef = useRef(null);

  const goTo = (i) => {
    const idx = Math.max(0, Math.min(POSTERS.length - 1, i));
    setSlide(idx);
    listRef.current?.scrollToOffset({ offset: idx * (CARD_W + CARD_GAP), animated: true });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Сайн байна уу</Text>
          <Text style={styles.subGreeting}>Даваа · 2026.12.07 · 2 шинэ зарлал</Text>
        </View>
        <View style={styles.badge}>
          <Text style={{ fontSize: 14, fontWeight: '600' }}>3</Text>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 24, gap: 22 }}>
        <View style={styles.chipsRow}>
          <Chip label="Бүгд" active />
          <Chip label="Сургууль" />
          <Chip label="Тэнхим" />
          <Chip label="Багш" />
        </View>

        <TouchableOpacity style={styles.urgentCard} onPress={() => navigation.navigate('Detail')}>
          <Text style={styles.urgentEyebrow}>ЯАРАЛТАЙ · Бүртгэлийн алба</Text>
          <Text style={styles.urgentTitle}>Хаврын улирлын хичээлийн бүртгэл 2 өдрийн дараа хаагдана</Text>
          <Text style={styles.urgentMeta}>Хугацаа: 2026.12.09, 18:00</Text>
        </TouchableOpacity>

        <View>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Сүүлийн зар, мэдээ</Text>
            <Text style={styles.sectionLink}>Бүгдийг үзэх →</Text>
          </View>

          <FlatList
            ref={listRef}
            data={POSTERS}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(i) => i.key}
            style={{ marginTop: 10 }}
            contentContainerStyle={{ paddingHorizontal: 20, gap: CARD_GAP }}
            snapToInterval={CARD_W + CARD_GAP}
            decelerationRate="fast"
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / (CARD_W + CARD_GAP));
              setSlide(Math.max(0, Math.min(POSTERS.length - 1, idx)));
            }}
            renderItem={({ item }) => (
              <View style={styles.posterCard}>
                <View style={styles.posterImageWrap}>
                  <Image source={item.image} style={styles.posterImage} resizeMode="contain" />
                  <View style={styles.posterBadge}>
                    <Text style={styles.posterBadgeText}>{item.badge}</Text>
                  </View>
                  <View style={styles.posterExample}>
                    <Text style={styles.posterExampleText}>ЖИШЭЭ</Text>
                  </View>
                </View>
                <View style={{ padding: 12 }}>
                  <Text style={styles.posterTitle} numberOfLines={2}>{item.title}</Text>
                  <View style={styles.posterMetaRow}>
                    <Text style={styles.posterMeta}>{item.meta}</Text>
                    <Icon name="bookmark" size={18} color={item.saved ? colors.accent : colors.textFaint} filled={item.saved} />
                  </View>
                </View>
              </View>
            )}
          />

          <View style={styles.carouselNav}>
            <TouchableOpacity onPress={() => goTo(slide - 1)} style={styles.navBtn} disabled={slide === 0}>
              <Text style={[styles.navBtnText, { opacity: slide === 0 ? 0.3 : 1 }]}>‹</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {POSTERS.map((_, i) => (
                <View key={i} style={[styles.dot, { width: i === slide ? 18 : 6, backgroundColor: i === slide ? colors.accent : colors.borderStrong }]} />
              ))}
            </View>
            <TouchableOpacity onPress={() => goTo(slide + 1)} style={styles.navBtn} disabled={slide === POSTERS.length - 1}>
              <Text style={[styles.navBtnText, { opacity: slide === POSTERS.length - 1 ? 0.3 : 1 }]}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <Text style={styles.sectionTitle}>Таны курсэд</Text>

          <Text style={styles.subheading}>БУСАД МЭДЭГДЭЛ</Text>
          <View style={{ marginTop: 8, gap: 10 }}>
            {ANNOUNCEMENTS.map((a, i) => (
              <View key={i} style={styles.announcementCard}>
                <View style={styles.announcementTopRow}>
                  <Text style={styles.announcementSource}>{a.source}</Text>
                  <Text style={[styles.announcementTag, { color: a.tagColor }]}>{a.tag}</Text>
                </View>
                <Text style={styles.announcementText}>{a.text}</Text>
              </View>
            ))}
          </View>

          <View style={styles.tabsRow}>
            <TabButton label="Ирэх" active={tab === 0} onPress={() => setTab(0)} />
            <TabButton label="Хугацаа хэтэрсэн" active={tab === 1} onPress={() => setTab(1)} />
            <TabButton label="Дууссан" active={tab === 2} onPress={() => setTab(2)} />
          </View>

          {tab === 0 && (
            <View style={{ marginTop: 10, gap: 10 }}>
              {UPCOMING.map((it, i) => (
                <React.Fragment key={i}>
                  <Text style={styles.dateLabel}>{it.date}</Text>
                  <TaskCard {...it} />
                </React.Fragment>
              ))}
            </View>
          )}

          {tab === 1 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Хугацаа хэтэрсэн зүйл алга</Text>
              <Text style={styles.emptySub}>Та бүх семинар, бие даалтаа цагт нь илгээсэн байна</Text>
            </View>
          )}

          {tab === 2 && (
            <View style={{ marginTop: 10, gap: 10 }}>
              {COMPLETED.map((it, i) => (
                <React.Fragment key={i}>
                  <Text style={styles.dateLabel}>{it.date}</Text>
                  <TaskCard {...it} done />
                </React.Fragment>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Chip({ label, active }) {
  return (
    <View style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </View>
  );
}

function TabButton({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.tabBtn, active && { borderBottomColor: colors.accent }]}>
      <Text style={[styles.tabBtnText, active && { color: colors.text, fontWeight: '600' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function TaskCard({ badge, badgeBg, badgeFg, title, meta, due, done }) {
  return (
    <View style={styles.taskCard}>
      <View style={[styles.taskAvatar, { backgroundColor: badgeBg }]}>
        <Text style={{ color: badgeFg, fontSize: 11, fontWeight: '700' }}>{badge}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskTitle, done && styles.taskTitleDone]}>{title}</Text>
        <Text style={styles.taskMeta}>
          {meta}
          {due ? <Text style={{ fontWeight: '600', color: colors.danger }}> · {due}</Text> : null}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.text },
  subGreeting: { marginTop: 2, fontSize: 13, color: colors.textMuted },
  badge: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  chipsRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 20 },
  chip: { paddingVertical: 7, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderStrong },
  chipActive: { backgroundColor: colors.text, borderColor: colors.text },
  chipText: { fontSize: 13, color: colors.text },
  chipTextActive: { color: '#FFFFFF' },
  urgentCard: { marginHorizontal: 20, padding: 16, borderRadius: 14, backgroundColor: colors.dangerBg, borderWidth: 1, borderColor: colors.dangerBorder },
  urgentEyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4, color: colors.danger },
  urgentTitle: { marginTop: 6, fontSize: 16, fontWeight: '600', lineHeight: 22, color: colors.text },
  urgentMeta: { marginTop: 8, fontSize: 13, color: colors.textMuted },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  sectionLink: { fontSize: 13, fontWeight: '600', color: colors.accent },
  posterCard: { width: CARD_W, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  posterImageWrap: { height: 250, backgroundColor: '#111827' },
  posterImage: { width: '100%', height: '100%' },
  posterBadge: { position: 'absolute', left: 10, top: 10, paddingVertical: 4, paddingHorizontal: 9, borderRadius: 999, backgroundColor: '#FFFFFF' },
  posterBadgeText: { fontSize: 11, fontWeight: '700', color: colors.text },
  posterExample: { position: 'absolute', right: 10, top: 10, paddingVertical: 3, paddingHorizontal: 7, borderRadius: 999, backgroundColor: 'rgba(28,25,23,0.7)' },
  posterExampleText: { fontSize: 10, fontWeight: '600', color: '#FFFFFF' },
  posterTitle: { minHeight: 36, fontSize: 14, fontWeight: '700', lineHeight: 18, color: colors.text },
  posterMetaRow: { marginTop: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  posterMeta: { fontSize: 12, color: colors.textFaint, flexShrink: 1, marginRight: 6 },
  carouselNav: { marginTop: 12, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navBtn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  navBtnText: { fontSize: 18, lineHeight: 18, color: colors.text },
  dot: { height: 6, borderRadius: 999 },
  subheading: { marginTop: 10, fontSize: 13, fontWeight: '700', color: colors.textFaint },
  announcementCard: { padding: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  announcementTopRow: { flexDirection: 'row', justifyContent: 'space-between' },
  announcementSource: { fontSize: 11, color: colors.textFaint },
  announcementTag: { fontSize: 11, fontWeight: '600' },
  announcementText: { marginTop: 4, fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  tabsRow: { marginTop: 18, flexDirection: 'row', gap: 18, borderBottomWidth: 1, borderBottomColor: colors.border },
  tabBtn: { paddingBottom: 9, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnText: { fontSize: 13, color: colors.textFaint },
  dateLabel: { fontSize: 12, fontWeight: '700', color: colors.textFaint, marginTop: 4 },
  taskCard: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  taskAvatar: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  taskTitle: { fontSize: 14, fontWeight: '600', lineHeight: 19, color: colors.text },
  taskTitleDone: { color: colors.textFaint, textDecorationLine: 'line-through' },
  taskMeta: { marginTop: 4, fontSize: 12, color: colors.textFaint },
  emptyCard: { marginTop: 10, padding: 24, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderStrong, borderStyle: 'dashed', alignItems: 'center' },
  emptyTitle: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
  emptySub: { marginTop: 4, fontSize: 12, color: colors.textSoft },
});
