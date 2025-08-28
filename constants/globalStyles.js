import { StyleSheet } from "react-native";
import { Colors as theme } from '../constants/Colors'

export const colors = {
  primary: "#4a90e2",
  secondary: "#50e3c2",
  background: "#f5f5f5",
  text: "#333",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: theme.title,
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1
  },
});