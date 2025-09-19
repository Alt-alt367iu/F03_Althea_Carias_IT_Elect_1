import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text,View } from 'react-native';

export default function App() (
return(
<View style={styles.container}>
<Text >Open up App.js to start working your app!</Text>
<StatusBar style="auto"/>
</View>
);
}

const styles =Stylesheet.create({
container:{
flex: 1,
backgroundColor:'aqua' ,
alignItems='center' ,
justifyContent: 'center' ,
},
});