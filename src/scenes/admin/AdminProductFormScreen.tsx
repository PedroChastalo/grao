import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { CategoryChip } from '@/components/catalog/CategoryChip';
import { AppText, Button, FormField, Screen } from '@/components/ui';
import { createProduct, updateProduct } from '@/database/actions/admin';
import { getProductById } from '@/database/actions/catalog';
import { useCategories } from '@/hooks/catalog';
import { useTheme } from '@/hooks/useTheme';

import type { RootStackParamList } from '@/app/navigation/types';

type FormRoute = RouteProp<RootStackParamList, 'AdminProductForm'>;
type Nav = NativeStackNavigationProp<RootStackParamList, 'AdminProductForm'>;

const TYPES = [
  { key: 'hot', label: 'Quente' },
  { key: 'ice', label: 'Gelado' },
  { key: 'both', label: 'Ambos' },
];

export function AdminProductFormScreen() {
  const theme = useTheme();
  const route = useRoute<FormRoute>();
  const navigation = useNavigation<Nav>();
  const productId = route.params?.productId;
  const categories = useCategories();

  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState('hot');
  const [isPromo, setIsPromo] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: productId ? 'Editar produto' : 'Novo produto' });
  }, [navigation, productId]);

  useEffect(() => {
    if (!productId) return;
    getProductById(productId).then((p) => {
      setName(p.name);
      setSubtitle(p.subtitle ?? '');
      setDescription(p.description ?? '');
      setPrice(String(p.price).replace('.', ','));
      setCategoryId(p.categoryId);
      setType(p.type);
      setIsPromo(p.isPromo);
    });
  }, [productId]);

  async function handleSave() {
    const parsedPrice = Number(price.replace(',', '.'));
    if (!name.trim()) return Alert.alert('Atenção', 'Informe o nome do produto.');
    if (!categoryId) return Alert.alert('Atenção', 'Selecione uma categoria.');
    if (!parsedPrice || parsedPrice <= 0)
      return Alert.alert('Atenção', 'Informe um preço válido.');

    const input = {
      name: name.trim(),
      subtitle: subtitle.trim() || undefined,
      description: description.trim() || undefined,
      price: parsedPrice,
      categoryId,
      type,
      isPromo,
    };

    try {
      setSaving(true);
      if (productId) await updateProduct(productId, input);
      else await createProduct(input);
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen padded={false} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FormField label="Nome" value={name} onChangeText={setName} placeholder="Ex: Café Mocha" />
        <FormField
          label="Subtítulo"
          value={subtitle}
          onChangeText={setSubtitle}
          placeholder="Ex: Espuma cremosa"
        />
        <FormField
          label="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <FormField
          label="Preço (R$)"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          placeholder="0,00"
        />

        <AppText variant="small" weight="medium" muted style={styles.label}>
          Categoria
        </AppText>
        {categories.length === 0 ? (
          <AppText variant="caption" muted>
            Cadastre uma categoria primeiro.
          </AppText>
        ) : (
          <View style={styles.chips}>
            {categories.map((c) => (
              <CategoryChip
                key={c.id}
                label={c.name}
                active={categoryId === c.id}
                onPress={() => setCategoryId(c.id)}
              />
            ))}
          </View>
        )}

        <AppText variant="small" weight="medium" muted style={styles.label}>
          Tipo
        </AppText>
        <View style={[styles.segment, { backgroundColor: theme.colors.surfaceMuted }]}>
          {TYPES.map((t) => {
            const active = type === t.key;
            return (
              <Pressable
                key={t.key}
                onPress={() => setType(t.key)}
                style={[styles.segmentBtn, active && { backgroundColor: theme.colors.primary }]}
              >
                <AppText
                  weight="bold"
                  color={active ? theme.colors.onPrimary : theme.colors.textMuted}
                >
                  {t.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.switchRow}>
          <AppText weight="medium">Em promoção</AppText>
          <Switch
            value={isPromo}
            onValueChange={setIsPromo}
            trackColor={{ true: theme.colors.primary }}
          />
        </View>

        <Button
          title={productId ? 'Salvar alterações' : 'Cadastrar produto'}
          loading={saving}
          style={{ marginTop: 20 }}
          onPress={handleSave}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  label: { marginBottom: 8, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
  segment: { flexDirection: 'row', borderRadius: 14, padding: 4, marginBottom: 6 },
  segmentBtn: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
});
