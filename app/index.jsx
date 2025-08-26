import { StyleSheet, View } from 'react-native'
import { Link } from 'expo-router'

const Home = () => {
  return (
        <View>
            <Link></Link>
        </View>    
    )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1
  },
})