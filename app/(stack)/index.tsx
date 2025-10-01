import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

export default function Home() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24 }}>Main Screen Index</Text>
            <Link style={{fontSize : 48}} href={'/(stack)/stackHome'}>Stack Home</Link>
        </View>
    )
}

const styles = StyleSheet.create({})