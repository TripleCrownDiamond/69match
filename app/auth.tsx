import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../lib/supabase';
import { useRouter } from 'expo-router';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleAuth() {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      setLoading(true);
      const result = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

      if (result.error) {
        Alert.alert('Erreur', result.error.message);
        return;
      }

      router.replace('/');
    } catch (e: any) {
      Alert.alert('Erreur', e?.message ?? 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }

  return (
    <LinearGradient colors={['#FF416C', '#FF4B2B']} style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <View style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: 24 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#FF4B2B' }}>
          {isLogin ? 'Connexion' : 'Inscription'}
        </Text>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={{
            backgroundColor: '#fff',
            padding: 12,
            borderRadius: 8,
            borderColor: '#ddd',
            borderWidth: 1,
            marginBottom: 10,
          }}
        />

        <TextInput
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
            backgroundColor: '#fff',
            padding: 12,
            borderRadius: 8,
            borderColor: '#ddd',
            borderWidth: 1,
            marginBottom: 16,
          }}
        />

        <TouchableOpacity onPress={handleAuth} disabled={loading} style={{ backgroundColor: '#FF4B2B', padding: 14, borderRadius: 8, opacity: loading ? 0.7 : 1 }}>
          <Text style={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>
            {isLogin ? 'Se connecter' : "S'inscrire"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ marginTop: 20 }}>
          <Text style={{ textAlign: 'center', color: '#FF4B2B' }}>
            {isLogin ? 'Créer un compte' : 'Déjà un compte ? Se connecter'}
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}