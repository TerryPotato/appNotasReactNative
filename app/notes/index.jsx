import { useState } from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'

const NoteScreen = () => {

    const [notes, setNotes] = useState ([])

    const [modalVisible, setModalVisible] = useState(false)
    const [newNote, setNewNote] = useState('')

    //Creamos la función para crear nota
    const addNewNote = () => {
        if (newNote.trim() === "") 
            return
        setNotes((prevNotes) => [
            ...prevNotes,
            {id: Date.now().toString(), text: newNote}
        ])

        setNewNote('')
        setModalVisible(false)
    }

    return (
        <View style = {styles.container}>

            {/*Flatlist*/}

            <TouchableOpacity style = {styles.btnAgregar}>
                <Text style = {styles.btnText}>Agregar</Text>
            </TouchableOpacity>
            
        </View>
    )
    
}

const styles = StyleSheet.create({
    container: {
        flex : 1,
        justifyContent: 'center',
        alignItems : 'center',
        padding : 20 ,
        backgroundColor: '#f5fbff'
    },
    btnAgregar: {
        position: 'absolute',
        bottom: 50,
        left: 20,
        right: 20,
        backgroundColor: '#102C57',
        padding: 15,
        borderRadius: 30,
        alignItems: 'center',
        width: '100%' 
    },
    btnText: {
        ontSize: 18,
        color: '#f5fbff',
        fontWeight: 'bold'
    }

})

export default NoteScreen