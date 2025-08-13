import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  SafeAreaView,
  StatusBar,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TodoItem from './src/components/TodoItem';
import AddTodo from './src/components/AddTodo';

const STORAGE_KEY = '@todos';

export default function App() {
  const [todos, setTodos] = useState([]);

  // Load todos from storage when the app starts
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedTodos !== null) {
          setTodos(JSON.parse(storedTodos));
        }
      } catch (e) {
        console.error('Failed to load todos.', e);
        Alert.alert('Error', 'Failed to load your saved tasks.');
      }
    };
    loadTodos();
  }, []);

  // Save todos to storage whenever they change
  useEffect(() => {
    const saveTodos = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
      } catch (e) {
        console.error('Failed to save todos.', e);
        Alert.alert('Error', 'Failed to save your tasks.');
      }
    };
    saveTodos();
  }, [todos]);

  // Function to add a new todo
  const addTodo = (text) => {
    if (!text || text.trim().length === 0) {
      Alert.alert('No Task Entered', 'Please enter a task before adding.');
      return;
    }
    setTodos((prevTodos) => {
      return [
        { id: Math.random().toString(), text: text, completed: false },
        ...prevTodos,
      ];
    });
    Keyboard.dismiss();
  };

  // Function to toggle the completed status of a todo
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Function to delete a todo
  const deleteTodo = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== id);
    });
  };

  return (
    // TouchableWithoutFeedback allows dismissing the keyboard by tapping outside the input
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Tasks</Text>
        </View>

        <View style={styles.content}>
          {/* Form to add a new todo */}
          <AddTodo addTodo={addTodo} />

          {/* List of todos */}
          <View style={styles.listContainer}>
            {todos.length > 0 ? (
              <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TodoItem
                    item={item}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                  />
                )}
              />
            ) : (
              <View style={styles.noTasksContainer}>
                <Text style={styles.noTasksText}>No tasks yet. Add one!</Text>
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#16213e',
    borderBottomWidth: 1,
    borderBottomColor: '#0f3460',
  },
  title: {
    color: '#e94560',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  listContainer: {
    flex: 1,
    marginTop: 20,
  },
  noTasksContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noTasksText: {
    color: '#a9a9a9',
    fontSize: 18,
  },
});
