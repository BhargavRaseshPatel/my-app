import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const Stackmain = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24 }}>Stack Home Screen</Text>
            <Link style={{ fontSize: 48 }} href={'/(stack)/stackProfile'}>Stack Profile</Link>
        </View>
    )
}

export default Stackmain

const styles = StyleSheet.create({})