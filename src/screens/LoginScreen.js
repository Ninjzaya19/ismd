import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <View style={styles.logoWrap}>
          <Image source={require('../../assets/logo-ufe.png')} style={styles.logo} resizeMode="contain" />
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Зөвхөн Мэдээллийн системийн тэнхимийн оюутнууд</Text>
          <Text style={styles.infoBody}>
            Таны эрхийг InfoSys-ийн бүртгэлээр шалгана. Бусад тэнхимийн оюутнууд нэвтрэх боломжгүй.
          </Text>
        </View>

        <View style={styles.form}>
          <View>
            <Text style={styles.label}>Сургуулийн албан ёсны имэйл</Text>
            <TextInput
              style={styles.input}
              placeholder="оюутны код@ufe.edu.mn"
              placeholderTextColor={colors.textSoft}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View>
            <Text style={styles.label}>Нууц үг</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={colors.textSoft}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
          <TouchableOpacity style={{ alignSelf: 'flex-end' }}>
            <Text style={styles.forgot}>Нууц үг мартсан уу?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottom}>
          <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.replace('Main')}>
            <Text style={styles.loginBtnText}>Нэвтрэх</Text>
          </TouchableOpacity>
          <Text style={styles.footnote}>
            Зөвхөн СЭЗИС-ийн албан ёсны имэйлээр нэвтэрнэ. Асуудал гарвал тэнхимийн ажилтанд хандана уу.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1, paddingHorizontal: 28, paddingTop: 48, paddingBottom: 24 },
  logoWrap: { alignItems: 'center', marginBottom: 8 },
  logo: { height: 150, width: 220 },
  infoBox: {
    marginTop: 16,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.infoBg,
    borderWidth: 1,
    borderColor: colors.infoBorder,
  },
  infoTitle: { fontSize: 14, fontWeight: '600', lineHeight: 20, color: colors.info },
  infoBody: { marginTop: 4, fontSize: 13, lineHeight: 19, color: colors.infoText },
  form: { marginTop: 24, gap: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#44403C' },
  input: {
    marginTop: 6,
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: 12,
    fontSize: 14,
    color: colors.text,
  },
  forgot: { fontSize: 12, fontWeight: '600', color: colors.accent },
  bottom: { marginTop: 'auto', paddingTop: 20 },
  loginBtn: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  loginBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  footnote: { marginTop: 12, fontSize: 12, textAlign: 'center', color: colors.textFaint },
});
