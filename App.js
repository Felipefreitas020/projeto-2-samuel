import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles";

const ADMIN = {
  usuario: "admin",
  senha: "1234"
};

export default function App() {

  const [tela, setTela] = useState("login");

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  const [usuarios, setUsuarios] = useState([]);
  const [usuarioLogado, setUsuarioLogado] = useState(null);

  const [produtos, setProdutos] = useState([]);

  const [nomeProduto, setNomeProduto] = useState("");
  const [descricaoProduto, setDescricaoProduto] = useState("");
  const [precoProduto, setPrecoProduto] = useState("");
  const [imagemProduto, setImagemProduto] = useState("");

  const [carrinho, setCarrinho] = useState([]);

  const [nomeCadastro, setNomeCadastro] = useState("");
  const [usuarioCadastro, setUsuarioCadastro] = useState("");
  const [senhaCadastro, setSenhaCadastro] = useState("");

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const usuariosSalvos = await AsyncStorage.getItem("usuarios");
    const produtosSalvos = await AsyncStorage.getItem("produtos");

    if (usuariosSalvos) setUsuarios(JSON.parse(usuariosSalvos));
    if (produtosSalvos) setProdutos(JSON.parse(produtosSalvos));
  }

  async function salvarUsuarios(lista) {
    setUsuarios(lista);
    await AsyncStorage.setItem("usuarios", JSON.stringify(lista));
  }

  async function salvarProdutos(lista) {
    setProdutos(lista);
    await AsyncStorage.setItem("produtos", JSON.stringify(lista));
  }

  function login() {
    if (usuario === ADMIN.usuario && senha === ADMIN.senha) {
      setTela("admin");
      return;
    }

    const user = usuarios.find(
      (u) => u.usuario === usuario && u.senha === senha
    );

    if (user) {
      setUsuarioLogado(user);
      setCarrinho(user.carrinho || []);
      setTela("produtos");
    } else {
      alert("Usuário ou senha inválidos");
    }
  }

  function cadastrar() {
    const novoUsuario = {
      id: Date.now(),
      nome: nomeCadastro,
      usuario: usuarioCadastro,
      senha: senhaCadastro,
      carrinho: []
    };

    const lista = [...usuarios, novoUsuario];
    salvarUsuarios(lista);

    alert("Usuário cadastrado!");

    setTela("login");

    setNomeCadastro("");
    setUsuarioCadastro("");
    setSenhaCadastro("");
  }

  function adicionarProduto() {

    const novoProduto = {
      id: Date.now(),
      nome: nomeProduto,
      descricao: descricaoProduto,
      preco: parseFloat(precoProduto),
      imagem: imagemProduto
    };

    const lista = [...produtos, novoProduto];

    salvarProdutos(lista);

    setNomeProduto("");
    setDescricaoProduto("");
    setPrecoProduto("");
    setImagemProduto("");
  }

  function adicionarCarrinho(produto) {

    const existe = carrinho.find((item) => item.id === produto.id);

    let novoCarrinho;

    if (existe) {
      novoCarrinho = carrinho.map((item) =>
        item.id === produto.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      );
    } else {
      novoCarrinho = [...carrinho, { ...produto, quantidade: 1 }];
    }

    setCarrinho(novoCarrinho);
  }

  function finalizarCompra() {
    alert("Compra realizada com sucesso!");
    setCarrinho([]);
  }

  function logout() {
    setUsuario("");
    setSenha("");
    setTela("login");
  }

  
  if (tela === "login") {
    return (
      <View style={styles.container}>

        <Text style={styles.titulo}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Usuário"
          value={usuario}
          onChangeText={setUsuario}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <Button title="Entrar" onPress={login} />

        <Button
          title="Criar conta"
          onPress={() => setTela("cadastro")}
        />

      </View>
    );
  }

  
  if (tela === "cadastro") {
    return (
      <View style={styles.container}>

        <Text style={styles.titulo}>Cadastro</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={nomeCadastro}
          onChangeText={setNomeCadastro}
        />

        <TextInput
          style={styles.input}
          placeholder="Usuário"
          value={usuarioCadastro}
          onChangeText={setUsuarioCadastro}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={senhaCadastro}
          onChangeText={setSenhaCadastro}
        />

        <Button title="Cadastrar" onPress={cadastrar} />

        <Button
          title="Voltar"
          onPress={() => setTela("login")}
        />

      </View>
    );
  }

  
  if (tela === "admin") {
    return (
      <View style={styles.container}>

        <Text style={styles.titulo}>Área do Admin</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          value={nomeProduto}
          onChangeText={setNomeProduto}
        />

        <TextInput
          style={styles.input}
          placeholder="Descrição"
          value={descricaoProduto}
          onChangeText={setDescricaoProduto}
        />

        <TextInput
          style={styles.input}
          placeholder="Preço"
          value={precoProduto}
          onChangeText={setPrecoProduto}
        />

        <TextInput
          style={styles.input}
          placeholder="Imagem (URL)"
          value={imagemProduto}
          onChangeText={setImagemProduto}
        />

        <Button
          title="Adicionar Produto"
          onPress={adicionarProduto}
        />

        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Text>
              {item.nome} - R${item.preco}
            </Text>
          )}
        />

        <Button title="Logout" onPress={logout} />

      </View>
    );
  }

  
  if (tela === "produtos") {
    return (
      <View style={styles.container}>

        <Text style={styles.titulo}>Produtos</Text>

        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>

              <Image
                source={{ uri: item.imagem }}
                style={styles.img}
              />

              <Text>{item.nome}</Text>
              <Text>{item.descricao}</Text>
              <Text>R$ {item.preco}</Text>

              <Button
                title="Adicionar ao carrinho"
                onPress={() => adicionarCarrinho(item)}
              />

            </View>
          )}
        />

        <Button
          title="Ver Carrinho"
          onPress={() => setTela("carrinho")}
        />

        <Button title="Logout" onPress={logout} />

      </View>
    );
  }

  
  if (tela === "carrinho") {

    const total = carrinho.reduce(
      (soma, item) => soma + item.preco * item.quantidade,
      0
    );

    return (
      <View style={styles.container}>

        <Text style={styles.titulo}>Carrinho</Text>

        <FlatList
          data={carrinho}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Text>
              {item.nome} x{item.quantidade} - R$
              {item.preco * item.quantidade}
            </Text>
          )}
        />

        <Text>Total: R$ {total}</Text>

        <Button
          title="Finalizar Compra"
          onPress={finalizarCompra}
        />

        <Button
          title="Voltar"
          onPress={() => setTela("produtos")}
        />

      </View>
    );
  }
}