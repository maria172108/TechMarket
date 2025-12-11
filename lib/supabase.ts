// lib/supabase.ts

// Esta importação é crucial. Ela "preenche" funcionalidades de URL que a biblioteca do Supabase espera
// que existam, mas que não são nativas do ambiente React Native.
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Substitua pelas credenciais do seu projeto Supabase (encontradas nas Configurações -> API).
const supabaseUrl = 'https://llyejuokdjrgnfxqezsy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxseWVqdW9rZGpyZ25meHFlenN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4NTE2MDgsImV4cCI6MjA4MDQyNzYwOH0.0YU3Vn6x28pqX83cqJoSphhXwBNirW3hxYBouDNf3kI'; // Sua chave

// Aqui criamos e exportamos uma instância única (singleton) do cliente Supabase.
// Isso permite que importemos 'supabase' em qualquer parte do nosso app para interagir com o banco.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);