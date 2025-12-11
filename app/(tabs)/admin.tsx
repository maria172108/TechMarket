import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  ActivityIndicator, 
  Image, 
  TextInput, 
  Pressable, 
  Alert 
} from 'react-native';
import { useRouter } from 'expo-router';
// Importe a instância do Supabase que você configurou
import { supabase } from '../../lib/supabase'; // Ajuste o caminho conforme o seu projeto

// CORREÇÃO: Definição de Tipo para o Produto (Usando nomes do Supabase)
interface Produto {
  id: string; // CORREÇÃO: ID é UUID (string)
  title: string; // CORREÇÃO: De 'titulo' para 'title'
  price: number; // CORREÇÃO: De 'preco' para 'price'
  image: string; // CORREÇÃO: De 'foto_url' para 'image'
}

// CORREÇÃO: Valores iniciais do formulário (Usando nomes do Supabase)
const initialFormState = {
  title: '', // CORREÇÃO
  price: '', // CORREÇÃO
  image: '', // CORREÇÃO
};

export default function AdminScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  // CORREÇÃO: Usando initialFormState corrigido
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduto, setEditingProduto] = useState<Produto | null>(null); // Produto sendo editado

  const router = useRouter();

  // Função READ: Buscar todos os produtos
  const fetchProdutos = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products') // CORREÇÃO: Tabela 'products'
      .select('id, title, price, image') // CORREÇÃO: Colunas 'id, title, price, image'
      .order('id', { ascending: false }); // Ordena pelo mais novo primeiro

    if (error) {
      Alert.alert('Erro de Leitura', error.message);
    } else {
      // O tipo Produto usa os nomes de coluna corretos
      setProdutos(data as Produto[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  // Manipulador de mudança de input do formulário
  // CORREÇÃO: Passando 'title' ou 'price' ou 'image'
  const handleChange = (name: keyof typeof initialFormState, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Função CRUD: Criar (POST) ou Atualizar (PUT)
  const handleSubmit = async () => {
    // CORREÇÃO: Verificando 'title'
    if (!formData.title || !formData.price) {
      Alert.alert('Campos Obrigatórios', 'Preencha Título e Preço.');
      return;
    }

    // CORREÇÃO: Usando formData.price
    const precoNumerico = parseFloat(formData.price.replace(',', '.'));
    if (isNaN(precoNumerico)) {
      Alert.alert('Preço Inválido', 'O preço deve ser um número.');
      return;
    }

    setIsSubmitting(true);
    let error = null;
    let data = null;

    // CORREÇÃO: Objeto de dados a ser enviado (Usando nomes do Supabase)
    const productData = {
      title: formData.title, // CORREÇÃO
      price: precoNumerico, // CORREÇÃO
      image: formData.image || null, // CORREÇÃO: De 'foto_url' para 'image'
    };

    if (editingProduto) {
      // 2. Operação PUT (Atualizar)
      const result = await supabase
        .from('products') // CORREÇÃO: Tabela 'products'
        .update(productData)
        .eq('id', editingProduto.id)
        .select();
      error = result.error;
      data = result.data;
    } else {
      // 1. Operação POST (Criar)
      const result = await supabase
        .from('products') // CORREÇÃO: Tabela 'products'
        .insert(productData)
        .select();
      error = result.error;
      data = result.data;
    }

    if (error) {
      Alert.alert('Erro na Operação', error.message);
    } else {
      Alert.alert('Sucesso', `Produto ${editingProduto ? 'atualizado' : 'criado'} com sucesso!`);
      // Recarrega a lista e limpa o formulário
      fetchProdutos(); 
      handleCancelEdit();
    }
    setIsSubmitting(false);
  };

  // Função CRUD: Deletar (DELETE)
  // CORREÇÃO: O ID é string (UUID), mas a função eq do Supabase lida com isso.
  const handleDelete = (id: string) => { 
    Alert.alert(
      'Confirmação',
      'Tem certeza que deseja DELETAR este produto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'DELETAR',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase
              .from('products') // CORREÇÃO: Tabela 'products'
              .delete()
              .eq('id', id);

            if (error) {
              Alert.alert('Erro ao Deletar', error.message);
            } else {
              Alert.alert('Sucesso', 'Produto deletado.');
              // Atualiza a lista removendo o item deletado
              setProdutos(prev => prev.filter(p => p.id !== id));
            }
          },
        },
      ]
    );
  };

  // Preenche o formulário para Edição
  const handleEdit = (produto: Produto) => {
    setEditingProduto(produto);
    // CORREÇÃO: Preenchendo com os nomes de campo corretos
    setFormData({
      title: produto.title,
      price: produto.price.toString(),
      image: produto.image,
    });
  };

  // Cancela a Edição e limpa o formulário
  const handleCancelEdit = () => {
    setEditingProduto(null);
    setFormData(initialFormState);
  };
  
  // Função para retornar à tela de Login
  const handleLogout = () => {
    router.replace('/(tabs)'); // Volta para a tela principal com tabs
  };


  // --- Renderização dos Itens da Lista ---
  const renderItem = ({ item }: { item: Produto }) => (
    <View style={styles.produtoCard}>
      {/* CORREÇÃO: Usando item.image */}
      <Image 
        source={{ uri: item.image || 'https://via.placeholder.com/80?text=Sem+Foto' }} 
        style={styles.produtoImage} 
        resizeMode="cover"
      />
      <View style={styles.produtoInfo}>
        {/* CORREÇÃO: Usando item.title */}
        <Text style={styles.produtoTitulo}>{item.title}</Text> 
        {/* CORREÇÃO: Usando item.price */}
        <Text style={styles.produtoPreco}>R$ {item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.produtoActions}>
        <Pressable 
          style={[styles.actionButton, styles.editButton]} 
          onPress={() => handleEdit(item)}
        >
          <Text style={styles.actionText}>Editar</Text>
        </Pressable>
        <Pressable 
          style={[styles.actionButton, styles.deleteButton]} 
          // CORREÇÃO: Passando item.id (que é string) para o handleDelete
          onPress={() => handleDelete(item.id)} 
        >
          <Text style={styles.actionText}>Excluir</Text>
        </Pressable>
      </View>
    </View>
  );


  // --- Renderização Principal ---
    if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando painel...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>⚙️ Painel de Controle (ADMIN)</Text>
      
      {/* --- Formulário de Criação/Edição --- */}
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>
          {editingProduto ? `Editar Produto #${editingProduto.id}` : 'Criar Novo Produto'}
        </Text>
        
        <TextInput
          style={styles.input}
          placeholder="Título do Produto"
          value={formData.title}
          onChangeText={(text) => handleChange('title', text)}
        />
<TextInput
          style={styles.input}
          placeholder="Preço (ex: 19.99)"
          value={formData.price}
          keyboardType="numeric"
          onChangeText={(text) => handleChange('price', text)}
        />
        <TextInput
          style={styles.input}
          placeholder="URL da Foto (Opcional)"
          value={formData.image}
          onChangeText={(text) => handleChange('image', text)}
        />
        
        <Pressable 
          style={[styles.submitButton, isSubmitting && styles.disabledButton]} 
          onPress={handleSubmit} 
          disabled={isSubmitting}
        >
          <Text style={styles.buttonText}>
            {isSubmitting 
              ? (editingProduto ? 'Atualizando...' : 'Criando...') 
              : (editingProduto ? 'Salvar Edição (PUT)' : 'Criar Produto (POST)')}
          </Text>
        </Pressable>
        
        {editingProduto && (
          <Pressable 
            style={styles.cancelButton} 
            onPress={handleCancelEdit}
            disabled={isSubmitting}
          >
            <Text style={styles.cancelButtonText}>Cancelar Edição</Text>
          </Pressable>
        )}
      </View>
      
      <Text style={styles.listHeader}>Lista de Produtos ({produtos.length})</Text>

      {/* --- Lista de Produtos --- */}
      <FlatList
        data={produtos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
      />
      
      {/* Botão de Saída (Login) */}
      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair do Painel Admin</Text>
      </Pressable>
      
    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#ffe6f0', // rosa suave de fundo
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffe6f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#ff4da6', // rosa vivo
  },

  // --- Formulário ---
  formContainer: {
    padding: 20,
    marginHorizontal: 15,
    backgroundColor: '#fff0f5', // lilás/rosa clarinho
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#ffb3d9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#ff3399',
  },
  input: {
    height: 45,
    borderColor: '#ffb3d9',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 12,
    backgroundColor: '#fff0f5',
    fontSize: 15,
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#ff3385', // rosa forte
    padding: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 5,
    shadowColor: '#ff85c1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: '#ff99c2', // rosa claro desabilitado
  },
  cancelButton: {
    marginTop: 10,
    padding: 12,
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#ffb3cc',
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // --- Lista de Produtos ---
  listHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginBottom: 10,
    color: '#ff3399',
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  produtoCard: {
    backgroundColor: '#fff0f5',
    borderRadius: 20,
    marginVertical: 6,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#ffb3d9',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  produtoImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  produtoInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  produtoTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ff4da6',
    marginBottom: 4,
  },
  produtoPreco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff0066',
  },
  produtoActions: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 15,
    marginLeft: 8,
    shadowColor: '#ff85c1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  editButton: {
    backgroundColor: '#FFC0CB', // rosa claro para Editar
  },
  deleteButton: {
    backgroundColor: '#FF3399', // rosa forte para Deletar
  },
  actionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  // --- Botão de Logout ---
  logoutButton: {
    backgroundColor: '#ff4da6',
    padding: 15,
    borderRadius: 25,
    margin: 15,
    alignItems: 'center',
    shadowColor: '#ff85c1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
});
