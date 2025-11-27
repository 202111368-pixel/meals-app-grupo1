import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../store/context/theme-context";

function ChatScreen() {
  const { theme } = useTheme();
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hola! Bienvenido al chat de Comidas Peruanas. ¿En qué puedo ayudarte?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputText, setInputText] = useState("");

  const handleSendMessage = () => {
    if (inputText.trim() === "") return;

    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setInputText("");

    //TODO: Simular respuesta de LLM
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: "Gracias por tu mensaje. Estoy aquí para ayudarte con información sobre las comidas peruanas.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString("es-PE", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prevMessages) => [...prevMessages, botResponse]);
    }, 1000);
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";

    return (
      <View
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.botMessageContainer,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.botBubble,
            { backgroundColor: isUser ? theme.primary : theme.white },
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: isUser ? theme.white : theme.textDarkGray },
            ]}
          >
            {item.text}
          </Text>
          <Text
            style={[
              styles.timestamp,
              isUser
                ? { color: theme.textGray, textAlign: "right" }
                : { color: theme.textDark, textAlign: "left" },
            ]}
          >
            {item.timestamp}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.backgroundGray }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
    >
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        inverted={false}
      />

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.white,
            borderTopColor: theme.backgroundGray,
          },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.backgroundGray,
              color: theme.textDarkGray,
            },
          ]}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Escribe un mensaje..."
          placeholderTextColor={theme.textDarkGray}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            inputText.trim() === "" && { backgroundColor: theme.textLightGray },
            { backgroundColor: theme.primary },
          ]}
          onPress={handleSendMessage}
          disabled={inputText.trim() === ""}
        >
          <Ionicons name="send" size={24} color={theme.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //backgroundColor: Colors.backgroundGray,
  },
  messagesList: {
    padding: 16,
    flexGrow: 1,
  },
  messageContainer: {
    marginVertical: 4,
    maxWidth: "80%",
  },
  userMessageContainer: {
    alignSelf: "flex-end",
  },
  botMessageContainer: {
    alignSelf: "flex-start",
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    elevation: 1,
    //shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  userBubble: {
    //backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  botBubble: {
    //backgroundColor: Colors.white,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 12,
    //backgroundColor: Colors.white,
    borderTopWidth: 1,
    //borderTopColor: Colors.backgroundGray,
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    //backgroundColor: Colors.backgroundGray,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 16,
    //color: Colors.textDarkGray,
  },
  sendButton: {
    //backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
});
