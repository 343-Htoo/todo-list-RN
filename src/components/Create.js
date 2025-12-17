
import RadioButtonRN from 'radio-buttons-react-native'
import React, { useState, useEffect } from 'react'
import { ImageBackground, Text, TextInput, TouchableOpacity, View, StyleSheet, ScrollView } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useDispatch } from 'react-redux'
import { addNewTask, editTask } from '../store/taskSlice' // editTask ပါအောင် import လုပ်ပါ
import { showMessage } from 'react-native-flash-message'

// Mock data
const data = [
    { label: 'Work', value: '1' },
    { label: 'Personal', value: '2' },
    { label: 'Health', value: '3' },
];

const priorityData = [
    { label: 'High Priority', value: 'high' },
    { label: 'Medium Priority', value: 'medium' },
    { label: 'Low Priority', value: 'low' },
];

export const Create = ({ route, navigation }) => {
    const editData = route.params?.editData; 
    const dispatch = useDispatch();
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState(null);
    const [priority, setPriority] = useState(null);

    // Edit
    useEffect(() => {
        if (editData) {
            setTitle(editData.title);
            setCategory(editData.category);
            setPriority(editData.priority);
        }
    }, [editData]);

    const handleSubmit = () => {
        if (!title.trim()) {
            showMessage({ message: "Warning", description: "Title is required!", type: "warning" });
            return;
        }

        if (editData) {
            // --- EDIT MODE ---
            dispatch(editTask({
                id: editData.id,
                title: title,
                category: category,
                priority: priority,
                isChecked: editData.isChecked
            }));
            
            showMessage({
                message: "Updated",
                description: "Task updated successfully!",
                backgroundColor: "#3498db",
                floating: true,
            });
        } else {
            // --- CREATE MODE ---
            const newTask = {
                id: Date.now().toString(),
                title: title,
                category: category,
                priority: priority,
                isChecked: false
            }   
            dispatch(addNewTask(newTask));
            
            showMessage({
                message: "Success",
                description: "Task created successfully!",
                backgroundColor: "#1bf359ff", 
                floating: true, 
            });
        }
        navigation.navigate('home');
    }

    return (
        <ImageBackground 
            source={require("../../assets/createbg.jpg")} 
            style={styles.background} 
            resizeMode="cover"
        >
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>{editData ? "Edit Task" : "Create New Task"}</Text>
                </View>
                
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.formContainer}>
                        
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Task Title</Text>
                            <TextInput
                                style={styles.textInput}
                                value={title}
                                onChangeText={setTitle}
                                placeholder='Enter your daily task...'
                                placeholderTextColor="#C7C7CD"
                            />
                        </View>
                        
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Category</Text>
                            <Dropdown
                                style={styles.dropdown}
                                data={data}
                                labelField="label"
                                valueField="value"
                                placeholder={category || "Select category"}
                                value={category}
                                onChange={item => setCategory(item.label)}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                            />
                        </View>
                        
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Priority</Text>
                            <RadioButtonRN
                                data={priorityData}
                                selectedBtn={(e) => setPriority(e.value)}
                                boxStyle={styles.radioBox}
                                textStyle={styles.radioText}
                                activeColor="#ef4444"
                                // Edit mode ဆိုရင် အရင်ရွေးထားတဲ့ index ကို ရှာပေးရမယ်
                                initial={editData ? priorityData.findIndex(p => p.value === editData.priority) + 1 : 2}
                            />
                        </View>
                    </View>
                </ScrollView>

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={[styles.button, styles.backButton]} onPress={() => navigation.goBack()}>
                        <Text style={styles.buttonText}>Back</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.button, styles.saveButton]} 
                        onPress={handleSubmit}
                    >
                        <Text style={styles.buttonText}>{editData ? "Update Task" : "Save Task"}</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ImageBackground>
    );
}

// Stylesheet logic is already in your provided code

 const styles = StyleSheet.create({
 
    background: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.2)', 
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 100, 
    },

    // --- HEADER ---
    headerContainer: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: {width: 1, height: 1},
        textShadowRadius: 3
    },

    // --- FORM ELEMENTS ---
    formContainer: {
        padding: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 15,
    },
    inputGroup: {
        marginBottom: 25,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#F9FAFB', 
        marginBottom: 8,
    },
    
    // TextInput Style
    textInput: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        padding: 15,
        borderRadius: 10,
        fontSize: 16,
        color: '#1F2937', 
        borderWidth: 1,
        borderColor: '#E5E7EB',
        height: 50,
    },

    // Dropdown Style (React Native Element Dropdown)
    dropdown: {
        height: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 10,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    placeholderStyle: {
        fontSize: 16,
        color: '#6B7280',
    },
    selectedTextStyle: {
        fontSize: 16,
        color: '#1F2937',
    },
    
    // Radio Button Style (RadioButtonRN)
    radioBox: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        marginBottom: 5,
        borderRadius: 8,
    },
    radioText: {
        color: '#F9FAFB', 
        fontSize: 16,
    },

    // --- BUTTONS ---
    buttonRow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'rgba(26, 32, 44, 0.9)', 
        borderTopWidth: 1,
        borderTopColor: '#4B5563',
    },
    button: {
        flex: 1,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,
    },
    backButton: {
        backgroundColor: '#4B5563', // Gray/Neutral
    },
    saveButton: {
        backgroundColor: '#10B981', // Teal/Success Green
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});