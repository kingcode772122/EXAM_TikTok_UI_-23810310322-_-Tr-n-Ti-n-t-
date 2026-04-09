// screens/HomeScreen.js
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import CommentsModal from './CommentsModal';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const DATA = [
  {
    id: '1',
    user: 'karennne',
    likes: '4445',
    comments: '578',
    description: '#avicii #wflove',
    song: 'Roddy Roundicch - The Rou',
    avatar: require('../assets/avatar.png'),
    thumbnail: require('../assets/Backgroundchuadk.png'),
  },
];

export default function HomeScreen() {
  const [commentsVisible, setCommentsVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [tab, setTab] = useState('For You');
  const router = useRouter();

  const openComments = (post) => {
    setSelectedPost(post);
    setCommentsVisible(true);
  };

  const renderItem = ({ item }) => (
    <View style={styles.container}>
      {/* BACKGROUND */}
      <Image source={item.thumbnail} style={styles.bg} />
      <View style={styles.overlay} />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/following')}>
          <Text style={[styles.tab, tab === 'Following' && styles.activeTab]}>
            Following
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab('For You')}>
          <Text style={[styles.tab, tab === 'For You' && styles.activeTab]}>
            For You
          </Text>
        </TouchableOpacity>
      </View>

      {/* RIGHT ICON */}
      <View style={styles.right}>
        <View style={styles.avatarBox}>
          <Image source={item.avatar} style={styles.avatar} />
          <View style={styles.follow}>
            <Icon name="add" size={14} color="#fff" />
          </View>
        </View>

        <TouchableOpacity style={styles.iconBox}>
          <Icon name="heart" size={32} color="#fff" />
          <Text style={styles.iconText}>{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.iconBox}
          onPress={() => openComments(item)}>
          <Icon name="chatbubble-ellipses" size={32} color="#fff" />
          <Text style={styles.iconText}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBox}>
          <Icon name="arrow-redo" size={32} color="#fff" />
          <Text style={styles.iconText}>Share</Text>
        </TouchableOpacity>

        <View style={styles.disc}>
          <View style={styles.discOuter}>
            <Image
              source={{ uri: 'https://i.scdn.co/image/ab67616d0000b273e0b9f1b4f4d5c1a9e5c1b2c3' }}
              style={styles.discInner}
            />
            <View style={styles.discHole} />
          </View>
        </View>
      </View>

      {/* BOTTOM TEXT */}
      <View style={styles.bottom}>
        <Text style={styles.user}>@{item.user}</Text>
        <Text style={styles.desc}>{item.description}</Text>

        <View style={styles.musicInline}>
          <Icon name="musical-notes" size={14} color="#fff" />
          <Text style={styles.song} numberOfLines={1}>
            {item.song}
          </Text>
          <Icon name="musical-notes" size={14} color="#fff" />
        </View>
      </View>
    </View>
  );

  return (
    <>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
      />

      {/* NAV */}
      <View style={styles.nav}>
        <View style={styles.navItem}>
          <Icon name="home" size={24} color="#fff" />
          <Text style={styles.navText}>Home</Text>
        </View>

        <View style={styles.navItem}>
          <Icon name="search" size={24} color="#fff" />
          <Text style={styles.navText}>Discover</Text>
        </View>

        <View style={styles.addWrap}>
          <View style={styles.addBlue} />
          <View style={styles.addRed} />
          <View style={styles.addMain}>
            <Icon name="add" size={20} color="#000" />
          </View>
        </View>

        <View style={styles.navItem}>
          <Icon name="chatbubble-ellipses" size={24} color="#fff" />
          <Text style={styles.navText}>Inbox</Text>
        </View>

        <View style={styles.navItem}>
          <Icon name="person" size={24} color="#fff" />
          <Text style={styles.navText}>Me</Text>
        </View>
      </View>

      {/* Comments Modal */}
      <CommentsModal
        visible={commentsVisible}
        onClose={() => setCommentsVisible(false)}
        postData={selectedPost}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: '#000',
  },

  bg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },

  header: {
    position: 'absolute',
    top: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  tab: {
    color: '#aaa',
    marginHorizontal: 15,
    fontSize: 16,
  },

  activeTab: {
    color: '#fff',
    fontWeight: 'bold',
  },

  right: {
    position: 'absolute',
    right: 10,
    bottom: 80,
    alignItems: 'center',
  },

  avatarBox: { marginBottom: 20 },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
  },

  follow: {
    position: 'absolute',
    bottom: -5,
    alignSelf: 'center',
    backgroundColor: '#ff2d55',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconBox: {
    alignItems: 'center',
    marginBottom: 18,
  },

  iconText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },

  bottom: {
    position: 'absolute',
    bottom: 90,
    left: 12,
    right: 80,
  },

  user: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  desc: {
    color: '#fff',
    marginTop: 5,
  },

  musicInline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  song: {
    color: '#fff',
    marginLeft: 6,
    flex: 1,
  },

  progressWrap: {
    position: 'absolute',
    bottom: 70,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  progress: {
    height: 2,
    width: '40%',
    backgroundColor: '#fff',
  },

  nav: {
    position: 'absolute',
    bottom: 0,
    height: 70,
    width: '100%',
    backgroundColor: '#000',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  navItem: { alignItems: 'center' },

  navText: {
    color: '#fff',
    fontSize: 10,
  },

  addWrap: {
    width: 55,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addBlue: {
    position: 'absolute',
    width: 45,
    height: 40,
    backgroundColor: '#25F4EE',
    borderRadius: 8,
    left: -4,
  },

  addRed: {
    position: 'absolute',
    width: 45,
    height: 40,
    backgroundColor: '#FE2C55',
    borderRadius: 8,
    right: -4,
  },

  addMain: {
    width: 45,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  disc: {
    marginTop: 15,
  },

  discOuter: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#555',
  },

  discInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  discHole: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#000',
  },
});