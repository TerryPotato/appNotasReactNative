import { Stack } from "expo-router";

const RootLayout = () => {
  return <Stack
    screenOptions={{
      headerStyle: {
        backgroundColor: '#ABE0F0'
      },
      headerTintColor: '#ffff',
      headerTitleStyle: {
        fontSize: 20,
        fontWeight: 'bold',
      },
      contentStyle: {
        paddingHorizontal: 10,
        paddingTop: 10,
        backgroundColor: '#f5fbff'
      }
    }}
  >
    <Stack.Screen name = 'index' options = {{ title : 'Home' }}></Stack.Screen>
    <Stack.Screen name = 'notes' options = {{ headerTitle : 'Notas' }}></Stack.Screen>
  </Stack>
}

export default RootLayout
