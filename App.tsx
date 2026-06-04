/**
 * Messaging App with Chat Screen Navigation
 */

import React, {useState} from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  useColorScheme,
  SafeAreaView,
} from 'react-native';

// ─── Types ───────────────────────────────────────────────────────────────────

type ChatMessage = {
  id: string;
  text: string;
  time: string;
  fromMe: boolean;
};

type Contact = {
  id: string;
  sender: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: ChatMessage[];
};

// ─── Data ────────────────────────────────────────────────────────────────────

const AVATAR_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#A78BFA', '#F59E0B'];

const INITIAL_CONTACTS: Contact[] = [
  {
    id: '1',
    sender: 'Sarah Johnson',
    avatar: 'SJ',
    lastMessage: 'Hey! Are we still on for lunch? 🍕',
    time: '2m ago',
    unread: 2,
    online: true,
    messages: [
      {id: 'm1', text: 'Hey! Are we still on for lunch tomorrow? 🍕', time: '9:00', fromMe: false},
      {id: 'm2', text: 'Yes! Looking forward to it 😊', time: '9:02', fromMe: true},
      {id: 'm3', text: 'Great! See you at 1pm then', time: '9:03', fromMe: false},
    ],
  },
  {
    id: '2',
    sender: 'Alex Chen',
    avatar: 'AC',
    lastMessage: 'Just sent you the project files.',
    time: '15m ago',
    unread: 1,
    online: true,
    messages: [
      {id: 'm1', text: 'Hey, just sent you the project files!', time: '8:45', fromMe: false},
      {id: 'm2', text: 'Let me know if anything looks off', time: '8:46', fromMe: false},
      {id: 'm3', text: 'Got them, checking now 👍', time: '8:50', fromMe: true},
    ],
  },
  {
    id: '3',
    sender: 'Mom',
    avatar: 'M',
    lastMessage: 'Call me when you get a chance ❤️',
    time: '1h ago',
    unread: 0,
    online: false,
    messages: [
      {id: 'm1', text: 'Hi sweetheart!', time: '7:30', fromMe: false},
      {id: 'm2', text: 'Call me when you get a chance ❤️', time: '7:31', fromMe: false},
      {id: 'm3', text: 'Will call tonight, love you!', time: '8:00', fromMe: true},
    ],
  },
  {
    id: '4',
    sender: 'Dev Team',
    avatar: 'DT',
    lastMessage: 'Build passed successfully ✅',
    time: '3h ago',
    unread: 5,
    online: true,
    messages: [
      {id: 'm1', text: 'Pipeline running...', time: '6:00', fromMe: false},
      {id: 'm2', text: 'Build passed successfully ✅', time: '6:10', fromMe: false},
      {id: 'm3', text: 'Deploying to staging now', time: '6:12', fromMe: true},
      {id: 'm4', text: 'Staging looks good, ship it!', time: '6:20', fromMe: false},
      {id: 'm5', text: 'Done! 🚀', time: '6:25', fromMe: true},
    ],
  },
  {
    id: '5',
    sender: 'Jordan Lee',
    avatar: 'JL',
    lastMessage: 'Thanks so much, really appreciated!',
    time: 'Yesterday',
    unread: 0,
    online: false,
    messages: [
      {id: 'm1', text: 'You really saved me today', time: 'Yesterday', fromMe: false},
      {id: 'm2', text: 'Thanks so much, really appreciated!', time: 'Yesterday', fromMe: false},
      {id: 'm3', text: 'Anytime, happy to help 😊', time: 'Yesterday', fromMe: true},
    ],
  },
  {
    id: '6',
    sender: 'Emma Wilson',
    avatar: 'EW',
    lastMessage: 'Did you see the game last night? 🔥',
    time: 'Yesterday',
    unread: 0,
    online: true,
    messages: [
      {id: 'm1', text: 'Did you see the game last night? 🔥', time: 'Yesterday', fromMe: false},
      {id: 'm2', text: 'Unbelievable finish!!', time: 'Yesterday', fromMe: true},
    ],
  },
];

// ─── Chat Screen ──────────────────────────────────────────────────────────────

