import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';

import { Button, FormField, Screen } from '@/components/ui';
import { createCategory, updateCategory } from '@/database/actions/admin';
import { getCategories } from '@/database/actions/catalog';

import type { RootStackParamList } from '@/app/navigation/types';

type FormRoute = RouteProp<RootStackParamList, 'AdminCategoryForm'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'AdminCategoryForm'>;

export function AdminCategoryFormScreen() {
  const route = useRoute<FormRoute>();
  const navigation = useNavigation<Nav>();
  const categoryId = route.params?.categoryId;

  const [name, setName] = useState('');
  const [sort, setSort] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: categoryId ? 'Editar categoria' : 'Nova categoria' });
  }, [navigation, categoryId]);

  useEffect(() => {
    if (!categoryId) return;
    getCategories().then((list) => {
      const found = list.find((c) => c.id === categoryId);
      if (found) {
        setName(found.name);
        setSort(String(found.sort));
      }
    });
  }, [categoryId]);

  async function handleSave() {
    if (!name.trim()) return Alert.alert('Atenção', 'Informe o nome da categoria.');
    const input = { name: name.trim(), sort: Number(sort) || 0 };

    try {
      setSaving(true);
      if (categoryId) await updateCategory(categoryId, input);
      else await createCategory(input);
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen padded={false} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FormField label="Nome" value={name} onChangeText={setName} placeholder="Ex: Especiais" />
        <FormField
          label="Ordem de exibição"
          value={sort}
          onChangeText={setSort}
          keyboardType="number-pad"
          placeholder="0"
        />
        <Button
          title={categoryId ? 'Salvar alterações' : 'Cadastrar categoria'}
          loading={saving}
          style={{ marginTop: 8 }}
          onPress={handleSave}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
});
