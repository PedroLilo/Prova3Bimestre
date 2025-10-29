import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where, } from 'firebase/firestore';
import React, { useState, useEffect } from 'react';
import { Text, View, Pressable, StyleSheet, } from 'react-native';
import { db, auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';

export default function Home({ usuario }) {
  return (
    <View style={styles.View}>
      <Text style={styles.Texto}>TELA INICIAL PARA SINCRONIZAR E CADASTRAR VISITA</Text>
      <Pressable style={styles.botao} onPress={() => signOut(auth)}><Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>SAIR</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  View: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  Texto: {
    color: 'black',
    fontSize: 20,
  },
  botao: {
    width: 100,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: 'black',
    padding: 4,
    marginBottom: 30,
    marginTop: 600,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightgreen',
  }
})