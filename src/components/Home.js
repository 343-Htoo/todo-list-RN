import React, { useState, useEffect } from "react";
import {
  ImageBackground,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { View } from "react-native";
import CheckBox from "react-native-check-box";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask, getAllTask, resetTask, toggleCheck } from "../store/taskSlice";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import { Alert } from "react-native";
import { showMessage } from "react-native-flash-message";

// Helper function to get priority style
const getPriorityStyle = (priority) => {
  switch (priority) {
    case "high":
      return styles.priorityHigh;
    case "medium":
      return styles.priorityMedium;
    case "low":
      return styles.priorityLow;
    default:
      return {};
  }
};

// --- Task Item Component for FlatList (Updated) ---
const TaskItem = ({ task , navigation}) => {
  const dispatch = useDispatch();
  //delete task
  const handleDelete = () => {
    Alert.alert("Delete task" , "Are you sure?" , [
      {
        text: "Cancel",
        style: "cancel" 
      },
      { 
        text: "Delete", 
        onPress: () => {
          dispatch(deleteTask(task.id));
          showMessage({
            message: "Success",
            description: "Task deleted successfully!",
            floating:true,
            backgroundColor: "#f31b1bd9", 
            color: "#ffffff", 
            
          });
        },
        style: "destructive" 
      }
    ])
  };
  //checkbox
const handleToggle = () => {
    dispatch(toggleCheck(task.id));
  };

  const handleEdit = () => {
    navigation.navigate("create", { editData: task });
  };

  return (
    <TouchableOpacity onPress={handleEdit}> 
      <View style={[styles.taskItem, { borderLeftColor: getPriorityStyle(task.priority).color }]}>
        <CheckBox
          style={styles.checkBox}
          isChecked={task.isChecked}
          onClick={handleToggle} 
          checkBoxColor="#FFF"
          checkedCheckBoxColor="#60a5fa"
        />

        <View style={styles.taskDetails}>
          <Text style={[styles.taskText, task.isChecked && styles.taskTextCompleted]}>
            {task.title}
          </Text>
          <View style={styles.taskInfoRow}>
            <View style={styles.categoryBadge}><Text style={styles.categoryText}>{task.category}</Text></View>
            <View style={[styles.priorityBadge, getPriorityStyle(task.priority)]}>
              <Text style={styles.priorityText}>{task.priority.toUpperCase()}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <MaterialIcons name="delete-outline" size={24} color="#ff4444" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

// --- HOME COMPONENT (Unchanged logic) ---
export const Home = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const tasks = useSelector(getAllTask);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <ImageBackground
        source={require("../../assets/bgHome.jpg")}
        style={[styles.background, styles.loadingOverlay]}
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingText}>Loading tasks...</Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={require("../../assets/bgHome.jpg")}
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerContainer}>
          {/* Left Side: Title */}
          <Text style={styles.headerTitle}>My To-Do List</Text>

          {/* Right Side: Simple Icon Button for 'Add' (or Menu/Filter) */}
          <TouchableOpacity
            style={styles.headerActionButton}
            onPress={() => dispatch(resetTask())}
          >
            <Text style={styles.headerActionText}>x</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          renderItem={({ item }) => <TaskItem task={item}  navigation={navigation} />}
          keyExtractor={(item) => item.id.toString()}
          style={styles.flatListStyle}
          contentContainerStyle={styles.flatListContent}
        />
        <View style={styles.addTaskButtonContainer}>
          <TouchableOpacity
            style={styles.addTaskButton}
            onPress={() => navigation.navigate("create")}
          >
            <Text style={styles.addTaskButtonText}>+ Add New Task</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

// --- UPDATED STYLESHEET ---
const styles = StyleSheet.create({
  // --- GENERAL STYLES (Unchanged) ---
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
  },
  //headercontainer
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 40,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 10,
    marginTop: 15,
    marginBottom: 20,
    minHeight: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    // marginTop: 10,
    // marginBottom: 20,
    // textAlign: 'center',
    // textShadowColor: 'rgba(0, 0, 0, 0.75)',
    // textShadowOffset: {width: -1, height: 1},
    // textShadowRadius: 10
  },

  // --- FLATLIST & TASK STYLES (Updated) ---
  flatListStyle: {
    flexGrow: 0,
    //  marginBottom: 80,
  },
  flatListContent: {
    paddingBottom: 20,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
  },
  checkBox: {
    padding: 10,
  },
  taskDetails: {
    flex: 1,
    marginLeft: 10,
  },
  taskText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "500",
    marginBottom: 5,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "rgba(255, 255, 255, 0.6)",
  },

  // Task Info Row (Category and Priority)
  taskInfoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Category Badge
  categoryBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
    marginRight: 10,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  // Priority Badge
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  // Priority Color Styles (Background color for the badge, Color for the left border)
  priorityHigh: {
    backgroundColor: "#ef4444",
    color: "#ef4444",
  },
  priorityMedium: {
    backgroundColor: "#f59e0b",
    color: "#f59e0b",
  },
  priorityLow: {
    backgroundColor: "#10b981", // Green
    color: "#10b981",
  },

  // --- LOADING STYLES (Unchanged) ---
  loadingOverlay: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  loadingContainer: {
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
    color: "#FFFFFF",
  },
  // Small action button style for the header
  headerActionButton: {
    backgroundColor: "#10b981",
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  headerActionText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    lineHeight: 28,
  },
  // delete button
  deleteButton: {
    padding: 5,
    marginLeft: 10,
  },

  // --- FLOATING BUTTON (The larger 'Add' button) ---
  addTaskButtonContainer: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    alignItems: "center",
    zIndex: 10,
  },
  addTaskButton: {
    backgroundColor: "#10b981",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  addTaskButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
