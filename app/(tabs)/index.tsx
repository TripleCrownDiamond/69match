import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function HomeScreen() {
  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.from('users').select('*').limit(1);
      console.log('✅ Test Supabase:', data, error);
    }
    testConnection();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Test de connexion Supabase... Regarde la console</Text>
    </View>
  );
}
