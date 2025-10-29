import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Image, Pressable} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");

    const login = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, senha);
        } catch (error) {
            setErro("Erro ao entrar: " + error);
        }
    };

    return (
        <View style={styles.container}>
            <View style={{alignItems: 'center', marginBottom: 20}}>
                <Text style={styles.title}>Login do Técnico</Text>
                <Image style={{ width: 350, height: 150, margin: 20}} source={require("../../assets/logo.png")}></Image>
            </View>
            <TextInput
                placeholder="Email"
                placeholderTextColor="white"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={styles.input}
            />
            <TextInput
                placeholder="Senha"
                placeholderTextColor="white"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry //não mostra o que foi digitado
                style={styles.input}
            />
            {erro ? <Text style={styles.error}>{erro}</Text> : null}
            <Pressable style={{
                            borderRadius: 10, 
                            padding: 4, 
                            marginBottom: 10, 
                            justifyContent: 'center', 
                            alignItems: 'center', 
                            alignContent: 'center', 
                            backgroundColor: 'red'
                        }} 
                        onPress={login}>
                            <Text style={{
                                fontSize: 18, 
                                fontWeight: 'bold', 
                                color: 'white'}}>ENTRAR
                            </Text>
            </Pressable>
            <Pressable style={{
                            borderRadius: 10, 
                            padding: 4, 
                            marginBottom: 300, 
                            justifyContent: 'center', 
                            alignItems: 'center', 
                            alignContent: 'center', 
                            backgroundColor: 'red'
                        }} 
                        onPress={() => navigation.navigate("Cadastro")}>
                            <Text style={{
                                fontSize: 18, 
                                fontWeight: 'bold', 
                                color: 'white'}}>CADASTRE-SE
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
        fontSize: 40,
        fontWeight: "bold",
        marginBottom: 10,
        color: "black"
    },
    input: {
        backgroundColor: "#F08080",
        borderWidth: 2,
        borderColor: "black",
        padding: 8,
        marginBottom: 10,
        borderRadius: 15,
        color: "white"
    },
    error: {
        color: "red",
        marginBottom: 10
    },
});