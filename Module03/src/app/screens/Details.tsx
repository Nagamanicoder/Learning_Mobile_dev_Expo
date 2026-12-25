import { Linking, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from '@react-navigation/native';

const Details = () => {
  return (
    <View>
      <Text>Details</Text>
      <Link screen={"profile"} params={{}}>
        Go to Profile
      </Link>
    </View>
  )
}

export default Details

const styles = StyleSheet.create({})