import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const StackProfile = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24 }}>Profile Stack Screen</Text>
            <Link style={{ fontSize: 48 }} href={'/(tabs)'}>Tab Navigation</Link>
        </View>
    )
}

export default StackProfile

const styles = StyleSheet.create({})