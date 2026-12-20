import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, {useEffect, useState} from 'react'
import type {User} from '../types/user.types'


const ProfileGallery = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://randomuser.me/api/?results=10')
        .then((response)=>(response.json()))
        .then((data)=>(
            setUsers(data.results),
            setLoading(false)
            
        ))
        .catch((err) => (
            console.error(err),
            setLoading(true)
           
        ))
    }, [])

    if(loading){
        return (
            <View>
                <ActivityIndicator size={'large'}/>
            </View>
        )
    }

  return (
    <View>
      <FlatList 
        data={users}
        keyExtractor={(item) => (item.login.uuid) }
        renderItem={({item}) => (
          <View> 
            <Text>{item.name.first} {item.name.last}</Text>
            
          </View>
        )}
      />
    </View>
  )
}

export default ProfileGallery

const styles = StyleSheet.create({})