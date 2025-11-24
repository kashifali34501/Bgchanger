import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { registerRunnable } from 'react-native/types_generated/Libraries/ReactNative/AppRegistryImpl';

export default function App() {

  const [randombackgroundColor, setrandombackgroundColor ]= useState('#ffffff');
  const [circleColor, setcircleColor ]= useState('#000000');
  const [squareColor, setsquareColor ]= useState('#874f4fff');
  const generatecolor= () => {
    const hexadecimal = '0123456789ABCDEF';
    let color = '#';
    for (let i=0; i<6; i++){
      color += hexadecimal[Math.floor(Math.random() * 16)];
    }
   return color;
  }
  const handlePress = () => {
    setrandombackgroundColor( generatecolor());
    setcircleColor( generatecolor());
    setsquareColor( generatecolor());
  }


  return (
   <>
   <StatusBar backgroundColor= {randombackgroundColor}/>
   <View style={[styles.container,{backgroundColor:randombackgroundColor }]}>
    <View style={[styles.circle, {backgroundColor: circleColor}]}/>
     <View style={{ height: 30 }} />

        {/* Square */}
        <View style={[styles.square, {backgroundColor:squareColor  }]} />

        <View style={{ height: 40 }} />

    <TouchableOpacity onPress={handlePress}>
      <View style={styles.Button}>
        <Text style={styles.btext}>Press Me</Text>
      </View>
    </TouchableOpacity>
   </View>
   </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Button:{
    borderRadius:12,
    paddingVertical:10,
    paddingHorizontal:40,
    backgroundColor:'#6A1B4D',
  },
  btext:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
  },
  circle:{
    width:150,
    height:150,
    borderRadius:75,
    backgroundColor:'#000000',
  },
  square:{
    width:150,
    height:150,
    backgroundColor:'#874f4fff',
  }
});
