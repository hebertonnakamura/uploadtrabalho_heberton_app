import React from "react";

import {
  Text,
  View,
  Image,  
  TextInput,  
  TouchableOpacity

} from 'react-native';

import { style } from "./form_quiropraxia/styles";

import Logo from '../../src/assets/logo.png'


export default function Cadastro (){
return(
        //<Text>Ola mundo 2</Text>

        <View style={style.container}>
                <View style={style.boxTop}>                    
                    <Image
                        source={Logo}
                        style={style.logo}
                        resizeMode="contain"
                    />
                    <Text style={style.titulo}>Ficha de Atendimento</Text>
                </View>
                
                <View style={style.boxMid}>

                    <Text style={style.titleInput} >Nome Completo:</Text>
                    
                    <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>
                    
                    <Text style={style.titleInput} >Data de Nascimento:</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                    <Text style={style.titleInput} >Endereço:</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                    <Text style={style.titleInput} >Telefone:</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                    <Text style={style.titleInput} >Profissão:</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                    <Text style={style.titleInput} >Atualmente está em tratamento médico? Se sim, qual?</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                    <Text style={style.titleInput} >Toma algum medicamento controlado? Se sim, qual?</Text>
                     <View style={style.Boxinput}>
                        <TextInput
                            style={style.Input}
                        />       
                    </View>

                </View>

                <View style={style.boxBottom}>
                    <TouchableOpacity style={style.button}>
                        <Text style={style.textButton}>Salvar</Text>
                    </TouchableOpacity>
                </View>
                
        </View>
    )

}