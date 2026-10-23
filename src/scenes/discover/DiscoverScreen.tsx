import { useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Screen } from '@/components/ui';
import { useCoffees } from '@/hooks/discover';
import { useTheme } from '@/hooks/useTheme';
import { ApiCoffee, CoffeeKind } from '@/services/coffee.service';

export function DiscoverScreen() {
  const theme = useTheme();
  const [kind, setKind] = useState<CoffeeKind>('hot');
  const { data, isLoading, isError, refetch, isFetching } = useCoffees(kind);

  function renderCoffee(item: ApiCoffee) {
    return (
      <View
        style={[
          styles.card,
          theme.shadow.card,
          { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg },
        ]}
      >
        <Image
          source={{ uri: item.image }}
          style={[styles.image, { backgroundColor: theme.colors.surfaceMuted }]}
          resizeMode="cover"
        />
        <View style={styles.cardBody}>
          <AppText variant="subtitle" weight="bold">
            {item.title}
          </AppText>
          <AppText variant="small" muted numberOfLines={2} style={{ marginTop: 4 }}>
            {item.description}
          </AppText>
          <View style={styles.ingredients}>
            {item.ingredients.slice(0, 3).map((ing) => (
              <View
                key={ing}
                style={[styles.chip, { backgroundColor: theme.colors.primarySoft }]}
              >
                <AppText variant="caption" color={theme.colors.primaryDark}>
                  {ing}
                </AppText>
              </View>
            ))}
          </View>
        </View>
      </View>
    );
  }

  return (
    <Screen padded={false} edges={['top']}>
      <View style={styles.header}>
        <AppText variant="heading" weight="bold">
          Descobrir
        </AppText>
        <AppText variant="small" muted>
          Receitas de café direto de uma API externa.
        </AppText>

        <View style={[styles.toggle, { backgroundColor: theme.colors.surfaceMuted }]}>
          {(['hot', 'iced'] as CoffeeKind[]).map((k) => {
            const active = kind === k;
            return (
              <Pressable
                key={k}
                onPress={() => setKind(k)}
                style={[styles.toggleBtn, active && { backgroundColor: theme.colors.primary }]}
              >
                <AppText
                  weight="bold"
                  color={active ? theme.colors.onPrimary : theme.colors.textMuted}
                >
                  {k === 'hot' ? 'Quentes' : 'Gelados'}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <AppText muted style={{ marginTop: 12 }}>
            Carregando cafés…
          </AppText>
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <AppText variant="subtitle" weight="bold" center>
            Não foi possível carregar
          </AppText>
          <AppText muted center style={{ marginVertical: 12 }}>
            Verifique sua conexão e tente novamente.
          </AppText>
          <Button title="Tentar novamente" onPress={() => refetch()} />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshing={isFetching}
          onRefresh={refetch}
          renderItem={({ item }) => renderCoffee(item)}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 8 },
  toggle: { flexDirection: 'row', borderRadius: 16, padding: 4, marginTop: 16 },
  toggleBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  list: { padding: 20, gap: 14 },
  card: { overflow: 'hidden' },
  image: { width: '100%', height: 150 },
  cardBody: { padding: 14 },
  ingredients: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  chip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
});
