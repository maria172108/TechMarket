import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';
// Importe a instância do Supabase que você configurou
import { supabase } from '../../lib/supabase'; // Ajuste o caminho conforme o seu projeto

// Definição de Tipo para o Produto (Ajustado para os nomes das colunas do BD)
interface Produto {
  id: string; // CORREÇÃO: Usando 'string' pois é UUID no Supabase
  title: string; // CORREÇÃO: De 'titulo' para 'title'
  price: number; // CORREÇÃO: De 'preco' para 'price'
  description: string; // CORREÇÃO: De 'descricao' para 'description'
  category: string; // CORREÇÃO: De 'categoria' para 'category'
  image: string; // CORREÇÃO: De 'foto_url' para 'image'
}

export default function VitrineScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Função para buscar os produtos no Supabase
  const fetchProdutos = async () => {
    setLoading(true);
    // O SELECT DEVE usar os nomes exatos das colunas do BD!
    const { data, error } = await supabase
      .from('products') // CORRETO: 'products'
      .select('id, title, price, description, category, image'); // CORREÇÃO AQUI: Nomes REAIS das colunas

    if (error) {
      console.error('Erro ao buscar produtos:', error.message);
      // Opcional: Mostrar uma mensagem de erro para o usuário
    } else {
      // O Supabase retorna os dados com os nomes de coluna do BD, que agora correspondem à interface Produto
      setProdutos(data as Produto[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  // Função para deslogar e voltar para a tela de login
  const handleLogout = async () => {
    router.replace('/(tabs)');
  };

  // Componente para renderizar cada item da lista
  const renderItem = ({ item }: { item: Produto }) => (
    <View style={styles.produtoCard}>
      {/* CORREÇÃO: De item.foto_url para item.image */}
      {item.image ? (
        <Image 
          source={{ uri: item.image }} 
          style={styles.produtoImage} 
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>[Sem Foto]</Text>
        </View>
      )}
      <View style={styles.produtoInfo}>
        {/* CORREÇÃO: De item.titulo para item.title */}
        <Text style={styles.produtoTitulo}>{item.title}</Text>
        {/* CORREÇÃO: De item.preco para item.price */}
        <Text style={styles.produtoPreco}>R$ {item.price.toFixed(2)}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando produtos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>🛍️ Vitrine de Produtos</Text>
      <FlatList
        data={produtos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text>Nenhum produto encontrado.</Text>
            <Text>Verifique sua conexão e a tabela do Supabase.</Text>
          </View>
        )}
      />
      
      {/* Botão de Voltar/Sair que retorna à Tela de Login */}
      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.buttonText}>Voltar / Sair</Text>
      </Pressable>
      
    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#ffe6f0', // rosa bem suave
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffe6f0',
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#ff4da6', // rosa vivo
  },
  produtoCard: {
    backgroundColor: '#fff0f5', // lilás/rosa muito claro
    borderRadius: 20, // mais arredondado
    marginVertical: 8,
    shadowColor: '#ffb3d9', // sombra rosa
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  produtoImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 12,
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#ffcce6', // rosa suave
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 12,
    color: '#ff85c1', // rosa médio
  },
  produtoInfo: {
    flex: 1,
  },
  produtoTitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: '#ff3399', // rosa escuro
    marginBottom: 4,
  },
  produtoPreco: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff0066', // destaque para o preço
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  logoutButton: {
    backgroundColor: '#ff3385', // rosa forte
    padding: 15,
    borderRadius: 25, // borda mais arredondada
    margin: 15,
    alignItems: 'center',
    shadowColor: '#ff85c1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
