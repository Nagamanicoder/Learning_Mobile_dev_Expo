import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from '@react-navigation/native';


const Home = () => {
  return (
    <View>
      <Text>Home</Text>
      <Link screen="details" params={{}}>
        Go to Details
      </Link>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})