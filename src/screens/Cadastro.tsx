import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Image, Pressable } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function CadastroScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");

    const cadastrar = async () => {
        try {
            await createUserWithEmailAndPassword(auth, email, senha);
            navigation.navigate("Login");
        } catch (error) {
            setErro("Erro ao cadastrar: " + error);
        }
    };
    return (
        <View style={styles.container}>
            <View style={{alignItems: 'center'}}>
                <Text style={styles.title}>Cadastro do Técnico</Text>
                <Image style={{ width: 350, height: 150 }} source={require("../../assets/logo.png")}></Image>
            </View>
            <TextInput
                placeholder="Email"
                placeholderTextColor="white"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={{backgroundColor: "#F08080",borderWidth: 2,borderColor: "black",padding: 8,marginBottom: 10,borderRadius: 15,color: "white", marginTop: 40}}
            />
            <TextInput
                placeholder="Senha"
                placeholderTextColor="white"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
            />
            {erro ? <Text style={styles.error}>{erro}</Text> : null}
            <Pressable style={{
                        borderRadius: 10, 
                        padding: 4, 
                        marginBottom: 250, 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        alignContent: 'center', 
                        backgroundColor: 'red'
                        }} 
                onPress={cadastrar}
            >
                <Text style={{ 
                        fontSize: 18, 
                        fontWeight: 'bold', 
                        color: 'white' }}>Entrar
                </Text>
            </Pressable>
            <Pressable style={{
                        width: 150, 
                        borderRadius: 10, 
                        padding: 4, 
                        marginBottom: 100, 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        alignContent: 'center', 
                        backgroundColor: 'red'
                        }} 
                onPress={() => navigation.goBack()}>
                <Text style={{ 
                        fontSize: 18, 
                        fontWeight: 'bold', 
                        color: 'white' }}>Voltar ao Login
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "white"
    },

    title: {
        flex: 0,
        fontSize: 38,
        fontWeight: "bold",
        marginBottom: 20,
        marginTop: 40,
        color: "black"
    },
    input: {
        backgroundColor: "#F08080",
        borderWidth: 2,
        borderColor: "black",
        padding: 8,
        marginBottom: 10,
        borderRadius: 15,
        color: "white",
        
    },
    error: {
        color: "red",
        marginBottom: 10
    },

});