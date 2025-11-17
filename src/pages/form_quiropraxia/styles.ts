import {Dimensions, StyleSheet} from "react-native"
import { themas } from "../../global/themes"



export const style = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center'       
               
    },
    titulo:{
        fontSize:15,
        color:'#7652e0ff',
        fontWeight:'bold',
              

    },
    boxTop:{
        height:Dimensions.get('window').height/3,
        width: '100%',
        alignItems:'center',
        justifyContent:'center'
       
    },
    boxMid:{
        height:Dimensions.get('window').height/2,
        width: '100%',
        paddingHorizontal:37,
        justifyContent:'center'
    },
    boxBottom:{
        height:Dimensions.get('window').height/3,
        width: '100%',
        alignItems:'center',
        justifyContent:'center'
    },
    logo:{
        width:230,
        height:100
    },
    text:{
        fontWeight:'bold',
        marginTop:40,
        fontSize:18
    },
    titleInput:{
        marginLeft:5,
        color:themas.colors.gray,
        marginTop:20
    },
    Boxinput:{
        width:'100%',
        height:40,
        //borderRadius:40,
        marginTop:10,
        flexDirection:'row'
    },
    Input:{
        height:'100%',
        width:'100%',
        backgroundColor:'#dedbdbff'

    },
    button:{
        width:200,
        height:50,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:themas.colors.primary,
        borderRadius:40
    },
    textButton:{
        fontSize:16,
        color:'#FFFFFF',
        fontWeight:'bold'
    } 

})