import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
// Using an icon library would be ideal, but for simplicity, we use text symbols.
// Example with expo-vector-icons: `import { MaterialIcons } from '@expo/vector-icons';`

export default function TodoItem({ item, toggleTodo, deleteTodo }) {
  return (
    <View style={styles.item}>
      <TouchableOpacity
        style={styles.textContainer}
        onPress={() => toggleTodo(item.id)}
      >
        <View style={styles.checkbox}>
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.text, item.completed && styles.completedText]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTodo(item.id)}
      >
        <Text style={styles.deleteButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#16213e',
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#e94560',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checkmark: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: 'bold',
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#a9a9a9',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
  },
  deleteButtonText: {
    color: '#e94560',
    fontSize: 18,
    fontWeight: 'bold',
  },
});