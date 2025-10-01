import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function StackLayout() {
    return (
        <Stack>
            <Stack.Screen name='stackHome'/>
            <Stack.Screen name='index' />
            <Stack.Screen name='stackProfile' />
        </Stack>
    )
}

const styles = StyleSheet.create({})