import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f2f2f2"
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#fff"
  },

  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    alignItems: "center"
  },

  img: {
    width: 120,
    height: 120,
    marginBottom: 10,
    borderRadius: 8
  },

  textoProduto: {
    fontSize: 16,
    marginBottom: 4
  },

  preco: {
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
    marginBottom: 10
  }

});

export default styles;