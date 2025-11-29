import { 
  Text, 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Image} from "react-native";
  import { useRouter } from 'expo-router'
  import postitImage from '@/assets/images/noteLogo.png'

const HomeScreen = () => {
  const router = useRouter()

  return(
    <View style = {styles.container}>
      <Image source={postitImage} style = {styles.image}></Image>
      <Text style = {styles.titulo}>Bienvenid@ a tu aplicación de notas!</Text>
      <Text style = {styles.subtitulo}>Captura tus notas en cualquier lugar</Text>
      <TouchableOpacity 
      style = {styles.btn}
      onPress={() => router.push('./notes')}
      >
      <Text style = {styles.btnText}>Iniciar</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container : {
    flex : 1,
    justifyContent: 'center',
    alignItems : 'center',
    padding : 20 ,
    backgroundColor: '#f5fbff'
  },
  image : {
    width : 200,
    height : 200,
    marginBottom : 20,
  },
  titulo : {
    fontSize:  22,
    fontWeight : 'bold',
    marginBottom : 10,
    color : '#102C57',
    textAlign: 'center'
  },
  subtitulo: {
    fontSize:  16,
    fontWeight : 'light',
    marginBottom : 20,
    color : '#102c5798',
    textAlign: 'center'
  },
  btn: {
    backgroundColor: '#102C57',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%'
  },
  btnText: {
    fontSize: 18,
    color: '#f5fbff',
    fontWeight: 'bold'
  }
})

export default HomeScreen