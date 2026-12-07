import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import Icon from '../components/Icon';

export default function AskScreen({ navigation }) {
  const [step, setStep] = useState(0); // 0: init, 1: conflict, 2: added
  const [input, setInput] = useState('');

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>AI туслах</Text>
        <Text style={styles.subtitle}>Зөвхөн системийн баталгаатай зарлалд тулгуурлана</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 16, gap: 14 }}>
        <Bubble side="user">Бүртгэлийн хугацаа хэзээ дуусах вэ?</Bubble>
        <Bubble side="ai">
          <Text style={styles.aiText}>2026.12.09, 18:00 цагт дуусна.</Text>
          <TouchableOpacity style={styles.sourceBtn} onPress={() => navigation.navigate('Detail')}>
            <Text style={styles.sourceBtnText}>Эх зарлал: Бүртгэлийн алба, 12.07 →</Text>
          </TouchableOpacity>
        </Bubble>

        <Bubble side="user">Миний курсэд хамаарах зарлал юу байна?</Bubble>
        <Bubble side="ai">
          <Text style={styles.aiText}>
            Таны курсэд 3 зарлал байна: семинарын даалгавар, статистикийн шалгалтын шинэ цаг, мөн засвар.
          </Text>
        </Bubble>

        <View style={{ alignSelf: 'flex-end', maxWidth: 280 }}>
          <Image source={require('../../assets/posters/poster-3.png')} style={styles.userImage} resizeMode="cover" />
          <View style={[styles.bubble, styles.userBubble, { marginTop: 6 }]}>
            <Text style={styles.userText}>Энэ зурган дээрх арга хэмжээг календарьт нэмээд өгөөч</Text>
          </View>
        </View>

        <Bubble side="ai">
          <Text style={styles.aiText}>Зургаас дараах мэдээллийг таньлаа:</Text>
          <View style={styles.extractCard}>
            <Text style={styles.extractTitle}>Инновацийн баяр 2026</Text>
            <Text style={styles.extractMeta}>2026.12.14 · 10:00 · Төв талбай</Text>
          </View>

          {step === 0 && (
            <TouchableOpacity style={styles.addBtn} onPress={() => setStep(1)}>
              <Text style={styles.addBtnText}>+ Календарьт нэмэх</Text>
            </TouchableOpacity>
          )}

          {step === 1 && (
            <View style={styles.conflictCard}>
              <Text style={styles.conflictTitle}>⚠ Цагийн давхцал</Text>
              <Text style={styles.conflictText}>
                12.14, 10:00 цагт "Статистикийн шалгалт"-тай давхцаж байна.
              </Text>
              <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity style={styles.keepBtn} onPress={() => setStep(2)}>
                  <Text style={styles.keepBtnText}>Сануулгатай нэмэх</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setStep(0)}>
                  <Text style={styles.cancelBtnText}>Цуцлах</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {step === 2 && (
            <View style={styles.addedCard}>
              <Text style={{ color: colors.success }}>✓</Text>
              <Text style={styles.addedText}>Календарьт нэмэгдлээ · Сануулга тохируулсан</Text>
            </View>
          )}
        </Bubble>
      </ScrollView>

      <View style={styles.suggestionsRow}>
        <View style={styles.suggestionChip}><Text style={styles.suggestionText}>Маргааш ямар арга хэмжээ байна?</Text></View>
        <View style={styles.suggestionChip}><Text style={styles.suggestionText}>Тэтгэлгийн хугацаа хэзээ?</Text></View>
      </View>

      <View style={styles.inputBar}>
        <View style={styles.inputPill}>
          <TextInput
            style={styles.input}
            placeholder="Асуултаа бичнэ үү..."
            placeholderTextColor={colors.textSoft}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={styles.imageBtn}>
            <Icon name="image" size={19} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

function Bubble({ side, children }) {
  const isUser = side === 'user';
  return (
    <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble, { alignSelf: isUser ? 'flex-end' : 'flex-start' }]}>
      {typeof children === 'string' ? (
        <Text style={isUser ? styles.userText : styles.aiText}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 20, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  subtitle: { marginTop: 2, fontSize: 12, color: colors.textMuted },
  body: { flex: 1 },
  bubble: { maxWidth: 320, borderRadius: 16, padding: 12, paddingHorizontal: 14 },
  userBubble: { backgroundColor: colors.accent, borderBottomRightRadius: 4 },
  aiBubble: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 4 },
  userText: { color: '#FFFFFF', fontSize: 14, lineHeight: 20 },
  aiText: { color: colors.text, fontSize: 14, lineHeight: 21 },
  userImage: { width: 170, height: 170, borderRadius: 14 },
  sourceBtn: { marginTop: 10, padding: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.neutralChipBg },
  sourceBtnText: { fontSize: 12, fontWeight: '600', color: colors.accent },
  extractCard: { marginTop: 8, padding: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.neutralChipBg },
  extractTitle: { fontWeight: '700', color: colors.text },
  extractMeta: { marginTop: 2, fontSize: 12, color: colors.textMuted },
  addBtn: { marginTop: 10, width: '100%', paddingVertical: 10, borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center' },
  addBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  conflictCard: { marginTop: 10, padding: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.dangerBg, borderWidth: 1, borderColor: colors.dangerBorder },
  conflictTitle: { fontSize: 12, fontWeight: '700', color: colors.danger },
  conflictText: { marginTop: 3, fontSize: 12, color: '#7F1D1D' },
  keepBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: colors.accent, alignItems: 'center' },
  keepBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  cancelBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF', alignItems: 'center' },
  cancelBtnText: { color: colors.text, fontSize: 12, fontWeight: '600' },
  addedCard: { marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.successBg, borderWidth: 1, borderColor: '#86EFAC' },
  addedText: { fontSize: 12, fontWeight: '600', color: colors.success },
  suggestionsRow: { paddingHorizontal: 16, paddingBottom: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8, backgroundColor: colors.bg },
  suggestionChip: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.borderStrong },
  suggestionText: { fontSize: 12, color: colors.text },
  inputBar: { padding: 10, paddingHorizontal: 16, paddingBottom: 14, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: colors.border },
  inputPill: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, paddingHorizontal: 16, paddingRight: 8, borderRadius: 999, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: '#FFFFFF' },
  input: { flex: 1, fontSize: 14, color: colors.text, paddingVertical: 6 },
  imageBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