function ChatScreen({
  contact,
  colorIndex,
  onBack,
}: {
  contact: Contact;
  colorIndex: number;
  onBack: () => void;
}): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [messages, setMessages] = useState<ChatMessage[]>(contact.messages);
  const [inputText, setInputText] = useState('');

  const avatarColor = AVATAR_COLORS[colorIndex % AVATAR_COLORS.length];
  const headerBg = '#075E54';
  const chatBg = isDarkMode ? '#0D1117' : '#ECE5DD';
  const inputBg = isDarkMode ? '#1E1E2E' : '#FFFFFF';
  const textColor = isDarkMode ? '#FFFFFF' : '#111';

  const sendMessage = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const newMsg: ChatMessage = {
      id: 'm' + Date.now(),
      text: trimmed,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      fromMe: true,
    };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: headerBg}}>
      <StatusBar barStyle="light-content" backgroundColor={headerBg} />

      {/* Header */}
      <View style={chatStyles.header}>
        <TouchableOpacity onPress={onBack} style={chatStyles.backBtn}>
          <Text style={chatStyles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={[chatStyles.headerAvatar, {backgroundColor: avatarColor}]}>
          <Text style={chatStyles.headerAvatarText}>{contact.avatar}</Text>
        </View>
        <View style={chatStyles.headerInfo}>
          <Text style={chatStyles.headerName}>{contact.sender}</Text>
          <Text style={chatStyles.headerStatus}>
            {contact.online ? '🟢 online' : 'last seen recently'}
          </Text>
        </View>
        <View style={chatStyles.headerActions}>
          <Text style={chatStyles.headerIcon}>📞</Text>
          <Text style={chatStyles.headerIcon}>⋮</Text>
        </View>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}>
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={[chatStyles.messageList, {backgroundColor: chatBg}]}
          style={{backgroundColor: chatBg}}
          renderItem={({item}) => (
            <View
              style={[
                chatStyles.bubble,
                item.fromMe
                  ? chatStyles.bubbleMe
                  : [chatStyles.bubbleThem, {backgroundColor: isDarkMode ? '#2A2A3E' : '#FFFFFF'}],
              ]}>
              <Text
                style={[
                  chatStyles.bubbleText,
                  {color: item.fromMe ? '#FFF' : textColor},
                ]}>
                {item.text}
              </Text>
              <Text
                style={[
                  chatStyles.bubbleTime,
                  {color: item.fromMe ? 'rgba(255,255,255,0.7)' : '#999'},
                ]}>
                {item.time} {item.fromMe ? '✓✓' : ''}
              </Text>
            </View>
          )}
        />

        {/* Input Bar */}
        <View style={[chatStyles.inputBar, {backgroundColor: isDarkMode ? '#12121F' : '#F0F0F0'}]}>
          <TouchableOpacity style={chatStyles.emojiBtn}>
            <Text style={{fontSize: 22}}>😊</Text>
          </TouchableOpacity>
          <TextInput
            style={[chatStyles.input, {backgroundColor: inputBg, color: textColor}]}
            placeholder="Message"
            placeholderTextColor="#999"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity
            style={[chatStyles.sendBtn, {backgroundColor: inputText.trim() ? '#075E54' : '#999'}]}
            onPress={sendMessage}
            disabled={!inputText.trim()}>
            <Text style={chatStyles.sendIcon}>{inputText.trim() ? '➤' : '🎤'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Contact List Item ────────────────────────────────────────────────────────

function ChatItem({
  item,
  index,
  onPress,
}: {
  item: Contact;
  index: number;
  onPress: () => void;
}): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <TouchableOpacity
      style={[styles.chatItem, {backgroundColor: isDarkMode ? '#1E1E2E' : '#FFFFFF'}]}
      activeOpacity={0.7}
      onPress={onPress}>
      <View style={[styles.avatarContainer, {backgroundColor: avatarColor}]}>
        <Text style={styles.avatarText}>{item.avatar}</Text>
        {item.online && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.chatInfo}>
        <View style={styles.chatHeader}>
          <Text
            style={[
              styles.senderName,
              {color: isDarkMode ? '#FFF' : '#1A1A2E'},
              item.unread > 0 && {fontWeight: '700'},
            ]}>
            {item.sender}
          </Text>
          <Text style={{fontSize: 12, color: isDarkMode ? '#888' : '#999'}}>{item.time}</Text>
        </View>
        <View style={styles.chatFooter}>
          <Text
            style={[
              styles.previewText,
              {color: isDarkMode ? (item.unread > 0 ? '#DDD' : '#AAA') : item.unread > 0 ? '#333' : '#666'},
            ]}
            numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [openContact, setOpenContact] = useState<{contact: Contact; index: number} | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const bg = isDarkMode ? '#12121F' : '#F5F5FA';
  const cardBg = isDarkMode ? '#1E1E2E' : '#FFFFFF';
  const textColor = isDarkMode ? '#FFF' : '#1A1A2E';
  const subColor = isDarkMode ? '#888' : '#999';

  if (openContact) {
    return (
      <ChatScreen
        contact={openContact.contact}
        colorIndex={openContact.index}
        onBack={() => setOpenContact(null)}
      />
    );
  }

  const filtered = INITIAL_CONTACTS.filter(m =>
    m.sender.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <View style={[styles.container, {backgroundColor: bg}]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      {/* Header */}
      <View style={[styles.header, {backgroundColor: bg}]}>
        <View>
          <Text style={[styles.headerTitle, {color: textColor}]}>Messages</Text>
          <Text style={[styles.headerSub, {color: subColor}]}>
            {INITIAL_CONTACTS.filter(m => m.unread > 0).length} unread conversations
          </Text>
        </View>
        <TouchableOpacity style={[styles.composeBtn, {backgroundColor: '#075E54'}]}>
          <Text style={styles.composeBtnText}>✏️</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, {backgroundColor: cardBg}]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, {color: textColor}]}
          placeholder="Search conversations..."
          placeholderTextColor={subColor}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Online Strip */}
      <View style={styles.onlineSection}>
        <Text style={[styles.onlineSectionTitle, {color: subColor}]}>ONLINE NOW</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {INITIAL_CONTACTS.filter(m => m.online).map((m, i) => (
            <TouchableOpacity
              key={m.id}
              style={styles.onlineAvatar}
              onPress={() => setOpenContact({contact: m, index: INITIAL_CONTACTS.indexOf(m)})}>
              <View style={[styles.onlineAvatarCircle, {backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length]}]}>
                <Text style={styles.onlineAvatarText}>{m.avatar}</Text>
              </View>
              <View style={styles.onlineDotSmall} />
              <Text style={[styles.onlineName, {color: subColor}]} numberOfLines={1}>
                {m.sender.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Text style={[styles.sectionLabel, {color: subColor}]}>ALL MESSAGES</Text>

      {/* List */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {filtered.map((item, index) => (
          <ChatItem
            key={item.id}
            item={item}
            index={index}
            onPress={() => setOpenContact({contact: item, index})}
          />
        ))}
        {filtered.length === 0 && (
          <Text style={[styles.emptyText, {color: subColor}]}>No conversations found</Text>
        )}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={[styles.bottomNav, {backgroundColor: cardBg}]}>
        {['💬', '👥', '📞', '⚙️'].map((icon, i) => (
          <TouchableOpacity key={i} style={styles.navItem}>
            <Text style={[styles.navIcon, i === 0 && styles.navIconActive]}>{icon}</Text>
            {i === 0 && <View style={styles.navActiveDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── Chat Screen Styles ───────────────────────────────────────────────────────

const chatStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#075E54',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  backBtn: {paddingRight: 6, paddingLeft: 2},
  backArrow: {color: '#FFF', fontSize: 24, fontWeight: '300'},
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerAvatarText: {color: '#FFF', fontWeight: '700', fontSize: 14},
  headerInfo: {flex: 1},
  headerName: {color: '#FFF', fontSize: 16, fontWeight: '600'},
  headerStatus: {color: 'rgba(255,255,255,0.75)', fontSize: 12},
  headerActions: {flexDirection: 'row', gap: 14},
  headerIcon: {color: '#FFF', fontSize: 20},
  messageList: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    flexGrow: 1,
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 6,
  },
  bubbleMe: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 2,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 2,
  },
  bubbleText: {fontSize: 15, lineHeight: 20},
  bubbleTime: {fontSize: 11, textAlign: 'right', marginTop: 3},
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 8,
  },
  emojiBtn: {paddingHorizontal: 4},
  input: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {color: '#FFF', fontSize: 18, marginLeft: 2},
});

// ─── List Screen Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 12,
  },
  headerTitle: {fontSize: 28, fontWeight: '700', letterSpacing: -0.5},
  headerSub: {fontSize: 13, marginTop: 2},
  composeBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  composeBtnText: {fontSize: 18},
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {fontSize: 16, marginRight: 8},
  searchInput: {flex: 1, fontSize: 15},
  onlineSection: {paddingLeft: 20, marginBottom: 8},
  onlineSectionTitle: {fontSize: 11, fontWeight: '600', letterSpacing: 1, marginBottom: 10},
  onlineAvatar: {alignItems: 'center', marginRight: 16, width: 56},
  onlineAvatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineAvatarText: {color: '#FFF', fontWeight: '700', fontSize: 15},
  onlineDotSmall: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2ECC71',
    position: 'absolute',
    top: 36,
    right: 4,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  onlineName: {fontSize: 11, marginTop: 4, textAlign: 'center'},
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
  },
  listContent: {paddingHorizontal: 20, paddingBottom: 90},
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  avatarContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {color: '#FFF', fontWeight: '700', fontSize: 16},
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2ECC71',
    position: 'absolute',
    bottom: 1,
    right: 1,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  chatInfo: {flex: 1},
  chatHeader: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4},
  senderName: {fontSize: 15, fontWeight: '500'},
  chatFooter: {flexDirection: 'row', alignItems: 'center'},
  previewText: {flex: 1, fontSize: 13},
  badge: {
    backgroundColor: '#075E54',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  badgeText: {color: '#FFF', fontSize: 11, fontWeight: '700'},
  emptyText: {textAlign: 'center', marginTop: 40, fontSize: 15},
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingBottom: 28,
    paddingTop: 12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  navItem: {flex: 1, alignItems: 'center'},
  navIcon: {fontSize: 22, opacity: 0.4},
  navIconActive: {opacity: 1},
  navActiveDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#075E54',
    marginTop: 4,
  },
});

export default App;